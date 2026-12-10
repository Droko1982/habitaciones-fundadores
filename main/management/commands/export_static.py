"""
Exporta el sitio a HTML estático para publicarlo en GitHub Pages (o cualquier
hosting de archivos).

    python manage.py export_static --out _site --base /habitaciones-fundadores
    python manage.py export_static --out _site --domain www.midominio.com

- Español en la raíz y la versión en inglés en /en/.
- --base es el subdirectorio cuando el sitio vive en usuario.github.io/<repo>/.
- --domain es el dominio propio: genera CNAME y deja --base vacío.
"""
import re
import shutil
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from django.test import Client, override_settings
from django.urls import set_script_prefix

PAGES = ['/', '/habitaciones/', '/informacion/', '/contacto/']
LANGS = ['es', 'en']


class Command(BaseCommand):
    help = 'Genera el sitio estático (ES en la raíz, EN en /en/).'

    def add_arguments(self, parser):
        parser.add_argument('--out', default='_site', help='Carpeta de salida')
        parser.add_argument('--base', default='', help='Subdirectorio, p. ej. /habitaciones-fundadores')
        parser.add_argument('--domain', default='', help='Dominio propio, p. ej. www.midominio.com')
        parser.add_argument('--origin', default='https://droko1982.github.io',
                            help='Origen público cuando no hay dominio propio')

    def handle(self, *args, **opts):
        domain = opts['domain'].strip().strip('/')
        base = '' if domain else opts['base'].strip().rstrip('/')
        if base and not base.startswith('/'):
            base = '/' + base
        origin = f'https://{domain}' if domain else opts['origin'].rstrip('/')
        host = origin.split('://', 1)[1]
        out = Path(opts['out']).resolve()

        if out.exists():
            shutil.rmtree(out)
        out.mkdir(parents=True)

        middleware = [m for m in settings.MIDDLEWARE
                      if 'whitenoise' not in m and 'debug_toolbar' not in m]
        overrides = dict(
            DEBUG=False,
            ALLOWED_HOSTS=['*'],
            FORCE_SCRIPT_NAME=base or None,
            STATIC_URL=f'{base}/static/',
            STORAGES={
                'default': {'BACKEND': 'django.core.files.storage.FileSystemStorage'},
                'staticfiles': {'BACKEND': 'django.contrib.staticfiles.storage.StaticFilesStorage'},
            },
            MIDDLEWARE=middleware,
        )

        with override_settings(**overrides):
            set_script_prefix(f'{base}/')
            try:
                for lang in LANGS:
                    for page in PAGES:
                        html = self.fetch(page, lang, host, expect=200)
                        html = self.fix_html(html, page, lang, base, origin)
                        rel = page.strip('/')
                        target = out / ('en' if lang == 'en' else '') / rel / 'index.html'
                        self.write(target, html)

                not_found = self.fetch('/__pagina-que-no-existe__/', 'es', host, expect=404)
                self.write(out / '404.html', self.fix_html(not_found, None, 'es', base, origin))

                for name in ('robots.txt', 'sitemap.xml'):
                    text = self.fetch(f'/{name}', 'es', host, expect=200)
                    self.write(out / name, self.fix_origin(text, base, origin))
            finally:
                set_script_prefix('/')

        self.copy_static(out, base)
        (out / '.nojekyll').write_text('', encoding='utf-8')
        if domain:
            (out / 'CNAME').write_text(domain + '\n', encoding='utf-8')

        self.stdout.write(self.style.SUCCESS(f'Sitio exportado en {out} -> {origin}{base}/'))

    # ------------------------------------------------------------------ helpers

    def fetch(self, path, lang, host, expect):
        client = Client(HTTP_HOST=host, HTTP_ACCEPT_LANGUAGE=lang)
        client.cookies[settings.LANGUAGE_COOKIE_NAME] = lang
        resp = client.get(path, secure=True)
        if resp.status_code != expect:
            raise CommandError(f'{path} ({lang}) respondió {resp.status_code}, se esperaba {expect}')
        return resp.content.decode('utf-8')

    def fix_origin(self, text, base, origin):
        o = re.escape(origin)
        # hreflang en: Django arma origin/en<base>/x → origin<base>/en/x
        text = re.sub(o + r'/en' + re.escape(base) + r'/', f'{origin}{base}/en/', text)
        if base:
            # URLs absolutas escritas a mano sin el subdirectorio
            keep = re.escape(base.lstrip('/') + '/')
            text = re.sub(o + r'/(?!' + keep + r')', f'{origin}{base}/', text)
        return text

    def fix_html(self, html, page, lang, base, origin):
        html = html.replace('<html ', f'<html data-static-base="{base}" ', 1)
        html = self.fix_origin(html, base, origin)
        if lang == 'en' and page is not None:
            es_abs = f'{origin}{base}{page}'
            en_abs = f'{origin}{base}/en{page}'
            html = html.replace(f'rel="canonical" href="{es_abs}"', f'rel="canonical" href="{en_abs}"')
            html = html.replace(f'property="og:url" content="{es_abs}"', f'property="og:url" content="{en_abs}"')
            # Enlaces internos a la versión en inglés
            pages = '|'.join(re.escape(p.strip('/') + '/') for p in PAGES if p != '/')
            html = re.sub(
                r'(href\^?=")' + re.escape(base) + r'/((?:' + pages + r')?(?:#[^"]*)?)"',
                lambda m: f'{m.group(1)}{base}/en/{m.group(2)}"',
                html,
            )
        return html

    def write(self, path, text):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding='utf-8')

    def copy_static(self, out, base):
        src = Path(settings.BASE_DIR) / 'static'
        dst = out / 'static'
        shutil.copytree(src, dst, ignore=shutil.ignore_patterns('rooms_backup'))
        manifest = dst / 'manifest.json'
        if manifest.exists():
            text = manifest.read_text(encoding='utf-8')
            text = re.sub(r'"(/[^"]*)"', lambda m: f'"{base}{m.group(1)}"', text)
            manifest.write_text(text, encoding='utf-8')
        shutil.copy(src / 'images' / 'favicon.svg', out / 'favicon.svg')

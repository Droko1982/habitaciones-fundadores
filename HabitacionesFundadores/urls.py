"""
URL configuration for HabitacionesFundadores project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.shortcuts import redirect
from django.http import HttpResponse
from django.views.generic import TemplateView

# Importar vistas para páginas de error personalizadas
from django.conf.urls import handler404, handler500


def favicon_view(request):
    """
    Sirve el favicon desde la raíz del sitio - redirige al archivo estático
    """
    return redirect('/static/images/favicon.svg', permanent=True)


def robots_txt(request):
    """
    Genera el archivo robots.txt para SEO
    """
    lines = [
        "User-agent: *",
        "Allow: /",
        "Disallow: /admin/",
        "Disallow: /static/admin/",
        "",
        f"Sitemap: {request.build_absolute_uri('/sitemap.xml')}"
    ]
    return HttpResponse("\n".join(lines), content_type="text/plain")


def sitemap_xml(request):
    """
    Genera un sitemap XML completo para SEO con soporte multiidioma (ES/EN)
    Incluye xhtml:link para hreflang alternates
    """
    from django.urls import reverse
    from datetime import datetime

    # Fecha actual para lastmod dinámico
    today = datetime.now().strftime('%Y-%m-%d')
    base_url = f"{request.scheme}://{request.get_host()}"

    # URLs principales del sitio con soporte de idiomas
    pages = [
        {'path': reverse('main:home'), 'changefreq': 'weekly', 'priority': '1.0'},
        {'path': reverse('main:rooms'), 'changefreq': 'weekly', 'priority': '0.9'},
        {'path': reverse('main:info'), 'changefreq': 'monthly', 'priority': '0.8'},
        {'path': reverse('main:contact'), 'changefreq': 'monthly', 'priority': '0.8'},
    ]

    # Generar XML con soporte xhtml para hreflang
    xml_content = '<?xml version="1.0" encoding="UTF-8"?>\n'
    xml_content += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
    xml_content += '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'

    for page in pages:
        # URL en español (default)
        xml_content += '  <url>\n'
        xml_content += f'    <loc>{base_url}{page["path"]}</loc>\n'
        xml_content += f'    <lastmod>{today}</lastmod>\n'
        xml_content += f'    <changefreq>{page["changefreq"]}</changefreq>\n'
        xml_content += f'    <priority>{page["priority"]}</priority>\n'
        xml_content += f'    <xhtml:link rel="alternate" hreflang="es" href="{base_url}{page["path"]}"/>\n'
        xml_content += f'    <xhtml:link rel="alternate" hreflang="en" href="{base_url}/en{page["path"]}"/>\n'
        xml_content += f'    <xhtml:link rel="alternate" hreflang="x-default" href="{base_url}{page["path"]}"/>\n'
        xml_content += '  </url>\n'

        # URL en inglés
        xml_content += '  <url>\n'
        xml_content += f'    <loc>{base_url}/en{page["path"]}</loc>\n'
        xml_content += f'    <lastmod>{today}</lastmod>\n'
        xml_content += f'    <changefreq>{page["changefreq"]}</changefreq>\n'
        xml_content += f'    <priority>{page["priority"]}</priority>\n'
        xml_content += f'    <xhtml:link rel="alternate" hreflang="es" href="{base_url}{page["path"]}"/>\n'
        xml_content += f'    <xhtml:link rel="alternate" hreflang="en" href="{base_url}/en{page["path"]}"/>\n'
        xml_content += f'    <xhtml:link rel="alternate" hreflang="x-default" href="{base_url}{page["path"]}"/>\n'
        xml_content += '  </url>\n'

    xml_content += '</urlset>'

    return HttpResponse(xml_content, content_type="application/xml")


def security_txt(request):
    """
    Archivo de seguridad estándar - Habitaciones Fundadores
    """
    from datetime import datetime, timedelta

    # Fecha de expiración: 1 año desde hoy
    expires = (datetime.now() + timedelta(days=365)).strftime('%Y-%m-%dT23:59:59.000Z')
    canonical_url = request.build_absolute_uri('/.well-known/security.txt')

    lines = [
        "Contact: mailto:morisee@hotmail.com",
        f"Expires: {expires}",
        "Preferred-Languages: es, en",
        f"Canonical: {canonical_url}"
    ]
    return HttpResponse("\n".join(lines), content_type="text/plain")


# Vistas para errores personalizadas
class Custom404View(TemplateView):
    template_name = '404.html'

    def render_to_response(self, context, **response_kwargs):
        response_kwargs.setdefault('status', 404)
        return super().render_to_response(context, **response_kwargs)

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.update({
            'site_name': 'Habitaciones Fundadores',
            'error_code': '404',
            'error_message': 'Página no encontrada',
            'error_description': 'La página que buscas no existe o ha sido movida.',
        })
        return context


class Custom500View(TemplateView):
    template_name = '500.html'

    def render_to_response(self, context, **response_kwargs):
        response_kwargs.setdefault('status', 500)
        return super().render_to_response(context, **response_kwargs)

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context.update({
            'site_name': 'Habitaciones Fundadores',
            'error_code': '500',
            'error_message': 'Error interno del servidor',
            'error_description': 'Ha ocurrido un error en nuestros servidores. Por favor, intenta más tarde.',
        })
        return context


# Configuración principal de URLs
urlpatterns = [
    # Panel de administración de Django
    path('admin/', admin.site.urls),

    # Internacionalización - cambio de idioma
    path('i18n/', include('django.conf.urls.i18n')),

    # URLs de la aplicación principal
    path('', include('main.urls')),

    # Favicon en la raíz - CRÍTICO para que navegadores muestren el logo
    path('favicon.ico', favicon_view, name='favicon'),
    path('favicon.svg', favicon_view, name='favicon_svg'),

    # SEO y herramientas web
    path('robots.txt', robots_txt, name='robots_txt'),
    path('sitemap.xml', sitemap_xml, name='sitemap_xml'),
    path('.well-known/security.txt', security_txt, name='security_txt'),

    # Redirects útiles (opcional)
    path('inicio/', lambda request: redirect('main:home', permanent=True)),
    path('habitaciones/', lambda request: redirect('main:rooms', permanent=True)),
    path('informacion/', lambda request: redirect('main:info', permanent=True)),
    path('contacto/', lambda request: redirect('main:contact', permanent=True)),

    # Health check para monitoreo (opcional)
    path('health/', lambda request: HttpResponse('OK', content_type='text/plain'), name='health_check'),
    path('status/', lambda request: HttpResponse('Server running', content_type='text/plain'), name='status'),
]

# Configuración para servir archivos estáticos y media en desarrollo
if settings.DEBUG:
    # Archivos estáticos y media
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

    # Django Debug Toolbar (si está instalado)
    try:
        import debug_toolbar
        urlpatterns = [
            path('__debug__/', include(debug_toolbar.urls)),
        ] + urlpatterns
    except ImportError:
        pass

# Manejadores de errores personalizados
handler404 = Custom404View.as_view()
handler500 = Custom500View.as_view()

# Configuración adicional del admin
admin.site.site_header = 'Habitaciones Fundadores - Administración'
admin.site.site_title = 'Habitaciones Fundadores Admin'
admin.site.index_title = 'Panel de Control'

# URLs adicionales para APIs futuras (preparación)
api_patterns = [
    # path('api/v1/rooms/', views.RoomsAPIView.as_view(), name='api_rooms'),
    # path('api/v1/availability/', views.AvailabilityAPIView.as_view(), name='api_availability'),
    # path('api/v1/booking/', views.BookingAPIView.as_view(), name='api_booking'),
]

# Agregar APIs cuando estén implementadas
# urlpatterns += [
#     path('api/', include(api_patterns)),
# ]

# Configuración de URLs para diferentes entornos
if not settings.DEBUG:
    # En producción, manejar errores de manera diferente
    from django.views.defaults import page_not_found, server_error

    # Opcional: URLs adicionales para producción
    urlpatterns += [
        # Monitoring endpoints
        path('monitoring/ping/', lambda request: HttpResponse('pong'), name='ping'),
        path('monitoring/health/', lambda request: HttpResponse('healthy'), name='health_detailed'),
    ]

# Configuración de seguridad adicional
if settings.DEBUG:
    # Solo en desarrollo: páginas de prueba
    urlpatterns += [
        path('test/404/', Custom404View.as_view(), name='test_404'),
        path('test/500/', Custom500View.as_view(), name='test_500'),
    ]
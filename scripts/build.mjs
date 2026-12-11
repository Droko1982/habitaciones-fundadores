// Generador estático de Habitaciones Fundadores: una página real por idioma (mejor SEO internacional).
// Uso: node scripts/build.mjs   → escribe dist/ (index.html, en/, fr/, de/, pt/, sitemap.xml, etc.)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SITE } from './config.mjs';
import { sprite, icon, markSvg, markStandalone } from './icons.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const T = {};
for (const c of SITE.languages) {
  const f = path.join(ROOT, 'scripts', 'i18n', `${c}.mjs`);
  if (fs.existsSync(f)) T[c] = (await import(pathToFileURL(f).href)).default;
}
const LANGS = SITE.languages.filter((c) => T[c]);
const CREDITS = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/data/credits.json'), 'utf8'));
const LOCALE = { es: 'es-CO', en: 'en-US', fr: 'fr-FR', de: 'de-DE', pt: 'pt-BR' };
const ORIGIN = new URL(SITE.baseUrl).origin;
const BASE = SITE.basePath;
const TODAY = new Date().toISOString().slice(0, 10);
const PAGES = ['home', 'rooms', 'health', 'guide', 'legal'];
const XDEF = LANGS.includes(SITE.xDefault) ? SITE.xDefault : SITE.defaultLang;
const BRAND = SITE.name;

// ---------- utilidades ----------
const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, '');
const attr = (s) => strip(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rel = (lang, page) => (lang === SITE.defaultLang ? '' : `${lang}/`) + (page === 'home' ? '' : `${T[lang].slugs[page]}/`);
const href = (lang, page, hash = '') => BASE + rel(lang, page) + hash;
const abs = (lang, page) => ORIGIN + href(lang, page);
const asset = (p) => `${BASE}assets/${p}`;
const fill = (s, v) => String(s).replace(/\{([a-zA-Z]+)\}/g, (m, k) => (v[k] !== undefined ? String(v[k]) : m));
const deepFill = (o, v) => (typeof o === 'string' ? fill(o, v) : Array.isArray(o) ? o.map((x) => deepFill(x, v)) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, x]) => [k, k === 'kw' ? x : deepFill(x, v)])) : o);
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const hashFile = (f) => crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
const V = { css: hashFile('src/css/styles.css'), js: hashFile('src/js/app.js'), theme: hashFile('src/js/theme.js') };
const money = (lang, n) => new Intl.NumberFormat(LOCALE[lang], { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(n);
const time = (lang, hm) => {
  const [h, m] = hm.split(':').map(Number);
  return new Intl.DateTimeFormat(LOCALE[lang], { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 0, 1, h, m)));
};
const prices = SITE.rooms.map((r) => r.night);
const MIN = Math.min(...prices);
const MAX = Math.max(...prices);
const MAIN = SITE.contact.lines[0];
const waHref = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${SITE.geo.lat},${SITE.geo.lng}`;
const wazeUrl = `https://waze.com/ul?ll=${SITE.geo.lat},${SITE.geo.lng}&navigate=yes`;

function img(name, alt, { sizes = '100vw', eager = false, cls = '' } = {}) {
  const c = CREDITS[name];
  if (!c) throw new Error('Imagen sin datos en credits.json: ' + name);
  const ws = c.widths;
  const big = ws[ws.length - 1];
  const srcset = ws.map((w) => `${asset(`img/${name}-${w}.webp`)} ${w}w`).join(', ');
  return `<img src="${asset(`img/${name}-${ws[1] ?? ws[0]}.webp`)}" srcset="${srcset}" sizes="${sizes}" width="${big}" height="${Math.round(big / c.ratio)}" alt="${attr(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
}
const full = (name) => asset(`img/${name}-${CREDITS[name].widths.at(-1)}.webp`);
const roomImgs = (r) => Array.from({ length: r.photos }, (_, i) => `room${r.n}-${i + 1}`);

function vars(lang) {
  const L = SITE.legal;
  const responsible = [L.businessName || BRAND, L.nit && `NIT/C.C. ${L.nit}`].filter(Boolean).join(' · ');
  return {
    checkin: time(lang, SITE.checkin), checkout: time(lang, SITE.checkout),
    quietFrom: time(lang, SITE.quietFrom), quietTo: time(lang, SITE.quietTo),
    cancelHours: SITE.cancelHours, minPrice: money(lang, MIN), maxPrice: money(lang, MAX),
    street: SITE.address.street, email: SITE.contact.email, phone: MAIN.display, responsible,
    legalUrl: href(lang, 'legal'), roomsUrl: href(lang, 'rooms'), healthUrl: href(lang, 'health'), guideUrl: href(lang, 'guide'),
    date: new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(L.policyDate)),
    credits: creditsHtml(),
  };
}

function creditsHtml() {
  const seen = new Set();
  const rows = Object.values(CREDITS).filter((c) => !c.own && (seen.has(c.file) ? false : seen.add(c.file))).map((c) =>
    `<li><a href="${attr(c.page)}" rel="noopener" target="_blank">${xml(c.file.replace(/\.[a-z]+$/i, '').replace(/_/g, ' '))}</a> — ${xml(c.author || 'Wikimedia Commons')} · ${c.licenseUrl ? `<a href="${attr(c.licenseUrl)}" rel="noopener license" target="_blank">${xml(c.license)}</a>` : xml(c.license)}</li>`);
  return `<ul class="credits">${rows.join('')}</ul>`;
}

// ---------- piezas comunes ----------
function head(lang, page, t, { title, description, image = 'og.jpg', preload = '', noindex = false }) {
  const alts = LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(l, page)}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${abs(XDEF, page)}">`;
  const ogAlt = LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${T[l].locale}">`).join('\n');
  const csp = [
    "default-src 'self'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'",
    "connect-src 'self'", 'frame-src https://www.openstreetmap.org', "form-action 'self'",
    "base-uri 'self'", "object-src 'none'", "manifest-src 'self'", "worker-src 'self'",
  ].join('; ');
  const ogImg = `${ORIGIN}${asset(image)}`;
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${xml(strip(title))}</title>
<meta name="description" content="${attr(description)}">
<meta name="keywords" content="${attr(t.seo.keywords)}">
<meta name="author" content="${attr(SITE.author)}">
<meta name="robots" content="${noindex ? 'noindex' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#F6F1E8">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#101A22">
<meta name="format-detection" content="telephone=no">
<link rel="canonical" href="${abs(lang, page)}">
${alts}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${attr(t.seo.siteName)}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${abs(lang, page)}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${attr(t.seo.siteName)}">
<meta property="og:locale" content="${t.locale}">
${ogAlt}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(title)}">
<meta name="twitter:description" content="${attr(description)}">
<meta name="twitter:image" content="${ogImg}">
<meta name="geo.region" content="CO-QUI">
<meta name="geo.placename" content="Armenia, Quindío">
<meta name="geo.position" content="${SITE.geo.lat};${SITE.geo.lng}">
<meta name="ICBM" content="${SITE.geo.lat}, ${SITE.geo.lng}">
<link rel="icon" href="${asset('icons/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${asset('icons/icon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${asset('icons/apple-touch-icon.png')}">
<link rel="manifest" href="${BASE}manifest.webmanifest">
<link rel="preload" href="${asset('fonts/fraunces-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset('fonts/manrope-latin.woff2')}" as="font" type="font/woff2" crossorigin>
${preload}<link rel="stylesheet" href="${BASE}css/styles.css?v=${V.css}">
<script src="${BASE}js/theme.js?v=${V.theme}"></script>
<script src="${BASE}js/app.js?v=${V.js}" defer></script>
</head>`;
}

function brand(lang, t, cls = '') {
  return `<a class="brand${cls}" href="${href(lang, 'home')}" aria-label="${attr(BRAND)} — ${attr(t.nav.home)}">
      ${markSvg('mark')}
      <span class="brand-text"><span class="brand-name">fundadores</span><span class="brand-sub">Habitaciones · Armenia</span></span>
    </a>`;
}

function header(lang, page, t) {
  const H = (hash) => href(lang, 'home', hash);
  const desk = [
    [t.nav.rooms, href(lang, 'rooms'), 'rooms'], [t.nav.health, href(lang, 'health'), 'health'], [t.nav.location, H('#ubicacion')],
    [t.nav.guide, href(lang, 'guide'), 'guide'], [t.nav.faq, H('#preguntas')], [t.nav.contact, H('#contacto')],
  ];
  const mob = [[t.nav.home, href(lang, 'home'), 'home'], ...desk.slice(0, 2), [t.nav.calc, H('#tarifas')], ...desk.slice(2), [t.nav.policies, href(lang, 'legal'), 'legal']];
  const li = (arr) => arr.map(([txt, u, p]) => `<li><a href="${u}"${p === page ? ' aria-current="page"' : ''}>${txt}</a></li>`).join('');
  const langs = LANGS.map((l) => `<li><a href="${href(l, page)}" hreflang="${l}" lang="${l}" data-set-lang="${l}"${l === lang ? ' aria-current="true"' : ''}><span class="lang-code">${T[l].short}</span>${T[l].name}</a></li>`).join('');
  const over = page === 'home' || page === 'health' || page === 'guide';
  return `<a class="skip-link" href="#main">${t.nav.skip}</a>
<header class="site-header${over ? ' is-over-hero' : ''}" data-header>
  <div class="container header-inner">
    ${brand(lang, t)}
    <nav class="main-nav" aria-label="${attr(t.nav.menu)}"><ul>${li(desk)}</ul></nav>
    <div class="header-actions">
      <div class="lang-menu" data-lang-menu>
        <button class="icon-btn lang-btn" type="button" aria-expanded="false" aria-controls="lang-list" aria-label="${attr(t.nav.langLabel)}: ${attr(t.name)}">${icon('globe')}<span>${t.short}</span></button>
        <ul class="lang-list" id="lang-list" hidden>${langs}</ul>
      </div>
      <button class="icon-btn theme-btn" type="button" data-theme-toggle aria-label="${attr(t.nav.themeLabel)}">${icon('sun', 'ico ico-sun')}${icon('moon', 'ico ico-moon')}</button>
      <a class="btn btn-primary btn-sm header-cta" href="${H('#tarifas')}">${t.nav.book}</a>
      <button class="icon-btn menu-btn" type="button" data-menu-btn aria-expanded="false" aria-controls="mobile-nav" aria-label="${attr(t.nav.menu)}">${icon('menu', 'ico ico-open')}${icon('close', 'ico ico-close')}</button>
    </div>
  </div>
  <div class="mobile-nav" id="mobile-nav" hidden>
    <nav aria-label="${attr(t.nav.menu)}"><ul class="mobile-links">${li(mob)}</ul></nav>
    <ul class="mobile-langs">${langs}</ul>
  </div>
</header>`;
}

function footer(lang, t) {
  const L = href(lang, 'legal');
  const c = SITE.contact;
  const lines = c.lines.map((ln) => `<li><a href="${waHref(ln.whatsapp, t.contact.waMsg)}" rel="noopener" target="_blank">${icon('whatsapp')}<span>${xml(ln.display)}<small>${t.contact.lines[ln.id].label}</small></span></a></li>`).join('');
  const contactLines = [
    lines,
    c.email && `<li><a href="mailto:${c.email}">${icon('mail')}${xml(c.email)}</a></li>`,
    `<li><a href="${mapsUrl}" rel="noopener" target="_blank">${icon('pin')}<span>${xml(SITE.address.street)}<small>${xml(SITE.address.area)} · Armenia, Quindío</small></span></a></li>`,
    c.instagram && `<li><a href="${attr(c.instagram)}" rel="noopener me" target="_blank">${icon('instagram')}Instagram</a></li>`,
    c.facebook && `<li><a href="${attr(c.facebook)}" rel="noopener me" target="_blank">${icon('facebook')}Facebook</a></li>`,
  ].filter(Boolean).join('');
  const fl = t.footer.links;
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      ${brand(lang, t, ' brand-footer')}
      <p>${t.footer.tagline}</p>
      ${SITE.legal.rnt ? `<p class="rnt">${t.footer.rnt} ${xml(SITE.legal.rnt)}</p>` : ''}
    </div>
    <div><h2 class="footer-title">${t.footer.explore}</h2><ul class="footer-links">
      <li><a href="${href(lang, 'rooms')}">${t.nav.rooms}</a></li><li><a href="${href(lang, 'health')}">${t.nav.health}</a></li>
      <li><a href="${href(lang, 'home', '#ubicacion')}">${t.nav.location}</a></li><li><a href="${href(lang, 'guide')}">${t.nav.guide}</a></li>
      <li><a href="${href(lang, 'home', '#preguntas')}">${t.nav.faq}</a></li><li><a href="${href(lang, 'home', '#tarifas')}">${t.nav.calc}</a></li></ul></div>
    <div><h2 class="footer-title">${t.footer.legalTitle}</h2><ul class="footer-links">
      <li><a href="${L}#terminos">${fl.terms}</a></li><li><a href="${L}#cancelacion">${fl.cancel}</a></li><li><a href="${L}#normas">${fl.rules}</a></li>
      <li><a href="${L}#privacidad">${fl.privacy}</a></li><li><a href="${L}#escnna">${fl.escnna}</a></li><li><a href="${L}#accesibilidad">${fl.a11y}</a></li><li><a href="${L}#creditos">${fl.credits}</a></li></ul></div>
    <div><h2 class="footer-title">${t.footer.contactTitle}</h2><ul class="footer-links footer-contact">${contactLines}</ul>
      <ul class="footer-langs">${LANGS.map((l) => `<li><a href="${href(l, 'home')}" hreflang="${l}" lang="${l}" data-set-lang="${l}">${T[l].short}</a></li>`).join('')}</ul></div>
  </div>
  <div class="container footer-escnna">${icon('shield')}<p>${t.footer.escnna}</p></div>
  <div class="container footer-bottom">
    <nav class="footer-legal" aria-label="${attr(t.footer.legalTitle)}"><a href="${L}#terminos">${fl.terms}</a><span aria-hidden="true">·</span><a href="${L}#privacidad">${fl.privacy}</a><span aria-hidden="true">·</span><a href="${L}#cancelacion">${fl.cancel}</a></nav>
      <p class="footer-copy">© ${new Date().getFullYear()} ${BRAND} · ${t.footer.rights}</p>
      <p class="footer-made">${t.footer.madeBy.replace('{heart}', '<svg class="fl-heart" viewBox="0 0 24 24" role="img" aria-label="♥"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.2 5.3 3.1 1.7-1.9 3.2-3.1 5.3-3.1 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" fill="currentColor"/></svg>').replace('{fastlab}', `<a class="fl-credit" href="https://fastlabstudio.com/${lang}" rel="noopener" target="_blank" title="FastLab · fastlabstudio.com"><svg class="fl-bolt" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" fill="currentColor"/></svg>FastLab<svg class="fl-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`)}</p>
  </div>
</footer>`;
}

function floating(lang, t) {
  const a = t.assistant;
  return `<div class="fabs">
  <a class="fab fab-wa" href="${waHref(MAIN.whatsapp, t.contact.waMsg)}" rel="noopener" target="_blank" data-wa-fab aria-label="WhatsApp">${icon('whatsapp')}<span>WhatsApp</span></a>
  <button class="fab fab-bot" type="button" data-bot-open aria-expanded="false" aria-controls="bot" aria-label="${attr(a.open)}">${icon('chat')}</button>
</div>
<section class="bot" id="bot" aria-label="${attr(a.name)}" hidden>
  <header class="bot-head"><span class="bot-avatar">${markSvg('mark')}</span><div><p class="bot-name">${a.name}</p><p class="bot-role">${a.role}</p></div>
  <button class="icon-btn" type="button" data-bot-close aria-label="${attr(a.close)}">${icon('close')}</button></header>
  <div class="bot-body"><div class="bot-log" data-bot-log aria-live="polite"></div>
  <div class="bot-chips" data-bot-chips></div></div>
  <form class="bot-form" data-bot-form><label class="sr-only" for="bot-q">${a.placeholder}</label><input id="bot-q" name="q" autocomplete="off" placeholder="${attr(a.placeholder)}" maxlength="200"><button class="icon-btn" type="submit" aria-label="${attr(a.send)}">${icon('send')}</button></form>
</section>
<a class="to-top" href="#main" data-to-top aria-label="${attr(t.nav.backTop)}">${icon('up')}</a>
<div class="toasts" data-toasts aria-live="polite"></div>
<dialog class="lightbox" data-lightbox aria-label="${attr(t.nav.gallery)}">
  <button class="icon-btn lb-close" type="button" data-lb-close aria-label="${attr(t.nav.close)}">${icon('close')}</button>
  <button class="icon-btn lb-prev" type="button" data-lb-prev aria-label="←">${icon('chevL')}</button>
  <figure class="lb-figure"><img data-lb-img alt=""><figcaption data-lb-cap></figcaption></figure>
  <button class="icon-btn lb-next" type="button" data-lb-next aria-label="→">${icon('chevR')}</button>
</dialog>`;
}

function clientData(lang, page, t) {
  const gallery = Object.fromEntries(SITE.rooms.map((r) => [r.id, roomImgs(r).map((n, i) => ({ src: full(n), alt: `${t.rooms.items[r.id].name} · ${i + 1}` }))]));
  const data = {
    lang, locale: LOCALE[lang], page, base: BASE,
    urls: { home: href(lang, 'home'), rooms: href(lang, 'rooms'), health: href(lang, 'health'), guide: href(lang, 'guide'), legal: href(lang, 'legal') },
    sw: `${BASE}sw.js`,
    cfg: {
      lines: SITE.contact.lines, email: SITE.contact.email, fx: SITE.fx,
      rooms: SITE.rooms.map((r) => ({ id: r.id, name: t.rooms.items[r.id].name, night: r.night, guests: r.guests })),
    },
    gallery,
    t: { calc: t.calc, assistant: t.assistant, toasts: t.toasts, contact: t.contact },
    suggest: Object.fromEntries(LANGS.map((l) => [l, { text: T[l].toasts.langSuggest, cta: T[l].toasts.switchLang, close: T[l].toasts.dismiss, url: href(l, page) }])),
  };
  return `<script type="application/json" id="site-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function page(lang, pageId, t, meta, body, jsonld) {
  return `<!doctype html>
<html lang="${lang}" dir="ltr">
${head(lang, pageId, t, meta)}
<body class="page-${pageId}">
${sprite()}
${header(lang, pageId, t)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(lang, t)}
${floating(lang, t)}
${clientData(lang, pageId, t)}
${jsonld.map(ld).join('\n')}
</body>
</html>
`;
}

const sectionHead = (s, { id, light = false, center = false } = {}) =>
  `<div class="section-head${center ? ' is-center' : ''}">
    <p class="eyebrow${light ? ' eyebrow-light' : ''} reveal">${s.eyebrow}</p>
    <h2 class="section-title reveal d1"${id ? ` id="${id}"` : ''}>${s.title}</h2>
    ${s.lead ? `<p class="section-lead reveal d2">${s.lead}</p>` : ''}
  </div>`;

const breadcrumb = (lang, t, name) => `<nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="${href(lang, 'home')}">${t.nav.breadcrumbHome}</a></li><li aria-current="page">${name}</li></ol></nav>`;
const breadcrumbLd = (lang, t, pageId, name) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: strip(t.nav.breadcrumbHome), item: abs(lang, 'home') },
    { '@type': 'ListItem', position: 2, name: strip(name), item: abs(lang, pageId) },
  ],
});
const faqLd = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })) });
const faqHtml = (items) => `<div class="faq">${items.map((f) => `<details name="faq" class="reveal"><summary><span>${f.q}</span>${icon('chevron')}</summary><div class="faq-a"><p>${f.a}</p></div></details>`).join('')}</div>`;

function lodgingLd(lang, t) {
  const c = SITE.contact;
  const sameAs = [c.instagram, c.facebook, c.airbnbUrl, c.bookingUrl].filter(Boolean);
  const roomLd = (r) => ({
    '@type': 'HotelRoom', name: `${t.rooms.items[r.id].name} — ${strip(t.rooms.items[r.id].type)}`, description: strip(t.rooms.items[r.id].desc),
    image: roomImgs(r).map((n) => ORIGIN + full(n)), occupancy: { '@type': 'QuantitativeValue', maxValue: r.guests },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: strip(t.rooms.bath[r.bath]), value: true },
      { '@type': 'LocationFeatureSpecification', name: strip(t.rooms.balcony), value: r.balcony },
    ],
  });
  const o = {
    '@context': 'https://schema.org', '@type': ['LodgingBusiness', 'BedAndBreakfast'], '@id': `${ORIGIN}${BASE}#lodging`,
    name: BRAND, description: strip(t.seo.home.description), url: abs(lang, 'home'),
    image: [ORIGIN + full('room4-1'), ORIGIN + full('room5-1'), ORIGIN + full('hero-parquevida')],
    logo: ORIGIN + asset('icons/icon-512.png'),
    telephone: MAIN.display, email: c.email,
    address: { '@type': 'PostalAddress', streetAddress: `${SITE.address.street}, ${SITE.address.area}`, addressLocality: 'Armenia', addressRegion: 'Quindío', addressCountry: 'CO', ...(SITE.address.postalCode ? { postalCode: SITE.address.postalCode } : {}) },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: mapsUrl,
    checkinTime: SITE.checkin, checkoutTime: SITE.checkout, numberOfRooms: SITE.rooms.length,
    petsAllowed: false, smokingAllowed: false,
    currenciesAccepted: 'COP', paymentAccepted: 'Cash, Bank transfer, Nequi, Daviplata',
    priceRange: `${money('es', MIN)} – ${money('es', MAX)}`,
    knowsLanguage: ['es', 'en', 'fr'],
    availableLanguage: ['Spanish', 'English', 'French'],
    amenityFeature: SITE.amenities.map((a) => ({ '@type': 'LocationFeatureSpecification', name: strip(t.amenities.items[a]), value: true })),
    containsPlace: SITE.rooms.map(roomLd),
    contactPoint: SITE.contact.lines.map((ln) => ({ '@type': 'ContactPoint', telephone: ln.display, contactType: 'reservations', name: strip(t.contact.lines[ln.id].label), availableLanguage: ['Spanish', 'English', 'French'] })),
    areaServed: [{ '@type': 'City', name: 'Armenia' }, { '@type': 'AdministrativeArea', name: 'Quindío' }],
    ...(SITE.pricesConfirmed ? { makesOffer: SITE.rooms.map((r) => ({ '@type': 'Offer', name: t.rooms.items[r.id].name, url: abs(lang, 'rooms') + '#' + r.id, priceSpecification: { '@type': 'UnitPriceSpecification', price: r.night, priceCurrency: 'COP', unitText: 'NIGHT' } })) } : {}),
  };
  if (sameAs.length) o.sameAs = sameAs;
  return o;
}

// ---------- bloques reutilizables ----------
function roomCard(lang, t, r, i, { link = true } = {}) {
  const it = t.rooms.items[r.id];
  const main = roomImgs(r)[0];
  return `<article class="room-card reveal d${(i % 4) + 1}">
    <button class="room-media" type="button" data-gallery="${r.id}" aria-label="${attr(t.rooms.viewPhotos)}: ${attr(it.name)}">
      ${img(main, it.alt, { sizes: '(min-width: 1180px) 360px, (min-width: 700px) 45vw, 92vw' })}
      <span class="badge">${icon('photo')}${fill(t.rooms.photos, { n: r.photos })}</span>
      ${r.balcony ? `<span class="badge badge-r">${icon('balcony')}${t.rooms.balcony}</span>` : ''}
    </button>
    <div class="room-body">
      <p class="room-type">${it.type}</p>
      <h3 class="room-name">${it.name}</h3>
      <p class="room-desc">${it.desc}</p>
      <ul class="room-meta"><li>${icon('users')}${fill(t.rooms.guests, { n: r.guests })}</li><li>${icon('bath')}${t.rooms.bath[r.bath]}</li>${r.balcony ? `<li>${icon('balcony')}${t.rooms.balcony}</li>` : ''}</ul>
      <div class="room-price"><strong>${money(lang, r.night)}</strong><span>/ ${t.rooms.perNight}</span></div>
      <div class="room-actions"><a class="btn btn-primary btn-sm" href="#tarifas" data-room="${r.id}">${t.rooms.book}</a>${link ? `<a class="link-arrow" href="${href(lang, 'rooms', `#${r.id}`)}">${t.rooms.details}${icon('arrow')}</a>` : ''}</div>
    </div>
  </article>`;
}

function amenitiesBlock(t) {
  return `<ul class="amenities">${SITE.amenities.map((a, i) => `<li class="reveal d${(i % 4) + 1}">${icon(a)}<span>${t.amenities.items[a]}</span></li>`).join('')}</ul>`;
}

function compareTable(lang, t) {
  const C = t.rooms.compare;
  const rows = [...SITE.rooms].sort((a, b) => a.night - b.night).map((r) => `<tr><th scope="row"><a href="#${r.id}">${t.rooms.items[r.id].name}</a><small>${t.rooms.items[r.id].type}</small></th><td><strong>${money(lang, r.night)}</strong></td><td>${t.rooms.bath[r.bath]}</td><td>${r.balcony ? `<span class="yes">${icon('check')}${C.yes}</span>` : C.no}</td></tr>`).join('');
  return `<div class="table-wrap reveal"><table class="compare"><thead><tr><th scope="col">${C.room}</th><th scope="col">${C.price}</th><th scope="col">${C.bath}</th><th scope="col">${C.balcony}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function contactSection(lang, t) {
  const c = SITE.contact;
  const C = t.contact;
  const channels = [
    ...c.lines.map((ln) => `<a class="channel" href="${waHref(ln.whatsapp, C.waMsg)}" rel="noopener" target="_blank" data-line="${ln.id}">${icon('whatsapp')}<span><strong>${C.lines[ln.id].label}</strong>${xml(ln.display)}<small>${C.lines[ln.id].hours}</small></span></a>`),
    c.email && `<a class="channel" href="mailto:${c.email}">${icon('mail')}<span><strong>${C.mail}</strong>${xml(c.email)}</span></a>`,
    c.instagram && `<a class="channel" href="${attr(c.instagram)}" rel="noopener" target="_blank">${icon('instagram')}<span><strong>${C.instagram}</strong>@habitaciones_fundadores</span></a>`,
  ].filter(Boolean);
  const roomOpts = `<option value="">${C.anyRoom}</option>` + SITE.rooms.map((r) => `<option value="${r.id}">${t.rooms.items[r.id].name} · ${strip(t.rooms.items[r.id].type)} · ${money(lang, r.night)}</option>`).join('');
  return `<section class="section section-contact" id="contacto" aria-labelledby="contact-title">
  <div class="container contact-grid">
    <div>
      ${sectionHead(C, { id: 'contact-title' })}
      <div class="channels reveal d3">${channels.join('')}</div>
      <p class="fine">${icon('clock')}${C.response}</p>
    </div>
    <form class="contact-form reveal d2" data-contact novalidate>
      <div class="field"><label for="f-name">${C.name} *</label><input id="f-name" name="name" autocomplete="name" required maxlength="80"></div>
      <div class="field-row">
        <div class="field"><label for="f-phone">${C.phone} *</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required maxlength="40"></div>
        <div class="field"><label for="f-email">${C.email}</label><input id="f-email" name="email" type="email" autocomplete="email" maxlength="120"></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="f-in">${C.checkin}</label><input id="f-in" name="in" type="date"></div>
        <div class="field"><label for="f-out">${C.checkout}</label><input id="f-out" name="out" type="date"></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="f-room">${C.room}</label><select id="f-room" name="room">${roomOpts}</select></div>
        <div class="field"><label for="f-guests">${C.guests}</label><select id="f-guests" name="guests"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></div>
      </div>
      <div class="field"><label for="f-msg">${C.message}</label><textarea id="f-msg" name="message" rows="4" maxlength="1500" placeholder="${attr(C.messagePh)}"></textarea></div>
      <input class="hp" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
      <label class="consent"><input type="checkbox" name="consent" required><span>${C.consent}</span></label>
      <button class="btn btn-wa btn-block" type="submit">${icon('whatsapp')}${C.submit}</button>
      <p class="form-status" data-status role="status"></p>
    </form>
  </div>
</section>`;
}

function calcSection(lang, t) {
  const C = t.calc;
  return `<section class="section section-calc" id="tarifas" aria-labelledby="calc-title">
  <div class="container">
    ${sectionHead(C, { id: 'calc-title', center: true })}
    <div class="calc reveal d2" data-calc>
      <form class="calc-form" novalidate>
        <div class="field"><label for="c-in">${C.checkin}</label><input id="c-in" type="date" name="in"></div>
        <div class="field"><label for="c-out">${C.checkout}</label><input id="c-out" type="date" name="out"></div>
        <div class="field"><label for="c-guests">${C.guests}</label><select id="c-guests" name="guests"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></div>
        <fieldset class="field seg"><legend>${C.currency}</legend>
          ${['COP', 'USD', 'EUR'].map((c, i) => `<label><input type="radio" name="cur" value="${c}"${i === 0 ? ' checked' : ''}><span>${c}</span></label>`).join('')}
        </fieldset>
        <div class="field field-room"><label for="c-room">${C.room}</label><select id="c-room" name="room">${SITE.rooms.map((r) => `<option value="${r.id}">${t.rooms.items[r.id].name} · ${strip(t.rooms.items[r.id].type)} · ${money(lang, r.night)}</option>`).join('')}</select></div>
      </form>
      <div class="calc-result" aria-live="polite">
        <p class="calc-tier" data-tier>${C.pickDates}</p>
        <dl class="calc-lines" data-lines></dl>
        <p class="calc-warn" data-warn hidden></p>
        <p class="calc-note" data-note></p>
        <div class="calc-actions"><button class="btn btn-wa" type="button" data-calc-wa>${icon('whatsapp')}${C.send}</button></div>
        <p class="fine">${icon('money')}${C.payNote}</p>
      </div>
    </div>
  </div>
</section>`;
}

// Lugares cercanos por grupos (config.nearbyGroups)
const NEAR_TOP = ['sanRafael', 'frisby', 'd1', 'parqueVida', 'cue', 'uniquindio'];
const NEAR_TOP_HEALTH = ['sanRafael', 'cardio', 'clinicaCentral', 'clinicaCafe', 'd1', 'parqueVida'];
const fmtM = (lang, m) => (m >= 1000 ? `${new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(Math.round(m / 100) / 10)} km` : `${m} m`);
function nearDist(lang, t, it) {
  if (it.car) return `<strong><span class="sr-only">${t.nearby.car}: </span>${icon('car')}≈ ${it.car} min</strong>`;
  const d = fmtM(lang, it.m);
  return `<strong><span class="sr-only">${t.nearby.walk}: </span>${icon('walk')}≈ ${d} · ${Math.max(1, Math.round(it.m / 75))} min</strong>`;
}
function nearTop(lang, t, ids = NEAR_TOP) {
  const all = SITE.nearbyGroups.flatMap((g) => g.items.map((it) => ({ ...it, icon: g.icon })));
  return `<ul class="near-top">${ids.map((id) => all.find((it) => it.id === id)).map((it) => `<li>${icon(it.icon)}<span>${t.nearby.items[it.id].replace(/ \(.*\)$/, '')}</span><b>${it.m >= 1000 ? '≈ ' : ''}${fmtM(lang, it.m)}</b></li>`).join('')}</ul>`;
}
function nearGroups(lang, t, ids) {
  const groups = SITE.nearbyGroups.filter((g) => !ids || ids.includes(g.id));
  return `<div class="near-groups">${groups.map((g, i) => `<section class="near-group reveal d${(i % 3) + 1}" aria-labelledby="near-${g.id}"><h3 id="near-${g.id}">${icon(g.icon)}${t.nearby.groups[g.id]}</h3><ul class="distances">${g.items.map((it) => `<li><span>${t.nearby.items[it.id]}</span>${nearDist(lang, t, it)}</li>`).join('')}</ul></section>`).join('')}</div>
    <p class="fine near-note">${icon('walk')}${t.nearby.note}</p>`;
}

function mapBox(t) {
  return `<div class="map-box reveal d2" data-map data-lat="${SITE.geo.lat}" data-lng="${SITE.geo.lng}" data-title="${attr(t.nearby.mapTitle)}">
      <div class="map-placeholder">
        ${markSvg('mark map-mark')}
        <p class="map-addr"><strong>${xml(SITE.address.street)}</strong><br>${xml(SITE.address.area)} · Armenia, Quindío</p>
        <button class="btn btn-primary" type="button" data-map-load>${icon('map')}${t.nearby.mapCta}</button>
        <p class="fine">${t.nearby.mapNote}</p>
      </div>
    </div>`;
}

// ---------- página de inicio ----------
function homeBody(lang, t) {
  const slides = ['hero-parquevida', 'hero-cocora', 'hero-filandia'];
  return `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero-media" data-slides>
    ${slides.map((n, i) => `<figure class="hero-slide${i === 0 ? ' is-active' : ''}">${img(n, t.hero.slides[i], { sizes: '100vw', eager: i === 0 })}</figure>`).join('')}
  </div>
  <div class="hero-scrim" aria-hidden="true"></div>
  <div class="container hero-inner">
    <h1 id="hero-title" class="hero-h1"><span class="eyebrow eyebrow-light reveal">${t.hero.eyebrow}</span><span class="hero-title reveal d1">${t.hero.title}</span></h1>
    <p class="hero-lead reveal d2">${t.hero.lead}</p>
    <div class="hero-ctas reveal d3"><a class="btn btn-primary btn-lg" href="#tarifas">${icon('calendar')}${t.hero.ctaPrimary}</a><a class="btn btn-glass btn-lg" href="#habitaciones">${t.hero.ctaSecondary}${icon('arrow')}</a></div>
    <ul class="hero-chips reveal d4">${t.hero.chips.map((c) => `<li>${icon('check')}${c}</li>`).join('')}</ul>
  </div>
  <form class="quick-book reveal d5" data-quickbook>
    <label class="qb-field"><span>${icon('calendar')}${t.calc.checkin}</span><input type="date" name="in" required></label>
    <label class="qb-field"><span>${icon('calendar')}${t.calc.checkout}</span><input type="date" name="out" required></label>
    <label class="qb-field qb-guests"><span>${icon('users')}${t.calc.guests}</span><select name="guests"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label>
    <button class="btn btn-primary" type="submit">${t.hero.ctaPrimary}${icon('arrow')}</button>
  </form>
  <div class="hero-dots" data-dots aria-hidden="true">${slides.map((_, i) => `<span${i === 0 ? ' class="is-active"' : ''}></span>`).join('')}</div>
</section>

<section class="section section-why" aria-labelledby="why-title">
  <div class="container">
    ${sectionHead(t.why, { id: 'why-title', center: true })}
    <div class="why-grid">
      ${t.why.items.map((it, i) => `<article class="why-card reveal d${i + 1}"><span class="why-icon">${icon(it.key)}</span><h3>${it.title}</h3><p>${it.desc}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="section section-rooms" id="habitaciones" aria-labelledby="rooms-title">
  <div class="container">
    ${sectionHead(t.rooms, { id: 'rooms-title' })}
    <div class="rooms-grid">${SITE.rooms.map((r, i) => roomCard(lang, t, r, i)).join('')}
      <a class="room-more reveal" href="${href(lang, 'rooms')}">${markSvg('mark')}<span>${t.rooms.all}</span>${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section section-amenities" aria-labelledby="amen-title">
  <div class="container">
    ${sectionHead({ eyebrow: t.amenities.eyebrow, title: t.amenities.title }, { id: 'amen-title', center: true })}
    ${amenitiesBlock(t)}
  </div>
</section>

<section class="section section-location" id="ubicacion" aria-labelledby="loc-title">
  <div class="container loc-grid">
    <div>
      ${sectionHead(t.nearby, { id: 'loc-title' })}
      ${nearTop(lang, t)}
      <div class="loc-actions"><a class="btn btn-ghost" href="${mapsUrl}" rel="noopener" target="_blank">${icon('map')}${t.nearby.google}</a><a class="btn btn-ghost" href="${wazeUrl}" rel="noopener" target="_blank">${icon('car')}${t.nearby.waze}</a></div>
    </div>
    ${mapBox(t)}
  </div>
  <div class="container">${nearGroups(lang, t)}</div>
</section>

<section class="section section-band" aria-labelledby="band-title">
  <div class="band-media">${img('room5-1', '', { sizes: '100vw' })}</div>
  <div class="container band-inner">
    ${sectionHead(t.healthBand, { id: 'band-title', light: true })}
    <ul class="ticks ticks-light reveal d3">${t.healthBand.points.map((p) => `<li>${icon('check')}${p}</li>`).join('')}</ul>
    <a class="btn btn-primary btn-lg reveal d4" href="${href(lang, 'health')}">${t.healthBand.cta}${icon('arrow')}</a>
  </div>
</section>

${calcSection(lang, t)}

<section class="section section-guide-teaser" id="guia" aria-labelledby="gt-title">
  <div class="container">
    ${sectionHead(t.guideTeaser, { id: 'gt-title' })}
    <div class="places-row">
      ${['parquevida', 'museo', 'cocora', 'filandia'].map((id, i) => {
        const p = SITE.places.find((x) => x.id === id);
        return `<a class="place-card reveal d${i + 1}" href="${href(lang, 'guide', `#${id}`)}">
        ${img(p.img, t.places[id].name, { sizes: '(min-width: 1100px) 280px, (min-width: 700px) 45vw, 80vw' })}
        <span class="place-card-body"><span class="place-time">${icon(p.mode === 'walk' ? 'walk' : 'car')}≈ ${p.min} min</span><span class="place-name">${t.places[id].name}</span></span>
      </a>`;
      }).join('')}
    </div>
    <a class="btn btn-ghost reveal" href="${href(lang, 'guide')}">${t.guideTeaser.cta}${icon('arrow')}</a>
  </div>
</section>

<section class="section section-rules" aria-labelledby="rules-title">
  <div class="container rules-grid">
    ${sectionHead(t.rules, { id: 'rules-title' })}
    <div>
      <ol class="rules">${t.rules.items.map((r, i) => `<li class="reveal d${(i % 3) + 1}"><span class="rule-num">${i + 1}</span><p>${r}</p></li>`).join('')}</ol>
      <a class="link-arrow" href="${href(lang, 'legal', '#terminos')}">${t.rules.cta}${icon('arrow')}</a>
    </div>
  </div>
</section>

<section class="section section-faq" id="preguntas" aria-labelledby="faq-title">
  <div class="container faq-wrap">
    ${sectionHead({ eyebrow: t.faq.eyebrow, title: t.faq.title }, { id: 'faq-title', center: true })}
    ${faqHtml(t.faq.items)}
  </div>
</section>

${contactSection(lang, t)}`;
}

// ---------- habitaciones ----------
function roomsBody(lang, t) {
  const P = t.roomsPage;
  const detail = (r, i) => {
    const it = t.rooms.items[r.id];
    const imgs = roomImgs(r);
    return `<article class="room-detail reveal" id="${r.id}" aria-labelledby="${r.id}-t">
      <div class="room-gallery g${imgs.length}">
        ${imgs.map((n, k) => `<button type="button" class="rg-item${k === 0 ? ' is-main' : ''}" data-gallery="${r.id}" data-index="${k}" aria-label="${attr(t.rooms.viewPhotos)}: ${attr(it.name)} · ${k + 1}">${img(n, `${it.alt} · ${k + 1}`, { sizes: k === 0 ? '(min-width: 1000px) 560px, 92vw' : '(min-width: 1000px) 270px, 45vw', eager: i === 0 && k === 0 })}</button>`).join('')}
      </div>
      <div class="room-detail-body">
        <p class="room-type">${it.type}</p>
        <h2 class="room-name" id="${r.id}-t">${it.name}</h2>
        <p class="room-desc">${it.desc}</p>
        <ul class="room-meta"><li>${icon('users')}${fill(t.rooms.guests, { n: r.guests })}</li><li>${icon('bath')}${t.rooms.bath[r.bath]}</li>${r.balcony ? `<li>${icon('balcony')}${t.rooms.balcony}</li>` : ''}<li>${icon('wifi')}${t.amenities.items.wifi}</li><li>${icon('tv')}${t.amenities.items.tv}</li><li>${icon('kitchen')}${t.amenities.items.kitchen}</li></ul>
        <div class="room-price"><strong>${money(lang, r.night)}</strong><span>/ ${t.rooms.perNight}</span></div>
        <div class="room-actions"><a class="btn btn-primary" href="#contacto" data-room="${r.id}">${icon('calendar')}${t.rooms.book}</a><button class="btn btn-ghost" type="button" data-gallery="${r.id}">${icon('photo')}${fill(t.rooms.photos, { n: r.photos })}</button></div>
      </div>
    </article>`;
  };
  return `
<section class="page-hero is-plain">
  <div class="container page-hero-inner">
    ${breadcrumb(lang, t, t.nav.rooms)}
    <h1 class="page-title reveal">${P.h1}</h1>
    <p class="page-lead reveal d1">${P.lead}</p>
    <ul class="hero-chips hero-chips-dark reveal d2">${t.hero.chips.map((c) => `<li>${icon('check')}${c}</li>`).join('')}</ul>
  </div>
</section>
<section class="section section-tight"><div class="container rooms-list">${SITE.rooms.map(detail).join('')}</div></section>
<section class="section section-soft"><div class="container">
  ${sectionHead({ eyebrow: t.rooms.eyebrow, title: t.rooms.compare.title, lead: t.rooms.compare.lead }, { center: true })}
  ${compareTable(lang, t)}
</div></section>
<section class="section"><div class="container two-col">
  <div><h2 class="section-title reveal">${P.includedTitle}</h2>${amenitiesBlock(t)}</div>
  <div class="good-card reveal d2"><h2 class="section-title">${P.goodTitle}</h2><ul class="ticks">${P.good.map((g) => `<li>${icon('check')}${g}</li>`).join('')}</ul>
  <a class="link-arrow" href="${href(lang, 'legal', '#terminos')}">${t.rules.cta}${icon('arrow')}</a></div>
</div></section>
${contactSection(lang, t)}`;
}

// ---------- hospedaje cerca de clínicas ----------
function healthBody(lang, t) {
  const H = t.health;
  return `
<section class="page-hero has-image">
  <div class="page-hero-media">${img('hero-parquevida', t.hero.slides[0], { sizes: '100vw', eager: true })}</div>
  <div class="container page-hero-inner">
    ${breadcrumb(lang, t, t.nav.health)}
    <h1 class="page-title reveal">${H.h1}</h1>
    <p class="page-lead reveal d1">${H.lead}</p>
    <div class="hero-ctas reveal d2"><a class="btn btn-primary btn-lg" href="#contacto">${H.cta}${icon('arrow')}</a></div>
  </div>
</section>
<section class="section"><div class="container two-col">
  <div>
    ${sectionHead({ eyebrow: t.nav.location, title: H.clinicsTitle, lead: H.clinicsLead })}
    ${nearTop(lang, t, NEAR_TOP_HEALTH)}
    <div class="loc-actions"><a class="btn btn-ghost" href="${mapsUrl}" rel="noopener" target="_blank">${icon('map')}${t.nearby.google}</a><a class="btn btn-ghost" href="${wazeUrl}" rel="noopener" target="_blank">${icon('car')}${t.nearby.waze}</a></div>
  </div>
  ${mapBox(t)}
</div><div class="container">${nearGroups(lang, t, ['health', 'food', 'parks'])}</div></section>
<section class="section section-soft"><div class="container">
  ${sectionHead({ eyebrow: t.healthBand.eyebrow, title: H.benefitsTitle }, { center: true })}
  <div class="profiles">${H.benefits.map((b, i) => `<article class="profile reveal d${(i % 3) + 1}">${icon(b.icon)}<h3>${b.title}</h3><p>${b.text}</p></article>`).join('')}</div>
</div></section>
<section class="section"><div class="container">
  ${sectionHead({ eyebrow: t.nav.book, title: H.stepsTitle }, { center: true })}
  <ol class="steps">${H.steps.map((s, i) => `<li class="reveal d${i + 1}"><span class="step-num">${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')}</ol>
</div></section>
<section class="section section-soft"><div class="container">
  ${sectionHead({ eyebrow: t.rooms.eyebrow, title: t.rooms.title }, { center: true })}
  <div class="rooms-grid rooms-grid-2">${SITE.rooms.filter((r) => r.bath === 'private').map((r, i) => roomCard(lang, t, r, i)).join('')}</div>
  <p class="center"><a class="link-arrow" href="${href(lang, 'rooms')}">${t.rooms.all}${icon('arrow')}</a></p>
</div></section>
<section class="section section-faq"><div class="container faq-wrap">
  ${sectionHead({ eyebrow: t.faq.eyebrow, title: H.faqTitle }, { center: true })}
  ${faqHtml(H.faq)}
  <p class="note">${icon('alert')}${H.disclaimer}</p>
</div></section>
${contactSection(lang, t)}`;
}

// ---------- guía ----------
function guideBody(lang, t) {
  const G = t.guide;
  const gIcons = ['plane', 'bus', 'car'];
  const tIcons = ['rain', 'money', 'bus', 'alert'];
  return `
<section class="page-hero has-image">
  <div class="page-hero-media">${img('hero-cocora', t.hero.slides[1], { sizes: '100vw', eager: true })}</div>
  <div class="container page-hero-inner">
    ${breadcrumb(lang, t, t.nav.guide)}
    <h1 class="page-title reveal">${G.h1}</h1>
    <p class="page-lead reveal d1">${G.lead}</p>
  </div>
</section>
<section class="section"><div class="container two-col">
  <div><h2 class="section-title reveal">${G.introTitle}</h2>${G.intro.map((p, i) => `<p class="prose reveal d${i + 1}">${p}</p>`).join('')}</div>
  <figure class="framed reveal d2">${img('place-parquevida', t.places.parquevida.name, { sizes: '(min-width: 1000px) 45vw, 92vw' })}</figure>
</div></section>
<section class="section section-soft"><div class="container">
  ${sectionHead({ eyebrow: t.nav.guide, title: G.gettingTitle }, { center: true })}
  <div class="cards-3">${G.getting.map((g, i) => `<article class="info-card reveal d${i + 1}">${icon(gIcons[i])}<h3>${g.title}</h3><p>${g.text}</p></article>`).join('')}</div>
</div></section>
<section class="section"><div class="container">
  ${sectionHead({ eyebrow: t.guideTeaser.eyebrow, title: G.placesTitle, lead: G.placesLead })}
  <div class="places-list">
    ${SITE.places.map((p, i) => {
      const pl = t.places[p.id];
      return `<article class="place-row reveal" id="${p.id}">
      <figure>${img(p.img, pl.name, { sizes: '(min-width: 900px) 46vw, 92vw' })}</figure>
      <div class="place-row-body">
        <span class="place-index">${String(i + 1).padStart(2, '0')}</span>
        <h3>${pl.name}</h3>
        <p class="place-time">${icon(p.mode === 'walk' ? 'walk' : 'car')}≈ ${p.min} min ${p.mode === 'walk' ? G.walk : G.car} · ${p.km} km</p>
        <p>${pl.desc}</p>
        <p class="tip">${icon('sparkle')}${pl.tip}</p>
        <a class="link-arrow" href="https://www.openstreetmap.org/?mlat=${p.lat}&amp;mlon=${p.lng}#map=15/${p.lat}/${p.lng}" rel="noopener" target="_blank">${icon('map')}OpenStreetMap${icon('external')}</a>
      </div>
    </article>`;
    }).join('')}
  </div>
</div></section>
<section class="section section-night"><div class="container">
  ${sectionHead({ eyebrow: t.nav.guide, title: G.weekTitle, lead: G.weekLead }, { light: true, center: true })}
  <ol class="week">${G.week.map((d, i) => `<li class="reveal d${(i % 4) + 1}"><span class="week-day">${d.day}</span><h3>${d.title}</h3><p>${d.text}</p></li>`).join('')}</ol>
</div></section>
<section class="section"><div class="container two-col">
  <div><h2 class="section-title reveal">${G.foodTitle}</h2><ul class="food">${G.food.map((f, i) => `<li class="reveal d${i + 1}">${icon(i === 0 ? 'coffee' : 'food')}<div><h3>${f.name}</h3><p>${f.desc}</p></div></li>`).join('')}</ul></div>
  <div><h2 class="section-title reveal">${G.tipsTitle}</h2><ul class="food">${G.tips.map((f, i) => `<li class="reveal d${i + 1}">${icon(tIcons[i])}<div><h3>${f.title}</h3><p>${f.text}</p></div></li>`).join('')}</ul></div>
</div></section>
<section class="section section-cta"><div class="container cta-inner">
  ${markSvg('mark cta-mark')}
  <h2 class="section-title reveal">${G.cta}</h2>
  <div class="hero-ctas reveal d1"><a class="btn btn-primary btn-lg" href="${href(lang, 'home', '#tarifas')}">${t.hero.ctaPrimary}${icon('arrow')}</a><a class="btn btn-ghost btn-lg" href="${href(lang, 'rooms')}">${t.hero.ctaSecondary}</a></div>
</div></section>`;
}

// ---------- políticas ----------
function legalBody(lang, t) {
  const Lg = t.legal;
  return `
<section class="page-hero is-plain">
  <div class="container page-hero-inner">
    ${breadcrumb(lang, t, t.footer.legalTitle)}
    <h1 class="page-title reveal">${Lg.h1}</h1>
    <p class="page-lead reveal d1">${Lg.lead}</p>
    <p class="fine reveal d2">${icon('clock')}${Lg.updated}</p>
  </div>
</section>
<section class="section legal-section"><div class="container legal-grid">
  <nav class="legal-toc" aria-label="${attr(Lg.toc)}"><p class="eyebrow">${Lg.toc}</p><ol>${Lg.sections.map((s) => `<li><a href="#${s.id}">${s.title}</a></li>`).join('')}</ol></nav>
  <div class="legal-body">${Lg.sections.map((s) => `<article class="legal-block" id="${s.id}"><h2>${s.title}</h2>${s.html}</article>`).join('')}</div>
</div></section>`;
}

function notFoundPage(lang, t) {
  const body = `<section class="page-hero is-plain not-found"><div class="container page-hero-inner">
    ${markSvg('mark nf-mark')}
    <p class="nf-code">404</p>
    <h1 class="page-title">${t.notFound.title}</h1>
    <p class="page-lead">${t.notFound.text}</p>
    <div class="hero-ctas"><a class="btn btn-primary btn-lg" href="${href(lang, 'home')}">${t.notFound.cta}</a><a class="btn btn-ghost btn-lg" href="${href(lang, 'rooms')}">${t.nav.rooms}</a></div>
    <ul class="footer-langs">${LANGS.map((l) => `<li><a href="${href(l, 'home')}" hreflang="${l}" lang="${l}">${T[l].name}</a></li>`).join('')}</ul>
  </div></section>`;
  return page(lang, 'home', t, { title: t.seo.notFound.title, description: t.seo.notFound.description, noindex: true }, body, [])
    .replace('class="page-home"', 'class="page-404"')
    .replace(' is-over-hero', '');
}

// ---------- escritura ----------
function write(relPath, content) {
  const f = path.join(DIST, relPath);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
fs.cpSync(path.join(ROOT, 'assets'), path.join(DIST, 'assets'), { recursive: true });
fs.cpSync(path.join(ROOT, 'src', 'css'), path.join(DIST, 'css'), { recursive: true });
fs.cpSync(path.join(ROOT, 'src', 'js'), path.join(DIST, 'js'), { recursive: true });

let count = 0;
for (const lang of LANGS) {
  const t = deepFill(T[lang], vars(lang));
  const heroPre = `<link rel="preload" as="image" href="${asset('img/hero-parquevida-1280.webp')}" imagesrcset="${CREDITS['hero-parquevida'].widths.map((w) => `${asset(`img/hero-parquevida-${w}.webp`)} ${w}w`).join(', ')}" imagesizes="100vw" fetchpriority="high">\n`;
  const site = { '@context': 'https://schema.org', '@type': 'WebSite', name: BRAND, url: abs(lang, 'home'), inLanguage: lang, publisher: { '@id': `${ORIGIN}${BASE}#lodging` } };

  write(rel(lang, 'home') + 'index.html', page(lang, 'home', t, { title: t.seo.home.title, description: t.seo.home.description, preload: heroPre }, homeBody(lang, t), [site, lodgingLd(lang, t), faqLd(t.faq.items)]));
  write(rel(lang, 'rooms') + 'index.html', page(lang, 'rooms', t, { title: t.seo.rooms.title, description: t.seo.rooms.description }, roomsBody(lang, t), [breadcrumbLd(lang, t, 'rooms', t.nav.rooms), lodgingLd(lang, t)]));
  write(rel(lang, 'health') + 'index.html', page(lang, 'health', t, { title: t.seo.health.title, description: t.seo.health.description, preload: heroPre }, healthBody(lang, t), [breadcrumbLd(lang, t, 'health', t.nav.health), faqLd(t.health.faq)]));
  const attractions = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: strip(t.guide.placesTitle),
    itemListElement: SITE.places.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'TouristAttraction', name: strip(t.places[p.id].name), description: strip(t.places[p.id].desc), image: ORIGIN + full(p.img), geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lng }, url: abs(lang, 'guide') + '#' + p.id } })),
  };
  write(rel(lang, 'guide') + 'index.html', page(lang, 'guide', t, { title: t.seo.guide.title, description: t.seo.guide.description }, guideBody(lang, t), [breadcrumbLd(lang, t, 'guide', t.nav.guide), attractions]));
  write(rel(lang, 'legal') + 'index.html', page(lang, 'legal', t, { title: t.seo.legal.title, description: t.seo.legal.description }, legalBody(lang, t), [breadcrumbLd(lang, t, 'legal', t.footer.legalTitle)]));
  count += PAGES.length;
}
write('404.html', notFoundPage(SITE.defaultLang, deepFill(T[SITE.defaultLang], vars(SITE.defaultLang))));

// sitemap con alternativas hreflang e imágenes
const sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'];
for (const p of PAGES) for (const l of LANGS) {
  sm.push(`<url><loc>${abs(l, p)}</loc><lastmod>${TODAY}</lastmod><changefreq>${p === 'legal' ? 'yearly' : 'monthly'}</changefreq><priority>${p === 'home' ? '1.0' : p === 'legal' ? '0.3' : '0.8'}</priority>`);
  for (const a of LANGS) sm.push(`  <xhtml:link rel="alternate" hreflang="${a}" href="${abs(a, p)}"/>`);
  sm.push(`  <xhtml:link rel="alternate" hreflang="x-default" href="${abs(XDEF, p)}"/>`);
  if (p === 'rooms') for (const r of SITE.rooms) for (const n of roomImgs(r)) sm.push(`  <image:image><image:loc>${ORIGIN + full(n)}</image:loc></image:image>`);
  if (p === 'home') for (const n of ['hero-parquevida', 'room4-1', 'room5-1']) sm.push(`  <image:image><image:loc>${ORIGIN + full(n)}</image:loc></image:image>`);
  if (p === 'guide') for (const pl of SITE.places) sm.push(`  <image:image><image:loc>${ORIGIN + full(pl.img)}</image:loc></image:image>`);
  sm.push('</url>');
}
sm.push('</urlset>');
write('sitemap.xml', sm.join('\n') + '\n');
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}${BASE}sitemap.xml\n`);

const es = T[SITE.defaultLang];
const en = T.en || es;
const vEs = vars(SITE.defaultLang);
const vEn = vars(T.en ? 'en' : SITE.defaultLang);
write('llms.txt', `# ${BRAND} — Armenia, Quindío, Colombia

> ${strip(fill(es.seo.home.description, vEs))}

> ${strip(fill(en.seo.home.description, vEn))}

## Pages
${PAGES.flatMap((p) => LANGS.map((l) => `- [${strip(fill(T[l].seo[p].title, vars(l)))}](${abs(l, p)})`)).join('\n')}

## Facts
- Type: guesthouse with 5 private rooms (2 guests each) in the Fundadores neighbourhood, north of Armenia, Quindío, Colombia
- Address: ${SITE.address.street}, ${SITE.address.area}, Armenia, Quindío
- Nearby: Parque Fundadores 100 m, Clínica San Rafael 100 m, Parque de la Vida 300 m, Clínica Central / Clínica del Café 300 m
- Prices per night: ${SITE.rooms.map((r) => `Room ${r.n} ${r.night} COP (${r.bath}${r.balcony ? ', balcony' : ''})`).join('; ')}
- Included: Wi-Fi, TV, shared kitchen, bed linen, towels, toiletries, cleaning, 24/7 smart-lock access
- Check-in ${SITE.checkin} · Check-out ${SITE.checkout} · Free cancellation up to ${SITE.cancelHours} h before arrival · No pets · No smoking in rooms
- Payment on arrival: cash, bank transfer, Nequi, Daviplata
- Contact (WhatsApp): ${SITE.contact.lines.map((l) => l.display).join(' / ')} · ${SITE.contact.email}
- Languages on site: ${LANGS.join(', ')} · Languages spoken: Spanish, English, French
`);

write('humans.txt', `/* TEAM */\nDiseño y desarrollo: ${SITE.author}\nUbicación: Armenia, Quindío, Colombia\n\n/* SITE */\nÚltima actualización: ${TODAY}\nIdiomas: ${LANGS.join(', ')}\nEstándares: HTML5, CSS3, JavaScript sin dependencias\n`);

write('manifest.webmanifest', JSON.stringify({
  name: `${BRAND} · Armenia, Quindío`, short_name: 'Fundadores', description: strip(fill(es.seo.home.description, vEs)),
  lang: SITE.defaultLang, start_url: BASE, scope: BASE, display: 'standalone', background_color: '#F6F1E8', theme_color: '#2F4B5E',
  icons: [
    { src: `${BASE}assets/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
    { src: `${BASE}assets/icons/icon-512.png`, sizes: '512x512', type: 'image/png' },
    { src: `${BASE}assets/icons/icon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    { src: `${BASE}assets/icons/favicon.svg`, sizes: 'any', type: 'image/svg+xml' },
  ],
}, null, 2) + '\n');

write('assets/icons/favicon.svg', markStandalone() + '\n');
write('.nojekyll', '');
const host = new URL(SITE.baseUrl).host;
if (!host.endsWith('github.io')) write('CNAME', host + '\n');

const VERSION = crypto.createHash('sha1').update(V.css + V.js + V.theme + TODAY + count).digest('hex').slice(0, 10);
write('sw.js', `// Service worker de Habitaciones Fundadores (generado por scripts/build.mjs). Versión ${VERSION}
const CACHE = 'fundadores-${VERSION}';
const CORE = ${JSON.stringify([BASE, `${BASE}css/styles.css?v=${V.css}`, `${BASE}js/app.js?v=${V.js}`, `${BASE}js/theme.js?v=${V.theme}`, `${BASE}assets/fonts/fraunces-latin.woff2`, `${BASE}assets/fonts/manrope-latin.woff2`, `${BASE}assets/icons/favicon.svg`, `${BASE}404.html`])};
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(new Request(r, { cache: 'no-cache' })).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); return res; })
      .catch(() => caches.match(r).then((m) => m || caches.match('${BASE}'))));
    return;
  }
  e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => { if (res.ok && /\\/(assets|css|js)\\//.test(r.url)) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); } return res; })));
});
`);

console.log(`✓ ${count} páginas en ${LANGS.length} idioma(s) [${LANGS.join(', ')}] + 404, sitemap, robots, llms.txt, manifest, sw.js → dist/`);
if (LANGS.length < SITE.languages.length) console.log('  (faltan idiomas: ' + SITE.languages.filter((l) => !T[l]).join(', ') + ')');

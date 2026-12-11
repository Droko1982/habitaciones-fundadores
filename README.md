# Habitaciones Fundadores

Sitio web de **Habitaciones Fundadores**, hospedaje de cinco habitaciones en el barrio Fundadores, norte de Armenia, Quindío (Colombia), a 300 m del Parque de la Vida y cerca de las clínicas del norte.

**En línea:** https://droko1982.github.io/habitaciones-fundadores/

## Qué tiene

- **5 idiomas con páginas reales** (español, inglés, francés, alemán y portugués), cada una con su URL propia y `hreflang`.
- **5 páginas por idioma:** inicio, habitaciones, hospedaje cerca de clínicas, guía de Armenia y el Quindío, y políticas.
- **Modo claro y oscuro**, que respeta la preferencia del sistema.
- **Reservas por WhatsApp:** la calculadora y el formulario arman el mensaje. Se usa la línea correcta según la hora de Colombia: la de fin de semana va de viernes 5:30 p. m. a sábado 6:30 p. m.
- **Asistente** con respuestas inmediatas a las preguntas frecuentes, en los 5 idiomas.
- **Galería de fotos reales** por habitación, comparador de precios y mapa que solo carga si el visitante lo pide.
- **Políticas:** términos y condiciones, cancelación, normas de la casa, privacidad (Ley 1581 de 2012), cookies, prevención ESCNNA (Ley 679 de 2001 y Ley 1336 de 2009), accesibilidad y créditos de imágenes.
- **SEO:**
  - Datos estructurados: `LodgingBusiness` con habitaciones y precios, `FAQPage`, `BreadcrumbList` y `TouristAttraction`.
  - Sitemap con imágenes, `robots.txt` y `llms.txt`.
  - Open Graph y metadatos geográficos.
- **Rendimiento:** imágenes WebP responsivas, fuentes propias, cero dependencias, funciona sin conexión y se puede instalar como app (PWA).

## Cómo se edita

| Qué | Dónde |
|---|---|
| Datos del negocio: teléfonos, precios, horarios, habitaciones, cercanías | `scripts/config.mjs` |
| Textos en español (fuente) | `scripts/i18n/es.mjs` |
| Textos en los otros idiomas | `scripts/i18n/{en,fr,de,pt}.mjs` |
| Diseño | `src/css/styles.css` |
| Interacción | `src/js/app.js` |
| Fotos originales | `fotos/habitaciones/habitacionN_*.jpg`; después se corre `python -I scripts/images.py` |
| Logo (emblema casa-pin con cerradura) | `scripts/icons.mjs` (`MARK_LOOP`, `MARK_KEY`); íconos PNG y `og.jpg` con `PLAYWRIGHT=ruta/a/node_modules/playwright node scripts/brand-assets.mjs` |

```bash
npm run check   # verifica que los 4 idiomas tengan la misma estructura que el español
npm run build   # genera dist/
npm run serve   # vista previa en http://localhost:8791/habitaciones-fundadores/
```

No se edita nada dentro de `dist/`: se genera de nuevo en cada construcción.

## Publicación

Cada `git push` a `main` ejecuta `.github/workflows/pages.yml`, que verifica las traducciones, construye el sitio y lo publica en GitHub Pages.

**Dominio propio:**
1. En el repo, crea la variable `SITE_URL` (Settings → Secrets and variables → Actions → Variables) con el valor `https://www.tudominio.com`.
2. Apunta el DNS a GitHub Pages.
3. Escribe el dominio en Settings → Pages.

El build genera el `CNAME` y todas las URL, el sitemap y las etiquetas canónicas con el dominio nuevo.

## Historia

Hasta diciembre de 2026 el sitio era una aplicación Django con solo dos idiomas, y su formulario no enviaba las solicitudes. Ese código sigue en el historial de git.

Datos pendientes del dueño: ver [PENDIENTES.md](PENDIENTES.md).

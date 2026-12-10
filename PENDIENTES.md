# Pendientes antes del dominio propio

Cada dato se cambia en `scripts/config.mjs`, salvo que se indique otro archivo. Al hacer `git push`, el sitio se actualiza solo.

## Obligatorio o muy recomendable

- [ ] **RNT (Registro Nacional de Turismo):** es obligatorio para prestar servicios de alojamiento (Ley 2068 de 2020). Cuando lo tengas, ponlo en `legal.rnt` y aparecerá en el pie de página.
- [ ] **Razón social y NIT o cédula del responsable:** van en `legal.businessName` y `legal.nit`. Se usan en la política de privacidad.
- [ ] **Hora de llegada:** el sitio anterior decía 2:00 p. m. en una parte y 3:00 p. m. en otra. Quedó **2:00 p. m.** (`checkin`).
- [ ] **Horas de silencio:** se propusieron de **10:00 p. m. a 7:00 a. m.** (`quietFrom` y `quietTo`). Confírmalas o cámbialas.
- [ ] **Cancelación:** quedó *gratis hasta 24 h antes*, como decía el sitio anterior. La política agrega que, si se acordó un anticipo, se reembolsa dentro del plazo y que, si se cancela tarde o no se llega, se puede retener la primera noche. Revisa que estés de acuerdo; el texto está en `scripts/i18n/es.mjs`, sección `legal`.
- [ ] **Visitas:** las normas dicen que se anuncian y que no pueden pasar la noche sin registrarse. Confírmalo.

## Para mejorar la confianza y el SEO

- [ ] **Perfil de Negocio de Google:** pon el enlace a las reseñas en `contact.googleReviewsUrl`. Las reseñas del sitio anterior no se publicaron porque no se podía comprobar que fueran reales.
- [ ] **Facebook:** el enlace anterior llevaba a otra página («conversational.english»). Si hay página propia, va en `contact.facebook`.
- [ ] **Google Search Console:** cuando haya dominio, verifícalo y envía `sitemap.xml`.
- [ ] **Código postal exacto:** va en `address.postalCode`.
- [ ] **Datos de las habitaciones** que el sitio anterior tenía pero no mostraba, y que no se publicaron por no estar confirmados: tipo de cama (doble o queen), metros cuadrados y piso. Si los confirmas, se pueden agregar.
- [ ] **Fotos:** las habitaciones 4 y 5 tienen dos fotos casi iguales (`_main` y `_1`). Una foto distinta, o una de la fachada, la cocina o el balcón, sumaría mucho.
- [ ] **Tarifas especiales:** el sitio invita a preguntar por tarifa especial desde 7 noches, sin publicar un valor. Si quieres publicar descuentos semanales o mensuales, se agregan.
- [ ] **Accesibilidad:** si hay escaleras o la entrada es a nivel, conviene decirlo en las preguntas frecuentes.

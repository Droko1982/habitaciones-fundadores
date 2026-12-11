// Textos en ESPAÑOL (idioma fuente). Los demás idiomas siguen exactamente estas claves.
// Marcadores entre llaves, ej. {checkin}, se reemplazan al construir: NO traducirlos.
// Las cadenas pueden llevar HTML simple (<em>, <strong>, <a>, <ul>, <li>, <p>, <br>, <h3>, <table>…).

export default {
  code: 'es',
  locale: 'es_CO',
  name: 'Español',
  short: 'ES',

  slugs: { rooms: 'habitaciones', health: 'hospedaje-cerca-clinicas-armenia', guide: 'guia-armenia-quindio', legal: 'politicas' },

  seo: {
    siteName: 'Habitaciones Fundadores · Hospedaje en Armenia, Quindío',
    home: {
      title: 'Habitaciones Fundadores | Hospedaje en el norte de Armenia, Quindío',
      description: 'Habitaciones cómodas en el barrio Fundadores de Armenia, a 300 m del Parque de la Vida y cerca de las clínicas. Wi-Fi, cocina comunal y acceso 24 h. Desde {minPrice} la noche.',
    },
    rooms: {
      title: 'Habitaciones y precios por noche en Armenia | Habitaciones Fundadores',
      description: 'Cinco habitaciones en Armenia, Quindío, desde {minPrice} hasta {maxPrice} por noche: baño privado o compartido, balcón, Wi-Fi, TV y cocina comunal. Fotos reales.',
    },
    health: {
      title: 'Hospedaje cerca de clínicas en Armenia, Quindío | Habitaciones Fundadores',
      description: 'Alojamiento para pacientes y acompañantes a 100 m de la Clínica San Rafael y a 300 m del complejo de clínicas del norte de Armenia. Acceso 24 h y cocina comunal.',
    },
    guide: {
      title: 'Qué hacer en Armenia y el Quindío: guía local | Habitaciones Fundadores',
      description: 'Guía de Armenia y el Quindío desde el barrio Fundadores: Parque de la Vida, Museo del Oro Quimbaya, Valle de Cocora, Filandia, Parque del Café y más.',
    },
    legal: {
      title: 'Términos, privacidad y normas de la casa | Habitaciones Fundadores',
      description: 'Términos y condiciones de hospedaje, política de privacidad (Ley 1581 de 2012), cancelación, normas de la casa y prevención de la ESCNNA de Habitaciones Fundadores, Armenia.',
    },
    notFound: { title: 'Página no encontrada | Habitaciones Fundadores', description: 'Esta página no existe. Vuelve al inicio de Habitaciones Fundadores, hospedaje en Armenia, Quindío.' },
    keywords: 'hospedaje Armenia Quindío, habitaciones Armenia, hotel norte de Armenia, hospedaje barrio Fundadores, hospedaje cerca Parque de la Vida, hospedaje cerca Clínica San Rafael Armenia, alojamiento cerca de clínicas Armenia, habitaciones por noche Armenia, hospedaje económico Armenia, dónde dormir en Armenia Colombia, alojamiento Eje Cafetero',
  },

  nav: {
    home: 'Inicio',
    rooms: 'Habitaciones',
    health: 'Cerca de clínicas',
    location: 'Ubicación',
    guide: 'Guía del Quindío',
    faq: 'Preguntas',
    contact: 'Contacto',
    calc: 'Tarifas',
    book: 'Reservar',
    menu: 'Menú',
    close: 'Cerrar',
    skip: 'Saltar al contenido',
    langLabel: 'Idioma',
    themeLabel: 'Cambiar entre modo claro y oscuro',
    backTop: 'Volver arriba',
    breadcrumbHome: 'Inicio',
    policies: 'Políticas',
    gallery: 'Galería de fotos',
  },

  hero: {
    eyebrow: 'Barrio Fundadores · Armenia, Quindío',
    title: 'Tu hogar en el <em>norte de Armenia</em>',
    lead: 'Cinco habitaciones cómodas a 300 m del Parque de la Vida y a pasos de las principales clínicas de la ciudad. Wi-Fi, cocina comunal y acceso las 24 horas con cerradura inteligente.',
    ctaPrimary: 'Ver disponibilidad',
    ctaSecondary: 'Ver habitaciones',
    chips: ['Desde {minPrice} la noche', 'Acceso 24 horas', 'Wi-Fi y cocina comunal', 'Cancelación gratis hasta {cancelHours} h antes'],
    slides: [
      'Lago y senderos del Parque de la Vida, a 300 metros de Habitaciones Fundadores',
      'Palmas de cera en el Valle de Cocora, Salento, Quindío',
      'Calle de casas coloridas en Filandia, Quindío',
    ],
  },

  why: {
    eyebrow: 'Por qué Fundadores',
    title: 'La calma de un barrio verde, <em>cerca de todo</em>',
    lead: 'Estamos en el norte de Armenia, una de las zonas más tranquilas y mejor ubicadas de la ciudad: parques para caminar, clínicas, supermercados y transporte a toda la ciudad.',
    items: [
      { key: 'tree', title: 'Entre dos parques', desc: 'A 100 m del Parque Fundadores y a 300 m del Parque de la Vida, el gran pulmón verde de Armenia, con lagos, senderos y guaduales.' },
      { key: 'health', title: 'Cerca de las clínicas', desc: 'La Clínica San Rafael queda a 100 m y el complejo de clínicas del norte (Clínica Central y Clínica del Café) a unos 300 m.' },
      { key: 'smartlock', title: 'Llega a cualquier hora', desc: 'Acceso 24/7 con cerradura inteligente: tu código es personal y entras sin esperar a nadie, también de madrugada.' },
      { key: 'kitchen', title: 'Como en casa', desc: 'Cocina comunal equipada, Wi-Fi, TV, ropa de cama, toallas, implementos de aseo y limpieza incluidos.' },
    ],
  },

  rooms: {
    eyebrow: 'Las habitaciones',
    title: 'Cinco habitaciones, <em>un mismo cuidado</em>',
    lead: 'Fotos reales de cada habitación. Todas incluyen TV, escritorio, silla, closet, mesa de noche, Wi-Fi y acceso a la cocina comunal.',
    from: 'Por noche',
    perNight: 'noche',
    guests: 'Hasta {n} huéspedes',
    bath: { private: 'Baño privado', 'private-ext': 'Baño privado externo', shared: 'Baño compartido' },
    balcony: 'Balcón',
    photos: '{n} fotos',
    viewPhotos: 'Ver fotos',
    book: 'Reservar esta habitación',
    details: 'Ver detalles',
    all: 'Ver todas las habitaciones',
    items: {
      r1: { name: 'Habitación 1', type: 'Baño privado externo', desc: 'Amplia y luminosa, con escritorio, silla y repisas abiertas. Su baño es privado y está fuera de la habitación, solo para sus huéspedes.', alt: 'Habitación 1 con cama doble, escritorio y repisas' },
      r2: { name: 'Habitación 2', type: 'Baño compartido', desc: 'Cómoda y bien equipada, con un closet de madera de gran tamaño. Una excelente relación entre precio y espacio.', alt: 'Habitación 2 con cama doble y closet de madera' },
      r3: { name: 'Habitación 3', type: 'Económica · baño compartido', desc: 'Nuestra opción más económica, con ventana amplia y todo lo esencial para descansar bien después de un día largo.', alt: 'Habitación 3 con cama doble y ventana con cortinas' },
      r4: { name: 'Habitación 4', type: 'Premium · baño privado y balcón', desc: 'La más completa: baño privado, balcón y ventanales con luz natural. La preferida para estadías largas y para quien quiere más privacidad.', alt: 'Habitación 4 con cama doble, ventanales y balcón' },
      r5: { name: 'Habitación 5', type: 'Superior · baño privado', desc: 'Baño privado dentro de la habitación y closet amplio: privacidad para descansar, trabajar o recuperarte con tranquilidad.', alt: 'Habitación 5 con cama doble y baño privado' },
    },
    compare: {
      title: 'Compara las habitaciones',
      lead: 'Todas para hasta dos huéspedes. El precio es por habitación y por noche.',
      room: 'Habitación',
      price: 'Precio por noche',
      bath: 'Baño',
      balcony: 'Balcón',
      yes: 'Con balcón',
      no: 'Sin balcón',
    },
  },

  amenities: {
    eyebrow: 'Incluido en tu tarifa',
    title: 'Todo lo necesario, <em>sin costos extra</em>',
    items: {
      wifi: 'Wi-Fi gratis ilimitado',
      tv: 'TV con canales nacionales e internacionales',
      linen: 'Ropa de cama y toallas',
      toiletries: 'Implementos de aseo',
      cleaning: 'Servicio de limpieza',
      kitchen: 'Cocina comunal equipada',
      closet: 'Closet',
      desk: 'Escritorio y silla',
      nightstand: 'Mesa de noche',
      smartlock: 'Acceso 24/7 con cerradura inteligente',
    },
  },

  nearby: {
    eyebrow: 'Ubicación',
    title: 'En el norte de Armenia, <em>a pasos de todo</em>',
    lead: 'Barrio Fundadores, una zona residencial, verde y segura, con transporte público hacia toda la ciudad.',
    items: {
      oxxo: 'Tienda Oxxo',
      parqueFundadores: 'Parque Fundadores',
      sanRafael: 'Clínica San Rafael',
      d1: 'Supermercado D1',
      parqueVida: 'Parque de la Vida',
      clinicas: 'Complejo de clínicas (Clínica Central y Clínica del Café)',
      parking: 'Parqueadero privado 24 h (pago)',
      unicentro: 'Centro Comercial Unicentro',
      centro: 'Centro de Armenia',
      uniquindio: 'Universidad del Quindío',
      terminal: 'Terminal de Transportes',
      airport: 'Aeropuerto Internacional El Edén (AXM)',
    },
    walk: 'a pie',
    car: 'en carro',
    address: 'Dirección',
    mapCta: 'Cargar el mapa',
    mapNote: 'El mapa lo sirve OpenStreetMap y solo se carga si lo pides, para proteger tu privacidad.',
    mapTitle: 'Mapa de Habitaciones Fundadores en Armenia, Quindío',
    google: 'Abrir en Google Maps',
    waze: 'Ir con Waze',
  },

  healthBand: {
    eyebrow: 'Pacientes y acompañantes',
    title: '¿Vienes a Armenia <em>por un tratamiento</em>?',
    lead: 'Estamos a 100 m de la Clínica San Rafael y a 300 m del complejo de clínicas del norte. Descansa cerca, cocina lo que necesitas y entra a cualquier hora, incluso después de una cita o un turno largo.',
    points: ['Camina a la clínica en minutos', 'Acceso 24 h con cerradura inteligente', 'Cocina comunal para dietas especiales'],
    cta: 'Hospedaje cerca de clínicas',
  },

  calc: {
    eyebrow: 'Disponibilidad y tarifas',
    title: 'Calcula tu estadía <em>en segundos</em>',
    lead: 'Elige fechas y habitación: verás el total al instante y nos lo envías por WhatsApp para confirmar la disponibilidad.',
    checkin: 'Llegada',
    checkout: 'Salida',
    guests: 'Huéspedes',
    room: 'Habitación',
    currency: 'Moneda',
    nights: '{n} noches',
    night: '1 noche',
    subtotal: 'Tarifa',
    total: 'Total estimado',
    approx: 'Valores en {cur} aproximados; el pago se hace en pesos colombianos.',
    payNote: 'Pagas al llegar: efectivo, transferencia, Nequi o Daviplata.',
    longNote: 'Para estadías de 7 noches o más, pregúntanos por una tarifa especial.',
    send: 'Consultar por WhatsApp',
    invalid: 'Elige una fecha de salida posterior a la llegada.',
    capacity: 'Cada habitación es para máximo {n} huéspedes. Para grupos más grandes podemos reservarte dos habitaciones.',
    pickDates: 'Elige tus fechas para ver el total.',
    waIntro: 'Hola, Habitaciones Fundadores. Quiero consultar disponibilidad:',
    waLines: ['Llegada: {in}', 'Salida: {out} ({nights})', 'Huéspedes: {guests}', 'Habitación: {room}', 'Total estimado en la web: {total}'],
  },

  guideTeaser: {
    eyebrow: 'Explora el Quindío',
    title: 'El Paisaje Cultural Cafetero <em>a tu alrededor</em>',
    lead: 'Parques, museos, pueblos de colores y el valle de la palma de cera, a menos de una hora de tu habitación.',
    cta: 'Abrir la guía completa',
  },

  rules: {
    eyebrow: 'Normas de la casa',
    title: 'Pocas reglas, <em>todos descansan</em>',
    lead: 'Convivimos varios huéspedes: estas normas hacen que la estadía sea tranquila para todos.',
    items: [
      'Llegada desde las {checkin} y salida hasta las {checkout}. Horarios flexibles según disponibilidad, avisando por WhatsApp.',
      'Silencio entre las {quietFrom} y las {quietTo}.',
      'No se permite fumar ni vapear dentro de las habitaciones.',
      'No se admiten mascotas.',
      'No se permiten fiestas, eventos ruidosos ni actividades ilegales.',
      'Registro con documento de identidad de cada huésped, como exige la ley colombiana.',
    ],
    cta: 'Leer términos y normas completos',
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Lo que más <em>nos preguntan</em>',
    items: [
      { q: '¿Cuánto cuesta la noche?', a: 'Entre {minPrice} y {maxPrice} por noche, según la habitación. Todas incluyen Wi-Fi, TV, cocina comunal, ropa de cama, toallas, implementos de aseo y servicio de limpieza.' },
      { q: '¿Dónde están ubicados?', a: 'En la {street}, barrio Fundadores, en el norte de Armenia, Quindío: a 100 m del Parque Fundadores, a 300 m del Parque de la Vida y muy cerca de la Clínica San Rafael y del complejo de clínicas.' },
      { q: '¿A qué hora es la llegada y la salida?', a: 'La llegada es desde las {checkin} y la salida hasta las {checkout}. Si necesitas otro horario, escríbenos por WhatsApp con anticipación y lo acomodamos según disponibilidad.' },
      { q: '¿Puedo llegar de noche o de madrugada?', a: 'Sí. El acceso es 24/7 con cerradura inteligente: te enviamos tu código e indicaciones por WhatsApp antes de llegar.' },
      { q: '¿Qué habitaciones tienen baño privado?', a: 'Las habitaciones 4 y 5 tienen baño privado (la 4, además, balcón). La habitación 1 tiene baño privado fuera de la habitación. Las habitaciones 2 y 3 comparten baño.' },
      { q: '¿Puedo cocinar?', a: 'Sí. Hay una cocina comunal equipada para que prepares tus comidas, ideal para estadías largas o dietas especiales.' },
      { q: '¿Qué medios de pago aceptan?', a: 'Efectivo, transferencia bancaria, Nequi y Daviplata. El pago se hace al momento del check-in.' },
      { q: '¿Cuál es la política de cancelación?', a: 'Puedes cancelar sin costo hasta {cancelHours} horas antes de la llegada. Encuentra el detalle en nuestras políticas.' },
      { q: '¿Aceptan mascotas?', a: 'No, por ahora no aceptamos mascotas.' },
      { q: '¿Hay parqueadero?', a: 'Hay un parqueadero privado de pago, abierto las 24 horas, a unos 300 metros.' },
      { q: '¿Tienen tarifas para estadías largas?', a: 'Sí. Si te quedas una semana o más —por trabajo, estudio o un tratamiento médico— escríbenos y te proponemos una tarifa especial.' },
      { q: '¿Cómo llego desde el aeropuerto o la terminal?', a: 'Desde el Aeropuerto Internacional El Edén (AXM) son unos 20 minutos en taxi; desde la Terminal de Transportes, unos 15 minutos. Te enviamos la ubicación exacta al reservar.' },
      { q: '¿En qué idiomas atienden?', a: 'En español, inglés y francés.' },
    ],
  },

  contact: {
    eyebrow: 'Contacto y reservas',
    title: 'Reserva directo, <em>sin intermediarios</em>',
    lead: 'Escríbenos por WhatsApp o déjanos tus datos: te confirmamos disponibilidad y te enviamos las indicaciones de llegada.',
    lines: {
      main: { label: 'Línea principal', hours: 'Domingo a viernes, hasta las 5:30 p. m.' },
      weekend: { label: 'Línea de fin de semana', hours: 'Viernes 5:30 p. m. a sábado 6:30 p. m.' },
    },
    mail: 'Correo',
    instagram: 'Instagram',
    name: 'Nombre completo',
    phone: 'WhatsApp o teléfono',
    email: 'Correo electrónico',
    checkin: 'Llegada',
    checkout: 'Salida',
    room: 'Habitación',
    anyRoom: 'La que esté disponible',
    guests: 'Huéspedes',
    message: 'Mensaje',
    messagePh: 'Motivo del viaje, hora aproximada de llegada, necesidades especiales…',
    consent: 'Autorizo el tratamiento de mis datos para responder mi solicitud, según la <a href="{legalUrl}#privacidad">política de privacidad</a>.',
    submit: 'Enviar por WhatsApp',
    success: 'Abrimos WhatsApp con tu solicitud escrita. Solo toca «Enviar» y te respondemos pronto.',
    required: 'Completa tu nombre y teléfono, y acepta la política de privacidad.',
    response: 'Respondemos por WhatsApp en el horario de cada línea. El acceso a las habitaciones es 24 horas.',
    waMsg: 'Hola, Habitaciones Fundadores. Vengo de la página web y quiero hacer una reserva:',
  },

  footer: {
    tagline: 'Hospedaje en el barrio Fundadores, norte de Armenia, Quindío. Cerca de parques, clínicas y todo lo que necesitas.',
    explore: 'Explora',
    legalTitle: 'Políticas',
    contactTitle: 'Contacto',
    rnt: 'RNT',
    escnna: 'Habitaciones Fundadores rechaza la explotación y el abuso sexual de niñas, niños y adolescentes. Ley 679 de 2001 y Ley 1336 de 2009.',
    rights: 'Todos los derechos reservados.',
    madeBy: 'Diseñado y desarrollado por el Dr. Mauricio Rodríguez Herrera.',
    links: { terms: 'Términos y condiciones', privacy: 'Privacidad', cancel: 'Cancelación', rules: 'Normas de la casa', escnna: 'Prevención ESCNNA', a11y: 'Accesibilidad', credits: 'Créditos de imágenes' },
  },

  places: {
    parquevida: { name: 'Parque de la Vida', desc: 'El gran pulmón verde de Armenia: lagos, cascadas, puentes de guadua y senderos entre la vegetación nativa. Está a una caminata corta de tu habitación.', tip: 'Ve temprano en la mañana para caminar o trotar con el aire fresco.' },
    museo: { name: 'Museo del Oro Quimbaya', desc: 'Orfebrería y cerámica del pueblo Quimbaya en un edificio de ladrillo diseñado por el arquitecto Rogelio Salmona, en el norte de la ciudad.', tip: 'Revisa los horarios oficiales antes de ir; suele tener entrada gratuita.' },
    catedral: { name: 'Centro y Catedral de Armenia', desc: 'La catedral de forma triangular, la Plaza de Bolívar con el Monumento al Esfuerzo y la peatonal Calle Real, a pocos minutos en carro o bus.', tip: 'Recorre la Calle Real (Carrera 14) y termina con un café en el Parque Sucre.' },
    botanico: { name: 'Jardín Botánico y Mariposario', desc: 'En Calarcá: bosque andino, puentes colgantes y un mariposario con forma de mariposa.', tip: 'Ve temprano: las mariposas están más activas con el sol de la mañana.' },
    parquecafe: { name: 'Parque del Café', desc: 'Parque temático en Montenegro con atracciones mecánicas, cultura cafetera, teleférico y espectáculos.', tip: 'Abre por temporadas y fines de semana; consulta el calendario oficial.' },
    panaca: { name: 'PANACA', desc: 'Parque agropecuario en Quimbaya para conocer el campo colombiano, sus animales y tradiciones.', tip: 'Plan perfecto con niños; reserva un día completo.' },
    filandia: { name: 'Filandia', desc: 'Calles de bahareque, artesanías de bejuco y un mirador con vista a varios departamentos del Eje Cafetero.', tip: 'Quédate al atardecer y prueba un café en el marco de la plaza.' },
    cocora: { name: 'Salento y Valle de Cocora', desc: 'El pueblo más colorido del Quindío y el valle de la palma de cera, el árbol nacional de Colombia.', tip: 'Desde la plaza de Salento salen los jeeps Willys hacia Cocora. Lleva chaqueta y botas.' },
  },

  guide: {
    h1: 'Guía de Armenia y el Quindío',
    lead: 'Todo lo que puedes hacer desde Habitaciones Fundadores: del Parque de la Vida, a pasos de tu habitación, a los pueblos y valles del Paisaje Cultural Cafetero.',
    introTitle: 'Armenia, la Ciudad Milagro',
    intro: [
      'Armenia es la capital del Quindío y una de las puertas de entrada al Paisaje Cultural Cafetero de Colombia, declarado Patrimonio de la Humanidad por la UNESCO en 2011. Está a unos 1.480 metros sobre el nivel del mar y tiene clima templado todo el año.',
      'La llaman la Ciudad Milagro por la forma en que se reconstruyó tras el terremoto de 1999. El norte, donde estamos, es su zona más verde y tranquila: parques, clínicas, centros comerciales y salidas rápidas hacia Salento, Filandia y el resto del departamento.',
    ],
    gettingTitle: 'Cómo llegar',
    getting: [
      { title: 'En avión', text: 'El Aeropuerto Internacional El Edén (AXM) está a unos 20 minutos en taxi, con vuelos diarios desde Bogotá y otras ciudades. El aeropuerto de Pereira (PEI) queda a cerca de una hora.' },
      { title: 'En bus', text: 'La Terminal de Transportes de Armenia recibe buses desde Bogotá, Medellín, Cali y Pereira, y está a unos 15 minutos en taxi. De allí salen buses frecuentes hacia Salento, Filandia, Montenegro y Calarcá.' },
      { title: 'En carro', text: 'Armenia queda a unas 3 horas y media de Cali, cerca de 6 de Medellín y entre 6 y 8 de Bogotá, según el tráfico y el clima. Pereira está a cerca de una hora.' },
    ],
    placesTitle: 'Qué hacer cerca de Fundadores',
    placesLead: 'Tiempos aproximados desde el barrio Fundadores. Verifica horarios y tarifas en las fuentes oficiales antes de ir.',
    walk: 'a pie',
    car: 'en carro',
    foodTitle: 'Qué probar',
    food: [
      { name: 'Café de especialidad', desc: 'Estás en tierra cafetera: pide un método filtrado y pregunta por el origen del grano.' },
      { name: 'Trucha', desc: 'Típica de Salento, al ajillo o a la plancha, con patacón crocante.' },
      { name: 'Bandeja paisa y fríjoles', desc: 'Para los días de caminata: fríjoles, arroz, chicharrón, arepa y aguacate.' },
      { name: 'Frutas del trópico', desc: 'Lulo, maracuyá, granadilla, guanábana: en jugo o directo de la plaza de mercado.' },
    ],
    weekTitle: 'Una semana en el Quindío',
    weekLead: 'Un itinerario sugerido si te quedas siete noches o más.',
    week: [
      { day: 'Día 1', title: 'El norte de Armenia', text: 'Parque de la Vida en la mañana, Museo del Oro Quimbaya en la tarde.' },
      { day: 'Día 2', title: 'Parque del Café', text: 'Un día completo de cultura cafetera y atracciones en Montenegro.' },
      { day: 'Día 3', title: 'Salento y Cocora', text: 'Jeep Willys hasta el valle, caminata entre palmas de cera y trucha en Salento.' },
      { day: 'Día 4', title: 'Filandia', text: 'Artesanías, mirador y atardecer en uno de los pueblos más bonitos del país.' },
      { day: 'Día 5', title: 'Botánico y finca cafetera', text: 'Mariposario en Calarcá y recorrido por una finca para ver el café de la semilla a la taza.' },
      { day: 'Día 6', title: 'PANACA', text: 'El campo colombiano en vivo, ideal si viajas con niños.' },
      { day: 'Día 7', title: 'El centro', text: 'Catedral, Plaza de Bolívar, Calle Real y un buen café para cerrar la semana.' },
    ],
    tipsTitle: 'Consejos prácticos',
    tips: [
      { title: 'Clima', text: 'Templado, con mañanas soleadas y lluvias por la tarde. Las temporadas más lluviosas suelen ser abril–mayo y octubre–noviembre: trae chaqueta ligera y paraguas.' },
      { title: 'Dinero', text: 'Hay tiendas, supermercados y cajeros cerca. Lleva efectivo para los pueblos, los jeeps Willys y las tiendas pequeñas.' },
      { title: 'Transporte', text: 'Los taxis son económicos y hay buses urbanos cerca. Para los pueblos, los buses de la terminal son frecuentes y seguros.' },
      { title: 'Emergencias', text: 'Línea única de emergencias en Colombia: 123. Tienes la Clínica San Rafael a 100 m.' },
    ],
    cta: 'Reserva tu base en el norte de Armenia',
  },

  roomsPage: {
    h1: 'Habitaciones en Armenia, Quindío',
    lead: 'Cinco habitaciones con fotos reales, precios claros por noche y todo incluido: Wi-Fi, TV, ropa de cama, aseo y cocina comunal.',
    includedTitle: 'Incluido en todas las habitaciones',
    goodTitle: 'Bueno saber',
    good: [
      'Llegada desde las {checkin} · salida hasta las {checkout}.',
      'Pagas al llegar: efectivo, transferencia, Nequi o Daviplata.',
      'Cancelación gratuita hasta {cancelHours} horas antes de la llegada.',
      'Acceso 24/7 con cerradura inteligente.',
      'Parqueadero privado de pago 24 h a unos 300 m.',
      'No se admiten mascotas ni se permite fumar en las habitaciones.',
    ],
    cta: 'Consultar disponibilidad',
  },

  health: {
    h1: 'Hospedaje cerca de las clínicas de Armenia',
    lead: 'Si viajas a Armenia para una cita, un tratamiento o para acompañar a un ser querido, quédate a pocos pasos de la clínica: tranquilo, con cocina y con acceso a cualquier hora.',
    clinicsTitle: 'Las clínicas, a una caminata corta',
    clinicsLead: 'Distancias aproximadas a pie desde Habitaciones Fundadores.',
    clinics: [
      { name: 'Clínica San Rafael', dist: '≈ 100 m' },
      { name: 'Complejo de clínicas: Clínica Central y Clínica del Café', dist: '≈ 300 m' },
      { name: 'Parque de la Vida, para caminar y despejarse', dist: '≈ 300 m' },
      { name: 'Tienda Oxxo y supermercado D1', dist: '70–200 m' },
    ],
    benefitsTitle: 'Pensado para pacientes y acompañantes',
    benefits: [
      { icon: 'walk', title: 'Sin depender del transporte', text: 'Vas y vienes de la clínica caminando, sin taxis ni trancones, incluso varias veces al día.' },
      { icon: 'smartlock', title: 'Entras a cualquier hora', text: 'Con la cerradura inteligente llegas después de un turno, una urgencia o una cirugía sin esperar a nadie.' },
      { icon: 'kitchen', title: 'Cocina para dietas especiales', text: 'Prepara las comidas que indica el médico en la cocina comunal equipada.' },
      { icon: 'bath', title: 'Baño privado si lo necesitas', text: 'Las habitaciones 4 y 5 tienen baño privado: más comodidad para una recuperación.' },
      { icon: 'moon', title: 'Descanso tranquilo', text: 'Barrio residencial y normas de silencio en la noche para que descanses de verdad.' },
      { icon: 'calendar', title: 'Estadías flexibles', text: 'Desde una noche hasta varias semanas. Si el tratamiento se alarga, extendemos tu reserva según disponibilidad.' },
    ],
    stepsTitle: 'Cómo reservar',
    steps: [
      { title: 'Escríbenos', text: 'Cuéntanos las fechas, cuántas personas son y si necesitas baño privado.' },
      { title: 'Te confirmamos', text: 'Te enviamos disponibilidad, tarifa y, para estadías largas, una propuesta especial.' },
      { title: 'Recibe tu acceso', text: 'Antes de llegar te enviamos la ubicación y tu código de acceso por WhatsApp.' },
      { title: 'Descansa cerca', text: 'Llegas a cualquier hora y pagas al hacer el check-in.' },
    ],
    faqTitle: 'Preguntas de pacientes y acompañantes',
    faq: [
      { q: '¿Qué tan cerca están de la Clínica San Rafael?', a: 'A unos 100 metros: un par de minutos caminando. El complejo de clínicas del norte (Clínica Central y Clínica del Café) está a unos 300 metros.' },
      { q: '¿Puedo llegar de noche si salgo tarde de la clínica?', a: 'Sí. El acceso es 24/7 con cerradura inteligente y te enviamos tu código por WhatsApp.' },
      { q: '¿Puedo quedarme varias semanas?', a: 'Sí. Para una semana o más te proponemos una tarifa especial, y si el tratamiento se alarga extendemos tu reserva según disponibilidad.' },
      { q: '¿Puedo cocinar mis propias comidas?', a: 'Sí, la cocina comunal está equipada para que prepares lo que necesites.' },
      { q: '¿Las habitaciones son accesibles para personas con movilidad reducida?', a: 'Escríbenos antes de reservar con tus necesidades: te contamos con precisión cómo son los accesos y te recomendamos la habitación más conveniente.' },
    ],
    disclaimer: 'Habitaciones Fundadores es un hospedaje, no un servicio de salud ni de enfermería. Las distancias son aproximadas.',
    cta: 'Consultar disponibilidad',
  },

  legal: {
    h1: 'Términos, privacidad y normas',
    lead: 'Reglas claras para una estadía tranquila. Si tienes preguntas, escríbenos.',
    updated: 'Última actualización: {date}',
    toc: 'En esta página',
    sections: [
      {
        id: 'terminos',
        title: 'Términos y condiciones de hospedaje',
        html: `<ul><li><strong>Contrato de hospedaje.</strong> La reserva confirmada por WhatsApp, correo u otro medio escrito constituye un contrato de hospedaje regido por la ley colombiana (Código de Comercio, Ley 300 de 1996, Ley 2068 de 2020 y normas de protección al consumidor).</li><li><strong>Tarifas.</strong> Los precios publicados son por habitación y por noche, en pesos colombianos. Los valores en otras monedas son aproximados. La tarifa final es la que te confirmamos por escrito.</li><li><strong>Pago.</strong> Se paga al momento del check-in en efectivo, transferencia bancaria, Nequi o Daviplata. Para fechas de alta demanda podemos pedir un anticipo, que se acuerda por escrito antes de confirmar.</li><li><strong>Horarios.</strong> Llegada desde las {checkin} y salida hasta las {checkout}. Las llegadas tempranas y salidas tardías dependen de la disponibilidad y se acuerdan con anticipación.</li><li><strong>Registro.</strong> Cada huésped presenta un documento de identidad vigente (cédula, cédula de extranjería o pasaporte). Los datos se registran en la Tarjeta de Registro Hotelero y, para extranjeros, se reportan a Migración Colombia.</li><li><strong>Ocupación.</strong> Cada habitación admite máximo dos huéspedes registrados. Las visitas deben anunciarse y no pueden pernoctar sin registrarse como huéspedes.</li><li><strong>Menores de edad.</strong> Se hospedan solo con sus padres o con un adulto autorizado por escrito, presentando el documento que acredite el parentesco o la autorización.</li><li><strong>Acceso.</strong> El código de la cerradura inteligente es personal e intransferible y se desactiva al terminar la estadía.</li><li><strong>Cuidado del inmueble.</strong> El huésped responde por los daños que cause en la habitación o en las zonas comunes, incluida la cocina. Recomendamos no dejar objetos de valor a la vista.</li><li><strong>Derecho de admisión.</strong> Podemos negar o terminar el hospedaje por razones de seguridad o por incumplimiento grave de estas normas, nunca por motivos discriminatorios.</li><li><strong>Plataformas.</strong> Si reservas por una plataforma externa, se aplican además sus términos y su política de cancelación.</li><li><strong>Quejas y reclamos.</strong> Escríbenos y te respondemos dentro de los plazos legales. También puedes acudir a la Superintendencia de Industria y Comercio (Ley 1480 de 2011).</li></ul>`,
      },
      {
        id: 'cancelacion',
        title: 'Política de cancelación',
        html: `<ul><li><strong>Cancelación gratuita</strong> hasta {cancelHours} horas antes de la fecha de llegada. Avísanos por WhatsApp o correo.</li><li>Como el pago se hace al llegar, en la mayoría de las reservas no hay nada que reembolsar. Si acordamos un <strong>anticipo</strong>, se devuelve completo cuando cancelas dentro del plazo.</li><li>Si cancelas con menos de {cancelHours} horas o <strong>no te presentas</strong> sin avisar, podemos retener del anticipo el valor de la primera noche.</li><li><strong>Salida anticipada:</strong> se cobran solo las noches usadas.</li><li><strong>Fuerza mayor</strong> (emergencia médica, cierre de vías, desastre natural): reprogramamos sin costo.</li><li><strong>Reembolsos</strong> por el mismo medio de pago, dentro de los 10 días hábiles siguientes.</li></ul>`,
      },
      {
        id: 'normas',
        title: 'Normas de la casa',
        html: `<ul><li>Llegada desde las {checkin} y salida hasta las {checkout}.</li><li>Silencio entre las {quietFrom} y las {quietTo}, por respeto a los demás huéspedes y vecinos.</li><li>No se permite fumar ni vapear dentro de las habitaciones ni en las zonas cerradas.</li><li>No se admiten mascotas. Los perros de asistencia se tratan aparte: consúltanos.</li><li>No se permiten fiestas, eventos ruidosos ni sustancias o actividades ilegales.</li><li>Usa la cocina comunal con cuidado y déjala limpia para el siguiente huésped.</li><li>Cuida el agua y la energía: apaga luces y aparatos al salir.</li><li>Las visitas se anuncian previamente.</li></ul>`,
      },
      {
        id: 'privacidad',
        title: 'Política de privacidad y tratamiento de datos',
        html: `<p>Esta política aplica a los datos personales que recolecta Habitaciones Fundadores, hospedaje ubicado en Armenia, Quindío, Colombia, en cumplimiento de la Ley 1581 de 2012, el Decreto 1074 de 2015 y demás normas sobre protección de datos personales.</p>
<h3>Responsable del tratamiento</h3>
<p>{responsible} · {street}, barrio Fundadores, Armenia, Quindío, Colombia · Correo: {email} · WhatsApp: {phone}.</p>
<h3>Qué datos tratamos</h3>
<ul><li>Identificación y contacto: nombre, documento de identidad o pasaporte, nacionalidad, teléfono y correo.</li><li>Datos de la reserva: fechas, número de huéspedes, habitación y pagos.</li><li>Datos que nos compartes voluntariamente, por ejemplo necesidades de salud o accesibilidad relacionadas con tu estadía. Son datos sensibles: solo los tratamos con tu autorización expresa y únicamente para atenderte.</li><li>Datos de menores de edad: solo los necesarios para su registro, entregados por sus padres o representantes.</li></ul>
<h3>Para qué los usamos</h3>
<ul><li>Gestionar tu reserva, tu estadía, tu código de acceso y la comunicación contigo.</li><li>Cumplir obligaciones legales: Tarjeta de Registro Hotelero, reporte de extranjeros a Migración Colombia y obligaciones contables y tributarias.</li><li>La seguridad de los huéspedes y del inmueble.</li><li>Enviarte novedades u ofertas, solo si lo autorizas; puedes retirar esa autorización cuando quieras.</li></ul>
<h3>Tus derechos</h3>
<p>Puedes conocer, actualizar y rectificar tus datos; pedir prueba de la autorización; ser informado sobre su uso; revocar la autorización o pedir su supresión cuando no exista un deber legal de conservarlos; acceder a ellos gratuitamente y presentar quejas ante la Superintendencia de Industria y Comercio (SIC).</p>
<h3>Cómo ejercerlos</h3>
<p>Escríbenos a {email} o por WhatsApp. Respondemos las consultas en máximo 10 días hábiles (prorrogables 5 más) y los reclamos en máximo 15 días hábiles (prorrogables 8 más), como lo indica la Ley 1581 de 2012.</p>
<h3>Conservación y seguridad</h3>
<p>Conservamos los datos durante la relación contigo y por el tiempo que exigen las normas turísticas, contables y tributarias. Aplicamos medidas razonables de seguridad y solo acceden a ellos las personas que los necesitan.</p>
<h3>Visitantes de la Unión Europea, el Reino Unido y Brasil</h3>
<p>Si resides allí, tratamos tus datos con base en la ejecución del contrato de hospedaje, el cumplimiento de obligaciones legales, nuestro interés legítimo en la seguridad y, cuando aplica, tu consentimiento. Tienes además derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad (RGPD / UK GDPR / LGPD), y puedes acudir a tu autoridad de protección de datos.</p>`,
      },
      {
        id: 'cookies',
        title: 'Cookies y privacidad en este sitio',
        html: `<ul><li><strong>Sin cookies de rastreo ni publicidad.</strong> Este sitio no usa analítica de terceros ni píxeles de redes sociales.</li><li>Guardamos en tu propio navegador (almacenamiento local) solo tus preferencias: idioma, modo claro u oscuro, moneda y si ya viste el aviso de privacidad. Puedes borrarlas desde tu navegador.</li><li>El mapa de OpenStreetMap solo se carga si haces clic en «Cargar el mapa».</li><li>Al escribirnos por WhatsApp o Instagram se aplican también las políticas de esas empresas.</li><li>El sitio está alojado en GitHub Pages (GitHub, Inc., Estados Unidos), que puede registrar datos técnicos como la dirección IP por razones de seguridad.</li></ul>`,
      },
      {
        id: 'escnna',
        title: 'Prevención de la explotación sexual de niñas, niños y adolescentes',
        html: `<p><strong>Advertencia:</strong> en desarrollo de lo dispuesto en el artículo 17 de la Ley 679 de 2001, Habitaciones Fundadores advierte al huésped que la explotación y el abuso sexual de menores de edad en el país son sancionados penal y administrativamente, conforme a las leyes vigentes.</p>
<p>Cumplimos la Ley 1336 de 2009 y el código de conducta contra la ESCNNA. No se permite el ingreso de menores de edad sin sus padres o un adulto autorizado. Denuncia cualquier sospecha: Línea 141 del ICBF, Línea 123 de la Policía Nacional o en <a href="https://www.teprotejo.org" rel="noopener" target="_blank">teprotejo.org</a>.</p>`,
      },
      {
        id: 'accesibilidad',
        title: 'Accesibilidad',
        html: `<p>Este sitio busca cumplir las pautas WCAG 2.2 nivel AA: contraste adecuado, navegación con teclado, textos alternativos y respeto por la preferencia de movimiento reducido.</p><p>Si tienes necesidades de movilidad o de otro tipo, cuéntanos antes de reservar: te informamos con precisión sobre accesos y escaleras, y te recomendamos la habitación más conveniente.</p>`,
      },
      {
        id: 'creditos',
        title: 'Créditos de imágenes',
        html: `<p>Las fotografías de las habitaciones son propias de Habitaciones Fundadores. Las fotografías de lugares del Quindío provienen de Wikimedia Commons y se usan según sus licencias libres; fueron recortadas y redimensionadas.</p>{credits}`,
      },
    ],
  },

  assistant: {
    name: 'Asistente Fundadores',
    role: 'Respuestas al instante, las 24 horas',
    open: 'Abrir el asistente',
    close: 'Cerrar el asistente',
    greeting: '¡Hola! Soy el asistente de Habitaciones Fundadores. Pregúntame lo que quieras sobre tu estadía o elige un tema.',
    placeholder: 'Escribe tu pregunta…',
    send: 'Enviar',
    fallback: 'Esa pregunta la responde mejor una persona. ¿Te comunico por WhatsApp?',
    toHost: 'Escribir por WhatsApp',
    more: 'Otros temas',
    topics: [
      { id: 'rates', label: 'Precios', kw: ['precio', 'tarifa', 'costo', 'cuanto', 'valor', 'noche', 'barato', 'economico'], a: 'Las habitaciones cuestan entre {minPrice} y {maxPrice} por noche, con Wi-Fi, TV, cocina comunal, ropa de cama y aseo incluidos. Usa la calculadora para ver el total de tu estadía.', action: 'calc' },
      { id: 'clinics', label: 'Clínicas cercanas', kw: ['clinica', 'hospital', 'medico', 'cita', 'tratamiento', 'paciente', 'acompanante', 'cirugia', 'san', 'rafael'], a: 'Estamos a unos 100 m de la Clínica San Rafael y a 300 m del complejo de clínicas (Clínica Central y Clínica del Café). Puedes ir caminando.', action: 'health' },
      { id: 'checkin', label: 'Llegada y salida', kw: ['llegada', 'checkin', 'check-in', 'salida', 'checkout', 'hora', 'temprano', 'tarde', 'noche', 'madrugada'], a: 'La llegada es desde las {checkin} y la salida hasta las {checkout}. El acceso es 24/7 con cerradura inteligente, así que puedes llegar a cualquier hora avisándonos antes.' },
      { id: 'bath', label: 'Baño privado', kw: ['bano', 'privado', 'compartido', 'ducha', 'balcon'], a: 'Las habitaciones 4 y 5 tienen baño privado (la 4 también balcón). La 1 tiene baño privado fuera de la habitación y la 2 y la 3 comparten baño.', action: 'rooms' },
      { id: 'where', label: 'Ubicación', kw: ['donde', 'ubicacion', 'direccion', 'barrio', 'zona', 'norte', 'parque', 'mapa', 'seguro'], a: 'Estamos en la {street}, barrio Fundadores, norte de Armenia: a 100 m del Parque Fundadores y a 300 m del Parque de la Vida.', action: 'map' },
      { id: 'kitchen', label: 'Cocina', kw: ['cocina', 'cocinar', 'comida', 'nevera', 'desayuno', 'comer', 'dieta'], a: 'Sí, hay cocina comunal equipada para que prepares tus comidas. Cerca tienes un Oxxo (70 m) y un supermercado D1 (200 m).' },
      { id: 'pay', label: 'Pagos', kw: ['pago', 'pagar', 'tarjeta', 'transferencia', 'efectivo', 'nequi', 'daviplata', 'dolares', 'anticipo'], a: 'Aceptamos efectivo, transferencia bancaria, Nequi y Daviplata. El pago se hace al llegar.' },
      { id: 'cancel', label: 'Cancelación', kw: ['cancelar', 'cancelacion', 'reembolso', 'devolucion', 'cambiar', 'cambio'], a: 'Puedes cancelar sin costo hasta {cancelHours} horas antes de la llegada. El detalle está en las políticas.', action: 'legal' },
      { id: 'parking', label: 'Parqueadero', kw: ['parqueadero', 'parqueo', 'carro', 'moto', 'estacionamiento', 'garaje'], a: 'Hay un parqueadero privado de pago, abierto las 24 horas, a unos 300 metros.' },
      { id: 'pets', label: 'Mascotas', kw: ['mascota', 'perro', 'gato', 'pet'], a: 'Por ahora no aceptamos mascotas.' },
      { id: 'long', label: 'Estadías largas', kw: ['semana', 'semanas', 'mes', 'meses', 'mensual', 'largo', 'larga', 'temporada'], a: 'Para una semana o más te proponemos una tarifa especial. Escríbenos por WhatsApp con tus fechas.' },
      { id: 'todo', label: 'Qué hacer', kw: ['hacer', 'turismo', 'cocora', 'salento', 'filandia', 'tour', 'visitar', 'cafe', 'museo', 'pasear'], a: 'El Parque de la Vida está a 300 m y el Museo del Oro Quimbaya a pocos minutos. Valle de Cocora, Filandia y el Parque del Café quedan a menos de una hora.', action: 'guide' },
    ],
    actions: { calc: 'Abrir la calculadora', health: 'Ver hospedaje cerca de clínicas', rooms: 'Ver las habitaciones', map: 'Ver la ubicación', legal: 'Ver políticas', guide: 'Abrir la guía' },
  },

  toasts: {
    langSuggest: 'Esta página también está en español.',
    switchLang: 'Cambiar',
    dismiss: 'Cerrar',
    privacy: 'Este sitio no usa cookies de rastreo. Solo guardamos tus preferencias en tu navegador.',
    privacyOk: 'Entendido',
    privacyMore: 'Más información',
  },

  notFound: {
    title: 'Esta página no existe',
    text: 'Puede que el enlace haya cambiado. Vuelve al inicio o mira nuestras habitaciones.',
    cta: 'Volver al inicio',
  },
};

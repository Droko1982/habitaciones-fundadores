// ============================================================================
//  HABITACIONES FUNDADORES · CONFIGURACIÓN CENTRAL — EDITA AQUÍ los datos.
//  Después de editar:  npm run build   (vista previa local: npm run serve)
//  Lo que dice "PENDIENTE" está explicado en PENDIENTES.md.
// ============================================================================

// Con dominio propio, la GitHub Action pasa SITE_URL=https://www.tudominio.com
const url = (process.env.SITE_URL || 'https://droko1982.github.io/habitaciones-fundadores').replace(/\/+$/, '');
const basePath = new URL(url).pathname.replace(/\/?$/, '/');

export const SITE = {
  name: 'Habitaciones Fundadores',
  baseUrl: url,
  basePath,
  author: 'Dr. Mauricio Rodríguez Herrera',

  contact: {
    // Línea principal (domingo a viernes) y línea de fin de semana
    lines: [
      { id: 'main', whatsapp: '573113111669', display: '+57 311 311 1669' },
      { id: 'weekend', whatsapp: '573219427466', display: '+57 321 942 7466' },
    ],
    email: 'morisee@hotmail.com',
    instagram: 'https://www.instagram.com/habitaciones_fundadores/',
    facebook: '',          // PENDIENTE · el enlace anterior llevaba a otra página
    googleReviewsUrl: '',  // PENDIENTE · enlace a las reseñas en Google (Perfil de Negocio)
    airbnbUrl: '',         // opcional
    bookingUrl: '',        // opcional
  },

  legal: {
    businessName: '',      // PENDIENTE · razón social o nombre del titular
    nit: '',               // PENDIENTE · NIT o cédula del responsable
    rnt: '',               // PENDIENTE · Registro Nacional de Turismo (obligatorio para alojamiento)
    policyDate: '2026-12-10',
  },

  address: {
    street: 'Calle 15 # 2 Norte 15',
    area: 'Barrio Fundadores',
    city: 'Armenia',
    region: 'Quindío',
    country: 'CO',
    postalCode: '',        // PENDIENTE · código postal exacto
  },
  geo: { lat: 4.546490, lng: -75.662702 },

  checkin: '14:00',
  checkout: '12:00',
  quietFrom: '22:00',      // propuesto · confirmar
  quietTo: '07:00',        // propuesto · confirmar
  cancelHours: 24,         // cancelación gratuita hasta N horas antes de la llegada

  // Tarifas por noche en COP (las publicadas en el sitio anterior, 2025-2026)
  pricesConfirmed: true,
  fx: { USD: 4000, EUR: 4400 }, // solo para mostrar valores aproximados

  // bath: private | private-ext (privado fuera de la habitación) | shared
  rooms: [
    { id: 'r4', n: 4, night: 120000, guests: 2, bath: 'private', balcony: true, photos: 4 },
    { id: 'r5', n: 5, night: 105000, guests: 2, bath: 'private', balcony: false, photos: 4 },
    { id: 'r1', n: 1, night: 95000, guests: 2, bath: 'private-ext', balcony: false, photos: 3 },
    { id: 'r2', n: 2, night: 85000, guests: 2, bath: 'shared', balcony: false, photos: 3 },
    { id: 'r3', n: 3, night: 80000, guests: 2, bath: 'shared', balcony: false, photos: 3 },
  ],

  // Incluido en todas las habitaciones (ver textos en i18n → amenities.items)
  amenities: ['wifi', 'tv', 'linen', 'toiletries', 'cleaning', 'kitchen', 'closet', 'desk', 'nightstand', 'smartlock'],

  // Cerca de Habitaciones Fundadores, por grupos (textos en i18n → nearby.items / nearby.groups).
  // m = metros a pie. Oxxo, Parque Fundadores, San Rafael, D1, Parque de la Vida, Clínica Central y
  // parqueadero son datos del dueño; el resto se midió en OpenStreetMap el 10/12/2026
  // (línea recta × 1,25, redondeado a 50 m). car = minutos en carro.
  nearbyGroups: [
    { id: 'health', icon: 'health', items: [
      { id: 'sanRafael', m: 100 }, { id: 'cardio', m: 100 }, { id: 'sanitas', m: 250 },
      { id: 'clinicaCentral', m: 300 }, { id: 'clinicaCafe', m: 400 }, { id: 'providencia', m: 800 },
    ] },
    { id: 'food', icon: 'cart', items: [
      { id: 'oxxo', m: 70 }, { id: 'frisby', m: 150 }, { id: 'd1', m: 200 },
      { id: 'olimpica', m: 650 }, { id: 'carulla', m: 750 }, { id: 'unicentro', m: 950 },
    ] },
    { id: 'parks', icon: 'tree', items: [
      { id: 'parqueFundadores', m: 100 }, { id: 'parqueVida', m: 300 },
    ] },
    { id: 'study', icon: 'study', items: [
      { id: 'cue', m: 400 }, { id: 'eam', m: 650 }, { id: 'remington', m: 1000 },
      { id: 'granColombia', m: 1000 }, { id: 'uniquindio', m: 1050 }, { id: 'sena', m: 1100 },
    ] },
    { id: 'move', icon: 'bus', items: [
      { id: 'parking', m: 300 }, { id: 'centro', car: 5 }, { id: 'terminal', car: 15 }, { id: 'airport', car: 20 },
    ] },
  ],

  // Lugares para la guía (minutos aproximados desde el norte de Armenia)
  places: [
    { id: 'parquevida', img: 'place-parquevida', min: 4, km: 0.3, mode: 'walk', lat: 4.5487, lng: -75.6626 },
    { id: 'museo', img: 'place-museo', min: 8, km: 3, mode: 'car', lat: 4.5571, lng: -75.6570 },
    { id: 'catedral', img: 'place-catedral', min: 10, km: 2.5, mode: 'car', lat: 4.5339, lng: -75.6729 },
    { id: 'botanico', img: 'place-botanico', min: 25, km: 11, mode: 'car', lat: 4.5266, lng: -75.6435 },
    { id: 'parquecafe', img: 'place-parquecafe', min: 30, km: 14, mode: 'car', lat: 4.5385, lng: -75.7716 },
    { id: 'panaca', img: 'place-panaca', min: 40, km: 26, mode: 'car', lat: 4.6238, lng: -75.7838 },
    { id: 'filandia', img: 'place-filandia', min: 40, km: 28, mode: 'car', lat: 4.6747, lng: -75.6583 },
    { id: 'cocora', img: 'place-cocora', min: 45, km: 33, mode: 'car', lat: 4.6372, lng: -75.4870 },
  ],

  languages: ['es', 'en', 'fr', 'de', 'pt'],
  defaultLang: 'es',
  xDefault: 'en',
};

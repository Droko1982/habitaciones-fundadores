// ENGLISH texts. Follows exactly the same keys as es.mjs (the source language).
// Placeholders in braces, e.g. {checkin}, are replaced at build time: do NOT translate them.
// Strings may contain simple HTML (<em>, <strong>, <a>, <ul>, <li>, <p>, <br>, <h3>, <table>…).

export default {
  code: 'en',
  locale: 'en_US',
  name: 'English',
  short: 'EN',

  slugs: { rooms: 'rooms', health: 'lodging-near-clinics-armenia', guide: 'armenia-quindio-guide', legal: 'policies' },

  seo: {
    siteName: 'Habitaciones Fundadores · Where to Stay in Armenia, Quindío',
    home: {
      title: 'Habitaciones Fundadores | Rooms in North Armenia, Colombia',
      description: 'Comfortable rooms in Fundadores, Armenia, Colombia, 300 m from Parque de la Vida and close to the clinics. Wi-Fi, shared kitchen, 24 h access. From {minPrice} a night.',
    },
    rooms: {
      title: 'Rooms & Nightly Rates in Armenia, Colombia | Fundadores',
      description: 'Five rooms in Armenia, Quindío, from {minPrice} to {maxPrice} a night: private or shared bathroom, balcony, Wi-Fi, TV and shared kitchen. Real photos.',
    },
    health: {
      title: 'Lodging Near Clinics in Armenia, Quindío | Fundadores',
      description: 'Accommodation for patients and companions 100 m from Clínica San Rafael and 300 m from the north Armenia clinic complex. 24 h access and a shared kitchen.',
    },
    guide: {
      title: 'Things to Do in Armenia & Quindío: Coffee Region Guide',
      description: 'Local guide to Armenia and Colombia’s Coffee Region: Parque de la Vida, Museo del Oro Quimbaya, Cocora Valley, Filandia, Parque del Café and more.',
    },
    legal: {
      title: 'Terms, Privacy & House Rules | Habitaciones Fundadores',
      description: 'Lodging terms, privacy policy (Ley 1581 de 2012), cancellation, house rules and child sexual exploitation prevention (ESCNNA) at Habitaciones Fundadores, Armenia.',
    },
    notFound: { title: 'Page Not Found | Habitaciones Fundadores', description: 'This page doesn’t exist. Head back to the Habitaciones Fundadores home page, lodging in Armenia, Quindío.' },
    keywords: 'where to stay in Armenia Colombia, Armenia Quindío accommodation, rooms in Armenia Colombia, hotel north Armenia, guesthouse Armenia Quindío, hotel near clinics Armenia Quindío, lodging near Clínica San Rafael, accommodation near Parque de la Vida, Coffee Region accommodation, Coffee Triangle hotel, Eje Cafetero lodging, budget rooms Armenia Colombia, long stay Armenia Colombia',
  },

  nav: {
    home: 'Home',
    rooms: 'Rooms',
    health: 'Near the clinics',
    location: 'Location',
    guide: 'Quindío guide',
    faq: 'FAQ',
    contact: 'Contact',
    calc: 'Rates',
    book: 'Book now',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    langLabel: 'Language',
    themeLabel: 'Switch between light and dark mode',
    backTop: 'Back to top',
    breadcrumbHome: 'Home',
    policies: 'Policies',
    gallery: 'Photo gallery',
  },

  hero: {
    eyebrow: 'Fundadores neighbourhood · Armenia, Quindío',
    title: 'Your home in <em>north Armenia</em>',
    lead: 'Five comfortable rooms 300 m from Parque de la Vida and steps from the city’s main clinics. Wi-Fi, a shared kitchen and 24-hour access with a smart lock.',
    ctaPrimary: 'Check availability',
    ctaSecondary: 'See the rooms',
    chips: ['From {minPrice} a night', '24-hour access', 'Wi-Fi and shared kitchen', 'Free cancellation up to {cancelHours} h before'],
    slides: [
      'Lake and trails at Parque de la Vida, 300 metres from Habitaciones Fundadores',
      'Wax palms in the Cocora Valley, Salento, Quindío',
      'Street of colourful houses in Filandia, Quindío',
    ],
  },

  why: {
    eyebrow: 'Why Fundadores',
    title: 'The calm of a green neighbourhood, <em>close to everything</em>',
    lead: 'We’re in north Armenia, one of the quietest and best-located parts of the city: parks to walk in, clinics, supermarkets and public transport to everywhere in town.',
    items: [
      { key: 'tree', title: 'Between two parks', desc: '100 m from Parque Fundadores and 300 m from Parque de la Vida, Armenia’s great green lung, with lakes, trails and bamboo groves.' },
      { key: 'health', title: 'Close to the clinics', desc: 'Clínica San Rafael is 100 m away, and the north clinic complex (Clínica Central and Clínica del Café) about 300 m.' },
      { key: 'smartlock', title: 'Arrive at any hour', desc: '24/7 access with a smart lock: your code is personal and you can let yourself in without waiting for anyone, even in the small hours.' },
      { key: 'kitchen', title: 'A home from home', desc: 'Fully equipped shared kitchen, Wi-Fi, TV, bed linen, towels, toiletries and cleaning included.' },
    ],
  },

  rooms: {
    eyebrow: 'The rooms',
    title: 'Five rooms, <em>the same care</em>',
    lead: 'Real photos of every room. All include a TV, desk, chair, wardrobe, bedside table, Wi-Fi and use of the shared kitchen.',
    from: 'Per night',
    perNight: 'night',
    guests: 'Up to {n} guests',
    bath: { private: 'Private bathroom', 'private-ext': 'Private bathroom (outside the room)', shared: 'Shared bathroom' },
    balcony: 'Balcony',
    photos: '{n} photos',
    viewPhotos: 'View photos',
    book: 'Book this room',
    details: 'See details',
    all: 'See all rooms',
    items: {
      r1: { name: 'Room 1', type: 'Private bathroom outside the room', desc: 'Spacious and bright, with a desk, chair and open shelving. Its bathroom is private and located just outside the room, for its guests only.', alt: 'Room 1 with a double bed, desk and shelves' },
      r2: { name: 'Room 2', type: 'Shared bathroom', desc: 'Comfortable and well equipped, with a large wooden wardrobe. Excellent value for the space.', alt: 'Room 2 with a double bed and wooden wardrobe' },
      r3: { name: 'Room 3', type: 'Budget · shared bathroom', desc: 'Our most affordable option, with a large window and everything you need for a good night’s rest after a long day.', alt: 'Room 3 with a double bed and a curtained window' },
      r4: { name: 'Room 4', type: 'Premium · private bathroom and balcony', desc: 'Our best-equipped room: private bathroom, balcony and large windows full of natural light. The favourite for long stays and for anyone who wants more privacy.', alt: 'Room 4 with a double bed, large windows and a balcony' },
      r5: { name: 'Room 5', type: 'Superior · private bathroom', desc: 'En-suite private bathroom and a roomy wardrobe: the privacy to rest, work or recover in peace.', alt: 'Room 5 with a double bed and private bathroom' },
    },
    compare: {
      title: 'Compare the rooms',
      lead: 'All sleep up to two guests. Prices are per room, per night.',
      room: 'Room',
      price: 'Price per night',
      bath: 'Bathroom',
      balcony: 'Balcony',
      yes: 'With balcony',
      no: 'No balcony',
    },
  },

  amenities: {
    eyebrow: 'Included in your rate',
    title: 'Everything you need, <em>no extra charges</em>',
    items: {
      wifi: 'Free unlimited Wi-Fi',
      tv: 'TV with national and international channels',
      linen: 'Bed linen and towels',
      toiletries: 'Toiletries',
      cleaning: 'Cleaning service',
      kitchen: 'Fully equipped shared kitchen',
      closet: 'Wardrobe',
      desk: 'Desk and chair',
      nightstand: 'Bedside table',
      smartlock: '24/7 access with smart lock',
    },
  },

  nearby: {
    eyebrow: 'Location',
    title: 'In north Armenia, <em>steps from everything</em>',
    lead: 'Fundadores is a green, safe residential neighbourhood with public transport to the whole city.',
    items: {
      oxxo: 'Oxxo convenience store',
      parqueFundadores: 'Parque Fundadores',
      sanRafael: 'Clínica San Rafael',
      d1: 'D1 supermarket',
      parqueVida: 'Parque de la Vida',
      clinicas: 'Clinic complex (Clínica Central and Clínica del Café)',
      parking: '24 h private car park (paid)',
      unicentro: 'Unicentro shopping centre',
      centro: 'Downtown Armenia',
      uniquindio: 'Universidad del Quindío',
      terminal: 'Bus terminal (Terminal de Transportes)',
      airport: 'El Edén International Airport (AXM)',
    },
    walk: 'on foot',
    car: 'by car',
    address: 'Address',
    mapCta: 'Load the map',
    mapNote: 'The map is served by OpenStreetMap and only loads if you ask for it, to protect your privacy.',
    mapTitle: 'Map of Habitaciones Fundadores in Armenia, Quindío',
    google: 'Open in Google Maps',
    waze: 'Go with Waze',
  },

  healthBand: {
    eyebrow: 'Patients and companions',
    title: 'Coming to Armenia <em>for medical treatment</em>?',
    lead: 'We’re 100 m from Clínica San Rafael and 300 m from the north clinic complex. Rest nearby, cook what you need and come in at any hour, even after an appointment or a long shift.',
    points: ['Walk to the clinic in minutes', '24 h access with smart lock', 'Shared kitchen for special diets'],
    cta: 'Lodging near the clinics',
  },

  calc: {
    eyebrow: 'Availability and rates',
    title: 'Price your stay <em>in seconds</em>',
    lead: 'Choose your dates and room: you’ll see the total instantly, then send it to us on WhatsApp to confirm availability.',
    checkin: 'Check-in',
    checkout: 'Check-out',
    guests: 'Guests',
    room: 'Room',
    currency: 'Currency',
    nights: '{n} nights',
    night: '1 night',
    subtotal: 'Rate',
    total: 'Estimated total',
    approx: 'Amounts in {cur} are approximate; payment is made in Colombian pesos.',
    payNote: 'Pay on arrival: cash, bank transfer, Nequi or Daviplata.',
    longNote: 'Staying 7 nights or more? Ask us about a special rate.',
    send: 'Ask on WhatsApp',
    invalid: 'Please choose a check-out date after your check-in date.',
    capacity: 'Each room sleeps up to {n} guests. For larger groups we can book you two rooms.',
    pickDates: 'Choose your dates to see the total.',
    waIntro: 'Hello, Habitaciones Fundadores. I’d like to check availability:',
    waLines: ['Check-in: {in}', 'Check-out: {out} ({nights})', 'Guests: {guests}', 'Room: {room}', 'Estimated total on the website: {total}'],
  },

  guideTeaser: {
    eyebrow: 'Explore Quindío',
    title: 'The Coffee Cultural Landscape <em>all around you</em>',
    lead: 'Parks, museums, colourful towns and the valley of the wax palms, all less than an hour from your room.',
    cta: 'Open the full guide',
  },

  rules: {
    eyebrow: 'House rules',
    title: 'A few rules, <em>everyone rests</em>',
    lead: 'We share the house with other guests: these rules keep the stay peaceful for everyone.',
    items: [
      'Check-in from {checkin} and check-out by {checkout}. Flexible times depending on availability; just let us know on WhatsApp.',
      'Quiet hours between {quietFrom} and {quietTo}.',
      'No smoking or vaping inside the rooms.',
      'No pets allowed.',
      'No parties, noisy events or illegal activities.',
      'Every guest must register with an ID document, as required by Colombian law.',
    ],
    cta: 'Read the full terms and rules',
  },

  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'What guests <em>ask us most</em>',
    items: [
      { q: 'How much is a night?', a: 'Between {minPrice} and {maxPrice} per night, depending on the room. All rooms include Wi-Fi, TV, the shared kitchen, bed linen, towels, toiletries and cleaning service.' },
      { q: 'Where are you located?', a: 'At {street}, Fundadores neighbourhood, in north Armenia, Quindío: 100 m from Parque Fundadores, 300 m from Parque de la Vida and very close to Clínica San Rafael and the clinic complex.' },
      { q: 'What are the check-in and check-out times?', a: 'Check-in is from {checkin} and check-out is by {checkout}. If you need a different time, message us on WhatsApp in advance and we’ll accommodate you when availability allows.' },
      { q: 'Can I arrive at night or in the early hours?', a: 'Yes. Access is 24/7 with a smart lock: we send you your code and directions on WhatsApp before you arrive.' },
      { q: 'Which rooms have a private bathroom?', a: 'Rooms 4 and 5 have a private bathroom (Room 4 also has a balcony). Room 1 has a private bathroom just outside the room. Rooms 2 and 3 share a bathroom.' },
      { q: 'Can I cook?', a: 'Yes. There’s a fully equipped shared kitchen where you can prepare your own meals, ideal for long stays or special diets.' },
      { q: 'What payment methods do you accept?', a: 'Cash, bank transfer, Nequi and Daviplata. Payment is made at check-in.' },
      { q: 'What is your cancellation policy?', a: 'You can cancel free of charge up to {cancelHours} hours before arrival. You’ll find the details in our policies.' },
      { q: 'Do you accept pets?', a: 'No, we don’t accept pets at the moment.' },
      { q: 'Is there parking?', a: 'There’s a paid private car park, open 24 hours, about 300 metres away.' },
      { q: 'Do you offer long-stay rates?', a: 'Yes. If you’re staying a week or more, whether for work, study or medical treatment, message us and we’ll offer you a special rate.' },
      { q: 'How do I get here from the airport or bus terminal?', a: 'From El Edén International Airport (AXM) it’s about 20 minutes by taxi; from the bus terminal (Terminal de Transportes), about 15 minutes. We send you the exact location when you book.' },
      { q: 'What languages do you speak?', a: 'Spanish, English and French.' },
    ],
  },

  contact: {
    eyebrow: 'Contact and bookings',
    title: 'Book direct, <em>no middlemen</em>',
    lead: 'Message us on WhatsApp or leave your details: we’ll confirm availability and send you arrival instructions.',
    lines: {
      main: { label: 'Main line', hours: 'Sunday to Friday, until 5:30 p.m.' },
      weekend: { label: 'Weekend line', hours: 'Friday 5:30 p.m. to Saturday 6:30 p.m.' },
    },
    mail: 'Email',
    instagram: 'Instagram',
    name: 'Full name',
    phone: 'WhatsApp or phone',
    email: 'Email address',
    checkin: 'Check-in',
    checkout: 'Check-out',
    room: 'Room',
    anyRoom: 'Whichever is available',
    guests: 'Guests',
    message: 'Message',
    messagePh: 'Reason for your trip, approximate arrival time, special needs…',
    consent: 'I authorise the processing of my data to answer my request, in accordance with the <a href="{legalUrl}#privacidad">privacy policy</a>.',
    submit: 'Send via WhatsApp',
    success: 'We’ve opened WhatsApp with your request already written. Just tap “Send” and we’ll reply soon.',
    required: 'Please enter your name and phone number, and accept the privacy policy.',
    response: 'We reply on WhatsApp during each line’s hours. Access to the rooms is 24 hours.',
    waMsg: 'Hello, Habitaciones Fundadores. I’m coming from your website and would like to make a booking:',
  },

  footer: {
    tagline: 'Lodging in the Fundadores neighbourhood, north Armenia, Quindío. Close to parks, clinics and everything you need.',
    explore: 'Explore',
    legalTitle: 'Policies',
    contactTitle: 'Contact',
    rnt: 'RNT',
    escnna: 'Habitaciones Fundadores rejects the sexual exploitation and abuse of children and adolescents. Ley 679 de 2001 and Ley 1336 de 2009.',
    rights: 'All rights reserved.',
    madeBy: 'Designed and developed by Dr. Mauricio Rodríguez Herrera.',
    links: { terms: 'Terms and conditions', privacy: 'Privacy', cancel: 'Cancellation', rules: 'House rules', escnna: 'ESCNNA prevention', a11y: 'Accessibility', credits: 'Image credits' },
  },

  places: {
    parquevida: { name: 'Parque de la Vida', desc: 'Armenia’s great green lung: lakes, waterfalls, bamboo bridges and trails through native vegetation. It’s a short walk from your room.', tip: 'Go early in the morning to walk or jog in the fresh air.' },
    museo: { name: 'Museo del Oro Quimbaya', desc: 'Goldwork and pottery of the Quimbaya people in a brick building designed by architect Rogelio Salmona, in the north of the city.', tip: 'Check the official opening hours before you go; admission is usually free.' },
    catedral: { name: 'Downtown and Armenia Cathedral', desc: 'The triangular cathedral, Plaza de Bolívar with the Monumento al Esfuerzo, and the pedestrian Calle Real, just a few minutes away by car or bus.', tip: 'Stroll along Calle Real (Carrera 14) and finish with a coffee at Parque Sucre.' },
    botanico: { name: 'Botanical Garden and Butterfly House', desc: 'In Calarcá: Andean forest, hanging bridges and a butterfly-shaped butterfly house.', tip: 'Go early: the butterflies are most active in the morning sun.' },
    parquecafe: { name: 'Parque del Café', desc: 'Theme park in Montenegro with rides, coffee culture, a cable car and shows.', tip: 'Opens seasonally and at weekends; check the official calendar.' },
    panaca: { name: 'PANACA', desc: 'Agricultural theme park in Quimbaya where you can discover the Colombian countryside, its animals and traditions.', tip: 'A perfect outing with kids; set aside a full day.' },
    filandia: { name: 'Filandia', desc: 'Streets of bahareque (wattle-and-daub) houses, vine-woven crafts and a lookout tower with views over several Coffee Region departments.', tip: 'Stay for sunset and enjoy a coffee around the main square.' },
    cocora: { name: 'Salento and Cocora Valley', desc: 'Quindío’s most colourful town and the valley of the wax palm, Colombia’s national tree.', tip: 'Willys jeeps to Cocora leave from Salento’s main square. Bring a jacket and boots.' },
  },

  guide: {
    h1: 'Guide to Armenia and Quindío',
    lead: 'Everything you can do from Habitaciones Fundadores: from Parque de la Vida, steps from your room, to the towns and valleys of the Coffee Cultural Landscape.',
    introTitle: 'Armenia, the Miracle City',
    intro: [
      'Armenia is the capital of Quindío and one of the gateways to Colombia’s Coffee Cultural Landscape, declared a UNESCO World Heritage Site in 2011. It sits about 1,480 metres above sea level and enjoys a mild climate all year round.',
      'It’s known as the Miracle City (Ciudad Milagro) for the way it rebuilt itself after the 1999 earthquake. The north, where we are, is its greenest and quietest area: parks, clinics, shopping centres and quick routes out to Salento, Filandia and the rest of the department.',
    ],
    gettingTitle: 'Getting here',
    getting: [
      { title: 'By plane', text: 'El Edén International Airport (AXM) is about 20 minutes away by taxi, with daily flights from Bogotá and other cities. Pereira airport (PEI) is about an hour away.' },
      { title: 'By bus', text: 'Armenia’s bus terminal (Terminal de Transportes) receives buses from Bogotá, Medellín, Cali and Pereira and is about 15 minutes away by taxi. Frequent buses leave from there for Salento, Filandia, Montenegro and Calarcá.' },
      { title: 'By car', text: 'Armenia is about three and a half hours from Cali, around 6 from Medellín and 6 to 8 from Bogotá, depending on traffic and weather. Pereira is about an hour away.' },
    ],
    placesTitle: 'Things to do near Fundadores',
    placesLead: 'Approximate times from the Fundadores neighbourhood. Check opening hours and prices with official sources before you go.',
    walk: 'on foot',
    car: 'by car',
    foodTitle: 'What to try',
    food: [
      { name: 'Specialty coffee', desc: 'You’re in coffee country: order a pour-over and ask where the beans come from.' },
      { name: 'Trout', desc: 'A Salento classic, garlic-fried or grilled, with crispy patacón (fried plantain).' },
      { name: 'Bandeja paisa and beans', desc: 'For hiking days: beans, rice, chicharrón, arepa and avocado.' },
      { name: 'Tropical fruit', desc: 'Lulo, passion fruit, granadilla, soursop: as juice or straight from the market.' },
    ],
    weekTitle: 'A week in Quindío',
    weekLead: 'A suggested itinerary if you’re staying seven nights or more.',
    week: [
      { day: 'Day 1', title: 'North Armenia', text: 'Parque de la Vida in the morning, Museo del Oro Quimbaya in the afternoon.' },
      { day: 'Day 2', title: 'Parque del Café', text: 'A full day of coffee culture and rides in Montenegro.' },
      { day: 'Day 3', title: 'Salento and Cocora', text: 'A Willys jeep to the valley, a hike among the wax palms and trout in Salento.' },
      { day: 'Day 4', title: 'Filandia', text: 'Crafts, the lookout tower and sunset in one of the prettiest towns in the country.' },
      { day: 'Day 5', title: 'Botanical garden and coffee farm', text: 'The butterfly house in Calarcá and a coffee farm tour to follow coffee from seed to cup.' },
      { day: 'Day 6', title: 'PANACA', text: 'The Colombian countryside up close, ideal if you’re travelling with kids.' },
      { day: 'Day 7', title: 'Downtown', text: 'The cathedral, Plaza de Bolívar, Calle Real and a good coffee to round off the week.' },
    ],
    tipsTitle: 'Practical tips',
    tips: [
      { title: 'Weather', text: 'Mild, with sunny mornings and afternoon rain. The rainiest seasons are usually April–May and October–November: bring a light jacket and an umbrella.' },
      { title: 'Money', text: 'There are shops, supermarkets and ATMs nearby. Carry cash for the towns, the Willys jeeps and small shops.' },
      { title: 'Getting around', text: 'Taxis are inexpensive and there are city buses nearby. For the towns, buses from the terminal are frequent and safe.' },
      { title: 'Emergencies', text: 'Colombia’s single emergency number is 123. Clínica San Rafael is 100 m away.' },
    ],
    cta: 'Book your base in north Armenia',
  },

  roomsPage: {
    h1: 'Rooms in Armenia, Quindío',
    lead: 'Five rooms with real photos, clear nightly prices and everything included: Wi-Fi, TV, bed linen, toiletries and a shared kitchen.',
    includedTitle: 'Included in every room',
    goodTitle: 'Good to know',
    good: [
      'Check-in from {checkin} · check-out by {checkout}.',
      'Pay on arrival: cash, bank transfer, Nequi or Daviplata.',
      'Free cancellation up to {cancelHours} hours before arrival.',
      '24/7 access with smart lock.',
      'Paid 24 h private car park about 300 m away.',
      'No pets and no smoking in the rooms.',
    ],
    cta: 'Check availability',
  },

  health: {
    h1: 'Lodging near the clinics in Armenia',
    lead: 'If you’re travelling to Armenia for an appointment or treatment, or to accompany a loved one, stay just steps from the clinic: quiet, with a kitchen and access at any hour.',
    clinicsTitle: 'The clinics, a short walk away',
    clinicsLead: 'Approximate walking distances from Habitaciones Fundadores.',
    clinics: [
      { name: 'Clínica San Rafael', dist: '≈ 100 m' },
      { name: 'Clinic complex: Clínica Central and Clínica del Café', dist: '≈ 300 m' },
      { name: 'Parque de la Vida, for a walk and some fresh air', dist: '≈ 300 m' },
      { name: 'Oxxo store and D1 supermarket', dist: '70–200 m' },
    ],
    benefitsTitle: 'Designed for patients and companions',
    benefits: [
      { icon: 'walk', title: 'No need for transport', text: 'Walk to and from the clinic, with no taxis or traffic jams, even several times a day.' },
      { icon: 'smartlock', title: 'Come in at any hour', text: 'With the smart lock you can arrive after a shift, an emergency or surgery without waiting for anyone.' },
      { icon: 'kitchen', title: 'A kitchen for special diets', text: 'Prepare the meals your doctor recommends in the fully equipped shared kitchen.' },
      { icon: 'bath', title: 'Private bathroom if you need one', text: 'Rooms 4 and 5 have a private bathroom: extra comfort while you recover.' },
      { icon: 'moon', title: 'Restful nights', text: 'A residential neighbourhood and night-time quiet hours so you can truly rest.' },
      { icon: 'calendar', title: 'Flexible stays', text: 'From one night to several weeks. If treatment runs longer, we extend your booking subject to availability.' },
    ],
    stepsTitle: 'How to book',
    steps: [
      { title: 'Message us', text: 'Tell us your dates, how many people are coming and whether you need a private bathroom.' },
      { title: 'We confirm', text: 'We send you availability, the rate and, for long stays, a special offer.' },
      { title: 'Get your access', text: 'Before you arrive we send you the location and your access code on WhatsApp.' },
      { title: 'Rest nearby', text: 'Arrive at any hour and pay at check-in.' },
    ],
    faqTitle: 'Questions from patients and companions',
    faq: [
      { q: 'How close are you to Clínica San Rafael?', a: 'About 100 metres: a couple of minutes on foot. The north clinic complex (Clínica Central and Clínica del Café) is about 300 metres away.' },
      { q: 'Can I arrive at night if I leave the clinic late?', a: 'Yes. Access is 24/7 with a smart lock and we send you your code on WhatsApp.' },
      { q: 'Can I stay for several weeks?', a: 'Yes. For a week or more we’ll offer you a special rate, and if treatment runs longer we extend your booking subject to availability.' },
      { q: 'Can I cook my own meals?', a: 'Yes, the shared kitchen is fully equipped so you can prepare whatever you need.' },
      { q: 'Are the rooms accessible for people with reduced mobility?', a: 'Message us with your needs before booking: we’ll tell you exactly what the access is like and recommend the most suitable room.' },
    ],
    disclaimer: 'Habitaciones Fundadores is a guesthouse, not a healthcare or nursing service. Distances are approximate.',
    cta: 'Check availability',
  },

  legal: {
    h1: 'Terms, privacy and rules',
    lead: 'Clear rules for a peaceful stay. If you have any questions, message us.',
    updated: 'Last updated: {date}',
    toc: 'On this page',
    sections: [
      {
        id: 'terminos',
        title: 'Terms and conditions of lodging',
        html: `<ul><li><strong>Lodging contract.</strong> A booking confirmed by WhatsApp, email or other written means constitutes a lodging contract governed by Colombian law (Código de Comercio, Ley 300 de 1996, Ley 2068 de 2020 and consumer protection regulations).</li><li><strong>Rates.</strong> Published prices are per room, per night, in Colombian pesos. Amounts in other currencies are approximate. The final rate is the one we confirm to you in writing.</li><li><strong>Payment.</strong> Payment is made at check-in by cash, bank transfer, Nequi or Daviplata. For high-demand dates we may request a deposit, which is agreed in writing before confirmation.</li><li><strong>Times.</strong> Check-in from {checkin} and check-out by {checkout}. Early arrivals and late departures depend on availability and must be arranged in advance.</li><li><strong>Registration.</strong> Each guest presents a valid identity document (Colombian cédula, cédula de extranjería or passport). The details are recorded on the Hotel Registration Card (Tarjeta de Registro Hotelero) and, for foreign nationals, reported to Migración Colombia.</li><li><strong>Occupancy.</strong> Each room allows a maximum of two registered guests. Visitors must be announced and may not stay overnight without registering as guests.</li><li><strong>Minors.</strong> Minors may stay only with their parents or with an adult authorised in writing, presenting the document that proves the relationship or the authorisation.</li><li><strong>Access.</strong> The smart lock code is personal and non-transferable, and is deactivated at the end of the stay.</li><li><strong>Care of the property.</strong> Guests are liable for any damage they cause to the room or common areas, including the kitchen. We recommend not leaving valuables in plain sight.</li><li><strong>Right of admission.</strong> We may refuse or end a stay for safety reasons or for serious breach of these rules, never on discriminatory grounds.</li><li><strong>Platforms.</strong> If you book through an external platform, its terms and cancellation policy also apply.</li><li><strong>Complaints and claims.</strong> Write to us and we will reply within the legal time limits. You may also contact the Superintendencia de Industria y Comercio (Ley 1480 de 2011).</li></ul>`,
      },
      {
        id: 'cancelacion',
        title: 'Cancellation policy',
        html: `<ul><li><strong>Free cancellation</strong> up to {cancelHours} hours before the arrival date. Let us know by WhatsApp or email.</li><li>Since payment is made on arrival, for most bookings there is nothing to refund. If we agree on a <strong>deposit</strong>, it is refunded in full when you cancel within the deadline.</li><li>If you cancel less than {cancelHours} hours before arrival or are a <strong>no-show</strong> without notice, we may keep the cost of the first night from the deposit.</li><li><strong>Early departure:</strong> only the nights used are charged.</li><li><strong>Force majeure</strong> (medical emergency, road closures, natural disaster): we reschedule at no cost.</li><li><strong>Refunds</strong> are made by the same payment method within the following 10 business days.</li></ul>`,
      },
      {
        id: 'normas',
        title: 'House rules',
        html: `<ul><li>Check-in from {checkin} and check-out by {checkout}.</li><li>Quiet hours between {quietFrom} and {quietTo}, out of respect for other guests and neighbours.</li><li>No smoking or vaping inside the rooms or in enclosed areas.</li><li>No pets allowed. Assistance dogs are handled separately: please ask us.</li><li>No parties, noisy events, or illegal substances or activities.</li><li>Use the shared kitchen with care and leave it clean for the next guest.</li><li>Save water and energy: turn off lights and appliances when you go out.</li><li>Visitors must be announced in advance.</li></ul>`,
      },
      {
        id: 'privacidad',
        title: 'Privacy and data processing policy',
        html: `<p>This policy applies to the personal data collected by Habitaciones Fundadores, a guesthouse located in Armenia, Quindío, Colombia, in compliance with Ley 1581 de 2012, Decreto 1074 de 2015 and other regulations on personal data protection.</p>
<h3>Data controller</h3>
<p>{responsible} · {street}, barrio Fundadores, Armenia, Quindío, Colombia · Email: {email} · WhatsApp: {phone}.</p>
<h3>What data we process</h3>
<ul><li>Identification and contact details: name, identity document or passport, nationality, phone number and email.</li><li>Booking details: dates, number of guests, room and payments.</li><li>Data you share with us voluntarily, for example health or accessibility needs related to your stay. These are sensitive data: we process them only with your express authorisation and solely to look after you.</li><li>Data of minors: only what is necessary for their registration, provided by their parents or legal representatives.</li></ul>
<h3>What we use it for</h3>
<ul><li>Managing your booking, your stay, your access code and our communication with you.</li><li>Meeting legal obligations: the Hotel Registration Card (Tarjeta de Registro Hotelero), reporting foreign nationals to Migración Colombia, and accounting and tax obligations.</li><li>The safety of guests and the property.</li><li>Sending you news or offers, only if you authorise it; you can withdraw that authorisation at any time.</li></ul>
<h3>Your rights</h3>
<p>You can access, update and correct your data; request proof of your authorisation; be informed about how it is used; revoke your authorisation or request deletion when there is no legal duty to keep it; access it free of charge; and file complaints with the Superintendencia de Industria y Comercio (SIC).</p>
<h3>How to exercise them</h3>
<p>Write to us at {email} or on WhatsApp. We answer queries within a maximum of 10 business days (extendable by 5 more) and claims within a maximum of 15 business days (extendable by 8 more), as set out in Ley 1581 de 2012.</p>
<h3>Retention and security</h3>
<p>We keep your data for the duration of our relationship with you and for as long as tourism, accounting and tax regulations require. We apply reasonable security measures, and only the people who need the data have access to it.</p>
<h3>Visitors from the European Union, the United Kingdom and Brazil</h3>
<p>If you reside there, we process your data on the basis of performing the lodging contract, complying with legal obligations, our legitimate interest in security and, where applicable, your consent. You also have the rights of access, rectification, erasure, objection, restriction and portability (GDPR / UK GDPR / LGPD), and you may contact your data protection authority.</p>`,
      },
      {
        id: 'cookies',
        title: 'Cookies and privacy on this website',
        html: `<ul><li><strong>No tracking or advertising cookies.</strong> This website does not use third-party analytics or social media pixels.</li><li>We store only your preferences in your own browser (local storage): language, light or dark mode, currency and whether you have already seen the privacy notice. You can delete them from your browser.</li><li>The OpenStreetMap map only loads if you click “Load the map”.</li><li>When you contact us via WhatsApp or Instagram, those companies’ policies also apply.</li><li>The website is hosted on GitHub Pages (GitHub, Inc., United States), which may log technical data such as your IP address for security reasons.</li></ul>`,
      },
      {
        id: 'escnna',
        title: 'Prevention of the sexual exploitation of children and adolescents',
        html: `<p><strong>Warning:</strong> pursuant to article 17 of Ley 679 de 2001, Habitaciones Fundadores informs guests that the sexual exploitation and abuse of minors in Colombia are subject to criminal and administrative penalties under current law.</p>
<p>We comply with Ley 1336 de 2009 and the code of conduct against ESCNNA (commercial sexual exploitation of children and adolescents). Minors are not admitted without their parents or an authorised adult. Report any suspicion: ICBF Line 141, National Police Line 123 or at <a href="https://www.teprotejo.org" rel="noopener" target="_blank">teprotejo.org</a>.</p>`,
      },
      {
        id: 'accesibilidad',
        title: 'Accessibility',
        html: `<p>This website aims to meet the WCAG 2.2 level AA guidelines: adequate contrast, keyboard navigation, alternative text and respect for the reduced-motion preference.</p><p>If you have mobility or other needs, let us know before booking: we’ll give you accurate information about access and stairs, and recommend the most suitable room.</p>`,
      },
      {
        id: 'creditos',
        title: 'Image credits',
        html: `<p>The photographs of the rooms belong to Habitaciones Fundadores. The photographs of places in Quindío come from Wikimedia Commons and are used under their free licences; they have been cropped and resized.</p>{credits}`,
      },
    ],
  },

  assistant: {
    name: 'Fundadores Assistant',
    role: 'Instant answers, 24 hours a day',
    open: 'Open the assistant',
    close: 'Close the assistant',
    greeting: 'Hi! I’m the Habitaciones Fundadores assistant. Ask me anything about your stay or pick a topic.',
    placeholder: 'Type your question…',
    send: 'Send',
    fallback: 'That question is best answered by a person. Shall I put you in touch on WhatsApp?',
    toHost: 'Message on WhatsApp',
    more: 'Other topics',
    topics: [
      { id: 'rates', label: 'Prices', kw: ['price', 'prices', 'rate', 'cost', 'much', 'night', 'cheap', 'budget', 'fee', 'tarifa', 'precio'], a: 'Rooms cost between {minPrice} and {maxPrice} per night, with Wi-Fi, TV, the shared kitchen, bed linen and toiletries included. Use the calculator to see the total for your stay.', action: 'calc' },
      { id: 'clinics', label: 'Nearby clinics', kw: ['clinic', 'hospital', 'doctor', 'medical', 'appointment', 'treatment', 'patient', 'companion', 'surgery', 'health', 'san', 'rafael', 'clinica'], a: 'We’re about 100 m from Clínica San Rafael and 300 m from the clinic complex (Clínica Central and Clínica del Café). You can walk there.', action: 'health' },
      { id: 'checkin', label: 'Check-in and check-out', kw: ['arrival', 'arrive', 'checkin', 'check-in', 'check', 'checkout', 'check-out', 'departure', 'leave', 'time', 'hour', 'early', 'late', 'night', 'midnight'], a: 'Check-in is from {checkin} and check-out is by {checkout}. Access is 24/7 with a smart lock, so you can arrive at any hour as long as you let us know beforehand.' },
      { id: 'bath', label: 'Private bathroom', kw: ['bathroom', 'bath', 'private', 'shared', 'shower', 'toilet', 'ensuite', 'en-suite', 'balcony'], a: 'Rooms 4 and 5 have a private bathroom (Room 4 also has a balcony). Room 1 has a private bathroom just outside the room, and Rooms 2 and 3 share a bathroom.', action: 'rooms' },
      { id: 'where', label: 'Location', kw: ['where', 'location', 'address', 'neighbourhood', 'neighborhood', 'area', 'north', 'park', 'map', 'safe', 'directions'], a: 'We’re at {street}, Fundadores neighbourhood, north Armenia: 100 m from Parque Fundadores and 300 m from Parque de la Vida.', action: 'map' },
      { id: 'kitchen', label: 'Kitchen', kw: ['kitchen', 'cook', 'cooking', 'food', 'fridge', 'breakfast', 'eat', 'meal', 'diet'], a: 'Yes, there’s a fully equipped shared kitchen where you can prepare your meals. Nearby you’ll find an Oxxo (70 m) and a D1 supermarket (200 m).' },
      { id: 'pay', label: 'Payments', kw: ['pay', 'payment', 'card', 'credit', 'transfer', 'cash', 'nequi', 'daviplata', 'dollars', 'usd', 'deposit'], a: 'We accept cash, bank transfer, Nequi and Daviplata. Payment is made on arrival.' },
      { id: 'cancel', label: 'Cancellation', kw: ['cancel', 'cancellation', 'cancelation', 'refund', 'change', 'modify', 'reschedule'], a: 'You can cancel free of charge up to {cancelHours} hours before arrival. The details are in our policies.', action: 'legal' },
      { id: 'parking', label: 'Parking', kw: ['parking', 'park', 'car', 'motorbike', 'motorcycle', 'garage', 'vehicle'], a: 'There’s a paid private car park, open 24 hours, about 300 metres away.' },
      { id: 'pets', label: 'Pets', kw: ['pet', 'pets', 'dog', 'cat', 'animal'], a: 'We don’t accept pets at the moment.' },
      { id: 'long', label: 'Long stays', kw: ['week', 'weeks', 'weekly', 'month', 'months', 'monthly', 'long', 'extended', 'season'], a: 'For a week or more we’ll offer you a special rate. Message us on WhatsApp with your dates.' },
      { id: 'todo', label: 'Things to do', kw: ['do', 'things', 'tourism', 'sightseeing', 'cocora', 'salento', 'filandia', 'tour', 'visit', 'coffee', 'museum', 'attractions', 'explore'], a: 'Parque de la Vida is 300 m away and the Museo del Oro Quimbaya a few minutes away. The Cocora Valley, Filandia and Parque del Café are all less than an hour away.', action: 'guide' },
    ],
    actions: { calc: 'Open the calculator', health: 'See lodging near the clinics', rooms: 'See the rooms', map: 'See the location', legal: 'See policies', guide: 'Open the guide' },
  },

  toasts: {
    langSuggest: 'This page is also available in English.',
    switchLang: 'Switch',
    dismiss: 'Close',
    privacy: 'This website doesn’t use tracking cookies. We only store your preferences in your browser.',
    privacyOk: 'Got it',
    privacyMore: 'Learn more',
  },

  notFound: {
    title: 'This page doesn’t exist',
    text: 'The link may have changed. Head back to the home page or take a look at our rooms.',
    cta: 'Back to home',
  },
};

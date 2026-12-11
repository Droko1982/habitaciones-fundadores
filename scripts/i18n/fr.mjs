// Textes en FRANÇAIS. Même structure exacte que es.mjs (langue source).
// Les marqueurs entre accolades, ex. {checkin}, sont remplacés au build : NE PAS les traduire.
// Les chaînes peuvent contenir du HTML simple (<em>, <strong>, <a>, <ul>, <li>, <p>, <br>, <h3>, <table>…).

export default {
  code: 'fr',
  locale: 'fr_FR',
  name: 'Français',
  short: 'FR',

  slugs: { rooms: 'chambres', health: 'logement-pres-cliniques-armenia', guide: 'guide-armenia-quindio', legal: 'politiques' },

  seo: {
    siteName: 'Habitaciones Fundadores · Hébergement à Armenia, Quindío',
    home: {
      title: 'Habitaciones Fundadores | Où dormir à Armenia, Colombie',
      description: 'Chambres confortables dans le quartier Fundadores d’Armenia, à 300 m du Parque de la Vida et près des cliniques. Wi-Fi, cuisine commune, accès 24 h/24. Dès {minPrice} la nuit.',
    },
    rooms: {
      title: 'Chambres et prix par nuit à Armenia | Habitaciones Fundadores',
      description: 'Cinq chambres à Armenia, Quindío, de {minPrice} à {maxPrice} la nuit : salle de bain privée ou partagée, balcon, Wi-Fi, TV et cuisine commune. Photos réelles.',
    },
    health: {
      title: 'Logement près des cliniques à Armenia | Habitaciones Fundadores',
      description: 'Hébergement pour patients et accompagnants à 100 m de la Clínica San Rafael et à 300 m du pôle de cliniques du nord d’Armenia. Accès 24 h/24 et cuisine commune.',
    },
    guide: {
      title: 'Que faire à Armenia et au Quindío : guide local | Fundadores',
      description: 'Guide d’Armenia et du Quindío, au cœur du Triangle du café : Parque de la Vida, Museo del Oro Quimbaya, vallée de Cocora, Filandia, Parque del Café et plus.',
    },
    legal: {
      title: 'Conditions, confidentialité et règlement | Habitaciones Fundadores',
      description: 'Conditions d’hébergement, politique de confidentialité (Ley 1581 de 2012), annulation, règlement intérieur et prévention de l’ESCNNA d’Habitaciones Fundadores, Armenia.',
    },
    notFound: { title: 'Page introuvable | Habitaciones Fundadores', description: 'Cette page n’existe pas. Revenez à l’accueil d’Habitaciones Fundadores, hébergement à Armenia, Quindío.' },
    keywords: 'hébergement Armenia Quindío, où dormir à Armenia Colombie, chambres Armenia, hôtel nord d’Armenia, logement quartier Fundadores, hébergement près du Parque de la Vida, logement près des cliniques Armenia, hébergement près de la Clínica San Rafael, chambre à la nuit Armenia, hébergement pas cher Armenia, hébergement Triangle du café, logement Eje Cafetero Colombie',
  },

  nav: {
    home: 'Accueil',
    rooms: 'Chambres',
    health: 'Près des cliniques',
    location: 'Situation',
    guide: 'Guide du Quindío',
    faq: 'Questions',
    contact: 'Contact',
    calc: 'Tarifs',
    book: 'Réserver',
    menu: 'Menu',
    close: 'Fermer',
    skip: 'Aller au contenu',
    langLabel: 'Langue',
    themeLabel: 'Basculer entre mode clair et mode sombre',
    backTop: 'Retour en haut',
    breadcrumbHome: 'Accueil',
    policies: 'Politiques',
    gallery: 'Galerie de photos',
  },

  hero: {
    eyebrow: 'Quartier Fundadores · Armenia, Quindío',
    title: 'Votre chez-vous au <em>nord d’Armenia</em>',
    lead: 'Cinq chambres confortables à 300 m du Parque de la Vida et à deux pas des principales cliniques de la ville. Wi-Fi, cuisine commune et accès 24 h/24 grâce à une serrure connectée.',
    ctaPrimary: 'Voir les disponibilités',
    ctaSecondary: 'Voir les chambres',
    chips: ['Dès {minPrice} la nuit', 'Accès 24 h/24', 'Wi-Fi et cuisine commune', 'Annulation gratuite jusqu’à {cancelHours} h avant'],
    slides: [
      'Lac et sentiers du Parque de la Vida, à 300 mètres d’Habitaciones Fundadores',
      'Palmiers à cire dans la vallée de Cocora, Salento, Quindío',
      'Rue aux maisons colorées à Filandia, Quindío',
    ],
  },

  why: {
    eyebrow: 'Pourquoi Fundadores',
    title: 'Le calme d’un quartier verdoyant, <em>près de tout</em>',
    lead: 'Nous sommes au nord d’Armenia, l’un des secteurs les plus tranquilles et les mieux situés de la ville : parcs pour se promener, cliniques, supermarchés et transports vers toute la ville.',
    items: [
      { key: 'tree', title: 'Entre deux parcs', desc: 'À 100 m du Parque Fundadores et à 300 m du Parque de la Vida, le grand poumon vert d’Armenia, avec ses lacs, ses sentiers et ses bosquets de guadua.' },
      { key: 'health', title: 'Près des cliniques', desc: 'La Clínica San Rafael est à 100 m et le pôle de cliniques du nord (Clínica Central et Clínica del Café) à environ 300 m.' },
      { key: 'smartlock', title: 'Arrivez à toute heure', desc: 'Accès 24 h/24, 7 j/7 avec serrure connectée : votre code est personnel et vous entrez sans attendre personne, même en pleine nuit.' },
      { key: 'kitchen', title: 'Comme à la maison', desc: 'Cuisine commune équipée, Wi-Fi, TV, linge de lit, serviettes, produits d’hygiène et ménage inclus.' },
    ],
  },

  rooms: {
    eyebrow: 'Les chambres',
    title: 'Cinq chambres, <em>un même soin</em>',
    lead: 'Photos réelles de chaque chambre. Toutes disposent d’une TV, d’un bureau, d’une chaise, d’une penderie, d’une table de chevet, du Wi-Fi et de l’accès à la cuisine commune.',
    from: 'Par nuit',
    perNight: 'nuit',
    guests: 'Jusqu’à {n} personnes',
    bath: { private: 'Salle de bain privée', 'private-ext': 'Salle de bain privée extérieure', shared: 'Salle de bain partagée' },
    balcony: 'Balcon',
    photos: '{n} photos',
    viewPhotos: 'Voir les photos',
    book: 'Réserver cette chambre',
    details: 'Voir les détails',
    all: 'Voir toutes les chambres',
    items: {
      r1: { name: 'Chambre 1', type: 'Salle de bain privée extérieure', desc: 'Spacieuse et lumineuse, avec bureau, chaise et étagères ouvertes. Sa salle de bain est privée et se trouve hors de la chambre, réservée à ses occupants.', alt: 'Chambre 1 avec lit double, bureau et étagères' },
      r2: { name: 'Chambre 2', type: 'Salle de bain partagée', desc: 'Confortable et bien équipée, avec une grande penderie en bois. Un excellent rapport entre prix et espace.', alt: 'Chambre 2 avec lit double et penderie en bois' },
      r3: { name: 'Chambre 3', type: 'Économique · salle de bain partagée', desc: 'Notre option la plus économique, avec une large fenêtre et tout l’essentiel pour bien se reposer après une longue journée.', alt: 'Chambre 3 avec lit double et fenêtre à rideaux' },
      r4: { name: 'Chambre 4', type: 'Premium · salle de bain privée et balcon', desc: 'La plus complète : salle de bain privée, balcon et grandes baies vitrées baignées de lumière naturelle. La préférée pour les longs séjours et pour qui recherche plus d’intimité.', alt: 'Chambre 4 avec lit double, baies vitrées et balcon' },
      r5: { name: 'Chambre 5', type: 'Supérieure · salle de bain privée', desc: 'Salle de bain privée dans la chambre et grande penderie : de l’intimité pour vous reposer, travailler ou vous rétablir en toute sérénité.', alt: 'Chambre 5 avec lit double et salle de bain privée' },
    },
    compare: {
      title: 'Comparez les chambres',
      lead: 'Toutes pour deux personnes maximum. Le prix s’entend par chambre et par nuit.',
      room: 'Chambre',
      price: 'Prix par nuit',
      bath: 'Salle de bain',
      balcony: 'Balcon',
      yes: 'Avec balcon',
      no: 'Sans balcon',
    },
  },

  amenities: {
    eyebrow: 'Inclus dans votre tarif',
    title: 'Tout le nécessaire, <em>sans frais supplémentaires</em>',
    items: {
      wifi: 'Wi-Fi gratuit et illimité',
      tv: 'TV avec chaînes nationales et internationales',
      linen: 'Linge de lit et serviettes',
      toiletries: 'Produits d’hygiène',
      cleaning: 'Service de ménage',
      kitchen: 'Cuisine commune équipée',
      closet: 'Penderie',
      desk: 'Bureau et chaise',
      nightstand: 'Table de chevet',
      smartlock: 'Accès 24 h/24 avec serrure connectée',
    },
  },

  nearby: {
    eyebrow: 'Situation',
    title: 'Au nord d’Armenia, <em>à deux pas de tout</em>',
    lead: 'Le quartier Fundadores, un secteur résidentiel, verdoyant et sûr, desservi par les transports publics vers toute la ville.',
    items: {
      oxxo: 'Supérette Oxxo',
      parqueFundadores: 'Parque Fundadores',
      sanRafael: 'Clínica San Rafael',
      d1: 'Supermarché D1',
      parqueVida: 'Parque de la Vida',
      clinicas: 'Pôle de cliniques (Clínica Central et Clínica del Café)',
      parking: 'Parking privé 24 h/24 (payant)',
      unicentro: 'Centre commercial Unicentro',
      centro: 'Centre-ville d’Armenia',
      uniquindio: 'Universidad del Quindío',
      terminal: 'Gare routière (Terminal de Transportes)',
      airport: 'Aéroport international El Edén (AXM)',
    },
    walk: 'à pied',
    car: 'en voiture',
    address: 'Adresse',
    mapCta: 'Afficher la carte',
    mapNote: 'La carte est fournie par OpenStreetMap et ne se charge qu’à votre demande, pour protéger votre vie privée.',
    mapTitle: 'Carte d’Habitaciones Fundadores à Armenia, Quindío',
    google: 'Ouvrir dans Google Maps',
    waze: 'Y aller avec Waze',
  },

  healthBand: {
    eyebrow: 'Patients et accompagnants',
    title: 'Vous venez à Armenia <em>pour un traitement</em> ?',
    lead: 'Nous sommes à 100 m de la Clínica San Rafael et à 300 m du pôle de cliniques du nord. Reposez-vous à proximité, cuisinez ce dont vous avez besoin et rentrez à toute heure, même après un rendez-vous ou une longue garde.',
    points: ['La clinique à quelques minutes à pied', 'Accès 24 h/24 avec serrure connectée', 'Cuisine commune pour les régimes particuliers'],
    cta: 'Logement près des cliniques',
  },

  calc: {
    eyebrow: 'Disponibilités et tarifs',
    title: 'Calculez votre séjour <em>en quelques secondes</em>',
    lead: 'Choisissez vos dates et votre chambre : vous voyez le total immédiatement et vous nous l’envoyez par WhatsApp pour confirmer la disponibilité.',
    checkin: 'Arrivée',
    checkout: 'Départ',
    guests: 'Personnes',
    room: 'Chambre',
    currency: 'Devise',
    nights: '{n} nuits',
    night: '1 nuit',
    subtotal: 'Tarif',
    total: 'Total estimé',
    approx: 'Montants en {cur} approximatifs ; le paiement s’effectue en pesos colombiens.',
    payNote: 'Vous payez à l’arrivée : espèces, virement, Nequi ou Daviplata.',
    longNote: 'Pour un séjour de 7 nuits ou plus, demandez-nous un tarif préférentiel.',
    send: 'Demander par WhatsApp',
    invalid: 'Choisissez une date de départ postérieure à l’arrivée.',
    capacity: 'Chaque chambre accueille {n} personnes au maximum. Pour les groupes plus nombreux, nous pouvons vous réserver deux chambres.',
    pickDates: 'Choisissez vos dates pour voir le total.',
    waIntro: 'Bonjour Habitaciones Fundadores, je souhaite vérifier les disponibilités :',
    waLines: ['Arrivée : {in}', 'Départ : {out} ({nights})', 'Personnes : {guests}', 'Chambre : {room}', 'Total estimé sur le site : {total}'],
  },

  guideTeaser: {
    eyebrow: 'Explorez le Quindío',
    title: 'Le Paysage culturel du café <em>tout autour de vous</em>',
    lead: 'Parcs, musées, villages colorés et la vallée du palmier à cire, à moins d’une heure de votre chambre.',
    cta: 'Ouvrir le guide complet',
  },

  rules: {
    eyebrow: 'Règlement intérieur',
    title: 'Peu de règles, <em>le repos de tous</em>',
    lead: 'Plusieurs voyageurs partagent la maison : ces règles garantissent un séjour paisible pour chacun.',
    items: [
      'Arrivée à partir de {checkin} et départ jusqu’à {checkout}. Horaires flexibles selon les disponibilités, en nous prévenant par WhatsApp.',
      'Silence entre {quietFrom} et {quietTo}.',
      'Il est interdit de fumer ou de vapoter dans les chambres.',
      'Les animaux ne sont pas acceptés.',
      'Les fêtes, événements bruyants et activités illégales sont interdits.',
      'Enregistrement de chaque voyageur avec une pièce d’identité, comme l’exige la loi colombienne.',
    ],
    cta: 'Lire les conditions et le règlement complets',
  },

  faq: {
    eyebrow: 'Questions fréquentes',
    title: 'Ce que l’on <em>nous demande le plus</em>',
    items: [
      { q: 'Combien coûte une nuit ?', a: 'Entre {minPrice} et {maxPrice} la nuit, selon la chambre. Toutes incluent le Wi-Fi, la TV, la cuisine commune, le linge de lit, les serviettes, les produits d’hygiène et le ménage.' },
      { q: 'Où êtes-vous situés ?', a: 'À l’adresse {street}, dans le quartier Fundadores, au nord d’Armenia, Quindío : à 100 m du Parque Fundadores, à 300 m du Parque de la Vida et tout près de la Clínica San Rafael et du pôle de cliniques.' },
      { q: 'À quelle heure sont l’arrivée et le départ ?', a: 'L’arrivée se fait à partir de {checkin} et le départ jusqu’à {checkout}. Si vous avez besoin d’un autre horaire, écrivez-nous à l’avance par WhatsApp et nous nous adaptons selon les disponibilités.' },
      { q: 'Puis-je arriver le soir ou en pleine nuit ?', a: 'Oui. L’accès se fait 24 h/24, 7 j/7 grâce à une serrure connectée : nous vous envoyons votre code et les instructions par WhatsApp avant votre arrivée.' },
      { q: 'Quelles chambres ont une salle de bain privée ?', a: 'Les chambres 4 et 5 ont une salle de bain privée (la 4 dispose en plus d’un balcon). La chambre 1 a une salle de bain privée située hors de la chambre. Les chambres 2 et 3 partagent une salle de bain.' },
      { q: 'Puis-je cuisiner ?', a: 'Oui. Une cuisine commune équipée est à votre disposition pour préparer vos repas, idéale pour les longs séjours ou les régimes particuliers.' },
      { q: 'Quels moyens de paiement acceptez-vous ?', a: 'Espèces, virement bancaire, Nequi et Daviplata. Le paiement s’effectue au moment du check-in.' },
      { q: 'Quelle est la politique d’annulation ?', a: 'Vous pouvez annuler sans frais jusqu’à {cancelHours} heures avant l’arrivée. Tous les détails figurent dans nos politiques.' },
      { q: 'Acceptez-vous les animaux ?', a: 'Non, pour le moment nous n’acceptons pas les animaux.' },
      { q: 'Y a-t-il un parking ?', a: 'Un parking privé payant, ouvert 24 h/24, se trouve à environ 300 mètres.' },
      { q: 'Proposez-vous des tarifs pour les longs séjours ?', a: 'Oui. Si vous restez une semaine ou plus — pour le travail, les études ou un traitement médical —, écrivez-nous et nous vous proposerons un tarif préférentiel.' },
      { q: 'Comment venir depuis l’aéroport ou la gare routière ?', a: 'Depuis l’aéroport international El Edén (AXM), comptez environ 20 minutes en taxi ; depuis la gare routière (Terminal de Transportes), environ 15 minutes. Nous vous envoyons la localisation exacte lors de la réservation.' },
      { q: 'Dans quelles langues nous accueillez-vous ?', a: 'En espagnol, en anglais et en français.' },
    ],
  },

  contact: {
    eyebrow: 'Contact et réservations',
    title: 'Réservez en direct, <em>sans intermédiaire</em>',
    lead: 'Écrivez-nous par WhatsApp ou laissez-nous vos coordonnées : nous vous confirmons la disponibilité et vous envoyons les instructions d’arrivée.',
    lines: {
      main: { label: 'Ligne principale', hours: 'Du dimanche au vendredi, jusqu’à 17 h 30' },
      weekend: { label: 'Ligne du week-end', hours: 'Du vendredi 17 h 30 au samedi 18 h 30' },
    },
    mail: 'E-mail',
    instagram: 'Instagram',
    name: 'Nom complet',
    phone: 'WhatsApp ou téléphone',
    email: 'Adresse e-mail',
    checkin: 'Arrivée',
    checkout: 'Départ',
    room: 'Chambre',
    anyRoom: 'Celle qui est disponible',
    guests: 'Personnes',
    message: 'Message',
    messagePh: 'Motif du voyage, heure d’arrivée approximative, besoins particuliers…',
    consent: 'J’autorise le traitement de mes données pour répondre à ma demande, conformément à la <a href="{legalUrl}#privacidad">politique de confidentialité</a>.',
    submit: 'Envoyer par WhatsApp',
    success: 'Nous avons ouvert WhatsApp avec votre demande déjà rédigée. Il ne vous reste qu’à appuyer sur « Envoyer » et nous vous répondrons rapidement.',
    required: 'Indiquez votre nom et votre téléphone, et acceptez la politique de confidentialité.',
    response: 'Nous répondons par WhatsApp aux horaires de chaque ligne. L’accès aux chambres est possible 24 h/24.',
    waMsg: 'Bonjour Habitaciones Fundadores, je viens du site web et je souhaite faire une réservation :',
  },

  footer: {
    tagline: 'Hébergement dans le quartier Fundadores, au nord d’Armenia, Quindío. Près des parcs, des cliniques et de tout ce dont vous avez besoin.',
    explore: 'Explorer',
    legalTitle: 'Politiques',
    contactTitle: 'Contact',
    rnt: 'RNT',
    escnna: 'Habitaciones Fundadores rejette l’exploitation et les abus sexuels envers les enfants et les adolescents. Ley 679 de 2001 et Ley 1336 de 2009.',
    rights: 'Tous droits réservés.',
    madeBy: 'Conçu et développé par le Dr Mauricio Rodríguez Herrera.',
    links: { terms: 'Conditions générales', privacy: 'Confidentialité', cancel: 'Annulation', rules: 'Règlement intérieur', escnna: 'Prévention ESCNNA', a11y: 'Accessibilité', credits: 'Crédits photo' },
  },

  places: {
    parquevida: { name: 'Parque de la Vida', desc: 'Le grand poumon vert d’Armenia : lacs, cascades, ponts en guadua et sentiers au milieu de la végétation indigène. À quelques minutes à pied de votre chambre.', tip: 'Allez-y tôt le matin pour marcher ou courir dans la fraîcheur.' },
    museo: { name: 'Museo del Oro Quimbaya', desc: 'Orfèvrerie et céramique du peuple Quimbaya, dans un bâtiment en brique conçu par l’architecte Rogelio Salmona, au nord de la ville.', tip: 'Vérifiez les horaires officiels avant d’y aller ; l’entrée est généralement gratuite.' },
    catedral: { name: 'Centre et cathédrale d’Armenia', desc: 'La cathédrale de forme triangulaire, la Plaza de Bolívar et son Monumento al Esfuerzo, et la rue piétonne Calle Real, à quelques minutes en voiture ou en bus.', tip: 'Parcourez la Calle Real (Carrera 14) et terminez par un café au Parque Sucre.' },
    botanico: { name: 'Jardin botanique et papillonnarium', desc: 'À Calarcá : forêt andine, ponts suspendus et un papillonnarium en forme de papillon.', tip: 'Allez-y tôt : les papillons sont plus actifs sous le soleil du matin.' },
    parquecafe: { name: 'Parque del Café', desc: 'Parc à thème à Montenegro avec manèges, culture du café, téléphérique et spectacles.', tip: 'Ouvert selon les saisons et le week-end ; consultez le calendrier officiel.' },
    panaca: { name: 'PANACA', desc: 'Parc agricole à Quimbaya pour découvrir la campagne colombienne, ses animaux et ses traditions.', tip: 'Sortie idéale avec des enfants ; prévoyez une journée entière.' },
    filandia: { name: 'Filandia', desc: 'Rues aux maisons en bahareque, artisanat en liane et un belvédère avec vue sur plusieurs départements de l’Eje Cafetero.', tip: 'Restez jusqu’au coucher du soleil et goûtez un café autour de la place.' },
    cocora: { name: 'Salento et vallée de Cocora', desc: 'Le village le plus coloré du Quindío et la vallée du palmier à cire, arbre national de la Colombie.', tip: 'Les jeeps Willys partent de la place de Salento vers Cocora. Prévoyez une veste et des chaussures de marche.' },
  },

  guide: {
    h1: 'Guide d’Armenia et du Quindío',
    lead: 'Tout ce que vous pouvez faire depuis Habitaciones Fundadores : du Parque de la Vida, à deux pas de votre chambre, aux villages et vallées du Paysage culturel du café.',
    introTitle: 'Armenia, la « Ville Miracle »',
    intro: [
      'Armenia est la capitale du Quindío et l’une des portes d’entrée du Paysage culturel du café de Colombie, inscrit au patrimoine mondial de l’UNESCO en 2011. Située à environ 1 480 mètres d’altitude, elle jouit d’un climat tempéré toute l’année.',
      'On l’appelle la « Ville Miracle » pour la façon dont elle s’est reconstruite après le tremblement de terre de 1999. Le nord, où nous nous trouvons, est son secteur le plus vert et le plus calme : parcs, cliniques, centres commerciaux et accès rapides vers Salento, Filandia et le reste du département.',
    ],
    gettingTitle: 'Comment venir',
    getting: [
      { title: 'En avion', text: 'L’aéroport international El Edén (AXM) est à environ 20 minutes en taxi, avec des vols quotidiens depuis Bogotá et d’autres villes. L’aéroport de Pereira (PEI) se trouve à environ une heure.' },
      { title: 'En bus', text: 'La gare routière d’Armenia (Terminal de Transportes) reçoit des bus de Bogotá, Medellín, Cali et Pereira, et se trouve à environ 15 minutes en taxi. Des bus fréquents en partent vers Salento, Filandia, Montenegro et Calarcá.' },
      { title: 'En voiture', text: 'Armenia est à environ 3 h 30 de Cali, près de 6 h de Medellín et entre 6 et 8 h de Bogotá, selon la circulation et la météo. Pereira est à environ une heure.' },
    ],
    placesTitle: 'Que faire près de Fundadores',
    placesLead: 'Temps approximatifs depuis le quartier Fundadores. Vérifiez horaires et tarifs auprès des sources officielles avant d’y aller.',
    walk: 'à pied',
    car: 'en voiture',
    foodTitle: 'À goûter',
    food: [
      { name: 'Café de spécialité', desc: 'Vous êtes en terre de café : commandez une méthode douce (filtre) et demandez l’origine du grain.' },
      { name: 'Truite', desc: 'Spécialité de Salento, à l’ail ou grillée, servie avec un patacón croustillant.' },
      { name: 'Bandeja paisa et haricots', desc: 'Pour les jours de randonnée : haricots rouges, riz, chicharrón, arepa et avocat.' },
      { name: 'Fruits tropicaux', desc: 'Lulo, fruit de la passion, grenadille, corossol : en jus ou directement au marché.' },
    ],
    weekTitle: 'Une semaine au Quindío',
    weekLead: 'Un itinéraire suggéré si vous restez sept nuits ou plus.',
    week: [
      { day: 'Jour 1', title: 'Le nord d’Armenia', text: 'Parque de la Vida le matin, Museo del Oro Quimbaya l’après-midi.' },
      { day: 'Jour 2', title: 'Parque del Café', text: 'Une journée entière de culture du café et d’attractions à Montenegro.' },
      { day: 'Jour 3', title: 'Salento et Cocora', text: 'Jeep Willys jusqu’à la vallée, randonnée parmi les palmiers à cire et truite à Salento.' },
      { day: 'Jour 4', title: 'Filandia', text: 'Artisanat, belvédère et coucher de soleil dans l’un des plus beaux villages du pays.' },
      { day: 'Jour 5', title: 'Jardin botanique et finca caféière', text: 'Papillonnarium à Calarcá et visite d’une finca pour suivre le café, de la graine à la tasse.' },
      { day: 'Jour 6', title: 'PANACA', text: 'La campagne colombienne grandeur nature, idéale si vous voyagez avec des enfants.' },
      { day: 'Jour 7', title: 'Le centre-ville', text: 'Cathédrale, Plaza de Bolívar, Calle Real et un bon café pour clore la semaine.' },
    ],
    tipsTitle: 'Conseils pratiques',
    tips: [
      { title: 'Climat', text: 'Tempéré, avec des matinées ensoleillées et des averses l’après-midi. Les périodes les plus pluvieuses sont généralement avril–mai et octobre–novembre : prévoyez une veste légère et un parapluie.' },
      { title: 'Argent', text: 'Commerces, supermarchés et distributeurs se trouvent à proximité. Emportez des espèces pour les villages, les jeeps Willys et les petites boutiques.' },
      { title: 'Transports', text: 'Les taxis sont bon marché et des bus urbains passent à proximité. Pour les villages, les bus de la gare routière sont fréquents et sûrs.' },
      { title: 'Urgences', text: 'Numéro d’urgence unique en Colombie : 123. La Clínica San Rafael est à 100 m.' },
    ],
    cta: 'Réservez votre point de chute au nord d’Armenia',
  },

  roomsPage: {
    h1: 'Chambres à Armenia, Quindío',
    lead: 'Cinq chambres avec photos réelles, prix clairs par nuit et tout compris : Wi-Fi, TV, linge de lit, ménage et cuisine commune.',
    includedTitle: 'Inclus dans toutes les chambres',
    goodTitle: 'Bon à savoir',
    good: [
      'Arrivée à partir de {checkin} · départ jusqu’à {checkout}.',
      'Vous payez à l’arrivée : espèces, virement, Nequi ou Daviplata.',
      'Annulation gratuite jusqu’à {cancelHours} heures avant l’arrivée.',
      'Accès 24 h/24, 7 j/7 avec serrure connectée.',
      'Parking privé payant ouvert 24 h/24 à environ 300 m.',
      'Animaux non acceptés et chambres non-fumeurs.',
    ],
    cta: 'Vérifier les disponibilités',
  },

  health: {
    h1: 'Logement près des cliniques d’Armenia',
    lead: 'Si vous venez à Armenia pour un rendez-vous, un traitement ou pour accompagner un proche, séjournez à quelques pas de la clinique : au calme, avec une cuisine et un accès à toute heure.',
    clinicsTitle: 'Les cliniques à quelques minutes à pied',
    clinicsLead: 'Distances approximatives à pied depuis Habitaciones Fundadores.',
    clinics: [
      { name: 'Clínica San Rafael', dist: '≈ 100 m' },
      { name: 'Pôle de cliniques : Clínica Central et Clínica del Café', dist: '≈ 300 m' },
      { name: 'Parque de la Vida, pour marcher et souffler', dist: '≈ 300 m' },
      { name: 'Supérette Oxxo et supermarché D1', dist: '70–200 m' },
    ],
    benefitsTitle: 'Pensé pour les patients et leurs accompagnants',
    benefits: [
      { icon: 'walk', title: 'Sans dépendre des transports', text: 'Vous faites l’aller-retour à la clinique à pied, sans taxi ni embouteillages, même plusieurs fois par jour.' },
      { icon: 'smartlock', title: 'Vous entrez à toute heure', text: 'Grâce à la serrure connectée, vous rentrez après une garde, une urgence ou une opération sans attendre personne.' },
      { icon: 'kitchen', title: 'Une cuisine pour les régimes particuliers', text: 'Préparez les repas prescrits par votre médecin dans la cuisine commune équipée.' },
      { icon: 'bath', title: 'Salle de bain privée si besoin', text: 'Les chambres 4 et 5 ont une salle de bain privée : plus de confort pendant une convalescence.' },
      { icon: 'moon', title: 'Un repos paisible', text: 'Quartier résidentiel et règles de silence la nuit pour que vous vous reposiez vraiment.' },
      { icon: 'calendar', title: 'Séjours flexibles', text: 'D’une nuit à plusieurs semaines. Si le traitement se prolonge, nous prolongeons votre réservation selon les disponibilités.' },
    ],
    stepsTitle: 'Comment réserver',
    steps: [
      { title: 'Écrivez-nous', text: 'Indiquez-nous vos dates, le nombre de personnes et si vous avez besoin d’une salle de bain privée.' },
      { title: 'Nous confirmons', text: 'Nous vous envoyons la disponibilité, le tarif et, pour les longs séjours, une proposition préférentielle.' },
      { title: 'Recevez votre accès', text: 'Avant votre arrivée, nous vous envoyons la localisation et votre code d’accès par WhatsApp.' },
      { title: 'Reposez-vous à proximité', text: 'Vous arrivez à toute heure et vous payez au moment du check-in.' },
    ],
    faqTitle: 'Questions des patients et accompagnants',
    faq: [
      { q: 'À quelle distance êtes-vous de la Clínica San Rafael ?', a: 'À environ 100 mètres : deux minutes à pied. Le pôle de cliniques du nord (Clínica Central et Clínica del Café) est à environ 300 mètres.' },
      { q: 'Puis-je arriver tard si je quitte la clinique le soir ?', a: 'Oui. L’accès se fait 24 h/24, 7 j/7 avec serrure connectée et nous vous envoyons votre code par WhatsApp.' },
      { q: 'Puis-je rester plusieurs semaines ?', a: 'Oui. Dès une semaine, nous vous proposons un tarif préférentiel, et si le traitement se prolonge, nous prolongeons votre réservation selon les disponibilités.' },
      { q: 'Puis-je préparer mes propres repas ?', a: 'Oui, la cuisine commune est équipée pour que vous prépariez ce dont vous avez besoin.' },
      { q: 'Les chambres sont-elles accessibles aux personnes à mobilité réduite ?', a: 'Écrivez-nous avant de réserver en nous précisant vos besoins : nous vous décrirons précisément les accès et vous recommanderons la chambre la plus adaptée.' },
    ],
    disclaimer: 'Habitaciones Fundadores est un hébergement, et non un service de santé ou de soins infirmiers. Les distances sont approximatives.',
    cta: 'Vérifier les disponibilités',
  },

  legal: {
    h1: 'Conditions, confidentialité et règlement',
    lead: 'Des règles claires pour un séjour serein. Pour toute question, écrivez-nous.',
    updated: 'Dernière mise à jour : {date}',
    toc: 'Sur cette page',
    sections: [
      {
        id: 'terminos',
        title: 'Conditions générales d’hébergement',
        html: `<ul><li><strong>Contrat d’hébergement.</strong> La réservation confirmée par WhatsApp, par e-mail ou par tout autre moyen écrit constitue un contrat d’hébergement régi par le droit colombien (Código de Comercio, Ley 300 de 1996, Ley 2068 de 2020 et normes de protection du consommateur).</li><li><strong>Tarifs.</strong> Les prix affichés s’entendent par chambre et par nuit, en pesos colombiens. Les montants exprimés dans d’autres devises sont approximatifs. Le tarif définitif est celui que nous vous confirmons par écrit.</li><li><strong>Paiement.</strong> Le paiement s’effectue au moment du check-in, en espèces, par virement bancaire, Nequi ou Daviplata. Pour les dates de forte demande, nous pouvons demander un acompte, convenu par écrit avant la confirmation.</li><li><strong>Horaires.</strong> Arrivée à partir de {checkin} et départ jusqu’à {checkout}. Les arrivées anticipées et les départs tardifs dépendent des disponibilités et se conviennent à l’avance.</li><li><strong>Enregistrement.</strong> Chaque voyageur présente une pièce d’identité en cours de validité (cédula, cédula de extranjería ou passeport). Les données sont consignées sur la fiche d’enregistrement hôtelier (Tarjeta de Registro Hotelero) et, pour les étrangers, déclarées à Migración Colombia.</li><li><strong>Occupation.</strong> Chaque chambre accueille au maximum deux voyageurs enregistrés. Les visites doivent être annoncées et les visiteurs ne peuvent pas passer la nuit sans s’enregistrer comme voyageurs.</li><li><strong>Mineurs.</strong> Ils ne sont hébergés qu’avec leurs parents ou avec un adulte autorisé par écrit, sur présentation du document attestant le lien de parenté ou l’autorisation.</li><li><strong>Accès.</strong> Le code de la serrure connectée est personnel et incessible ; il est désactivé à la fin du séjour.</li><li><strong>Respect des lieux.</strong> Le voyageur répond des dommages qu’il cause dans la chambre ou dans les espaces communs, cuisine comprise. Nous vous recommandons de ne pas laisser d’objets de valeur en vue.</li><li><strong>Droit d’admission.</strong> Nous pouvons refuser l’hébergement ou y mettre fin pour des raisons de sécurité ou en cas de manquement grave au présent règlement, jamais pour des motifs discriminatoires.</li><li><strong>Plateformes.</strong> Si vous réservez via une plateforme externe, ses propres conditions et sa politique d’annulation s’appliquent également.</li><li><strong>Plaintes et réclamations.</strong> Écrivez-nous et nous vous répondrons dans les délais légaux. Vous pouvez également saisir la Superintendencia de Industria y Comercio (Ley 1480 de 2011).</li></ul>`,
      },
      {
        id: 'cancelacion',
        title: 'Politique d’annulation',
        html: `<ul><li><strong>Annulation gratuite</strong> jusqu’à {cancelHours} heures avant la date d’arrivée. Prévenez-nous par WhatsApp ou par e-mail.</li><li>Le paiement se faisant à l’arrivée, il n’y a rien à rembourser pour la plupart des réservations. Si nous avons convenu d’un <strong>acompte</strong>, il vous est intégralement restitué lorsque vous annulez dans le délai prévu.</li><li>Si vous annulez moins de {cancelHours} heures à l’avance ou si vous <strong>ne vous présentez pas</strong> sans prévenir, nous pouvons retenir sur l’acompte le montant de la première nuit.</li><li><strong>Départ anticipé :</strong> seules les nuits effectivement passées sont facturées.</li><li><strong>Force majeure</strong> (urgence médicale, fermeture de routes, catastrophe naturelle) : nous reportons votre séjour sans frais.</li><li><strong>Remboursements</strong> par le même moyen de paiement, dans les 10 jours ouvrables suivants.</li></ul>`,
      },
      {
        id: 'normas',
        title: 'Règlement intérieur',
        html: `<ul><li>Arrivée à partir de {checkin} et départ jusqu’à {checkout}.</li><li>Silence entre {quietFrom} et {quietTo}, par respect pour les autres voyageurs et pour les voisins.</li><li>Il est interdit de fumer ou de vapoter dans les chambres et dans les espaces fermés.</li><li>Les animaux ne sont pas acceptés. Les chiens d’assistance font l’objet d’un traitement à part : contactez-nous.</li><li>Les fêtes, les événements bruyants ainsi que les substances ou activités illégales sont interdits.</li><li>Utilisez la cuisine commune avec soin et laissez-la propre pour le voyageur suivant.</li><li>Économisez l’eau et l’énergie : éteignez lumières et appareils en sortant.</li><li>Les visites doivent être annoncées à l’avance.</li></ul>`,
      },
      {
        id: 'privacidad',
        title: 'Politique de confidentialité et de traitement des données',
        html: `<p>La présente politique s’applique aux données personnelles collectées par Habitaciones Fundadores, hébergement situé à Armenia, Quindío, Colombie, conformément à la Ley 1581 de 2012, au Decreto 1074 de 2015 et aux autres normes relatives à la protection des données personnelles.</p>
<h3>Responsable du traitement</h3>
<p>{responsible} · {street}, quartier Fundadores, Armenia, Quindío, Colombie · E-mail : {email} · WhatsApp : {phone}.</p>
<h3>Données traitées</h3>
<ul><li>Identification et coordonnées : nom, pièce d’identité ou passeport, nationalité, téléphone et e-mail.</li><li>Données de réservation : dates, nombre de voyageurs, chambre et paiements.</li><li>Données que vous nous communiquez volontairement, par exemple des besoins de santé ou d’accessibilité liés à votre séjour. Il s’agit de données sensibles : nous ne les traitons qu’avec votre autorisation expresse et uniquement pour vous accueillir.</li><li>Données de mineurs : uniquement celles nécessaires à leur enregistrement, fournies par leurs parents ou représentants légaux.</li></ul>
<h3>Finalités</h3>
<ul><li>Gérer votre réservation, votre séjour, votre code d’accès et nos échanges avec vous.</li><li>Respecter nos obligations légales : Tarjeta de Registro Hotelero, déclaration des étrangers à Migración Colombia et obligations comptables et fiscales.</li><li>Assurer la sécurité des voyageurs et des lieux.</li><li>Vous envoyer des nouveautés ou des offres, uniquement si vous l’autorisez ; vous pouvez retirer cette autorisation à tout moment.</li></ul>
<h3>Vos droits</h3>
<p>Vous pouvez connaître, mettre à jour et rectifier vos données ; demander la preuve de l’autorisation ; être informé de leur utilisation ; révoquer l’autorisation ou demander leur suppression lorsqu’aucune obligation légale n’impose leur conservation ; y accéder gratuitement et déposer une plainte auprès de la Superintendencia de Industria y Comercio (SIC).</p>
<h3>Comment les exercer</h3>
<p>Écrivez-nous à {email} ou par WhatsApp. Nous répondons aux demandes de consultation dans un délai maximal de 10 jours ouvrables (prorogeable de 5 jours) et aux réclamations dans un délai maximal de 15 jours ouvrables (prorogeable de 8 jours), conformément à la Ley 1581 de 2012.</p>
<h3>Conservation et sécurité</h3>
<p>Nous conservons les données pendant toute la durée de notre relation et pendant la durée exigée par les normes touristiques, comptables et fiscales. Nous appliquons des mesures de sécurité raisonnables et seules les personnes qui en ont besoin y ont accès.</p>
<h3>Visiteurs de l’Union européenne, du Royaume-Uni et du Brésil</h3>
<p>Si vous y résidez, nous traitons vos données sur la base de l’exécution du contrat d’hébergement, du respect de nos obligations légales, de notre intérêt légitime en matière de sécurité et, le cas échéant, de votre consentement. Vous disposez en outre des droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité (RGPD / UK GDPR / LGPD), et vous pouvez saisir votre autorité de protection des données.</p>`,
      },
      {
        id: 'cookies',
        title: 'Cookies et confidentialité sur ce site',
        html: `<ul><li><strong>Aucun cookie de suivi ni publicitaire.</strong> Ce site n’utilise ni outil d’analyse tiers ni pixel de réseaux sociaux.</li><li>Nous enregistrons dans votre propre navigateur (stockage local) uniquement vos préférences : langue, mode clair ou sombre, devise et le fait que vous ayez déjà vu l’avis de confidentialité. Vous pouvez les effacer depuis votre navigateur.</li><li>La carte OpenStreetMap ne se charge que si vous cliquez sur « Afficher la carte ».</li><li>Lorsque vous nous écrivez par WhatsApp ou Instagram, les politiques de ces entreprises s’appliquent également.</li><li>Le site est hébergé sur GitHub Pages (GitHub, Inc., États-Unis), qui peut enregistrer des données techniques telles que l’adresse IP pour des raisons de sécurité.</li></ul>`,
      },
      {
        id: 'escnna',
        title: 'Prévention de l’exploitation sexuelle des enfants et des adolescents',
        html: `<p><strong>Avertissement :</strong> en application de l’article 17 de la Ley 679 de 2001, Habitaciones Fundadores avertit le voyageur que l’exploitation et les abus sexuels envers des mineurs sont sanctionnés pénalement et administrativement dans le pays, conformément aux lois en vigueur.</p>
<p>Nous respectons la Ley 1336 de 2009 et le code de conduite contre l’ESCNNA (exploitation sexuelle commerciale des enfants et des adolescents). L’accès des mineurs n’est pas autorisé sans leurs parents ou un adulte autorisé. Signalez tout soupçon : ligne 141 de l’ICBF, ligne 123 de la Policía Nacional ou sur <a href="https://www.teprotejo.org" rel="noopener" target="_blank">teprotejo.org</a>.</p>`,
      },
      {
        id: 'accesibilidad',
        title: 'Accessibilité',
        html: `<p>Ce site vise à respecter les règles WCAG 2.2 de niveau AA : contraste suffisant, navigation au clavier, textes alternatifs et respect de la préférence de réduction des animations.</p><p>Si vous avez des besoins liés à la mobilité ou autres, faites-le-nous savoir avant de réserver : nous vous informerons précisément sur les accès et les escaliers, et vous recommanderons la chambre la plus adaptée.</p>`,
      },
      {
        id: 'creditos',
        title: 'Crédits photo',
        html: `<p>Les photographies des chambres appartiennent à Habitaciones Fundadores. Les photographies des lieux du Quindío proviennent de Wikimedia Commons et sont utilisées conformément à leurs licences libres ; elles ont été recadrées et redimensionnées.</p>{credits}`,
      },
    ],
  },

  assistant: {
    name: 'Assistant Fundadores',
    role: 'Des réponses immédiates, 24 h/24',
    open: 'Ouvrir l’assistant',
    close: 'Fermer l’assistant',
    greeting: 'Bonjour ! Je suis l’assistant d’Habitaciones Fundadores. Posez-moi vos questions sur votre séjour ou choisissez un thème.',
    placeholder: 'Écrivez votre question…',
    send: 'Envoyer',
    fallback: 'Une personne répondra mieux à cette question. Je vous mets en contact par WhatsApp ?',
    toHost: 'Écrire par WhatsApp',
    more: 'Autres thèmes',
    topics: [
      { id: 'rates', label: 'Prix', kw: ['prix', 'tarif', 'tarifs', 'cout', 'combien', 'nuit', 'nuitee', 'cher', 'economique', 'budget', 'wifi'], a: 'Les chambres coûtent entre {minPrice} et {maxPrice} la nuit, Wi-Fi, TV, cuisine commune, linge de lit et ménage inclus. Utilisez le calculateur pour voir le total de votre séjour.', action: 'calc' },
      { id: 'clinics', label: 'Cliniques à proximité', kw: ['clinique', 'cliniques', 'hopital', 'medecin', 'medical', 'rendez', 'traitement', 'patient', 'accompagnant', 'chirurgie', 'operation', 'san', 'rafael'], a: 'Nous sommes à environ 100 m de la Clínica San Rafael et à 300 m du pôle de cliniques (Clínica Central et Clínica del Café). Vous pouvez y aller à pied.', action: 'health' },
      { id: 'checkin', label: 'Arrivée et départ', kw: ['arrivee', 'arriver', 'checkin', 'check-in', 'depart', 'checkout', 'heure', 'horaire', 'tot', 'tard', 'nuit', 'soir'], a: 'L’arrivée se fait à partir de {checkin} et le départ jusqu’à {checkout}. L’accès est possible 24 h/24, 7 j/7 grâce à une serrure connectée : vous pouvez donc arriver à toute heure en nous prévenant à l’avance.' },
      { id: 'bath', label: 'Salle de bain privée', kw: ['salle', 'bain', 'prive', 'privee', 'partage', 'partagee', 'douche', 'toilettes', 'balcon'], a: 'Les chambres 4 et 5 ont une salle de bain privée (la 4 a aussi un balcon). La 1 a une salle de bain privée hors de la chambre, et la 2 et la 3 partagent une salle de bain.', action: 'rooms' },
      { id: 'where', label: 'Situation', kw: ['adresse', 'situe', 'situation', 'emplacement', 'localisation', 'quartier', 'zone', 'nord', 'parc', 'carte', 'plan', 'securite'], a: 'Nous sommes à l’adresse {street}, dans le quartier Fundadores, au nord d’Armenia : à 100 m du Parque Fundadores et à 300 m du Parque de la Vida.', action: 'map' },
      { id: 'kitchen', label: 'Cuisine', kw: ['cuisine', 'cuisiner', 'repas', 'manger', 'nourriture', 'frigo', 'refrigerateur', 'dejeuner', 'diner', 'regime'], a: 'Oui, une cuisine commune équipée est à votre disposition pour préparer vos repas. À proximité, vous trouverez une supérette Oxxo (70 m) et un supermarché D1 (200 m).' },
      { id: 'pay', label: 'Paiements', kw: ['paiement', 'payer', 'bancaire', 'virement', 'especes', 'liquide', 'nequi', 'daviplata', 'dollars', 'euros', 'acompte'], a: 'Nous acceptons les espèces, le virement bancaire, Nequi et Daviplata. Le paiement s’effectue à l’arrivée.' },
      { id: 'cancel', label: 'Annulation', kw: ['annuler', 'annulation', 'remboursement', 'rembourser', 'modifier', 'modification', 'changer', 'changement'], a: 'Vous pouvez annuler sans frais jusqu’à {cancelHours} heures avant l’arrivée. Tous les détails figurent dans les politiques.', action: 'legal' },
      { id: 'parking', label: 'Parking', kw: ['parking', 'stationnement', 'stationner', 'garer', 'voiture', 'moto', 'garage'], a: 'Un parking privé payant, ouvert 24 h/24, se trouve à environ 300 mètres.' },
      { id: 'pets', label: 'Animaux', kw: ['animal', 'animaux', 'chien', 'chat', 'pet'], a: 'Pour le moment, nous n’acceptons pas les animaux.' },
      { id: 'long', label: 'Longs séjours', kw: ['semaine', 'semaines', 'mois', 'mensuel', 'mensuelle', 'long', 'longue', 'duree', 'saison'], a: 'Dès une semaine, nous vous proposons un tarif préférentiel. Écrivez-nous par WhatsApp en indiquant vos dates.' },
      { id: 'todo', label: 'Que faire', kw: ['faire', 'visiter', 'visite', 'tourisme', 'cocora', 'salento', 'filandia', 'excursion', 'tour', 'cafe', 'musee', 'balade', 'promenade'], a: 'Le Parque de la Vida est à 300 m et le Museo del Oro Quimbaya à quelques minutes. La vallée de Cocora, Filandia et le Parque del Café sont à moins d’une heure.', action: 'guide' },
    ],
    actions: { calc: 'Ouvrir le calculateur', health: 'Voir le logement près des cliniques', rooms: 'Voir les chambres', map: 'Voir la situation', legal: 'Voir les politiques', guide: 'Ouvrir le guide' },
  },

  toasts: {
    langSuggest: 'Cette page est aussi disponible en français.',
    switchLang: 'Changer',
    dismiss: 'Fermer',
    privacy: 'Ce site n’utilise aucun cookie de suivi. Nous enregistrons seulement vos préférences dans votre navigateur.',
    privacyOk: 'Compris',
    privacyMore: 'En savoir plus',
  },

  notFound: {
    title: 'Cette page n’existe pas',
    text: 'Le lien a peut-être changé. Revenez à l’accueil ou découvrez nos chambres.',
    cta: 'Retour à l’accueil',
  },
};

// Texte auf DEUTSCH. Gleiche Struktur wie es.mjs (Quellsprache).
// Platzhalter in geschweiften Klammern, z. B. {checkin}, werden beim Bauen ersetzt: NICHT übersetzen.

export default {
  code: 'de',
  locale: 'de_DE',
  name: 'Deutsch',
  short: 'DE',

  slugs: { rooms: 'zimmer', health: 'unterkunft-nahe-kliniken-armenia', guide: 'reisefuehrer-armenia-quindio', legal: 'richtlinien' },

  seo: {
    siteName: 'Habitaciones Fundadores · Unterkunft in Armenia, Quindío',
    home: {
      title: 'Habitaciones Fundadores | Unterkunft in Armenia, Kolumbien',
      description: 'Gemütliche Zimmer in Armenia, 300 m vom Parque de la Vida und nahe den Kliniken. WLAN, Gemeinschaftsküche, Zugang rund um die Uhr. Ab {minPrice} pro Nacht.',
    },
    rooms: {
      title: 'Zimmer und Preise pro Nacht in Armenia | Habitaciones Fundadores',
      description: 'Fünf Zimmer in Armenia, Quindío, von {minPrice} bis {maxPrice} pro Nacht: eigenes oder geteiltes Bad, Balkon, WLAN, TV und Gemeinschaftsküche. Echte Fotos.',
    },
    health: {
      title: 'Unterkunft nahe Kliniken in Armenia | Habitaciones Fundadores',
      description: 'Unterkunft für Patienten und Begleitpersonen, 100 m von der Clínica San Rafael und 300 m vom Klinikkomplex im Norden Armenias. Zugang rund um die Uhr, Küche.',
    },
    guide: {
      title: 'Reiseführer Armenia und Quindío | Habitaciones Fundadores',
      description: 'Reiseführer für Armenia und das Kaffeedreieck ab dem Viertel Fundadores: Parque de la Vida, Museo del Oro Quimbaya, Valle de Cocora, Filandia, Parque del Café.',
    },
    legal: {
      title: 'AGB, Datenschutz und Hausordnung | Habitaciones Fundadores',
      description: 'Beherbergungsbedingungen, Datenschutz (Ley 1581 de 2012), Stornierung, Hausordnung und Prävention der ESCNNA bei Habitaciones Fundadores, Armenia.',
    },
    notFound: { title: 'Seite nicht gefunden | Habitaciones Fundadores', description: 'Diese Seite existiert nicht. Zurück zur Startseite von Habitaciones Fundadores, Unterkunft in Armenia, Quindío.' },
    keywords: 'Unterkunft Armenia Kolumbien, Unterkunft Armenia Quindío, Zimmer Armenia, Hotel Norden Armenia, Unterkunft Viertel Fundadores, Unterkunft nahe Parque de la Vida, Unterkunft nahe Clínica San Rafael, Unterkunft nahe Kliniken Armenia, Zimmer pro Nacht Armenia, günstige Unterkunft Armenia, Übernachtung Armenia Kolumbien, Kaffeedreieck Unterkunft, Eje Cafetero Unterkunft',
  },

  nav: {
    home: 'Start',
    rooms: 'Zimmer',
    health: 'Nahe Kliniken',
    location: 'Lage',
    guide: 'Quindío-Reiseführer',
    faq: 'Fragen',
    contact: 'Kontakt',
    calc: 'Preise',
    book: 'Buchen',
    menu: 'Menü',
    close: 'Schließen',
    skip: 'Zum Inhalt springen',
    langLabel: 'Sprache',
    themeLabel: 'Zwischen hellem und dunklem Modus wechseln',
    backTop: 'Nach oben',
    breadcrumbHome: 'Start',
    policies: 'Richtlinien',
    gallery: 'Fotogalerie',
  },

  hero: {
    eyebrow: 'Viertel Fundadores · Armenia, Quindío',
    title: 'Ihr Zuhause im <em>Norden von Armenia</em>',
    lead: 'Fünf gemütliche Zimmer, 300 m vom Parque de la Vida und nur wenige Schritte von den wichtigsten Kliniken der Stadt entfernt. WLAN, Gemeinschaftsküche und Zugang rund um die Uhr mit Smart Lock.',
    ctaPrimary: 'Verfügbarkeit prüfen',
    ctaSecondary: 'Zimmer ansehen',
    chips: ['Ab {minPrice} pro Nacht', 'Zugang rund um die Uhr', 'WLAN und Gemeinschaftsküche', 'Kostenlose Stornierung bis {cancelHours} h vorher'],
    slides: [
      'See und Wege im Parque de la Vida, 300 Meter von Habitaciones Fundadores entfernt',
      'Wachspalmen im Valle de Cocora, Salento, Quindío',
      'Straße mit bunten Häusern in Filandia, Quindío',
    ],
  },

  why: {
    eyebrow: 'Warum Fundadores',
    title: 'Die Ruhe eines grünen Viertels, <em>nah an allem</em>',
    lead: 'Wir liegen im Norden von Armenia, einer der ruhigsten und bestgelegenen Gegenden der Stadt: Parks zum Spazierengehen, Kliniken, Supermärkte und Verbindungen in die ganze Stadt.',
    items: [
      { key: 'tree', title: 'Zwischen zwei Parks', desc: '100 m vom Parque Fundadores und 300 m vom Parque de la Vida, der grünen Lunge Armenias, mit Seen, Wegen und Bambuswäldchen.' },
      { key: 'health', title: 'Nahe den Kliniken', desc: 'Die Clínica San Rafael liegt 100 m entfernt, der Klinikkomplex im Norden (Clínica Central und Clínica del Café) rund 300 m.' },
      { key: 'smartlock', title: 'Ankunft zu jeder Zeit', desc: 'Zugang rund um die Uhr mit Smart Lock: Ihr Code ist persönlich, und Sie kommen ohne Wartezeit hinein, auch mitten in der Nacht.' },
      { key: 'kitchen', title: 'Wie zu Hause', desc: 'Ausgestattete Gemeinschaftsküche, WLAN, TV, Bettwäsche, Handtücher, Pflegeartikel und Reinigung inklusive.' },
    ],
  },

  rooms: {
    eyebrow: 'Die Zimmer',
    title: 'Fünf Zimmer, <em>die gleiche Sorgfalt</em>',
    lead: 'Echte Fotos jedes Zimmers. Alle verfügen über TV, Schreibtisch, Stuhl, Kleiderschrank, Nachttisch, WLAN und Zugang zur Gemeinschaftsküche.',
    from: 'Pro Nacht',
    perNight: 'Nacht',
    guests: 'Bis zu {n} Gäste',
    bath: { private: 'Eigenes Bad', 'private-ext': 'Eigenes Bad außerhalb', shared: 'Gemeinschaftsbad' },
    balcony: 'Balkon',
    photos: '{n} Fotos',
    viewPhotos: 'Fotos ansehen',
    book: 'Dieses Zimmer buchen',
    details: 'Details ansehen',
    all: 'Alle Zimmer ansehen',
    items: {
      r1: { name: 'Zimmer 1', type: 'Eigenes Bad außerhalb', desc: 'Geräumig und hell, mit Schreibtisch, Stuhl und offenen Regalen. Das Bad liegt außerhalb des Zimmers, ist aber ausschließlich für seine Gäste bestimmt.', alt: 'Zimmer 1 mit Doppelbett, Schreibtisch und Regalen' },
      r2: { name: 'Zimmer 2', type: 'Gemeinschaftsbad', desc: 'Gemütlich und gut ausgestattet, mit einem großen Holzkleiderschrank. Ein hervorragendes Verhältnis von Preis und Platz.', alt: 'Zimmer 2 mit Doppelbett und Holzkleiderschrank' },
      r3: { name: 'Zimmer 3', type: 'Günstig · Gemeinschaftsbad', desc: 'Unsere günstigste Option, mit großem Fenster und allem Wesentlichen, um sich nach einem langen Tag gut zu erholen.', alt: 'Zimmer 3 mit Doppelbett und Fenster mit Vorhängen' },
      r4: { name: 'Zimmer 4', type: 'Premium · eigenes Bad und Balkon', desc: 'Das am besten ausgestattete Zimmer: eigenes Bad, Balkon und große Fenster mit viel Tageslicht. Beliebt für längere Aufenthalte und bei allen, die mehr Privatsphäre wünschen.', alt: 'Zimmer 4 mit Doppelbett, großen Fenstern und Balkon' },
      r5: { name: 'Zimmer 5', type: 'Superior · eigenes Bad', desc: 'Eigenes Bad im Zimmer und großer Kleiderschrank: Privatsphäre, um in Ruhe zu entspannen, zu arbeiten oder sich zu erholen.', alt: 'Zimmer 5 mit Doppelbett und eigenem Bad' },
    },
    compare: {
      title: 'Zimmer im Vergleich',
      lead: 'Alle für bis zu zwei Gäste. Der Preis gilt pro Zimmer und Nacht.',
      room: 'Zimmer',
      price: 'Preis pro Nacht',
      bath: 'Bad',
      balcony: 'Balkon',
      yes: 'Mit Balkon',
      no: 'Ohne Balkon',
    },
  },

  amenities: {
    eyebrow: 'In Ihrem Preis enthalten',
    title: 'Alles Nötige, <em>ohne Zusatzkosten</em>',
    items: {
      wifi: 'Kostenloses, unbegrenztes WLAN',
      tv: 'TV mit nationalen und internationalen Sendern',
      linen: 'Bettwäsche und Handtücher',
      toiletries: 'Pflegeartikel',
      cleaning: 'Reinigungsservice',
      kitchen: 'Ausgestattete Gemeinschaftsküche',
      closet: 'Kleiderschrank',
      desk: 'Schreibtisch und Stuhl',
      nightstand: 'Nachttisch',
      smartlock: 'Zugang rund um die Uhr mit Smart Lock',
    },
  },

  nearby: {
    eyebrow: 'Lage',
    title: 'Im Norden von Armenia, <em>alles in Reichweite</em>',
    lead: 'Das Viertel Fundadores ist eine grüne, sichere Wohngegend mit öffentlichen Verkehrsmitteln in die ganze Stadt.',
    items: {
      oxxo: 'Oxxo-Laden',
      parqueFundadores: 'Parque Fundadores',
      sanRafael: 'Clínica San Rafael',
      d1: 'Supermarkt D1',
      parqueVida: 'Parque de la Vida',
      clinicas: 'Klinikkomplex (Clínica Central und Clínica del Café)',
      parking: 'Privater Parkplatz, 24 h (kostenpflichtig)',
      unicentro: 'Einkaufszentrum Unicentro',
      centro: 'Zentrum von Armenia',
      uniquindio: 'Universidad del Quindío',
      terminal: 'Busbahnhof (Terminal de Transportes)',
      airport: 'Internationaler Flughafen El Edén (AXM)',
    },
    walk: 'zu Fuß',
    car: 'mit dem Auto',
    address: 'Adresse',
    mapCta: 'Karte laden',
    mapNote: 'Die Karte stammt von OpenStreetMap und wird zum Schutz Ihrer Privatsphäre nur auf Ihren Wunsch geladen.',
    mapTitle: 'Karte von Habitaciones Fundadores in Armenia, Quindío',
    google: 'In Google Maps öffnen',
    waze: 'Mit Waze hinfahren',
  },

  healthBand: {
    eyebrow: 'Patienten und Begleitpersonen',
    title: 'Kommen Sie <em>für eine Behandlung</em> nach Armenia?',
    lead: 'Wir liegen 100 m von der Clínica San Rafael und 300 m vom Klinikkomplex im Norden entfernt. Erholen Sie sich in der Nähe, kochen Sie, was Sie brauchen, und kommen Sie zu jeder Zeit herein, auch nach einem Termin oder einer langen Schicht.',
    points: ['In wenigen Minuten zu Fuß zur Klinik', 'Zugang rund um die Uhr mit Smart Lock', 'Gemeinschaftsküche für Spezialdiäten'],
    cta: 'Unterkunft nahe den Kliniken',
  },

  calc: {
    eyebrow: 'Verfügbarkeit und Preise',
    title: 'Berechnen Sie Ihren Aufenthalt <em>in Sekunden</em>',
    lead: 'Wählen Sie Daten und Zimmer: Sie sehen sofort den Gesamtpreis und senden ihn uns per WhatsApp, damit wir die Verfügbarkeit bestätigen.',
    checkin: 'Anreise',
    checkout: 'Abreise',
    guests: 'Gäste',
    room: 'Zimmer',
    currency: 'Währung',
    nights: '{n} Nächte',
    night: '1 Nacht',
    subtotal: 'Preis',
    total: 'Geschätzter Gesamtpreis',
    approx: 'Beträge in {cur} sind Näherungswerte; bezahlt wird in kolumbianischen Pesos.',
    payNote: 'Sie zahlen bei Ankunft: bar, per Überweisung, Nequi oder Daviplata.',
    longNote: 'Für Aufenthalte ab 7 Nächten fragen Sie uns nach einem Sonderpreis.',
    send: 'Per WhatsApp anfragen',
    invalid: 'Bitte wählen Sie ein Abreisedatum nach dem Anreisedatum.',
    capacity: 'Jedes Zimmer ist für höchstens {n} Gäste. Für größere Gruppen können wir zwei Zimmer für Sie reservieren.',
    pickDates: 'Wählen Sie Ihre Daten, um den Gesamtpreis zu sehen.',
    waIntro: 'Hallo Habitaciones Fundadores, ich möchte die Verfügbarkeit anfragen:',
    waLines: ['Anreise: {in}', 'Abreise: {out} ({nights})', 'Gäste: {guests}', 'Zimmer: {room}', 'Geschätzter Gesamtpreis laut Website: {total}'],
  },

  guideTeaser: {
    eyebrow: 'Quindío entdecken',
    title: 'Die Kaffeekulturlandschaft <em>direkt vor der Tür</em>',
    lead: 'Parks, Museen, bunte Dörfer und das Tal der Wachspalmen, weniger als eine Stunde von Ihrem Zimmer entfernt.',
    cta: 'Den ganzen Reiseführer öffnen',
  },

  rules: {
    eyebrow: 'Hausordnung',
    title: 'Wenige Regeln, <em>erholsam für alle</em>',
    lead: 'Hier wohnen mehrere Gäste zusammen: Diese Regeln sorgen für einen ruhigen Aufenthalt für alle.',
    items: [
      'Check-in ab {checkin} Uhr, Check-out bis {checkout} Uhr. Flexible Zeiten je nach Verfügbarkeit nach Absprache per WhatsApp.',
      'Nachtruhe von {quietFrom} bis {quietTo} Uhr.',
      'Rauchen und Dampfen in den Zimmern ist nicht gestattet.',
      'Haustiere sind nicht erlaubt.',
      'Partys, laute Veranstaltungen und illegale Aktivitäten sind nicht gestattet.',
      'Registrierung jedes Gastes mit Ausweisdokument, wie es das kolumbianische Gesetz vorschreibt.',
    ],
    cta: 'Vollständige Bedingungen und Hausordnung lesen',
  },

  faq: {
    eyebrow: 'Häufige Fragen',
    title: 'Was wir <em>am häufigsten gefragt werden</em>',
    items: [
      { q: 'Was kostet eine Nacht?', a: 'Je nach Zimmer zwischen {minPrice} und {maxPrice} pro Nacht. Alle Zimmer beinhalten WLAN, TV, Gemeinschaftsküche, Bettwäsche, Handtücher, Pflegeartikel und Reinigungsservice.' },
      { q: 'Wo liegt die Unterkunft?', a: 'In der {street}, Viertel Fundadores, im Norden von Armenia, Quindío: 100 m vom Parque Fundadores, 300 m vom Parque de la Vida und ganz nah an der Clínica San Rafael und dem Klinikkomplex.' },
      { q: 'Wann sind Check-in und Check-out?', a: 'Check-in ist ab {checkin} Uhr, Check-out bis {checkout} Uhr. Wenn Sie andere Zeiten benötigen, schreiben Sie uns rechtzeitig per WhatsApp, und wir richten es je nach Verfügbarkeit ein.' },
      { q: 'Kann ich abends oder mitten in der Nacht ankommen?', a: 'Ja. Der Zugang ist rund um die Uhr über ein Smart Lock möglich: Ihren Code und die Anreisehinweise senden wir Ihnen vor der Ankunft per WhatsApp.' },
      { q: 'Welche Zimmer haben ein eigenes Bad?', a: 'Die Zimmer 4 und 5 haben ein eigenes Bad (Zimmer 4 zusätzlich einen Balkon). Zimmer 1 hat ein eigenes Bad außerhalb des Zimmers. Die Zimmer 2 und 3 teilen sich ein Bad.' },
      { q: 'Kann ich kochen?', a: 'Ja. Es gibt eine ausgestattete Gemeinschaftsküche, in der Sie Ihre Mahlzeiten zubereiten können, ideal für längere Aufenthalte oder Spezialdiäten.' },
      { q: 'Welche Zahlungsmittel werden akzeptiert?', a: 'Bargeld, Banküberweisung, Nequi und Daviplata. Die Zahlung erfolgt beim Check-in.' },
      { q: 'Wie lauten die Stornobedingungen?', a: 'Sie können bis {cancelHours} Stunden vor der Anreise kostenlos stornieren. Die Einzelheiten finden Sie in unseren Richtlinien.' },
      { q: 'Sind Haustiere erlaubt?', a: 'Nein, Haustiere können wir derzeit leider nicht aufnehmen.' },
      { q: 'Gibt es einen Parkplatz?', a: 'Rund 300 Meter entfernt gibt es einen privaten, kostenpflichtigen Parkplatz, der rund um die Uhr geöffnet ist.' },
      { q: 'Gibt es Preise für längere Aufenthalte?', a: 'Ja. Wenn Sie eine Woche oder länger bleiben – für Arbeit, Studium oder eine medizinische Behandlung –, schreiben Sie uns, und wir machen Ihnen ein Sonderangebot.' },
      { q: 'Wie komme ich vom Flughafen oder vom Busbahnhof hin?', a: 'Vom Internationalen Flughafen El Edén (AXM) sind es etwa 20 Minuten mit dem Taxi, vom Busbahnhof (Terminal de Transportes) etwa 15 Minuten. Den genauen Standort senden wir Ihnen bei der Buchung.' },
      { q: 'In welchen Sprachen werde ich betreut?', a: 'Auf Spanisch, Englisch und Französisch.' },
    ],
  },

  contact: {
    eyebrow: 'Kontakt und Buchung',
    title: 'Direkt buchen, <em>ohne Vermittler</em>',
    lead: 'Schreiben Sie uns per WhatsApp oder hinterlassen Sie Ihre Daten: Wir bestätigen die Verfügbarkeit und senden Ihnen die Anreisehinweise.',
    lines: {
      main: { label: 'Hauptnummer', hours: 'Sonntag bis Freitag, bis 17:30 Uhr' },
      weekend: { label: 'Wochenendnummer', hours: 'Freitag 17:30 Uhr bis Samstag 18:30 Uhr' },
    },
    mail: 'E-Mail',
    instagram: 'Instagram',
    name: 'Vollständiger Name',
    phone: 'WhatsApp oder Telefon',
    email: 'E-Mail-Adresse',
    checkin: 'Anreise',
    checkout: 'Abreise',
    room: 'Zimmer',
    anyRoom: 'Egal, welches frei ist',
    guests: 'Gäste',
    message: 'Nachricht',
    messagePh: 'Reisegrund, ungefähre Ankunftszeit, besondere Bedürfnisse …',
    consent: 'Ich willige in die Verarbeitung meiner Daten zur Beantwortung meiner Anfrage gemäß der <a href="{legalUrl}#privacidad">Datenschutzerklärung</a> ein.',
    submit: 'Per WhatsApp senden',
    success: 'Wir haben WhatsApp mit Ihrer vorbereiteten Anfrage geöffnet. Tippen Sie nur noch auf „Senden“, und wir antworten Ihnen bald.',
    required: 'Bitte geben Sie Ihren Namen und Ihre Telefonnummer an und akzeptieren Sie die Datenschutzerklärung.',
    response: 'Wir antworten per WhatsApp zu den Zeiten der jeweiligen Nummer. Der Zugang zu den Zimmern ist rund um die Uhr möglich.',
    waMsg: 'Hallo Habitaciones Fundadores, ich komme von Ihrer Website und möchte eine Buchung vornehmen:',
  },

  footer: {
    tagline: 'Unterkunft im Viertel Fundadores, im Norden von Armenia, Quindío. Nahe Parks, Kliniken und allem, was Sie brauchen.',
    explore: 'Entdecken',
    legalTitle: 'Richtlinien',
    contactTitle: 'Kontakt',
    rnt: 'RNT',
    escnna: 'Habitaciones Fundadores lehnt die sexuelle Ausbeutung und den sexuellen Missbrauch von Kindern und Jugendlichen ab. Ley 679 de 2001 und Ley 1336 de 2009.',
    rights: 'Alle Rechte vorbehalten.',
    madeBy: 'Gestaltet und entwickelt von Dr. Mauricio Rodríguez Herrera.',
    links: { terms: 'Allgemeine Geschäftsbedingungen', privacy: 'Datenschutz', cancel: 'Stornierung', rules: 'Hausordnung', escnna: 'Prävention ESCNNA', a11y: 'Barrierefreiheit', credits: 'Bildnachweise' },
  },

  places: {
    parquevida: { name: 'Parque de la Vida', desc: 'Die grüne Lunge Armenias: Seen, Wasserfälle, Brücken aus Guadua-Bambus und Wege durch die heimische Vegetation. Nur einen kurzen Spaziergang von Ihrem Zimmer entfernt.', tip: 'Gehen Sie früh am Morgen hin, um bei frischer Luft zu spazieren oder zu joggen.' },
    museo: { name: 'Museo del Oro Quimbaya', desc: 'Goldschmiedekunst und Keramik des Quimbaya-Volkes in einem Backsteingebäude des Architekten Rogelio Salmona, im Norden der Stadt.', tip: 'Prüfen Sie vor dem Besuch die offiziellen Öffnungszeiten; der Eintritt ist meist frei.' },
    catedral: { name: 'Zentrum und Kathedrale von Armenia', desc: 'Die dreieckige Kathedrale, die Plaza de Bolívar mit dem Monumento al Esfuerzo und die Fußgängerzone Calle Real, wenige Minuten mit Auto oder Bus entfernt.', tip: 'Schlendern Sie die Calle Real (Carrera 14) entlang und beenden Sie den Rundgang mit einem Kaffee im Parque Sucre.' },
    botanico: { name: 'Botanischer Garten und Schmetterlingshaus', desc: 'In Calarcá: Andenwald, Hängebrücken und ein Schmetterlingshaus in Form eines Schmetterlings.', tip: 'Kommen Sie früh: Bei Morgensonne sind die Schmetterlinge am aktivsten.' },
    parquecafe: { name: 'Parque del Café', desc: 'Themenpark in Montenegro mit Fahrgeschäften, Kaffeekultur, Seilbahn und Shows.', tip: 'Geöffnet saisonal und an Wochenenden; sehen Sie im offiziellen Kalender nach.' },
    panaca: { name: 'PANACA', desc: 'Landwirtschaftlicher Themenpark in Quimbaya, um das ländliche Kolumbien, seine Tiere und Traditionen kennenzulernen.', tip: 'Ideal mit Kindern; planen Sie einen ganzen Tag ein.' },
    filandia: { name: 'Filandia', desc: 'Straßen mit Bahareque-Häusern, Kunsthandwerk aus Lianen und ein Aussichtsturm mit Blick über mehrere Departements der Kaffeeregion.', tip: 'Bleiben Sie bis zum Sonnenuntergang und probieren Sie einen Kaffee rund um die Plaza.' },
    cocora: { name: 'Salento und Valle de Cocora', desc: 'Das farbenfrohste Dorf Quindíos und das Tal der Wachspalme, des Nationalbaums Kolumbiens.', tip: 'Von der Plaza in Salento fahren Willys-Jeeps ins Valle de Cocora. Nehmen Sie Jacke und feste Schuhe mit.' },
  },

  guide: {
    h1: 'Reiseführer für Armenia und Quindío',
    lead: 'Alles, was Sie ab Habitaciones Fundadores unternehmen können: vom Parque de la Vida, wenige Schritte von Ihrem Zimmer, bis zu den Dörfern und Tälern der Kaffeekulturlandschaft.',
    introTitle: 'Armenia, die Wunderstadt',
    intro: [
      'Armenia ist die Hauptstadt des Departements Quindío und eines der Tore zur Kaffeekulturlandschaft Kolumbiens, die 2011 von der UNESCO zum Weltkulturerbe erklärt wurde. Die Stadt liegt auf rund 1.480 Metern über dem Meer und hat das ganze Jahr über ein mildes Klima.',
      'Man nennt sie die Ciudad Milagro, die Wunderstadt, wegen ihres Wiederaufbaus nach dem Erdbeben von 1999. Der Norden, wo wir uns befinden, ist ihr grünster und ruhigster Teil: Parks, Kliniken, Einkaufszentren und schnelle Verbindungen nach Salento, Filandia und in den Rest des Departements.',
    ],
    gettingTitle: 'Anreise',
    getting: [
      { title: 'Mit dem Flugzeug', text: 'Der Internationale Flughafen El Edén (AXM) liegt etwa 20 Taximinuten entfernt und wird täglich von Bogotá und anderen Städten angeflogen. Der Flughafen von Pereira (PEI) ist etwa eine Stunde entfernt.' },
      { title: 'Mit dem Bus', text: 'Am Busbahnhof (Terminal de Transportes) von Armenia kommen Busse aus Bogotá, Medellín, Cali und Pereira an; er liegt etwa 15 Taximinuten entfernt. Von dort fahren regelmäßig Busse nach Salento, Filandia, Montenegro und Calarcá.' },
      { title: 'Mit dem Auto', text: 'Armenia liegt je nach Verkehr und Wetter etwa dreieinhalb Stunden von Cali, rund 6 Stunden von Medellín und 6 bis 8 Stunden von Bogotá entfernt. Nach Pereira ist es etwa eine Stunde.' },
    ],
    placesTitle: 'Ausflugsziele nahe Fundadores',
    placesLead: 'Ungefähre Zeiten ab dem Viertel Fundadores. Prüfen Sie Öffnungszeiten und Preise vor dem Besuch bei den offiziellen Quellen.',
    walk: 'zu Fuß',
    car: 'mit dem Auto',
    foodTitle: 'Was Sie probieren sollten',
    food: [
      { name: 'Spezialitätenkaffee', desc: 'Sie sind im Kaffeeland: Bestellen Sie einen Filterkaffee und fragen Sie nach der Herkunft der Bohnen.' },
      { name: 'Forelle', desc: 'Typisch für Salento, mit Knoblauch oder gegrillt, dazu knuspriger Patacón (frittierte Kochbanane).' },
      { name: 'Bandeja paisa und Bohnen', desc: 'Für Wandertage: Bohnen, Reis, Chicharrón, Arepa und Avocado.' },
      { name: 'Tropische Früchte', desc: 'Lulo, Maracuja, Granadilla, Guanábana: als Saft oder direkt vom Markt.' },
    ],
    weekTitle: 'Eine Woche im Quindío',
    weekLead: 'Ein Reisevorschlag, wenn Sie sieben Nächte oder länger bleiben.',
    week: [
      { day: 'Tag 1', title: 'Der Norden Armenias', text: 'Vormittags Parque de la Vida, nachmittags Museo del Oro Quimbaya.' },
      { day: 'Tag 2', title: 'Parque del Café', text: 'Ein ganzer Tag Kaffeekultur und Fahrgeschäfte in Montenegro.' },
      { day: 'Tag 3', title: 'Salento und Cocora', text: 'Mit dem Willys-Jeep ins Tal, Wanderung zwischen Wachspalmen und Forelle in Salento.' },
      { day: 'Tag 4', title: 'Filandia', text: 'Kunsthandwerk, Aussichtsturm und Sonnenuntergang in einem der schönsten Dörfer des Landes.' },
      { day: 'Tag 5', title: 'Botanischer Garten und Kaffeefarm', text: 'Schmetterlingshaus in Calarcá und Besuch einer Finca, um den Weg des Kaffees von der Bohne bis zur Tasse zu erleben.' },
      { day: 'Tag 6', title: 'PANACA', text: 'Das ländliche Kolumbien hautnah, ideal, wenn Sie mit Kindern reisen.' },
      { day: 'Tag 7', title: 'Das Zentrum', text: 'Kathedrale, Plaza de Bolívar, Calle Real und ein guter Kaffee zum Abschluss der Woche.' },
    ],
    tipsTitle: 'Praktische Tipps',
    tips: [
      { title: 'Klima', text: 'Mild, mit sonnigen Vormittagen und Regen am Nachmittag. Die regenreichsten Monate sind meist April–Mai und Oktober–November: Bringen Sie eine leichte Jacke und einen Regenschirm mit.' },
      { title: 'Geld', text: 'In der Nähe gibt es Läden, Supermärkte und Geldautomaten. Nehmen Sie Bargeld für die Dörfer, die Willys-Jeeps und kleine Geschäfte mit.' },
      { title: 'Verkehr', text: 'Taxis sind günstig, und Stadtbusse fahren in der Nähe. In die Dörfer fahren die Busse vom Busbahnhof häufig und sicher.' },
      { title: 'Notfälle', text: 'Einheitliche Notrufnummer in Kolumbien: 123. Die Clínica San Rafael liegt 100 m entfernt.' },
    ],
    cta: 'Buchen Sie Ihre Basis im Norden von Armenia',
  },

  roomsPage: {
    h1: 'Zimmer in Armenia, Quindío',
    lead: 'Fünf Zimmer mit echten Fotos, klaren Preisen pro Nacht und allem inklusive: WLAN, TV, Bettwäsche, Reinigung und Gemeinschaftsküche.',
    includedTitle: 'In allen Zimmern inklusive',
    goodTitle: 'Gut zu wissen',
    good: [
      'Check-in ab {checkin} Uhr · Check-out bis {checkout} Uhr.',
      'Sie zahlen bei Ankunft: bar, per Überweisung, Nequi oder Daviplata.',
      'Kostenlose Stornierung bis {cancelHours} Stunden vor der Anreise.',
      'Zugang rund um die Uhr mit Smart Lock.',
      'Privater, kostenpflichtiger 24-h-Parkplatz in rund 300 m Entfernung.',
      'Haustiere sind nicht erlaubt, und in den Zimmern darf nicht geraucht werden.',
    ],
    cta: 'Verfügbarkeit anfragen',
  },

  health: {
    h1: 'Unterkunft nahe den Kliniken in Armenia',
    lead: 'Wenn Sie für einen Termin, eine Behandlung oder zur Begleitung eines Angehörigen nach Armenia reisen, wohnen Sie nur wenige Schritte von der Klinik entfernt: ruhig, mit Küche und mit Zugang zu jeder Zeit.',
    clinicsTitle: 'Die Kliniken, nur einen kurzen Spaziergang entfernt',
    clinicsLead: 'Ungefähre Entfernungen zu Fuß ab Habitaciones Fundadores.',
    clinics: [
      { name: 'Clínica San Rafael', dist: '≈ 100 m' },
      { name: 'Klinikkomplex: Clínica Central und Clínica del Café', dist: '≈ 300 m' },
      { name: 'Parque de la Vida, zum Spazieren und Durchatmen', dist: '≈ 300 m' },
      { name: 'Oxxo-Laden und Supermarkt D1', dist: '70–200 m' },
    ],
    benefitsTitle: 'Für Patienten und Begleitpersonen gemacht',
    benefits: [
      { icon: 'walk', title: 'Unabhängig vom Verkehr', text: 'Sie gehen zu Fuß zur Klinik und zurück, ohne Taxi und ohne Stau, auch mehrmals am Tag.' },
      { icon: 'smartlock', title: 'Zugang zu jeder Zeit', text: 'Dank Smart Lock kommen Sie nach einer Schicht, einem Notfall oder einer Operation herein, ohne auf jemanden warten zu müssen.' },
      { icon: 'kitchen', title: 'Küche für Spezialdiäten', text: 'Bereiten Sie die vom Arzt empfohlenen Mahlzeiten in der ausgestatteten Gemeinschaftsküche zu.' },
      { icon: 'bath', title: 'Eigenes Bad, wenn nötig', text: 'Die Zimmer 4 und 5 haben ein eigenes Bad: mehr Komfort für die Genesung.' },
      { icon: 'moon', title: 'Erholsame Ruhe', text: 'Ein Wohnviertel und Nachtruhe-Regeln, damit Sie sich wirklich erholen können.' },
      { icon: 'calendar', title: 'Flexible Aufenthalte', text: 'Von einer Nacht bis zu mehreren Wochen. Dauert die Behandlung länger, verlängern wir Ihre Buchung je nach Verfügbarkeit.' },
    ],
    stepsTitle: 'So buchen Sie',
    steps: [
      { title: 'Schreiben Sie uns', text: 'Nennen Sie uns die Daten, die Anzahl der Personen und ob Sie ein eigenes Bad benötigen.' },
      { title: 'Wir bestätigen', text: 'Wir senden Ihnen Verfügbarkeit und Preis und bei längeren Aufenthalten ein Sonderangebot.' },
      { title: 'Zugang erhalten', text: 'Vor Ihrer Ankunft senden wir Ihnen den Standort und Ihren Zugangscode per WhatsApp.' },
      { title: 'In der Nähe erholen', text: 'Sie kommen zu jeder Zeit an und bezahlen beim Check-in.' },
    ],
    faqTitle: 'Fragen von Patienten und Begleitpersonen',
    faq: [
      { q: 'Wie nah ist die Clínica San Rafael?', a: 'Rund 100 Meter: ein paar Minuten zu Fuß. Der Klinikkomplex im Norden (Clínica Central und Clínica del Café) ist etwa 300 Meter entfernt.' },
      { q: 'Kann ich nachts ankommen, wenn ich die Klinik spät verlasse?', a: 'Ja. Der Zugang ist rund um die Uhr über ein Smart Lock möglich, und wir senden Ihnen Ihren Code per WhatsApp.' },
      { q: 'Kann ich mehrere Wochen bleiben?', a: 'Ja. Ab einer Woche machen wir Ihnen ein Sonderangebot, und wenn die Behandlung länger dauert, verlängern wir Ihre Buchung je nach Verfügbarkeit.' },
      { q: 'Kann ich meine eigenen Mahlzeiten kochen?', a: 'Ja, die Gemeinschaftsküche ist so ausgestattet, dass Sie zubereiten können, was Sie brauchen.' },
      { q: 'Sind die Zimmer für Menschen mit eingeschränkter Mobilität zugänglich?', a: 'Schreiben Sie uns vor der Buchung, was Sie benötigen: Wir beschreiben Ihnen genau die Zugänge und empfehlen Ihnen das passendste Zimmer.' },
    ],
    disclaimer: 'Habitaciones Fundadores ist eine Unterkunft und kein Gesundheits- oder Pflegedienst. Die Entfernungen sind Näherungswerte.',
    cta: 'Verfügbarkeit anfragen',
  },

  legal: {
    h1: 'Bedingungen, Datenschutz und Hausordnung',
    lead: 'Klare Regeln für einen ruhigen Aufenthalt. Wenn Sie Fragen haben, schreiben Sie uns.',
    updated: 'Zuletzt aktualisiert: {date}',
    toc: 'Auf dieser Seite',
    sections: [
      {
        id: 'terminos',
        title: 'Allgemeine Beherbergungsbedingungen',
        html: `<ul><li><strong>Beherbergungsvertrag.</strong> Die per WhatsApp, E-Mail oder auf anderem schriftlichem Weg bestätigte Buchung begründet einen Beherbergungsvertrag nach kolumbianischem Recht (Código de Comercio, Ley 300 de 1996, Ley 2068 de 2020 und Verbraucherschutzvorschriften).</li><li><strong>Preise.</strong> Die veröffentlichten Preise gelten pro Zimmer und Nacht in kolumbianischen Pesos. Beträge in anderen Währungen sind Näherungswerte. Maßgeblich ist der Preis, den wir Ihnen schriftlich bestätigen.</li><li><strong>Zahlung.</strong> Die Zahlung erfolgt beim Check-in in bar, per Banküberweisung, Nequi oder Daviplata. Für Termine mit hoher Nachfrage können wir eine Anzahlung verlangen, die vor der Bestätigung schriftlich vereinbart wird.</li><li><strong>Zeiten.</strong> Check-in ab {checkin} Uhr, Check-out bis {checkout} Uhr. Früher Check-in und später Check-out hängen von der Verfügbarkeit ab und werden im Voraus vereinbart.</li><li><strong>Registrierung.</strong> Jeder Gast legt ein gültiges Ausweisdokument vor (cédula, cédula de extranjería oder Reisepass). Die Daten werden in der Tarjeta de Registro Hotelero erfasst und bei ausländischen Gästen an Migración Colombia gemeldet.</li><li><strong>Belegung.</strong> Jedes Zimmer ist für höchstens zwei registrierte Gäste zugelassen. Besuche sind anzumelden und dürfen nicht übernachten, ohne als Gäste registriert zu sein.</li><li><strong>Minderjährige.</strong> Minderjährige werden nur in Begleitung ihrer Eltern oder eines schriftlich bevollmächtigten Erwachsenen beherbergt; dabei ist ein Dokument vorzulegen, das die Verwandtschaft oder die Vollmacht belegt.</li><li><strong>Zugang.</strong> Der Code des Smart Locks ist persönlich und nicht übertragbar und wird am Ende des Aufenthalts deaktiviert.</li><li><strong>Sorgfalt.</strong> Der Gast haftet für Schäden, die er im Zimmer oder in den Gemeinschaftsbereichen einschließlich der Küche verursacht. Wir empfehlen, keine Wertgegenstände sichtbar liegen zu lassen.</li><li><strong>Hausrecht.</strong> Wir können die Beherbergung aus Sicherheitsgründen oder bei schwerwiegenden Verstößen gegen diese Regeln verweigern oder beenden, niemals jedoch aus diskriminierenden Gründen.</li><li><strong>Plattformen.</strong> Wenn Sie über eine externe Plattform buchen, gelten zusätzlich deren Bedingungen und Stornierungsrichtlinien.</li><li><strong>Beschwerden und Reklamationen.</strong> Schreiben Sie uns, und wir antworten innerhalb der gesetzlichen Fristen. Sie können sich auch an die Superintendencia de Industria y Comercio wenden (Ley 1480 de 2011).</li></ul>`,
      },
      {
        id: 'cancelacion',
        title: 'Stornierungsbedingungen',
        html: `<ul><li><strong>Kostenlose Stornierung</strong> bis {cancelHours} Stunden vor dem Anreisedatum. Geben Sie uns per WhatsApp oder E-Mail Bescheid.</li><li>Da die Zahlung bei Ankunft erfolgt, gibt es bei den meisten Buchungen nichts zu erstatten. Wurde eine <strong>Anzahlung</strong> vereinbart, wird sie bei fristgerechter Stornierung vollständig zurückerstattet.</li><li>Wenn Sie weniger als {cancelHours} Stunden vorher stornieren oder <strong>ohne Absage nicht erscheinen</strong>, können wir den Preis der ersten Nacht von der Anzahlung einbehalten.</li><li><strong>Vorzeitige Abreise:</strong> Berechnet werden nur die genutzten Nächte.</li><li><strong>Höhere Gewalt</strong> (medizinischer Notfall, Straßensperrung, Naturkatastrophe): Wir buchen kostenlos um.</li><li><strong>Erstattungen</strong> erfolgen über dasselbe Zahlungsmittel innerhalb der folgenden 10 Werktage.</li></ul>`,
      },
      {
        id: 'normas',
        title: 'Hausordnung',
        html: `<ul><li>Check-in ab {checkin} Uhr, Check-out bis {checkout} Uhr.</li><li>Nachtruhe von {quietFrom} bis {quietTo} Uhr, aus Rücksicht auf die anderen Gäste und die Nachbarn.</li><li>Rauchen und Dampfen ist in den Zimmern und in geschlossenen Räumen nicht gestattet.</li><li>Haustiere sind nicht erlaubt. Für Assistenzhunde gelten gesonderte Regeln: Bitte fragen Sie uns.</li><li>Partys, laute Veranstaltungen sowie illegale Substanzen oder Aktivitäten sind nicht gestattet.</li><li>Gehen Sie mit der Gemeinschaftsküche sorgsam um und hinterlassen Sie sie sauber für den nächsten Gast.</li><li>Gehen Sie sparsam mit Wasser und Energie um: Schalten Sie beim Verlassen Licht und Geräte aus.</li><li>Besuche sind vorher anzumelden.</li></ul>`,
      },
      {
        id: 'privacidad',
        title: 'Datenschutzerklärung und Datenverarbeitung',
        html: `<p>Diese Erklärung gilt für die personenbezogenen Daten, die Habitaciones Fundadores, eine Unterkunft in Armenia, Quindío, Kolumbien, in Erfüllung der Ley 1581 de 2012, des Decreto 1074 de 2015 und der übrigen Vorschriften zum Schutz personenbezogener Daten erhebt.</p>
<h3>Verantwortlicher für die Datenverarbeitung</h3>
<p>{responsible} · {street}, Viertel Fundadores, Armenia, Quindío, Kolumbien · E-Mail: {email} · WhatsApp: {phone}.</p>
<h3>Welche Daten wir verarbeiten</h3>
<ul><li>Identifikations- und Kontaktdaten: Name, Ausweis- oder Reisepassnummer, Staatsangehörigkeit, Telefon und E-Mail.</li><li>Buchungsdaten: Daten, Anzahl der Gäste, Zimmer und Zahlungen.</li><li>Daten, die Sie uns freiwillig mitteilen, zum Beispiel gesundheitliche Bedürfnisse oder Anforderungen an die Barrierefreiheit im Zusammenhang mit Ihrem Aufenthalt. Dies sind sensible Daten: Wir verarbeiten sie nur mit Ihrer ausdrücklichen Einwilligung und ausschließlich, um Sie zu betreuen.</li><li>Daten Minderjähriger: nur die für ihre Registrierung erforderlichen, übermittelt von ihren Eltern oder gesetzlichen Vertretern.</li></ul>
<h3>Wofür wir sie verwenden</h3>
<ul><li>Verwaltung Ihrer Buchung, Ihres Aufenthalts, Ihres Zugangscodes und der Kommunikation mit Ihnen.</li><li>Erfüllung gesetzlicher Pflichten: Tarjeta de Registro Hotelero, Meldung ausländischer Gäste an Migración Colombia sowie buchhalterische und steuerliche Pflichten.</li><li>Die Sicherheit der Gäste und der Unterkunft.</li><li>Zusendung von Neuigkeiten oder Angeboten, nur wenn Sie dies erlauben; Sie können diese Einwilligung jederzeit widerrufen.</li></ul>
<h3>Ihre Rechte</h3>
<p>Sie können Ihre Daten einsehen, aktualisieren und berichtigen lassen; einen Nachweis der Einwilligung verlangen; über ihre Verwendung informiert werden; die Einwilligung widerrufen oder die Löschung verlangen, sofern keine gesetzliche Aufbewahrungspflicht besteht; kostenlos auf sie zugreifen und Beschwerden bei der Superintendencia de Industria y Comercio (SIC) einreichen.</p>
<h3>So machen Sie Ihre Rechte geltend</h3>
<p>Schreiben Sie uns an {email} oder per WhatsApp. Anfragen beantworten wir innerhalb von höchstens 10 Werktagen (um 5 weitere verlängerbar), Reklamationen innerhalb von höchstens 15 Werktagen (um 8 weitere verlängerbar), wie es die Ley 1581 de 2012 vorsieht.</p>
<h3>Aufbewahrung und Sicherheit</h3>
<p>Wir bewahren die Daten für die Dauer der Geschäftsbeziehung mit Ihnen und so lange auf, wie es die touristischen, buchhalterischen und steuerlichen Vorschriften verlangen. Wir treffen angemessene Sicherheitsmaßnahmen, und nur die Personen, die sie benötigen, haben Zugriff darauf.</p>
<h3>Besucher aus der Europäischen Union, dem Vereinigten Königreich und Brasilien</h3>
<p>Wenn Sie dort ansässig sind, verarbeiten wir Ihre Daten auf Grundlage der Erfüllung des Beherbergungsvertrags, der Erfüllung gesetzlicher Pflichten, unseres berechtigten Interesses an der Sicherheit und, sofern zutreffend, Ihrer Einwilligung. Sie haben außerdem das Recht auf Auskunft, Berichtigung, Löschung, Widerspruch, Einschränkung der Verarbeitung und Datenübertragbarkeit (DSGVO / UK GDPR / LGPD) und können sich an Ihre Datenschutzaufsichtsbehörde wenden.</p>`,
      },
      {
        id: 'cookies',
        title: 'Cookies und Datenschutz auf dieser Website',
        html: `<ul><li><strong>Keine Tracking- oder Werbe-Cookies.</strong> Diese Website verwendet keine Analysedienste von Drittanbietern und keine Pixel sozialer Netzwerke.</li><li>In Ihrem eigenen Browser (lokaler Speicher) speichern wir nur Ihre Einstellungen: Sprache, heller oder dunkler Modus, Währung und ob Sie den Datenschutzhinweis bereits gesehen haben. Sie können sie in Ihrem Browser löschen.</li><li>Die OpenStreetMap-Karte wird nur geladen, wenn Sie auf „Karte laden“ klicken.</li><li>Wenn Sie uns per WhatsApp oder Instagram schreiben, gelten zusätzlich die Richtlinien dieser Unternehmen.</li><li>Die Website wird bei GitHub Pages (GitHub, Inc., Vereinigte Staaten) gehostet, das aus Sicherheitsgründen technische Daten wie die IP-Adresse protokollieren kann.</li></ul>`,
      },
      {
        id: 'escnna',
        title: 'Prävention der sexuellen Ausbeutung von Kindern und Jugendlichen',
        html: `<p><strong>Hinweis:</strong> In Umsetzung von Artikel 17 der Ley 679 de 2001 weist Habitaciones Fundadores den Gast darauf hin, dass die sexuelle Ausbeutung und der sexuelle Missbrauch Minderjähriger im Land nach den geltenden Gesetzen straf- und verwaltungsrechtlich geahndet werden.</p>
<p>Wir halten die Ley 1336 de 2009 und den Verhaltenskodex gegen die ESCNNA ein. Minderjährige erhalten keinen Zutritt ohne ihre Eltern oder einen bevollmächtigten Erwachsenen. Melden Sie jeden Verdacht: Línea 141 des ICBF, Línea 123 der Policía Nacional oder unter <a href="https://www.teprotejo.org" rel="noopener" target="_blank">teprotejo.org</a>.</p>`,
      },
      {
        id: 'accesibilidad',
        title: 'Barrierefreiheit',
        html: `<p>Diese Website strebt die Einhaltung der WCAG 2.2 auf Stufe AA an: ausreichender Kontrast, Bedienung per Tastatur, Alternativtexte und Berücksichtigung der Einstellung für reduzierte Bewegung.</p><p>Wenn Sie Bedürfnisse in Bezug auf Mobilität oder andere Anforderungen haben, teilen Sie uns diese vor der Buchung mit: Wir informieren Sie genau über Zugänge und Treppen und empfehlen Ihnen das passendste Zimmer.</p>`,
      },
      {
        id: 'creditos',
        title: 'Bildnachweise',
        html: `<p>Die Fotos der Zimmer sind Eigentum von Habitaciones Fundadores. Die Fotos von Orten im Quindío stammen von Wikimedia Commons und werden gemäß ihren freien Lizenzen verwendet; sie wurden zugeschnitten und in der Größe angepasst.</p>{credits}`,
      },
    ],
  },

  assistant: {
    name: 'Fundadores-Assistent',
    role: 'Sofortige Antworten, rund um die Uhr',
    open: 'Assistenten öffnen',
    close: 'Assistenten schließen',
    greeting: 'Hallo! Ich bin der Assistent von Habitaciones Fundadores. Fragen Sie mich alles zu Ihrem Aufenthalt oder wählen Sie ein Thema.',
    placeholder: 'Ihre Frage …',
    send: 'Senden',
    fallback: 'Diese Frage beantwortet Ihnen besser ein Mensch. Soll ich Sie per WhatsApp verbinden?',
    toHost: 'Per WhatsApp schreiben',
    more: 'Weitere Themen',
    topics: [
      { id: 'rates', label: 'Preise', kw: ['preis', 'preise', 'tarif', 'kosten', 'kostet', 'wieviel', 'nacht', 'guenstig', 'gunstig', 'billig', 'teuer'], a: 'Die Zimmer kosten zwischen {minPrice} und {maxPrice} pro Nacht, inklusive WLAN, TV, Gemeinschaftsküche, Bettwäsche und Reinigung. Mit dem Rechner sehen Sie den Gesamtpreis Ihres Aufenthalts.', action: 'calc' },
      { id: 'clinics', label: 'Kliniken in der Nähe', kw: ['klinik', 'kliniken', 'krankenhaus', 'spital', 'arzt', 'termin', 'behandlung', 'patient', 'begleit', 'operation', 'medizin', 'san', 'rafael'], a: 'Wir liegen etwa 100 m von der Clínica San Rafael und 300 m vom Klinikkomplex (Clínica Central und Clínica del Café) entfernt. Sie können zu Fuß hingehen.', action: 'health' },
      { id: 'checkin', label: 'Check-in und Check-out', kw: ['ankunft', 'anreise', 'ankommen', 'checkin', 'check-in', 'abreise', 'checkout', 'uhrzeit', 'uhr', 'frueh', 'fruh', 'spaet', 'spat', 'nachts', 'nacht'], a: 'Check-in ist ab {checkin} Uhr, Check-out bis {checkout} Uhr. Der Zugang ist rund um die Uhr per Smart Lock möglich, Sie können also zu jeder Zeit ankommen, wenn Sie uns vorher Bescheid geben.' },
      { id: 'bath', label: 'Eigenes Bad', kw: ['bad', 'badezimmer', 'privat', 'eigenes', 'gemeinsam', 'geteilt', 'dusche', 'toilette', 'wc', 'balkon'], a: 'Die Zimmer 4 und 5 haben ein eigenes Bad (Zimmer 4 auch einen Balkon). Zimmer 1 hat ein eigenes Bad außerhalb des Zimmers, die Zimmer 2 und 3 teilen sich ein Bad.', action: 'rooms' },
      { id: 'where', label: 'Lage', kw: ['wo', 'lage', 'adresse', 'viertel', 'stadtteil', 'gegend', 'norden', 'park', 'karte', 'stadtplan', 'sicher'], a: 'Wir befinden uns in der {street}, Viertel Fundadores, im Norden von Armenia: 100 m vom Parque Fundadores und 300 m vom Parque de la Vida.', action: 'map' },
      { id: 'kitchen', label: 'Küche', kw: ['kueche', 'kuche', 'kochen', 'essen', 'kuehlschrank', 'kuhlschrank', 'fruehstueck', 'fruhstuck', 'mahlzeit', 'diaet', 'diat'], a: 'Ja, es gibt eine ausgestattete Gemeinschaftsküche, in der Sie Ihre Mahlzeiten zubereiten können. In der Nähe finden Sie einen Oxxo (70 m) und einen Supermarkt D1 (200 m).' },
      { id: 'pay', label: 'Zahlung', kw: ['zahlung', 'zahlen', 'bezahlen', 'kreditkarte', 'ueberweisung', 'uberweisung', 'bar', 'bargeld', 'nequi', 'daviplata', 'dollar', 'euro', 'anzahlung'], a: 'Wir akzeptieren Bargeld, Banküberweisung, Nequi und Daviplata. Die Zahlung erfolgt bei Ankunft.' },
      { id: 'cancel', label: 'Stornierung', kw: ['stornieren', 'stornierung', 'storno', 'absagen', 'rueckerstattung', 'ruckerstattung', 'erstattung', 'aendern', 'andern', 'umbuchen'], a: 'Sie können bis {cancelHours} Stunden vor der Anreise kostenlos stornieren. Die Einzelheiten finden Sie in den Richtlinien.', action: 'legal' },
      { id: 'parking', label: 'Parkplatz', kw: ['parkplatz', 'parken', 'auto', 'motorrad', 'garage', 'stellplatz'], a: 'Rund 300 Meter entfernt gibt es einen privaten, kostenpflichtigen Parkplatz, der rund um die Uhr geöffnet ist.' },
      { id: 'pets', label: 'Haustiere', kw: ['haustier', 'tier', 'hund', 'katze', 'pet'], a: 'Haustiere können wir derzeit leider nicht aufnehmen.' },
      { id: 'long', label: 'Längere Aufenthalte', kw: ['woche', 'wochen', 'monat', 'monate', 'monatlich', 'lang', 'laenger', 'langer', 'langzeit', 'saison'], a: 'Ab einer Woche machen wir Ihnen ein Sonderangebot. Schreiben Sie uns Ihre Daten per WhatsApp.' },
      { id: 'todo', label: 'Ausflugsziele', kw: ['unternehmen', 'tun', 'sehenswuerdigkeit', 'sehenswurdigkeit', 'ausflug', 'tourismus', 'cocora', 'salento', 'filandia', 'tour', 'besuchen', 'kaffee', 'museum', 'wandern'], a: 'Der Parque de la Vida liegt 300 m entfernt, das Museo del Oro Quimbaya nur wenige Minuten. Valle de Cocora, Filandia und der Parque del Café sind weniger als eine Stunde entfernt.', action: 'guide' },
    ],
    actions: { calc: 'Rechner öffnen', health: 'Unterkunft nahe Kliniken ansehen', rooms: 'Zimmer ansehen', map: 'Lage ansehen', legal: 'Richtlinien ansehen', guide: 'Reiseführer öffnen' },
  },

  toasts: {
    langSuggest: 'Diese Seite gibt es auch auf Deutsch.',
    switchLang: 'Wechseln',
    dismiss: 'Schließen',
    privacy: 'Diese Website verwendet keine Tracking-Cookies. Wir speichern nur Ihre Einstellungen in Ihrem Browser.',
    privacyOk: 'Verstanden',
    privacyMore: 'Mehr erfahren',
  },

  notFound: {
    title: 'Diese Seite existiert nicht',
    text: 'Möglicherweise hat sich der Link geändert. Kehren Sie zur Startseite zurück oder sehen Sie sich unsere Zimmer an.',
    cta: 'Zur Startseite',
  },
};

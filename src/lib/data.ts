export const company = {
  name: 'Toon Werking Onderhoud',
  shortName: 'Toon Werking',
  clientId: 'toonwerkingonderhoud',
  domain: 'https://toonwerkingonderhoud.nl',
  skin: 1 as const,
  mapSide: 'left' as const,
  phone: '06 83 67 31 07',
  phoneLink: 'tel:+31683673107',
  whatsapp: 'https://wa.me/31683673107',
  email: 'info@toonwerkingonderhoud.nl',
  leadEmail: 'info@toonwerkingonderhoud.nl',
  telegramChatId: '',
  reviewUrl: '',
  portalUrl: 'https://toonwerkingonderhoud.leadswebdashagency.nl/api/leads',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  address: 'Den Haag',
  postalCode: '',
  city: 'Den Haag',
  region: 'Zuid-Holland',
  geo: { lat: 52.0705, lng: 4.3007 },
  kvk: '',
  openingHours: [
    { day: 'Maandag', hours: '07:30 – 18:00' },
    { day: 'Dinsdag', hours: '07:30 – 18:00' },
    { day: 'Woensdag', hours: '07:30 – 18:00' },
    { day: 'Donderdag', hours: '07:30 – 18:00' },
    { day: 'Vrijdag', hours: '07:30 – 18:00' },
    { day: 'Zaterdag', hours: 'Op afspraak' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
  defaultKeywords:
    'sloopwerk Den Haag, stucwerk Den Haag, timmerwerk Den Haag, verbouwing Den Haag, badkamer slopen Den Haag, woningrenovatie Den Haag',
};

export interface Service {
  slug: string;
  name: string;
  icon: string;
  category?: string;
  shortDesc?: string;
}

export const serviceCategories = [
  { slug: 'sloopwerk', name: 'Sloopwerk', icon: 'construction' },
  { slug: 'stucwerk', name: 'Stucwerk', icon: 'trowel' },
  { slug: 'timmerwerk', name: 'Timmerwerk', icon: 'hammer' },
  { slug: 'onderhoud-renovatie', name: 'Onderhoud & Renovatie', icon: 'home' },
];

export const services: Service[] = [
  // Sloopwerk
  { slug: 'binnensloop-totaalsloop', name: 'Binnensloop en totaalsloop', icon: 'construction', category: 'sloopwerk', shortDesc: 'Woningen en bedrijfspanden' },
  { slug: 'badkamer-keuken-toilet-slopen', name: 'Badkamer, keuken en toilet slopen', icon: 'bath', category: 'sloopwerk', shortDesc: 'Renovatie- en verbouwsloop' },
  { slug: 'muren-draagmuren-plafonds-verwijderen', name: 'Muren, draagmuren en plafonds verwijderen', icon: 'wall', category: 'sloopwerk', shortDesc: 'Inclusief berekening en onderbouw' },
  { slug: 'vloeren-verwijderen', name: 'Vloeren verwijderen', icon: 'layers', category: 'sloopwerk', shortDesc: 'Tegels, laminaat, parket, tapijt' },
  { slug: 'woningontruiming-strippen', name: 'Strippen en bezemschoon opleveren', icon: 'broom', category: 'sloopwerk', shortDesc: 'Woningontruiming en oplevering' },
  { slug: 'puin-afvoeren-bouwafval', name: 'Puin afvoeren en bouwafval scheiden', icon: 'truck', category: 'sloopwerk', shortDesc: 'Scheiding en duurzame verwerking' },
  // Stucwerk
  { slug: 'glad-stucwerk', name: 'Glad pleisterwerk (sausklaar & behangklaar)', icon: 'trowel', category: 'stucwerk', shortDesc: 'Sausklaar en behangklaar' },
  { slug: 'plafonds-wanden-stucen', name: 'Plafonds en wanden stucen', icon: 'wall', category: 'stucwerk', shortDesc: 'Strak resultaat, elke ruimte' },
  { slug: 'badkamer-stucwerk', name: 'Badkamer stucwerk', icon: 'droplet', category: 'stucwerk', shortDesc: 'Waterafstotend en cementgebonden' },
  { slug: 'sierpleister-spachtelputz', name: 'Sierpleister, spachtelputz en schuurwerk', icon: 'sparkles', category: 'stucwerk', shortDesc: 'Decoratieve afwerking op maat' },
  { slug: 'buitenstucwerk-gevelpleister', name: 'Buitenstucwerk en gevelpleister', icon: 'home', category: 'stucwerk', shortDesc: 'Weerbestendig en onderhoudsvriendelijk' },
  { slug: 'stucwerk-repareren-herstellen', name: 'Stucwerk repareren en herstellen', icon: 'wrench', category: 'stucwerk', shortDesc: 'Scheuren en beschadigingen vakkundig hersteld' },
  // Timmerwerk
  { slug: 'aftimmerwerk', name: 'Aftimmerwerk', icon: 'ruler', category: 'timmerwerk', shortDesc: 'Plinten, koplatten en vensterbanken' },
  { slug: 'deuren-kozijnen-plaatsen', name: 'Deuren en kozijnen plaatsen en repareren', icon: 'door', category: 'timmerwerk', shortDesc: 'Plaatsen, afhangen en repareren' },
  { slug: 'houtrot-repareren', name: 'Houtrot repareren en vervangen', icon: 'hammer', category: 'timmerwerk', shortDesc: 'Duurzaam herstel van houtwerk' },
  { slug: 'voorzet-scheidingswanden', name: 'Voorzetwanden, scheidingswanden en plafonds', icon: 'wall', category: 'timmerwerk', shortDesc: 'Gipsplaat en metal stud' },
  { slug: 'trappen-zolders-kasten-aftimmeren', name: 'Trappen, zolders en kasten op maat', icon: 'ruler', category: 'timmerwerk', shortDesc: 'Maatwerk tot in het detail' },
  { slug: 'dakramen-schuren-overkappingen', name: 'Dakramen, schuren en overkappingen', icon: 'home', category: 'timmerwerk', shortDesc: 'Buitenwerkt op maat getimmerd' },
  // Algemeen Onderhoud & Renovatie
  { slug: 'woning-pandrenovatie', name: 'Complete woning- en pandrenovatie', icon: 'home', category: 'onderhoud-renovatie', shortDesc: 'Van sloop tot oplevering' },
  { slug: 'badkamer-keukenrenovatie', name: 'Badkamer- en keukenrenovatie', icon: 'bath', category: 'onderhoud-renovatie', shortDesc: 'Voorbereiding én afwerking' },
  { slug: 'herstelwerk-na-sloop-lekkage', name: 'Herstelwerk na sloop, lekkage of schade', icon: 'wrench', category: 'onderhoud-renovatie', shortDesc: 'Snel en vakkundig hersteld' },
  { slug: 'periodiek-mutatieonderhoud', name: 'Periodiek en mutatieonderhoud', icon: 'calendar', category: 'onderhoud-renovatie', shortDesc: 'Particulieren, verhuurders en VvE\u2019s' },
  { slug: 'klein-bouwkundig-onderhoud', name: 'Klein bouwkundig onderhoud en klussen', icon: 'clipboard', category: 'onderhoud-renovatie', shortDesc: 'Handige extra handen in huis' },
];

export const specializations = [
  {
    slug: 'binnensloop-totaalsloop',
    name: 'Binnensloop & Strippen',
    image: '/spec-sloop.webp',
    imageAlt: 'Lege sloopruimte in een woning met gestapelde puinzakken en door de vakman afgebroken wanddelen',
    desc: 'Van complete binnensloop tot gericht strippen tot op de kale schil. Wij leveren uw woning of pand bezemschoon op en voeren al het puin direct af.',
  },
  {
    slug: 'badkamer-keuken-toilet-slopen',
    name: 'Badkamer, Keuken & Vloeren Slopen',
    image: '/spec-badkamer-sloop.webp',
    imageAlt: 'Half gesloopte badkamer met losgenomen tegelwand en verwijderd sanitair tijdens renovatie',
    desc: 'Snelle, gestructureerde sloop van badkamer, keuken of vloeren — inclusief het verwijderen van tegels, aanrecht en vloerbedekking. Klaar voor de nieuwe aanpak.',
  },
  {
    slug: 'glad-stucwerk',
    name: 'Glad Stucwerk (Wanden & Plafonds)',
    image: '/spec-stucwerk.webp',
    imageAlt: 'Vakman stucwerk een muur strak glad met een spaar in een gerenoveerde woning',
    desc: 'Sausklaar of behangklaar stucwerk met een spiegelglad resultaat. Wij werken met kwaliteitspleisters en leveren elke wand en plafond spickerstrak op.',
  },
  {
    slug: 'aftimmerwerk',
    name: 'Timmerwerk & Aftimmering op Maat',
    image: '/spec-timmerwerk.webp',
    imageAlt: 'Nieuw geplaatste witte plinten en kozijnaftimmering in een net afgewerkte kamer',
    desc: 'Plinten, koplatten, vensterbanken en ombouwen strak op maat getimmerd. Uw verbouwing krijgt daarmee een complete en verzorgde finishing touch.',
  },
  {
    slug: 'houtrot-repareren',
    name: 'Houtrot Herstel & Kozijnreparatie',
    image: '/spec-houtrot.webp',
    imageAlt: 'Gerepareerde houten kozijn met nieuwe vulling en nette afwerking tijdens restauratie',
    desc: 'Rot hout herstellen of vervangen zonder het hele kozijn te vervangen. Duurzaam herstel dat jaren meegaat — inclusief schilderklaar afwerking.',
  },
  {
    slug: 'woning-pandrenovatie',
    name: 'Woningrenovatie & Algemeen Onderhoud',
    image: '/spec-renovatie.webp',
    imageAlt: 'Gerenoveerde lege woonkamer met strak stucwerk, nieuwe wanden en een strakke vloer',
    desc: 'Van complete verbouwing tot periodiek onderhoud voor particulieren, verhuurders en VvE\u2019s. Eén aanspreekpunt voor sloop, stuc, timmer en afwerking.',
  },
];

export interface Location {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  neighborhoods?: string[];
}

export const locations: Location[] = [
  { slug: 'den-haag', name: 'Den Haag', lat: 52.0705, lng: 4.3007, neighborhoods: ['Centrum', 'Scheveningen', 'Loosduinen', 'Escamp', 'Haagse Hout', 'Laak'] },
  { slug: 'leyschendam-voorburg', name: 'Leidschendam-Voorburg', lat: 52.0835, lng: 4.4085, neighborhoods: ['Leidschendam', 'Voorburg', 'Vliet-dorp', 'Stuw'] },
  { slug: 'rijswijk', name: 'Rijswijk', lat: 52.0343, lng: 4.3235, neighborhoods: ['Centrum', 'Hoekpolder', 'Steenvoorde', 'Te Werve'] },
  { slug: 'delft', name: 'Delft', lat: 52.0116, lng: 4.3571, neighborhoods: ['Binnenstad', 'Voorhof', 'Tanthof', 'Buitenhof'] },
  { slug: 'voorschoten', name: 'Voorschoten', lat: 52.1243, lng: 4.4496, neighborhoods: ['Centrum', 'Vlietland', 'Kegelstraat', 'Berestein'] },
  { slug: 'wateringen', name: 'Wateringen', lat: 52.0256, lng: 4.3025, neighborhoods: ['Centrum', 'De Bomen', 'Hoge Vaart', 'Oost-Stolk'] },
  { slug: 'naaldwijk', name: 'Naaldwijk', lat: 51.9944, lng: 4.2467, neighborhoods: ['Centrum', 'Honderdland', 'Bloemenbuurt', 'Leeuwenhof'] },
  { slug: 'zoetermeer', name: 'Zoetermeer', lat: 52.0575, lng: 4.4889, neighborhoods: ['Centrum', 'Oosterheem', 'Buytenpark', 'Seghwaert'] },
  { slug: 'wassenaar', name: 'Wassenaar', lat: 52.1424, lng: 4.4013, neighborhoods: ['Centrum', 'Rijslag', 'Koudenhoorn', 'Backershagen'] },
  { slug: 'monster', name: 'Monster', lat: 52.0286, lng: 4.1972, neighborhoods: ['Zanddijk', 'Balpedo', 'West', 'Mozart'] },
  { slug: 'schipluiden', name: 'Schipluiden', lat: 51.9911, lng: 4.3222, neighborhoods: ['Centrum', 'De Wiel', 'Nieuw-Aarburg', 'Zeewijk'] },
  { slug: 'leiden', name: 'Leiden', lat: 52.1601, lng: 4.4972, neighborhoods: ['Centrum', 'Morskwartier', 'Rijnsburgerhof', 'Stevenshof'] },
  { slug: 'westland', name: 'Westland', lat: 51.9994, lng: 4.2139, neighborhoods: ['Naaldwijk', 'Honselersdijk', 'Poeldijk', 's-Gravenzande'] },
  { slug: 'berkel-rodenrijs', name: 'Berkel en Rodenrijs', lat: 52.0004, lng: 4.4406, neighborhoods: ['Centrum', 'Tuinsteden', 'Oud-Berkel', 'Noordpolder'] },
  { slug: 'loosduinen', name: 'Loosduinen (Den Haag)', lat: 52.0672, lng: 4.2533, neighborhoods: ['Loosduinen', 'Bohemen', 'Waldeck', 'Kijkduin'] },
];

export const galleryImages = [
  {
    src: '/gallery-1.webp',
    alt: 'Strak gestucte woonkamerwand sausklaar opgeleverd na een volledige renovatie',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-2.webp',
    alt: 'Lege gesloopte ruimte tot op de kale schil met net gestapeld bouwpuin klaar voor afvoer',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-3.webp',
    alt: 'Nieuw geplaatste witte binnendeur met strakke kozijnaftimmering en nieuwe plint',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-4.webp',
    alt: 'Vakman herstelt houtrot in een houten kozijn met nieuwe vulling en strakke afwerking',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-5.webp',
    alt: 'Half gesloopte badkamer met verwijderde tegelwand tijdens een complete renovatie',
    width: 800,
    height: 450,
  },
  {
    src: '/gallery-6.webp',
    alt: 'Glad stucwerk plafond met strakke hoeken onder kunstlicht in een opgeleverde woning',
    width: 800,
    height: 450,
  },
];

export const usps = [
  { icon: 'broom', title: 'Bezemschoon opgeleverd', subtext: 'Wij werken netjes, beschermen uw vloeren en leveren elke klus stofvrij op.' },
  { icon: 'truck', title: 'Puin direct afgevoerd', subtext: 'Al het sloopafval scheiden wij en voeren wij dezelfde dag af.' },
  { icon: 'star', title: 'Eén vakteam van sloop tot afwerking', subtext: 'Sloop, stuc, timmer en renovatie — één aanspreekpunt, geen onderaannemers.' },
  { icon: 'clipboard', title: 'Heldere offerte vooraf', subtext: 'Vooraf duidelijk over de aanpak en planning, nooit verrassingen achteraf.' },
];

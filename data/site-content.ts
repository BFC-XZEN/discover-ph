export type IslandGroup = "luzon" | "visayas" | "mindanao";

export type ImageAsset = {
  id: string;
  src: string;
  alt: string;
  photographer: string;
  platform: string;
  sourcePage: string;
  license: string;
  licenseUrl?: string;
  width: number;
  height: number;
};

export type Destination = {
  id: string;
  name: string;
  region: IslandGroup;
  regionLabel: string;
  description: string;
  image: ImageAsset;
};

export type NavItem = {
  href: string;
  label: string;
};

export const site = {
  name: "Discover PH",
  tagline: "A travel journal of islands, people, and light",
  description:
    "A Philippine tourism guide covering islands, culture, outdoor adventures, and destinations across Luzon, the Visayas, and Mindanao.",
  sourceName: "Lonely Planet",
  sourceUrl: "https://www.lonelyplanet.com/philippines/",
  academicNotice:
    "This website was produced for an academic project. Destination writing and selected essays are reproduced from Lonely Planet for educational use and are not original work by the student developer.",
  createdBy: "Created by BENJAMEN FORD M. CEPE WEB DESIGN ACTIVITY",
} as const;

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about-ph", label: "About PH" },
  { href: "/places", label: "Places" },
  { href: "/credits", label: "Credits" },
];

export const images = {
  elNidoBay: {
    id: "el-nido-bay",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/El_Nido_Bay%2C_islands%2C_Palawan%2C_Philippines.jpg/1280px-El_Nido_Bay%2C_islands%2C_Palawan%2C_Philippines.jpg",
    alt: "Karst limestone islands rising from turquoise water in El Nido Bay, Palawan",
    photographer: "Vyacheslav Argenberg",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:El_Nido_Bay,_islands,_Palawan,_Philippines.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    width: 1280,
    height: 853,
  },
  elNidoLagoon: {
    id: "el-nido-lagoon",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Island_lagoon_in_Bacuit_Bay%2C_El_Nido%2C_Palawan%2C_Philippines.jpg/1280px-Island_lagoon_in_Bacuit_Bay%2C_El_Nido%2C_Palawan%2C_Philippines.jpg",
    alt: "A hidden turquoise lagoon ringed by limestone cliffs in Bacuit Bay, El Nido",
    photographer: "Vyacheslav Argenberg",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Island_lagoon_in_Bacuit_Bay,_El_Nido,_Palawan,_Philippines.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    width: 1280,
    height: 853,
  },
  elNidoKarsts: {
    id: "el-nido-karsts",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Limestone_islands_in_Bacuit_Bay%2C_El_Nido%2C_Palawan%2C_Philippines.jpg/1920px-Limestone_islands_in_Bacuit_Bay%2C_El_Nido%2C_Palawan%2C_Philippines.jpg",
    alt: "Limestone islands rising from turquoise Bacuit Bay in El Nido, Palawan",
    photographer: "Vyacheslav Argenberg",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Limestone_islands_in_Bacuit_Bay,_El_Nido,_Palawan,_Philippines.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    width: 1920,
    height: 1280,
  },
  corongCorong: {
    id: "corong-corong",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Corong_Corong_Beach%2C_White_sand_beach%2C_Palms%2C_El_Nido%2C_Palawan_Island%2C_Philippines.jpg/1280px-Corong_Corong_Beach%2C_White_sand_beach%2C_Palms%2C_El_Nido%2C_Palawan_Island%2C_Philippines.jpg",
    alt: "Palm trees over white sand at Corong Corong Beach, El Nido, Palawan",
    photographer: "Vyacheslav Argenberg",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Corong_Corong_Beach,_White_sand_beach,_Palms,_El_Nido,_Palawan_Island,_Philippines.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    width: 1280,
    height: 853,
  },
  boracaySunset: {
    id: "boracay-sunset",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Sunset_landscape_White_Sands_Beach_Boracay_Philippines.jpg/1280px-Sunset_landscape_White_Sands_Beach_Boracay_Philippines.jpg",
    alt: "Silhouettes of people along White Beach in Boracay at sunset",
    photographer: "Checkingfax",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Sunset_landscape_White_Sands_Beach_Boracay_Philippines.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 722,
  },
  boracayPalms: {
    id: "boracay-palms",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Palm_Trees_White_Sands_Beach_Boracay_Philippines.jpg/1280px-Palm_Trees_White_Sands_Beach_Boracay_Philippines.jpg",
    alt: "Palm trees along the white sand of White Beach in Boracay",
    photographer: "Checkingfax",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Palm_Trees_White_Sands_Beach_Boracay_Philippines.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 722,
  },
  manilaSkyline: {
    id: "manila-skyline",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Manila_skyline_from_above%2C_approaching_the_Manila_airport%2C_Manila%2C_Philippines.jpg/1280px-Manila_skyline_from_above%2C_approaching_the_Manila_airport%2C_Manila%2C_Philippines.jpg",
    alt: "Aerial view of the Metro Manila skyline approaching the airport",
    photographer: "Vyacheslav Argenberg",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Manila_skyline_from_above,_approaching_the_Manila_airport,_Manila,_Philippines.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    width: 1280,
    height: 960,
  },
  jeepney: {
    id: "jeepney",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Manila%2C_Jeepney%2C_Philippines.jpg/1280px-Manila%2C_Jeepney%2C_Philippines.jpg",
    alt: "A brightly decorated jeepney traveling a street in Makati, Manila",
    photographer: "Vyacheslav Argenberg",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Manila,_Jeepney,_Philippines.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    width: 1280,
    height: 853,
  },
  banaueTerraces: {
    id: "banaue-terraces",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Banaue_Rice_Terraces_of_the_Philippines.jpg/1280px-Banaue_Rice_Terraces_of_the_Philippines.jpg",
    alt: "Stepped rice terraces carved into the mountains of Banaue, Ifugao",
    photographer: "Ranieljosecastaneda",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Banaue_Rice_Terraces_of_the_Philippines.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 853,
  },
  chocolateHills: {
    id: "chocolate-hills",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Bohol_Hills%2C_Chocolate_Hills%2C_Philippines.jpg/1280px-Bohol_Hills%2C_Chocolate_Hills%2C_Philippines.jpg",
    alt: "The cone-shaped Chocolate Hills stretching across Bohol",
    photographer: "Vyacheslav Argenberg",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Bohol_Hills,_Chocolate_Hills,_Philippines.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    width: 1280,
    height: 853,
  },
  cebuCity: {
    id: "cebu-city",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Cebu_City_2.jpg/1280px-Cebu_City_2.jpg",
    alt: "Skyline of Cebu City looking across the urban waterfront",
    photographer: "P199",
    platform: "Wikimedia Commons",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Cebu_City_2.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    width: 1280,
    height: 853,
  },
  kawasanFalls: {
    id: "kawasan-falls",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Kawasan_Falls%2C_Cebu%2C_Philippines1.jpg",
    alt: "Turquoise pools at Kawasan Falls in Badian, Cebu",
    photographer: "Andrewhaimerl",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Kawasan_Falls,_Cebu,_Philippines1.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    width: 1000,
    height: 664,
  },
  sanJuanico: {
    id: "san-juanico",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/San_Juanico_Bridge_from_above.jpg/1280px-San_Juanico_Bridge_from_above.jpg",
    alt: "Aerial view of the San Juanico Bridge spanning the strait between Leyte and Samar",
    photographer: "L. Marquez",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:San_Juanico_Bridge_from_above.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 853,
  },
  sipalayBeach: {
    id: "sipalay-beach",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Sipalay_Beach_%28Negros_Occidental%2C_Philippines%29.jpg/1280px-Sipalay_Beach_%28Negros_Occidental%2C_Philippines%29.jpg",
    alt: "A curved tropical beach in Sipalay, Negros Occidental",
    photographer: "Paolobon140",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Sipalay_Beach_(Negros_Occidental,_Philippines).jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 853,
  },
  puertoGalera: {
    id: "puerto-galera",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/PH_-_Puerto_Galera_-_White_Beach_2.jpg/1280px-PH_-_Puerto_Galera_-_White_Beach_2.jpg",
    alt: "White Beach in Puerto Galera, Oriental Mindoro, looking west",
    photographer: "Eugene Alvin Villar (Seav)",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:PH_-_Puerto_Galera_-_White_Beach_2.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 960,
  },
  camiguinWhiteIsland: {
    id: "camiguin-white-island",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/The_White_Island_of_Camiguin.jpg/1280px-The_White_Island_of_Camiguin.jpg",
    alt: "White Island sandbar off the northern shore of Camiguin",
    photographer: "Wilborne Ian Lustre",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:The_White_Island_of_Camiguin.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 630,
  },
  hinatuanRiver: {
    id: "hinatuan-river",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Hinatuan_Enchanted_River.jpg/1280px-Hinatuan_Enchanted_River.jpg",
    alt: "Deep aquamarine water of the Hinatuan Enchanted River in Surigao del Sur",
    photographer: "Kapgomez",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Hinatuan_Enchanted_River.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 960,
  },
  iloiloEsplanade: {
    id: "iloilo-esplanade",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Iloilo_River_Esplanade_Phase_6.jpg/1280px-Iloilo_River_Esplanade_Phase_6.jpg",
    alt: "The Iloilo River Esplanade along Bonifacio Drive in Iloilo City, Panay",
    photographer: "Johngaje92",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Iloilo_River_Esplanade_Phase_6.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    width: 1280,
    height: 960,
  },
  viganCrisologo: {
    id: "vigan-crisologo",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Vigan_Calle_Crisologo_1.jpg/1280px-Vigan_Calle_Crisologo_1.jpg",
    alt: "Spanish colonial houses lining Calle Crisologo in Vigan, Ilocos Sur",
    photographer: "Simon Burchell",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Vigan_Calle_Crisologo_1.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    width: 1280,
    height: 960,
  },
  mayon: {
    id: "mayon",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Mayon_Volcano_and_Cagsawa_Church_Ruins.JPG/1280px-Mayon_Volcano_and_Cagsawa_Church_Ruins.JPG",
    alt: "Mayon Volcano rising behind the Cagsawa church ruins in Albay",
    photographer: "nish.iona",
    platform: "Wikimedia Commons",
    sourcePage:
      "https://commons.wikimedia.org/wiki/File:Mayon_Volcano_and_Cagsawa_Church_Ruins.JPG",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    width: 1280,
    height: 960,
  },
  miagaoChurch: {
    id: "miagao-church",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Miagao_Church.jpg/1280px-Miagao_Church.jpg",
    alt: "The ornate sandstone facade of Miagao Church on Panay Island",
    photographer: "Alienscream",
    platform: "Wikimedia Commons",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Miagao_Church.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    width: 1280,
    height: 720,
  },
  mountApo: {
    id: "mount-apo",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/The_Ring_of_Mt._Apo.jpg/1280px-The_Ring_of_Mt._Apo.jpg",
    alt: "Clouds gathering around the volcanic crater of Mount Apo in Mindanao",
    photographer: "Bro. Jeffrey Pioquinto, SJ",
    platform: "Wikimedia Commons",
    sourcePage: "https://commons.wikimedia.org/wiki/File:The_Ring_of_Mt._Apo.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    width: 1280,
    height: 720,
  },
} as const satisfies Record<string, ImageAsset>;

export const homeContent = {
  hero: {
    eyebrow: "An island journal",
    heading: "Introducing the Philippines",
    paragraph:
      "The Philippines is defined by its emerald rice fields, teeming mega-cities, graffiti-splashed jeepneys, smoldering volcanoes, bug-eyed tarsiers, fuzzy water buffalo, and smiling, happy-go-lucky people.",
    primaryCta: { href: "/places", label: "Explore the Islands" },
    secondaryCta: { href: "/about-ph", label: "Discover Our Story" },
    stats: [
      { value: "7,000+", label: "Islands" },
      { value: "3", label: "Island Groups" },
      { value: "1", label: "Remarkable Nation" },
    ],
  },
  islandsBeaches: {
    eyebrow: "Coastlines",
    heading: "Islands & Beaches",
    paragraph:
      "With more than 7000 islands, the Philippines is a beach bum's delight. There's an island to suit every taste, from marooned slicks of sand in the middle of the ocean to sprawling mega islands like Luzon and Mindanao. Sun worshippers and divers should head straight to the Visayas, where island-hopping opportunities abound and the perfect beach takes many forms. More adventurous travelers can pitch a tent on a deserted stretch of coastline and play solo Survivor for a few days.",
    image: images.corongCorong,
  },
  featuredHeading: "Featured places",
  featuredIntro:
    "Six Lonely Planet portraits to start with — Palawan, Boracay, the Cordillera, Bohol, Manila, and Northern Mindanao. Each card carries the full source description.",
  memory: {
    eyebrow: "After the flight home",
    heading: "Why travelers remember the Philippines",
    intro:
      "Four lines from the source essays — people, culture, nature, and adventure — in the wording Lonely Planet published.",
    cards: [
      {
        title: "People",
        text: "Welcoming, warm, and relentlessly upbeat, it is they who captivate and ultimately ensnare visitors.",
      },
      {
        title: "Culture",
        text: "The country's overwhelming Catholicism, the result of 350 years of Spanish rule, is its most obvious enigma.",
      },
      {
        title: "Nature",
        text: "There's an island to suit every taste, from marooned slicks of sand in the middle of the ocean to sprawling mega islands like Luzon and Mindanao.",
      },
      {
        title: "Adventure",
        text: "From kayaking to kiteboarding to canyoning to spelunking, the Philippines can capably raise any adrenaline junkie's pulse.",
      },
    ],
  },
  closingCta: {
    heading: "Read the story, then pick a shore",
    text: "Start with the essays behind the affection for these islands, or skip ahead to the map of places waiting across Luzon, the Visayas, and Mindanao.",
  },
} as const;

export const promo = {
  welcome: "Mabuhay",
  welcomeLine: "7,000+ islands · three groups · one remarkable nation",
  marquee: [
    "Palawan",
    "Boracay",
    "The Cordillera",
    "Bohol",
    "Manila",
    "Cebu",
    "Camiguin",
    "Negros",
    "Mindoro",
    "Panay",
    "North Luzon",
    "Eastern Visayas",
  ],
  groups: [
    {
      id: "luzon" as const,
      name: "Luzon",
      kicker: "Highlands to Palawan",
      text: "Rice terraces, colonial streets, megacity light, and a 650km sliver of sea toward Borneo.",
      href: "/places?region=luzon",
      imageKey: "banaueTerraces" as const,
      places: 5,
    },
    {
      id: "visayas" as const,
      name: "Visayas",
      kicker: "The island hopper",
      text: "White Beach energy, Cebu’s pull, Chocolate Hills, and beaches that take many forms.",
      href: "/places?region=visayas",
      imageKey: "boracayPalms" as const,
      places: 8,
    },
    {
      id: "mindanao" as const,
      name: "Mindanao",
      kicker: "Quieter horizons",
      text: "Volcanic highlands, sandbars off Camiguin, and coasts still off the usual circuit.",
      href: "/places?region=mindanao",
      imageKey: "camiguinWhiteIsland" as const,
      places: 2,
    },
  ],
  mosaic: [
    { imageKey: "elNidoLagoon" as const, label: "Palawan" },
    { imageKey: "boracayPalms" as const, label: "Boracay" },
    { imageKey: "banaueTerraces" as const, label: "Cordillera" },
    { imageKey: "chocolateHills" as const, label: "Bohol" },
    { imageKey: "kawasanFalls" as const, label: "Cebu" },
  ],
  starters: [
    {
      title: "Coast first",
      text: "Island-hop the Visayas, then linger on a stretch of sand.",
      href: "/places?region=visayas",
      imageKey: "boracayPalms" as const,
    },
    {
      title: "Highlands first",
      text: "Ride north into terraces, rice wine, and cooler air.",
      href: "/places?region=luzon#cordillera",
      imageKey: "banaueTerraces" as const,
    },
    {
      title: "City first",
      text: "Start in Manila, then peel toward islands or Intramuros stone.",
      href: "/places?region=luzon#manila",
      imageKey: "manilaSkyline" as const,
    },
  ],
} as const;

export const aboutContent = {
  hero: {
    eyebrow: "A writer's Philippines",
    heading: "About the Philippines",
    lede: "Essays on weather, welcome, and the wilder side of an archipelago that is easy to like — and, in subtler hours, to love.",
  },
  toc: [
    { href: "#why-i-love-the-philippines", label: "Why I Love the Philippines" },
    { href: "#tempestuous-tropics", label: "Tempestuous Tropics" },
    { href: "#cultural-quirks", label: "Cultural Quirks" },
    { href: "#outdoor-adventures", label: "Outdoor Adventures" },
  ],
  whyILove: {
    id: "why-i-love-the-philippines",
    heading: "Why I Love the Philippines",
    byline: "By Greg Bloom, Writer",
    paragraphs: [
      "With 7000 tropical islands on my doorstep, all ripe for exploration, I find it easy to like the Philippines. Love, on the other hand, is borne of subtler things. Love is borne of long rooftop jeepney rides through the mountains of North Luzon; of a frosty San Miguel at sundown on a sublime slab of Visayan sand; of a fresh-fish lunch, followed by a siesta on an interminable Bangka journey through Palawan's islands; of friends with names like Bing and Bong; of phrases like 'comfort room'; or – dare I say it – karaoke. Now that is love.",
    ],
    pullQuote: "Now that is love.",
  },
  tempestuous: {
    id: "tempestuous-tropics",
    heading: "Tempestuous Tropics",
    paragraphs: [
      "We've all had it happen: your trip to paradise is ruined by day after day of torrential monsoon rain (in the Philippines that paradise is often Palawan). There are a couple of simple ways to avoid this. One, study the climate charts. The western parts of the country get hammered by rain at the peak of the southwest monsoon (July to September), so go east during this time (unless there's a typhoon brewing). Two, stay flexible. Dispense with advance bookings so you can migrate to fairer climes if need be.",
    ],
    advisory: {
      title: "Monsoon note",
      items: [
        "One, study the climate charts.",
        "The western parts of the country get hammered by rain at the peak of the southwest monsoon (July to September), so go east during this time (unless there's a typhoon brewing).",
        "Two, stay flexible. Dispense with advance bookings so you can migrate to fairer climes if need be.",
      ],
    },
  },
  cultural: {
    id: "cultural-quirks",
    heading: "Cultural Quirks",
    paragraphs: [
      "The Philippines is a land apart from mainland Southeast Asia – not only geographically but also spiritually and culturally. The country's overwhelming Catholicism, the result of 350 years of Spanish rule, is its most obvious enigma. Vestiges of the Spanish era include exuberant town fiestas (festivals), unique Spanish-Filipino colonial architecture, and centuries-old stone churches. Malls, fast-food chains, and widespread spoken English betray the influence of Spain's colonial successor, the Americans. Yet despite these outside influences, the country remains very much its own unique entity. The people are, simply, Filipinos – and proud of it. Welcoming, warm, and relentlessly upbeat, it is they who captivate and ultimately ensnare visitors.",
    ],
    features: [
      {
        title: "Exuberant town fiestas",
        text: "Vestiges of the Spanish era include exuberant town fiestas (festivals), unique Spanish-Filipino colonial architecture, and centuries-old stone churches.",
      },
      {
        title: "Spain's colonial successor",
        text: "Malls, fast-food chains, and widespread spoken English betray the influence of Spain's colonial successor, the Americans.",
      },
      {
        title: "Filipinos – and proud of it",
        text: "The people are, simply, Filipinos – and proud of it. Welcoming, warm, and relentlessly upbeat, it is they who captivate and ultimately ensnare visitors.",
      },
    ],
  },
  outdoors: {
    id: "outdoor-adventures",
    heading: "Outdoor Adventures",
    paragraphs: [
      "The Philippines isn't just about finding an isolated beach and getting catatonic. From kayaking to kiteboarding to canyoning to spelunking, the Philippines can capably raise any adrenaline junkie's pulse. While surfers are just catching on to the tasty (if fickle) waves that form on both coasts, divers have long been enamored of the country's underwater charms. Freshwater pursuits include rafting and wakeboarding. Back on terra firma, trekking can be done just about anywhere, while rock climbing is gaining popularity. And the Philippines is also, unofficially, the zipline capital of the world.",
    ],
    activities: [
      "Kayaking",
      "Kiteboarding",
      "Canyoning",
      "Spelunking",
      "Surfing",
      "Diving",
      "Rafting",
      "Wakeboarding",
      "Trekking",
      "Rock climbing",
      "Zipline",
    ],
  },
} as const;

export const destinations: Destination[] = [
  {
    id: "eastern-visayas",
    name: "The Eastern Visayas",
    region: "visayas",
    regionLabel: "Visayas",
    description:
      "Battered but not broken by dueling natural disasters in 2013, this region showed that it's more than just a glorious island playground. It's also incredibly resilient.",
    image: images.sanJuanico,
  },
  {
    id: "manila",
    name: "Manila",
    region: "luzon",
    regionLabel: "Luzon",
    description:
      "Manila's moniker, the 'Pearl of the Orient,' couldn't be more apt – its cantankerous shell reveals its jewel only to those resolute enough to pry. No stranger to hardship, the city has endured every disaster both human and nature could throw at it, and yet today the chaotic metropolis thrives as a true Asian megacity.",
    image: images.manilaSkyline,
  },
  {
    id: "western-visayas",
    name: "The Western Visayas",
    region: "visayas",
    regionLabel: "Visayas",
    description:
      "In general, the Western Visayas attracts three types of visitors. The most common is the vacationer drawn by Boracay's gorgeous White Beach, and the commercial hubbub that surrounds it: a collection of resorts, restaurants, bars, and tour promoters all lined up along one great stretch of sand.",
    image: images.iloiloEsplanade,
  },
  {
    id: "panay",
    name: "Panay",
    region: "visayas",
    regionLabel: "Visayas",
    description:
      "For most visitors to the Philippines, Panay is the island they land on in order to get to Boracay. But what does Panay itself have to offer? Think of it as distinct provinces, as the locals do. In the northwest, Aklan Province (which includes Boracay) is best known for hosting the amazing Ati-Atihan Festival, the country's largest fiesta, in its capital, Kalibo, every January.",
    image: images.miagaoChurch,
  },
  {
    id: "north-luzon",
    name: "North Luzon",
    region: "luzon",
    regionLabel: "Luzon",
    description:
      "North Luzon, a region that invites intrepid exploration, encapsulates a nation in miniature. Machete-toting mountain tribes are quick to smile and quicker to share their rice wine. Surfers racing waves onto sunny beaches. White-sand beaches lapped by teal waters. Impenetrable jungle hiding numerous endemic critters.",
    image: images.viganCrisologo,
  },
  {
    id: "cebu",
    name: "Cebu",
    region: "visayas",
    regionLabel: "Visayas",
    description:
      "Simply being from Cebu carries a certain cultural heft, and it's not hard to see why. Cebu is the hub around which the Visayas revolve. It is the most densely populated island in the Philippines and is second only to Luzon in its strategic and economic importance to the country.",
    image: images.kawasanFalls,
  },
  {
    id: "mindanao-sulu",
    name: "Mindanao & Sulu",
    region: "mindanao",
    regionLabel: "Mindanao",
    description:
      "Despite boasting jaw-dropping beaches, killer surf, rugged mountain ranges, and indigenous cultures living very much as they have for centuries, Mindanao remains off the tourism industry's radar. Of course, the conflict that has ebbed and flowed now for several generations bears much of the responsibility.",
    image: images.mountApo,
  },
  {
    id: "palawan",
    name: "Palawan",
    region: "luzon",
    regionLabel: "Luzon",
    description:
      "Nothing defines Palawan more than the water around it. With seascapes, the equal of any in Southeast Asia, and wildlife terrestrial and aquatic, the Philippines' most sparsely populated region is also the most beguiling. Because of its silhouette – a long sliver stretching 650km all the way to Borneo – there's a certain liberating logic to traveling here.",
    image: images.elNidoLagoon,
  },
  {
    id: "cebu-city",
    name: "Cebu City",
    region: "visayas",
    regionLabel: "Visayas",
    description:
      "Cebu City is like an entrée-sized Manila; it's energetic, exciting, and fast-paced, or loud, dirty, and ruthless, depending on your perspective. On the surface, it does its worst to attract tourists, with its honking jeepneys spluttering exhaust fumes, shopping-mall culture, and lack of world-class sights. Yet give it a chance and you'll find plenty to do here.",
    image: images.cebuCity,
  },
  {
    id: "negros",
    name: "Negros",
    region: "visayas",
    regionLabel: "Visayas",
    description:
      "With its rugged mountain interior, unspoiled beaches, underwater coral gardens, and urban grooves, Negros has the most to offer in the Western Visayas after Boracay. This is particularly true of its southern coast, stretching from Danjugan Island around the tip to Bais, where diving has become big business.",
    image: images.sipalayBeach,
  },
  {
    id: "cordillera",
    name: "The Cordillera",
    region: "luzon",
    regionLabel: "Luzon",
    description:
      "To many travelers, North Luzon is simply the Cordillera. These spiny mountains, which top out at around 2900m, are beloved, worshipped, and feared in equal doses by those who witness them and those who live among them.",
    image: images.banaueTerraces,
  },
  {
    id: "boracay",
    name: "Boracay",
    region: "visayas",
    regionLabel: "Visayas",
    description:
      "While only 7km tall and at its bikini line 500m wide, tiny Boracay has rapidly become the Philippines' top tourist draw, fueled by explosive growth and a tsunami of hype; in 2013 the readers of Travel & Leisure voted it the second-best island destination in the world after Palawan.",
    image: images.boracayPalms,
  },
  {
    id: "northern-mindanao",
    name: "Northern Mindanao",
    region: "mindanao",
    regionLabel: "Mindanao",
    description:
      "The coastline from Cagayan de Oro to Surigao and the offshore islands of the far northeastern tip is a region apart from the rest of Mindanao. Though largely spared from the violence elsewhere, it's often inaccurately stigmatized simply by dint of association.",
    image: images.camiguinWhiteIsland,
  },
  {
    id: "bohol",
    name: "Bohol",
    region: "visayas",
    regionLabel: "Visayas",
    description:
      "Just a quick ferry journey from Cebu, Bohol offers independent travelers a wealth of options both on and off the beaten track. The island province is promoted almost exclusively through images of cute bug-eyed tarsiers and the majestic Chocolate Hills, and while both are fantastic highlights, in reality, it's the diving on Panglao Island that brings in the crowds.",
    image: images.chocolateHills,
  },
  {
    id: "mindoro",
    name: "Mindoro",
    region: "luzon",
    regionLabel: "Luzon",
    description:
      "Bisected by a virtually impassable mountain range – aptly named the High Rolling Mountains – rugged Mindoro is part tropical paradise, part provincial backwater. Forming a dramatic backdrop almost everywhere, the mountains separate the island's two provinces: rough and rugged Mindoro Occidental to the west, and more prosperous Mindoro Oriental to the east.",
    image: images.puertoGalera,
  },
];

export const featuredDestinationIds = [
  "palawan",
  "boracay",
  "cordillera",
  "bohol",
  "manila",
  "northern-mindanao",
] as const;

export const regionFilters: { id: "all" | IslandGroup; label: string }[] = [
  { id: "all", label: "All" },
  { id: "luzon", label: "Luzon" },
  { id: "visayas", label: "Visayas" },
  { id: "mindanao", label: "Mindanao" },
];

export const pageMeta = {
  home: {
    title: "Discover PH | Introducing the Philippines",
    description:
      "A Philippine tourism journal of 7,000 islands, three island groups, and the people, coasts, and mountains travelers remember.",
  },
  about: {
    title: "About PH | Why travelers love the Philippines",
    description:
      "Read Greg Bloom on loving the Philippines, monsoon timing, cultural quirks, and outdoor adventures from diving to ziplines.",
  },
  places: {
    title: "Places in the Philippines | Luzon, Visayas, Mindanao",
    description:
      "Browse destinations across Luzon, the Visayas, and Mindanao — from Palawan and Boracay to Manila, Cebu, Bohol, and the Cordillera.",
  },
  credits: {
    title: "Credits | Sources and image attributions",
    description:
      "Lonely Planet source acknowledgment and complete image credits for the Discover PH academic tourism website.",
  },
  notFound: {
    title: "Page not found | Discover PH",
    description: "This page is not on the map. Return home or explore Philippine destinations.",
  },
} as const;

export const pageSequence = [
  { href: "/", label: "Home" },
  { href: "/about-ph", label: "About PH" },
  { href: "/places", label: "Places" },
  { href: "/credits", label: "Credits" },
] as const;

export function getFeaturedDestinations(): Destination[] {
  return featuredDestinationIds.map((id) => {
    const destination = destinations.find((item) => item.id === id);
    if (!destination) {
      throw new Error(`Missing featured destination: ${id}`);
    }
    return destination;
  });
}

export function getImageCredits(): ImageAsset[] {
  const seen = new Set<string>();
  return Object.values(images).filter((image) => {
    if (seen.has(image.id)) {
      return false;
    }
    seen.add(image.id);
    return true;
  });
}

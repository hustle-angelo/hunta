// Hunta — single source of truth for all site content.

export const BRAND = {
  name: 'HUNTA',
  tagline: 'Lutong Pamana, shared at your table.',
  subline:
    'Heritage Filipino home cooking, specialty coffee, party trays, and Nomad Spirits cocktails.',
}

export const CONTACT = {
  phone: '+63 917 555 0123',
  phoneDisplay: '0917 555 0123',
  email: 'hello@hunta.ph',
  address: '12 Maginhawa Street, Sikatuna Village, Quezon City',
  hours: [
    { days: 'Monday – Thursday', time: '11:00 AM – 10:00 PM' },
    { days: 'Friday – Sunday', time: '9:00 AM – 11:00 PM' },
  ],
  socials: {
    instagram: 'https://instagram.com/hunta.ph',
    facebook: 'https://facebook.com/hunta.ph',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Maginhawa+Street+Quezon+City',
}

export const NAV_LINKS = [
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'party-trays', label: 'Party Trays', href: '#party-trays' },
  { id: 'nomad-spirits', label: 'Nomad Spirits', href: '#nomad-spirits' },
  { id: 'visit', label: 'Visit', href: '#visit' },
]

// ---------------------------------------------------------------------------
// Featured favorites
// ---------------------------------------------------------------------------

export const FEATURED = {
  minukmok: {
    id: 'minukmok',
    name: 'DIY Minukmok',
    price: 488,
    desc: 'Ripe saba, coco jam, and crushed ice, pounded by hand in a wooden lusong. A heritage merienda you get to finish yourself.',
    note: 'Serves 2–3 · the ritual is part of the meal',
    award: 'Award-winning heritage merienda',
  },
  setMeals: [
    {
      id: 'lutong-pamana',
      name: 'Lutong Pamana',
      price: 1788,
      serves: '5+',
      blurb: 'The family table, in one spread.',
      includes: [
        'Crispy Pata',
        'Kare-Kare',
        'Pork Sisig',
        'Pansit Canton',
        'Java Rice',
        'Leche Flan',
      ],
    },
    {
      id: 'iya-naman',
      name: 'Iya Naman',
      price: 3248,
      serves: '8+',
      blurb: 'For the tita who always brings more.',
      includes: [
        'Crispy Pata',
        'Kare-Kare',
        'Pork Sisig',
        'Grilled Liempo',
        'Lumpiang Shanghai',
        'Leche Flan & Buko Pandan',
      ],
    },
    {
      id: 'boodle-fight',
      name: 'Boodle Fight',
      price: 2368,
      serves: '6+',
      blurb: 'Banana leaves, no utensils, all hands.',
      includes: [
        'Crispy Pata',
        'Pork Sisig',
        'Grilled Liempo',
        'Fried Tilapia',
        'Salted Egg & Tomato',
        'Pansit Bihon',
      ],
    },
  ],
}

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------

// Badge keys: heritage (green house) · bestseller (orange star) ·
// musttry (red check)
export const MENU_CATEGORIES = [
  'Appetizers',
  'Pizza',
  'Pasta',
  'Burger',
  'Pansit',
  'Chicken',
  'Pork',
  'Seafood',
  'Vegetables',
  'Rice',
  'Dessert',
  'Drinks',
]

export const MENU_ITEMS = {
  Appetizers: [
    {
      id: 'hunta-nachos',
      name: 'Hunta Nachos',
      price: 258,
      desc: 'Corn chips, cheese sauce, sisig, jalapeños, salsa',
      badges: ['bestseller'],
    },
    {
      id: 'calamares',
      name: 'Calamares',
      price: 228,
      desc: 'Crispy battered squid, garlic aioli, lemon',
      badges: [],
    },
    {
      id: 'lumpiang-shanghai',
      name: 'Lumpiang Shanghai',
      price: 188,
      desc: 'Pork spring rolls, sweet chili sauce',
      badges: ['heritage'],
    },
    {
      id: 'chicharon-bulaklak',
      name: 'Chicharon Bulaklak',
      price: 248,
      desc: 'Deep-fried pork mesentery, spiced vinegar',
      badges: ['musttry'],
    },
    {
      id: 'kinilaw',
      name: 'Kinilaw na Tanigue',
      price: 288,
      desc: 'Fresh tanigue, vinegar, ginger, chili, coconut cream',
      badges: ['heritage'],
    },
    {
      id: 'tokwat-baboy',
      name: "Tokwa't Baboy",
      price: 168,
      desc: 'Fried tofu, pork ears, soy-vinegar dressing',
      badges: [],
    },
  ],
  Pizza: [
    {
      id: 'delino',
      name: 'Delino',
      price: 748,
      desc: 'Prosciutto, arugula, mozzarella, parmesan, truffle oil',
      badges: ['bestseller', 'musttry'],
    },
    {
      id: 'margherita',
      name: 'Margherita',
      price: 548,
      desc: 'San Marzano tomato, fresh mozzarella, basil',
      badges: ['heritage'],
    },
    {
      id: 'sisig-pizza',
      name: 'Sisig Pizza',
      price: 648,
      desc: 'Crispy sisig, mozzarella, calamansi crema, chicharon',
      badges: ['musttry'],
    },
    {
      id: 'four-cheese',
      name: 'Quattro Formaggi',
      price: 628,
      desc: 'Mozzarella, gorgonzola, parmesan, cream cheese',
      badges: [],
    },
  ],
  Pasta: [
    {
      id: 'carbonara',
      name: 'Carbonara',
      price: 348,
      desc: 'Guanciale, egg yolk, pecorino, black pepper',
      badges: ['heritage'],
    },
    {
      id: 'pesto-chicken',
      name: 'Pesto Chicken Pasta',
      price: 328,
      desc: 'Grilled chicken, basil pesto, pine nuts, parmesan',
      badges: [],
    },
    {
      id: 'seafood-marinara',
      name: 'Seafood Marinara',
      price: 388,
      desc: 'Shrimp, mussels, squid, tomato-garlic sauce',
      badges: ['bestseller'],
    },
    {
      id: 'creamy-truffle',
      name: 'Creamy Truffle Mushroom',
      price: 368,
      desc: 'Mixed mushrooms, truffle cream, parmesan',
      badges: ['musttry'],
    },
  ],
  Burger: [
    {
      id: 'hunta-burger',
      name: 'Hunta Burger',
      price: 298,
      desc: 'Angus beef, cheddar, caramelized onions, special sauce',
      badges: ['bestseller'],
    },
    {
      id: 'crispy-chicken-burger',
      name: 'Crispy Chicken Burger',
      price: 268,
      desc: 'Buttermilk fried chicken, slaw, honey-chipotle',
      badges: [],
    },
    {
      id: 'longganisa-burger',
      name: 'Longganisa Burger',
      price: 278,
      desc: 'Vigan longganisa patty, fried egg, garlic aioli',
      badges: ['heritage', 'musttry'],
    },
    {
      id: 'portobello-burger',
      name: 'Portobello Burger',
      price: 258,
      desc: 'Grilled portobello, halloumi, roasted peppers',
      badges: [],
    },
  ],
  Pansit: [
    {
      id: 'pansit-canton',
      name: 'Pansit Canton',
      price: 248,
      desc: 'Egg noodles, pork, shrimp, vegetables, calamansi',
      badges: ['heritage', 'bestseller'],
    },
    {
      id: 'pansit-bihon',
      name: 'Pansit Bihon',
      price: 228,
      desc: 'Rice noodles, chicken, pork, vegetables',
      badges: ['heritage'],
    },
    {
      id: 'pansit-malabon',
      name: 'Pansit Malabon',
      price: 288,
      desc: 'Thick rice noodles, shrimp sauce, chicharon, eggs',
      badges: ['musttry'],
    },
    {
      id: 'sotanghon',
      name: 'Sotanghon Guisado',
      price: 238,
      desc: 'Glass noodles, chicken, wood ear, vegetables',
      badges: [],
    },
  ],
  Chicken: [
    {
      id: 'fried-chicken',
      name: 'Hunta Fried Chicken',
      price: 288,
      desc: 'Buttermilk brine, double-fried, honey-garlic glaze',
      badges: ['bestseller'],
    },
    {
      id: 'chicken-inasal',
      name: 'Chicken Inasal',
      price: 268,
      desc: 'Bacolod-style, annatto basting, sinamak',
      badges: ['heritage'],
    },
    {
      id: 'chicken-adobo',
      name: 'Chicken Adobo',
      price: 248,
      desc: 'Soy-vinegar braise, bay leaf, peppercorns',
      badges: ['heritage'],
    },
    {
      id: 'crispy-chicken-sisig',
      name: 'Crispy Chicken Sisig',
      price: 258,
      desc: 'Chopped crispy chicken, onions, chili, calamansi',
      badges: ['musttry'],
    },
  ],
  Pork: [
    {
      id: 'crispy-pata',
      name: 'Crispy Pata',
      price: [898, 1098],
      desc: 'Deep-fried pork knuckle, soy-vinegar dip, achara',
      badges: ['heritage', 'bestseller'],
    },
    {
      id: 'lechon-kawali',
      name: 'Lechon Kawali',
      price: 328,
      desc: 'Boiled-then-fried pork belly, lechon sauce',
      badges: ['heritage'],
    },
    {
      id: 'pork-sisig',
      name: 'Pork Sisig',
      price: 208,
      desc: 'Chopped pork face, liver, onions, chili, calamansi',
      badges: ['heritage', 'bestseller', 'musttry'],
    },
    {
      id: 'grilled-liempo',
      name: 'Grilled Liempo',
      price: 288,
      desc: 'Marinated pork belly, achara, toyomansi',
      badges: ['musttry'],
    },
    {
      id: 'humba',
      name: 'Humba',
      price: 268,
      desc: 'Braised pork belly, fermented black beans, banana blossom',
      badges: ['heritage'],
    },
  ],
  Seafood: [
    {
      id: 'grilled-tuna',
      name: 'Grilled Tuna Belly',
      price: 348,
      desc: 'Soy-calamansi marinade, achara',
      badges: ['bestseller'],
    },
    {
      id: 'fried-tilapia',
      name: 'Fried Tilapia',
      price: 228,
      desc: 'Whole crispy tilapia, sweet-sour sauce',
      badges: ['heritage'],
    },
    {
      id: 'sinigang-na-hipon',
      name: 'Sinigang na Hipon',
      price: 328,
      desc: 'Shrimp, tamarind broth, kangkong, radish, tomato',
      badges: ['heritage'],
    },
    {
      id: 'crispy-calamares',
      name: 'Crispy Calamares',
      price: 248,
      desc: 'Light batter, garlic aioli, lemon',
      badges: [],
    },
    {
      id: 'baked-scallops',
      name: 'Baked Scallops',
      price: 288,
      desc: 'Butter, garlic, cheese, breadcrumbs',
      badges: ['musttry'],
    },
  ],
  Vegetables: [
    {
      id: 'kare-kare',
      name: 'Kare-Kare',
      price: 478,
      desc: 'Oxtail, tripe, peanut sauce, bagoong, eggplant, pechay',
      badges: ['heritage', 'bestseller', 'musttry'],
    },
    {
      id: 'laing',
      name: 'Laing',
      price: 188,
      desc: 'Taro leaves, coconut milk, chili, dried fish',
      badges: ['heritage'],
    },
    {
      id: 'pinakbet',
      name: 'Pinakbet',
      price: 198,
      desc: 'Squash, eggplant, okra, bitter gourd, bagoong',
      badges: ['heritage'],
    },
    {
      id: 'ensaladang-talong',
      name: 'Ensaladang Talong',
      price: 128,
      desc: 'Grilled eggplant, tomato, onion, salted egg',
      badges: [],
    },
    {
      id: 'garlic-green-beans',
      name: 'Garlic Green Beans',
      price: 148,
      desc: 'Sautéed sitaw, garlic, toasted pork bits',
      badges: [],
    },
  ],
  Rice: [
    {
      id: 'java-rice',
      name: 'Java Rice',
      price: 58,
      desc: 'Turmeric fried rice, garlic, spring onions',
      badges: ['heritage'],
    },
    {
      id: 'sinangag',
      name: 'Sinangag',
      price: 48,
      desc: 'Day-old rice, lots of garlic',
      badges: ['heritage'],
    },
    {
      id: 'plain-rice',
      name: 'Steamed Rice',
      price: 38,
      desc: 'Freshly steamed jasmine rice, per cup',
      badges: [],
    },
    {
      id: 'bagoong-rice',
      name: 'Bagoong Fried Rice',
      price: 88,
      desc: 'Fermented shrimp paste, pork, green mango',
      badges: ['musttry'],
    },
  ],
  Dessert: [
    {
      id: 'leche-flan',
      name: 'Leche Flan',
      price: 98,
      desc: 'Rich caramel custard, steamed',
      badges: ['heritage', 'bestseller'],
    },
    {
      id: 'buko-pandan',
      name: 'Buko Pandan',
      price: 88,
      desc: 'Young coconut, pandan jelly, cream, sago',
      badges: ['heritage'],
    },
    {
      id: 'halo-halo',
      name: 'Halo-Halo Special',
      price: 148,
      desc: 'Shaved ice, leche flan, ube, beans, fruits, ice cream',
      badges: ['musttry'],
    },
    {
      id: 'turon',
      name: 'Turon with Ice Cream',
      price: 98,
      desc: 'Saba banana, jackfruit, caramel, vanilla ice cream',
      badges: [],
    },
    {
      id: 'coco-foam',
      name: 'Coco Foam',
      price: 188,
      desc: 'Coconut cold foam, espresso, muscovado syrup',
      badges: ['bestseller', 'musttry'],
    },
  ],
  Drinks: [
    {
      id: 'barako-coffee',
      name: 'Barako Brew',
      price: 88,
      desc: 'Philippine Liberica, hot or iced',
      badges: ['heritage'],
    },
    {
      id: 'spanish-latte',
      name: 'Spanish Latte',
      price: 128,
      desc: 'Espresso, condensed milk, scalded milk',
      badges: ['bestseller'],
    },
    {
      id: 'cold-brew',
      name: 'Cold Brew',
      price: 118,
      desc: '18-hour steep, smooth, low acid',
      badges: [],
    },
    {
      id: 'calamansi-juice',
      name: 'Fresh Calamansi Juice',
      price: 78,
      desc: 'Cold-pressed, honey-sweetened',
      badges: ['heritage'],
    },
    {
      id: 'guyabano-shake',
      name: 'Guyabano Shake',
      price: 108,
      desc: 'Soursop, milk, honey',
      badges: [],
    },
    {
      id: 'tsokolate',
      name: 'Tsokolate Eh',
      price: 98,
      desc: 'Tablea, milk, muscovado, whisked',
      badges: ['heritage', 'musttry'],
    },
  ],
}

export function formatPrice(price) {
  if (Array.isArray(price)) {
    return `${price[0].toLocaleString()}–${price[1].toLocaleString()}`
  }
  return Number(price).toLocaleString()
}

// ---------------------------------------------------------------------------
// Party trays
// ---------------------------------------------------------------------------

export const PARTY_TRAYS = {
  lead: 'Our lutong pamana, scaled for the whole barangay.',
  sizes: {
    small: { label: 'Small', serves: '6–9', multiplier: 1 },
    regular: { label: 'Regular', serves: '10–15', multiplier: 1.75 },
  },
  trays: [
    {
      id: 'crispy-pata',
      name: 'Crispy Pata',
      basePrice: 980,
      desc: 'Deep-fried pork knuckle, soy-vinegar dip, achara',
    },
    {
      id: 'kare-kare',
      name: 'Kare-Kare',
      basePrice: 880,
      desc: 'Oxtail and tripe in peanut sauce, bagoong, vegetables',
    },
    {
      id: 'pork-sisig',
      name: 'Pork Sisig',
      basePrice: 680,
      desc: 'Chopped pork face, liver, onions, chili, calamansi',
    },
    {
      id: 'pansit-canton',
      name: 'Pansit Canton',
      basePrice: 580,
      desc: 'Egg noodles, pork, shrimp, vegetables, calamansi',
    },
    {
      id: 'fried-chicken',
      name: 'Hunta Fried Chicken',
      basePrice: 780,
      desc: 'Buttermilk fried chicken, honey-garlic glaze',
    },
    {
      id: 'grilled-liempo',
      name: 'Grilled Liempo',
      basePrice: 850,
      desc: 'Marinated pork belly, toyomansi, achara',
    },
    {
      id: 'lumpiang-shanghai',
      name: 'Lumpiang Shanghai',
      basePrice: 480,
      desc: 'Pork spring rolls, sweet chili sauce',
    },
    {
      id: 'seafood-platter',
      name: 'Seafood Platter',
      basePrice: 1150,
      desc: 'Grilled tuna, fried tilapia, calamares, garlic shrimp',
    },
  ],
  policy: [
    'Order 1–2 days in advance',
    '50% downpayment confirms your order',
    'Delivery fees apply based on location',
  ],
}

// ---------------------------------------------------------------------------
// Nomad Spirits
// ---------------------------------------------------------------------------

export const NOMAD = {
  instagram: 'https://instagram.com/drink.nomadspirits',
  handle: '@drink.nomadspirits',
  cocktailPrice: 250,
  cocktails: [
    {
      id: 'lambaretto',
      name: 'Lambaretto',
      tags: ['Amaretto', 'Lambanog', 'Calamansi', 'Silky'],
    },
    {
      id: 'love-me',
      name: 'Love Me',
      tags: ['Gin', 'Lychee', 'Rose', 'Citrus'],
    },
    {
      id: 'dill-ty-martini',
      name: 'Dill-ty Martini',
      tags: ['Vodka', 'Dill', 'Pickle', 'Dry'],
    },
    {
      id: 'fizzy-little-secret',
      name: 'Fizzy Little Secret',
      tags: ['Tequila', 'Grapefruit', 'Soda', 'Bright'],
    },
    {
      id: 'delulu',
      name: 'Delulu',
      tags: ['Rum', 'Coconut', 'Pineapple', 'Tropical'],
    },
    {
      id: 'bruh',
      name: 'Bruh',
      tags: ['Whiskey', 'Cold Brew', 'Orange', 'Bold'],
    },
    {
      id: 'iykyk',
      name: 'IYKYK',
      tags: ['Mezcal', 'Chili', 'Cacao', 'Smoky'],
    },
  ],
  beerPromo: {
    title: 'Beer & crackers',
    desc: 'Buy 6 bottles of beer and the house crackers are on us.',
  },
}

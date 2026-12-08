// Hunta content — single source of truth
export const BRAND = {
  name: "HUNTA",
  tagline: "Lutong Pamana, shared at your table.",
  subline: "Heritage home cooking, specialty coffee, party trays, and Nomad Spirits cocktails.",
};

export const CONTACT = {
  // REPLACE with real details
  phone: "+63 9XX XXX XXXX",
  email: "hello@hunta.ph",
  address: "123 Heritage Street, Barangay Poblacion, Manila",
  hours: {
    weekdays: "11:00 AM – 10:00 PM",
    weekends: "9:00 AM – 11:00 PM",
  },
  socials: {
    instagram: "https://instagram.com/hunta.ph",
    facebook: "https://facebook.com/hunta.ph",
  },
  // illustrative map link (replace with real coordinates)
  mapsUrl: "https://maps.google.com/?q=Hunta+Manila",
};

export const NAV_LINKS = [
  { id: "menu", label: "Menu", href: "#menu" },
  { id: "trays", label: "Party Trays", href: "#party-trays" },
  { id: "nomad", label: "Nomad Spirits", href: "#nomad-spirits" },
  { id: "visit", label: "Visit", href: "#footer" },
];

// =========================
// FEATURED
// =========================
export const FEATURED = {
  minukmok: {
    id: "minukmok",
    name: "DIY Minukmok",
    price: 488,
    desc: "Mash ripe saba in a wooden lusong — award-winning heritage merienda.",
    badge: "Award Winner",
    imgKey: "minukmok",
  },
  setMeals: [
    {
      id: "lutong-pamana",
      name: "Lutong Pamana Set",
      price: 1788,
      serves: "5+",
      includes: [
        "Crispy Pata (small)",
        "Kare-Kare",
        "Sisig",
        "Pansit Canton",
        "Steamed Rice (3 cups)",
        "Leche Flan",
      ],
      imgKey: "set-lutong-pamana",
    },
    {
      id: "iya-naman",
      name: "Iya Naman Set",
      price: 3248,
      serves: "8+",
      includes: [
        "Crispy Pata (regular)",
        "Kare-Kare",
        "Sisig",
        "Pansit Canton",
        "Grilled Liempo",
        "Lumpiang Shanghai",
        "Steamed Rice (5 cups)",
        "Leche Flan + Buko Pandan",
      ],
      imgKey: "set-iya-naman",
    },
    {
      id: "boodle-fight",
      name: "Boodle Fight Set",
      price: 2368,
      serves: "6+",
      includes: [
        "Crispy Pata (small)",
        "Sisig",
        "Grilled Liempo",
        "Fried Tilapia",
        "Salted Egg Tomato Salad",
        "Pansit Bihon",
        "Steamed Rice (4 cups)",
        "Fresh Fruits",
      ],
      imgKey: "set-boodle",
    },
  ],
};

// =========================
// MENU
// =========================
// badge types: "heritage" (green house), "bestseller" (orange star), "musttry" (red check)
export const MENU_CATEGORIES = [
  "Appetizers",
  "Pizza",
  "Pasta",
  "Burger",
  "Pansit",
  "Chicken",
  "Pork",
  "Seafood",
  "Vegetables",
  "Rice",
  "Dessert",
  "Drinks",
];

export const MENU_ITEMS = {
  Appetizers: [
    { id: "hunta-nachos", name: "Hunta Nachos", price: 258, desc: "Corn chips, cheese sauce, sisig, jalapeños, salsa", badges: ["bestseller"] },
    { id: "calamares", name: "Calamares", price: 228, desc: "Crispy battered squid, garlic aioli, lemon", badges: [] },
    { id: "lumpiang-shanghai", name: "Lumpiang Shanghai", price: 188, desc: "Pork spring rolls, sweet chili sauce", badges: ["heritage"] },
    { id: "chicharon-bulaklak", name: "Chicharon Bulaklak", price: 248, desc: "Deep-fried pork mesentery, spiced vinegar", badges: ["musttry"] },
    { id: "kinilaw", name: "Kinilaw na Tanigue", price: 288, desc: "Fresh tanigue, vinegar, ginger, chili, coconut cream", badges: ["heritage"] },
    { id: "tokwa-t-baboy", name: "Tokwa't Baboy", price: 168, desc: "Fried tofu, pork ears, soy-vinegar dressing", badges: [] },
  ],
  Pizza: [
    { id: "delino", name: "Delino", price: 748, desc: "Prosciutto, arugula, mozzarella, parmesan, truffle oil", badges: ["bestseller", "musttry"] },
    { id: "margherita", name: "Margherita", price: 548, desc: "San Marzano tomato, fresh mozzarella, basil", badges: ["heritage"] },
    { id: "sisig-pizza", name: "Sisig Pizza", price: 648, desc: "Crispy sisig, mozzarella, calamansi crema, chicharon", badges: ["musttry"] },
    { id: "four-cheese", name: "Quattro Formaggi", price: 628, desc: "Mozzarella, gorgonzola, parmesan, cream cheese", badges: [] },
  ],
  Pasta: [
    { id: "carbonara", name: "Carbonara", price: 348, desc: "Guanciale, egg yolk, pecorino, black pepper", badges: ["heritage"] },
    { id: "pesto-chicken", name: "Pesto Chicken Pasta", price: 328, desc: "Grilled chicken, basil pesto, pine nuts, parmesan", badges: [] },
    { id: "seafood-marinara", name: "Seafood Marinara", price: 388, desc: "Shrimp, mussels, squid, tomato-garlic sauce", badges: ["bestseller"] },
    { id: "creamy-truffle", name: "Creamy Truffle Mushroom", price: 368, desc: "Mixed mushrooms, truffle cream, parmesan", badges: ["musttry"] },
  ],
  Burger: [
    { id: "hunta-burger", name: "Hunta Burger", price: 298, desc: "Angus beef, cheddar, caramelized onions, special sauce", badges: ["bestseller"] },
    { id: "crispy-chicken-burger", name: "Crispy Chicken Burger", price: 268, desc: "Buttermilk fried chicken, slaw, honey-chipotle", badges: [] },
    { id: "longganisa-burger", name: "Longganisa Burger", price: 278, desc: "Vigan longganisa patty, fried egg, garlic aioli", badges: ["heritage", "musttry"] },
    { id: "portobello-burger", name: "Portobello Burger (V)", price: 258, desc: "Grilled portobello, halloumi, roasted peppers", badges: [] },
  ],
  Pansit: [
    { id: "pansit-canton", name: "Pansit Canton", price: 248, desc: "Egg noodles, pork, shrimp, vegetables, calamansi", badges: ["heritage", "bestseller"] },
    { id: "pansit-bihon", name: "Pansit Bihon", price: 228, desc: "Rice noodles, chicken, pork, vegetables", badges: ["heritage"] },
    { id: "pansit-malabon", name: "Pansit Malabon", price: 288, desc: "Thick rice noodles, shrimp sauce, chicharon, eggs", badges: ["musttry"] },
    { id: "sotanghon", name: "Sotanghon Guisado", price: 238, desc: "Glass noodles, chicken, wood ear, vegetables", badges: [] },
  ],
  Chicken: [
    { id: "fried-chicken", name: "Hunta Fried Chicken", price: 288, desc: "Buttermilk brine, double-fried, honey-garlic glaze", badges: ["bestseller"] },
    { id: "chicken-inasal", name: "Chicken Inasal", price: 268, desc: "Bacolod-style, annatto basting, sinamak", badges: ["heritage"] },
    { id: "chicken-adobo", name: "Chicken Adobo", price: 248, desc: "Soy-vinegar braise, bay leaf, peppercorns", badges: ["heritage"] },
    { id: "crispy-chicken-sisig", name: "Crispy Chicken Sisig", price: 258, desc: "Chopped crispy chicken, onions, chili, calamansi", badges: ["musttry"] },
  ],
  Pork: [
    { id: "crispy-pata-small", name: "Crispy Pata (Small)", price: 898, desc: "Deep-fried pork knuckle, soy-vinegar dip", badges: ["heritage", "bestseller"] },
    { id: "crispy-pata-regular", name: "Crispy Pata (Regular)", price: 1098, desc: "Deep-fried pork knuckle, soy-vinegar dip", badges: ["heritage", "bestseller"] },
    { id: "lechon-kawali", name: "Lechon Kawali", price: 328, desc: "Boiled-then-fried pork belly, lechon sauce", badges: ["heritage"] },
    { id: "pork-sisig", name: "Pork Sisig", price: 208, desc: "Chopped pork face, liver, onions, chili, calamansi", badges: ["heritage", "bestseller", "musttry"] },
    { id: "grilled-liempo", name: "Grilled Liempo", price: 288, desc: "Marinated pork belly, achara, toyomansi", badges: ["musttry"] },
    { id: "humba", name: "Humba", price: 268, desc: "Braised pork belly, fermented black beans, banana blossom", badges: ["heritage"] },
  ],
  Seafood: [
    { id: "grilled-tuna", name: "Grilled Tuna Belly", price: 348, desc: "Soy-calamansi marinade, achara", badges: ["bestseller"] },
    { id: "fried-tilapia", name: "Fried Tilapia", price: 228, desc: "Whole crispy tilapia, sweet-sour sauce", badges: ["heritage"] },
    { id: "sinigang-na-hipon", name: "Sinigang na Hipon", price: 328, desc: "Shrimp, tamarind broth, kangkong, radish, tomato", badges: ["heritage"] },
    { id: "crispy-calamares", name: "Crispy Calamares", price: 248, desc: "Light batter, garlic aioli, lemon", badges: [] },
    { id: "baked-scallops", name: "Baked Scallops", price: 288, desc: "Butter, garlic, cheese, breadcrumbs", badges: ["musttry"] },
  ],
  Vegetables: [
    { id: "kare-kare", name: "Kare-Kare", price: 478, desc: "Oxtail, tripe, peanut sauce, bagoong, eggplant, pechay", badges: ["heritage", "bestseller", "musttry"] },
    { id: "laing", name: "Laing", price: 188, desc: "Taro leaves, coconut milk, chili, dried fish", badges: ["heritage"] },
    { id: "pinakbet", name: "Pinakbet", price: 198, desc: "Squash, eggplant, okra, bitter gourd, bagoong", badges: ["heritage"] },
    { id: "ensaladang-talong", name: "Ensaladang Talong", price: 128, desc: "Grilled eggplant, tomato, onion, salted egg", badges: [] },
    { id: "garlic-green-beans", name: "Garlic Green Beans", price: 148, desc: "Sautéed sitaw, garlic, toasted pork bits", badges: [] },
  ],
  Rice: [
    { id: "java-rice", name: "Java Rice", price: 58, desc: "Turmeric fried rice, garlic, spring onions", badges: ["heritage"] },
    { id: "sinangag", name: "Sinangag (Garlic Rice)", price: 48, desc: "Day-old rice, lots of garlic", badges: ["heritage"] },
    { id: "plain-rice", name: "Plain Steamed Rice", price: 38, desc: "Freshly steamed jasmine rice per cup", badges: [] },
    { id: "bagoong-rice", name: "Bagoong Fried Rice", price: 88, desc: "Fermented shrimp paste, pork, green mango", badges: ["musttry"] },
  ],
  Dessert: [
    { id: "leche-flan", name: "Leche Flan", price: 98, desc: "Rich caramel custard, steamed", badges: ["heritage", "bestseller"] },
    { id: "buko-pandan", name: "Buko Pandan", price: 88, desc: "Young coconut, pandan jelly, cream, sago", badges: ["heritage"] },
    { id: "halo-halo", name: "Halo-Halo Special", price: 148, desc: "Shaved ice, leche flan, ube, beans, fruits, ice cream", badges: ["musttry"] },
    { id: "turon", name: "Turon with Ice Cream", price: 98, desc: "Saba banana, jackfruit, spring roll wrapper, caramel", badges: [] },
    { id: "coco-foam", name: "Coco Foam", price: 188, desc: "Coconut cold foam, espresso, muscovado syrup", badges: ["bestseller", "musttry"] },
  ],
  Drinks: [
    { id: "barako-coffee", name: "Barako Brew", price: 88, desc: "Philippine Liberica, hot or iced", badges: ["heritage"] },
    { id: "spanish-latte", name: "Spanish Latte", price: 128, desc: "Espresso, condensed milk, scalded milk", badges: ["bestseller"] },
    { id: "cold-brew", name: "Cold Brew", price: 118, desc: "18-hour steep, smooth, low acid", badges: [] },
    { id: "calamansi-juice", name: "Fresh Calamansi Juice", price: 78, desc: "Cold-pressed, honey-sweetened", badges: ["heritage"] },
    { id: "guyabano-shake", name: "Guyabano Shake", price: 108, desc: "Soursop, milk, honey", badges: [] },
    { id: "tsokolate", name: "Tsokolate Eh", price: 98, desc: "Tablea, milk, muscovado, whisked", badges: ["heritage", "musttry"] },
  ],
};

// =========================
// PARTY TRAYS
// =========================
// Illustrative prices — REPLACE with real rates
export const PARTY_TRAYS = {
  small: { label: "Small", serves: "6–9", multiplier: 1.0 },
  regular: { label: "Regular", serves: "10–15", multiplier: 1.75 },
  trays: [
    {
      id: "crispy-pata",
      name: "Crispy Pata",
      basePrice: 900,
      desc: "Deep-fried pork knuckle, soy-vinegar dip, achara",
      imgKey: "tray-crispy-pata",
    },
    {
      id: "lechon-kawali",
      name: "Lechon Kawali",
      basePrice: 700,
      desc: "Crispy pork belly cubes, lechon sauce, atchara",
      imgKey: "tray-lechon-kawali",
    },
    {
      id: "kare-kare",
      name: "Kare-Kare",
      basePrice: 850,
      desc: "Oxtail & tripe in peanut sauce, bagoong, vegetables",
      imgKey: "tray-kare-kare",
    },
    {
      id: "sisig",
      name: "Pork Sisig",
      basePrice: 650,
      desc: "Chopped pork face, liver, onions, chili, calamansi, egg",
      imgKey: "tray-sisig",
    },
    {
      id: "pansit-canton",
      name: "Pansit Canton",
      basePrice: 550,
      desc: "Egg noodles, pork, shrimp, vegetables, calamansi",
      imgKey: "tray-pansit",
    },
    {
      id: "fried-chicken",
      name: "Hunta Fried Chicken",
      basePrice: 750,
      desc: "Buttermilk fried chicken, honey-garlic glaze",
      imgKey: "tray-fried-chicken",
    },
    {
      id: "lumpiang-shanghai",
      name: "Lumpiang Shanghai",
      basePrice: 450,
      desc: "Pork spring rolls (50 pcs), sweet chili sauce",
      imgKey: "tray-lumpia",
    },
    {
      id: "grilled-liempo",
      name: "Grilled Liempo",
      basePrice: 800,
      desc: "Marinated pork belly, toyomansi, achara",
      imgKey: "tray-liempo",
    },
    {
      id: "seafood-platter",
      name: "Seafood Platter",
      basePrice: 1100,
      desc: "Grilled tuna, fried tilapia, calamares, garlic shrimp",
      imgKey: "tray-seafood",
    },
    {
      id: "vegetable-medley",
      name: "Vegetable Medley",
      basePrice: 480,
      desc: "Pinakbet, laing, garlic green beans, ensaladang talong",
      imgKey: "tray-veggies",
    },
    {
      id: "rice-tray",
      name: "Java Rice Tray",
      basePrice: 280,
      desc: "Turmeric fried rice, garlic, spring onions (serves 15)",
      imgKey: "tray-rice",
    },
    {
      id: "dessert-tray",
      name: "Dessert Sampler",
      basePrice: 600,
      desc: "Leche flan, buko pandan, turon, fresh fruits",
      imgKey: "tray-dessert",
    },
  ],
  policy: [
    "Order 1–2 days in advance",
    "50% downpayment required to confirm",
    "Delivery fees apply based on location",
    "Free delivery within 5km for orders ₱3,000+",
  ],
};

// =========================
// NOMAD SPIRITS
// =========================
export const NOMAD = {
  instagram: "https://instagram.com/drink.nomadspirits",
  handle: "@drink.nomadspirits",
  cocktailPrice: 250,
  cocktails: [
    { id: "lambaretto", name: "Lambaretto", tags: ["Amaretto", "Lambanog", "Citrus", "Silky"] },
    { id: "love-me", name: "Love Me", tags: ["Gin", "Lychee", "Rose", "Floral"] },
    { id: "dill-ty-martini", name: "Dill-ty Martini", tags: ["Vodka", "Dill", "Pickle Brine", "Savory"] },
    { id: "fizzy-little-secret", name: "Fizzy Little Secret", tags: ["Tequila", "Grapefruit", "Soda", "Bright"] },
    { id: "delulu", name: "Delulu", tags: ["Rum", "Coconut", "Pineapple", "Tropical"] },
    { id: "bruh", name: "Bruh", tags: ["Whiskey", "Coffee", "Orange", "Bold"] },
    { id: "iykyk", name: "IYKYK", tags: ["Mezcal", "Chili", "Chocolate", "Mysterious"] },
  ],
  beerPromo: {
    title: "Beer Bucket Promo",
    desc: "Buy 6 bottles, get free chicharon crackers",
    price: "₱650 / bucket",
  },
};
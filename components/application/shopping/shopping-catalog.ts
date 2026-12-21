/**
 * The 32 products behind the eight new Shopping formats.
 *
 * Split from the older `shop-data.ts` on purpose. That file carries the demo
 * catalogue for the eleven formats already on the page; this one carries a
 * broader, deliberately mixed set — kitchen, home, carry, tech, personal — so a
 * grid of four tiles in the same family never repeats a category and the
 * density of a shelf rail is realistic.
 *
 * Art is a Seedream 5.5 render on a white field, one per product, written by
 * `scripts/generate-shopping-art.mjs` to `/products/gen/<slug>.webp`. Every card
 * paints that photo into a white well in both themes: a cut-out on a token
 * surface would show a seam where the render's white meets the page.
 */

export type ShoppingProduct = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: "Kitchen" | "Home" | "Desk" | "Tech" | "Carry" | "Personal";
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  stock: number;
  ships: string;
  sku: string;
  /** Rendered by Seedream; the only image a tile needs. */
  image: string;
  blurb: string;
  /** One line of substance, for the formats that show a spec rather than a blurb. */
  detail: string;
  badge?: string;
  colors?: { id: string; label: string; swatch: string }[];
  /** Three short spec pairs, for the detail and comparison formats. */
  specs: [string, string][];
};

const image = (slug: string) => `/products/gen/${slug}.webp`;

const SWATCH = {
  ink: "var(--color-chart-1)",
  clay: "var(--color-chart-3)",
  moss: "var(--color-chart-2)",
  sky: "var(--color-chart-4)",
  sand: "var(--color-chart-5)",
} as const;

const P = (item: Omit<ShoppingProduct, "image">): ShoppingProduct => ({
  ...item,
  image: image(item.slug),
});

/* Kitchen and table ------------------------------------------------------- */

const KETTLE = P({
  id: "kettle",
  slug: "pour-over-kettle",
  name: "Gooseneck Pour-Over Kettle",
  brand: "Hearth",
  category: "Kitchen",
  price: 95,
  rating: 4.8,
  reviews: 3184,
  stock: 41,
  ships: "Ships today",
  sku: "KIT-HEA-STG-001",
  blurb: "A counterweighted handle and a 1 ml/s spout, so the pour is the only variable.",
  detail: "1 L · Stainless steel · Stovetop and induction",
  badge: "Staff pick",
  colors: [
    { id: "steel", label: "Steel", swatch: SWATCH.sky },
    { id: "black", label: "Matte black", swatch: SWATCH.ink },
  ],
  specs: [
    ["Capacity", "1 L"],
    ["Body", "18/8 stainless"],
    ["Base", "Induction ready"],
  ],
});

const PLATE = P({
  id: "plate",
  slug: "stoneware-plate",
  name: "Speckled Stoneware Dinner Plate",
  brand: "Kiln Works",
  category: "Kitchen",
  price: 28,
  compareAt: 34,
  rating: 4.6,
  reviews: 912,
  stock: 120,
  ships: "Ships today",
  sku: "KIT-KIL-SPE-002",
  blurb: "Hand-glazed, so no two rims break the same way.",
  detail: "27 cm · Dishwasher safe · Oven to 220 °C",
  specs: [
    ["Diameter", "27 cm"],
    ["Glaze", "Hand applied"],
    ["Oven safe", "220 °C"],
  ],
});

const BOARD = P({
  id: "board",
  slug: "cutting-board",
  name: "End-Grain Cutting Board",
  brand: "Grainline",
  category: "Kitchen",
  price: 139,
  rating: 4.9,
  reviews: 2401,
  stock: 8,
  ships: "Ships in 2 days",
  sku: "KIT-GRA-END-003",
  blurb: "End grain closes over the knife instead of scarring, which is why it lasts decades.",
  detail: "45 × 30 cm · Hard maple · Juice groove",
  specs: [
    ["Size", "45 × 30 cm"],
    ["Timber", "Hard maple"],
    ["Weight", "4.1 kg"],
  ],
});

const CUPS = P({
  id: "cups",
  slug: "measuring-cups",
  name: "Copper Measuring Cup Set",
  brand: "Casa",
  category: "Kitchen",
  price: 62,
  compareAt: 78,
  rating: 4.3,
  reviews: 764,
  stock: 34,
  ships: "Ships today",
  sku: "KIT-CAS-COP-004",
  blurb: "Nests to a single cup, and the copper reads at a glance which one you picked up.",
  detail: "4 sizes · Hand wash · Brass handles",
  badge: "New",
  specs: [
    ["Pieces", "4"],
    ["Range", "60–240 ml"],
    ["Finish", "Polished copper"],
  ],
});

const SKILLET = P({
  id: "skillet",
  slug: "cast-iron-skillet",
  name: "Seasoned Cast Iron Skillet",
  brand: "Hearth",
  category: "Kitchen",
  price: 45,
  rating: 4.7,
  reviews: 18932,
  stock: 210,
  ships: "Ships today",
  sku: "KIT-HEA-CAS-005",
  blurb: "The one pan that gets better every time you use it badly.",
  detail: "30 cm · Pre-seasoned · Oven and campfire",
  specs: [
    ["Diameter", "30 cm"],
    ["Weight", "3.6 kg"],
    ["Seasoning", "Vegetable oil"],
  ],
});

const CONTAINERS = P({
  id: "containers",
  slug: "glass-containers",
  name: "Glass Storage Containers, Set of 2",
  brand: "Casa",
  category: "Kitchen",
  price: 34,
  compareAt: 42,
  rating: 4.5,
  reviews: 1287,
  stock: 66,
  ships: "Ships today",
  sku: "KIT-CAS-GLA-006",
  blurb: "Borosilicate base, bamboo lid, and no plastic gasket to go mouldy.",
  detail: "0.75 L + 1.2 L · Microwave safe base",
  specs: [
    ["Volumes", "0.75 L, 1.2 L"],
    ["Base", "Borosilicate"],
    ["Lid", "Bamboo"],
  ],
});

const MUG = P({
  id: "mug",
  slug: "enamel-mug",
  name: "Enamel Camping Mug",
  brand: "Trailhead",
  category: "Kitchen",
  price: 14,
  rating: 4.2,
  reviews: 3310,
  stock: 0,
  ships: "Back in 3 weeks",
  sku: "KIT-TRA-ENA-007",
  blurb: "Vitreous enamel over steel: lighter than ceramic, and it survives a drop on rock.",
  detail: "350 ml · Rolled rim · Not microwavable",
  specs: [
    ["Capacity", "350 ml"],
    ["Body", "Enamelled steel"],
    ["Microwave", "No"],
  ],
});

const MORTAR = P({
  id: "mortar",
  slug: "mortar-pestle",
  name: "Marble Mortar and Pestle",
  brand: "Casa",
  category: "Kitchen",
  price: 58,
  rating: 4.4,
  reviews: 508,
  stock: 19,
  ships: "Ships in 2 days",
  sku: "KIT-CAS-MAR-008",
  blurb: "Heavy enough to stay put with one hand while the other works.",
  detail: "18 cm · Carrara marble · 2.9 kg",
  specs: [
    ["Diameter", "18 cm"],
    ["Stone", "Carrara marble"],
    ["Weight", "2.9 kg"],
  ],
});

/* Home -------------------------------------------------------------------- */

const THROW = P({
  id: "throw",
  slug: "linen-throw",
  name: "Washed Linen Throw",
  brand: "Studio Oak",
  category: "Home",
  price: 118,
  compareAt: 140,
  rating: 4.7,
  reviews: 1462,
  stock: 27,
  ships: "Ships today",
  sku: "HOM-STO-LIN-009",
  blurb: "Stone-washed so it arrives soft instead of needing a year of Sundays.",
  detail: "130 × 170 cm · 100% linen · Machine wash",
  colors: [
    { id: "oat", label: "Oatmeal", swatch: SWATCH.sand },
    { id: "clay", label: "Clay", swatch: SWATCH.clay },
    { id: "moss", label: "Moss", swatch: SWATCH.moss },
  ],
  specs: [
    ["Size", "130 × 170 cm"],
    ["Fibre", "European flax"],
    ["Weight", "340 g/m²"],
  ],
});

const BRASS = P({
  id: "brass",
  slug: "brass-lamp",
  name: "Brushed Brass Table Lamp",
  brand: "Lumen",
  category: "Home",
  price: 189,
  rating: 4.5,
  reviews: 386,
  stock: 14,
  ships: "Ships in 3 days",
  sku: "HOM-LUM-BRA-010",
  blurb: "Opal glass over a dimmable warm LED, so it lights a table and not a room.",
  detail: "H 34 cm · 2700 K · Inline dimmer",
  badge: "Editor's pick",
  specs: [
    ["Height", "34 cm"],
    ["Colour temp", "2700 K"],
    ["Bulb", "Integrated LED"],
  ],
});

const BASKET = P({
  id: "basket",
  slug: "rattan-basket",
  name: "Woven Rattan Basket",
  brand: "Casa",
  category: "Home",
  price: 72,
  rating: 4.1,
  reviews: 640,
  stock: 45,
  ships: "Ships today",
  sku: "HOM-CAS-RAT-011",
  blurb: "Hand-woven with leather handles that fold flat when it is not in use.",
  detail: "Ø 38 cm · Natural rattan · Leather grips",
  specs: [
    ["Diameter", "38 cm"],
    ["Height", "30 cm"],
    ["Handles", "Vegetable-tanned leather"],
  ],
});

const CANDLE = P({
  id: "candle",
  slug: "amber-candle",
  name: "Cedar and Vetiver Candle",
  brand: "Nomad",
  category: "Home",
  price: 46,
  compareAt: 55,
  rating: 4.6,
  reviews: 2298,
  stock: 3,
  ships: "Ships today",
  sku: "HOM-NOM-CED-012",
  blurb: "Coconut wax and a wooden wick, so it crackles instead of smelling of paraffin.",
  detail: "220 g · 55 hour burn · Reusable jar",
  specs: [
    ["Weight", "220 g"],
    ["Burn time", "55 h"],
    ["Wick", "Wood"],
  ],
});

/* Desk -------------------------------------------------------------------- */

const MAT = P({
  id: "mat",
  slug: "felt-desk-mat",
  name: "Merino Felt Desk Mat",
  brand: "Grainline",
  category: "Desk",
  price: 85,
  rating: 4.4,
  reviews: 1130,
  stock: 0,
  ships: "Back in 2 weeks",
  sku: "DSK-GRA-MER-013",
  blurb: "Felt absorbs the tap of a keyboard without swallowing a mouse's tracking.",
  detail: "90 × 40 cm · 3 mm merino · Stitched edge",
  specs: [
    ["Size", "90 × 40 cm"],
    ["Thickness", "3 mm"],
    ["Fibre", "Merino wool"],
  ],
});

const ORGANISER = P({
  id: "organiser",
  slug: "walnut-organiser",
  name: "Walnut Desk Organiser",
  brand: "Grainline",
  category: "Desk",
  price: 165,
  rating: 4.8,
  reviews: 494,
  stock: 11,
  ships: "Ships in 2 days",
  sku: "DSK-GRA-WAL-014",
  blurb: "One slab, milled once, so the grain runs unbroken across both wells.",
  detail: "Solid walnut · Pen tray · Phone slot",
  badge: "Bestseller",
  specs: [
    ["Timber", "American walnut"],
    ["Length", "32 cm"],
    ["Finish", "Natural oil"],
  ],
});

const TREES = P({
  id: "trees",
  slug: "shoe-trees",
  name: "Cedar Shoe Trees",
  brand: "Cobbler and Sons",
  category: "Desk",
  price: 39,
  rating: 4.3,
  reviews: 874,
  stock: 62,
  ships: "Ships today",
  sku: "DSK-COB-CED-015",
  blurb: "Cedar pulls moisture out overnight and holds the shape the leather set in.",
  detail: "EU 40–46 · Aromatic cedar · Brass knob",
  specs: [
    ["Timber", "Aromatic cedar"],
    ["Sizes", "EU 40–46"],
    ["Pair", "Split toe"],
  ],
});

const SPOONS = P({
  id: "spoons",
  slug: "olive-spoons",
  name: "Olive Wood Spoon Set",
  brand: "Hearth",
  category: "Desk",
  price: 24,
  compareAt: 30,
  rating: 4.5,
  reviews: 1520,
  stock: 88,
  ships: "Ships today",
  sku: "DSK-HEA-OLI-016",
  blurb: "Hard enough for a cast iron pan, soft enough not to scratch it.",
  detail: "2 pieces · 30 cm · Hand oiled",
  specs: [
    ["Pieces", "2"],
    ["Length", "30 cm"],
    ["Finish", "Food-safe oil"],
  ],
});

/* Tech -------------------------------------------------------------------- */

const EARBUDS = P({
  id: "earbuds",
  slug: "earbuds-case",
  name: "Wireless Earbuds, Gen 3",
  brand: "Nomad",
  category: "Tech",
  price: 129,
  compareAt: 159,
  rating: 4.4,
  reviews: 8214,
  stock: 76,
  ships: "Ships today",
  sku: "TEC-NOM-EAR-017",
  blurb: "Six hours a charge, eighteen with the case, and a lid that closes with one hand.",
  detail: "ANC · USB-C · 18 h total",
  badge: "Bestseller",
  specs: [
    ["Battery", "6 h + 12 h"],
    ["Charging", "USB-C"],
    ["Rating", "IPX4"],
  ],
});

const STAND = P({
  id: "stand",
  slug: "laptop-stand",
  name: "Aluminium Laptop Stand",
  brand: "Lumen",
  category: "Tech",
  price: 79,
  rating: 4.2,
  reviews: 2650,
  stock: 39,
  ships: "Ships today",
  sku: "TEC-LUM-ALU-018",
  blurb: "Folds to a 2 cm bar, opens to six fixed heights, and holds 20 kg without a wobble.",
  detail: "Fits 11–17 in · Anodised aluminium",
  specs: [
    ["Range", "6 heights"],
    ["Load", "20 kg"],
    ["Folded", "2 cm"],
  ],
});

const KEYBOARD = P({
  id: "keyboard",
  slug: "mech-keyboard",
  name: "65% Mechanical Keyboard",
  brand: "Keyform",
  category: "Tech",
  price: 149,
  rating: 4.8,
  reviews: 4102,
  stock: 5,
  ships: "Ships in 2 days",
  sku: "TEC-KEY-65P-019",
  blurb: "Hot-swap sockets and a gasket mount, so the sound is the only thing you cannot change later.",
  detail: "65% · Hot-swap · Bluetooth + USB-C",
  badge: "New",
  colors: [
    { id: "cream", label: "Cream", swatch: SWATCH.sand },
    { id: "ink", label: "Ink", swatch: SWATCH.ink },
  ],
  specs: [
    ["Layout", "65%"],
    ["Mount", "Gasket"],
    ["Connect", "BT 5.1 + USB-C"],
  ],
});

const SPEAKER = P({
  id: "speaker",
  slug: "portable-speaker",
  name: "Portable Bluetooth Speaker",
  brand: "Nomad",
  category: "Tech",
  price: 199,
  compareAt: 249,
  rating: 4.6,
  reviews: 1376,
  stock: 23,
  ships: "Ships today",
  sku: "TEC-NOM-POR-020",
  blurb: "A fabric grille over a metal cage, so it can ride in a pannier and still sound upright.",
  detail: "24 h battery · IP67 · USB-C",
  specs: [
    ["Battery", "24 h"],
    ["Rating", "IP67"],
    ["Weight", "630 g"],
  ],
});

/* Carry ------------------------------------------------------------------- */

const WALLET = P({
  id: "wallet",
  slug: "leather-wallet",
  name: "Bifold Wallet, Tan Leather",
  brand: "Fieldnote",
  category: "Carry",
  price: 89,
  rating: 4.5,
  reviews: 5310,
  stock: 54,
  ships: "Ships today",
  sku: "CAR-FIE-BIF-021",
  blurb: "Vegetable-tanned leather that darkens where you hold it, and six cards that stay put.",
  detail: "6 cards · 9.5 cm · RFID lining",
  specs: [
    ["Capacity", "6 cards"],
    ["Leather", "Vegetable tanned"],
    ["Width", "9.5 cm"],
  ],
});

const BACKPACK = P({
  id: "backpack",
  slug: "canvas-backpack",
  name: "Waxed Canvas Backpack",
  brand: "Trailhead",
  category: "Carry",
  price: 175,
  compareAt: 210,
  rating: 4.7,
  reviews: 2940,
  stock: 17,
  ships: "Ships in 2 days",
  sku: "CAR-TRA-WAX-022",
  blurb: "Waxed canvas takes a scuff and keeps the rain out; leather straps take the load.",
  detail: "20 L · 15 in laptop · Wax re-treatable",
  badge: "Staff pick",
  specs: [
    ["Volume", "20 L"],
    ["Laptop", "Up to 15 in"],
    ["Fabric", "Waxed G-1000"],
  ],
});

const TOTE = P({
  id: "tote",
  slug: "cotton-tote",
  name: "Heavy Canvas Tote",
  brand: "Fieldnote",
  category: "Carry",
  price: 22,
  rating: 4.3,
  reviews: 8840,
  stock: 300,
  ships: "Ships today",
  sku: "CAR-FIE-HEA-023",
  blurb: "12 oz cotton, flat bottom, handles long enough to go over a shoulder with a coat on.",
  detail: "12 oz cotton · 40 × 36 cm · Machine wash",
  colors: [
    { id: "natural", label: "Natural", swatch: SWATCH.sand },
    { id: "ink", label: "Ink", swatch: SWATCH.ink },
  ],
  specs: [
    ["Size", "40 × 36 cm"],
    ["Fabric", "12 oz cotton"],
    ["Handle", "60 cm"],
  ],
});

const BOTTLE = P({
  id: "bottle",
  slug: "hiking-bottle",
  name: "Insulated Hiking Bottle",
  brand: "Trailhead",
  category: "Carry",
  price: 49,
  compareAt: 59,
  rating: 4.6,
  reviews: 7310,
  stock: 92,
  ships: "Ships today",
  sku: "CAR-TRA-INS-024",
  blurb: "Double wall and a wide mouth, so ice survives a day in a warm pack.",
  detail: "750 ml · 24 h cold · Powder coat",
  specs: [
    ["Volume", "750 ml"],
    ["Cold", "24 h"],
    ["Mouth", "Wide"],
  ],
});

const THERMOS = P({
  id: "thermos",
  slug: "thermos",
  name: "Vacuum Thermos, 1 L",
  brand: "Trailhead",
  category: "Carry",
  price: 68,
  rating: 4.9,
  reviews: 4620,
  stock: 0,
  ships: "Back in 1 week",
  sku: "CAR-TRA-VAC-025",
  blurb: "The lid doubles as a cup and the pour spout does not drip on a desk.",
  detail: "1 L · 12 h hot · Cup lid",
  specs: [
    ["Volume", "1 L"],
    ["Hot", "12 h"],
    ["Lid", "Cup and spout"],
  ],
});

/* Personal ---------------------------------------------------------------- */

const BEANIE = P({
  id: "beanie",
  slug: "merino-beanie",
  name: "Ribbed Merino Beanie",
  brand: "Northknit",
  category: "Personal",
  price: 45,
  rating: 4.6,
  reviews: 1980,
  stock: 130,
  ships: "Ships today",
  sku: "PER-NKT-RIB-026",
  blurb: "Fine-gauge merino, so it is warm without the itch and thin enough under a hood.",
  detail: "100% merino · One size · Machine wash",
  colors: [
    { id: "rust", label: "Rust", swatch: SWATCH.clay },
    { id: "ink", label: "Ink", swatch: SWATCH.ink },
    { id: "moss", label: "Moss", swatch: SWATCH.moss },
  ],
  specs: [
    ["Fibre", "Merino 19.5 µ"],
    ["Size", "One size"],
    ["Wash", "30 °C wool cycle"],
  ],
});

const SOCKS = P({
  id: "socks",
  slug: "wool-socks",
  name: "Merino Crew Socks, 3 Pack",
  brand: "Northknit",
  category: "Personal",
  price: 54,
  compareAt: 66,
  rating: 4.8,
  reviews: 6120,
  stock: 74,
  ships: "Ships today",
  sku: "PER-NKT-MER-027",
  blurb: "Cushioned under the heel, ribbed at the cuff, and guaranteed for life.",
  detail: "3 pairs · Merino blend · Unconditional warranty",
  badge: "Lifetime warranty",
  specs: [
    ["Pairs", "3"],
    ["Fibre", "Merino blend"],
    ["Warranty", "Lifetime"],
  ],
});

const MASK = P({
  id: "mask",
  slug: "silk-mask",
  name: "Mulberry Silk Sleep Mask",
  brand: "Velvet Touch",
  category: "Personal",
  price: 39,
  rating: 4.2,
  reviews: 2710,
  stock: 41,
  ships: "Ships today",
  sku: "PER-VEL-MUL-028",
  blurb: "22 momme silk on both sides, and a band thin enough not to leave a crease.",
  detail: "22 momme · Silk both sides · Hand wash",
  specs: [
    ["Silk", "22 momme"],
    ["Lining", "Silk"],
    ["Band", "1 cm elastic"],
  ],
});

const BRUSH = P({
  id: "brush",
  slug: "hair-brush",
  name: "Beechwood Hair Brush",
  brand: "Velvet Touch",
  category: "Personal",
  price: 32,
  rating: 4.4,
  reviews: 1590,
  stock: 88,
  ships: "Ships today",
  sku: "PER-VEL-BEE-029",
  blurb: "Boar bristle carries oil down the shaft, which is the whole trick.",
  detail: "Beech body · Boar bristle · 20 cm",
  specs: [
    ["Body", "FSC beech"],
    ["Bristle", "Natural boar"],
    ["Length", "20 cm"],
  ],
});

const TAMPER = P({
  id: "tamper",
  slug: "espresso-tamper",
  name: "Espresso Tamper, 58 mm",
  brand: "Hearth",
  category: "Personal",
  price: 65,
  compareAt: 79,
  rating: 4.7,
  reviews: 940,
  stock: 26,
  ships: "Ships in 2 days",
  sku: "PER-HEA-ESP-030",
  blurb: "A flat, machined face at exactly 58 mm, because 0.4 mm of slop shows in the cup.",
  detail: "58.5 mm · 304 steel · Walnut handle",
  specs: [
    ["Diameter", "58.5 mm"],
    ["Base", "304 stainless"],
    ["Handle", "Walnut"],
  ],
});

const CARAFE = P({
  id: "carafe",
  slug: "water-carafe",
  name: "Glass Water Carafe",
  brand: "Lumen",
  category: "Personal",
  price: 42,
  rating: 4.1,
  reviews: 812,
  stock: 58,
  ships: "Ships today",
  sku: "PER-LUM-GLA-031",
  blurb: "The tumbler is the lid. Fewer parts, and nothing to lose in a cupboard.",
  detail: "1 L · Borosilicate · Tumbler lid",
  specs: [
    ["Volume", "1 L"],
    ["Glass", "Borosilicate"],
    ["Lid", "300 ml tumbler"],
  ],
});

const SPORK = P({
  id: "spork",
  slug: "titanium-spork",
  name: "Titanium Folding Spork",
  brand: "Trailhead",
  category: "Personal",
  price: 18,
  rating: 4.5,
  reviews: 3402,
  stock: 145,
  ships: "Ships today",
  sku: "PER-TRA-TIT-032",
  blurb: "16 g, folds to a lighter's length, and does not taste of metal.",
  detail: "16 g · Titanium · Folding",
  specs: [
    ["Weight", "16 g"],
    ["Metal", "Grade 1 titanium"],
    ["Length", "17 cm open"],
  ],
});

export const shoppingCatalogue: ShoppingProduct[] = [
  KETTLE, PLATE, BOARD, CUPS, SKILLET, CONTAINERS, MUG, MORTAR,
  THROW, BRASS, BASKET, CANDLE,
  MAT, ORGANISER, TREES, SPOONS,
  EARBUDS, STAND, KEYBOARD, SPEAKER,
  WALLET, BACKPACK, TOTE, BOTTLE, THERMOS,
  BEANIE, SOCKS, MASK, BRUSH, TAMPER, CARAFE, SPORK,
];

/**
 * Written out rather than derived, for the same reason `shop-data.ts` does it:
 * `Object.fromEntries` erases the keys, so a typo in a section would compile and
 * then crash at prerender.
 */
export const item = {
  kettle: KETTLE,
  plate: PLATE,
  board: BOARD,
  cups: CUPS,
  skillet: SKILLET,
  containers: CONTAINERS,
  mug: MUG,
  mortar: MORTAR,
  throw: THROW,
  brass: BRASS,
  basket: BASKET,
  candle: CANDLE,
  mat: MAT,
  organiser: ORGANISER,
  trees: TREES,
  spoons: SPOONS,
  earbuds: EARBUDS,
  stand: STAND,
  keyboard: KEYBOARD,
  speaker: SPEAKER,
  wallet: WALLET,
  backpack: BACKPACK,
  tote: TOTE,
  bottle: BOTTLE,
  thermos: THERMOS,
  beanie: BEANIE,
  socks: SOCKS,
  mask: MASK,
  brush: BRUSH,
  tamper: TAMPER,
  carafe: CARAFE,
  spork: SPORK,
} satisfies Record<string, ShoppingProduct>;

export const shoppingMoney = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);

export const shoppingDiscount = (product: ShoppingProduct) =>
  product.compareAt && product.compareAt > product.price
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;

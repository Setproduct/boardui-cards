/**
 * Demo catalogue for the storefront card lab.
 *
 * Every image is an AI-generated, alpha-trimmed cut-out in
 * `/products/gen/<slug>.webp`, rendered by `scripts/generate-shopping-art.mjs`
 * (prompts live there, keyed by the same slug). Brands are made up.
 *
 * Prices, stock, ratings and review counts are demo data shaped like a real
 * catalogue so the cards can be judged at realistic density.
 */

export type ShopColor = { id: string; label: string; swatch: string };

export type ShopProduct = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  /** Struck-through reference price; only rendered when it beats `price`. */
  compareAt?: number;
  rating: number;
  reviews: number;
  stock: number;
  ships: string;
  warranty?: string;
  sku: string;
  images: string[];
  colors?: ShopColor[];
  specs?: ReadonlyArray<readonly [string, string]>;
  blurb?: string;
  badge?: string;
};

const art = (slug: string) => `/products/gen/${slug}.webp`;

const SWATCHES = {
  teal: "var(--color-chart-1)",
  moss: "var(--color-chart-2)",
  blossom: "var(--color-chart-3)",
  sky: "var(--color-chart-4)",
  lilac: "var(--color-chart-5)",
} as const;

export const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);

export const discount = (product: ShopProduct) =>
  product.compareAt && product.compareAt > product.price
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;

const CHAIR: ShopProduct = {
  id: "chair",
  slug: "office-chair",
  name: "Arc Executive Chair",
  brand: "Studio Oak",
  category: "Furniture",
  price: 499.99,
  rating: 4.88,
  reviews: 412,
  stock: 26,
  ships: "Ships overnight",
  warranty: "2 year warranty",
  sku: "FUR-STO-ARC-014",
  images: [art("office-chair"), art("office-chair-2")],
  blurb: "Moulded shell, cast aluminium star base, wool upholstery.",
  badge: "Bestseller",
  specs: [
    ["Seat height", "46 cm"],
    ["Upholstery", "Wool blend"],
    ["Base", "Cast aluminium"],
  ],
};

const SOFA: ShopProduct = {
  id: "sofa",
  slug: "linen-sofa",
  name: "Linen Three-Seat Sofa",
  brand: "Studio Oak",
  category: "Furniture",
  price: 2499.99,
  compareAt: 2899,
  rating: 3.92,
  reviews: 128,
  stock: 60,
  ships: "Ships in 1 week",
  warranty: "Lifetime warranty",
  sku: "FUR-STO-SOF-012",
  images: [art("linen-sofa")],
  specs: [
    ["Dimensions", "220 × 94 × 78 cm"],
    ["Material", "Solid ash, linen"],
    ["Delivery", "Two-person, room of choice"],
  ],
};

const BEDSIDE: ShopProduct = {
  id: "bedside",
  slug: "cherry-bedside",
  name: "Bedside Table, African Cherry",
  brand: "Furniture Co.",
  category: "Furniture",
  price: 299.99,
  rating: 2.87,
  reviews: 64,
  stock: 64,
  ships: "Ships overnight",
  warranty: "1 year warranty",
  sku: "FUR-BRD-BED-013",
  images: [art("cherry-bedside")],
};

const CUP: ShopProduct = {
  id: "cup",
  slug: "black-cup",
  name: "Black Aluminium Cup",
  brand: "Nomad",
  category: "Kitchen",
  price: 5.99,
  compareAt: 6.99,
  rating: 4.46,
  reviews: 286,
  stock: 75,
  ships: "Ships overnight",
  sku: "KIT-BRD-BLA-049",
  images: [art("black-cup")],
};

const WOK: ShopProduct = {
  id: "wok",
  slug: "carbon-wok",
  name: "Carbon Steel Wok",
  brand: "Hearth",
  category: "Kitchen",
  price: 29.99,
  compareAt: 39.99,
  rating: 4.05,
  reviews: 174,
  stock: 40,
  ships: "Ships in 1–2 days",
  sku: "KIT-BRD-CAR-052",
  images: [art("carbon-wok")],
};

const BED: ShopProduct = {
  id: "bed",
  slug: "cherry-bed",
  name: "Scallop Cherry Bed",
  brand: "Studio Oak",
  category: "Furniture",
  price: 1899.99,
  rating: 4.77,
  reviews: 96,
  stock: 12,
  ships: "Ships in 1 month",
  warranty: "1 year warranty",
  sku: "FUR-STO-BED-011",
  images: [art("cherry-bed")],
  blurb:
    "A scalloped headboard in solid cherry, dressed in percale. The frame is built to be repaired, not replaced.",
  badge: "Editor's pick",
  specs: [
    ["Size", "180 × 200 cm"],
    ["Frame", "Solid cherry"],
    ["Lead time", "4 weeks"],
  ],
};

const COCO: ShopProduct = {
  id: "coco",
  slug: "noir-perfume",
  name: "Noir No. 7 Eau de Parfum",
  brand: "Maison Lune",
  category: "Fragrance",
  price: 129.99,
  compareAt: 155.69,
  rating: 4.26,
  reviews: 208,
  stock: 58,
  ships: "Ships overnight",
  sku: "FRA-LUN-NOI-007",
  images: [art("noir-perfume"), art("noir-perfume-2")],
  colors: [
    { id: "noir", label: "Noir", swatch: SWATCHES.lilac },
    { id: "brun", label: "Brun", swatch: SWATCHES.blossom },
    { id: "or", label: "Or", swatch: SWATCHES.moss },
    { id: "ambre", label: "Ambre", swatch: SWATCHES.sky },
  ],
  blurb: "Grapefruit, rose, sandalwood. 100 ml.",
};

const POWDER: ShopProduct = {
  id: "powder",
  slug: "powder-canister",
  name: "Setting Powder Canister",
  brand: "Velvet Touch",
  category: "Beauty",
  price: 14.99,
  rating: 4.64,
  reviews: 331,
  stock: 89,
  ships: "Ships in 1–2 days",
  sku: "BEA-VEL-POW-003",
  images: [art("powder-canister")],
  colors: [
    { id: "translucent", label: "Translucent", swatch: SWATCHES.sky },
    { id: "sand", label: "Sand", swatch: SWATCHES.moss },
    { id: "honey", label: "Honey", swatch: SWATCHES.blossom },
  ],
  blurb: "Finely milled, mattifying, 12 g.",
};

const LIPSTICK: ShopProduct = {
  id: "lipstick",
  slug: "red-lipstick",
  name: "Red Lipstick",
  brand: "Chic Cosmetics",
  category: "Beauty",
  price: 12.99,
  rating: 4.36,
  reviews: 1224,
  stock: 91,
  ships: "Ships in 1 week",
  sku: "BEA-CHI-LIP-004",
  images: [art("red-lipstick")],
  colors: [
    { id: "crimson", label: "Crimson", swatch: SWATCHES.blossom },
    { id: "brick", label: "Brick", swatch: SWATCHES.teal },
  ],
};

const NAIL: ShopProduct = {
  id: "nail",
  slug: "red-nail-polish",
  name: "Red Nail Polish",
  brand: "Nail Couture",
  category: "Beauty",
  price: 8.99,
  rating: 4.32,
  reviews: 640,
  stock: 79,
  ships: "Ships overnight",
  sku: "BEA-NAI-NAI-005",
  images: [art("red-nail-polish")],
  colors: [
    { id: "rouge", label: "Rouge", swatch: SWATCHES.blossom },
    { id: "midi", label: "Midi", swatch: SWATCHES.moss },
  ],
  blurb: "Quick-dry, salon gloss. 12 ml.",
};

const BLENDER: ShopProduct = {
  id: "blender",
  slug: "boxed-blender",
  name: "Boxed Blender",
  brand: "Hearth",
  category: "Kitchen",
  price: 39.99,
  compareAt: 49.99,
  rating: 4.56,
  reviews: 152,
  stock: 9,
  ships: "Ships in 1–2 days",
  warranty: "5 year warranty",
  sku: "KIT-BRD-BOX-051",
  images: [art("boxed-blender")],
  blurb: "1.5 L glass jug, four speeds, stainless base.",
};

const LAMP: ShopProduct = {
  id: "lamp",
  slug: "table-lamp",
  name: "Table Lamp",
  brand: "Casa",
  category: "Home",
  price: 49.99,
  compareAt: 59.99,
  rating: 3.55,
  reviews: 67,
  stock: 9,
  ships: "Ships in 1–2 days",
  sku: "HOM-BRD-TAB-047",
  images: [art("table-lamp")],
  blurb: "Linen shade, warm 2700 K bulb included.",
};

const PLANT: ShopProduct = {
  id: "plant",
  slug: "plant-pot",
  name: "Plant Pot",
  brand: "Casa",
  category: "Home",
  price: 14.99,
  compareAt: 17.99,
  rating: 4.12,
  reviews: 88,
  stock: 59,
  ships: "Ships in 3–5 days",
  sku: "HOM-BRD-PLA-046",
  images: [art("plant-pot")],
  blurb: "Matte ceramic, drainage tray included.",
};

const DIOR: ShopProduct = {
  id: "dior",
  slug: "gold-perfume",
  name: "Soleil d'Or Eau de Parfum",
  brand: "Maison Lune",
  category: "Fragrance",
  price: 89.99,
  rating: 3.8,
  reviews: 143,
  stock: 98,
  ships: "Ships overnight",
  sku: "FRA-LUN-SOL-008",
  images: [art("gold-perfume")],
  blurb: "Ylang-ylang, jasmine, rose. 50 ml.",
};

const MASCARA: ShopProduct = {
  id: "mascara",
  slug: "mascara",
  name: "Volume Lash Mascara",
  brand: "Velvet Touch",
  category: "Beauty",
  price: 9.99,
  compareAt: 12.99,
  rating: 4.56,
  reviews: 402,
  stock: 99,
  ships: "Ships in 3–5 days",
  sku: "BEA-VEL-LAS-001",
  images: [art("mascara")],
  blurb: "Volumising, cruelty-free, 11 ml.",
};

const SQUEEZER: ShopProduct = {
  id: "squeezer",
  slug: "citrus-squeezer",
  name: "Citrus Squeezer",
  brand: "Hearth",
  category: "Kitchen",
  price: 8.99,
  rating: 4.63,
  reviews: 210,
  stock: 22,
  ships: "Ships in 1–2 days",
  sku: "KIT-BRD-CIT-054",
  images: [art("citrus-squeezer")],
};

export const catalogue: ShopProduct[] = [
  CHAIR,
  SOFA,
  BEDSIDE,
  BED,
  COCO,
  POWDER,
  LIPSTICK,
  NAIL,
  BLENDER,
  LAMP,
  PLANT,
  DIOR,
  MASCARA,
  CUP,
  WOK,
  SQUEEZER,
];

/**
 * Keyed for `product.chair` style reads. Written out rather than derived with
 * `Object.fromEntries`, which erases the keys: a typo like `product.chanel`
 * would compile and then crash at prerender, exactly once, in a build worker.
 */
export const product = {
  chair: CHAIR,
  sofa: SOFA,
  bedside: BEDSIDE,
  bed: BED,
  coco: COCO,
  powder: POWDER,
  lipstick: LIPSTICK,
  nail: NAIL,
  blender: BLENDER,
  lamp: LAMP,
  plant: PLANT,
  dior: DIOR,
  mascara: MASCARA,
  cup: CUP,
  wok: WOK,
  squeezer: SQUEEZER,
} satisfies Record<string, ShopProduct>;


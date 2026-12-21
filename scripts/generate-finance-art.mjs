/**
 * Photography for the 114 Finance cards, rendered by Seedream 5.5 on Venice
 * with the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-finance-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-finance-art.mjs
 *   node --env-file=.env.local scripts/generate-finance-art.mjs card-platinum
 *   node --env-file=.env.local scripts/generate-finance-art.mjs --force
 *
 * The set leans bright on purpose: the gallery's default theme is a light
 * surface, and a dark full-bleed photo glares next to it. Every prompt asks
 * for high-key daylight and pale neutrals; cards add a scrim only where type
 * sits on the photo.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // Accounts and saving
  { slug: "balance-light", aspect: "16:9", prompt: "a sunlit minimalist desk with an open notebook of handwritten budget columns, a pale ceramic cup and a small green plant, airy cream and sage palette, empty space on the right" },
  { slug: "card-platinum", aspect: "4:5", prompt: "a premium brushed metal bank card standing at an angle on a pale sand stone pedestal, light beige seamless backdrop, product advertising still life" },
  { slug: "card-gradient", aspect: "1:1", prompt: "a single bank card with a pastel mint to peach gradient finish floating at a three-quarter angle, pale studio background, soft shadow beneath" },
  { slug: "savings-jar", aspect: "3:4", prompt: "a clear glass jar filled with folded banknotes and coins on a bright white shelf, soft daylight, cheerful saving mood" },
  { slug: "piggy-modern", aspect: "1:1", prompt: "a matte pastel mint ceramic piggy bank on a pale cream surface, bright soft studio light, playful minimal still life" },
  { slug: "coins-desk", aspect: "16:9", prompt: "a neat stack of coins beside a light oak notebook and a fountain pen on a white desk, empty space on the left" },
  { slug: "wallet-leather", aspect: "4:3", prompt: "a slim light tan leather card wallet with two pastel cards peeking out on pale linen, soft window light" },
  { slug: "phone-pay", aspect: "9:16", prompt: "a hand holding a phone with a blurred light payment confirmation screen, bright cafe table behind, vertical" },
  { slug: "vault-drawers", aspect: "4:5", prompt: "a wall of soft white safety deposit boxes with brushed steel handles in a bright modern vault room" },
  { slug: "scale-balance", aspect: "1:1", prompt: "a minimal brass balance scale with two trays of coins perfectly level on a pale marble table" },
  { slug: "notebook-budget", aspect: "3:4", prompt: "top-down flat lay of an open planner with a hand-drawn monthly budget grid, pastel highlighters and coins on a white desk" },
  { slug: "kids-piggy", aspect: "4:5", prompt: "a child's hand dropping a coin into a pastel yellow piggy bank on a light wooden table, gentle warm mood" },
  { slug: "family-finance", aspect: "16:9", prompt: "a cheerful family at a bright kitchen table reviewing finances on a tablet together, sunlight, pale interior" },
  { slug: "retirement-light", aspect: "3:2", prompt: "an older couple laughing on a sunlit terrace overlooking a calm sea, pastel sky, relaxed retirement mood" },
  // Moving money
  { slug: "receipt-paper", aspect: "3:4", prompt: "a crisp white paper receipt curling on a bright cafe counter beside a latte, shallow depth of field" },
  { slug: "receipt-cafe", aspect: "1:1", prompt: "top-down of a paper receipt, two espresso cups and a pastry on a pale marble cafe table" },
  { slug: "exchange-cash", aspect: "16:9", prompt: "two neat fans of different world banknotes on a white surface, airy composition, space on the left" },
  { slug: "atm-light", aspect: "3:2", prompt: "a modern white ATM in a bright glass-walled bank foyer, clean minimal architecture, no people" },
  { slug: "qr-payment", aspect: "4:5", prompt: "a phone scanning a QR code stand on a bright cafe counter, pastel interior, close-up" },
  { slug: "nfc-tap", aspect: "3:2", prompt: "a hand tapping a pastel bank card on a slim white payment terminal at a bright shop counter" },
  { slug: "receipt-stack", aspect: "4:5", prompt: "a tidy stack of white receipts held by a brass clip on a pale background, minimal still life" },
  { slug: "invoice-doc", aspect: "3:4", prompt: "a clean printed invoice sheet on a light grey desk with a fountain pen and a succulent" },
  { slug: "calculator-desk", aspect: "1:1", prompt: "a white desk calculator with pastel buttons on a pale desk beside a notebook" },
  { slug: "fountain-pen", aspect: "1:1", prompt: "close-up of a brushed steel fountain pen on light paper with a soft shadow, advertising macro" },
  { slug: "bank-building", aspect: "3:2", prompt: "a bright neoclassical bank facade in pale limestone under a clear blue sky, symmetrical, low angle" },
  { slug: "wallet-phone", aspect: "9:16", prompt: "a slim pastel phone case wallet open on a pale table showing cards, vertical flat lay" },
  { slug: "split-bill", aspect: "1:1", prompt: "three hands holding phones over a bright restaurant table with shared plates, overhead view" },
  { slug: "transfer-flight", aspect: "16:9", prompt: "a bright airport departure hall and a traveller's passport and card on a cafe table" },
  // Cards and credit
  { slug: "credit-score-up", aspect: "1:1", prompt: "a minimal gauge sculpture in soft sage and cream on a white pedestal, abstract credit-score dial" },
  { slug: "credit-card-stack", aspect: "1:1", prompt: "three bank cards in pastel mint, cream and pale lilac fanned on a white surface, soft shadows" },
  { slug: "card-metal-close", aspect: "16:9", prompt: "extreme close-up of a brushed champagne metal bank card edge and chip, pale beige background, luxury macro" },
  { slug: "card-travel", aspect: "4:5", prompt: "a pastel bank card on a folded world map with sunglasses, bright airy tabletop, travel mood" },
  { slug: "card-cashback", aspect: "1:1", prompt: "a pastel bank card with abstract floating coin shapes above it on a soft cream background" },
  { slug: "fraud-lock", aspect: "1:1", prompt: "a minimal pale steel padlock on a soft cream surface with a pastel card beside it" },
  { slug: "shield-secure", aspect: "3:4", prompt: "a translucent frosted glass shield form standing on pale sand stone, abstract security sculpture" },
  { slug: "biometric-fingerprint", aspect: "1:1", prompt: "a fingertip touching a pale biometric sensor on a white device, soft teal glow, clean macro" },
  { slug: "card-limit", aspect: "4:3", prompt: "a pastel bank card next to pale wooden blocks forming an abstract progress bar on a white desk" },
  // Investing
  { slug: "portfolio-desk", aspect: "21:9", prompt: "a wide bright workspace with two monitors showing soft pastel line charts, a mug and a plant, empty space on the left" },
  { slug: "stock-ticker-light", aspect: "21:9", prompt: "abstract wide composition of soft pastel candlestick bars in sage and peach over a bright cream gradient" },
  { slug: "crypto-abstract", aspect: "1:1", prompt: "abstract 3D sculpture of interlocking glossy pastel spheres and rings on a pale background" },
  { slug: "gold-bars", aspect: "4:5", prompt: "two polished gold bullion bars stacked on a pale beige surface, luxury still life, bright warm light" },
  { slug: "investor-office", aspect: "16:9", prompt: "a confident investor reviewing charts on a tablet in a bright minimal office, negative space on the left" },
  { slug: "chart-screen", aspect: "16:9", prompt: "a laptop on a white desk showing a soft pastel portfolio dashboard, notebook and plant beside it" },
  { slug: "house-model", aspect: "4:3", prompt: "a small white architectural model of a modern house on a white table in an all-white sunlit room, white walls, pale oak floor, a small olive plant, everything light and bright" },
  { slug: "keys-mortgage", aspect: "1:1", prompt: "a brass house key with a pale wooden tag on a bright white surface, minimal macro" },
  { slug: "dividend-graph", aspect: "16:9", prompt: "abstract 3D pastel bar chart rising on a soft cream background, glossy sage and peach blocks" },
  { slug: "car-loan", aspect: "3:2", prompt: "a pale silver compact car in a bright minimal showroom, clean floor, no people" },
  { slug: "city-skyline", aspect: "21:9", prompt: "a bright modern city skyline at soft golden hour with pale glass towers, panoramic" },
  { slug: "globe-money", aspect: "3:2", prompt: "a small desk globe beside a stack of coins and a card on a pale table" },
  { slug: "seed-funding", aspect: "4:5", prompt: "two founders presenting on a bright screen to a small group in a sunlit boardroom, hopeful startup mood" },
  { slug: "fintech-office", aspect: "16:9", prompt: "a bright fintech office with glass walls, plants and a team at pale desks" },
  // Business, billing, insurance
  { slug: "business-meeting", aspect: "21:9", prompt: "a bright meeting room with a team around a pale oak table reviewing a budget on a wall screen, wide, empty space on the left" },
  { slug: "startup-office", aspect: "16:9", prompt: "a sunlit startup workspace with a whiteboard of hand-drawn revenue curves and plants" },
  { slug: "payroll-team", aspect: "16:9", prompt: "a friendly small team at a bright office lunch table, pale interior, candid" },
  { slug: "expense-travel", aspect: "3:2", prompt: "a traveller's desk with a boarding pass, passport, card and camera on a pale table" },
  { slug: "coffee-budget", aspect: "1:1", prompt: "a latte with foam art on a pale cafe table beside a receipt and coins" },
  { slug: "groceries", aspect: "1:1", prompt: "a paper bag of fresh groceries and a card on a bright kitchen counter" },
  { slug: "subscription-phone", aspect: "9:16", prompt: "a hand scrolling a pastel subscription list on a phone in a bright minimal room, vertical" },
  { slug: "streaming-tv", aspect: "16:9", prompt: "a slim TV on a pale wall showing abstract pastel tiles, a light sofa and a plant" },
  { slug: "insurance-umbrella", aspect: "1:1", prompt: "a pale mint umbrella open against a soft cream background, minimal still life" },
  { slug: "advisor-portrait", aspect: "1:1", prompt: "a friendly financial advisor in a light linen blazer smiling at camera in a bright office, head and shoulders" },
  { slug: "advisor-female", aspect: "1:1", prompt: "a confident woman financial advisor in a cream blazer with a tablet, bright bank office blurred behind" },
  { slug: "advisor-table", aspect: "4:3", prompt: "an advisor and a client reviewing a plan on a tablet across a pale oak desk, bright office" },
  { slug: "fraud-alert", aspect: "3:4", prompt: "a phone lying on a white desk in bright morning sunlight with a soft amber notification glow, a white notebook and glasses beside it, white walls, airy" },
  { slug: "audit-docs", aspect: "4:5", prompt: "a neat stack of pale folders and a clipboard with a checklist on a bright desk" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/finance/", import.meta.url).pathname;

const COMMON =
  "premium advertising photography, photorealistic, bright airy high-key daylight, pale light palette, soft shadows, "
  + "clean minimal composition, true-to-life colour, no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, logo, watermark, distorted hands, extra fingers, blurry, low resolution, cartoon, "
  + "dark moody lighting, heavy contrast, neon, cluttered, oversaturated";

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((arg) => !arg.startsWith("--"));
const exists = (path) => access(path).then(() => true, () => false);

if (args.includes("--dry")) {
  for (const shot of SHOTS) console.log(`${shot.slug} · ${shot.aspect}\n  ${shot.prompt}, ${COMMON}`);
  process.exit(0);
}
if (!KEY) {
  console.error("Missing VENICE_API_KEY — run with `node --env-file=.env.local`.");
  process.exit(1);
}

async function render(shot) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "seedream-v5-5",
      prompt: `${shot.prompt}, ${COMMON}`,
      negative_prompt: NEGATIVE,
      style_preset: "Advertising",
      aspect_ratio: shot.aspect,
      resolution: "1K",
      format: "webp",
      safe_mode: false,
      hide_watermark: true,
    }),
  });
  if (!response.ok) throw new Error(`${response.status} ${(await response.text()).slice(0, 300)}`);
  const base64 = (await response.json()).images?.[0];
  if (!base64) throw new Error("no image in response");
  return Buffer.from(base64, "base64");
}

async function run(shot) {
  const file = join(OUT_DIR, `${shot.slug}.webp`);
  if (!force && !only.length && (await exists(file))) return console.log(`· ${shot.slug} kept`);
  const raw = await render(shot);
  const { channels } = await sharp(raw).stats();
  if (channels.slice(0, 3).every((c) => c.max < 8)) throw new Error("blank frame (filtered)");
  const out = await sharp(raw).resize({ width: 1600, height: 1600, fit: "inside" }).webp({ quality: 80 }).toBuffer();
  await writeFile(file, out);
  console.log(`✓ ${shot.slug} (${Math.round(out.length / 1024)} KB)`);
}

await mkdir(OUT_DIR, { recursive: true });
const jobs = SHOTS.filter((shot) => !only.length || only.includes(shot.slug));
let cursor = 0;
let failed = 0;
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (cursor < jobs.length) {
      const shot = jobs[cursor++];
      try {
        await run(shot);
      } catch (error) {
        failed++;
        console.error(`✗ ${shot.slug} — ${error.message}`);
      }
    }
  }),
);
if (failed) process.exitCode = 1;

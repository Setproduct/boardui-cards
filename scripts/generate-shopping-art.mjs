/**
 * Product art for every Shopping card, rendered by Seedream 5.5: the 32 tiles
 * in `shopping-catalog.ts` and the 18 storefront shots in `shop/shop-data.ts`.
 *
 *   node scripts/generate-shopping-art.mjs --dry        list the prompts
 *   node scripts/generate-shopping-art.mjs              render everything
 *   node scripts/generate-shopping-art.mjs --only cotton-tote --only thermos
 *   node scripts/generate-shopping-art.mjs --force      re-render existing
 *
 * Needs VENICE_API_KEY in the environment. The output is a WebP per slug in
 * public/products/gen/, shared by both catalogues.
 *
 * Venice returns base64 in the JSON body rather than a queue URL, so this is a
 * single POST per image with a long timeout. It is not resumable mid-request;
 * the `exists` check is what makes a re-run cheap.
 *
 * Prompt shape matters more than anything else here. A card needs an asset that
 * behaves like a cut-out, not a lifestyle photo:
 *
 *   · `transparent_background: true` makes Seedream emit a WebP with a real
 *     alpha channel. This is the whole point: a cut-out lets the card paint a
 *     token surface behind the product, so the media well follows dark mode the
 *     way the eleven storefront formats already do. An opaque photo on a white
 *     field would force a white well in both themes and glare in dark mode.
 *   · "no shadow, no floor, no reflection" keeps the alpha edge clean — a baked
 *     shadow shows as a grey smear once the background is pulled out.
 *   · a fixed camera phrase per object keeps 32 tiles reading as one catalogue.
 *
 * The response is WebP (RIFF/VP8X, alpha flag set), so every image is decoded
 * and re-encoded to WebP with sharp. Sharp is also what trims the transparent
 * margin: the model centres the object with a wide, uneven border, and cropping
 * to the alpha bounds is what makes 32 different products share one optical
 * size inside the card.
 */

import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

/**
 * One prompt per product in `shopping-catalog.ts`. Kept in sync by slug: the
 * catalogue decides what a tile says, this file decides what it shows.
 */
const MANIFEST = [
  // Kitchen and table
  { slug: "pour-over-kettle", prompt: "a single brushed stainless steel gooseneck pour-over coffee kettle with a black walnut handle, three-quarter view" },
  { slug: "stoneware-plate", prompt: "a single hand-glazed cream stoneware dinner plate with a soft speckled rim, seen at a slight angle from above" },
  { slug: "cutting-board", prompt: "a single thick end-grain bamboo cutting board with a recessed juice groove, three-quarter view" },
  { slug: "measuring-cups", prompt: "a nesting set of four polished copper measuring cups with rolled handles, three-quarter view" },
  { slug: "cast-iron-skillet", prompt: "a single black seasoned cast iron skillet with a long helper handle, three-quarter view" },
  { slug: "glass-containers", prompt: "a stack of two clear borosilicate glass food storage containers with bamboo lids, three-quarter view" },
  { slug: "enamel-mug", prompt: "a single white enamel camping mug with a thin navy rolled rim, three-quarter view" },
  { slug: "mortar-pestle", prompt: "a single white Carrara marble mortar with its matching pestle resting inside, three-quarter view" },

  // Home and textile
  { slug: "linen-throw", prompt: "a single folded oatmeal linen throw blanket with a hand-knotted fringe, three-quarter view" },
  { slug: "brass-lamp", prompt: "a single small brushed brass table lamp with an opal glass shade and a fabric cord, straight-on view" },
  { slug: "rattan-basket", prompt: "a single round woven rattan storage basket with two leather handles, straight-on view" },
  { slug: "amber-candle", prompt: "a single amber glass candle jar with a wooden wick and a kraft paper lid beside it, three-quarter view" },
  { slug: "felt-desk-mat", prompt: "a single large charcoal merino wool felt desk mat with stitched edges, seen from above at a slight angle" },
  { slug: "walnut-organiser", prompt: "a single solid walnut desk organiser with a pen tray and a phone slot, three-quarter view" },
  { slug: "shoe-trees", prompt: "a single pair of cedar shoe trees joined by a brass knob, three-quarter view" },
  { slug: "olive-spoons", prompt: "a set of two olive wood cooking spoons lying side by side, three-quarter view" },

  // Tech and audio
  { slug: "earbuds-case", prompt: "a single matte white wireless earbuds charging case with the lid open, three-quarter view" },
  { slug: "laptop-stand", prompt: "a single anodised aluminium laptop stand with a folding scissor hinge, three-quarter view" },
  { slug: "mech-keyboard", prompt: "a single compact 65 percent mechanical keyboard with cream keycaps and a dark grey aluminium case, three-quarter view from above" },
  { slug: "portable-speaker", prompt: "a single cylindrical portable bluetooth speaker in dark green with a woven fabric grille and a leather strap, three-quarter view" },

  // Carry
  { slug: "leather-wallet", prompt: "a single slim bifold wallet in tan vegetable-tanned leather, three-quarter view" },
  { slug: "canvas-backpack", prompt: "a single waxed canvas backpack in olive with brown leather straps, three-quarter view" },
  { slug: "cotton-tote", prompt: "a single heavy natural cotton canvas tote bag with two long handles, three-quarter view" },
  { slug: "hiking-bottle", prompt: "a single wide-mouth stainless steel hiking water bottle in sand with a black lid, standing upright" },
  { slug: "thermos", prompt: "a single tall brushed steel vacuum thermos with a black cup lid, standing upright" },

  // Personal
  { slug: "merino-beanie", prompt: "a single ribbed merino wool beanie in rust orange, standing upright as if worn" },
  { slug: "wool-socks", prompt: "a set of three folded pairs of merino wool crew socks in muted colours, stacked three-quarter view" },
  { slug: "silk-mask", prompt: "a single mulberry silk sleep mask in deep navy with a slim elastic band, three-quarter view" },
  { slug: "hair-brush", prompt: "a single oval wooden hairbrush in beech with natural boar bristles, three-quarter view" },
  { slug: "espresso-tamper", prompt: "a single stainless steel espresso tamper with a walnut handle, standing upright" },
  { slug: "water-carafe", prompt: "a single clear glass water carafe with a slim neck and a matching tumbler as a lid, three-quarter view" },
  { slug: "titanium-spork", prompt: "a single matte titanium camping spork with a folded handle, three-quarter view" },

  // Storefront (shop/shop-data.ts). Unbranded on purpose: no logos, no
  // recognisable designer silhouettes.
  { slug: "office-chair", prompt: "a single red wool upholstered office armchair with a rounded moulded shell and a polished aluminium five-star base on castors, three-quarter view" },
  { slug: "office-chair-2", prompt: "a single red wool upholstered office armchair with a rounded moulded shell and a polished aluminium five-star base on castors, seen from the back at a three-quarter angle" },
  { slug: "linen-sofa", prompt: "a single three-seat sofa with a solid cherry wood frame and plump white linen cushions, straight-on view" },
  { slug: "cherry-bedside", prompt: "a single bedside table in dark cherry wood with one drawer and an open shelf, slim curved legs, straight-on view" },
  { slug: "cherry-bed", prompt: "a single double bed with a scalloped cherry wood headboard and crisp white bedding, three-quarter view" },
  { slug: "black-cup", prompt: "a single matte black anodised aluminium drinking cup, three-quarter view" },
  { slug: "carbon-wok", prompt: "a single carbon steel wok with a long light wooden handle and a small helper handle, three-quarter view" },
  { slug: "boxed-blender", prompt: "a single countertop blender with a brushed steel base, one round control dial and a clear glass jug, straight-on view" },
  { slug: "table-lamp", prompt: "a single table lamp with a mustard linen drum shade and a turned wooden base, straight-on view" },
  { slug: "plant-pot", prompt: "a single matte charcoal ceramic plant pot holding a leafy green plant, three-quarter view" },
  { slug: "citrus-squeezer", prompt: "a single yellow enamelled handheld citrus squeezer, three-quarter view" },
  { slug: "red-lipstick", prompt: "a single unbranded red lipstick in a glossy black case with the cap off beside it, standing upright, three-quarter view" },
  { slug: "red-nail-polish", prompt: "a single unbranded square glass bottle of red nail polish with a tall black cap, standing upright" },
  { slug: "powder-canister", prompt: "a single unbranded round cosmetic jar of loose translucent setting powder with the lid leaning beside it, three-quarter view" },
  { slug: "mascara", prompt: "a single unbranded black mascara tube standing upright with its wand lying beside it, three-quarter view" },
  { slug: "noir-perfume", prompt: "a single unbranded rectangular smoked black glass perfume bottle with a faceted gold cap, standing upright, front view" },
  { slug: "noir-perfume-2", prompt: "a single unbranded rectangular smoked black glass perfume bottle with a faceted gold cap, standing upright, three-quarter view from the side" },
  { slug: "gold-perfume", prompt: "a single unbranded teardrop-shaped clear glass perfume bottle filled with golden liquid and a slim gold collar, standing upright" },
];

const ENDPOINT = process.env.VENICE_ENDPOINT ?? "https://api.venice.ai/api/v1/image/generate";
const KEY = process.env.VENICE_API_KEY;
const MODEL = process.env.SEEDREAM_MODEL ?? "seedream-v5-5";
const OUT_DIR = new URL("../public/products/gen/", import.meta.url).pathname;
const RESOLUTION = process.env.SEEDREAM_RESOLUTION ?? "1K";
const CONCURRENCY = Number(process.env.SEEDREAM_CONCURRENCY ?? 2);

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const force = args.includes("--force");
const only = args.flatMap((arg, index) => (arg === "--only" ? [args[index + 1]] : [])).filter(Boolean);

const CUT_OUT =
  "a clean product cut-out isolated on a fully transparent background, soft even studio lighting, "
  + "the whole object visible and centred with comfortable margin, photorealistic product photography, "
  + "no text, no logo, no watermark, no props, no shadow, no floor, no reflection, no gradient, "
  + "sharp focus, high detail, 1:1 composition";

const promptFor = (item) => `${item.prompt}, ${CUT_OUT}`;

const jobs = MANIFEST.filter((item) => only.length === 0 || only.includes(item.slug));

if (dry) {
  for (const item of jobs) console.log(`\n${item.slug}\n  ${promptFor(item)}`);
  console.log(`\n${jobs.length} prompt${jobs.length === 1 ? "" : "s"}, model ${MODEL}`);
  process.exit(0);
}

if (!KEY) {
  console.error(
    "Missing VENICE_API_KEY. Export it in the shell or run with `node --env-file=.env.local`.",
  );
  process.exit(1);
}

const exists = async (path) => access(path).then(() => true, () => false);

/**
 * WebP with alpha in, PNG on transparent ground out, trimmed to the object with
 * a small even margin. The trim is what makes 32 unrelated products share one
 * optical size: the model leaves an uneven border, and padding each render by
 * hand is not something a card can undo at runtime.
 */
async function toCutOut(buffer) {
  const image = sharp(buffer);
  const { hasAlpha } = await image.metadata();
  let pipeline = sharp(buffer);

  if (hasAlpha) {
    pipeline = pipeline.trim({ threshold: 1 });
  }

  return pipeline
    .resize({ width: 1024, height: 1024, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: 24,
      bottom: 24,
      left: 24,
      right: 24,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .resize({ width: 1024, height: 1024, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 86 })
    .toBuffer();
}

async function render(item) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      prompt: promptFor(item),
      negative_prompt:
        "blurry, low resolution, cropped object, cut off edges, cluttered background, gradient background, "
        + "text, letters, watermark, multiple identical objects, hands, people, reflections of a room",
      aspect_ratio: "1:1",
      resolution: RESOLUTION,
      steps: 20,
      safe_mode: false,
      hide_watermark: true,
      transparent_background: true,
    }),
  });

  if (!response.ok) throw new Error(`${response.status} ${(await response.text()).slice(0, 300)}`);
  const body = await response.json();
  const base64 = body.images?.[0];
  if (!base64) throw new Error(`no image in response: ${JSON.stringify(body).slice(0, 200)}`);
  return Buffer.from(base64, "base64");
}

async function run(item) {
  const file = join(OUT_DIR, `${item.slug}.webp`);
  if (!force && (await exists(file))) {
    console.log(`· ${item.slug} — kept`);
    return { slug: item.slug, status: "kept" };
  }
  const raw = await render(item);
  const buffer = await toCutOut(raw);
  await writeFile(file, buffer);
  console.log(`✓ ${item.slug} (${Math.round(buffer.length / 1024)} KB)`);
  return { slug: item.slug, status: "generated" };
}

await mkdir(OUT_DIR, { recursive: true });

// Two at a time: the API bills per image, and a burst is more likely to be
// rate-limited than to finish sooner.
const results = [];
let cursor = 0;

await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, jobs.length) }, async () => {
    while (cursor < jobs.length) {
      const item = jobs[cursor++];
      try {
        results.push(await run(item));
      } catch (error) {
        console.error(`✗ ${item.slug} — ${error.message}`);
        results.push({ slug: item.slug, status: "failed", error: error.message });
      }
    }
  }),
);

await writeFile(
  join(OUT_DIR, "shopping-manifest.json"),
  JSON.stringify(
    { endpoint: ENDPOINT, model: MODEL, resolution: RESOLUTION, generatedAt: new Date().toISOString(), results },
    null,
    2,
  ),
);

const failed = results.filter((item) => item.status === "failed");
console.log(`\n${results.length - failed.length}/${results.length} ready in public/products/gen`);
if (failed.length) process.exitCode = 1;

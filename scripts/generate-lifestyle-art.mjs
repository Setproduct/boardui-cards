/**
 * Photography for the 59 Lifestyle cards, rendered by Seedream 5.5 on Venice
 * with the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-lifestyle-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-lifestyle-art.mjs
 *   node --env-file=.env.local scripts/generate-lifestyle-art.mjs linen-bed
 *   node --env-file=.env.local scripts/generate-lifestyle-art.mjs --force
 *
 * High-key on purpose, like Finance and Health: the gallery's default theme is
 * a pale surface, so every prompt asks for daylight, cream, sand and pastel.
 * Cards add a token veil only where type sits on the photo.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // Home and interiors
  { slug: "living-room", aspect: "21:9", prompt: "a sunlit minimalist living room with a cream boucle sofa, pale oak floor, linen curtains, a large olive tree in a pot, wide panoramic, empty wall on the left" },
  { slug: "linen-bed", aspect: "4:5", prompt: "a softly made bed with rumpled oatmeal linen sheets and a cream knit throw in morning light, airy bedroom" },
  { slug: "ceramic-vase", aspect: "1:1", prompt: "a handmade speckled cream ceramic vase with a single dried pampas stem on a pale travertine plinth, soft shadow, product still life" },
  { slug: "reading-nook", aspect: "3:4", prompt: "a cosy reading nook by a large window with a pale linen armchair, a stack of books and a cup of tea, soft daylight" },
  { slug: "kitchen-morning", aspect: "16:9", prompt: "a bright Scandinavian kitchen with pale wood cabinets, a bowl of lemons, fresh bread and a coffee pot on a marble counter, morning sun" },
  { slug: "houseplants", aspect: "4:5", prompt: "a sunny corner full of lush green houseplants in terracotta and cream pots on a pale shelf, fresh and airy" },
  { slug: "candle", aspect: "9:16", prompt: "a lit scented candle in a frosted glass jar beside dried eucalyptus on a pale stone tray, warm soft glow, vertical, bright and calm" },
  { slug: "bath-ritual", aspect: "3:2", prompt: "a freestanding white bathtub in a bright minimal bathroom with sage tiles, a wooden tray with soap and a eucalyptus bunch, daylight" },
  { slug: "desk-setup", aspect: "16:9", prompt: "a tidy home office desk in pale oak with a laptop, a ceramic mug, a notebook and a small plant by a bright window" },
  // Travel and weekends
  { slug: "coast-villa", aspect: "21:9", prompt: "a whitewashed Mediterranean villa terrace overlooking a calm turquoise sea, linen parasol, two loungers, bright sun, wide panoramic" },
  { slug: "road-trip", aspect: "16:9", prompt: "a pastel vintage camper van parked on a sunny coastal road with dunes and pale blue sky, wanderlust" },
  { slug: "suitcase", aspect: "4:5", prompt: "an open cream canvas suitcase neatly packed with linen shirts, a straw hat, sunglasses and a passport, top-down, pale background" },
  { slug: "cabin", aspect: "3:4", prompt: "a small light timber cabin in a sunny birch forest with a wooden deck and a hammock, soft daylight, calm" },
  { slug: "picnic", aspect: "3:2", prompt: "a picnic blanket on a sunny meadow with a wicker basket, strawberries, baguette, rosé glasses and wildflowers, cheerful" },
  { slug: "hotel-room", aspect: "4:3", prompt: "a serene boutique hotel room with white bedding, rattan headboard, and a balcony view of the sea through sheer curtains, bright" },
  { slug: "beach-towel", aspect: "1:1", prompt: "top-down view of a striped pastel beach towel on pale sand with sunglasses, a book and a peach, crisp shadows" },
  { slug: "city-walk", aspect: "9:16", prompt: "a stylish woman in a cream trench coat walking down a sunny European street with pastel facades, candid, vertical" },
  { slug: "cafe-terrace", aspect: "16:9", prompt: "a sunny Parisian café terrace with small round marble tables, rattan chairs and a cappuccino, bright morning" },
  // Style and self-care
  { slug: "wardrobe", aspect: "3:4", prompt: "a minimal capsule wardrobe rail with neutral linen and knit clothes in cream, sand and sage on wooden hangers, bright room" },
  { slug: "sneaker-white", aspect: "1:1", prompt: "a single clean white leather sneaker floating at an angle over a soft pastel peach background, product advertising" },
  { slug: "skincare", aspect: "4:5", prompt: "a set of frosted glass skincare bottles and a jar of cream on a pale travertine surface with water ripples and soft sunlight, plain seamless background, absolutely no text, no letters, no characters, no logos" },
  { slug: "perfume", aspect: "3:4", prompt: "an elegant clear glass perfume bottle with a blush liquid on a pale pink stone, petals and soft caustic light, luxury advertising" },
  { slug: "sunglasses", aspect: "16:9", prompt: "tortoiseshell sunglasses resting on a pale sand surface with sharp sunny shadows and a sprig of olive, summer advertising" },
  { slug: "jewelry", aspect: "1:1", prompt: "delicate gold rings and a thin chain necklace on a cream silk fabric, soft daylight, macro jewelry advertising" },
  { slug: "portrait-woman", aspect: "4:5", prompt: "a natural smiling woman with freckles in a cream knit sweater by a sunny window, soft lifestyle portrait" },
  { slug: "portrait-man", aspect: "1:1", prompt: "a relaxed smiling man in a light linen shirt in a bright minimal room, head and shoulders lifestyle portrait" },
  { slug: "hair-salon", aspect: "3:2", prompt: "a bright airy hair salon with cream chairs, round mirrors, dried flowers and pale wood, no people" },
  // Rituals and hobbies
  { slug: "coffee-ritual", aspect: "4:5", prompt: "pour-over coffee being made into a ceramic cup on a pale wood counter in soft morning light, steam, calm ritual" },
  { slug: "pottery", aspect: "4:3", prompt: "hands shaping a cream clay pot on a pottery wheel in a bright studio, natural light, craft" },
  { slug: "flowers-market", aspect: "3:4", prompt: "a woman in a white linen dress holding a big bouquet of pastel peonies and ranunculus in front of a whitewashed flower shop with a cream awning, bright overcast daylight, pale background, joyful" },
  { slug: "vinyl", aspect: "1:1", prompt: "a vintage turntable playing a vinyl record on a pale wood sideboard beside a small plant, bright room" },
  { slug: "garden", aspect: "16:9", prompt: "a light airy cottage garden with pale gravel path, lavender, blush roses and a white wooden bench under a bright hazy summer sky, soft pale greens" },
  { slug: "dog-walk", aspect: "4:5", prompt: "a happy golden retriever on a leash in a sunny park with soft green grass, owner's legs in cream trousers, cheerful" },
  { slug: "journal", aspect: "3:2", prompt: "an open linen-bound journal with a fountain pen, a cup of tea and dried flowers on a pale desk, top-down, cosy" },
  { slug: "dinner-table", aspect: "21:9", prompt: "a long rustic dinner table set outdoors under string lights at golden hour with linen napkins, candles and summer dishes, wide panoramic, bright and warm" },
  { slug: "bike-basket", aspect: "9:16", prompt: "a pastel mint city bicycle with a wicker basket full of flowers leaning on a cream wall, sunny, vertical" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/lifestyle/", import.meta.url).pathname;

const COMMON =
  "premium lifestyle advertising photography, photorealistic, bright airy high-key daylight, pale light palette of cream, sand and soft pastels, soft shadows, "
  + "clean editorial composition, true-to-life colour, no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, logo, watermark, distorted hands, extra fingers, extra limbs, deformed face, blurry, low resolution, cartoon, illustration, "
  + "dark moody lighting, night, heavy contrast, neon, cluttered, oversaturated";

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
  Array.from({ length: 4 }, async () => {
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

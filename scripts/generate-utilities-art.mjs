/**
 * Photography for the 24 Utilities cards, rendered by Seedream 5.5 on Venice
 * with the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-utilities-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-utilities-art.mjs
 *   node --env-file=.env.local scripts/generate-utilities-art.mjs solar-home
 *
 * Utilities are invisible by nature, so the photos carry the physical object
 * the tool stands in for: a phone on a charger, keys under a cushion, a beam in
 * a dark forest, a roof full of panels. Product-ad lighting, one hero object,
 * lots of negative space; screens stay blank so the card draws the UI.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  { slug: "phone-hero", aspect: "21:9", prompt: "a sleek modern smartphone with a dark blank screen floating at a slight angle above a deep cobalt blue seamless background, glowing violet and cyan light trails sweeping around it, wide panoramic, empty space on the left half" },
  { slug: "nightstand", aspect: "4:5", prompt: "a smartphone with a dark blank screen charging on a walnut nightstand next to a warm glowing ceramic lamp and a glass of water, cozy bedroom at night, shallow depth of field" },
  { slug: "keys-sofa", aspect: "9:16", prompt: "top-down view of a set of house keys with a small round white tracker tag half hidden between mustard yellow velvet sofa cushions, soft daylight, vertical" },
  { slug: "charger-desk", aspect: "3:2", prompt: "a smartphone with a dark blank screen lying on a round white wireless charging pad on a white marble desk, a cup of espresso and a pair of earbuds, soft morning window light, minimal product advertising" },
  { slug: "night-tent", aspect: "3:4", prompt: "a small glowing orange camping tent in a dark pine forest at night, a beam of a flashlight cutting through light mist, stars above, cinematic, vertical" },
  { slug: "laptop-cafe", aspect: "16:9", prompt: "real DSLR photograph, a silver laptop with a dark blank screen open on a small table in an airport lounge at night, a paper coffee cup beside it, huge windows behind with blurred runway lights and a parked jet, moody teal and amber light, no people, the laptop on the left third, empty dark space on the right" },
  { slug: "router-shelf", aspect: "4:3", prompt: "a minimal white wifi mesh router on a light oak shelf next to a trailing pothos plant and a stack of books, bright soft daylight, clean product advertising" },
  { slug: "qr-table", aspect: "9:16", prompt: "a hand holding a smartphone with a dark blank screen over a sunny bistro table with a small wooden table stand card, croissant and cappuccino, warm golden light, vertical" },
  { slug: "peaks-compass", aspect: "21:9", prompt: "a brass hiking compass resting on a weathered rock in the foreground, dramatic misty mountain ridges at sunrise behind, wide panoramic, warm orange and blue tones" },
  { slug: "solar-home", aspect: "21:9", prompt: "a modern flat-roof house with black solar panels and floor-to-ceiling windows glowing warmly at golden hour, a white electric car in the driveway, lush lawn, wide panoramic" },
  { slug: "shelf-level", aspect: "1:1", prompt: "a yellow spirit level resting on a freshly mounted light oak floating shelf on a soft sage green wall, a small potted plant, clean product advertising, soft shadows" },
  { slug: "faucet", aspect: "4:5", prompt: "macro of a brushed brass kitchen faucet with a crystal clear stream of water splashing, dark slate background, rim lighting, droplets frozen in motion" },
  { slug: "server-glow", aspect: "16:9", prompt: "close-up of a dark server rack with rows of glowing blue and green status lights and neatly bundled cables, shallow depth of field, cool cinematic light" },
  { slug: "home-night", aspect: "4:3", prompt: "a calm modern living room at night lit only by warm under-cabinet strips and a floor lamp, a smart thermostat glowing on the wall, large window with city lights" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/utilities/", import.meta.url).pathname;

const COMMON =
  "premium tech product advertising photography, photorealistic, vivid controlled colour, crisp detail, cinematic composition, "
  + "clean negative space for a headline, no text, no letters, no logos, no user interface on screens, no watermark";
const NEGATIVE =
  "text, letters, numbers, logo, watermark, app interface, icons on screen, distorted hands, extra fingers, deformed face, blurry, low resolution, "
  + "cartoon, illustration, cluttered, oversharpened";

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
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const raw = await render(shot);
      const { channels } = await sharp(raw).stats();
      if (channels.slice(0, 3).every((c) => c.max < 8)) throw new Error("blank frame (filtered)");
      const out = await sharp(raw).resize({ width: 1600, height: 1600, fit: "inside" }).webp({ quality: 80 }).toBuffer();
      await writeFile(file, out);
      return console.log(`✓ ${shot.slug} (${Math.round(out.length / 1024)} KB)`);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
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

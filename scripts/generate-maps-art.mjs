/**
 * Photography for the 21 Maps & Navigation cards, rendered by Seedream 5.5 on
 * Venice with the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-maps-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-maps-art.mjs
 *   node --env-file=.env.local scripts/generate-maps-art.mjs coastal-road
 *
 * High-key on purpose, like the rest of the gallery: daylight, pale stone,
 * sky blue and soft sand, so the default (light) theme never glares.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  { slug: "city-aerial", aspect: "21:9", prompt: "aerial drone view over sunlit Lisbon rooftops with pale terracotta tiles, cream facades and a calm river in the distance, hazy pale blue sky, wide panoramic, lots of soft light" },
  { slug: "cafe-corner", aspect: "3:4", prompt: "a charming corner café with a pale mint facade, striped cream awning, small marble tables and potted olive trees on a sunny cobbled street, vertical, no people" },
  { slug: "mountain-trail", aspect: "16:9", prompt: "a narrow hiking trail winding along a gentle green alpine ridge with pale wildflowers, soft morning haze, distant pale blue mountains, bright airy" },
  { slug: "coastal-road", aspect: "9:16", prompt: "realistic aerial drone photograph looking straight down at a real winding grey asphalt road hugging natural limestone cliffs above a clear turquoise Mediterranean sea, dry green shrubs, one small white car, vertical, bright sunny, documentary realism" },
  { slug: "ev-charger", aspect: "4:3", prompt: "a sleek white electric car plugged into a modern white charging station under a light timber canopy, bright daylight, clean minimal, pale concrete" },
  { slug: "city-bike", aspect: "4:3", prompt: "a row of pastel mint shared city bicycles docked on a sunny tree-lined boulevard with pale stone pavement, soft dappled light, no people" },
  { slug: "street-pano", aspect: "21:9", prompt: "wide panoramic eye-level view of a sunny European old town street with pastel facades, flower boxes, cafe tables and a tram line, bright morning, no people" },
  { slug: "lighthouse", aspect: "1:1", prompt: "a white and pale red striped lighthouse on a grassy headland above a calm turquoise sea, pale blue sky with soft clouds, bright sunny" },
  { slug: "paper-map", aspect: "4:5", prompt: "top-down flat lay of a folded vintage paper map with a brass compass, a film camera, sunglasses and a passport on a pale linen surface, soft daylight" },
  { slug: "train-platform", aspect: "16:9", prompt: "a bright modern train station platform with a white high-speed train, pale concrete, skylight roof with soft daylight, minimal, no people" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/maps/", import.meta.url).pathname;

const COMMON =
  "premium travel advertising photography, photorealistic, bright airy high-key daylight, pale light palette of sky blue, cream, sand and soft pastels, soft shadows, "
  + "clean editorial composition, true-to-life colour, full-bleed photograph edge to edge, no border, no frame, "
  + "no text, no letters, no signs with writing, no logos, no watermark";
const NEGATIVE =
  "border, frame, ornament, pattern edge, poster layout, text, letters, logo, watermark, signage text, distorted, blurry, low resolution, cartoon, illustration, "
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

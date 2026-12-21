/**
 * Photography for the 39 Photo & Video cards, rendered by Seedream 5.5 on
 * Venice with the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-photovideo-art.mjs
 *   node --env-file=.env.local scripts/generate-photovideo-art.mjs fox-snow --force
 *
 * This family is about pictures, so the pictures have to be the best thing on
 * the page: every shot is a "hero" frame a photographer would put in a
 * portfolio — strong light, one clear subject, calm space for UI.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // Capture
  { slug: "hero-cliff", aspect: "21:9", prompt: "a photographer silhouetted on a sea cliff holding a camera up to her eye at golden hour, sun flare, dramatic coastline and glowing ocean below, wide panoramic, calm dark sky area on the left" },
  { slug: "studio-portrait", aspect: "3:2", prompt: "fashion model with sleek hair and a bold cobalt blazer posing in a photo studio, large softbox and seamless warm coral backdrop, crisp editorial light, looking at camera" },
  { slug: "neon-street", aspect: "4:5", prompt: "rainy night city street with glowing pink and cyan neon reflections on wet asphalt, a lone figure with a transparent umbrella, cinematic, no readable signs" },
  { slug: "lens-product", aspect: "1:1", prompt: "a premium black camera lens standing upright on a soft pastel peach surface, glass element reflecting a rainbow, hard sunny shadow, minimal product advertising" },
  { slug: "film-camera", aspect: "9:16", prompt: "a vintage silver 35mm film camera held in hands with a roll of colour film beside it on a sunlit cafe table, warm nostalgic, vertical" },
  { slug: "beach-friends", aspect: "1:1", prompt: "real unedited camera photograph, full-bleed, no frame, no border, no graphic shapes, no overlays, three friends laughing and running into turquoise sea waves on a bright summer beach, motion, candid joyful film photograph" },
  { slug: "film-set", aspect: "16:9", prompt: "a professional cinema camera on a rig with a matte box on a film set at dusk, crew silhouettes and warm practical lights behind, cinematic haze" },
  { slug: "drone-coast", aspect: "16:9", prompt: "aerial top-down drone photo of a turquoise lagoon meeting a white sand beach with tiny boats, graphic shapes, vivid colour" },
  { slug: "mountain-lake", aspect: "3:2", prompt: "real unedited camera photograph, full-bleed, no frame, no border, no graphic shapes, no overlays, alpine lake with mirror reflection of jagged snowy peaks at sunrise, pink and gold sky, pine trees, crisp landscape photography" },
  // Edit
  { slug: "sunflower", aspect: "4:3", prompt: "young woman in a white linen dress laughing in a sunflower field at golden hour, warm backlight, hair glowing, editorial" },
  { slug: "city-dusk", aspect: "16:9", prompt: "real unedited camera photograph, full-bleed, no frame, no border, no graphic shapes, no overlays, cinematic city street at blue hour, a yellow taxi passing, tall buildings with lit windows, light trails, teal and orange colour grade" },
  { slug: "still-life", aspect: "1:1", prompt: "pastel still life of peonies in a ceramic vase, lemons and a linen napkin on a pale table, soft window light, fine art" },
  { slug: "skater", aspect: "1:1", prompt: "a skateboarder mid-air doing a kickflip against a clear deep blue sky, low angle, sun behind, bold and graphic, subject centred" },
  { slug: "dunes", aspect: "3:2", prompt: "sweeping orange sand dunes with sharp ridges and long shadows at sunset, a tiny lone walker on the ridge, minimal" },
  { slug: "lone-beach", aspect: "4:5", prompt: "minimal empty beach with a single red and white striped umbrella on pale sand and calm aqua sea, pastel, lots of space" },
  { slug: "fox-snow", aspect: "1:1", prompt: "real unedited camera photograph, full-bleed, no frame, no border, no graphic shapes, no overlays, a red fox sitting in fresh snow looking at the camera, snowflakes falling, soft blue morning light, wildlife photography" },
  { slug: "surfer", aspect: "9:16", prompt: "a surfer riding inside a glassy turquoise barrel wave, spray backlit by the sun, vertical action photography" },
  // People and sharing
  { slug: "photographer", aspect: "3:4", prompt: "editorial portrait of a confident young female photographer with a mirrorless camera on a strap, denim jacket, warm studio light, looking at camera" },
  { slug: "wedding", aspect: "3:2", prompt: "bride and groom walking hand in hand through a sunlit olive grove, veil flowing, golden light, candid wedding photography" },
  { slug: "kingfisher", aspect: "4:5", prompt: "real unedited camera photograph, full-bleed, no frame, no border, no graphic shapes, no overlays, a kingfisher diving into water with a splash, bright blue and orange feathers, frozen motion, dark green background, award winning wildlife" },
  { slug: "tokyo-story", aspect: "9:16", prompt: "a young woman in a yellow raincoat crossing a busy night street in Tokyo, colourful bokeh lights, vertical, no readable signs" },
  { slug: "living-wall", aspect: "4:3", prompt: "minimal bright living room with an empty white wall above a low oak sideboard with a ceramic vase and a plant, soft daylight, interior photography, large empty wall" },
  { slug: "milky-way", aspect: "16:9", prompt: "astrophotographer with a camera on a tripod under the glowing milky way over a desert rock arch, red headlamp, starry night" },
  // Gear and library
  { slug: "camera-body", aspect: "1:1", prompt: "a sleek retro-styled mirrorless camera with silver dials on a soft pastel mint background, floating, soft shadow, product advertising" },
  { slug: "family-picnic", aspect: "4:5", prompt: "a picnic blanket in a golden meadow at sunset with a wicker basket, strawberries, a vintage camera and two glasses of lemonade, warm nostalgic light, still life" },
  { slug: "autumn-portrait", aspect: "4:5", prompt: "real unedited camera photograph, young man with freckles in a mustard knit sweater among glowing orange autumn leaves, warm backlight, shallow depth of field, editorial portrait" },
  { slug: "hiker-ridge", aspect: "3:2", prompt: "real unedited camera photograph, a hiker in a red jacket standing on a grassy mountain ridge above a sea of clouds at sunrise, epic scale, crisp landscape" },
  { slug: "aurora", aspect: "16:9", prompt: "real unedited camera photograph, vivid green and violet aurora borealis over a snowy fjord with a small red cabin, starry night, long exposure" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/photo/", import.meta.url).pathname;

const COMMON =
  "premium advertising photography, photorealistic, vivid true-to-life colour, striking composition, crisp detail, "
  + "no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, words, logo, watermark, brand names, distorted hands, extra fingers, extra limbs, deformed face, "
  + "blurry, low resolution, cartoon, illustration, cluttered";

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((arg) => !arg.startsWith("--"));
const exists = (path) => access(path).then(() => true, () => false);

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
  if (!force && (await exists(file))) return console.log(`· ${shot.slug} kept`);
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

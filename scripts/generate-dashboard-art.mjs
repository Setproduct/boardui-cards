/**
 * Photography for the 109 Dashboard cards, rendered by Seedream 5.5 on Venice
 * with the "Advertising" style preset.
 *
 *   node --env-file=../boardui-card-lab-v2/.env.local scripts/generate-dashboard-art.mjs --dry
 *   node --env-file=../boardui-card-lab-v2/.env.local scripts/generate-dashboard-art.mjs
 *   node --env-file=../boardui-card-lab-v2/.env.local scripts/generate-dashboard-art.mjs warehouse
 *
 * Dashboards are read for hours, so unlike Travel (saturated) these frames are
 * deliberately high-key: daylight, pale grounds, soft shadows, low contrast.
 * In the light theme a photo sits next to white cards without punching a hole
 * in the page; in dark mode the scrim does the work.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // Heroes and abstract grounds
  { slug: "hero-office", aspect: "21:9", prompt: "a bright airy Scandinavian open-plan office with white oak desks, tall windows, soft morning daylight, green plants, empty chairs, wide panoramic, lots of white space on the left" },
  { slug: "abstract-gradient", aspect: "21:9", prompt: "soft pastel 3D abstract composition of smooth frosted glass ribbons and spheres in pale lilac, peach and mint, floating on an off-white background, gentle shadows, wide panoramic" },
  { slug: "abstract-glass", aspect: "1:1", prompt: "a cluster of translucent frosted glass geometric shapes, a ring, a cube and a sphere, catching soft daylight with subtle iridescent pastel refractions on a pale cream background" },
  { slug: "abstract-waves", aspect: "9:16", prompt: "flowing soft silk waves in pale sky blue, lavender and blush pink, high-key, airy, delicate light, vertical, calm" },
  // People
  { slug: "analyst-woman", aspect: "3:4", prompt: "a confident smiling woman data analyst in a cream knit sweater sitting at a bright white desk with a laptop, soft window light, plants, airy modern office" },
  { slug: "ceo-portrait", aspect: "4:5", prompt: "a friendly confident male sales director in a light blue shirt standing in a bright minimalist office, arms relaxed, soft daylight, shallow depth of field" },
  { slug: "support-agent", aspect: "1:1", prompt: "a cheerful young customer support agent wearing a light headset, smiling, in a bright white office with soft daylight, pastel tones" },
  { slug: "team-meeting", aspect: "16:9", prompt: "a diverse small team collaborating around a light wooden table with laptops and coffee in a bright glass meeting room, soft daylight, candid, smiling" },
  { slug: "developer", aspect: "4:3", prompt: "a software developer at a clean bright desk with two monitors showing soft abstract colours, mechanical keyboard, a plant, morning sunlight, airy" },
  { slug: "campaign-model", aspect: "9:16", prompt: "a fashion model in a pastel peach oversized blazer posing against a seamless pale mint studio background, soft studio light, high fashion advertising, vertical" },
  // Places and operations
  { slug: "warehouse", aspect: "4:3", prompt: "a very bright clean modern fulfilment warehouse with tall white shelves of cardboard boxes, natural skylight, a worker with a tablet in the distance, high-key" },
  { slug: "server-room", aspect: "16:9", prompt: "a bright white modern data center corridor with rows of server racks, cool soft white lighting, clean floor reflections, airy and minimal" },
  { slug: "store-front", aspect: "9:16", prompt: "a bright minimalist boutique retail store interior with pale wood shelves, folded pastel clothing, soft daylight through big windows, vertical" },
  { slug: "coffee-shop", aspect: "4:5", prompt: "a sunny bright specialty coffee shop interior with a white marble counter, pale wood, pastries under glass, a barista pouring latte art, airy" },
  { slug: "hotel-lobby", aspect: "3:2", prompt: "a bright elegant hotel lobby with cream sofas, travertine floor, large windows, olive trees in planters, soft daylight, calm luxury" },
  { slug: "shipping-port", aspect: "21:9", prompt: "aerial view of a bright container port on a sunny day, pastel coloured shipping containers in neat rows, calm turquoise water, a large cargo ship, wide panoramic, light haze" },
  { slug: "ev-fleet", aspect: "16:9", prompt: "a row of white electric delivery vans charging at a bright modern depot on a sunny morning, clean concrete, soft shadows, high-key" },
  { slug: "solar-panels", aspect: "3:2", prompt: "rows of solar panels in a green meadow under a pale blue sky with soft clouds, bright midday, airy and fresh" },
  { slug: "wind-farm", aspect: "16:9", prompt: "white wind turbines on gentle green hills under a soft pale blue sky, bright morning haze, calm and airy" },
  { slug: "greenhouse", aspect: "4:3", prompt: "a bright modern hydroponic greenhouse with neat rows of fresh green lettuce, soft diffused daylight through glass roof, clean white structure" },
  // Products
  { slug: "product-sneaker", aspect: "1:1", prompt: "a single white and pastel lilac running sneaker floating at an angle on a seamless pale lilac background, soft studio shadow, product advertising" },
  { slug: "product-headphones", aspect: "1:1", prompt: "cream over-ear wireless headphones on a seamless pale peach background, soft studio shadow, product advertising" },
  { slug: "product-skincare", aspect: "1:1", prompt: "a frosted glass skincare serum bottle with a dropper on a pale mint stone pedestal, seamless mint background, soft shadow, product advertising" },
  { slug: "package", aspect: "1:1", prompt: "a kraft cardboard shipping box with a pastel tissue paper peeking out, on a seamless pale butter yellow background, soft studio shadow, ecommerce advertising" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/dashboard/", import.meta.url).pathname;

const COMMON =
  "bright high-key advertising photography, photorealistic, soft diffused daylight, airy light pastel palette, light background, "
  + "low contrast, gentle soft shadows, crisp detail, clean negative space for a headline, no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, numbers, logo, watermark, screen text, ui, distorted hands, extra fingers, deformed face, blurry, low resolution, "
  + "dark, low-key, harsh contrast, deep black shadows, night, neon, oversaturated, cartoon, illustration, cluttered";

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((arg) => !arg.startsWith("--"));
const exists = (path) => access(path).then(() => true, () => false);

if (args.includes("--dry")) {
  for (const shot of SHOTS) console.log(`${shot.slug} · ${shot.aspect}\n  ${shot.prompt}, ${COMMON}`);
  process.exit(0);
}
if (!KEY) {
  console.error("Missing VENICE_API_KEY — run with `node --env-file=<path>/.env.local`.");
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

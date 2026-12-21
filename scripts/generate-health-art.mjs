/**
 * Photography for the 62 Health & Fitness cards, rendered by Seedream 5.5 on
 * Venice with the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-health-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-health-art.mjs
 *   node --env-file=.env.local scripts/generate-health-art.mjs yoga-studio
 *   node --env-file=.env.local scripts/generate-health-art.mjs --force
 *
 * Like the Finance set, it leans high-key on purpose: the gallery's default
 * theme is a light surface, and a dark gym photo glares next to it. Prompts ask
 * for daylight, pale studios and fresh pastel kit; cards add a token veil only
 * where type sits on the photo.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // Training
  { slug: "runner-coast", aspect: "21:9", prompt: "a woman in a pale lilac running outfit running along a bright seaside promenade at soft morning light, motion, wide panoramic, empty sky on the left" },
  { slug: "yoga-studio", aspect: "16:9", prompt: "a woman holding a graceful warrior yoga pose in a sunlit all-white yoga studio with pale oak floor and large windows, plants, airy" },
  { slug: "kettlebell", aspect: "1:1", prompt: "a single pastel mint kettlebell on a pale sand concrete floor, soft studio light, product advertising still life" },
  { slug: "dumbbells", aspect: "4:5", prompt: "a pair of pastel peach and cream hex dumbbells on a light stone plinth, soft shadow, minimal sports product still life" },
  { slug: "cyclist", aspect: "3:2", prompt: "a cyclist on a light road bike riding a sunny coastal road, pale sky, sporty advertising" },
  { slug: "swimmer", aspect: "16:9", prompt: "overhead view of a swimmer doing freestyle in a bright turquoise outdoor pool with lane ropes, sun ripples, fresh and clean" },
  { slug: "boxing", aspect: "3:4", prompt: "a woman in pastel boxing gloves throwing a punch in a bright white minimalist boxing studio, energetic, sunlit" },
  { slug: "pilates", aspect: "4:3", prompt: "a woman on a pale wooden pilates reformer in a calm sunlit studio, cream walls, soft light" },
  { slug: "hiit-class", aspect: "16:9", prompt: "a cheerful group fitness class jumping in a bright airy studio with big windows, pastel sportswear, joyful energy" },
  { slug: "stretching", aspect: "3:4", prompt: "a man stretching hamstrings on a light grey mat in a bright room with morning sunlight, relaxed" },
  { slug: "trail-hike", aspect: "4:5", prompt: "a hiker with a light backpack on a sunny mountain ridge trail above soft clouds, pale blue sky, uplifting" },
  { slug: "climbing", aspect: "3:4", prompt: "a climber on a bright indoor bouldering wall with pastel holds, white walls, daylight" },
  { slug: "tennis", aspect: "3:2", prompt: "a tennis player serving on a pale clay court in bright sunshine, crisp white outfit, dynamic" },
  { slug: "group-run", aspect: "16:9", prompt: "a happy group of friends jogging together through a sunny green park, candid, bright and fresh" },
  // Gear and body
  { slug: "smartwatch", aspect: "1:1", prompt: "a sleek fitness smartwatch with a pale sport band on a light stone surface, blank glowing screen, product advertising macro" },
  { slug: "sneakers", aspect: "4:5", prompt: "a single pastel running shoe floating at an angle over a soft cream background, dynamic product advertising" },
  { slug: "mat-flatlay", aspect: "1:1", prompt: "top-down flat lay of a rolled sage yoga mat, a cork block, a water bottle and a towel on a pale floor, tidy" },
  { slug: "foam-roller", aspect: "4:3", prompt: "a person using a pastel foam roller on the calf in a bright home living room, recovery mood" },
  { slug: "stairs", aspect: "9:16", prompt: "a woman running up wide pale stone outdoor stairs in bright sunlight, vertical, motivated" },
  { slug: "running-track", aspect: "16:9", prompt: "a pale terracotta running track lanes curving under clear daylight, minimal, no people, empty space" },
  // Fuel, sleep, mind
  { slug: "protein-shake", aspect: "3:4", prompt: "a tall glass of strawberry protein smoothie with fresh berries on a bright white kitchen counter, fresh daylight" },
  { slug: "meal-prep", aspect: "16:9", prompt: "neatly arranged meal prep containers with grilled chicken, quinoa and vegetables on a bright marble counter, top-down" },
  { slug: "salad-bowl", aspect: "1:1", prompt: "a colourful healthy grain bowl with avocado, salmon and greens on a pale table, top-down, fresh" },
  { slug: "water-bottle", aspect: "9:16", prompt: "a frosted glass water bottle with lemon slices and condensation on a bright windowsill, vertical, refreshing" },
  { slug: "vitamins", aspect: "1:1", prompt: "pastel vitamin capsules spilling from a small amber glass jar on a white surface, clean healthcare still life" },
  { slug: "sleep-bedroom", aspect: "16:9", prompt: "a serene light bedroom with soft white linen bedding and pale morning light through sheer curtains, calm" },
  { slug: "meditation", aspect: "4:5", prompt: "a woman meditating cross-legged on a cushion by a bright window with plants, serene, soft light" },
  { slug: "spa-recovery", aspect: "4:3", prompt: "a bright minimal spa with a pale stone cold plunge pool, eucalyptus and white towels, calm daylight" },
  // People and care
  { slug: "coach-male", aspect: "1:1", prompt: "a friendly personal trainer in a light grey t-shirt smiling at camera in a bright gym, head and shoulders portrait" },
  { slug: "coach-female", aspect: "3:4", prompt: "a confident female fitness coach in a pastel sports top holding a tablet in a bright studio, smiling" },
  { slug: "gym-interior", aspect: "21:9", prompt: "a wide bright modern gym with pale wood, white walls, large windows and neat equipment, no people, airy" },
  { slug: "doctor-checkup", aspect: "4:3", prompt: "a friendly doctor checking a smiling patient's blood pressure in a bright modern clinic, light tones" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/health/", import.meta.url).pathname;

const COMMON =
  "premium advertising photography, photorealistic, bright airy high-key daylight, pale light palette, fresh pastel accents, soft shadows, "
  + "clean minimal composition, true-to-life colour, no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, logo, watermark, distorted hands, extra fingers, extra limbs, deformed body, blurry, low resolution, cartoon, "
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

/**
 * Photography for the 40 News cards, rendered by Seedream 5.5 on Venice with
 * the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-news-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-news-art.mjs
 *   node --env-file=.env.local scripts/generate-news-art.mjs rocket-launch
 *   node --env-file=.env.local scripts/generate-news-art.mjs --force
 *
 * News is the one family allowed to be dramatic: a launch plume, a storm, a
 * stadium at night. Cards put white type on those under a black scrim (a
 * photo-protection value, not a theme token), and keep the calmer, daylight
 * frames for cards where type sits on a token veil.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // Front page
  { slug: "skyline-dawn", aspect: "21:9", prompt: "a vast glass skyscraper skyline at golden dawn seen from across a calm river, warm sun flare between towers, panoramic, empty sky on the left third" },
  { slug: "parliament", aspect: "16:9", prompt: "a grand neoclassical government building with tall white columns and wide stone steps under a clear blue sky, flags, symmetrical, dignified" },
  { slug: "press-podium", aspect: "3:2", prompt: "an empty press conference podium bristling with many microphones in front of a deep blue backdrop, dramatic spotlight, shallow depth of field" },
  { slug: "newsroom", aspect: "16:9", prompt: "a modern bright newsroom with journalists at long desks, large wall screens glowing, candid, busy, glass walls" },
  { slug: "printing-press", aspect: "16:9", prompt: "close-up of a high speed newspaper printing press with paper ribbons racing over steel rollers, motion blur, industrial" },
  { slug: "reporter", aspect: "1:1", prompt: "a confident female journalist in a navy blazer holding a notebook, head and shoulders portrait, soft window light, neutral grey studio" },
  { slug: "columnist", aspect: "1:1", prompt: "a thoughtful grey-haired male columnist with glasses in a knitted sweater, head and shoulders portrait, warm library light" },
  { slug: "morning-paper", aspect: "4:5", prompt: "a folded morning newspaper with a cup of black coffee and a pair of glasses on a sunlit marble cafe table, top-down, crisp" },
  // Live
  { slug: "rocket-launch", aspect: "9:16", prompt: "real documentary photograph of a tall white rocket lifting off a coastal launch pad at twilight, long telephoto lens, bright exhaust flame and billowing white steam clouds, deep blue sky, vertical" },
  { slug: "storm", aspect: "3:2", prompt: "a towering supercell thunderstorm over flat golden farmland, lightning bolt, dramatic sky, cinematic" },
  { slug: "stadium", aspect: "16:9", prompt: "a packed football stadium at night under bright floodlights, vivid green pitch, crowd as bokeh, aerial wide view" },
  { slug: "wildfire-plane", aspect: "16:9", prompt: "a firefighting aircraft dropping a long red retardant line over dry golden hills with distant smoke, wide, dramatic but clean" },
  { slug: "aurora", aspect: "9:16", prompt: "vivid green and violet aurora borealis over a snowy mountain lake at night, stars, vertical, breathtaking" },
  { slug: "rain-crowd", aspect: "16:9", prompt: "a city crossing seen from above in the rain, dozens of colourful umbrellas crossing a zebra crossing, cinematic" },
  // Numbers and context
  { slug: "trading-floor", aspect: "3:2", prompt: "a modern stock exchange trading floor with walls of glowing green and red market screens, traders silhouetted, cinematic" },
  { slug: "glacier", aspect: "4:5", prompt: "real aerial nature photograph of a natural rugged glacier tongue with deep blue crevasses meeting a dark arctic fjord, small icebergs floating, crisp overcast daylight, vertical, purely natural ice texture" },
  { slug: "solar-farm", aspect: "21:9", prompt: "endless rows of solar panels in a desert at sunrise, long shadows, wind turbines on the horizon, panoramic" },
  { slug: "container-port", aspect: "21:9", prompt: "aerial view of a giant container port with colourful stacked shipping containers and a huge cargo ship, clean daylight, panoramic" },
  { slug: "ballot", aspect: "4:5", prompt: "a hand dropping a folded paper ballot into a clear acrylic ballot box, soft daylight, shallow depth of field, civic" },
  { slug: "chip-wafer", aspect: "1:1", prompt: "a gloved hand holding a shimmering iridescent silicon wafer in a clean room, rainbow reflections, macro, high-tech" },
  { slug: "robot-hand", aspect: "4:5", prompt: "a sleek white humanoid robot hand reaching toward a human hand against a pale grey studio background, minimal, futuristic" },
  { slug: "ev-factory", aspect: "4:3", prompt: "orange robotic arms assembling a white electric car body in a bright modern factory, sparks, symmetrical" },
  { slug: "lab-scientist", aspect: "4:3", prompt: "a scientist in a white coat pipetting blue liquid into test tubes in a bright modern laboratory, clean" },
  { slug: "mars-rover", aspect: "4:3", prompt: "a six-wheeled planetary rover on a rust red rocky desert under a pale butterscotch sky, cinematic" },
  // Culture and listening
  { slug: "red-carpet", aspect: "3:2", prompt: "a glamorous film festival red carpet at dusk with photographers' flashes, elegant guest in a gown, bokeh lights" },
  { slug: "runway", aspect: "9:16", prompt: "a model walking a minimalist fashion runway in a bold sculptural coral outfit, dramatic catwalk lighting, vertical" },
  { slug: "museum", aspect: "4:3", prompt: "visitors admiring a huge colourful abstract painting in a bright white modern art museum, airy" },
  { slug: "podcast-mic", aspect: "1:1", prompt: "a studio broadcast microphone with pop filter and headphones on a desk, warm amber light, shallow depth of field" },
  { slug: "concert", aspect: "16:9", prompt: "a festival main stage at night with beams of coloured light over a crowd with raised hands, energetic" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/news/", import.meta.url).pathname;

const COMMON =
  "real documentary photograph shot on a full-frame camera, award-winning editorial advertising photography, photorealistic, vivid true-to-life colour, strong clean composition, plain real-world background, "
  + "crisp detail, no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, logo, watermark, caption, distorted hands, extra fingers, extra limbs, deformed face, blurry, low resolution, cartoon, gore, injury, "
  + "illustration, flat graphic, vector art, geometric pattern, mural, painting, poster, collage, abstract shapes, retro sci-fi";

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

/**
 * Photography for the 37 Music & Audio cards, rendered by Seedream 5.5 on
 * Venice with the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-music-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-music-art.mjs
 *   node --env-file=.env.local scripts/generate-music-art.mjs synth --force
 *
 * Music is the one family allowed to go dark and saturated: stage light, neon
 * and gel colour are the genre. Product shots stay pastel and high-key so the
 * page alternates loud and quiet, the way a good record does.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // Stage and artists
  { slug: "hero-stage", aspect: "21:9", prompt: "a female pop singer on a huge concert stage seen from behind the crowd, raised hands silhouetted, magenta and amber stage beams cutting through haze, confetti in the air, wide panoramic, empty dark area on the left" },
  { slug: "vocalist", aspect: "4:5", prompt: "editorial portrait of a stylish young R&B singer with a silver chain, lit with pink and blue coloured gel lights, confident gaze, seamless dark backdrop" },
  { slug: "guitarist", aspect: "3:4", prompt: "a young woman with curly hair playing a cream electric guitar in a warm sunlit rehearsal room with plain cream walls, amps and plants, no posters, no signage, candid, joyful" },
  { slug: "violinist", aspect: "3:4", prompt: "an elegant young violinist in a black dress performing on a bright concert hall stage with warm golden light and blurred audience boxes" },
  { slug: "drummer", aspect: "16:9", prompt: "a drummer mid-hit with sticks blurred and a cymbal splash, dramatic warm orange backlight and smoke, energetic rock concert" },
  { slug: "dj-booth", aspect: "9:16", prompt: "a DJ wearing headphones at a mixer in a dark club, hand raised, cyan and violet neon light, lasers and haze, clean dark lower area, no signage, no screens with text, vertical" },
  { slug: "jazz-club", aspect: "21:9", prompt: "an intimate jazz club, a saxophonist under a warm amber spotlight, small round tables with candles, deep red velvet, wide panoramic, empty dark area on the right" },
  { slug: "festival", aspect: "16:9", prompt: "a summer music festival crowd at golden hour, confetti cannons, a big stage with lights in the distance, friends on shoulders, joyful" },
  { slug: "busker", aspect: "4:3", prompt: "a smiling street musician playing an acoustic guitar in a sunny European square with pastel facades, open guitar case at his feet" },
  // Studio and instruments
  { slug: "studio-mic", aspect: "4:5", prompt: "a gold condenser microphone with a round pop filter in a recording studio vocal booth, warm practical lights and acoustic panels, shallow depth of field" },
  { slug: "synth", aspect: "16:9", prompt: "close-up of a colourful analog modular synthesizer with knobs, glowing LEDs and tangled patch cables in orange, teal and pink, product advertising" },
  { slug: "piano-hands", aspect: "3:2", prompt: "hands playing a white grand piano by a tall bright window, soft daylight, sheer curtains, calm and elegant" },
  { slug: "producer", aspect: "16:9", prompt: "a young music producer with headphones at a desk with a laptop, MIDI keyboard and studio monitors at night, purple and blue LED strip light, cosy bedroom studio" },
  { slug: "kid-ukulele", aspect: "4:5", prompt: "a bright yellow ukulele resting on a cream linen sofa next to an open songbook and a cup of cocoa, soft daylight, cheerful pastel home, still life" },
  { slug: "podcast-duo", aspect: "3:2", prompt: "two podcast hosts laughing at a table with broadcast microphones on boom arms in a cosy studio with warm lamps and a bookshelf" },
  // Objects and listening
  { slug: "headphones", aspect: "1:1", prompt: "premium matte cream over-ear wireless headphones floating at an angle over a soft pastel peach background, soft shadow, product advertising" },
  { slug: "earbuds", aspect: "1:1", prompt: "white wireless earbuds in an open charging case on a pastel lilac surface, crisp soft shadow, minimal product advertising" },
  { slug: "speaker", aspect: "4:5", prompt: "a portable fabric bluetooth speaker in sage green on the edge of a sunny swimming pool with water ripples and caustic light, summer advertising" },
  { slug: "cassette", aspect: "1:1", prompt: "a single retro transparent cassette tape lying at an angle on a bright pastel yellow background with a hard sunny shadow, nostalgic product shot, blank label" },
  { slug: "vinyl-stack", aspect: "4:5", prompt: "hands flipping through vinyl records in a wooden crate in a sunny independent record store, colourful sleeves without readable text" },
  { slug: "listening-room", aspect: "3:2", prompt: "a minimal living room with walnut hi-fi speakers, a turntable on a low sideboard, a lounge chair and a large plant, warm afternoon sun" },
  { slug: "car-radio", aspect: "16:9", prompt: "the chrome dashboard radio of a vintage convertible, coastal road and sea at golden hour beyond the windshield, warm nostalgic" },
  { slug: "runner", aspect: "9:16", prompt: "a woman jogging with white headphones on a sunny city waterfront in the morning, motion, energetic, vertical" },
  // Album art
  { slug: "album-a", aspect: "1:1", prompt: "abstract album cover art, glossy liquid chrome blob shapes floating on a soft gradient from lilac to peach, 3D render, clean" },
  { slug: "album-b", aspect: "1:1", prompt: "album cover art, a woman's face partly hidden behind a bouquet of wildflowers, pastel blue sky backdrop, dreamy editorial" },
  { slug: "album-c", aspect: "1:1", prompt: "album cover art, silhouetted palm trees against a huge pink and orange sunset sun, retro synthwave mood, grainy film" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/music/", import.meta.url).pathname;

const COMMON =
  "premium music advertising photography, photorealistic, vivid true-to-life colour, striking editorial composition, "
  + "crisp detail, no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, words, logo, watermark, brand names, distorted hands, extra fingers, extra limbs, deformed instrument, broken strings, "
  + "deformed face, blurry, low resolution, cartoon, illustration, cluttered";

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

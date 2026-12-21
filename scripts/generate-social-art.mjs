/**
 * Photography for the 77 Social cards, rendered by Seedream 5.5 on Venice with
 * the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-social-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-social-art.mjs
 *   node --env-file=.env.local scripts/generate-social-art.mjs reel-dancer
 *   node --env-file=.env.local scripts/generate-social-art.mjs --force
 *
 * Social lives on people and moments, so the brief is warm, candid and
 * colourful: friends, creators, food, travel, a dog. Faces are generated, never
 * real people, and every frame leaves room for UI chrome on top.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // People and profiles
  { slug: "cover-coast", aspect: "21:9", prompt: "a dramatic turquoise ocean coastline with tall sandstone cliffs at golden hour, tiny figure standing on the cliff edge, panoramic, soft warm haze" },
  { slug: "maya", aspect: "4:5", prompt: "a stylish young woman content creator with a short bob haircut and gold hoop earrings smiling at the camera, against a saturated coral pink studio wall, head and shoulders" },
  { slug: "leo", aspect: "1:1", prompt: "a friendly young man with curly dark hair and a denim jacket laughing, head and shoulders portrait, soft daylight, pale blue background" },
  { slug: "zara", aspect: "1:1", prompt: "a joyful young black woman with natural curly hair in a mustard sweater, head and shoulders portrait, warm sunlight, cream background" },
  { slug: "kenji", aspect: "1:1", prompt: "a young east asian man photographer holding a vintage film camera near his face, smiling, head and shoulders portrait, mint green background" },
  { slug: "amara", aspect: "1:1", prompt: "a confident middle-aged woman with silver short hair and red lipstick, head and shoulders portrait, olive green studio background" },
  { slug: "friends-rooftop", aspect: "16:9", prompt: "a group of five diverse friends laughing together on a city rooftop at sunset, string lights, candid, warm, joyful" },
  { slug: "friends-selfie", aspect: "4:5", prompt: "three friends squeezing together for a selfie at a sunny outdoor market, big smiles, candid, colourful" },
  // Posts and feed
  { slug: "latte", aspect: "4:5", prompt: "a beautiful latte art heart in a ceramic cup on a marble cafe table with a croissant, morning sunlight and long shadows, top-down" },
  { slug: "tokyo-neon", aspect: "1:1", prompt: "a narrow tokyo alley at night glowing with pink and blue neon signs reflected on wet pavement, a person with a clear umbrella, cinematic" },
  { slug: "beach-aerial", aspect: "1:1", prompt: "aerial drone view of a turquoise beach with colourful umbrellas in neat rows and white sand, summer, crisp" },
  { slug: "hike-ridge", aspect: "1:1", prompt: "a hiker with a yellow jacket standing on a mountain ridge above a sea of clouds at sunrise, epic, wide" },
  { slug: "reel-dancer", aspect: "9:16", prompt: "a young street dancer mid-jump in a colourful urban mural-free plain concrete plaza, dynamic pose, orange hoodie, golden hour, vertical" },
  { slug: "desk-plants", aspect: "16:9", prompt: "a bright minimalist creative workspace with a laptop, many green plants, a ceramic mug and a notebook, soft window light" },
  { slug: "brunch", aspect: "1:1", prompt: "a colourful brunch table seen from above with avocado toast, berries, pancakes and orange juice, friends' hands reaching in" },
  { slug: "vintage-car", aspect: "4:5", prompt: "a mint green vintage convertible car parked on a sunny palm-lined street, pastel buildings, summer" },
  { slug: "sunflowers", aspect: "4:5", prompt: "a woman in a white dress walking through a vast sunflower field at golden hour, seen from behind, dreamy" },
  { slug: "golden-field", aspect: "21:9", prompt: "silhouettes of friends jumping in a golden wheat field at sunset, lens flare, panoramic, joyful" },
  { slug: "portrait-grade", aspect: "4:5", prompt: "a young man in a beige coat on a city bridge, natural flat overcast light, editorial street portrait, half body" },
  { slug: "santorini", aspect: "3:2", prompt: "white and blue domed houses of santorini above the deep blue aegean sea, bougainvillea, bright sunny day" },
  { slug: "pin-ceramics", aspect: "3:4", prompt: "handmade speckled ceramic bowls and vases stacked on a wooden shelf, earthy tones, soft light" },
  { slug: "pin-plants", aspect: "4:5", prompt: "a sunny corner with a rattan chair and many lush houseplants, monstera, cozy interior" },
  { slug: "pin-outfit", aspect: "2:3", prompt: "a full body street style outfit, oversized camel blazer, white sneakers, standing against a plain terracotta wall" },
  { slug: "pin-pastry", aspect: "1:1", prompt: "glossy colourful french macarons arranged on a pastel pink plate, close-up, crisp" },
  // Creators, stories and live
  { slug: "story-surf", aspect: "9:16", prompt: "a surfer riding inside a curling turquoise wave, spray, sunlight, vertical, energetic" },
  { slug: "story-concert", aspect: "9:16", prompt: "a crowd at an outdoor concert at dusk holding up phones with flashlights, confetti in the air, stage lights, vertical" },
  { slug: "live-cooking", aspect: "16:9", prompt: "a cheerful young chef creator cooking pasta in a bright home kitchen and talking to a phone on a tripod, steam, warm light" },
  { slug: "creator-studio", aspect: "3:2", prompt: "a young woman creator filming herself with a ring light and a camera in a colourful home studio, behind the scenes" },
  { slug: "sneaker", aspect: "1:1", prompt: "a single bold colourful running sneaker floating against a plain lilac studio background, product advertising shot, dramatic soft shadow" },
  { slug: "lens-face", aspect: "9:16", prompt: "a young woman with freckles looking at the camera with a playful smile, close-up, soft studio light, pastel peach background, vertical" },
  { slug: "video-call", aspect: "9:16", prompt: "a smiling young man waving at the camera from his cozy living room, natural window light, as if on a video call, vertical" },
  { slug: "corgi", aspect: "1:1", prompt: "a happy corgi dog with its tongue out wearing tiny sunglasses on a sunny beach, close-up, funny" },
  // Communities and events
  { slug: "climb-club", aspect: "16:9", prompt: "a diverse group of friends at a colourful indoor bouldering gym cheering a climber on the wall, energetic" },
  { slug: "dinner-party", aspect: "4:3", prompt: "a long outdoor dinner table under string lights with friends raising glasses at dusk, warm, festive" },
  { slug: "run-club", aspect: "3:2", prompt: "a city run club of smiling people running together along a river at sunrise, motion, bright" },
  { slug: "festival", aspect: "16:9", prompt: "a summer music festival crowd with hands in the air and colourful smoke, sunset, wide" },
  { slug: "road-trip", aspect: "1:1", prompt: "friends sitting on the roof of a vintage camper van on a desert road at sunset, laughing" },
  { slug: "birthday-cake", aspect: "1:1", prompt: "a colourful birthday cake with lit candles and sprinkles, balloons and confetti around, festive, close-up" },
  { slug: "book-club", aspect: "4:3", prompt: "a cozy book club of friends sitting on sofas with books and tea, warm lamp light, laughing" },
  { slug: "pottery-class", aspect: "4:5", prompt: "hands shaping wet clay on a spinning pottery wheel, warm light, close-up, tactile" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/social/", import.meta.url).pathname;

const COMMON =
  "real photograph shot on a full-frame camera, award-winning lifestyle advertising photography, photorealistic, vivid true-to-life colour, candid and warm, strong clean composition, "
  + "crisp detail, no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, logo, watermark, caption, user interface, phone screen overlay, distorted hands, extra fingers, extra limbs, deformed face, blurry, low resolution, cartoon, "
  + "illustration, flat graphic, vector art, painting, poster, collage";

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

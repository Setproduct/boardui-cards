/**
 * Photography for the 48 Travel & Transportation cards, rendered by Seedream
 * 5.5 on Venice with the "Advertising" style preset.
 *
 *   node --env-file=.env.local scripts/generate-travel-art.mjs --dry
 *   node --env-file=.env.local scripts/generate-travel-art.mjs
 *   node --env-file=.env.local scripts/generate-travel-art.mjs santorini
 *   node --env-file=.env.local scripts/generate-travel-art.mjs --force
 *
 * Unlike Lifestyle (high-key, cream), Travel is saturated on purpose: deep
 * turquoise, golden hour, signal red trains. Cards put type on these photos
 * behind a dark scrim, so the same frame works in both themes.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const SHOTS = [
  // Flights and airports
  { slug: "jet-sunset", aspect: "21:9", prompt: "a modern passenger jet wing above a sea of glowing clouds at golden hour, sun flare on the horizon, wide panoramic, empty sky on the left third" },
  { slug: "window-seat", aspect: "4:5", prompt: "view through an airplane window of snowy Alps peaks under a deep blue sky, the oval window frame in soft focus, a hand resting near the sill" },
  { slug: "business-seat", aspect: "3:2", prompt: "a luxurious lie-flat business class suite on a long-haul airliner, warm ambient lighting, a glass of champagne, a folded blanket, premium cabin" },
  { slug: "airport-terminal", aspect: "16:9", prompt: "a vast modern airport terminal with floor-to-ceiling windows, a jet parked outside at sunrise, a lone traveler silhouette with a carry-on, long shadows" },
  { slug: "traveler-gate", aspect: "3:4", prompt: "a stylish young woman with a carry-on suitcase and a coat over her arm looking out at an airliner through the gate windows, warm sunset light, candid" },
  // Stays and destinations
  { slug: "maldives-villa", aspect: "21:9", prompt: "aerial view of overwater villas on stilts in a vivid turquoise Maldives lagoon, a wooden boardwalk curving across, white sand island, wide panoramic" },
  { slug: "balloons", aspect: "9:16", prompt: "dozens of colourful hot-air balloons rising over the fairy chimneys of Cappadocia at sunrise, pastel pink and orange sky, vertical" },
  { slug: "santorini", aspect: "4:5", prompt: "Santorini whitewashed houses and blue domed church above the deep blue Aegean sea, bougainvillea in the foreground, bright summer sun" },
  { slug: "kyoto", aspect: "3:4", prompt: "a five-storey wooden pagoda in Kyoto framed by blazing red and orange autumn maple leaves, soft morning light, clear sky" },
  { slug: "hotel-pool", aspect: "1:1", prompt: "top-down aerial of a turquoise infinity pool with a single swimmer, white loungers, palm shadows, crisp tropical noon" },
  { slug: "aurora-igloo", aspect: "16:9", prompt: "glass igloo cabins glowing warm in a snowy Lapland forest under a vivid green and violet aurora borealis, starry sky" },
  { slug: "desert-camp", aspect: "9:16", prompt: "a luxury desert camp of canvas tents with lanterns in the Sahara dunes at blue hour, milky way rising above, warm glow, vertical" },
  { slug: "dolomites-hut", aspect: "4:3", prompt: "a wooden alpine mountain hut on a green meadow below the jagged Dolomites peaks, wildflowers, bright clear summer day" },
  { slug: "safari", aspect: "3:2", prompt: "an open safari jeep watching a herd of elephants crossing the golden savanna at sunset, acacia trees, dust in the warm light" },
  { slug: "ryokan", aspect: "4:3", prompt: "real photograph of a serene traditional Japanese ryokan room, plain beige tatami floor, a dark wooden low table with a cup of green tea, plain white shoji paper doors slid open to a green mossy garden with a maple tree, natural soft daylight, calm muted natural colours" },
  { slug: "boutique-hotel", aspect: "4:3", prompt: "a colourful boutique hotel room in Lisbon with a teal velvet armchair, patterned azulejo tiles, tall windows onto a sunny balcony" },
  // Rail, road and sea
  { slug: "swiss-train", aspect: "21:9", prompt: "a bright red Swiss mountain train crossing a curved stone viaduct among snowy Alps peaks and pine forests, blue sky, wide panoramic" },
  { slug: "shinkansen", aspect: "16:9", prompt: "a white Japanese bullet train speeding past with motion blur, Mount Fuji in the background, clear blue sky, dynamic angle" },
  { slug: "sleeper-train", aspect: "4:5", prompt: "a cosy private sleeper train cabin at night with crisp white bedding, warm reading lamp, a window with blurred city lights passing" },
  { slug: "ferry", aspect: "3:2", prompt: "a white passenger ferry cutting across a deep blue Greek sea leaving a white wake, a rocky island with a white village behind, bright sun" },
  { slug: "amalfi-car", aspect: "4:3", prompt: "a cherry red vintage convertible driving along the winding Amalfi coast road above the turquoise sea, colourful cliff villages, sunny" },
  { slug: "ev-charge", aspect: "3:2", prompt: "a sleek white electric car charging at a modern charger beside a mountain lake at dusk, the charging cable glowing, reflective water" },
  { slug: "city-bike", aspect: "4:5", prompt: "a mint green city bike parked on a bridge over an Amsterdam canal with tall gabled houses and tulips in the basket, sunny afternoon" },
  { slug: "vespa", aspect: "1:1", prompt: "a glossy sky blue vintage Vespa scooter parked on a sunny Rome cobblestone street with an ochre wall, product advertising" },
  { slug: "nyc-taxi", aspect: "9:16", prompt: "a yellow New York taxi cab on a wet Manhattan street at night with glowing reflections and tall buildings, cinematic, vertical" },
  { slug: "cruise", aspect: "16:9", prompt: "a sleek modern white cruise ship anchored in a turquoise bay of a Caribbean island with palm trees, aerial view, sunny" },
  { slug: "metro", aspect: "16:9", prompt: "a sleek modern metro train arriving at a clean bright underground station with motion blur, architectural lighting, a few commuters" },
  // Trip tools
  { slug: "iceland-road", aspect: "16:9", prompt: "an empty two-lane road leading straight towards dramatic Icelandic mountains under moody bright sky, green moss on black lava fields" },
  { slug: "suitcase", aspect: "1:1", prompt: "a single glossy coral hard-shell carry-on suitcase standing at a slight angle on a seamless soft peach background, soft studio shadow, product advertising" },
  { slug: "passport", aspect: "1:1", prompt: "top-down flat lay of a navy passport with colourful travel stamps on its pages, a boarding pass, sunglasses and a coffee on a pale linen surface" },
  { slug: "tuk-tuk", aspect: "4:3", prompt: "a colourful tuk-tuk in a vibrant Bangkok street at dusk with neon signs and street food stalls, motion, warm light" },
  { slug: "backpacker", aspect: "4:5", prompt: "real DSLR photograph, a young hiker seen from behind with a big orange backpack standing on a rocky ridge looking over a misty green mountain valley at sunrise, real person, natural light, outdoor adventure photography" },
  { slug: "cable-car", aspect: "3:4", prompt: "empty alpine cable car line: a steel haul cable stretched diagonally across a crisp blue sky over snowy dramatic peaks and a deep valley, the cable runs from upper left to lower right, no gondola, no cabin, no people, clean open sky, vertical" },
];

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";
const OUT_DIR = new URL("../public/travel/", import.meta.url).pathname;

const COMMON =
  "premium travel advertising photography, photorealistic, vivid saturated colour, crisp detail, cinematic composition, "
  + "clean negative space for a headline, true-to-life, no text, no letters, no logos, no watermark";
const NEGATIVE =
  "text, letters, logo, watermark, signage text, airline livery text, distorted hands, extra fingers, deformed face, blurry, low resolution, "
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

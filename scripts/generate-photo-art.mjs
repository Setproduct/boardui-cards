/**
 * Lifestyle photography for the card gallery, rendered by Seedream 5.5 on
 * Venice with the "Advertising" style preset. One script, one set per page.
 *
 *   node --env-file=.env.local scripts/generate-photo-art.mjs --set crm
 *   node --env-file=.env.local scripts/generate-photo-art.mjs --set shopping
 *   node --env-file=.env.local scripts/generate-photo-art.mjs --set crm --force
 *   node --env-file=.env.local scripts/generate-photo-art.mjs --set crm hq-glass
 *
 * Every shot is cast for a specific card, so each prompt fixes the aspect ratio
 * the card crops to and leaves calm negative space where UI will sit on top.
 * Studio cut-outs for product tiles are a different job — see
 * `generate-shopping-art.mjs`.
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const CRM = [
  { slug: "deal-handshake", aspect: "16:9", prompt: "two business partners shaking hands across a sunlit oak table in a modern glass office, warm golden hour light, shallow depth of field, confident smiles, negative space on the left" },
  { slug: "contact-elena", aspect: "3:4", prompt: "editorial portrait of a confident woman in her late thirties, head of procurement, charcoal blazer, standing in a bright minimalist office with soft window light, looking at camera, upper body" },
  { slug: "contact-marcus", aspect: "1:1", prompt: "close studio portrait of a friendly bearded man in his forties wearing a navy knit polo, warm smile, soft beige seamless background, head and shoulders" },
  { slug: "contact-aiko", aspect: "1:1", prompt: "close studio portrait of a young East Asian woman with a short bob haircut in a cream turtleneck, calm confident expression, soft sage green seamless background, head and shoulders" },
  { slug: "meeting-call", aspect: "4:3", prompt: "laptop on a tidy walnut desk showing a blurred video call grid of colleagues, ceramic coffee cup and notebook beside it, morning daylight, cozy modern home office" },
  { slug: "call-agent", aspect: "1:1", prompt: "portrait of a smiling sales representative wearing a slim headset microphone, mid-conversation, dark moody office background with soft blue rim light" },
  { slug: "hq-glass", aspect: "16:9", prompt: "modern corporate headquarters with a curved glass facade and greenery terraces under a clear blue sky, architectural photography, low angle, clean composition" },
  { slug: "team-win", aspect: "16:9", prompt: "diverse sales team celebrating a closed deal in a bright open-plan office, high fives and laughter, paper confetti in the air, candid motion" },
  { slug: "contract-sign", aspect: "4:5", prompt: "top-down close-up of a hand signing a printed contract with a premium black fountain pen on a light stone desk, crisp shadows, minimal props" },
  { slug: "cafe-owner", aspect: "4:5", prompt: "portrait of a proud cafe owner in a linen apron standing behind the counter of her specialty coffee shop, espresso machine and pastries softly blurred behind her, warm light" },
  { slug: "conference", aspect: "21:9", prompt: "large tech conference keynote hall seen from the audience, speaker on a stage with dramatic blue and violet stage lights, silhouettes of attendees, cinematic wide shot" },
  { slug: "warehouse", aspect: "3:2", prompt: "bright modern logistics warehouse with tall orderly shelving, a worker with a tablet checking inventory, clean industrial light" },
  { slug: "florist", aspect: "3:2", prompt: "boutique flower shop interior with buckets of fresh seasonal blooms, a florist arranging a bouquet, soft natural light, vibrant colours" },
  { slug: "studio", aspect: "3:2", prompt: "architecture studio with large drafting tables, scale models of white buildings and a designer reviewing blueprints, airy daylight" },
];

/* Products from the shopping catalogue, photographed in use rather than on a
   seamless — the campaign family needs a scene, not a cut-out. */
const SHOPPING = [
  { slug: "kettle-morning", aspect: "16:9", prompt: "a brushed steel gooseneck pour-over kettle pouring a thin stream of water into a glass coffee dripper on a pale oak kitchen counter, early morning sun beams and soft steam, calm empty space on the left" },
  { slug: "backpack-trail", aspect: "3:4", prompt: "a hiker from behind wearing a waxed olive canvas rolltop backpack with tan leather straps, standing on a misty mountain ridge at sunrise, warm rim light, backpack is the hero" },
  { slug: "candle-evening", aspect: "4:5", prompt: "a lit amber glass candle with a wooden wick on a linen-covered side table at dusk, a stack of books and a ceramic vase beside it, deep warm tones and soft shadows" },
  { slug: "desk-setup", aspect: "21:9", prompt: "minimal desk setup on a walnut desk with a compact mechanical keyboard, an aluminium laptop stand with a laptop, a felt desk mat and a small brass lamp, large window with soft daylight, wide panoramic composition" },
  { slug: "kitchen-flatlay", aspect: "1:1", prompt: "top-down flat lay of a seasoned cast iron skillet with fried eggs and herbs, copper measuring cups, an olive wood spoon and a speckled stoneware plate on a light stone counter, crisp natural light" },
  { slug: "beanie-street", aspect: "3:4", prompt: "fashion editorial portrait of a young woman wearing a rust orange ribbed merino beanie and an oatmeal wool coat on a snowy city street, soft bokeh city lights, cold blue hour" },
  { slug: "picnic-tote", aspect: "16:9", prompt: "a natural canvas tote bag spilling fresh bread, peaches and a glass water carafe onto a striped picnic blanket in a sunlit park, golden afternoon light, joyful summer mood" },
];

/* Education: learners, teachers and campus life — each framed for one card. */
const EDUCATION = [
  { slug: "lecture-hall", aspect: "16:9", prompt: "bright modern university lecture hall with tiered wooden seats, engaged diverse students with laptops listening to a lecturer, warm sunlight through tall windows, calm empty space on the left" },
  { slug: "design-student", aspect: "3:4", prompt: "young creative woman student sketching on a large drawing tablet in a colourful design studio, pinned posters and colour swatches softly blurred behind, vivid saturated tones, upper body" },
  { slug: "video-lesson", aspect: "16:9", prompt: "charismatic male teacher explaining at a glass whiteboard covered with hand-drawn diagrams, filmed for an online course, soft key light, cinematic shallow depth of field" },
  { slug: "live-teacher", aspect: "9:16", prompt: "smiling young female teacher streaming a live online class from a cozy home studio, ring light reflection in her eyes, bookshelf and plants behind, vertical portrait" },
  { slug: "tutor", aspect: "3:4", prompt: "editorial portrait of a warm confident male math tutor in his fifties with grey beard and round glasses, knit cardigan, standing in a sunlit classroom with a chalkboard blurred behind" },
  { slug: "library-student", aspect: "4:5", prompt: "young man student reading in a grand old university library with arched windows and endless bookshelves, golden afternoon light, contemplative mood" },
  { slug: "campus", aspect: "16:9", prompt: "university campus quad at golden hour with red brick buildings, ivy, students walking and sitting on the lawn, warm cinematic light" },
  { slug: "robotics", aspect: "4:5", prompt: "adult engineering university students in their twenties assembling a small wheeled robot on a workbench in a maker lab, glowing LEDs and circuit boards, focused faces, vibrant teal and orange lighting" },
  { slug: "chemistry", aspect: "3:2", prompt: "close-up of a student in safety goggles pouring a bright blue liquid between glass flasks in a clean modern chemistry lab, vivid colours" },
  { slug: "music", aspect: "3:2", prompt: "adult woman cellist in her thirties playing a cello in a warm wooden conservatory rehearsal room, sheet music on a stand, dramatic golden side light" },
  { slug: "coding", aspect: "3:2", prompt: "two students pair-programming at a large monitor in a modern coding bootcamp, colourful syntax-highlighted screen glow, night atmosphere" },
  { slug: "art-class", aspect: "3:2", prompt: "adult evening painting workshop, grown-up learners painting colourful abstract canvases on wooden easels, paint palettes and brushes, bright skylight studio, vivid colours" },
  { slug: "graduation", aspect: "4:3", prompt: "joyful graduates throwing their caps into a clear blue sky, gowns fluttering, low angle, celebratory motion" },
  { slug: "language", aspect: "1:1", prompt: "young woman with over-ear headphones practicing a foreign language on her phone in a sunny cafe, smiling and speaking, warm bokeh" },
  { slug: "study-desk", aspect: "1:1", prompt: "top-down flat lay of an open notebook with neat handwritten notes, highlighters, sticky notes, a stack of textbooks and a cup of tea on a light oak desk, crisp natural light" },
];

/* Entertainment: film stills, posters, stages and play — each framed for one card. */
const ENTERTAINMENT = [
  { slug: "cinema-hall", aspect: "21:9", prompt: "audience in a dark cinema hall lit by the projector beam, faces glowing with blue and amber light, popcorn in hand, dust in the light beam, cinematic wide shot, calm dark space on the left" },
  { slug: "poster-scifi", aspect: "2:3", prompt: "lone astronaut in a white spacesuit standing on a glowing magenta and teal alien planet, giant ringed planet rising in the sky, epic sci-fi film key art, lots of empty sky at the top" },
  { slug: "poster-thriller", aspect: "2:3", prompt: "silhouette of a detective in a trench coat and hat under a single streetlamp in thick night fog, wet cobblestones, deep teal and amber noir film key art, empty space at the top" },
  { slug: "poster-roadtrip", aspect: "2:3", prompt: "joyful family in a vintage mint green convertible driving through a desert canyon at golden hour, retro summer comedy film key art, bright warm colours, empty sky at the top" },
  { slug: "poster-horror", aspect: "2:3", prompt: "abandoned lighthouse on a cliff during a violent storm at night, lightning, single eerie red light in the window, dark horror film key art" },
  { slug: "drama-still", aspect: "16:9", prompt: "cinematic film still of a woman in a red coat standing on a rainy neon-lit Tokyo street at night, reflections on wet asphalt, anamorphic look, shallow depth of field" },
  { slug: "series-kitchen", aspect: "16:9", prompt: "cinematic still from a restaurant drama series, intense young chef plating a dish in a busy professional kitchen, flames from the stove, warm tungsten light" },
  { slug: "nature-doc", aspect: "16:9", prompt: "humpback whale breaching out of the ocean at sunset, water spray glowing gold, nature documentary cinematography" },
  { slug: "concert-crowd", aspect: "16:9", prompt: "huge arena concert crowd with hands in the air, powerful stage light beams in violet and orange, confetti falling, euphoric energy, wide shot" },
  { slug: "singer", aspect: "9:16", prompt: "female pop singer performing on stage holding a microphone under a pink and violet spotlight, haze and sparkles, vertical portrait, confident expression" },
  { slug: "vinyl", aspect: "1:1", prompt: "close-up of a black vinyl record spinning on a walnut turntable, tonearm on the record, warm amber lamp light, cozy listening room" },
  { slug: "dj", aspect: "4:5", prompt: "DJ with headphones mixing on decks in a dark nightclub, neon cyan and magenta lights, crowd silhouettes and haze behind" },
  { slug: "podcast", aspect: "1:1", prompt: "two podcast hosts laughing into broadcast microphones in a cozy studio with acoustic panels and warm practical lights" },
  { slug: "festival", aspect: "3:4", prompt: "outdoor summer music festival at sunset, crowd silhouettes, a glowing ferris wheel and stage lights, dreamy golden and pink sky" },
  { slug: "comedy", aspect: "4:5", prompt: "stand-up comedian on a small stage with a red brick wall behind him, single spotlight, microphone stand, mid-joke expressive gesture" },
  { slug: "gamer", aspect: "16:9", prompt: "young woman gamer with a headset playing on a PC in a room lit with RGB purple and cyan lights, intense focused face lit by the screen" },
  { slug: "game-world", aspect: "3:4", prompt: "epic fantasy landscape with floating islands, waterfalls falling into clouds and a glowing crystal castle at sunrise, cinematic video game key art, rich saturated colours" },
  { slug: "friends-couch", aspect: "3:2", prompt: "group of friends on a cozy sofa watching a movie at night, laughing, sharing a big bowl of popcorn, faces lit by the TV glow, warm living room" },
  { slug: "popcorn", aspect: "1:1", prompt: "striped red and white popcorn bucket overflowing with popcorn, kernels flying in the air, vivid crimson studio background, high-speed product photography" },
  { slug: "theater", aspect: "3:2", prompt: "grand opera theatre interior with red velvet seats, golden balconies and a glowing stage behind a parted red curtain" },
  { slug: "arcade", aspect: "4:5", prompt: "row of retro arcade cabinets glowing with neon pink and blue light in a dark arcade, reflective floor" },
  { slug: "streamer", aspect: "9:16", prompt: "young man game streamer with headphones reacting excitedly at his desk, microphone arm, neon purple room lights, vertical portrait" },
];

/* Food & Drink: deliberately high-key. Every frame is bright, airy and
   pastel-leaning so the photos sit calmly next to the light theme instead of
   punching a dark hole in the page. */
const FOOD_LIGHT = "bright high-key lighting, airy pale background, soft diffused daylight, gentle shadows, fresh appetizing colours";
const FOOD = [
  { slug: "brunch-table", aspect: "21:9", prompt: `overhead view of a long sunlit brunch table on a white linen cloth with avocado toast, berries, croissants, juice glasses and hands of friends reaching in, calm empty space on the left, ${FOOD_LIGHT}` },
  { slug: "burger", aspect: "1:1", prompt: `gourmet double cheeseburger with sesame bun, melting cheddar, lettuce and tomato on a pale butter yellow seamless background, centered hero product shot, ${FOOD_LIGHT}` },
  { slug: "pasta", aspect: "4:5", prompt: `bowl of fresh tagliatelle with tomato sauce, basil leaves and shaved parmesan on a cream linen napkin, a fork twirling pasta, ${FOOD_LIGHT}` },
  { slug: "sushi", aspect: "16:9", prompt: `elegant sushi and sashimi platter on a pale grey stone slab with chopsticks, salmon nigiri and maki rolls, minimal Japanese styling, empty space on the left, ${FOOD_LIGHT}` },
  { slug: "pizza", aspect: "1:1", prompt: `top-down neapolitan margherita pizza with blistered crust, fresh mozzarella and basil on white marble, flour dusting, ${FOOD_LIGHT}` },
  { slug: "poke-bowl", aspect: "1:1", prompt: `top-down colourful poke bowl with salmon, avocado, edamame, mango and sesame in a white ceramic bowl on a pale sage background, ${FOOD_LIGHT}` },
  { slug: "ramen", aspect: "3:4", prompt: `steaming bowl of tonkotsu ramen with soft egg, chashu and spring onion in a white bowl, chopsticks lifting noodles, light wooden counter, ${FOOD_LIGHT}` },
  { slug: "tacos", aspect: "3:2", prompt: `three street tacos with grilled chicken, pickled onion, cilantro and lime wedges on a pale terracotta plate, sunny outdoor table, ${FOOD_LIGHT}` },
  { slug: "pancakes", aspect: "4:5", prompt: `tall stack of fluffy pancakes with blueberries and raspberries, maple syrup pouring down, pale blue background, ${FOOD_LIGHT}` },
  { slug: "croissants", aspect: "3:2", prompt: `golden butter croissants on a light wooden board in a bright French bakery, flaky layers, morning sun, ${FOOD_LIGHT}` },
  { slug: "latte", aspect: "4:5", prompt: `top-down cappuccino with perfect rosetta latte art in a white ceramic cup on a pale oak table, a small cookie beside it, ${FOOD_LIGHT}` },
  { slug: "iced-coffee", aspect: "9:16", prompt: `tall glass of iced latte with milk swirling into coffee, ice cubes and condensation, pastel peach background, vertical composition, ${FOOD_LIGHT}` },
  { slug: "spritz", aspect: "3:4", prompt: `orange spritz cocktail in a wine glass with ice and an orange slice on a sunny white terrace table, Mediterranean summer, ${FOOD_LIGHT}` },
  { slug: "wine-pour", aspect: "16:9", prompt: `white wine being poured into a glass on an outdoor table overlooking sunny green vineyard hills, bokeh, ${FOOD_LIGHT}` },
  { slug: "smoothie", aspect: "2:3", prompt: `pink berry smoothie in a tall glass with a paper straw, fresh strawberries and blueberries around, pastel pink background, ${FOOD_LIGHT}` },
  { slug: "matcha", aspect: "1:1", prompt: `matcha latte in a ceramic cup with a bamboo whisk and matcha powder on a pale stone surface, top-down, ${FOOD_LIGHT}` },
  { slug: "lemonade", aspect: "4:5", prompt: `glass pitcher of fresh lemonade with lemon slices, mint and ice, two glasses on a white garden table in sunshine, ${FOOD_LIGHT}` },
  { slug: "beer-flight", aspect: "3:2", prompt: `craft beer tasting flight of four glasses from pale to amber on a light wooden paddle in a bright modern taproom, ${FOOD_LIGHT}` },
  { slug: "chef", aspect: "3:4", prompt: `portrait of a smiling female chef in a white jacket holding a plated dish in a bright white open kitchen, upper body, looking at camera, ${FOOD_LIGHT}` },
  { slug: "restaurant", aspect: "16:9", prompt: `bright airy modern restaurant interior with light wood tables, rattan chairs, green plants and big windows, calm, empty space on the left, ${FOOD_LIGHT}` },
  { slug: "courier", aspect: "4:5", prompt: `friendly delivery courier on a bicycle with a mint insulated food delivery backpack on a sunny pastel city street, smiling, ${FOOD_LIGHT}` },
  { slug: "market", aspect: "3:2", prompt: `farmers market stall with wooden crates of fresh tomatoes, peaches, greens and lemons, bright morning sun, ${FOOD_LIGHT}` },
  { slug: "avocado-toast", aspect: "1:1", prompt: `avocado toast on sourdough with poached egg, chili flakes and microgreens on a white plate, top-down on pale linen, ${FOOD_LIGHT}` },
  { slug: "cake", aspect: "3:4", prompt: `elegant strawberry cream layer cake with fresh berries on a white cake stand, pastel pink backdrop, one slice cut out, ${FOOD_LIGHT}` },
  { slug: "ice-cream", aspect: "9:16", prompt: `three waffle cones of pastel gelato pistachio strawberry and vanilla held up against a clear pale blue summer sky, vertical, ${FOOD_LIGHT}` },
  { slug: "ingredients", aspect: "16:9", prompt: `top-down flat lay of recipe ingredients on white marble: tomatoes, garlic, basil, olive oil, dry pasta, parmesan and a wooden spoon, neatly arranged, empty space on the right, ${FOOD_LIGHT}` },
  { slug: "sourdough", aspect: "4:5", prompt: `freshly baked rustic sourdough loaf with a crisp scored crust on a light linen cloth, flour dust, warm morning light, ${FOOD_LIGHT}` },
  { slug: "steak", aspect: "3:2", prompt: `sliced medium-rare steak with roasted vegetables and herb butter on a white plate on a bright restaurant table, ${FOOD_LIGHT}` },
  { slug: "donuts", aspect: "1:1", prompt: `glazed donuts with pastel pink and mint icing and sprinkles arranged on a pale pink background, top-down, playful, ${FOOD_LIGHT}` },
  { slug: "tea", aspect: "3:2", prompt: `glass teapot of herbal tea with dried flowers and two glass cups on a white table by a sunny window, ${FOOD_LIGHT}` },
  { slug: "salad", aspect: "4:5", prompt: `fresh greek salad with tomatoes, cucumber, olives and feta in a white bowl, hands drizzling olive oil, ${FOOD_LIGHT}` },
  { slug: "dumplings", aspect: "1:1", prompt: `bamboo steamer basket of delicate dim sum dumplings with soy dipping sauce on a pale table, steam rising, top-down, ${FOOD_LIGHT}` },
];

/* Productivity: calm, high-key workspaces. Pale wood, white walls, soft
   daylight and pastel paper — bright enough to sit beside the light theme
   without punching a hole in the page. */
const PROD_LIGHT = "bright high-key lighting, airy white and pale oak palette, soft diffused morning daylight, gentle shadows, calm pastel accents, clean minimal styling";
const PRODUCTIVITY = [
  { slug: "desk-morning", aspect: "21:9", prompt: `minimal pale oak desk by a big sunny window with an open laptop, a ceramic coffee cup, a linen notebook and a small potted plant, wide panoramic composition, large calm empty white wall on the left, ${PROD_LIGHT}` },
  { slug: "planner-flatlay", aspect: "1:1", prompt: `top-down flat lay of an open paper weekly planner with pastel sticky notes, a pencil, paper clips and a small cup of tea on a white desk, ${PROD_LIGHT}` },
  { slug: "focus-woman", aspect: "3:4", prompt: `young woman wearing white over-ear headphones working calmly on a laptop in a bright airy loft, deep focus, plants and white walls softly blurred, upper body, ${PROD_LIGHT}` },
  { slug: "sticky-wall", aspect: "16:9", prompt: `glass wall covered with neat rows of pastel yellow, pink and mint sticky notes, a hand placing one more note, bright modern office behind, shallow depth of field, ${PROD_LIGHT}` },
  { slug: "team-whiteboard", aspect: "3:2", prompt: `small diverse product team planning together at a large whiteboard with simple diagrams, smiling and pointing, bright white studio office, candid, ${PROD_LIGHT}` },
  { slug: "coffee-laptop", aspect: "4:5", prompt: `top-down view of a silver laptop, a latte with art, an open dotted notebook and a pen on a pale oak table, hands typing, ${PROD_LIGHT}` },
  { slug: "hourglass", aspect: "1:1", prompt: `elegant glass hourglass with pale sand trickling, standing on a white stone surface against a soft pastel sky blue background, product photography, ${PROD_LIGHT}` },
  { slug: "home-office", aspect: "4:3", prompt: `bright scandinavian home office corner with a white desk, an ergonomic chair, a monitor, shelves of books and many green plants, sunlight on the floor, ${PROD_LIGHT}` },
  { slug: "calm-reading", aspect: "9:16", prompt: `woman relaxing in a cosy armchair by a tall sunny window reading a paper book, a cup of tea and a plant beside her, offline calm moment, vertical, ${PROD_LIGHT}` },
  { slug: "pen-notebook", aspect: "4:5", prompt: `macro close-up of a fountain pen writing a neat checklist in a dotted cream notebook, soft bokeh, ${PROD_LIGHT}` },
  { slug: "tomato-timer", aspect: "1:1", prompt: `red tomato shaped kitchen timer on a pale peach seamless background, centered product hero shot, soft shadow, ${PROD_LIGHT}` },
  { slug: "standup", aspect: "3:2", prompt: `team of five colleagues having a short standing meeting with coffee cups in a bright open office with big windows, relaxed and engaged, ${PROD_LIGHT}` },
  { slug: "cowork", aspect: "3:4", prompt: `bright modern coworking space with long light wooden tables, people working on laptops, hanging plants and skylights, ${PROD_LIGHT}` },
  { slug: "workation", aspect: "16:9", prompt: `laptop and a cup of coffee on a wooden deck table overlooking a calm alpine lake and mountains on a bright clear morning, remote work, calm empty sky on the right, ${PROD_LIGHT}` },
  { slug: "wall-calendar", aspect: "4:5", prompt: `paper wall calendar pinned to a white wall with pastel round stickers marking days, a small plant shelf below, ${PROD_LIGHT}` },
  { slug: "headphones-desk", aspect: "16:9", prompt: `white wireless headphones resting on a closed laptop next to a glass of water and a small succulent on a pale desk, empty space on the left, ${PROD_LIGHT}` },
  { slug: "paper-files", aspect: "3:2", prompt: `neat stack of pastel colour folders and documents with paper clips on a white desk, organised, top-down angle, ${PROD_LIGHT}` },
];

const SETS = {
  productivity: { shots: PRODUCTIVITY, dir: "productivity" },
  crm: { shots: CRM, dir: "crm" },
  shopping: { shots: SHOPPING, dir: "shopping/scenes" },
  education: { shots: EDUCATION, dir: "education" },
  entertainment: { shots: ENTERTAINMENT, dir: "entertainment" },
  food: { shots: FOOD, dir: "food" },
};

const KEY = process.env.VENICE_API_KEY;
const ENDPOINT = "https://api.venice.ai/api/v1/image/generate";

const COMMON =
  "premium advertising photography, photorealistic, natural skin texture, true-to-life colour, "
  + "no text, no letters, no logos, no watermark";
const NEGATIVE = "text, letters, logo, watermark, distorted hands, extra fingers, blurry, low resolution, cartoon, illustration";

const args = process.argv.slice(2);
const force = args.includes("--force");
const setName = args[args.indexOf("--set") + 1] ?? "crm";
const set = SETS[setName];
if (!args.includes("--set") || !set) {
  console.error(`Pass --set ${Object.keys(SETS).join("|")}`);
  process.exit(1);
}
const SHOTS = set.shots;
const OUT_DIR = new URL(`../public/${set.dir}/`, import.meta.url).pathname;
const only = args.filter((arg, index) => !arg.startsWith("--") && args[index - 1] !== "--set");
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
  const body = await response.json();
  const base64 = body.images?.[0];
  if (!base64) throw new Error(`no image: ${JSON.stringify(body).slice(0, 200)}`);
  return Buffer.from(base64, "base64");
}

async function run(shot) {
  const file = join(OUT_DIR, `${shot.slug}.webp`);
  if (!force && !only.length && (await exists(file))) return console.log(`· ${shot.slug} kept`);
  const raw = await render(shot);
  // A moderated shot comes back as a flat black frame; refuse to ship it.
  const { channels } = await sharp(raw).stats();
  if (channels.slice(0, 3).every((c) => c.max < 8)) throw new Error("blank frame (filtered) — reword the prompt");
  // 1600px on the long edge covers a 2x retina card without shipping 4K.
  const out = await sharp(raw).resize({ width: 1600, height: 1600, fit: "inside" }).webp({ quality: 80 }).toBuffer();
  await writeFile(file, out);
  console.log(`✓ ${shot.slug} (${Math.round(out.length / 1024)} KB)`);
}

await mkdir(OUT_DIR, { recursive: true });
const jobs = SHOTS.filter((shot) => !only.length || only.includes(shot.slug));
let cursor = 0;
let failed = 0;
await Promise.all(
  Array.from({ length: 3 }, async () => {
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

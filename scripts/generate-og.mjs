// Builds 1200×630 social cards from the card shots: a title on the start side,
// three real cards fanned on the end side. One per category, one per family.
//   node scripts/generate-og.mjs
// Reads components/application/gallery/families.ts, writes public/og/<key>.png.
import { readFile, mkdir, rm } from "node:fs/promises";
import sharp from "sharp";

const W = 1200;
const H = 630;
const src = await readFile("components/application/gallery/families.ts", "utf8");
const FAMILIES = JSON.parse(src.match(/FAMILIES: Record<string, Family\[\]> = (\{[\s\S]*?\n\});\n/)[1]);
const cfg = await readFile("components/application/gallery/site-config.ts", "utf8");
const LABELS = Object.fromEntries([...cfg.matchAll(/id: "([^"]+)",\s*label: "([^"]+)"/g)].map((m) => [m[1], m[2]]));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Greedy wrap by character budget; SVG has no text layout of its own. */
function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    if ((line + " " + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function textLayer({ eyebrow, title, count }) {
  const lines = wrap(title, 16);
  const tspans = lines.map((l, i) => `<tspan x="72" dy="${i === 0 ? 0 : 68}">${esc(l)}</tspan>`).join("");
  return Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" fill="#f4f4f5"/>
    <text x="72" y="110" font-family="Inter, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" fill="#71717a" letter-spacing="1">${esc(eyebrow.toUpperCase())}</text>
    <text x="72" y="196" font-family="Inter, Helvetica, Arial, sans-serif" font-size="60" font-weight="700" fill="#18181b" letter-spacing="-1.5">${tspans}</text>
    <text x="72" y="540" font-family="Inter, Helvetica, Arial, sans-serif" font-size="28" font-weight="500" fill="#52525b">${esc(count)}</text>
    <text x="72" y="580" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" font-weight="500" fill="#a1a1aa">BoardUI Cards · open-source React + Tailwind</text>
  </svg>`);
}

/** A card shot, scaled to a fixed width, with rounded corners and a hairline. */
async function tile(file, width) {
  const img = sharp(file).resize({ width });
  const { height } = await img.toBuffer({ resolveWithObject: true }).then((r) => r.info);
  const r = 28;
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${r}" fill="#fff"/></svg>`);
  const ring = Buffer.from(`<svg width="${width}" height="${height}"><rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="${r}" fill="none" stroke="#e4e4e7"/></svg>`);
  const buf = await img.composite([{ input: mask, blend: "dest-in" }, { input: ring }]).png().toBuffer();
  return { buf, height };
}

async function render(key, { eyebrow, title, count, shots }) {
  const layers = [];
  const picks = shots.slice(0, 3);
  const widths = [300, 300, 300];
  const xs = [560, 720, 880];
  for (let i = 0; i < picks.length; i++) {
    const { buf, height } = await tile(picks[i], widths[i]);
    // Crop tall cards so the fan stays inside the frame.
    const h = Math.min(height, 520);
    const cropped = h < height ? await sharp(buf).extract({ left: 0, top: 0, width: widths[i], height: h }).toBuffer() : buf;
    const top = Math.round((H - h) / 2) + (i === 1 ? -16 : 16);
    layers.push({ input: cropped, left: xs[i], top: Math.max(24, top) });
  }
  await sharp(textLayer({ eyebrow, title, count }))
    .composite(layers)
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(`public/og/${key}.png`);
}

await rm("public/og", { recursive: true, force: true });
await mkdir("public/og", { recursive: true });

let made = 0;
for (const [id, families] of Object.entries(FAMILIES)) {
  const label = LABELS[id] ?? id;
  const all = families.flatMap((f) => f.cards);
  // Category card: one card from each of the first three families.
  const spread = families.slice(0, 3).map((f) => f.cards[0]).filter(Boolean);
  await render(id, {
    eyebrow: "Card design examples",
    title: `${label} card UI design`,
    count: `${all.length} cards in ${families.length} families · light and dark`,
    shots: spread.map((c) => `public/shots/${id}/${c.n}-light.webp`),
  });
  made++;
  for (const f of families) {
    await render(`${id}-${f.slug}`, {
      eyebrow: `${label} card designs`,
      title: f.title,
      count: `${f.cards.length} cards · light and dark`,
      shots: f.cards.slice(0, 3).map((c) => `public/shots/${id}/${c.n}-light.webp`),
    });
    made++;
  }
}
console.log(`${made} og images`);

// Generates responsive WebP variants for the card art and a dimension manifest
// for every local image. Run: node scripts/build-image-variants.mjs
import { readdir, stat, writeFile, mkdir } from "node:fs/promises";
import { join, relative, extname, sep, dirname } from "node:path";
import sharp from "sharp";

const ROOT = "public";
const OUT_DIR = join(ROOT, "img");
const MANIFEST = "utils/image-manifest.json";
const SKIP = new Set(["og", "shots", "img", "brand", "ai-chat", "templates", "carousel"]);
const VARIANTS = {
  finance: [400, 800],
  dashboard: [400, 800],
  crm: [400, 800],
  education: [400, 800],
  entertainment: [400, 800],
  food: [400, 800],
  health: [400, 800],
  lifestyle: [400, 800],
  maps: [400, 800],
  music: [400, 800],
  news: [400, 800],
  photo: [400, 800],
  productivity: [400, 800],
  social: [400, 800],
  travel: [400, 800],
  utilities: [400, 800],
  home: [360],
  products: [360],
  shopping: [400, 800],
  avatars: [128],
};

async function walk(dir) {
  const out = [];
  for (const name of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, name.name);
    if (name.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const manifest = {};
const todo = [];

for (const folder of await readdir(ROOT, { withFileTypes: true })) {
  if (!folder.isDirectory() || SKIP.has(folder.name)) continue;
  for (const file of await walk(join(ROOT, folder.name))) {
    if (!/\.(webp|png|jpe?g|svg)$/i.test(file)) continue;
    const url = "/" + relative(ROOT, file).split(sep).join("/");
    const meta = await sharp(file).metadata();
    manifest[url] = { w: meta.width ?? 0, h: meta.height ?? 0 };
    const sizes = VARIANTS[folder.name];
    if (!sizes || !meta.width) continue;
    for (const w of sizes) {
      if (meta.width <= w) continue;
      const out = join(OUT_DIR, url.replace(/^\//, "").replace(extname(url), `-${w}.webp`));
      todo.push({ file, out, w });
    }
  }
}

for (const file of await readdir(ROOT, { withFileTypes: true })) {
  if (!file.isFile() || !/\.(webp|png|jpe?g|svg)$/i.test(file.name)) continue;
  const meta = await sharp(join(ROOT, file.name)).metadata();
  manifest["/" + file.name] = { w: meta.width ?? 0, h: meta.height ?? 0 };
}

for (const dir of new Set(todo.map((t) => dirname(t.out)))) await mkdir(dir, { recursive: true });
let done = 0;
for (let i = 0; i < todo.length; i += 8) {
  await Promise.all(
    todo.slice(i, i + 8).map((t) =>
      sharp(t.file).resize({ width: t.w, withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toFile(t.out),
    ),
  );
  done += Math.min(8, todo.length - i);
  process.stdout.write(`\r${done}/${todo.length}`);
}
console.log(`\nvariants: ${todo.length}`);

const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
await writeFile(MANIFEST, JSON.stringify(sorted) + "\n");
console.log(`manifest: ${Object.keys(sorted).length} images -> ${MANIFEST}`);

// Shoots every card in the gallery, in both themes, and records the family
// structure each page renders, so the SEO family pages (/designs/...) can be
// built without touching the client gallery pages.
//   npx next build && npx next start -p 3400   # in one terminal
//   node scripts/shoot-cards.mjs [base] [only,ids]
// Writes public/shots/<category>/<n>-<theme>.webp and
// components/application/gallery/families.ts.
import { chromium } from "playwright";
import { mkdir, rm, writeFile, readFile } from "node:fs/promises";
import sharp from "sharp";

const base = process.argv[2] ?? "http://localhost:3400";
const only = process.argv[3]?.split(",");
const MAX_W = 720; // stored width cap; shown at ~360px, so 2x on retina

const ROUTES = {
  crm: "/crm",
  dashboard: "/dashboards",
  education: "/education",
  entertainment: "/entertainment",
  finance: "/finance",
  food: "/food",
  health: "/health",
  lifestyle: "/lifestyle",
  maps: "/maps",
  music: "/music",
  news: "/news",
  photo: "/photo",
  productivity: "/productivity",
  shopping: "/shopping",
  social: "/social",
  travel: "/travel",
  utilities: "/utilities",
};

/** "The price" -> "price", "Words and other people" -> "words-and-other-people". */
const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/^the\s+/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const browser = await chromium.launch();
const errors = [];
const OUT = "components/application/gallery/families.ts";
let manifest = {};
if (only) {
  // Partial run: keep the other categories from the last full run.
  const prev = await readFile(OUT, "utf8").catch(() => "");
  const json = prev.match(/FAMILIES: Record<string, Family\[\]> = (\{[\s\S]*?\n\});\n/)?.[1];
  if (json) manifest = JSON.parse(json);
}

for (const [id, route] of Object.entries(ROUTES)) {
  if (only && !only.includes(id)) continue;
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
  page.on("pageerror", (e) => errors.push(`${id}: ${e.message}`));
  await page.goto(`${base}${route}`, { waitUntil: "networkidle", timeout: 180000 });
  await page.addStyleTag({ content: ".gallery-topbar{position:static!important}" });

  // Fire every reveal and lazy image, then let entrances settle.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  await page.evaluate(() =>
    Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; })))),
  );
  await page.waitForTimeout(1500);

  const families = await page.evaluate(() =>
    [...document.querySelectorAll("main section.fx-section[id]")].map((section) => {
      const h2 = section.querySelector("h2");
      const range = h2?.querySelector("span")?.textContent?.trim() ?? "";
      const title = (h2?.childNodes[0]?.textContent ?? "").trim();
      const note = section.querySelector(":scope > p")?.textContent?.trim() ?? "";
      const cards = [...section.querySelectorAll("figure:has(> figcaption > span.tabular-nums:first-child)")].map((figure) => {
        const caption = figure.querySelector(":scope > figcaption");
        const spans = caption ? [...caption.querySelectorAll(":scope > span")] : [];
        return {
          n: Number(spans[0]?.textContent ?? 0),
          name: spans[1]?.textContent?.trim() ?? "",
          motion: spans[2]?.textContent?.trim() ?? "",
        };
      });
      return { section: section.id, title, range, note, cards };
    }),
  );

  const dir = `public/shots/${id}`;
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });

  const sizes = new Map();
  // Only gallery tiles: a card may hold its own <figure> without a caption.
  const figures = page.locator("main section.fx-section[id] figure:has(> figcaption > span.tabular-nums:first-child)");
  const count = await figures.count();
  for (const theme of ["light", "dark"]) {
    await page.evaluate((t) => document.documentElement.classList.toggle("dark", t === "dark"), theme);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(300);
    for (let i = 0; i < count; i++) {
      const figure = figures.nth(i);
      let n = i + 1;
      try {
        n = Number(await figure.locator("> figcaption > span").first().textContent({ timeout: 5000 }));
        const card = figure.locator("> *").first();
        await card.scrollIntoViewIfNeeded();
        await page.waitForTimeout(120);
        const png = await card.screenshot({ animations: "disabled", timeout: 15000 });
        const img = sharp(png);
        const meta = await img.metadata();
        const w = Math.min(MAX_W, meta.width ?? MAX_W);
        await img.resize({ width: w }).webp({ quality: 78 }).toFile(`${dir}/${n}-${theme}.webp`);
        if (theme === "light") sizes.set(n, { w, h: Math.round((w * (meta.height ?? w)) / (meta.width ?? w)) });
      } catch (e) {
        errors.push(`${id} #${n} ${theme}: ${e.message.split("\n")[0]}`);
      }
    }
  }

  manifest[id] = families.map((f) => ({
    ...f,
    slug: slugify(f.title),
    // A card's own inner <figure> can mimic a tile caption; only shot tiles count.
    cards: f.cards.filter((c) => sizes.has(c.n)).map((c) => ({ ...c, ...sizes.get(c.n) })),
  }));
  console.log(id, families.map((f) => `${slugify(f.title)}(${f.cards.length})`).join(" "));
  await page.close();
  await writeManifest();
}
await browser.close();

async function writeManifest() {
const body = `/* Generated by scripts/shoot-cards.mjs — do not edit by hand. */
export type FamilyCard = { n: number; name: string; motion: string; w: number; h: number };
export type Family = { section: string; title: string; range: string; note: string; slug: string; cards: FamilyCard[] };

export const FAMILIES: Record<string, Family[]> = ${JSON.stringify(manifest, null, 2)};

export const cardShotSrc = (category: string, n: number, theme: "light" | "dark") =>
  \`/shots/\${category}/\${n}-\${theme}.webp\`;
`;
await writeFile(OUT, body);
}
console.log(errors.length ? errors.join("\n") : "no errors");

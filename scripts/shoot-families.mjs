// Per-family screenshots of the eight new Shopping families. Full-page captures
// of the Shopping page exceed 5 MB once 43 cards are on it, and a family is the
// unit worth inspecting anyway.
//
// Two capture rules, both learned from the output:
//   1. Walk the whole page down once and wait for every <img> to settle, or
//      `loading="lazy"` images are still blank when a family is shot.
//   2. Freeze the sticky top bar while cropping. Playwright's element shot
//      paints whatever overlaps the box, so a sticky bar lands in the middle of
//      a family that happens to sit behind it.
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3400";
const outDir = "verification/families";
const families = ["poster", "spec", "editorial", "price", "shelf", "proof", "action", "edge"];
const phoneFamilies = ["poster", "spec", "price", "action"];

/** Scroll through the document once so every lazy image starts loading. */
async function warm(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.75);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((done) => setTimeout(done, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.evaluate(() =>
    Promise.all(
      [...document.images].map((img) =>
        img.complete && img.naturalWidth > 0
          ? null
          : new Promise((done) => {
              img.addEventListener("load", done, { once: true });
              img.addEventListener("error", done, { once: true });
            }),
      ),
    ),
  );
  await page.waitForTimeout(300);
}

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();

for (const theme of ["light", "dark"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto(`${base}/shopping`, { waitUntil: "networkidle", timeout: 120000 });

  if (theme === "dark") {
    await page.evaluate(() => document.documentElement.classList.add("dark"));
  }
  await page.addStyleTag({ content: ".gallery-topbar { position: static !important; }" });
  await warm(page);

  for (const name of families) {
    const section = await page.$(`#family-${name}`);
    if (!section) continue;
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await section.screenshot({ path: `${outDir}/family-${name}-${theme}.png` });
  }

  await page.close();
}

const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
await phone.goto(`${base}/shopping`, { waitUntil: "networkidle", timeout: 120000 });
await phone.addStyleTag({ content: ".gallery-topbar { position: static !important; }" });
await warm(phone);

for (const name of phoneFamilies) {
  const section = await phone.$(`#family-${name}`);
  if (!section) continue;
  await section.scrollIntoViewIfNeeded();
  await phone.waitForTimeout(300);
  await section.screenshot({ path: `${outDir}/phone-${name}.png` });
}
await phone.close();

await browser.close();
console.log(`Wrote ${families.length} families × 2 themes plus ${phoneFamilies.length} phone shots to ${outDir}.`);

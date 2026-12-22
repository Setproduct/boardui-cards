// The README cover: the home page hero at 1600×840, shot from the running app
// so it always matches the current design. 1600 / 840 = 1.9:1, the ratio of the
// 1200×630 social card, so nothing needs cropping.
//   node scripts/shoot-readme-cover.mjs [base]
// Writes docs/readme-cover.png. Re-run it after the hero or the cards change.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3400";
const VIEW = { width: 1600, height: 840 };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: VIEW, deviceScaleFactor: 2, reducedMotion: "reduce" });
try {
  await page.goto(`${base}/`, { waitUntil: "networkidle", timeout: 180000 });
  await page.addStyleTag({
    content: `
      nextjs-portal { display: none !important; }
      html { scroll-behavior: auto !important; }
      ::-webkit-scrollbar { display: none; }
    `,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  const shot = await page.screenshot({ type: "png" });
  await mkdir("docs", { recursive: true });
  const sharp = (await import("sharp")).default;
  await sharp(shot)
    .resize(1600, 840, { fit: "cover", position: "top" })
    .toColourspace("srgb")
    .png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 })
    .toFile("docs/readme-cover.png");
  console.log("docs/readme-cover.png");
} finally {
  await page.close();
  await browser.close();
}

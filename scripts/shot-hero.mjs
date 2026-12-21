// The phone hero and the first family, in both themes: the full-page phone shot
// of /shopping is 7 MB, past what the screenshot reader accepts.
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3400";
const browser = await chromium.launch();

for (const theme of ["light", "dark"]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await page.goto(`${base}/shopping`, { waitUntil: "networkidle", timeout: 120000 });
  if (theme === "dark") {
    await page.evaluate(() => document.documentElement.classList.add("dark"));
  }
  await page.waitForTimeout(500);
  await page.screenshot({ path: `verification/families/phone-hero-${theme}.png` });
  // Second screen: the hero's controls and the first format section heading.
  await page.evaluate(() => window.scrollTo(0, 700));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `verification/families/phone-hero2-${theme}.png` });
  await page.close();
}

await browser.close();
console.log("Wrote phone-hero-{light,dark}.png and phone-hero2-{light,dark}.png.");

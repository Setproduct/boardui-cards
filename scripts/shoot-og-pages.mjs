// Section OG images, cut from the live pages rather than drawn: one 1512×794
// viewport at 2x, resized into the 1.91:1 box. The home page shot becomes the
// site-wide public/og.png; each category page becomes public/og/<id>.png.
//   node scripts/shoot-og-pages.mjs [base] [id,id]
// The guide (/cards) has chapters, not cards, and keeps the site-wide /og.png.
// scripts/generate-og.mjs owns the per-family images and leaves these alone.
import { chromium } from "playwright";
import sharp from "sharp";

const base = process.argv[2] ?? "http://localhost:3400";
const only = process.argv[3]?.split(",");

/** 1512 / 794 is 1200 / 630: the shot needs no crop, only a downscale. */
const VIEW = { width: 1512, height: 794 };

const ROUTES = {
  home: "/",
  shopping: "/shopping",
  crm: "/crm",
  education: "/education",
  entertainment: "/entertainment",
  food: "/food",
  dashboard: "/dashboards",
  finance: "/finance",
  health: "/health",
  lifestyle: "/lifestyle",
  travel: "/travel",
  music: "/music",
  photo: "/photo",
  maps: "/maps",
  news: "/news",
  productivity: "/productivity",
  social: "/social",
  utilities: "/utilities",
};

const browser = await chromium.launch();
let made = 0;
const failures = [];

for (const [id, route] of Object.entries(ROUTES)) {
  if (only && !only.includes(id)) continue;
  // Reduced motion: the pages then show their resting state, so the shot does
  // not depend on when in a loop the shutter fires.
  const page = await browser.newPage({ viewport: VIEW, deviceScaleFactor: 2, reducedMotion: "reduce" });
  try {
    await page.goto(`${base}${route}`, { waitUntil: "networkidle", timeout: 180000 });
    await page.addStyleTag({
      content: `
        /* Dev-only Next.js badge, and the sticky bar would bake a scrolled state in. */
        nextjs-portal { display: none !important; }
        .gallery-topbar { position: static !important; }
        html { scroll-behavior: auto !important; }
        ::-webkit-scrollbar { display: none; }
      `,
    });
    await page.evaluate(() => document.fonts.ready);
    // Lazy images below the fold never matter, but above it they animate in on
    // scroll; one settle pass makes sure everything in the frame has painted.
    await page.evaluate(() => window.scrollTo(0, 1));
    await page.waitForTimeout(900);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);

    const shot = await page.screenshot({ type: "png" });
    await sharp(shot)
      .resize(1200, 630, { fit: "cover", position: "top" })
      .toColourspace("srgb")
      .png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 })
      .toFile(id === "home" ? "public/og.png" : `public/og/${id}.png`);
    made++;
    console.log(`${id.padEnd(14)} ${route}`);
  } catch (error) {
    failures.push(`${id}: ${error.message.split("\n")[0]}`);
  } finally {
    await page.close();
  }
}

await browser.close();
console.log(`${made} section og images`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}

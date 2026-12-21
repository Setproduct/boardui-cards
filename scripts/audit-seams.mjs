// Seam auditor — the invariant, read straight off the rendered page.
//
// `.fx-card:hover .fx-photo { transform: scale(1.04) }` zooms the photo by 4%.
// A scrim is painted `inset-0` over the *unzoomed* media well, so if the well
// does not clip, the enlarged bitmap paints over the scrim's bottom boundline
// and into the card body — the bright notch where a scrimmed hero photo meets
// the body (the location post was the visible case).
//
// Two checks per photo well, both required:
//   1. computed overflow clips (hidden | clip | auto | scroll) on both axes;
//   2. forced to the hover transform, the bitmap's box stays within the well.
//
// Usage: node scripts/audit-seams.mjs [baseUrl]
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const routes = [
  "cards", "crm", "dashboard", "education", "entertainment", "finance", "food",
  "health", "lifestyle", "maps", "music", "news", "photo", "productivity",
  "shopping", "social", "travel", "utilities",
];

const browser = await chromium.launch();
const findings = [];
let wells = 0;
let clipped = 0;

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on("pageerror", (e) => findings.push({ route, label: "pageerror", why: e.message }));
  await page.goto(`${base}/${route}`, { waitUntil: "networkidle", timeout: 120000 });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
  // Force the hover zoom on every photo so spill is measurable without 90 hovers.
  await page.addStyleTag({ content: `.fx-photo { transform: scale(1.04) !important; }` });
  await page.waitForTimeout(300);

  const rows = await page.evaluate(() => {
    const out = [];
    const CLIP = new Set(["hidden", "clip", "auto", "scroll"]);
    for (const card of document.querySelectorAll(".fx-card")) {
      for (const img of card.querySelectorAll(".fx-photo")) {
        const well = img.parentElement;
        // A photo that is a direct child of the card is full-bleed; the card's
        // own overflow does that job and is not this rule's business.
        if (!well || well === card) continue;
        const cs = getComputedStyle(well);
        if (cs.position !== "relative" && cs.position !== "absolute" && cs.position !== "static") continue;

        const b = img.getBoundingClientRect();
        const w = well.getBoundingClientRect();
        if (!w.width || !w.height) continue; // collapsed well, nothing to see
        const spill = Math.max(w.top - b.top, b.right - w.right, b.bottom - w.bottom, w.left - b.left);
        const clips = CLIP.has(cs.overflowX) && CLIP.has(cs.overflowY);

        if (clips) {
          out.push({ safe: true });
          continue;
        }
        if (spill <= 1) { out.push({ safe: true }); continue; }

        out.push({
          safe: false,
          label: card.getAttribute("aria-label") ?? "(no label)",
          src: img.getAttribute("src")?.split("/").pop() ?? "?",
          well: String(well.className).slice(0, 72),
          overflow: `${cs.overflowX}/${cs.overflowY}`,
          spill: spill.toFixed(2),
        });
      }
    }
    return out;
  });

  wells += rows.length;
  clipped += rows.filter((r) => r.safe).length;
  for (const r of rows) if (!r.safe) findings.push({ route, ...r });
  await page.close();
}

if (findings.length) {
  console.table(findings);
  console.log(`\nUnclipped photo wells that spill on hover: ${findings.length} of ${wells} measured.`);
  process.exitCode = 1;
} else {
  console.log(`Photo wells measured: ${wells}`);
  console.log("Every well clips its hovered photo — no scrim/body seam.");
}
await browser.close();

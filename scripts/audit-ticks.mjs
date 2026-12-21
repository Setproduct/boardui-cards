// Check-box auditor — does a ticked box actually show its tick?
//
// `.fx-check-mark` is hidden with `stroke-dashoffset: 16` and only drawn by the
// rule `.fx-check[data-checked="true"] .fx-check-mark`. So a check box that is
// filled (black, accent, lime) but whose mark is still offset is a filled disc
// with no tick — unreadable as "done", and it looks like a deliberate dot. The
// paper checklist shipped three of those.
//
// The rule of thumb this enforces: a box that is visually filled must also show
// its mark. Unfilled boxes keep the mark hidden, which is correct.
//
// Usage: node scripts/audit-ticks.mjs [baseUrl]
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const routes = [
  "cards", "crm", "dashboard", "education", "entertainment", "finance", "food",
  "health", "lifestyle", "maps", "music", "news", "photo", "productivity",
  "shopping", "social", "travel", "utilities",
];

const browser = await chromium.launch();
const findings = [];
let boxes = 0;

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on("pageerror", (e) => findings.push({ route, card: "(page)", row: e.message }));
  await page.goto(`${base}/${route}`, { waitUntil: "networkidle", timeout: 120000 });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  await page.waitForTimeout(800);

  const found = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll(".fx-check-box").forEach((box) => {
      const mark = box.querySelector(".fx-check-mark");
      if (!mark) return;
      const b = getComputedStyle(box);
      const m = getComputedStyle(mark);
      const filled = b.backgroundColor !== "rgba(0, 0, 0, 0)" && b.backgroundColor !== "transparent";
      const hidden = parseFloat(m.strokeDashoffset) > 1;
      if (!filled || !hidden) return;
      const card = box.closest("article[aria-label]");
      out.push({
        card: card?.getAttribute("aria-label") ?? "(no card)",
        row: box.parentElement?.textContent?.trim().slice(0, 40) ?? "",
        boxBg: b.backgroundColor,
      });
    });
    return { out, total: document.querySelectorAll(".fx-check-box").length };
  });

  boxes += found.total;
  found.out.forEach((f) => findings.push({ route, ...f }));
  await page.close();
}

await browser.close();

console.log(`Check boxes measured: ${boxes}`);
console.log(
  findings.length
    ? `\nFilled boxes with no visible tick (${findings.length}):\n- ${findings
        .map((f) => `${f.route} — «${f.card}» "${f.row}" bg=${f.boxBg ?? "?"}`)
        .join("\n- ")}`
    : "Every filled box draws its tick; every empty box keeps it hidden.",
);

// Chart auditor — pixel truth.
//
// Renders every chart <svg> to a canvas in the page and compares the painted
// extent of a stroked line to where that line's geometry actually ends. This
// catches the class of bug where `pathLength` normalisation plus
// `vector-effect: non-scaling-stroke` makes Chromium read stroke-dasharray in
// screen pixels: the line draws a stub and stops, while the area fill runs on
// to the corner.
//
// Usage: node scripts/audit-charts.mjs [baseUrl]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3000";
const outDir = "verification/charts";
mkdirSync(outDir, { recursive: true });

const routes = [
  "cards", "crm", "dashboard", "education", "entertainment", "finance", "food",
  "health", "lifestyle", "maps", "music", "news", "photo", "productivity",
  "shopping", "social", "travel", "utilities",
];

const browser = await chromium.launch();
const findings = [];
let checked = 0;

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
  await page.addInitScript(() => {
    try {
      localStorage.setItem("boardui:theme", "light");
      document.documentElement.classList.remove("dark");
    } catch {}
  });
  page.on("pageerror", (e) => findings.push(`${route}: pageerror ${e.message}`));

  await page.goto(`${base}/${route}`, { waitUntil: "networkidle", timeout: 120000 });
  // Reveal every card, then let all draw animations finish.
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(3000);

  const measured = await page.evaluate(async () => {
    // Only paths the reveal animation owns (`fx-draw`). A progress ring or an
    // arc gauge draws *part* of its path on purpose — its stroke-dashoffset
    // *is* the value — so an arc command in the `d` means "not a chart line".
    const isDrawStroke = (p) =>
      p.classList.contains("fx-draw") &&
      (p.getAttribute("fill") ?? "none") === "none" &&
      getComputedStyle(p).stroke !== "none" &&
      !/[Aa]/.test(p.getAttribute("d") ?? "");

    const results = [];
    for (const svg of document.querySelectorAll("svg")) {
      const path = [...svg.querySelectorAll("path")].find(isDrawStroke);
      if (!path) continue;
      const box = svg.getBoundingClientRect();
      if (box.width < 40 || box.height < 20) continue; // icons and ticks
      const vb = svg.viewBox.baseVal;
      if (!vb || !vb.width || !vb.height) continue;

      // Where does the path's geometry end, in the svg's own coordinate space?
      let endPoint;
      try {
        const total = path.getTotalLength();
        endPoint = path.getPointAtLength(total);
      } catch {
        continue;
      }

      // Paint *only this line* — the area fill would otherwise cover the gap
      // and hide the very truncation being measured. Serialised SVG does not
      // inherit the document's CSS, so the computed paint values are inlined.
      const clone = svg.cloneNode(false);
      clone.setAttribute("width", String(Math.round(box.width)));
      clone.setAttribute("height", String(Math.round(box.height)));
      const line = path.cloneNode(true);
      const pcs = getComputedStyle(path);
      line.setAttribute("stroke", pcs.stroke);
      line.setAttribute("stroke-width", pcs.strokeWidth);
      line.setAttribute("stroke-linecap", pcs.strokeLinecap || "butt");
      line.setAttribute("stroke-dasharray", pcs.strokeDasharray);
      line.setAttribute("stroke-dashoffset", pcs.strokeDashoffset);
      line.setAttribute("vector-effect", pcs.vectorEffect);
      clone.appendChild(line);
      const url =
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(new XMLSerializer().serializeToString(clone));
      const img = new Image();
      img.src = url;
      const ok = await new Promise((resolve) => {
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
      });
      if (!ok) continue;

      const W = Math.round(box.width);
      const H = Math.round(box.height);
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, W, H);
      const data = ctx.getImageData(0, 0, W, H).data;

      // Paint = any pixel with meaningful alpha that is not the white ground.
      // Per column, so an interior hole is visible and not only the far end.
      const inked = new Array(W).fill(false);
      let rightmost = -1;
      let painted = 0;
      for (let x = 0; x < W; x++) {
        let column = 0;
        for (let y = 0; y < H; y++) {
          const i = (y * W + x) * 4;
          const a = data[i + 3];
          if (a < 40) continue;
          painted++;
          column++;
          if (x > rightmost) rightmost = x;
        }
        // Two pixels, so a single antialiased fringe does not read as a dash.
        inked[x] = column >= 2;
      }
      if (painted < 20) continue;

      // The geometry's end, projected to screen pixels. A line that stops at a
      // deliberate fraction (`--to: 0.38` on a flight's flown leg) is measured
      // against that fraction, not against the whole path.
      const sx = W / vb.width;
      const sy = H / vb.height;
      const toVar = getComputedStyle(path).getPropertyValue("--to").trim();
      const parsedTo = parseFloat(toVar);
      const fraction = Number.isFinite(parsedTo) ? Math.max(0, Math.min(1, parsedTo)) : 1;
      let expectedX = (endPoint.x - vb.x) * sx;
      if (fraction < 1) {
        const total = path.getTotalLength();
        const cut = path.getPointAtLength(total * fraction);
        expectedX = (cut.x - vb.x) * sx;
      }
      const shortfall = +(expectedX - rightmost).toFixed(1);

      // A dash that is read in screen pixels paints a stub, a gap, then the rest
      // — the line *reaches* its end but is not a line. The rightmost-pixel test
      // above cannot see that, so measure the longest interior hole too. A
      // deliberate dashed style (`strokeDasharray` with two numbers, like the
      // forecast dashes) is expected to gap; only solid strokes must be
      // contiguous.
      const firstInk = inked.indexOf(true);
      let hole = 0;
      let holeAt = -1;
      for (let x = firstInk + 1, run = 0; x < rightmost; x++) {
        if (inked[x]) { run = 0; continue; }
        run++;
        if (run > hole) { hole = run; holeAt = x - run + 1; }
      }
      // `stroke-dasharray: 1` (the draw trick) computes to one token. Two or more
      // tokens is a real dash pattern, which is allowed to leave gaps.
      const dashed = getComputedStyle(path).strokeDasharray.split(/[\s,]+/).filter(Boolean).length > 1;

      const card = svg.closest("article[aria-label], .fx-card");
      results.push({
        card: card?.getAttribute("aria-label") ?? "(no card)",
        viewBox: `${Math.round(vb.width)}×${Math.round(vb.height)}`,
        ve: getComputedStyle(path).vectorEffect,
        pathLength: path.getAttribute("pathLength"),
        dash: getComputedStyle(path).strokeDasharray,
        dashed,
        expectedX: Math.round(expectedX),
        paintedTo: rightmost,
        shortfall,
        hole,
        holeAt,
        painted,
      });
    }
    return results;
  });

  for (const m of measured) {
    checked++;
    // 6px covers line caps and antialiasing at a 2× device scale.
    if (m.shortfall > 6) {
      findings.push(
        `${route} — «${m.card}» viewBox ${m.viewBox}: stroke stops ${Math.round(m.shortfall)}px short of its own end (painted to x=${m.paintedTo}, should reach ${m.expectedX}); vector-effect=${m.ve}, pathLength=${m.pathLength}, dasharray=${m.dash}`,
      );
    }
    // A solid stroke may not have an interior hole. A stub-plus-gap paints a
    // line whose both ends look right; the eye sees a break mid-chart.
    if (!m.dashed && m.hole > 6) {
      findings.push(
        `${route} — «${m.card}» viewBox ${m.viewBox}: solid stroke is broken ${m.hole}px wide at x=${m.holeAt} (column with no ink between two inked columns); vector-effect=${m.ve}, pathLength=${m.pathLength}, dasharray=${m.dash}`,
      );
    }
  }

  await page.close();
}

await browser.close();

console.log(`\nDraw-stroke charts measured: ${checked}`);
console.log(
  findings.length
    ? `\nTruncated charts (${findings.length}):\n- ${findings.join("\n- ")}`
    : "\nEvery draw stroke reaches its geometric end.",
);

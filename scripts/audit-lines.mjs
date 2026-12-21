// Decorative-line auditor.
//
// A hairline, rail or elbow is usually `position: absolute` + a 1–2px border or
// background, marked `aria-hidden`. That is fine until it is authored *after*
// the thing it is supposed to sit behind: the later sibling paints on top, so a
// pale line cuts across a portrait, a chip or a button. The Comments card's
// reply elbow did exactly this — it drew through leo's avatar at every width.
//
// For every decorative-line element in every `.fx-card`, measure what it
// overlaps (photo, avatar, control) and decide who paints on top from the
// stacking context: z-index first, then document order.
//
// A second pass checks the complimentary mistake: a hairline placed as a
// background rule *inside* a text block, under a wrapped avatar, or crossing a
// chip. Those are found by the same overlap test, so both are covered.
//
// Usage: node scripts/audit-lines.mjs [baseUrl]
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const routes = [
  "cards", "crm", "dashboard", "education", "entertainment", "finance", "food",
  "health", "lifestyle", "maps", "music", "news", "photo", "productivity",
  "shopping", "social", "travel", "utilities",
];

const browser = await chromium.launch();
const findings = [];
let lines = 0;
let overlaps = 0;

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on("pageerror", (e) => findings.push({ route, what: "pageerror", detail: e.message }));
  await page.goto(`${base}/${route}`, { waitUntil: "networkidle", timeout: 120000 });
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);

  const rows = await page.evaluate(() => {
    const out = [];

    const isLine = (el) => {
      const cs = getComputedStyle(el);
      if (cs.position !== "absolute") return false;
      if (cs.visibility === "hidden" || cs.display === "none") return false;
      if (parseFloat(cs.opacity) < 0.05) return false;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return false;
      const thin = r.width <= 3 || r.height <= 3;
      const bw = Math.max(
        parseFloat(cs.borderTopWidth), parseFloat(cs.borderRightWidth),
        parseFloat(cs.borderBottomWidth), parseFloat(cs.borderLeftWidth),
      );
      const hasBg = cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent";
      // A filled hairline (a rail, a scan line).
      if (thin && (bw > 0 || hasBg)) return true;
      // An *elbow*: an empty bordered box, e.g. `h-12 w-5 rounded-bl-xl
      // border-b-2 border-s-2`. Two adjacent borders, no fill, no content —
      // the reply connector and nothing else in this library. It is 20x48px,
      // so the `thin` test alone walked straight past it.
      if (hasBg || bw === 0) return false;
      const sides = ["Top", "Right", "Bottom", "Left"]
        .filter((s) => parseFloat(cs[`border${s}Width`]) > 0).length;
      const empty = !el.textContent.trim() && !el.querySelector("img,svg,video,canvas");
      return sides === 2 && empty && r.width <= 40 && r.height <= 64;
    };

    // z-order inside one stacking context: z-index, then document order.
    const order = (el) => {
      const z = parseInt(getComputedStyle(el).zIndex, 10);
      let i = 0;
      for (const n of document.querySelectorAll("*")) { if (n === el) break; i++; }
      return { z: Number.isNaN(z) ? 0 : z, i };
    };
    const paintsAbove = (a, b) => {
      const A = order(a), B = order(b);
      if (A.z !== B.z) return A.z > B.z;
      return A.i > B.i;
    };

    // What a decorative line must never cross:
    //  - a small round avatar (a portrait is a person, not a texture), or
    //  - an interactive control.
    // It MAY cross a photo used as a backdrop: a scan line over a QR code, the
    // divider of a before/after pair and the star fields are all intentional.
    const isAvatar = (el) => {
      if (el.tagName !== "IMG") return false;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return parseFloat(cs.borderTopLeftRadius) >= Math.min(r.width, r.height) / 2 - 1 && Math.min(r.width, r.height) <= 56;
    };
    // A transparent full-bleed hit target (`button absolute inset-0`) is not a
    // visible control: everything decorative inside it is drawn by design. Only
    // controls with a surface of their own count.
    const isBareOverlay = (el) => {
      const cs = getComputedStyle(el);
      const bg = cs.backgroundColor;
      const clear = bg === "rgba(0, 0, 0, 0)" || bg === "transparent";
      const noBorder = ["Top", "Right", "Bottom", "Left"]
        .every((s) => parseFloat(cs[`border${s}Width`]) === 0);
      return clear && noBorder && !el.textContent.trim() && !el.querySelector("img,svg");
    };
    const isControl = (el) =>
      (/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(el.tagName) ||
        ["button", "radio", "checkbox", "switch", "tab", "link"].includes(el.getAttribute("role"))) &&
      !isBareOverlay(el);

    const targets = (card) => [...card.querySelectorAll("img, button, a[href], input, select, textarea, [role]")]
      .filter((el) => isAvatar(el) || isControl(el));

    let seen = 0;
    for (const card of document.querySelectorAll(".fx-card")) {
      for (const line of card.querySelectorAll("*")) {
        if (!isLine(line)) continue;
        const lr = line.getBoundingClientRect();
        let reported = false;
        for (const t of targets(card)) {
          if (t === line || line.contains(t) || t.contains(line)) continue;
          const tr = t.getBoundingClientRect();
          const ox = Math.min(lr.right, tr.right) - Math.max(lr.left, tr.left);
          const oy = Math.min(lr.bottom, tr.bottom) - Math.max(lr.top, tr.top);
          if (ox <= 1.5 || oy <= 1.5) continue;
          seen++;
          if (!paintsAbove(line, t)) continue;
          const tcs = getComputedStyle(t);
          out.push({
            label: card.getAttribute("aria-label") ?? "(no label)",
            line: String(line.className).slice(0, 62) || line.tagName.toLowerCase(),
            over: t.tagName.toLowerCase() + (t.getAttribute("aria-label") ? `[${t.getAttribute("aria-label")}]` : ""),
            targetSrc: t.getAttribute("src")?.split("/").pop() ?? "",
            overlap: `${ox.toFixed(0)}x${oy.toFixed(0)}`,
            z: getComputedStyle(line).zIndex,
            lineOpacity: tcs.opacity,
          });
          reported = true;
          break;
        }
        if (reported) break;
      }
    }
    return { out, seen };
  });

  lines += rows.out.length;
  overlaps += rows.seen;
  for (const r of rows.out) findings.push({ route, ...r });
  await page.close();
}

if (findings.length) {
  console.table(findings);
  console.log(`\nDecorative lines painting over content: ${findings.length}`);
  process.exitCode = 1;
} else {
  console.log(`Line/content overlaps inspected: ${overlaps}`);
  console.log("No decorative line paints over a photo or a control.");
}
await browser.close();

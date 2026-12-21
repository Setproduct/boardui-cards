// Does a step track's knob actually land on the word for its step?
//
// The transfer tracker drew a rail and four labels under it, and looked plausible in a
// screenshot. Measured, it was three mistakes stacked:
//
//   1. the rail was inset by `mx-2` (a fixed 8px) while the label row was not inset at
//      all, so the two coordinate systems started 8px apart;
//   2. the knob walked 0 / 33.3 / 66.7 / 100% of the rail, while four equal columns put
//      their centres at 12.5 / 37.5 / 62.5 / 87.5% — a ladder that can never meet;
//   3. the first and last labels were `text-start` / `text-end`, so their glyphs sat
//      against the edge instead of under the centre they were meant to mark.
//
// The working geometry is to inset the rail by half a column on each side: the rail's
// ends are then exactly under the first and last label's centre, and every step lands on
// a word. This asserts that geometrically, at every page width and every step, and it
// asserts it with the painted glyph box rather than the label cell — `text-center` on a
// cell whose text overflows still looks right and still puts the word off its mark.
//
// It reads the step from `aria-current="step"` rather than from a counter, so a control
// that advances state in a different order cannot make the check agree with itself.
import { chromium } from "playwright";

const base = process.argv?.[2] ?? "http://localhost:3000";
const TOLERANCE = 1.5; // px; sub-pixel layout rounding only

const CASES = [
  {
    route: "finance",
    card: 'article[aria-label="International transfer tracker"]',
    label: "transfer tracker",
    next: /Next step/i,
  },
];

const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

/* Everything this needs, measured in one round trip: the rail's box, each label's
   painted glyph box, the knob's box and the announced step. */
const probe = (root) => {
  const ol = root.querySelector("ol");
  const items = [...ol.querySelectorAll("li")];
  const glyph = (li) => {
    const range = document.createRange();
    range.selectNodeContents(li);
    const r = range.getBoundingClientRect();
    return { text: li.textContent.trim(), left: r.left, right: r.right, centre: r.left + r.width / 2 };
  };
  const labels = items.map(glyph);

  // The knob is the small round thing on the rail; the rail is its nearest ancestor that
  // is a long, thin bar. Both are found from geometry, not from class names, so a rename
  // cannot make this check silently pass.
  const knob = [...root.querySelectorAll("span")].find((s) => {
    const r = s.getBoundingClientRect();
    return Math.abs(r.width - r.height) < 2 && r.width >= 20 && r.width <= 48 && s.querySelector("svg");
  });
  const k = knob.getBoundingClientRect();
  let rail = knob.parentElement;
  while (rail && rail !== root) {
    const r = rail.getBoundingClientRect();
    if (r.height <= 6 && r.width > 40) break;
    rail = rail.parentElement;
  }
  const rr = rail.getBoundingClientRect();

  const current = items.findIndex((li) => li.getAttribute("aria-current") === "step");
  return {
    rail: { left: rr.left, right: rr.right, width: rr.width, height: rr.height },
    knob: { centre: k.left + k.width / 2, width: k.width },
    labels,
    current,
  };
};

const browser = await chromium.launch();

for (const c of CASES) {
  for (const width of [320, 390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 } });
    await page.goto(`${base}/${c.route}`, { waitUntil: "networkidle" });
    const card = page.locator(c.card);
    await card.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    const seen = new Set();
    for (let press = 0; press < 8; press++) {
      const m = await card.evaluate(probe);

      if (m.current >= 0 && !seen.has(m.current)) {
        seen.add(m.current);
        const word = m.labels[m.current];
        ok(
          `${c.label} · ${width}px · step "${word.text}" knob sits on its word`,
          Math.abs(m.knob.centre - word.centre) <= TOLERANCE,
          `knob ${m.knob.centre.toFixed(1)} vs glyph centre ${word.centre.toFixed(1)}`,
        );
      }
      // The rail's ends are the first and last step positions; a knob at 0% or 100% must
      // still be over its word, not hanging past it.
      if (press === 0) {
        ok(
          `${c.label} · ${width}px · rail spans the outer label centres`,
          Math.abs(m.rail.left - m.labels[0].centre) <= TOLERANCE &&
            Math.abs(m.rail.right - m.labels[m.labels.length - 1].centre) <= TOLERANCE,
          `rail ${m.rail.left.toFixed(1)}..${m.rail.right.toFixed(1)} ` +
            `vs labels ${m.labels[0].centre.toFixed(1)}..${m.labels[m.labels.length - 1].centre.toFixed(1)}`,
        );
        ok(
          `${c.label} · ${width}px · rail is a hairline, not the knob`,
          m.rail.height <= 6 && m.rail.width > m.knob.width,
          `rail ${m.rail.width.toFixed(1)}×${m.rail.height} vs knob ${m.knob.width.toFixed(1)}`,
        );
      }

      await card.getByRole("button", { name: c.next }).click();
      await page.waitForTimeout(800);
      if (seen.size === m.labels.length) break;
    }

    ok(
      `${c.label} · ${width}px · every step announces itself`,
      seen.size === 4,
      `steps seen: ${[...seen].sort().join(",")}`,
    );
    await page.close();
  }
}

const pass = results.filter((r) => r.pass).length;
console.log(`\n${pass}/${results.length} passed\n`);
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}\n      ${r.detail}`);

await browser.close();
process.exit(pass === results.length ? 0 : 1);

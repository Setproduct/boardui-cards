// The hit-target sweep proves a control *receives* its press. It does not prove
// the press does anything. This script presses the controls that were fixed and
// asserts the visible state actually changed.
//
// Two apparent failures are deliberately not counted, because they are how
// `inert` works rather than what it breaks: it does not rewrite `tabIndex`, and
// it does not remove the attribute from the DOM. It removes the subtree from the
// focus order and the accessibility tree. So the flip checks ask the browser
// where focus actually lands, not what the numbers say.
import { chromium } from "playwright";

const base = process.argv?.[2] ?? "http://localhost:3000";
const results = [];
const ok = (name, pass, detail = "") => results.push({ name, pass, detail });

const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } });
const p = await ctx.newPage();

const go = (route) => p.goto(`${base}${route}`, { waitUntil: "networkidle", timeout: 90000 });

// ---------------------------------------------------------------- shopping
await go("/shopping");
for (const [name, sel, floor] of [
  ["shopx hearts", "button.shopx-icon-btn", 4],
  ["shop hearts", "button.shop-icon-btn", 3],
]) {
  const hearts = p.locator(sel);
  const n = await hearts.count();
  let flipped = 0;
  for (let i = 0; i < n; i++) {
    const h = hearts.nth(i);
    if (!(await h.isVisible())) continue;
    await h.scrollIntoViewIfNeeded();
    const before = await h.getAttribute("aria-pressed");
    await h.click({ timeout: 4000 });
    await p.waitForTimeout(110);
    if ((await h.getAttribute("aria-pressed")) !== before) flipped++;
  }
  ok(`${name} toggle`, flipped >= floor, `${flipped} of ${n} flipped`);
}

// ------------------------------------------------------------------ heroes
// Both heroes share the `lf-save` disc; travel's sits inside a z-10 wrapper.
for (const route of ["/lifestyle", "/travel"]) {
  await go(route);
  const btn = p.locator("button.lf-save").first();
  if (!(await btn.count())) {
    ok(`${route} hero heart`, false, "no button.lf-save");
    continue;
  }
  await btn.scrollIntoViewIfNeeded();
  const before = await btn.getAttribute("aria-pressed");
  let did = true;
  try {
    await btn.click({ timeout: 4000 });
  } catch {
    did = false;
  }
  await p.waitForTimeout(140);
  ok(`${route} hero heart`, did && before !== (await btn.getAttribute("aria-pressed")), `${before} -> ${await btn.getAttribute("aria-pressed")}`);
}

// ------------------------------------------------------- utilities photo fan
// Each frame used to coincide, so the topmost took all four presses. Pressing
// one must move the "best" marker to that frame.
await go("/utilities");
{
  const kept = p.locator('button[aria-label^="Keep photo"]');
  const n = await kept.count();
  let owned = 0;
  for (let i = 0; i < n; i++) {
    const btn = kept.nth(i);
    await btn.scrollIntoViewIfNeeded();
    await btn.click({ timeout: 4000 });
    await p.waitForTimeout(110);
    const pressed = await btn.getAttribute("aria-pressed");
    if (pressed === "true") owned++;
  }
  ok("photo fan: each frame wins its own press", owned === n, `${owned} of ${n} frames picked themselves`);
}

// ------------------------------------------------------------- flip cards
// Focus a focusable inside the hidden face and see where the browser puts it.
for (const route of ["/news", "/crm", "/social", "/music"]) {
  await go(route);
  const res = await p.evaluate(() => {
    const card = document.querySelector(".fx-flip");
    if (!card) return { found: false };
    const flipped = card.getAttribute("data-flipped") === "true";
    const hidden = flipped
      ? card.querySelector(".fx-flip-face:not(.fx-flip-back)")
      : card.querySelector(".fx-flip-back");
    const target = hidden?.querySelector("a[href],button,input,select,textarea");
    if (!target) return { found: true, inert: hidden?.hasAttribute("inert"), noControls: true };
    target.focus();
    return {
      found: true,
      inert: hidden.hasAttribute("inert"),
      focusStolen: document.activeElement !== target,
    };
  });
  ok(
    `${route} flip: hidden face off the focus path`,
    res.found && (res.noControls || (res.inert && res.focusStolen)),
    JSON.stringify(res),
  );
}

// ------------------------------------------------------------ entertainment
await go("/entertainment");
{
  const cta = p.getByRole("button", { name: /Raise the curtain/i }).first();
  await cta.scrollIntoViewIfNeeded();
  await cta.click();
  await p.waitForTimeout(1700);
  let clicked = true;
  try {
    await p.getByRole("button", { name: /Choose seats/i }).first().click({ timeout: 4000 });
  } catch {
    clicked = false;
  }
  ok("entertainment: Choose seats after the curtain parts", clicked);
}

await b.close();
for (const r of results) console.log(`${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.detail ? "  — " + r.detail : ""}`);
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
if (failed.length) process.exitCode = 1;

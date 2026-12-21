// Screenshot pass for the gallery frame: the index, /shopping and /cards at
// three widths in both themes, plus the phone drawer open. Also audits layout
// overflow and console errors, and checks that the sticky bar stays put.
// Usage: node scripts/shoot-gallery.mjs [baseUrl]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3400";
const outDir = "verification/gallery";
mkdirSync(outDir, { recursive: true });

const pages = [
  { name: "index", path: "/" },
  { name: "shop", path: "/shopping" },
  { name: "cards", path: "/cards" },
];

const widths = [
  { name: "390", width: 390, height: 900 },
  { name: "768", width: 768, height: 1000 },
  { name: "1440", width: 1440, height: 1000 },
];

const browser = await chromium.launch();
const problems = [];

for (const theme of ["light", "dark"]) {
  for (const { name: widthName, width, height } of widths) {
    for (const target of pages) {
      const page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 2,
      });

      await page.addInitScript((t) => {
        try {
          localStorage.setItem("boardui:theme", t);
          document.documentElement.classList.toggle("dark", t === "dark");
        } catch {}
      }, theme);

      page.on("pageerror", (error) =>
        problems.push(`${target.name} ${widthName} ${theme}: ${error.message}`),
      );
      page.on("console", (message) => {
        if (message.type() === "error") {
          problems.push(`${target.name} ${widthName} ${theme}: ${message.text()}`);
        }
      });

      await page.goto(`${base}${target.path}`, { waitUntil: "networkidle", timeout: 120000 });

      // Full-page capture does not resolve lazy images far below the fold.
      await page.evaluate(async () => {
        const step = Math.round(window.innerHeight * 0.8);
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.evaluate(() =>
        Promise.all(
          [...document.images]
            .filter((img) => !img.complete)
            .map(
              (img) =>
                new Promise((resolve) => {
                  img.addEventListener("load", resolve, { once: true });
                  img.addEventListener("error", resolve, { once: true });
                }),
            ),
        ),
      );
      await page.waitForTimeout(350);

      // Real horizontal overflow: the document wider than its viewport.
      const overflow = await page.evaluate(() => {
        const docWidth = document.documentElement.scrollWidth;
        const viewWidth = document.documentElement.clientWidth;
        if (docWidth <= viewWidth + 1) return [];
        const bad = [];
        for (const element of document.querySelectorAll("body *")) {
          const box = element.getBoundingClientRect();
          if (box.width === 0 || box.height === 0) continue;
          if (box.right <= viewWidth + 1 && box.left >= -1) continue;
          const style = getComputedStyle(element);
          if (style.position === "fixed" || style.position === "sticky") continue;
          bad.push(`${element.tagName}.${String(element.className).slice(0, 48)}`);
        }
        return [...new Set(bad)].slice(0, 6);
      });
      if (overflow.length) {
        problems.push(
          `${target.name} ${widthName} ${theme}: overflow — ${overflow.join(" | ")}`,
        );
      }

      // The bar must be pinned to the viewport after scrolling.
      const stickyTop = await page.evaluate(async () => {
        window.scrollTo(0, 600);
        await new Promise((resolve) => setTimeout(resolve, 120));
        const bar = document.querySelector(".gallery-topbar");
        if (!bar) return "missing";
        const top = Math.round(bar.getBoundingClientRect().top);
        window.scrollTo(0, 0);
        return top;
      });
      if (stickyTop !== 0) {
        problems.push(`${target.name} ${widthName} ${theme}: topbar top=${stickyTop} after scroll`);
      }

      await page.screenshot({
        path: `${outDir}/${target.name}-${widthName}-${theme}.png`,
        fullPage: true,
      });

      // On a phone, the rail lives in a drawer: open it once so the shot proves
      // the same list is reachable without a second implementation.
      if (widthName === "390" && theme === "light") {
        const trigger = page.getByRole("button", { name: "Open card categories" });
        if (await trigger.isVisible().catch(() => false)) {
          await trigger.click();
          await page.waitForTimeout(450);
          await page.screenshot({ path: `${outDir}/drawer-${target.name}.png` });
          await page.keyboard.press("Escape");
        } else {
          problems.push(`${target.name} 390 light: drawer trigger not visible`);
        }
      }

      await page.close();
    }
  }
}

await browser.close();

console.log(
  problems.length ? `\nProblems:\n- ${problems.join("\n- ")}` : "\nNo overflow, no console errors, topbar sticks.",
);

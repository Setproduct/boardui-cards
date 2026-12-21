import { chromium } from "playwright";
import { resolve } from "node:path";
const url = `file://${resolve("case-study-landing/index.html")}`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: "light" });
await p.goto(url, { waitUntil: "load" });
await p.locator("#numbers").screenshot({ path: "verification/numbers-1440.png" });
await b.close();

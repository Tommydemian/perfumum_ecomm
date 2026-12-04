/**
 * Full-page screenshots of a route at desktop and mobile widths, split into
 * tiles so they can be reviewed one by one.
 *
 *   node scripts/screenshot.mjs [path=/design-system] [outDir=./.screens] [baseUrl=http://localhost:3000]
 */
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const [, , route = "/design-system", outDir = "./.screens", baseUrl = "http://localhost:3000"] =
  process.argv;

const viewports = [
  { name: "desktop", width: 1440, height: 900, tile: 1500 },
  { name: "mobile", width: 390, height: 844, tile: 1400, isMobile: true, deviceScaleFactor: 2 },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: vp.isMobile ?? false,
    deviceScaleFactor: vp.deviceScaleFactor ?? 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto(baseUrl + route, { waitUntil: "networkidle" });
  // Walk the page so lazy images load before capturing.
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 80));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const slug = route.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "root";

  for (let top = 0, i = 0; top < height; top += vp.tile, i += 1) {
    const clip = { x: 0, y: top, width: vp.width, height: Math.min(vp.tile, height - top) };
    const file = path.join(outDir, `${slug}-${vp.name}-${i}.png`);
    await page.screenshot({ path: file, fullPage: true, clip });
    console.log(file);
  }
  console.log(`${vp.name}: ${vp.width}×${height}px, console errors: ${errors.length}`);
  for (const e of errors) console.log("  ", e);
  await context.close();
}

await browser.close();

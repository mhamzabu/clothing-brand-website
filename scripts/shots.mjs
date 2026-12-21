// Screenshots every page at desktop and mobile widths.
// Usage: npm run dev (in another terminal), then: npm run shots -- [/path ...]
// Pass a base URL with SHOTS_URL (default http://localhost:3000).
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = process.env.SHOTS_URL ?? "http://localhost:3000";
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ["/"];
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

await mkdir("screenshots", { recursive: true });
const browser = await chromium.launch();
try {
  for (const vp of viewports) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    for (const p of paths) {
      await page.goto(base + p, { waitUntil: "networkidle" });
      // Scroll through so lazy-loaded images are in before the full-page shot.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForLoadState("networkidle");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      const slug = p === "/" ? "home" : p.replace(/^\/|\/$/g, "").replaceAll("/", "_");
      const file = `screenshots/${slug}-${vp.name}.png`;
      await page.screenshot({ path: file, fullPage: true });
      console.log(`${file}${overflow ? "  WARNING: horizontal overflow" : ""}`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}

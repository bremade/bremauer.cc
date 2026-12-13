// Captures the README screenshots and the social preview image from the production build.
// Usage: pnpm build && pnpm images
import { chromium, type Page } from "@playwright/test";
import { preview } from "vite";

const server = await preview({
  build: { outDir: "dist/bremauer-cc/browser" },
  preview: { port: 4001, strictPort: true },
});
const url = "http://localhost:4001/";
const browser = await chromium.launch();

async function open(theme: "light" | "dark", width: number, height: number): Promise<Page> {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.addInitScript((t) => localStorage.setItem("portfolio-theme", t), theme);
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

try {
  for (const theme of ["light", "dark"] as const) {
    const page = await open(theme, 1440, 900);
    await page.screenshot({ path: `docs/screenshots/${theme}.png` });
    await page.close();

    const mobile = await open(theme, 390, 844);
    await mobile.screenshot({ path: `docs/screenshots/mobile-${theme}.png` });
    await mobile.close();
  }

  const og = await open("dark", 1200, 630);
  await og.screenshot({ path: "public/images/og-image.png", scale: "css" });
  await og.close();
} finally {
  await browser.close();
  server.httpServer.close();
}

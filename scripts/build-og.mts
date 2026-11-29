/**
 * Build the link-preview images (public/og/*.jpg) for the home page and every landing page.
 * Re-run after changing landing pages or the designs they feature, then commit the images.
 *
 *   npm run dev        # in one terminal
 *   npm run og:build   # in another
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { LANDING_PAGES } from '../src/lib/landing';

const base = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '');
const chrome = process.env.CHROME_EXECUTABLE_PATH;
if (!chrome) {
  console.error('Set CHROME_EXECUTABLE_PATH to a Chrome or Chromium binary.');
  process.exit(1);
}

const outDir = path.resolve('public', 'og');
await mkdir(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  for (const slug of ['home', ...LANDING_PAGES.map((l) => l.slug)]) {
    const res = await page.goto(`${base}/og-art/${slug}`, { waitUntil: 'networkidle0', timeout: 30_000 });
    if (!res?.ok()) throw new Error(`/og-art/${slug} returned ${res?.status()}`);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const image = await page.screenshot({ type: 'jpeg', quality: 86, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    await writeFile(path.join(outDir, `${slug}.jpg`), image);
    console.log(`${slug}.jpg  ${(image.byteLength / 1024).toFixed(0)} KB`);
  }
} finally {
  await browser.close();
}

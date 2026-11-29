import puppeteer, { type Browser } from 'puppeteer-core';
import { CARD_HEIGHT, CARD_WIDTH } from './card-size';
import { env } from './env';

/**
 * Turns the internal /render pages into final files with headless Chromium.
 * Chromium does the text shaping, so Devanagari, Gurmukhi and Urdu come out correctly,
 * and <a href> links stay tappable in the PDF.
 */


async function launch(): Promise<Browser> {
  const local = env.chromePath();
  if (local) {
    return puppeteer.launch({ executablePath: local, headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  }
  const chromium = (await import('@sparticuz/chromium')).default;
  return puppeteer.launch({ args: chromium.args, executablePath: await chromium.executablePath(), headless: true });
}

export type RenderedSet = { images: Buffer[]; pdf: Buffer };

/**
 * @param pageUrl builds the URL for one card (`{ event: i }`) or for the stacked all-cards PDF page (`{ pdf: true }`).
 */
export async function renderCardSet(pageUrl: (q: { event?: number; pdf?: boolean }) => string, eventCount: number): Promise<RenderedSet> {
  const browser = await launch();
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: CARD_WIDTH, height: CARD_HEIGHT, deviceScaleFactor: 1 });

    const open = async (url: string) => {
      const res = await page.goto(url, { waitUntil: 'networkidle0', timeout: 30_000 });
      if (!res || !res.ok()) throw new Error(`Render page returned ${res?.status() ?? 'no response'}`);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
    };

    const images: Buffer[] = [];
    for (let i = 0; i < eventCount; i++) {
      await open(pageUrl({ event: i }));
      images.push(Buffer.from(await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: CARD_WIDTH, height: CARD_HEIGHT } })));
    }

    await open(pageUrl({ pdf: true }));
    const pdf = Buffer.from(
      await page.pdf({ width: `${CARD_WIDTH}px`, height: `${CARD_HEIGHT}px`, printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } }),
    );
    return { images, pdf };
  } finally {
    await browser.close();
  }
}

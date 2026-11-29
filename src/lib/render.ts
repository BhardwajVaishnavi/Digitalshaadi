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

/** Print one page (an invoice) to an A4 PDF. */
export async function renderA4Pdf(url: string): Promise<Buffer> {
  const browser = await launch();
  try {
    const page = await browser.newPage();
    const res = await page.goto(url, { waitUntil: 'networkidle0', timeout: 30_000 });
    if (!res || !res.ok()) throw new Error(`Render page returned ${res?.status() ?? 'no response'}`);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    return Buffer.from(await page.pdf({ format: 'A4', printBackground: true, margin: { top: '14mm', right: '14mm', bottom: '14mm', left: '14mm' } }));
  } finally {
    await browser.close();
  }
}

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

/** How many text groups a card reveals in the video: none, hosts, names, details. */
export const REVEAL_STEPS = 4;

/**
 * Capture the stills a video is built from: for every function, the card with
 * 0, 1, 2 and 3 text groups showing (see REVEAL_CSS in CardPages).
 * Also captures the closing card (the last function's design with only the credit line).
 * @param outputWidth pixel width of the stills (the layout itself is always 1080 wide)
 * @returns `functions`: one array of REVEAL_STEPS JPEGs per function; `credit`: the closing card.
 */
export async function captureRevealFrames(
  pageUrl: (eventIndex: number) => string,
  eventCount: number,
  outputWidth: number = CARD_WIDTH,
): Promise<{ functions: Buffer[][]; credit: Buffer }> {
  const browser = await launch();
  try {
    const page = await browser.newPage();
    // Same 1080-wide layout as the images, captured directly at the video's pixel size.
    await page.setViewport({ width: CARD_WIDTH, height: CARD_HEIGHT, deviceScaleFactor: outputWidth / CARD_WIDTH });
    const shoot = async () => Buffer.from(await page.screenshot({ type: 'jpeg', quality: 93, clip: { x: 0, y: 0, width: CARD_WIDTH, height: CARD_HEIGHT } }));
    const setReveal = (value: string) =>
      page.evaluate((v) => {
        document.documentElement.dataset.reveal = v;
      }, value);

    const frames: Buffer[][] = [];
    let credit: Buffer | undefined;
    for (let i = 0; i < eventCount; i++) {
      const res = await page.goto(pageUrl(i), { waitUntil: 'networkidle0', timeout: 30_000 });
      if (!res || !res.ok()) throw new Error(`Render page returned ${res?.status() ?? 'no response'}`);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      const steps: Buffer[] = [];
      for (let step = 0; step < REVEAL_STEPS; step++) {
        await setReveal(String(step));
        steps.push(await shoot());
      }
      frames.push(steps);
      if (i === eventCount - 1) {
        await setReveal('credit');
        credit = await shoot();
      }
    }
    if (!credit) throw new Error('No functions to capture');
    return { functions: frames, credit };
  } finally {
    await browser.close();
  }
}

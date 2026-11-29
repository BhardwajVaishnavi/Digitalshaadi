/**
 * Exercise the real render pipeline (headless Chromium → PNG + PDF) against the sample
 * wedding, without needing a database or a payment.
 *
 *   npm run dev            # in one terminal
 *   npm run render:sample  # in another; files land in ./tmp-render
 *
 * Optional: npm run render:sample -- floral-blush other
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { renderCardSet } from '../src/lib/render';
import { SAMPLE_WEDDING } from '../src/lib/templates/content';
import { templateOrDefault } from '../src/lib/templates/registry';

const [slugArg, sideArg] = process.argv.slice(2);
const template = templateOrDefault(slugArg);
const side = sideArg === 'other' ? 'other' : 'main';
const base = (process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000').replace(/\/$/, '');
const outDir = path.resolve('tmp-render');

const started = Date.now();
const set = await renderCardSet(
  (q) => `${base}/preview/${template.slug}?side=${side}` + (q.pdf ? '&mode=pdf' : `&event=${q.event}`),
  SAMPLE_WEDDING.events.length,
);
await mkdir(outDir, { recursive: true });
for (const [i, image] of set.images.entries()) {
  await writeFile(path.join(outDir, `${template.slug}-${side}-${i + 1}.png`), image);
}
await writeFile(path.join(outDir, `${template.slug}-${side}.pdf`), set.pdf);
console.log(`Rendered ${set.images.length} images + 1 PDF for "${template.title}" in ${Date.now() - started} ms → ${outDir}`);

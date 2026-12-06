// Export a card's layers as transparent PNGs for animation (the e-invite videos).
//   <outdir>/layers.json   { width, height, layers:[{id, depth, file}], text:[{role, group, file, x, y, w, h, text}] }
//   <outdir>/L<n>-<id>.png full-card PNGs, one per `.layer` element (bottom to top), everything else hidden
//   <outdir>/rest.png      anything that is neither a `.layer` nor text (normally empty, but never lost)
//   <outdir>/T<n>-<role>.png one tightly cropped PNG per `.tx` element (with a little padding for swashes)
// Usage: node export-layers.cjs <card.html> <outdir> [--scale 1]
const { chromium } = require('playwright');
const sharp = require('/home/user/Digitalshaadi/node_modules/sharp');
const fs = require('fs');
const path = require('path');

(async () => {
  const args = process.argv.slice(2);
  const file = path.resolve(args[0]);
  const out = path.resolve(args[1]);
  const si = args.indexOf('--scale');
  const scale = si >= 0 ? +args[si + 1] : 1;
  fs.mkdirSync(out, { recursive: true });
  const release = await require('./slot.cjs').acquire();   // at most a few renders at once (tools/slot.cjs)
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  await page.goto('file://' + file, { waitUntil: 'networkidle', timeout: 90000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))));
    if (window.ready && typeof window.ready.then === 'function') await window.ready;
  });
  await page.waitForTimeout(300);
  // Tag everything so each pass can show exactly one thing.
  const meta = await page.evaluate(() => {
    const layers = [...document.querySelectorAll('.layer')].filter((e) => !e.closest('.tx') && !e.parentElement.closest('.layer'));
    layers.forEach((e, i) => e.setAttribute('data-xl', String(i)));
    const texts = [...document.querySelectorAll('.tx')].filter((e) => !e.parentElement.closest('.tx'));
    texts.forEach((e, i) => e.setAttribute('data-xt', String(i)));
    return {
      layers: layers.map((e, i) => ({ i, id: e.id || 'layer' + i, depth: +(e.dataset.depth || 0) })),
      text: texts.map((e, i) => {
        const r = document.createRange(); r.selectNodeContents(e);
        const b = r.getBoundingClientRect();
        const bb = b.width ? b : e.getBoundingClientRect();
        return { i, role: e.dataset.role || 'text', group: +(e.dataset.group || 0), text: (e.innerText || '').trim().slice(0, 120), x: bb.x, y: bb.y, w: bb.width, h: bb.height };
      }),
    };
  });
  const base = `html,body,#card{background:transparent!important}`;
  const style = await page.addStyleTag({ content: base });
  const shot = async (css, name, clip) => {
    const s = await page.addStyleTag({ content: css });
    const buf = await page.screenshot({ omitBackground: true, ...(clip ? { clip } : {}) });
    await s.evaluate((n) => n.remove());
    fs.writeFileSync(path.join(out, name), buf);
    return name;
  };
  const result = { source: file, width: 1080, height: 1920, scale, layers: [], text: [] };
  for (const l of meta.layers) {
    const name = `L${l.i}-${l.id}.png`;
    await shot(`[data-xl]:not([data-xl="${l.i}"]){visibility:hidden!important} [data-xl="${l.i}"],[data-xl="${l.i}"] *{visibility:visible} .tx,.tx *{visibility:hidden!important}`, name);
    result.layers.push({ id: l.id, depth: l.depth, file: name });
  }
  // Anything outside the layers and the text (so nothing is silently lost).
  const restName = await shot(`body *{visibility:hidden} #card,#card *{visibility:visible} [data-xl],[data-xl] *{visibility:hidden!important} .tx,.tx *{visibility:hidden!important}`, 'rest.png');
  const restStats = await sharp(path.join(out, restName)).stats();
  result.rest = restStats.channels[3] && restStats.channels[3].max > 0 ? restName : null;
  if (!result.rest) fs.unlinkSync(path.join(out, restName));
  for (const t of meta.text) {
    const pad = Math.max(12, Math.round(t.h * 0.35));
    const clip = { x: Math.max(0, t.x - pad), y: Math.max(0, t.y - pad), width: Math.min(1080, t.x + t.w + pad) - Math.max(0, t.x - pad), height: Math.min(1920, t.y + t.h + pad) - Math.max(0, t.y - pad) };
    if (clip.width <= 0 || clip.height <= 0) continue;
    const name = `T${t.i}-${t.role}.png`;
    await shot(`body *{visibility:hidden!important} [data-xt="${t.i}"],[data-xt="${t.i}"] *{visibility:visible!important}`, name, clip);
    result.text.push({ role: t.role, group: t.group, text: t.text, file: name, x: Math.round(clip.x), y: Math.round(clip.y), w: Math.round(clip.width), h: Math.round(clip.height) });
  }
  await style.evaluate((n) => n.remove());
  fs.writeFileSync(path.join(out, 'layers.json'), JSON.stringify(result, null, 1));
  console.log(JSON.stringify({ out, layers: result.layers.length, text: result.text.length, rest: !!result.rest }));
  await browser.close();
  release();
})().catch((e) => { console.error(e.stack || e.message); process.exit(1); });

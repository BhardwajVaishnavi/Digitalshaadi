// Render one invitation design (an HTML page, 1080x1920) into:
//   <name>.full.png   the card with its sample text (this is what goes to Canva)
//   <name>.art.png    the same card with every .tx element hidden (text-free artwork for the website's template packs)
//   <name>.phone.png  the card at real phone width (390 px) to judge legibility
//   <name>.pdf        vector PDF with embedded fonts
//   <name>.qa.json    automatic checks: fonts really loaded, text sizes, contrast against the art, margins, overlaps
// Usage: node render-card.cjs <design.html> [--out <dir>] [--no-pdf] [--quiet]
// Conventions for design pages: every piece of text carries class "tx" and a data-role
// (invocation, hosts, invite, names, bride, groom, connector, parents, title, subtitle, divider, date, day, time, venue,
// address, rsvp, dress, compliments, kids, hashtag, note).
const { chromium } = require('playwright');
const sharp = require('/home/user/Digitalshaadi/node_modules/sharp');
const fs = require('fs');
const path = require('path');

const W = 1080, H = 1920, SAFE = 80;
// Roles that are stacked on purpose: their line boxes overlap because of script ascenders and descenders.
const STACKED = new Set(['names', 'bride', 'groom', 'connector', 'parents', 'title', 'subtitle', 'divider']);
const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
const parseRgb = (s) => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number);

async function main() {
  const args = process.argv.slice(2);
  const file = path.resolve(args[0]);
  const oi = args.indexOf('--out');
  const outDir = path.resolve(oi >= 0 ? args[oi + 1] : path.dirname(file));
  const base = path.join(outDir, path.basename(file).replace(/\.html?$/, ''));
  fs.mkdirSync(outDir, { recursive: true });
  const release = await require('./slot.cjs').acquire();   // at most a few renders at once (tools/slot.cjs)
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    const consoleErrors = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 200)); });
    page.on('pageerror', (e) => consoleErrors.push('pageerror: ' + e.message.slice(0, 200)));
    page.on('requestfailed', (r) => consoleErrors.push('failed to load: ' + r.url().slice(0, 160)));
    await page.goto('file://' + file, { waitUntil: 'networkidle', timeout: 90000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))));
      if (window.ready && typeof window.ready.then === 'function') await window.ready;
    });
    await page.waitForTimeout(400);

    const info = await page.evaluate(() => {
      const loaded = new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '').toLowerCase()));
      const generic = new Set(['serif', 'sans-serif', 'cursive', 'monospace', 'fantasy', 'system-ui']);
      const els = [...document.querySelectorAll('.tx')];
      return {
        doc: { w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight },
        text: els.map((e) => {
          const range = document.createRange();
          range.selectNodeContents(e);
          const rr = range.getBoundingClientRect();
          const r = rr.width && rr.height ? rr : e.getBoundingClientRect();
          const cs = getComputedStyle(e);
          const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
          // the size the eye sees: small caps are drawn at about the x-height
          const sc = cs.fontVariantCaps || '';
          const txt = (e.innerText || e.textContent || '').trim();
          // a true small-caps cut (Cormorant SC, Alegreya SC): lowercase letters are drawn as small caps
          const scFace = / SC$/.test(fam) && cs.textTransform !== 'uppercase' && /[a-z]/.test(txt);
          const smallCaps = scFace || sc.includes('all-small-caps') || sc.includes('all-petite-caps') ||
            ((sc.includes('small-caps') || sc.includes('petite-caps')) && cs.textTransform !== 'uppercase' && /[a-z]/.test(txt) && !/[A-Z]{2}/.test(txt));
          const fauxCaps = sc !== '' && sc !== 'normal';
          // scripts that join or stack (Indic, Arabic) must never be letter-spaced, and need their own lang (and dir)
          const JOIN = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\u0900-\u0DFF\uFB50-\uFDFF\uFE70-\uFEFF]/;
          const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
          let tracked = false, untagged = false, ltrArabic = false;
          const walk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
          for (let n = walk.nextNode(); n; n = walk.nextNode()) {
            if (!JOIN.test(n.data)) continue;
            const pe = n.parentElement, pcs = getComputedStyle(pe);
            if (pcs.letterSpacing !== 'normal' && Math.abs(parseFloat(pcs.letterSpacing)) > 0.05) tracked = true;
            const lang = (pe.closest('[lang]') || { getAttribute: () => '' }).getAttribute('lang') || '';
            if (!lang || /^en\b/i.test(lang)) untagged = true;
            if (ARABIC.test(n.data) && pcs.direction !== 'rtl') ltrArabic = true;
          }
          return {
            role: e.dataset.role || '', text: txt.slice(0, 90), smallCaps, fauxCaps, tracked, untagged, ltrArabic,
            x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height),
            color: cs.color, fontSize: parseFloat(cs.fontSize), family: fam,
            fontLoaded: generic.has(fam.toLowerCase()) ? false : loaded.has(fam.toLowerCase()),
            clipped: e.scrollWidth > e.clientWidth + 2 && cs.overflow !== 'visible',
          };
        }),
      };
    });

    await page.screenshot({ path: base + '.full.png' });
    await page.addStyleTag({ content: '.tx,.tx *{visibility:hidden!important}' });
    await page.screenshot({ path: base + '.art.png' });
    if (!args.includes('--no-pdf')) {
      // The PDF keeps the text as real, selectable vector text and carries the artwork as one sharp 2x image,
      // so heavy SVG filters (paper grain, foil) do not balloon the file.
      const hi = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
      await hi.goto('file://' + file, { waitUntil: 'networkidle', timeout: 90000 });
      await hi.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; })))); if (window.ready && typeof window.ready.then === 'function') await window.ready; });
      await hi.waitForTimeout(300);
      await hi.addStyleTag({ content: '.tx,.tx *{visibility:hidden!important}' });
      const jpg = await sharp(await hi.screenshot()).jpeg({ quality: 88, mozjpeg: true }).toBuffer();
      await hi.close();
      await page.addStyleTag({ content: `@page{size:${W}px ${H}px;margin:0}html,body{margin:0!important}
        body{background:url(data:image/jpeg;base64,${jpg.toString('base64')}) 0 0/${W}px ${H}px no-repeat!important}
        body *{visibility:hidden!important} .tx,.tx *{visibility:visible!important}` });
      await page.pdf({ path: base + '.pdf', width: W + 'px', height: H + 'px', printBackground: true, pageRanges: '1' });
    }
    await sharp(base + '.full.png').resize(390).png().toFile(base + '.phone.png');

    // Contrast: text colour against the artwork that sits under each text box.
    const art = sharp(base + '.art.png').removeAlpha();
    const problems = [], warnings = [];
    for (const t of info.text) {
      if (!t.w || !t.h) { warnings.push(`${t.role || t.text}: has no size (hidden or empty)`); continue; }
      const left = Math.max(0, t.x), top = Math.max(0, t.y);
      const width = Math.max(1, Math.min(W - left, t.w)), height = Math.max(1, Math.min(H - top, t.h));
      const { data, info: m } = await art.clone().extract({ left, top, width, height }).raw().toBuffer({ resolveWithObject: true });
      const ls = [];
      for (let i = 0; i < data.length; i += m.channels * 3) ls.push(lum([data[i], data[i + 1], data[i + 2]]));
      ls.sort((a, b) => a - b);
      const tl = lum(parseRgb(t.color));
      const mean = ls.reduce((a, b) => a + b, 0) / ls.length;
      const worst = tl > mean ? ls[Math.floor(ls.length * 0.9)] : ls[Math.floor(ls.length * 0.1)];
      t.contrast = +ratio(tl, mean).toFixed(2);
      t.contrastWorst = +ratio(tl, worst).toFixed(2);
      const large = t.fontSize >= 48;
      const hard = large ? 2.5 : 3.5, want = large ? 3 : 4.5;
      if (t.contrast < hard) problems.push(`${t.role || t.text}: contrast ${t.contrast}:1 against the art is too low (at ${t.fontSize}px aim for ${want}:1, never below ${hard}:1)`);
      else if (t.contrast < want) warnings.push(`${t.role || t.text}: contrast ${t.contrast}:1 is weak (aim for ${want}:1 at ${t.fontSize}px)`);
      else if (t.contrastWorst < hard) warnings.push(`${t.role || t.text}: busy background under the text (worst-case contrast ${t.contrastWorst}:1)`);
      t.seenSize = +(t.fontSize * (t.smallCaps ? 0.72 : 1)).toFixed(1);
      const sizeNote = t.smallCaps ? `${t.fontSize}px small caps (seen as about ${t.seenSize}px)` : `font size ${t.fontSize}px`;
      if (t.role === 'divider') { /* ornament, not reading text */ }
      else if (t.seenSize < 22) problems.push(`${t.role || t.text}: ${sizeNote} is too small for a phone (min 24px; small caps need 32px+)`);
      else if (t.seenSize < 26) warnings.push(`${t.role || t.text}: ${sizeNote} is small on a phone`);
      if (!t.fontLoaded) problems.push(`${t.role || t.text}: font "${t.family}" did not load (fallback font shown)`);
      if (t.fauxCaps) problems.push(`${t.role || t.text}: font-variant-caps fakes small caps (Google Fonts serves no smcp or c2sc): use the family's SC cut, e.g. Cormorant SC, in mixed case`);
      if (t.tracked) problems.push(`${t.role || t.text}: Indic or Arabic text is letter-spaced (it breaks the headline bar and the joins): letter-spacing 0`);
      if (t.untagged) warnings.push(`${t.role || t.text}: non-Latin text without its own lang attribute (shaping depends on it: lang="hi", "mr", "pa", "ur", "bn", "ta"...)`);
      if (t.ltrArabic) warnings.push(`${t.role || t.text}: Arabic-script text without dir="rtl"`);
      if (t.x < SAFE || t.y < SAFE || t.x + t.w > W - SAFE || t.y + t.h > H - SAFE) warnings.push(`${t.role || t.text}: within ${SAFE}px of the card edge (keep text margins of ${SAFE}px or more)`);
      if (t.clipped) problems.push(`${t.role || t.text}: text is clipped`);
    }
    for (let i = 0; i < info.text.length; i++) for (let j = i + 1; j < info.text.length; j++) {
      const a = info.text[i], b = info.text[j];
      const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ox <= 4 || oy <= 4) continue;
      // stacked names and titles: only a large overlap is worth a look (line boxes of scripts always touch)
      if (STACKED.has(a.role) && STACKED.has(b.role) && oy < 0.5 * Math.min(a.h, b.h)) continue;
      warnings.push(`text boxes overlap: "${a.role || a.text}" and "${b.role || b.text}" (${ox}x${oy}px)`);
    }
    if (info.doc.w > W || info.doc.h > H) problems.push(`page is ${info.doc.w}x${info.doc.h}, larger than ${W}x${H} (something overflows)`);
    if (!info.text.length) warnings.push('no .tx elements found (text-free art equals the full card)');
    for (const e of consoleErrors) problems.push('page: ' + e);
    // Where the text sits, as the website's template packs describe it (percent of the card, padded a little).
    let textZone = null;
    const boxes = info.text.filter((t) => t.w && t.h);
    if (boxes.length) {
      const pad = 0.02;
      const x0 = Math.min(...boxes.map((t) => t.x)) / W - pad, y0 = Math.min(...boxes.map((t) => t.y)) / H - pad;
      const x1 = Math.max(...boxes.map((t) => t.x + t.w)) / W + pad, y1 = Math.max(...boxes.map((t) => t.y + t.h)) / H + pad;
      const clamp = (v) => Math.max(0, Math.min(100, Math.round(v * 100)));
      textZone = { x: clamp(x0), y: clamp(y0), w: clamp(x1 - x0), h: clamp(y1 - y0) };
    }
    const report = { file, textZone, outputs: { full: base + '.full.png', art: base + '.art.png', phone: base + '.phone.png', pdf: args.includes('--no-pdf') ? null : base + '.pdf' }, problems, warnings, text: info.text };
    fs.writeFileSync(base + '.qa.json', JSON.stringify(report, null, 1));
    if (!args.includes('--quiet')) console.log(JSON.stringify({ outputs: report.outputs, problems, warnings }, null, 1));
  } finally {
    await browser.close();
    release();
  }
}
main().catch((e) => { console.error(e.stack || e.message); process.exit(1); });

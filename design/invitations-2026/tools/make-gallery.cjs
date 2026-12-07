// Build the review gallery (one web page for the team) from the rendered designs and their films.
//   node design/invitations-2026/tools/make-gallery.cjs <out-dir> [--no-films]
// Writes <out-dir>/index.html (tools/gallery.html with the collection's data), cards/<folder>/<card>.jpg (1080x1920)
// and <card>-t.jpg (a thumbnail), films/<folder>.mp4 (the WhatsApp cut) and films/<folder>.jpg (its poster), and shows each film's
// WhatsApp message (films/<folder>/whatsapp-message.txt) beside it, with a button to copy it. Prints the
// files with their sizes, grouped into batches of at most 60 MB for publishing.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const sharp = require(path.resolve(__dirname, '../../../node_modules/sharp'));

const IV = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const OUT = path.resolve(args.find((a) => !a.startsWith('--')) || 'gallery');
const STYLE = { ROYAL: 'Royal', FLORAL: 'Floral', MINIMAL: 'Minimal', TRADITIONAL: 'Traditional', MODERN: 'Modern', ILLUSTRATED: 'Illustrated' };
const KIND = { suite: 'Suite of five cards', ENGAGEMENT: 'Wedding and engagement cards', SAVE_THE_DATE: 'Wedding and save-the-date cards' };
const slate = (() => { try { return JSON.parse(fs.readFileSync(path.join(IV, 'art-direction', 'slate.json'), 'utf8')).designs || []; } catch { return []; } })();
const PILOT = { id: 'S01', community: 'North Indian Hindu, Rajasthan' };
const httpsUrl = (u) => (!u ? '' : /^https:\/\//.test(u) ? u : /^[a-z0-9.-]+\.[a-z]{2,}\//i.test(u) ? `https://${u}` : '');
const length = (file) => {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', file], { encoding: 'utf8' });
  const s = Math.round(Number(r.stdout) || 0);
  return s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '';
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const designs = [];
  for (const folder of fs.readdirSync(path.join(IV, 'designs')).filter((f) => /^\d\d-/.test(f)).sort()) {
    const dir = path.join(IV, 'designs', folder);
    if (!fs.existsSync(path.join(dir, 'design.json'))) continue;
    const meta = JSON.parse(fs.readFileSync(path.join(dir, 'design.json'), 'utf8'));
    const s = slate.find((x) => x.folder === folder) || (folder.startsWith('01-') ? PILOT : {});
    const canva = fs.existsSync(path.join(dir, 'canva.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'canva.json'), 'utf8')) : {};
    const cards = [];
    for (const c of meta.cards || []) {
      const name = c.file.replace(/\.html$/, '');
      const png = path.join(dir, 'out', `${name}.full.png`);
      if (!fs.existsSync(png)) continue;
      const rel = `cards/${folder}/${name}`;
      fs.mkdirSync(path.join(OUT, 'cards', folder), { recursive: true });
      await sharp(png).flatten({ background: '#ffffff' }).jpeg({ quality: 88, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(path.join(OUT, `${rel}.jpg`));
      await sharp(png).resize(432).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, `${rel}-t.jpg`));
      cards.push({ fn: c.function, headline: c.headline || '', img: `${rel}.jpg`, thumb: `${rel}-t.jpg`, name: `${meta.slug}-${name}.jpg`, canva: httpsUrl((canva[name] || {}).edit_url) });
    }
    if (!cards.length) continue;
    // the main film, then any one-card cut (the save-the-date's own film, from make-film.cjs --cut)
    const films = [];
    const cuts = [['', 'Film', 'film'], ...(meta.cards || []).map((c) => c.file.replace(/\.html$/, ''))
      .filter((n) => fs.existsSync(path.join(IV, 'films', `${folder}-${n}`, 'out')))
      .map((n) => [`-${n}`, `${n === 'save-the-date' ? 'Save-the-date' : n[0].toUpperCase() + n.slice(1)} film`, `${n}-film`])];
    // each with its music-free versions when it has them (render.cjs: the daf alone, or a fountain)
    const VERSIONS = [['', ''], ['-daf', ', daf only'], ['-quiet', ', no music']];
    for (const [suffix, label, file] of cuts) {
      if (args.includes('--no-films')) break;
      const name = `${folder}${suffix}`;
      const poster = path.join(IV, 'films', name, 'out', 'poster.jpg');
      for (const [tag, also] of VERSIONS) {
        const mp4 = path.join(IV, 'films', name, 'out', `${name}${tag}-whatsapp.mp4`);
        if (!fs.existsSync(mp4)) continue;
        fs.mkdirSync(path.join(OUT, 'films'), { recursive: true });
        fs.copyFileSync(mp4, path.join(OUT, 'films', `${name}${tag}.mp4`));
        if (fs.existsSync(poster) && !fs.existsSync(path.join(OUT, 'films', `${name}.jpg`))) {
          await sharp(poster).resize(432).jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(OUT, 'films', `${name}.jpg`));
        }
        films.push({ label: label + also, src: `films/${name}${tag}.mp4`, poster: fs.existsSync(poster) ? `films/${name}.jpg` : '',
          name: `${meta.slug}-${file}${tag}.mp4`, length: length(mp4) });
      }
    }
    // the message a family sends with the WhatsApp copy (written beside the film: films/<folder>/whatsapp-message.txt)
    const msgFile = path.join(IV, 'films', folder, 'whatsapp-message.txt');
    const message = !args.includes('--no-films') && fs.existsSync(msgFile) ? fs.readFileSync(msgFile, 'utf8').trim() : '';
    // and the save-the-date cut's own message (it goes out months earlier, with the cut)
    const cutMsgFile = path.join(IV, 'films', `${folder}-save-the-date`, 'whatsapp-message.txt');
    const cutMessage = !args.includes('--no-films') && fs.existsSync(cutMsgFile) ? fs.readFileSync(cutMsgFile, 'utf8').trim() : '';
    const companion = (meta.cards || []).map((c) => c.function).find((f) => f === 'ENGAGEMENT' || f === 'SAVE_THE_DATE');
    designs.push({
      id: s.id || '', folder, slug: meta.slug, title: meta.title, concept: meta.concept || '',
      community: s.community || meta.region || '', tradition: s.tradition || (Array.isArray(meta.traditions) ? meta.traditions[0] : 'UNIVERSAL'),
      styleLabel: STYLE[meta.style] || '', kindLabel: meta.kind === 'suite' ? KIND.suite : KIND[companion] || '',
      credits: (meta.credits || []).map((k) => `${k.title || 'museum piece'}, ${k.museum || ''} (${/cc0/i.test(String(k.license_value)) || k.license_value === true ? 'CC0' : 'public domain'})`),
      cards, films, message, cutMessage,
    });
  }
  const json = JSON.stringify({ designs }).replace(/</g, '\\u003c');
  const page = fs.readFileSync(path.join(__dirname, 'gallery.html'), 'utf8').replace('<!--DATA-->', `<script type="application/json" id="data">${json}</script>`);
  fs.writeFileSync(path.join(OUT, 'index.html'), page);

  // the supporting files, in batches small enough for one publish each
  const files = [];
  const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f !== 'index.html') files.push([path.relative(OUT, p), fs.statSync(p).size]); } };
  walk(OUT);
  const live = new Set(designs.flatMap((d) => [...d.cards.flatMap((c) => [c.img, c.thumb]), ...d.films.flatMap((f) => [f.src, f.poster].filter(Boolean))]));
  const stale = files.filter(([f]) => !live.has(f)).map(([f]) => f);
  const batches = [];
  let cur = [], size = 0;
  for (const [f, n] of files.filter(([f]) => live.has(f)).sort((a, b) => (a[0].startsWith('cards') ? 0 : 1) - (b[0].startsWith('cards') ? 0 : 1))) {
    if (size + n > 60e6 && cur.length) { batches.push(cur); cur = []; size = 0; }
    cur.push(f); size += n;
  }
  if (cur.length) batches.push(cur);
  const total = files.filter(([f]) => live.has(f)).reduce((a, [, n]) => a + n, 0);
  console.log(JSON.stringify({ page: path.join(OUT, 'index.html'), designs: designs.length, cards: designs.reduce((a, d) => a + d.cards.length, 0), films: designs.reduce((n, d) => n + d.films.length, 0), total_mb: +(total / 1e6).toFixed(1), batches, stale }, null, 1));
})().catch((e) => { console.error(e.stack || e.message); process.exit(1); });

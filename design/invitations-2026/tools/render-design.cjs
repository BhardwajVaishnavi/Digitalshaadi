// Render and check every card of a design in one go:
//   node design/invitations-2026/tools/render-design.cjs design/invitations-2026/designs/<NN-slug> [--only wedding,haldi] [--no-pdf]
//
// Renders each card with render-card.cjs (full, art, phone, pdf and qa.json into <design>/out/), then checks
// the sources and design.json for the studio rules the renderer cannot see (STUDIO.md), and writes
//   out/sheet.png        the full cards side by side (what goes to Canva)
//   out/sheet-phone.png  the phone renders side by side at real phone size (judge legibility here)
//   out/check.json       every problem and warning, per card and for the design as a whole
// Prints a short summary. Exit code 1 while anything must be fixed (problems), 0 otherwise.
// It does not judge the design: look at the sheets and zoomed crops yourself.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const sharp = require(path.resolve(__dirname, '../../../node_modules/sharp'));

const args = process.argv.slice(2);
const DIR = path.resolve(args[0] || '');
if (!args[0] || !fs.existsSync(DIR) || !fs.statSync(DIR).isDirectory()) {
  console.error('usage: render-design.cjs <design-dir> [--only wedding,haldi] [--no-pdf]');
  process.exit(1);
}
const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : null; };
const OUT = path.join(DIR, 'out');
fs.mkdirSync(OUT, { recursive: true });

const FUNCTIONS = ['SAVE_THE_DATE', 'ROKA', 'ENGAGEMENT', 'HALDI', 'MEHENDI', 'SANGEET', 'WEDDING', 'RECEPTION', 'OTHER'];
const STYLES = ['ROYAL', 'FLORAL', 'MINIMAL', 'TRADITIONAL', 'MODERN', 'PHOTO', 'ILLUSTRATED'];
const TRADITIONS = ['HINDU', 'SIKH', 'MUSLIM', 'CHRISTIAN', 'UNIVERSAL'];
const LETTERING = ['script', 'serif', 'playful', 'royal', 'bold'];
const PRESETS = ['yaman-sitar', 'bhupali-santoor', 'khamaj-bansuri', 'kafi-dholak', 'hijaz-qanun', 'mohanam-veena',
  'hamsadhwani-veena', 'pahadi-bansuri', 'charukeshi-santoor', 'bilawal-chimes'];
const TRANSITIONS = ['arch', 'doors', 'fade', 'mandala'];
const ARCHES = ['pointed', 'ogee', 'cusped', 'round'];
const PARTICLES = ['marigold', 'rose', 'leaf', 'jasmine', 'flakes', 'dust', 'none'];
const ROLES = ['invocation', 'hosts', 'invite', 'names', 'bride', 'groom', 'connector', 'parents', 'title', 'subtitle', 'date',
  'day', 'time', 'venue', 'address', 'dress', 'rsvp', 'compliments', 'kids', 'hashtag', 'note', 'divider'];
const HEX = /^#[0-9a-f]{6}$/i;

const design = { problems: [], warnings: [] };
const P = (m) => design.problems.push(m), Wn = (m) => design.warnings.push(m);

// ---- design.json
let meta = {};
const metaFile = path.join(DIR, 'design.json');
if (!fs.existsSync(metaFile)) P('design.json is missing');
else {
  try { meta = JSON.parse(fs.readFileSync(metaFile, 'utf8')); } catch (e) { P(`design.json does not parse: ${e.message}`); }
}
const folderSlug = path.basename(DIR).replace(/^\d+-/, '');
if (meta.slug && meta.slug !== folderSlug) P(`design.json slug "${meta.slug}" does not match the folder ("${folderSlug}")`);
if (meta.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.slug)) P(`slug "${meta.slug}" must be lowercase letters, numbers and hyphens`);
for (const k of ['slug', 'title', 'kind', 'concept', 'style', 'traditions', 'region', 'fonts', 'palette', 'cards']) if (meta[k] == null) P(`design.json has no "${k}"`);
if (meta.title && (meta.title.length < 2 || meta.title.length > 40)) P('title must be 2–40 characters (the gallery shows it)');
if (meta.kind && !['suite', 'single'].includes(meta.kind)) P('kind must be "suite" or "single"');
if (meta.concept && meta.concept.length < 200) Wn('concept is short: say the idea, the references used as principles, and why it does not look AI-made');
if (meta.style && !STYLES.includes(meta.style)) P(`style must be one of ${STYLES.join(', ')}`);
if (meta.traditions && meta.traditions !== 'ALL' && !(Array.isArray(meta.traditions) && meta.traditions.every((t) => TRADITIONS.includes(t))))
  P(`traditions must be "ALL" or a list from ${TRADITIONS.join(', ')}`);
if (meta.palette) for (const k of ['paper', 'ink', 'accent']) if (!HEX.test(meta.palette[k] || '')) P(`palette.${k} must be a #rrggbb colour`);
const cardsMeta = Array.isArray(meta.cards) ? meta.cards : [];
for (const c of cardsMeta) {
  const at = `cards[${c.file || '?'}]`;
  if (!c.file || !fs.existsSync(path.join(DIR, c.file))) P(`${at}: file is missing`);
  if (!FUNCTIONS.includes(c.function)) P(`${at}: function must be one of ${FUNCTIONS.join(', ')}`);
  if (!c.headline) Wn(`${at}: no headline`);
  const s = c.site || {};
  if (!c.site) P(`${at}: no "site" block (lettering, emphasis, align, backdrop, palette)`);
  else {
    if (!LETTERING.includes(s.lettering)) P(`${at}: site.lettering must be one of ${LETTERING.join(', ')}`);
    if (!['names', 'event'].includes(s.emphasis)) P(`${at}: site.emphasis must be names or event`);
    if (s.align && !['center', 'left', 'right'].includes(s.align)) P(`${at}: site.align must be center, left or right`);
    if (s.backdrop && !['none', 'soft', 'panel'].includes(s.backdrop)) P(`${at}: site.backdrop must be none, soft or panel`);
    for (const k of ['ink', 'soft', 'accent', 'accent2']) if (!HEX.test((s.palette || {})[k] || '')) P(`${at}: site.palette.${k} must be a #rrggbb colour`);
  }
}
const fnsSeen = cardsMeta.map((c) => c.function);
for (const f of new Set(fnsSeen)) if (fnsSeen.filter((x) => x === f).length > 1) P(`two cards are both ${f} (the website allows one scene per function)`);
if (cardsMeta.length && !fnsSeen.includes('WEDDING')) P('there is no WEDDING card (the film opens on it and the website uses it as the main scene)');
const film = meta.film || {};
if (!meta.film) Wn('no "film" block: the film will use the defaults (yaman-sitar, pointed arch)');
if (film.preset && !PRESETS.includes(film.preset)) P(`film.preset must be one of ${PRESETS.join(', ')}`);
if (film.transition && !TRANSITIONS.includes(film.transition)) P(`film.transition must be one of ${TRANSITIONS.join(', ')}`);
if (film.arch && !ARCHES.includes(film.arch)) P(`film.arch must be one of ${ARCHES.join(', ')}`);
for (const [k, v] of Object.entries(film.particles || {})) if (!PARTICLES.includes(v)) P(`film.particles.${k} must be one of ${PARTICLES.join(', ')}`);
if (film.paper && !HEX.test(film.paper)) P('film.paper must be a #rrggbb colour');
if (film.gold && !HEX.test(film.gold)) P('film.gold must be a #rrggbb colour');

// ---- folder hygiene and assets
const ALLOWED_ROOT = new Set(['design.json', 'canva.json', 'assets', 'out']);
for (const f of fs.readdirSync(DIR)) if (!ALLOWED_ROOT.has(f) && !f.endsWith('.html')) Wn(`stray file in the design folder: ${f} (keep scratch files out of it)`);
const credited = new Set((meta.credits || []).map((c) => path.normalize(c.asset || '')));
const assetsDir = path.join(DIR, 'assets');
const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
for (const f of assetFiles) {
  const p = path.join(assetsDir, f), size = fs.statSync(p).size;
  if (size > 2.5e6) P(`assets/${f} is ${(size / 1e6).toFixed(1)} MB (crop and compress: ≤ 2160 px, JPEG ~85)`);
  if (/\.(jpe?g|png|webp)$/i.test(f) && !credited.has(path.normalize(`assets/${f}`)))
    Wn(`assets/${f} has no entry in design.json credits (every museum piece needs museum, id, title, licence field and value, url)`);
}
for (const c of meta.credits || []) for (const k of ['asset', 'museum', 'id', 'title', 'license_field', 'license_value', 'url'])
  if (c[k] == null) P(`credit for ${c.asset || '?'} has no "${k}"`);

// ---- cards
const only = opt('only') ? opt('only').split(',').map((s) => s.trim().replace(/\.html$/, '')) : null;
const allFiles = (cardsMeta.length ? cardsMeta.map((c) => c.file) : fs.readdirSync(DIR).filter((f) => f.endsWith('.html')))
  .filter((f) => f && fs.existsSync(path.join(DIR, f)));
const htmlFiles = allFiles.filter((f) => !only || only.includes(path.basename(f, '.html')));
const cards = [];
for (const file of htmlFiles) {
  const name = path.basename(file, '.html');
  const src = fs.readFileSync(path.join(DIR, file), 'utf8');
  const c = { card: name, problems: [], warnings: [] };
  if (/Math\.random|Date\.now|new Date\(|performance\.now/.test(src)) c.problems.push('uses Math.random or the clock: designs must be deterministic (Craft.rng(seed))');
  const urls = [...src.matchAll(/(?:src|href)\s*=\s*["'](https?:[^"']+)["']|url\(\s*["']?(https?:[^"')]+)/g)].map((m) => m[1] || m[2]);
  for (const u of urls) if (!/^https:\/\/fonts\.(googleapis|gstatic)\.com(\/|$)/.test(u)) c.problems.push(`loads a remote file: ${u.slice(0, 90)} (keep images in assets/)`);
  const families = new Set();
  for (const m of src.matchAll(/fonts\.googleapis\.com\/css2\?([^"'\s>]+)/g))
    for (const f of m[1].split('&')) if (f.startsWith('family=')) families.add(decodeURIComponent(f.slice(7).split(':')[0]).replace(/\+/g, ' '));
  // a family's own small-caps cut is the same design: Cormorant SC beside Cormorant Garamond, Alegreya SC beside Alegreya
  const superfamily = (f) => (/^Cormorant\b/.test(f) ? 'Cormorant' : f.replace(/ SC$/, ''));
  const supers = new Set([...families].map(superfamily));
  if (supers.size > 3) c.problems.push(`loads ${supers.size} font families (${[...families].join(', ')}): at most three per card (a family's SC cut counts with the family)`);
  if (/font-variant(?:-caps)?\s*:\s*(?:all-)?(?:small|petite)-caps/.test(src)) c.problems.push("uses font-variant small caps, which the browser fakes (Google Fonts serves no smcp or c2sc): use the family's SC cut, e.g. Cormorant SC, in mixed case");
  if (!/display=block/.test(src) && families.size) c.warnings.push('the Google Fonts link has no display=block (text may render in a fallback font)');
  if (meta.fonts) for (const f of families) if (!meta.fonts.includes(f)) c.warnings.push(`font "${f}" is not listed in design.json fonts`);
  const r = spawnSync('node', [path.join(__dirname, 'render-card.cjs'), path.join(DIR, file), '--out', OUT, '--quiet', ...(args.includes('--no-pdf') ? ['--no-pdf'] : [])],
    { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status !== 0) { c.problems.push(`render failed: ${(r.stderr || '').trim().split('\n').slice(-3).join(' | ')}`); cards.push(c); continue; }
  const qa = JSON.parse(fs.readFileSync(path.join(OUT, `${name}.qa.json`), 'utf8'));
  c.problems.push(...qa.problems);
  c.warnings.push(...qa.warnings);
  const roles = qa.text.map((t) => t.role);
  for (const t of qa.text) if (!t.role) c.problems.push(`a .tx element has no data-role: "${(t.text || '').slice(0, 40)}"`);
  else if (!ROLES.includes(t.role)) c.problems.push(`unknown data-role "${t.role}" (use ${ROLES.join(', ')})`);
  const fn = (cardsMeta.find((x) => x.file === file) || {}).function || name.toUpperCase();
  if (fn === 'WEDDING') {
    if (!roles.includes('names') && !(roles.includes('bride') && roles.includes('groom'))) c.problems.push('the wedding card needs a names element (or bride and groom): the film poster opens on it');
    if (!roles.includes('date')) c.problems.push('the wedding card needs a date element: the film poster shows it from the first frame');
  }
  if (!roles.includes('date') && !['SAVE_THE_DATE'].includes(fn)) c.warnings.push('no date element');
  c.text_zone = qa.textZone;
  cards.push(c);
}

// ---- sheets
(async () => {
  // the sheets show every card that has a render (with --only, the others keep their last render)
  const done = allFiles.map((f) => ({ card: path.basename(f, '.html') })).filter((c) => fs.existsSync(path.join(OUT, `${c.card}.full.png`)));
  if (done.length) {
    const cw = 432, ch = 768;
    const tiles = await Promise.all(done.map((c) => sharp(path.join(OUT, `${c.card}.full.png`)).resize(cw, ch).png().toBuffer()));
    await sharp({ create: { width: cw * tiles.length + 12 * (tiles.length - 1), height: ch, channels: 3, background: '#2a2a2a' } })
      .composite(tiles.map((input, i) => ({ input, left: i * (cw + 12), top: 0 }))).png().toFile(path.join(OUT, 'sheet.png'));
    const phones = done.map((c) => path.join(OUT, `${c.card}.phone.png`)).filter((f) => fs.existsSync(f));
    if (phones.length) {
      const metas = await Promise.all(phones.map((f) => sharp(f).metadata()));
      const pw = Math.max(...metas.map((m) => m.width)), ph = Math.max(...metas.map((m) => m.height));
      await sharp({ create: { width: pw * phones.length + 12 * (phones.length - 1), height: ph, channels: 3, background: '#2a2a2a' } })
        .composite(phones.map((input, i) => ({ input, left: i * (pw + 12), top: 0 }))).png().toFile(path.join(OUT, 'sheet-phone.png'));
    }
  }
  const report = { design: path.basename(DIR), ...design, cards };
  fs.writeFileSync(path.join(OUT, 'check.json'), JSON.stringify(report, null, 1));
  const nP = design.problems.length + cards.reduce((n, c) => n + c.problems.length, 0);
  const nW = design.warnings.length + cards.reduce((n, c) => n + c.warnings.length, 0);
  console.log(JSON.stringify({ design: path.basename(DIR), problems: nP, warnings: nW,
    design_problems: design.problems, design_warnings: design.warnings,
    cards: cards.map((c) => ({ card: c.card, problems: c.problems, warnings: c.warnings })),
    sheet: path.join(OUT, 'sheet.png'), phone_sheet: path.join(OUT, 'sheet-phone.png') }, null, 1));
  process.exit(nP ? 1 : 0);
})().catch((e) => { console.error(e.stack || e.message); process.exit(2); });

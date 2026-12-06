// Check the collection slate against the collection rules (art-direction/SLATE.md explains them).
//   node design/invitations-2026/tools/check-slate.cjs [path/to/slate.json ...] [--no-fonts] [--partial]
// Prints { ok, problems, warnings, counts, table } and exits 1 while there are problems.
// Several files are read as one slate (their designs joined in id order): a writer can check its half beside the
// other half. --partial checks a slate that holds only some of the designs: the collection-wide minimums (styles,
// presets, museum designs, Indian-script designs) become warnings, everything else is checked as usual.
// --no-fonts skips the Google Fonts lookups (each family is fetched from the Google Fonts CSS API in a real
// browser, which also tells which scripts a family covers).
const fs = require('fs');
const path = require('path');

const IV = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const PARTIAL = args.includes('--partial');
const FILES = (args.some((a) => !a.startsWith('--')) ? args.filter((a) => !a.startsWith('--')) : [path.join(IV, 'art-direction', 'slate.json')]).map((f) => path.resolve(f));
const FILE = FILES.join(', ');
const CATALOG = '/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/museum/catalog.json';
// verified wedding dates and avoid-windows per region (research/notes/calendar-2027.json); used when present
const CALENDAR = process.env.IV_CALENDAR || '/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/research/notes/calendar-2027.json';

const STYLES = ['ROYAL', 'FLORAL', 'MINIMAL', 'TRADITIONAL', 'MODERN', 'ILLUSTRATED'];
const TRADITIONS = ['HINDU', 'SIKH', 'MUSLIM', 'CHRISTIAN', 'UNIVERSAL'];
const PRESETS = ['yaman-sitar', 'bhupali-santoor', 'khamaj-bansuri', 'kafi-dholak', 'hijaz-qanun', 'mohanam-veena',
  'hamsadhwani-veena', 'pahadi-bansuri', 'charukeshi-santoor', 'bilawal-chimes'];
const TRANSITIONS = ['arch', 'fade', 'mandala', 'doors'];
const ARCHES = ['pointed', 'ogee', 'cusped', 'round'];
const PARTICLES = ['marigold', 'rose', 'leaf', 'jasmine', 'flakes', 'dust', 'none'];
const ROLES = ['invocation', 'hosts', 'invite', 'names', 'bride', 'groom', 'connector', 'parents', 'title', 'subtitle', 'date',
  'day', 'time', 'venue', 'address', 'dress', 'rsvp', 'compliments', 'kids', 'hashtag', 'note', 'divider'];
const SUITE = [['wedding', 'WEDDING'], ['haldi', 'HALDI'], ['mehendi', 'MEHENDI'], ['sangeet', 'SANGEET'], ['reception', 'RECEPTION']];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// Unicode blocks per script (plus marks shared by several Indic scripts: dandas, ZWJ/ZWNJ, nukta forms in the block)
const BLOCKS = {
  Devanagari: [[0x0900, 0x097f], [0xa8e0, 0xa8ff], [0x1cd0, 0x1cff]],
  Bengali: [[0x0980, 0x09ff]], Gurmukhi: [[0x0a00, 0x0a7f]], Gujarati: [[0x0a80, 0x0aff]], Oriya: [[0x0b00, 0x0b7f]],
  Tamil: [[0x0b80, 0x0bff]], Telugu: [[0x0c00, 0x0c7f]], Kannada: [[0x0c80, 0x0cff]], Malayalam: [[0x0d00, 0x0d7f]],
  Arabic: [[0x0600, 0x06ff], [0x0750, 0x077f], [0xfb50, 0xfdff], [0xfe70, 0xfeff], [0x08a0, 0x08ff]],
};
BLOCKS.Urdu = BLOCKS.Arabic;
const SUBSET = { Devanagari: 'devanagari', Bengali: 'bengali', Gurmukhi: 'gurmukhi', Gujarati: 'gujarati', Oriya: 'oriya', Tamil: 'tamil',
  Telugu: 'telugu', Kannada: 'kannada', Malayalam: 'malayalam', Arabic: 'arabic', Urdu: 'arabic' };
const COMMON = new Set([...'  ‌‍।॥.,:;!?\'"()[]-–—’‘“”&/·•…0123456789|،؛؟۔﷽']);
// approximate windows when families of a tradition usually avoid weddings (warnings: the culture review confirms them);
// replaced by the calendar's own windows when calendar-2027.json exists
let WINDOWS = [
  { t: 'HINDU', a: '2026-12-16', b: '2027-01-14', what: 'Kharmas (Dhanu/Malmas): Hindu weddings are not held' },
  { t: 'HINDU', a: '2027-03-14', b: '2027-03-22', what: 'Holashtak, the eight days before Holi' },
  { t: 'HINDU', a: '2027-07-15', b: '2027-11-10', what: 'Chaturmas (Devshayani to Dev Uthani Ekadashi)' },
  { t: 'HINDU', a: '2027-12-16', b: '2028-01-14', what: 'Kharmas' },
  { t: 'MUSLIM', a: '2027-02-07', b: '2027-03-10', what: 'Ramadan 1448 (approximate)' },
  { t: 'CHRISTIAN', a: '2027-02-10', b: '2027-03-27', what: 'Lent 2027 (Ash Wednesday to Holy Saturday)' },
  { t: 'CHRISTIAN', a: '2027-11-28', b: '2027-12-24', what: 'Advent 2027' },
];
const S01 = { id: 'S01', title: 'Rajwada Dusk', slug: 'rajwada-dusk', site_style: 'ROYAL', tradition: 'HINDU',
  fonts: { display: 'Pinyon Script', text: 'Cormorant Garamond', indic: 'Tiro Devanagari Hindi', sc: 'Cormorant SC', script: 'Pinyon Script' },
  film: { preset: 'yaman-sitar', transition: 'arch' }, people: { bride: { first: 'Ananya' }, groom: { first: 'Vihaan' } },
  hashtag: '#AnanyaWedsVihaan', palette: { paper: '#f3ead8', ink: '#6e1a2b' }, signature_device: 'jharokha arch window' };

const problems = [], warnings = [];
// the calendar: Hindu muhurat lists and windows per region, Muslim and Christian windows
let calendar = null;
try { if (fs.existsSync(CALENDAR)) calendar = JSON.parse(fs.readFileSync(CALENDAR, 'utf8')); } catch (e) { warnings.push(`calendar-2027.json does not parse (${e.message}); using the built-in windows`); }
const REGION_KEYS = [['tamil', /tamil|chennai|madurai|coimbatore|tirunelveli|iyer|iyengar|chettiar/], ['telugu', /telugu|andhra|telangana|vijayawada|visakhapatnam|guntur|tirupati/],
  ['kerala', /kerala|malayal|kochi|thrissur|thiruvananthapuram|trivandrum|nair/], ['karnataka', /karnataka|kannad|bengaluru|bangalore|mangaluru|mangalore|udupi|mysuru/],
  ['bengal', /bengal(?!uru)|kolkata|calcutta/], ['gujarat', /gujarat|gujarati|ahmedabad|surat|vadodara|kutch|kathiawad/], ['maharashtra', /maharashtra|marathi|pune|nashik|kolhapur|mumbai/]];
const regionOf = (d) => { const t = `${d.community || ''} ${d.region || ''}`.toLowerCase(); const hit = REGION_KEYS.find(([, re]) => re.test(t)); return hit ? hit[0] : 'north'; };
const calRegion = (d) => { const h = (calendar && calendar.hindu) || {}; const k = regionOf(d); return h[k] ? [k, h[k]] : h.north ? ['north', h.north] : [k, null]; };
const windowsFor = (d) => {
  if (!calendar) return WINDOWS.filter((w) => w.t === d.tradition).map((w) => ({ a: w.a, b: w.b, what: w.what }));
  const list = d.tradition === 'HINDU' ? ((calRegion(d)[1] || {}).avoid_windows || []) : d.tradition === 'MUSLIM' ? ((calendar.muslim || {}).avoid_windows || [])
    : d.tradition === 'CHRISTIAN' ? ((calendar.christian || {}).avoid_windows || []) : [];
  return list.filter((w) => w && w.from && w.to).map((w) => ({ a: w.from, b: w.to, what: w.what || 'a window this community avoids' }));
};
const P = (id, m) => problems.push(`${id}: ${m}`), W = (id, m) => warnings.push(`${id}: ${m}`);
const HEX = /^#[0-9a-f]{6}$/i;
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const wantIds = ['S02', 'S03', 'S04', 'S05', 'S06', 'S07', 'S08', 'S09', 'S10', 'D11', 'D12', 'D13', 'D14', 'D15', 'D16', 'D17', 'D18', 'D19', 'D20'];
const slate = { designs: [] };
for (const f of FILES) {
  try { slate.designs.push(...(JSON.parse(fs.readFileSync(f, 'utf8')).designs || [])); }
  catch (e) { console.log(JSON.stringify({ ok: false, problems: [`${f} does not parse: ${e.message}`] })); process.exit(1); }
}
if (FILES.length > 1) slate.designs.sort((a, b) => wantIds.indexOf(a.id) - wantIds.indexOf(b.id));
const D = slate.designs;
// a rule about the whole collection: a warning while only part of the slate is checked
const PC = (m) => (PARTIAL ? warnings.push(`${m} [collection rule]`) : problems.push(m));
const catalog = fs.existsSync(CATALOG) ? JSON.parse(fs.readFileSync(CATALOG, 'utf8')) : [];
const catKey = (c) => `${c.museum}:${c.id}`;
const cat = new Map(catalog.map((c) => [catKey(c), c]));

// ---- A. structure
const ids = D.map((d) => d.id);
if (PARTIAL) {
  const odd = ids.filter((x, i) => !wantIds.includes(x) || ids.indexOf(x) !== i);
  if (odd.length) problems.push(`unknown or repeated design ids: ${odd.join(', ')} (ids are ${wantIds.join(', ')})`);
} else if (JSON.stringify(ids) !== JSON.stringify(wantIds)) problems.push(`designs must be exactly ${wantIds.join(', ')} in that order (got ${ids.join(', ')})`);
const seen = { slug: new Map([['rajwada-dusk', 'S01']]), title: new Map([['rajwada dusk', 'S01']]), bride: new Map([['ananya', 'S01']]),
  groom: new Map([['vihaan', 'S01']]), hashtag: new Map([['#ananyawedsvihaan', 'S01']]), pair: new Map([['pinyon script+cormorant garamond', 'S01']]) };
const uniq = (kind, key, id) => { if (!key) return; const k = key.toLowerCase(); if (seen[kind].has(k)) P(id, `${kind} "${key}" is also used by ${seen[kind].get(k)}`); else seen[kind].set(k, id); };

for (const d of D) {
  const id = d.id || '?';
  const num = id.slice(1);
  for (const k of ['folder', 'slug', 'title', 'kind', 'cards', 'tradition', 'community', 'region', 'site_style', 'concept', 'signature_device',
    'craft_system', 'palette', 'fonts', 'art_source', 'film', 'people', 'hashtag', 'events', 'script_lines', 'why_not_ai'])
    if (d[k] == null || d[k] === '') P(id, `missing "${k}"`);
  if (d.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug)) P(id, `slug "${d.slug}" must be lowercase letters, numbers and hyphens`);
  if (d.folder !== `${num}-${d.slug}`) P(id, `folder must be "${num}-${d.slug}"`);
  uniq('slug', d.slug, id);
  uniq('title', d.title, id);
  if (d.title && (d.title.length < 2 || d.title.length > 28)) P(id, `title "${d.title}" must be 2-28 characters`);
  const isSuite = id.startsWith('S');
  if (d.kind !== (isSuite ? 'suite' : 'single')) P(id, `kind must be "${isSuite ? 'suite' : 'single'}"`);
  const want = isSuite ? SUITE : [['wedding', 'WEDDING'], Number(num) <= 15 ? ['engagement', 'ENGAGEMENT'] : ['save-the-date', 'SAVE_THE_DATE']];
  const got = (d.cards || []).map((c) => [String(c.file || '').replace(/\.html$/, ''), c.function]);
  if (JSON.stringify(got) !== JSON.stringify(want)) P(id, `cards must be ${want.map(([f, fn]) => `${f}.html=${fn}`).join(', ')} in that order`);
  for (const c of d.cards || []) {
    if (!c.headline) P(id, `${c.file}: no headline (the word or line the card leads with)`);
    if (!c.mood) W(id, `${c.file}: no mood line`);
  }
  if (!TRADITIONS.includes(d.tradition)) P(id, `tradition must be one of ${TRADITIONS.join(', ')}`);
  if (!STYLES.includes(d.site_style)) P(id, `site_style must be one of ${STYLES.join(', ')}`);
}

// ---- B. styles
const all = [S01, ...D];
const count = (f) => all.reduce((m, d) => { const k = f(d); if (k != null) m[k] = (m[k] || 0) + 1; return m; }, {});
const styles = count((d) => d.site_style);
for (const s of STYLES) if ((styles[s] || 0) < 2) PC(`site style ${s} is used ${styles[s] || 0} times (at least 2 across S01-D20)`);
for (const [s, n] of Object.entries(styles)) if (n > 6) warnings.push(`site style ${s} is used ${n} times (spread the styles)`);

// ---- C. fonts (sync part)
const families = new Map();   // family -> [ids]
for (const d of all) {
  const f = d.fonts || {};
  const set = [...new Set([f.display, f.text, f.indic, f.sc].filter(Boolean))];
  // a family's own small-caps cut is the same design (Cormorant SC beside Cormorant Garamond)
  const supers = new Set(set.map((x) => (/^Cormorant\b/.test(x) ? 'Cormorant' : x.replace(/ SC$/, ''))));
  if (d !== S01) {
    if (!f.display || !f.text) P(d.id, 'fonts needs display and text families');
    if (supers.size > 3) P(d.id, `uses ${supers.size} font families (at most 3; a family's SC cut counts with it)`);
    if (f.script && !set.includes(f.script)) P(d.id, `fonts.script "${f.script}" must be one of the design's families`);
    uniq('pair', `${f.display}+${f.text}`, d.id);
  }
  for (const fam of set) families.set(fam, [...(families.get(fam) || []), d.id]);
}
const corm = all.filter((d) => Object.values(d.fonts || {}).some((v) => /^Cormorant/.test(v || '')));
if (corm.length > 3) problems.push(`Cormorant families are used by ${corm.length} designs (${corm.map((d) => d.id).join(', ')}): at most 3 including S01`);
const scripts = count((d) => (d.fonts || {}).script || null);
for (const [s, n] of Object.entries(scripts)) if (n > 3) problems.push(`script face ${s} is used by ${n} designs: at most 3`);
for (const [fam, who] of families) if (who.length > 4) warnings.push(`font ${fam} is used by ${who.length} designs (${who.join(', ')})`);

// ---- D. Indic lines
let indicProminent = 0;
for (const d of D) {
  const cards = new Set((d.cards || []).map((c) => String(c.file || '').replace(/\.html$/, '')));
  const lines = Array.isArray(d.script_lines) ? d.script_lines : [];
  let prominent = false;
  for (const [i, l] of lines.entries()) {
    const at = `script_lines[${i}]`;
    if (!cards.has(l.card)) P(d.id, `${at}: card "${l.card}" is not one of this design's cards`);
    if (!ROLES.includes(l.role)) P(d.id, `${at}: role "${l.role}" is not a studio role`);
    if (!BLOCKS[l.script]) { P(d.id, `${at}: script must be one of ${Object.keys(BLOCKS).join(', ')}`); continue; }
    for (const k of ['text', 'transliteration', 'meaning']) if (!l[k]) P(d.id, `${at}: no ${k}`);
    const bad = [...(l.text || '')].filter((ch) => !COMMON.has(ch) && !BLOCKS[l.script].some(([a, b]) => ch.codePointAt(0) >= a && ch.codePointAt(0) <= b));
    if (bad.length) P(d.id, `${at}: "${l.text}" has characters outside ${l.script}: ${[...new Set(bad)].map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`).join(' ')}`);
    if (!['invocation', 'divider'].includes(l.role)) prominent = true;
    if (!(d.fonts || {}).indic) P(d.id, `${at}: the design sets ${l.script} text but fonts.indic is empty`);
  }
  if (prominent) indicProminent++;
  d._scripts = [...new Set(lines.map((l) => l.script))];
}
if (indicProminent < 7) PC(`only ${indicProminent} designs set a prominent line (not just the invocation) in an Indian script: at least 7`);

// ---- E. museum art
let museumDesigns = 0;
const usedArt = new Map();
for (const d of D) {
  const a = d.art_source || {};
  if (!['vector', 'museum', 'type', 'mixed'].includes(a.kind)) P(d.id, 'art_source.kind must be vector, museum, type or mixed');
  const pieces = Array.isArray(a.museum) ? a.museum : [];
  if (['museum', 'mixed'].includes(a.kind) && !pieces.length) P(d.id, `art_source.kind is ${a.kind} but no museum pieces are listed`);
  for (const m of pieces) {
    const c = cat.get(m.catalog_id);
    if (!c) { P(d.id, `museum piece ${m.catalog_id} is not in catalog.json (ids look like "met:12345", "cleveland:1971.86" or "aic:236225")`); continue; }
    if (!fs.existsSync(c.file)) P(d.id, `museum piece ${m.catalog_id}: its file ${c.file} is missing`);
    if (c.license_value !== true && !/cc0|public domain/i.test(String(c.license_value))) P(d.id, `museum piece ${m.catalog_id}: licence is ${c.license_field}=${c.license_value}`);
    if (!m.use) W(d.id, `museum piece ${m.catalog_id}: say how it is used (crop, tone, mask)`);
    if (usedArt.has(m.catalog_id)) W(d.id, `museum piece ${m.catalog_id} is also used by ${usedArt.get(m.catalog_id)}`);
    usedArt.set(m.catalog_id, d.id);
  }
  if (['museum', 'mixed'].includes(a.kind) && pieces.length) museumDesigns++;
}
if (museumDesigns < 4) PC(`only ${museumDesigns} designs are built on museum art: at least 4`);

// ---- F. film
const presets = count((d) => (d.film || {}).preset || null);
for (const d of D) {
  const f = d.film || {};
  if (!PRESETS.includes(f.preset)) P(d.id, `film.preset must be one of ${PRESETS.join(', ')}`);
  if (!TRANSITIONS.includes(f.transition)) P(d.id, `film.transition must be one of arch, fade, mandala`);
  if (f.transition === 'doors') P(d.id, 'film.transition "doors" is not used (door openers are the cliche the research warns about)');
  if (f.transition === 'arch' && !ARCHES.includes(f.arch)) P(d.id, `film.arch must be one of ${ARCHES.join(', ')}`);
  for (const [k, v] of Object.entries(f.particles || {})) if (!PARTICLES.includes(v)) P(d.id, `film.particles.${k} must be one of ${PARTICLES.join(', ')}`);
  if (!/^[A-G](#|b)?$/.test(f.tonic || '')) P(d.id, 'film.tonic must be a note name like D, F# or Bb');
  if (!Number.isInteger(f.seed)) P(d.id, 'film.seed must be an integer');
}
for (const p of PRESETS) if (!presets[p]) PC(`score preset ${p} is not used: use each preset 1-3 times across S01-D20`);
for (const [p, n] of Object.entries(presets)) if (n > 3) problems.push(`score preset ${p} is used ${n} times: at most 3`);

// ---- G. people, dates
const iso = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(s || '') ? new Date(`${s}T12:00:00Z`) : null);
for (const d of D) {
  const pp = d.people || {};
  uniq('bride', (pp.bride || {}).first, d.id);
  uniq('groom', (pp.groom || {}).first, d.id);
  for (const k of ['bride_parents', 'groom_parents']) if (!pp[k]) P(d.id, `people.${k} is missing`);
  if (!/^#[A-Za-z0-9]{4,29}$/.test(d.hashtag || '')) P(d.id, `hashtag "${d.hashtag}" must be # plus 4-29 letters or digits`);
  uniq('hashtag', d.hashtag, d.id);
  const ev = new Map((Array.isArray(d.events) ? d.events : []).map((e) => [e.card, e]));
  for (const c of d.cards || []) {
    const name = String(c.file || '').replace(/\.html$/, '');
    const e = ev.get(name);
    if (!e) { P(d.id, `no event for the ${name} card`); continue; }
    const t = iso(e.iso);
    if (!t || Number.isNaN(+t)) { P(d.id, `${name}: iso date "${e.iso}" is not YYYY-MM-DD`); continue; }
    const wd = WEEKDAYS[t.getUTCDay()], mo = MONTHS[t.getUTCMonth()], day = t.getUTCDate(), yr = t.getUTCFullYear();
    const line = e.date_line || '';
    if (!line.includes(wd)) P(d.id, `${name}: date_line "${line}" should name ${wd} (${e.iso} is a ${wd})`);
    const other = WEEKDAYS.filter((x) => x !== wd && line.includes(x));
    if (other.length) P(d.id, `${name}: date_line "${line}" names ${other.join(', ')}, but ${e.iso} is a ${wd}`);
    if (!new RegExp(`\\b${day}(st|nd|rd|th)?\\b`).test(line) || !line.includes(mo) || !line.includes(String(yr))) P(d.id, `${name}: date_line "${line}" must contain ${day} ${mo} ${yr}`);
    if (e.iso < '2027-01-15' || e.iso > '2028-02-29') P(d.id, `${name}: ${e.iso} is outside the season (15 Jan 2027 to Feb 2028)`);
    if (!e.time_line && name !== 'save-the-date') P(d.id, `${name}: no time_line`);
    if (!e.venue && name !== 'save-the-date') P(d.id, `${name}: no venue`);
    for (const w of windowsFor(d)) if (e.iso >= w.a && e.iso <= w.b && ['wedding', 'engagement', 'haldi', 'mehendi', 'sangeet', 'reception'].includes(name))
      W(d.id, `${name} on ${e.iso} falls in ${w.what} (${w.a} to ${w.b}): confirm with the culture review or move it`);
    if (calendar && d.tradition === 'HINDU' && (name === 'wedding' || name === 'engagement')) {
      const [k, reg] = calRegion(d);
      const ok = reg && [...(reg.consensus || []), ...(name === 'engagement' ? reg.engagement_consensus || [] : [])].includes(e.iso);
      if (!reg) W(d.id, `${name}: calendar-2027.json has no muhurat list for the ${k} region`);
      else if (!ok) W(d.id, `${name} on ${e.iso} is not on the ${k} ${name === 'wedding' ? 'vivah' : 'engagement or vivah'} muhurat list in calendar-2027.json`);
    }
  }
  const w = ev.get('wedding');
  if (w && iso(w.iso)) {
    for (const k of ['haldi', 'mehendi', 'sangeet']) if (ev.get(k) && ev.get(k).iso > w.iso) P(d.id, `${k} (${ev.get(k).iso}) comes after the wedding (${w.iso})`);
    const r = ev.get('reception');
    if (r && r.iso < w.iso && !d.reception_before_wedding) P(d.id, `reception (${r.iso}) is before the wedding (${w.iso}); set reception_before_wedding: true only where that is the custom`);
    const e = ev.get('engagement');
    if (e && e.iso > w.iso) P(d.id, `engagement (${e.iso}) comes after the wedding`);
    const s = ev.get('save-the-date');
    if (s && s.iso !== w.iso) P(d.id, `the save-the-date announces the wedding: its iso should be the wedding date ${w.iso}`);
    if (d.kind === 'suite') {
      const days = [...ev.values()].map((x) => x.iso).filter(Boolean).sort();
      const span = (iso(days[days.length - 1]) - iso(days[0])) / 864e5;
      if (span > 6) P(d.id, `the suite's functions span ${span} days (keep them within a week)`);
    }
  }
}

// ---- H. palette
let warmLight = 0;
for (const d of all) {
  const p = d.palette || {};
  if (d !== S01) {
    for (const k of ['paper', 'ink', 'accent']) if (!HEX.test(p[k] || '')) P(d.id, `palette.${k} must be #rrggbb`);
    for (const h of p.others || []) if (!HEX.test(h)) P(d.id, `palette.others has "${h}" (must be #rrggbb)`);
    if (HEX.test(p.paper || '') && HEX.test(p.ink || '')) {
      const c = contrast(p.paper, p.ink);
      if (c < 4.5) P(d.id, `ink ${p.ink} on paper ${p.paper} is ${c.toFixed(1)}:1 (at least 4.5:1, aim for 7:1)`);
      else if (c < 7) W(d.id, `ink ${p.ink} on paper ${p.paper} is ${c.toFixed(1)}:1 (aim for 7:1 for small text)`);
    }
    for (const [fn, q] of Object.entries(p.per_function || {})) {
      if (!q || !HEX.test(q.ground || '') || !HEX.test(q.ink || '')) { P(d.id, `palette.per_function.${fn} needs ground and ink as #rrggbb`); continue; }
      const c = contrast(q.ground, q.ink);
      if (c < 4.5) P(d.id, `${fn}: ink ${q.ink} on ground ${q.ground} is ${c.toFixed(1)}:1 (at least 4.5:1)`);
    }
    if (d.kind === 'suite' && Object.keys(p.per_function || {}).length < 4) W(d.id, 'a suite should shift its palette per function (palette.per_function for haldi, mehendi, sangeet, reception)');
  }
  if (HEX.test(p.paper || '')) {
    const [r, , b] = [1, 3, 5].map((i) => parseInt(p.paper.slice(i, i + 2), 16));
    if (lum(p.paper) > 0.7 && r - b > 12) warmLight++;
  }
}
if (warmLight > 10) warnings.push(`${warmLight} of 20 designs sit on warm ivory/cream paper: vary the grounds (whites, deep colours, pastels, earth)`);

// ---- I. distinctness of the devices
const STOP = new Set('a an the of and with in on at to for by as is its it from that this one each card cards every which into or its their'.split(' '));
const words = (s) => new Set(String(s || '').toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
  const a = words(all[i].signature_device), b = words(all[j].signature_device);
  const inter = [...a].filter((w) => b.has(w)).length, uni = new Set([...a, ...b]).size;
  if (uni && inter / uni > 0.4) warnings.push(`${all[i].id} and ${all[j].id} have similar signature devices ("${all[i].signature_device}" / "${all[j].signature_device}")`);
}

// ---- C2. fonts online (async)
(async () => {
  if (!args.includes('--no-fonts')) {
    const { chromium } = require('playwright');
    const browser = await chromium.launch();
    const page = await browser.newPage();
    const subsets = new Map();
    for (const fam of families.keys()) {
      try {
        const r = await page.goto(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(fam).replace(/%20/g, '+')}&display=block`);
        if (r.status() !== 200) { problems.push(`font "${fam}" (${families.get(fam).join(', ')}) is not on Google Fonts under that exact name`); continue; }
        subsets.set(fam, new Set([...(await r.text()).matchAll(/\/\* ([a-z-]+) \*\//g)].map((m) => m[1])));
      } catch (e) { warnings.push(`font "${fam}": lookup failed (${e.message.slice(0, 80)})`); }
    }
    await browser.close();
    for (const d of D) {
      const f = d.fonts || {};
      for (const s of d._scripts || []) {
        const sub = SUBSET[s];
        if (f.indic && subsets.has(f.indic) && !subsets.get(f.indic).has(sub)) P(d.id, `fonts.indic "${f.indic}" does not cover ${s} (it has ${[...subsets.get(f.indic)].join(', ')})`);
      }
    }
  }
  const table = D.map((d) => [d.id, d.title, d.tradition, d.community, d.site_style, `${(d.fonts || {}).display} / ${(d.fonts || {}).text}${(d.fonts || {}).indic ? ' / ' + d.fonts.indic : ''}`,
    (d.film || {}).preset, (d.art_source || {}).kind].join(' | '));
  for (const d of D) delete d._scripts;
  const out = { ok: !problems.length, file: FILE, problems, warnings,
    counts: { styles, presets, script_faces: scripts, cormorant: corm.map((d) => d.id), museum_designs: museumDesigns, indic_prominent: indicProminent, warm_light_papers: warmLight },
    table };
  console.log(JSON.stringify(out, null, 1));
  process.exit(problems.length ? 1 : 0);
})().catch((e) => { console.error(e.stack || e.message); process.exit(2); });

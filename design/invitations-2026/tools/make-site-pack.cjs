// Build a website template pack (docs/template-packs.md) from finished designs.
//   node design/invitations-2026/tools/make-site-pack.cjs <out-pack-dir> [designs/<NN-slug> ...]
// With no designs listed, every folder in designs/ that has a design.json is used.
//
// Each design becomes one gallery entry: its wedding card is the main scene and every other card
// becomes a scene for its function. The art is the text-free render (<fn>.art.png, from
// render-card.cjs); the text zone is where the card's own text sits (<fn>.qa.json), widened if
// needed to the importer's minimum and kept on the card; text colours and lettering come from
// each card's "site" block in design.json. A card whose art crowds the top or sides of its own text
// zone (an arch head, a narrow window) sets "site": {"textZone": {"x", "y", "w", "h"}} in percent:
// the website sets its first line at the zone's top, which the card's own text may not reach.
// The wedding card is the main scene (used for every function without its own scene) unless design.json sets
// "site_main": "<card name>" (a design whose wedding card is event-led may lead with a names-led card). A card's
// "site": {"functions": [...]} offers its scene for several functions (a Roka card for ROKA and ENGAGEMENT).
// Then run:
//   npm run templates:import -- <out-pack-dir> --dry-run
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
if (!args[0]) { console.error('usage: make-site-pack.cjs <out-pack-dir> [design-dir ...]'); process.exit(1); }
const OUT = path.resolve(args[0]);
const dirs = args.length > 1 ? args.slice(1).map((d) => path.resolve(d))
  : fs.readdirSync(path.join(ROOT, 'designs')).map((d) => path.join(ROOT, 'designs', d)).filter((d) => fs.existsSync(path.join(d, 'design.json')));
fs.mkdirSync(OUT, { recursive: true });

const FN = { wedding: 'WEDDING', haldi: 'HALDI', mehendi: 'MEHENDI', sangeet: 'SANGEET', reception: 'RECEPTION',
  engagement: 'ENGAGEMENT', roka: 'ROKA', 'save-the-date': 'SAVE_THE_DATE', cocktail: 'SANGEET' };
const STYLES = new Set(['ROYAL', 'FLORAL', 'MINIMAL', 'TRADITIONAL', 'MODERN', 'PHOTO', 'ILLUSTRATED']);
const FUNCTIONS = new Set(['SAVE_THE_DATE', 'ROKA', 'ENGAGEMENT', 'HALDI', 'MEHENDI', 'SANGEET', 'WEDDING', 'RECEPTION', 'OTHER']);

function zone(qa, site, note) {
  const emphasis = site.emphasis;
  const own = site.textZone;
  if (own && !['x', 'y', 'w', 'h'].every((k) => Number.isFinite(own[k]))) throw new Error(`site.textZone needs numeric x, y, w, h: ${JSON.stringify(own)}`);
  let z = own ? { ...own } : qa.textZone ? { ...qa.textZone } : { x: 14, y: 16, w: 72, h: 68 };
  if (own) note(`text zone set by design.json: ${z.w}x${z.h}% at ${z.x},${z.y} (the render measured ${qa.textZone ? `${qa.textZone.w}x${qa.textZone.h}% at ${qa.textZone.x},${qa.textZone.y}` : 'none'})`);
  const was = { ...z };
  const minW = emphasis === 'event' ? 50 : 55, minH = emphasis === 'event' ? 30 : 45;
  const grow = (pos, size, min) => {
    if (size >= min) return [pos, size];
    const c = pos + size / 2;
    const p = Math.min(Math.max(c - min / 2, 2), 98 - min);
    return [Math.round(p), min];
  };
  [z.x, z.w] = grow(z.x, z.w, minW);
  [z.y, z.h] = grow(z.y, z.h, minH);
  if (z.w !== was.w || z.h !== was.h) note(`text zone widened to the importer minimum: ${was.w}x${was.h}% -> ${z.w}x${z.h}% at ${z.x},${z.y} (check the corners stay clear of ornament)`);
  return z;
}

const manifest = [];
const report = [];
for (const dir of dirs) {
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'design.json'), 'utf8'));
  const out = path.join(dir, 'out');
  const cards = (meta.cards || []).map((c) => {
    const fn = path.basename(c.file, '.html');
    const art = path.join(out, `${fn}.art.png`), qaf = path.join(out, `${fn}.qa.json`);
    if (!fs.existsSync(art) || !fs.existsSync(qaf)) { report.push(`${meta.slug}: ${fn} has no render (run render-card.cjs)`); return null; }
    const qa = JSON.parse(fs.readFileSync(qaf, 'utf8'));
    const site = c.site || {};
    const file = `${meta.slug}-${fn}.png`;
    fs.copyFileSync(art, path.join(OUT, file));
    const own = Array.isArray(site.functions) && site.functions.length ? site.functions : null;
    if (own) {
      const bad = own.filter((f) => !FUNCTIONS.has(f));
      if (bad.length) throw new Error(`${meta.slug}: ${fn}: site.functions has ${bad.join(', ')} (allowed: ${[...FUNCTIONS].join(', ')})`);
      report.push(`${meta.slug}: ${fn}: offered for ${own.join(' and ')} (site.functions)`);
    }
    const sc = {
      functions: own || [FN[fn] || (c.function || 'OTHER').toUpperCase()],
      background: file,
      palette: site.palette,
      textZone: zone(qa, site, (m) => report.push(`${meta.slug}: ${fn}: ${m}`)),
      lettering: site.lettering || 'script',
      emphasis: site.emphasis || (fn === 'wedding' ? 'names' : 'event'),
      align: site.align || 'center',
      backdrop: site.backdrop || 'none',
    };
    if (qa.problems && qa.problems.length) report.push(`${meta.slug}: ${fn} still has QA problems: ${qa.problems.join('; ')}`);
    return { fn, sc };
  }).filter(Boolean);
  if (!cards.length) continue;
  const lead = meta.site_main ? cards.find((c) => c.fn === meta.site_main) : null;
  if (meta.site_main && !lead) report.push(`${meta.slug}: site_main "${meta.site_main}" is not one of its rendered cards; the wedding card leads`);
  if (lead) report.push(`${meta.slug}: the ${lead.fn} card is the main scene (site_main)`);
  const main = lead || cards.find((c) => c.fn === 'wedding') || cards[0];
  const entry = {
    slug: meta.slug,
    title: (meta.title || meta.slug).slice(0, 40),
    style: STYLES.has(meta.style) ? meta.style : 'TRADITIONAL',
    traditions: meta.traditions && meta.traditions.length ? meta.traditions : 'ALL',
    background: main.sc.background,
    video: null,
    palette: main.sc.palette,
    textZone: main.sc.textZone,
    photoZone: null,
    lettering: main.sc.lettering,
    emphasis: main.sc.emphasis,
    align: main.sc.align,
    backdrop: main.sc.backdrop,
  };
  const scenes = cards.filter((c) => c !== main).map(({ sc }) => sc);
  const seen = new Set();
  for (const f of [...main.sc.functions, ...scenes.flatMap((sc) => sc.functions)]) {
    if (seen.has(f)) throw new Error(`${meta.slug}: ${f} is given two scenes (the website allows one scene per function)`);
    seen.add(f);
  }
  if (main.fn !== 'wedding') scenes.unshift({ ...main.sc });   // keep the main card's own function explicit
  if (scenes.length) entry.scenes = scenes;
  manifest.push(entry);
}
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify({ pack: OUT, designs: manifest.length, scenes: manifest.reduce((n, e) => n + 1 + (e.scenes || []).length, 0), notes: report }, null, 1));

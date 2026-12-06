// One command from a finished suite to its e-invitation film:
//   node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/<NN-slug> [--contact-only] [--no-render]
//
// 1. reads <design>/design.json ("film" block, below) and writes films/<NN-slug>/film.json + index.html
// 2. splits each card into art layers and text images (tools/export-layers.cjs) -> films/<NN-slug>/cards/<fn>/
// 3. composes and synthesises the score (_music/score.py, run with uv) -> audio/music.wav + beats.json
// 4. renders a contact sheet, then the film (render.cjs) -> films/<NN-slug>/out/
//
// design.json "film" block (all optional):
//   { "preset": "yaman-sitar", "tonic": "D", "seed": 1, "bpm": 84,
//     "order": ["haldi", "mehendi", "sangeet", "wedding", "reception"],  functions in the film, in order
//     "open_card": "wedding", "close_card": "wedding",
//     "bars": { "open": 2, "card": 2, "close": 2 },
//     "transition": "arch" | "doors" | "fade" | "mandala",  "arch": "pointed" | "ogee" | "cusped" | "round",
//     "particles": { "haldi": "marigold", "open": "none" },  marigold | rose | leaf | jasmine | flakes | dust | none
//         (defaults: haldi marigold, mehendi leaf, wedding rose, sangeet/reception/engagement flakes, open/close none)
//     "paper": "#f4ecdc", "gold": "#c9a45c", "vignette": 0.1, "grain": 0.035,
//     "parallax": 0.25,      0 keeps every layer locked together; 1 is the old, loose depth
//     "shimmer": 0,          a pass of light over the names after they ink in (0.3 suits foil names; off by default)
//     "text_blur": 0, "particle_size": 1, "particle_alpha": 0.9, "transition_beats": 1.25 }
// The film is written to films/<NN-slug>/ (the render server is rooted at design/invitations-2026, and
// films/*/cards, out, audio are gitignored), not inside the design folder.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const HERE = __dirname;
const ROOT = path.resolve(HERE, '..');
const args = process.argv.slice(2);
const DESIGN = path.resolve(args[0] || '');
if (!args[0] || !fs.existsSync(path.join(DESIGN, 'design.json'))) { console.error('usage: make-film.cjs <design-dir> [--contact-only] [--no-render]'); process.exit(1); }
const meta = JSON.parse(fs.readFileSync(path.join(DESIGN, 'design.json'), 'utf8'));
const F = meta.film || {};
const slug = path.basename(DESIGN);
const FILM = path.join(HERE, slug);
fs.mkdirSync(FILM, { recursive: true });

const fileOf = (fn) => {
  const c = (meta.cards || []).find((x) => (x.function || '').toLowerCase() === fn || path.basename(x.file || '', '.html') === fn);
  return path.join(DESIGN, c ? c.file : `${fn}.html`);
};
const CHRONO = ['save-the-date', 'roka', 'engagement', 'haldi', 'mehendi', 'sangeet', 'cocktail', 'wedding', 'reception'];
const have = CHRONO.filter((fn) => fs.existsSync(fileOf(fn)));
const order = F.order || have.filter((fn) => ['haldi', 'mehendi', 'sangeet', 'wedding', 'reception'].includes(fn));
const openCard = F.open_card || (have.includes('wedding') ? 'wedding' : order[0]);
const closeCard = F.close_card || openCard;
const bars = { open: 2, card: 2, close: 2, ...(F.bars || {}) };
const timeline = [
  { scene: 'open', bars: bars.open },
  ...order.map((fn) => ({ scene: 'card', card: fn, bars: bars[fn] || bars.card })),
  { scene: 'close', bars: bars.close },
];
const film = {
  title: `${meta.title || slug}: e-invitation`,
  slug,
  formats: ['9x16'],
  open_card: openCard,
  close_card: closeCard,
  music: { preset: F.preset || 'yaman-sitar', tonic: F.tonic || 'D', seed: F.seed ?? 1, ...(F.bpm ? { bpm: F.bpm } : {}) },
  style: {
    transition: F.transition || 'arch', arch: F.arch || 'pointed', particles: F.particles || {},
    paper: F.paper || meta.palette?.paper || '#f4ecdc', gold: F.gold || meta.palette?.accent || '#c9a45c',
    ...(F.vignette != null ? { vignette: F.vignette } : {}), ...(F.grain != null ? { grain: F.grain } : {}),
    ...Object.fromEntries(['particle_size', 'particle_alpha', 'parallax', 'shimmer', 'text_blur', 'transition_beats']
      .filter((k) => F[k] != null).map((k) => [k, F[k]])),
  },
  timeline,
};
fs.writeFileSync(path.join(FILM, 'film.json'), JSON.stringify(film, null, 1));
fs.copyFileSync(path.join(HERE, '_engine', 'index.html'), path.join(FILM, 'index.html'));

const run = (cmd, argv, opts = {}) => {
  const r = spawnSync(cmd, argv, { stdio: 'inherit', ...opts });
  if (r.status !== 0) { console.error(`failed: ${cmd} ${argv.join(' ')}`); process.exit(1); }
};
// 2. layers
for (const fn of new Set([openCard, closeCard, ...order])) {
  const out = path.join(FILM, 'cards', fn);
  fs.rmSync(out, { recursive: true, force: true });
  run('node', [path.join(ROOT, 'tools', 'export-layers.cjs'), fileOf(fn), out]);
}
// 3. score
run('uv', ['run', '--quiet', path.join(HERE, '_music', 'score.py'), FILM]);
// 4. render
run('node', [path.join(HERE, 'render.cjs'), FILM, '--contact', '--every', '1']);
if (!args.includes('--contact-only') && !args.includes('--no-render')) run('node', [path.join(HERE, 'render.cjs'), FILM]);
console.log(JSON.stringify({ film: FILM, timeline: timeline.map((s) => s.card || s.scene) }));

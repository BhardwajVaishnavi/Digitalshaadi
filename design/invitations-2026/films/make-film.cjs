// One command from a finished suite to its e-invitation film:
//   node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/<NN-slug> [--contact-only] [--no-render]
//   node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/<NN-slug> --cut save-the-date [--contact-only]
//       a one-card film of that card alone (written to films/<NN-slug>-<card>/): the poster, every line arriving, a
//       held close while the music cadences. A save-the-date goes out months before the invitation, so it is never a
//       scene of the main film; it has this cut instead (research brief 6.3).
//
// 1. splits each card into art layers and text images (tools/export-layers.cjs) -> films/<NN-slug>/cards/<fn>/
// 2. times every scene from its text and the score's tempo, and writes films/<NN-slug>/film.json + index.html
// 3. composes and synthesises the score (_music/score.py, run with uv) -> audio/music.wav + beats.json
// 4. renders a contact sheet, then the film (render.cjs) -> films/<NN-slug>/out/
//
// design.json "film" block (all optional):
//   { "preset": "yaman-sitar", "tonic": "D", "seed": 1, "bpm": 84,
//     "order": ["haldi", "mehendi", "sangeet", "wedding", "reception"],  functions in the film, in order (default: the
//         cards in the order of the ceremonies, without the save-the-date)
//     "open_card": "wedding", "close_card": "wedding",
//     "bars": { "open": 3, "card": 3, "close": 2, "wedding": 4 },   optional overrides; by default each scene is
//         timed from its text (below), so leave this out unless a scene needs a different length
//     "transition": "arch" | "doors" | "fade" | "mandala",  "arch": "pointed" | "ogee" | "cusped" | "round",
//     "particles": { "haldi": "marigold", "open": "none" },  marigold | rose | leaf | jasmine | flakes | dust | none
//         (default: none everywhere. The research brief, 6.5: on at most two scenes, each with a cause drawn on the card,
//         such as petals from a drawn toran or plant; never floating gold (flakes, dust); a Muslim design leaves only)
//     "paper": "#f4ecdc", "gold": "#c9a45c", "vignette": 0, "grain": 0.035,   (vignette: keep 0, paper has no lens)
//     "parallax": 0.25,      0 keeps every layer locked together (use 0 for architecture, geometry and textiles); 0.25 at most
//     "shimmer": 0,          a pass of light over the names after they ink in (0.3 suits foil names; off by default)
//     "text_blur": 0, "particle_size": 1, "particle_alpha": 0.9,
//     "beds": ["daf", "ambient"] }   music-free versions of the film (render.cjs): a Muslim design gets both by default
//         (research brief 6.7: offer the family a film without melody); [] turns them off
//
// Timing follows the reading research (research/notes/video.md, section 3.3): the opening is a composed
// poster (the couple's names and the date are there from frame 0) while the blessing and the hosts' lines
// arrive, about 8.5 s; each function card has its text in by about 1.6 s, then holds still for
// max(4 s, detail characters / 17 + 0.5 s), at most 6 s (8 s for the main card), then a transition of
// 0.5–0.9 s; the close is
// about 5 s and ends on a held frame. Scenes are whole bars of the preset's tempo, so the music lands on them.
//
// The film is written to films/<NN-slug>/ (the render server is rooted at design/invitations-2026, and
// films/*/cards, out, audio are gitignored), not inside the design folder.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const HERE = __dirname;
const ROOT = path.resolve(HERE, '..');
const args = process.argv.slice(2);
const DESIGN = path.resolve(args[0] || '');
if (!args[0] || !fs.existsSync(path.join(DESIGN, 'design.json'))) { console.error('usage: make-film.cjs <design-dir> [--cut <card>] [--contact-only] [--no-render]'); process.exit(1); }
const meta = JSON.parse(fs.readFileSync(path.join(DESIGN, 'design.json'), 'utf8'));
const F = meta.film || {};
const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : null; };
const CUT = opt('cut');
const slug = path.basename(DESIGN) + (CUT ? `-${CUT}` : '');
const FILM = path.join(HERE, slug);
fs.mkdirSync(FILM, { recursive: true });

const fileOf = (fn) => {
  const c = (meta.cards || []).find((x) => (x.function || '').toLowerCase() === fn || path.basename(x.file || '', '.html') === fn);
  return path.join(DESIGN, c ? c.file : `${fn}.html`);
};
const CHRONO = ['save-the-date', 'roka', 'engagement', 'haldi', 'mehendi', 'sangeet', 'cocktail', 'wedding', 'reception'];
const have = CHRONO.filter((fn) => fs.existsSync(fileOf(fn)));
if (CUT && !have.includes(CUT)) { console.error(`this design has no ${CUT} card`); process.exit(1); }
const order = CUT ? [] : F.order || have.filter((fn) => fn !== 'save-the-date' || have.length === 1);
const openCard = CUT || F.open_card || (have.includes('wedding') ? 'wedding' : order[0]);
const closeCard = CUT || F.close_card || openCard;

const run = (cmd, argv, opts = {}) => {
  const r = spawnSync(cmd, argv, { stdio: 'inherit', ...opts });
  if (r.status !== 0) { console.error(`failed: ${cmd} ${argv.join(' ')}`); process.exit(1); }
};

// 1. layers
for (const fn of new Set([openCard, closeCard, ...order])) {
  const out = path.join(FILM, 'cards', fn);
  fs.rmSync(out, { recursive: true, force: true });
  run('node', [path.join(ROOT, 'tools', 'export-layers.cjs'), fileOf(fn), out]);
}

// 2. timing and film.json
const PRESET_BPM = { 'yaman-sitar': 84, 'bhupali-santoor': 80, 'khamaj-bansuri': 72, 'kafi-dholak': 104, 'hijaz-qanun': 84,
  'mohanam-veena': 88, 'hamsadhwani-veena': 92, 'pahadi-bansuri': 76, 'charukeshi-santoor': 78, 'bilawal-chimes': 72 };   // as in _music/score.py
const preset = F.preset || 'yaman-sitar';
const BPM = F.bpm || PRESET_BPM[preset] || 84;
const BAR = (4 * 60) / BPM;
const TRANS = Math.min(0.9, Math.max(0.5, 1.25 * (60 / BPM)));
const barsFor = (seconds, min) => Math.max(min, Math.ceil(seconds / BAR - 0.08));
const DETAIL_SKIP = new Set(['names', 'bride', 'groom', 'connector', 'title', 'divider', 'invocation', 'blessing']);
const timing = {};
function cardBars(fn) {
  const L = JSON.parse(fs.readFileSync(path.join(FILM, 'cards', fn, 'layers.json'), 'utf8'));
  const chars = L.text.filter((t) => !DETAIL_SKIP.has(t.role)).reduce((n, t) => n + (t.text || '').replace(/\s+/g, ' ').length, 0);
  // the main card (the wedding) may hold up to 8 s; function cards up to 6 s, which keeps a five-function
  // film near one minute (the length families expect on WhatsApp)
  const hold = Math.min(fn === openCard ? 8 : 6, Math.max(4, chars / 17 + 0.5));
  timing[fn] = { chars, hold: +hold.toFixed(1) };
  return barsFor(1.6 + hold + TRANS, 2);
}
// a one-card cut: the poster, then every other line arriving group by group (as the engine's open scene paces them,
// in beats); then the close holds the whole card, still, long enough to read the details, while the music cadences
function cutBars(fn) {
  const L = JSON.parse(fs.readFileSync(path.join(FILM, 'cards', fn, 'layers.json'), 'utf8'));
  const chars = L.text.filter((t) => !DETAIL_SKIP.has(t.role)).reduce((n, t) => n + (t.text || '').replace(/\s+/g, ' ').length, 0);
  const groups = [...new Set(L.text.map((t) => t.group))].sort((a, b) => a - b);
  const last = L.text.filter((t) => t.group === groups[groups.length - 1]).length;
  const beatsIn = 0.7 + Math.max(0, groups.length - 1) * 1.35 + last * 0.35 + 1.25;
  const hold = Math.min(6, Math.max(3, chars / 17 + 0.5));
  timing[fn] = { chars, hold: +hold.toFixed(1), text_in_s: +(beatsIn * 60 / BPM).toFixed(1) };
  return { open: barsFor(beatsIn * 60 / BPM + 1, 2), close: barsFor(hold, 2) };
}
const B = F.bars || {};
const cut = CUT ? cutBars(CUT) : null;
const timeline = CUT ? [
  { scene: 'open', bars: cut.open },
  { scene: 'close', bars: cut.close },
] : [
  { scene: 'open', bars: B.open || barsFor(8.5, 3) },
  ...order.map((fn) => ({ scene: 'card', card: fn, bars: B[fn] || B.card || cardBars(fn) })),
  { scene: 'close', bars: B.close || barsFor(5, 2) },
];
const muslim = (Array.isArray(meta.traditions) ? meta.traditions : []).includes('MUSLIM');
const beds = F.beds ?? (muslim ? ['daf', 'ambient'] : []);
const film = {
  title: `${meta.title || slug}: ${CUT ? CUT.replace(/-/g, ' ') : 'e-invitation'}`,
  slug,
  formats: ['9x16'],
  open_card: openCard,
  close_card: closeCard,
  ...(CUT ? { open_full: true, close_full: true } : {}),
  music: { preset, tonic: F.tonic || 'D', seed: F.seed ?? 1, ...(F.bpm ? { bpm: F.bpm } : {}) },
  style: {
    transition: F.transition || 'arch', arch: F.arch || 'pointed', particles: F.particles || {},
    paper: F.paper || meta.palette?.paper || '#f4ecdc', gold: F.gold || meta.palette?.accent || '#c9a45c',
    transition_s: +TRANS.toFixed(3),
    ...(F.vignette != null ? { vignette: F.vignette } : {}), ...(F.grain != null ? { grain: F.grain } : {}),
    ...Object.fromEntries(['particle_size', 'particle_alpha', 'parallax', 'shimmer', 'text_blur']
      .filter((k) => F[k] != null).map((k) => [k, F[k]])),
  },
  ...(beds.length ? { beds } : {}),
  timeline,
};
fs.writeFileSync(path.join(FILM, 'film.json'), JSON.stringify(film, null, 1));

// the research brief's motion rules (6.5), as warnings: the engine follows the design, so the design must ask rightly
const warnings = [];
const sceneKey = (s) => (s.scene === 'card' ? s.card : s.scene);
const P = F.particles || {};
const moving = timeline.map(sceneKey).filter((k, i, a) => a.indexOf(k) === i && P[k] && P[k] !== 'none');
if (moving.length > 2) warnings.push(`particles on ${moving.length} scenes (${moving.join(', ')}): the brief allows two at most`);
for (const k of moving) if (['flakes', 'dust', 'sparkle'].includes(P[k])) warnings.push(`${k}: "${P[k]}" reads as floating gold or dust (brief 6.8): use none, or petals and leaves with a drawn cause`);
if (muslim) for (const k of moving) if (P[k] !== 'leaf') warnings.push(`${k}: "${P[k]}" on a Muslim design (brief 6.5: leaves only, or none)`);
if (F.transition === 'doors') warnings.push('transition "doors" is a banned opener (brief 6.8)');
if ((F.vignette || 0) > 0) warnings.push(`vignette ${F.vignette}: paper has no lens; use 0 (brief A2)`);
if ((F.parallax ?? 0.25) > 0.25) warnings.push(`parallax ${F.parallax}: 0.25 at most, 0 for architecture, geometry and textiles`);
if ((F.shimmer || 0) > 0.3) warnings.push(`shimmer ${F.shimmer}: 0.3 at most, and only on foil names`);
for (const w of warnings) console.error(`warning: ${w}`);
fs.copyFileSync(path.join(HERE, '_engine', 'index.html'), path.join(FILM, 'index.html'));
console.log(JSON.stringify({ bpm: BPM, bar_s: +BAR.toFixed(2), transition_s: +TRANS.toFixed(2),
  timeline: timeline.map((t) => `${t.card || t.scene}:${t.bars}`), timing }));

// 3. score
run('uv', ['run', '--quiet', path.join(HERE, '_music', 'score.py'), FILM]);
// 4. render
run('node', [path.join(HERE, 'render.cjs'), FILM, '--contact', '--every', '1']);
if (!args.includes('--contact-only') && !args.includes('--no-render')) run('node', [path.join(HERE, 'render.cjs'), FILM]);
console.log(JSON.stringify({ film: FILM, timeline: timeline.map((s) => s.card || s.scene), warnings }));

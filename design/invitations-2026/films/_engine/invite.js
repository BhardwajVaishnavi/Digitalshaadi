// Invitation film engine. A film is a pure function of time: window.seek(t) paints frame t, so render.cjs can
// screenshot frames in any order and get the same pixels every time.
//
// A film folder holds:
//   film.json   title, duration, timeline (scenes in bars), style (transition, arch, particles, colours, pace,
//               name_reveal), and open_full / close_full when the open or the close shows the whole card. A film.json
//               from an older make-film, without these keys or style.pace, still plays (the defaults are below).
//   beats.json  the music's grid from _music/score.py (bar times, one section per scene)
//   cards/<name>/layers.json + PNGs   each card split into art layers and text images (export-layers.cjs). A text
//               entry with "poster": true is a line the card marks `data-poster` (make-film.cjs sets it).
//
// Scenes:
//   "open"   the main card (film.open_card) as the poster, complete at frame 0 and held still: its art, the
//            invocation and blessing, the couple (names, bride, groom and connector; a card with no names shows its
//            title), the date (date, day), the venue line, any line the card marks `data-poster` whatever its role,
//            and a "Save the date" line. Nothing arrives in it: the hosts, the invitation lines, the parents, the
//            time and the rest arrive in the main card's own scene. When the open is the whole card (film.open_full:
//            a cut, a single, or by default a film whose timeline has no "card" scene for the main card), the same
//            poster is there at frame 0, and every other line then arrives in reading order, from 0.6 s.
//   "card"   one card: every line arrives in reading order, group by group, then the card holds still to be read.
//   "close"  the close card: the couple (or the title), the date and a hashtag arrive, then hold to the end. With
//            film.close_full (a cut, a single, or a design's film block) the close shows the whole card.
//   Two scenes in a row on the same card are that card staying on screen (continues(), E12): there is no transition,
//   every line both scenes show stays still, the lines only the later scene shows arrive in its plan, and the lines
//   only the earlier scene shows fade out in the slot a transition would have taken, so the later scene starts on the
//   bar line without them. A single (open_full and close_full) therefore shows its card once: the poster, the rest
//   arriving, then the whole card held through the close. A suite whose order ends on the main card keeps it on screen
//   into the close: the lines the close does not show fade out around the couple and the date.
//
// Motion follows research brief 6.5:
//   - The camera never moves: every layer is drawn at zoom 1.0 with no drift, in every scene and through a fade (a
//     plain cross-fade, no push). style.parallax and a layer's depth may still be in film.json, so older files load;
//     they are ignored. Particles, where a design asks for them, are there from frame 0 of their scene.
//   - A hold is bit-still: the paper grain is one tile per scene, not per frame (a scene that continues another keeps
//     its tile), and a line is drawn as its final image once what is left of its arrival is under 1/256 px and a
//     quarter of a grey level (a fade-up's last 13%). So each hold starts on a known frame; window.keyframes(fps)
//     lists them (with frame 0), and render.cjs starts a fresh picture in the encode there, so the encode holds the
//     still picture as the source does.
//   - Text arrives line by line, timed in seconds (PACE, below), so no tempo can rush it: a line or a title 0.7 s, a
//     names line 0.9 s, a divider's draw 0.7 s; 0.12 s between the starts of lines in a group (after a names line,
//     0.55 of its duration); 0.35 s from the last start of a group to the next group (after an ink reveal, 0.55 of
//     the reveal). Each line rises 16 px as it fades in, both on the brief's ease, cubic-bezier(0.16, 1, 0.3, 1);
//     once less than 0.5 px of the rise is left, the line is drawn at its own place in whole pixels and only its
//     opacity finishes. Groups go in numeric order (data-group 10 after 2); inside a group, lines go top to bottom by
//     the top of their ink, and left to right along a row. make-film.cjs times every scene with this same plan
//     (planScenes) and writes the constants into film.json (style.pace), so the bars and the arrivals cannot drift
//     apart.
//   - One special name treatment per film: the ink reveal (1.2 s, written left to right), on the couple's names
//     (names, bride, groom) in one scene: the main card's own scene by default, the close with style.name_reveal
//     "close", none with "none". It runs only on a line in Latin script; a names line in any other script, or in two,
//     fades in like every other line (brief A25). style.shimmer, when set, follows that reveal only. (inkReveal keeps
//     its right-to-left path for Arabic script, but no line reaches it while the reveal is Latin only.)
//   - Scene changes land on the bar line. An arch window opens from a sliver 8 px wide, a mandala from a ring of
//     120 px radius, so no small ring sits over the outgoing names; the next card inside the window and its gold edge
//     fade in together over the first 0.1 s. An outgoing invocation or blessing fades out before the window's edge
//     reaches its ink, so a window never slices it.

const W = 1080, H = 1920;
// A mandala window's first ring, in px of radius (E34): at least 120, so no small zari ring sits over the outgoing names.
const MANDALA_R0 = 120;

// ------------------------------------------------------------------ the text plan (make-film.cjs imports this part)
// Arrival timing in seconds. make-film.cjs writes this object into film.json as style.pace; a film.json without it
// (written by an older make-film) gets these values.
export const PACE = {
  line: 0.7,          // s for a line or a title to arrive (brief 6.5.3: 600-900 ms)
  names: 0.9,         // s for a names line (names, bride, groom) that fades up
  reveal: 1.2,        // s for the ink reveal on the couple's names (once a film)
  divider: 0.7,       // s for a divider to draw outwards from its centre
  stagger: 0.12,      // s between the starts of lines in a group (brief 6.5.4: 100-150 ms)
  after_names: 0.55,  // after a names line the next line waits this share of the name's duration
  group_gap: 0.35,    // s from the last start in a group to the first start of the next group (300-400 ms)
  card_start: 0.2,    // s into a card scene before its first line (the wipe has landed)
  close_start: 0.3,   // s into the close before its first line
  cut_start: 0.6,     // s into a one-card cut's open before its first arriving line
  rise: 16,           // px a line rises as it fades in (brief 6.5.3: 12-24 px)
  shimmer: 1.4,       // s for style.shimmer's one band of light, after the ink reveal
  ease: [0.16, 1, 0.3, 1],   // cubic-bezier for a line's rise and its opacity (brief 6.5.3)
};
export const ROLE_GROUP = {
  invocation: 1, blessing: 1,
  hosts: 2, invite: 2, compliments: 2,
  names: 3, bride: 3, groom: 3, connector: 3, title: 3, subtitle: 3, parents: 3,
  divider: 4, date: 4, day: 4, time: 4, venue: 4, address: 4, dress: 4, rsvp: 4, kids: 4, hashtag: 4, note: 4,
};
export const groupOf = (t) => t.group || ROLE_GROUP[t.role] || 4;
export const NAME_ROLES = new Set(['names', 'bride', 'groom']);
// the poster (frame 0): the invocation and blessing, the couple, the date and the venue line (research/notes/video.md 3.3)
const POSTER_ROLES = new Set(['invocation', 'blessing', 'names', 'bride', 'groom', 'connector', 'date', 'day', 'venue']);
const SAVE_THE_DATE = /^[\W_]*save\s+the\s+date[\W_]*$/i;
const named = (text) => text.some((x) => NAME_ROLES.has(x.role));
// A line on the poster: a poster role; a line the card marks `data-poster` (layers.json "poster", E2), whatever its
// role; a "Save the date" line, whatever its role (a title or a subtitle); and a card's title when it has no names.
export const isPosterLine = (x, hasNames) => !!x.poster || POSTER_ROLES.has(x.role) || SAVE_THE_DATE.test((x.text || '').trim())
  || (x.role === 'title' && !hasNames);
// The close's quiet sign-off: the couple (or the title), the date and the hashtag; parentage and subtitles stay with
// the card.
const isCloseLine = (x) => (x.group === 3 && x.role !== 'parents' && x.role !== 'subtitle') || x.role === 'date' || x.role === 'hashtag';
// Arabic script (Urdu, Arabic, Persian) and Hebrew are written right to left, so an ink reveal on them would run that way
export const RTL = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
// A line in Latin script: it has letters, and every one is Latin (E27: the only lines the ink reveal runs on).
export const latinOnly = (s) => { const l = String(s || '').match(/\p{L}/gu); return !!l && l.every((c) => /\p{Script=Latin}/u.test(c)); };

// The lines a scene shows, in reading order: the open the poster (the whole card with openFull), a card scene every
// line, the close the couple (or the title), the date and the hashtag (the whole card with closeFull).
export function sceneLines(text, { scene, openFull = false, closeFull = false } = {}) {
  if (scene === 'open' && !openFull) { const n = named(text); return text.filter((x) => isPosterLine(x, n)); }
  if (scene === 'close' && !closeFull) return text.filter(isCloseLine);
  return text;
}
// Does `next` continue `prev` (E12)? Two scenes in a row on the same card are one card on screen: no transition, no
// second arrival. A committed film move that needs its card rebuilt would be an exception decided here.
export const continues = (prev, next) => !!prev && !!next && prev.card === next.card;

// A row of a text image has ink where its alpha passes about 10%.
export const INK_ALPHA = 26;
// The ink's box in card px, from a text image's alpha (alphaAt(k) for pixel k of a w x h image) and its box t.
export function inkBox(alphaAt, w, h, t) {
  let top = -1, bottom = -1, left = w, right = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (alphaAt(y * w + x) < INK_ALPHA) continue;
      if (top < 0) top = y;
      bottom = y;
      if (x < left) left = x;
      if (x > right) right = x;
    }
  }
  if (top < 0) return { top: t.y, bottom: t.y + t.h, left: t.x, right: t.x + t.w };
  const sy = t.h / h, sx = t.w / w;
  return { top: t.y + top * sy, bottom: t.y + (bottom + 1) * sy, left: t.x + left * sx, right: t.x + (right + 1) * sx };
}

// Reading order: group by group; inside a group top to bottom by the top of the ink (an image box includes a script
// face's padding, so a tall name's box can start above the small line over it), and left to right along a row (a line
// whose ink starts above the middle of the row's first line shares its row, as two columns of hosts do).
export function readingOrder(text) {
  const out = [];
  for (const g of [...new Set(text.map((t) => t.group))].sort((a, b) => a - b)) {
    const lines = text.filter((t) => t.group === g).sort((a, b) => a.ink.top - b.ink.top || a.ink.left - b.ink.left || a.i - b.i);
    let row = [];
    const flush = () => { out.push(...row.sort((a, b) => a.ink.left - b.ink.left || a.i - b.i)); row = []; };
    for (const t of lines) {
      if (row.length && t.ink.top >= (row[0].ink.top + row[0].ink.bottom) / 2) flush();
      row.push(t);
    }
    flush();
  }
  return out;
}

// The ink reveal's soft edge, as a share of the ink's width (inkReveal draws it; stillAt needs it).
const INK_SOFT = 0.22;
// A quarter of a grey level: what is left of an arrival below this (and under 1/256 px of rise) cannot change a pixel.
const LEVEL = 0.25 / 255;
// The share of a line's arrival after which it is drawn exactly as its final image. What is left to move by then is
// under 1/256 px and a quarter of a level (a fade-up's last 13%, a divider's last 3%, an ink reveal's last 1%), so the
// line lands without a visible step, and the scene's hold starts on a known frame: render.cjs puts a keyframe there,
// so the encode codes the still picture once and holds it.
function stillAt(how, x, P, ease) {
  const first = (ok) => { let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (ok(m)) hi = m; else lo = m; } return hi; };
  const sine = (p) => -(Math.cos(Math.PI * p) - 1) / 2;
  if (how === 'fade') return first((p) => 1 - ease(p) < Math.min(LEVEL, 1 / (256 * Math.max(1, P.rise))));
  if (how === 'rule') return first((p) => 1 - ease(p) < LEVEL && 1 - sine(p) < 1 / Math.max(1, x.w));
  if (how === 'ink') return first((p) => (1 - sine(p)) * (1 + 1.2 * INK_SOFT) / (1.2 * INK_SOFT) < LEVEL);
  return 1;
}

// When each line of a scene arrives, in seconds from the scene's start. text is a card's lines in reading order.
// Returns { lines: [{ x, at, dur, how, still }], settled, still }, lines in reading order: how is 'still' (on screen from
// the scene's first frame), 'fade' (rises as it fades in), 'rule' (a divider drawing outwards) or 'ink' (the name
// reveal); a line's still is the moment from which it is drawn as its final image (stillAt). settled is the moment the
// last line has fully arrived (with the shimmer after a reveal, when there is one): a card's hold starts there, and
// make-film.cjs times the bars from it. The scene's still (at most settled, and 0 when nothing arrives) is the first
// moment its picture stops changing.
//   scene: 'open' | 'card' | 'close';  openFull: the open is the whole card (a cut, a single, or a main card with no
//   scene of its own);  closeFull: the close is the whole card, held;  reveal: this scene carries the ink reveal;
//   shimmer: style.shimmer;  pace: style.pace (over PACE);  kept: the lines this scene continues from the scene
//   before (planScenes), still from its first frame
export function planScene(text, { scene, openFull = false, closeFull = false, reveal = false, shimmer = 0, pace = {}, kept = null } = {}) {
  const P = { ...PACE, ...pace };
  const ease = cubicBezier(...P.ease);
  const hasNames = named(text);
  const shows = sceneLines(text, { scene, openFull, closeFull });
  // still from the scene's first frame: the lines it continues, the poster in the open, the whole card in a full close
  const held = (x) => (kept ? kept.has(x) : false) || (scene === 'open' && isPosterLine(x, hasNames)) || (scene === 'close' && closeFull);
  const lines = shows.filter(held).map((x) => ({ x, at: -Infinity, dur: 0, how: 'still', still: -Infinity }));
  const items = shows.filter((x) => !held(x));
  const start = scene === 'open' ? P.cut_start : scene === 'close' ? P.close_start : P.card_start;
  let at = start, settled = 0, still = 0;
  for (const g of [...new Set(items.map((x) => x.group))].sort((a, b) => a - b)) {
    let t = at;
    for (const x of items.filter((y) => y.group === g)) {
      const name = NAME_ROLES.has(x.role);
      // the ink reveal runs on a names line in Latin script only (E27); any other script fades in (brief A25)
      const how = x.role === 'divider' ? 'rule' : name && reveal && latinOnly(x.text) ? 'ink' : 'fade';
      const dur = how === 'rule' ? P.divider : how === 'ink' ? P.reveal : name ? P.names : P.line;
      const done = t + dur + (how === 'ink' && shimmer > 0 ? P.shimmer : 0);
      const line = { x, at: t, dur, how, still: how === 'ink' && shimmer > 0 ? done : t + dur * stillAt(how, x, P, ease) };
      lines.push(line);
      settled = Math.max(settled, done);
      still = Math.max(still, line.still);
      // Inside a group the next line starts 0.12 s later; after a names line it waits 0.55 of the name's duration, so
      // "son of..." never starts before the groom's name is mostly in. The next group starts 0.35 s after this group's
      // last start; a name that fades up is 93% in by then, but an ink reveal is a fifth written, so after an ink
      // reveal the next group waits for the same 0.55.
      const step = name ? P.after_names * dur : P.stagger;
      at = t + (how === 'ink' ? Math.max(step, P.group_gap) : P.group_gap);   // the next group's first start
      t += step;
    }
  }
  // drawn in reading order, so a line kept from one scene into the next is painted in the same order in both
  lines.sort((a, b) => text.indexOf(a.x) - text.indexOf(b.x));
  return { lines, settled, still };
}

// The plans of a film's scenes, in order: the engine draws them and make-film.cjs times its bars from them.
//   seq: [{ scene, card }];  texts: card -> its lines in reading order (the same objects in every scene on that card);
//   openFull, closeFull: as planScene (closeFull applies to the close);  revealAt: the index of the scene that carries
//   the ink reveal (-1: none);  shimmer, pace: as planScene.
// A scene that continues the scene before it (continues()) keeps still every line both show, and plans only the lines
// it alone shows; the lines only the scene before shows are that scene's `leaving`, which fade out in the slot its
// transition would have taken. Returns [{ from, shows, leaving, plan }], from being the index of the scene continued
// (-1 for none).
export function planScenes(seq, texts, { openFull = false, closeFull = false, revealAt = -1, shimmer = 0, pace = {} } = {}) {
  const out = [];
  seq.forEach((s, i) => {
    const text = texts[s.card];
    const o = { scene: s.scene, openFull, closeFull: closeFull && s.scene === 'close', reveal: i === revealAt, shimmer, pace };
    const shows = sceneLines(text, o);
    const from = i > 0 && continues(seq[i - 1], s) ? i - 1 : -1;
    let kept = null;
    if (from >= 0) {
      const before = new Set(out[from].shows), now = new Set(shows);
      kept = new Set(shows.filter((x) => before.has(x)));
      out[from].leaving = out[from].shows.filter((x) => !now.has(x));
    }
    out.push({ from, shows, leaving: [], plan: planScene(text, { ...o, kept }) });
  });
  return out;
}

// A CSS cubic-bezier(x1, y1, x2, y2) timing function: solve x(s) = p for the curve parameter s, then return y(s).
export function cubicBezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (s) => ((ax * s + bx) * s + cx) * s;
  const Y = (s) => ((ay * s + by) * s + cy) * s;
  const dX = (s) => (3 * ax * s + 2 * bx) * s + cx;
  return (p) => {
    if (p <= 0) return 0;
    if (p >= 1) return 1;
    let s = p;
    for (let i = 0; i < 8; i++) {                 // Newton's method, then bisection if it stalls
      const e = X(s) - p;
      if (Math.abs(e) < 1e-7) return Y(s);
      const d = dX(s);
      if (Math.abs(d) < 1e-6) break;
      s -= e / d;
      if (s < 0 || s > 1) break;
    }
    let lo = 0, hi = 1;
    s = p;
    for (let i = 0; i < 40; i++) {
      const v = X(s);
      if (Math.abs(v - p) < 1e-7) break;
      if (v < p) lo = s; else hi = s;
      s = (lo + hi) / 2;
    }
    return Y(s);
  };
}

// ------------------------------------------------------------------ math
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  outCubic: (x) => 1 - (1 - x) ** 3,
  inOutCubic: (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2),
  inOutSine: (x) => -(Math.cos(Math.PI * x) - 1) / 2,
  inCubic: (x) => x * x * x,
};
function mulberry32(a) {
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------------ loading
const getJSON = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error(`${u}: ${r.status}`); return r.json(); });
async function img(src) {
  const im = new Image();
  im.src = src;
  try { await im.decode(); } catch (e) { console.error(`image failed: ${src}`); return null; }
  return im;
}
// the ink's box of a loaded text image (an offscreen scan of its alpha)
function inkOf(im, t) {
  const w = im.naturalWidth, h = im.naturalHeight;
  const g = canvas(w, h).getContext('2d', { willReadFrequently: true });
  g.drawImage(im, 0, 0);
  const a = g.getImageData(0, 0, w, h).data;
  return inkBox((k) => a[k * 4 + 3], w, h, t);
}
async function loadCard(dir) {
  const meta = await getJSON(`${dir}/layers.json`);
  const layers = await Promise.all(meta.layers.map(async (l) => ({ ...l, img: await img(`${dir}/${l.file}`) })));
  if (meta.rest) layers.push({ id: 'rest', depth: 1, img: await img(`${dir}/${meta.rest}`) });
  const text = (await Promise.all(meta.text.map(async (t, i) => {
    const im = await img(`${dir}/${t.file}`);
    return im && { ...t, i, group: groupOf(t), img: im, ink: inkOf(im, t), rtl: RTL.test(t.text || '') };
  }))).filter(Boolean);
  return { dir, layers: layers.filter((l) => l.img), text: readingOrder(text) };
}

// ------------------------------------------------------------------ canvases
function canvas(w = W, h = H) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
let scratch = null;
function scratchFor(w, h) {
  if (!scratch || scratch.width < w || scratch.height < h) scratch = canvas(Math.max(w, scratch ? scratch.width : 64), Math.max(h, scratch ? scratch.height : 64));
  const g = scratch.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = 'source-over';
  g.globalAlpha = 1;
  g.filter = 'none';
  g.clearRect(0, 0, w + 2, h + 2);
  return g;
}

// ------------------------------------------------------------------ particles
// Each kind is a list of seeded particles whose position is a closed-form function of time.
function makeParticles(kind, seed, n) {
  const r = mulberry32(seed);
  return Array.from({ length: n }, () => ({
    x: r() * W, y: r() * (H + 300) - 150, sp: 0.6 + r() * 0.8, ph: r() * Math.PI * 2, rot: r() * Math.PI * 2,
    spin: (r() - 0.5) * 2.2, size: 0.6 + r() * 0.8, hue: r(), tw: 0.5 + r() * 1.5, sway: 20 + r() * 60, edge: r(),
  }));
}
const PALETTES = {
  marigold: [['#f6a21a', '#e27a0c'], ['#ffc43a', '#f29a12'], ['#f9d65c', '#e8a51c']],
  rose: [['#c8384f', '#8f1d33'], ['#e0697a', '#b23a52'], ['#f2b8bd', '#d98390']],
  leaf: [['#6f8f3a', '#41602a'], ['#8aa84a', '#58752f'], ['#a7b86a', '#6f8640']],
  jasmine: [['#fffaf0', '#e9dfc8'], ['#fdf5e6', '#e3d6bc']],
};
function petal(ctx, p, x, y, s, a, colors, shape) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  ctx.scale(Math.max(0.38, Math.abs(Math.cos(a * 1.3 + p.ph))), 1);   // tumbling in 3-D
  const [c1, c2] = colors;
  const g = ctx.createLinearGradient(0, -s, 0, s);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.beginPath();
  if (shape === 'leaf') {
    ctx.moveTo(0, -s * 1.3);
    ctx.quadraticCurveTo(s * 0.75, 0, 0, s * 1.3);
    ctx.quadraticCurveTo(-s * 0.75, 0, 0, -s * 1.3);
  } else {
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.9, -s * 0.9, s * 0.8, s * 0.6, 0, s);
    ctx.bezierCurveTo(-s * 0.8, s * 0.6, -s * 0.9, -s * 0.9, 0, -s);
  }
  ctx.fill();
  if (shape === 'leaf') {
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, -s * 1.1); ctx.lineTo(0, s * 1.1); ctx.stroke();
  }
  ctx.restore();
}
function drawParticles(ctx, kind, t, list, alpha = 1, gold = '#d8b56a', style_scale = 1) {
  if (!kind || kind === 'none' || alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  if (kind === 'marigold' || kind === 'rose' || kind === 'leaf' || kind === 'jasmine') {
    const pal = PALETTES[kind];
    for (const p of list) {
      const fall = 70 * p.sp;                       // px per second
      const y = ((p.y + fall * t) % (H + 300) + H + 300) % (H + 300) - 150;
      // keep most of them near the edges, where the ornament is, not over the reading area
      const bias = p.edge < 0.5 ? p.x * 0.28 : W - (W - p.x) * 0.28;
      const x = (p.edge < 0.75 ? bias : p.x) + Math.sin(t * 0.7 * p.tw + p.ph) * p.sway;
      const a = p.rot + t * p.spin;
      const s = (kind === 'leaf' ? 17 : kind === 'jasmine' ? 12 : 16) * p.size * (style_scale || 1);
      petal(ctx, p, x, y, s, a, pal[Math.floor(p.hue * pal.length)], kind === 'leaf' ? 'leaf' : 'petal');
    }
  } else if (kind === 'flakes' || kind === 'sparkle') {
    // flat foil flakes, as thrown at a sangeet: small cut squares turning over; the face that catches
    // the light is a lighter flat tint (no glow, no gradient)
    const shades = [gold, mix(gold, '#ffffff', 0.35), mix(gold, '#000000', 0.25)];
    for (const p of list) {
      const fall = 48 * p.sp;
      const y = ((p.y + fall * t) % (H + 300) + H + 300) % (H + 300) - 150;
      const bias = p.edge < 0.5 ? p.x * 0.3 : W - (W - p.x) * 0.3;
      const x = (p.edge < 0.8 ? bias : p.x) + Math.sin(t * 0.6 * p.tw + p.ph) * p.sway * 0.6;
      const turn = Math.cos(t * 2.2 * p.tw + p.ph);
      const s = 7 * p.size * (style_scale || 1);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p.rot + t * p.spin * 0.6);
      ctx.scale(1, Math.max(0.12, Math.abs(turn)));
      ctx.fillStyle = shades[turn > 0.6 ? 1 : turn < -0.4 ? 2 : 0];
      ctx.fillRect(-s / 2, -s / 2, s, s);
      ctx.restore();
    }
  } else if (kind === 'dust') {
    // flat specks of pigment drifting up, never glowing
    ctx.fillStyle = gold;
    for (const p of list) {
      const y = ((p.y - 14 * p.sp * t) % (H + 300) + H + 300) % (H + 300) - 150;
      const x = p.x + Math.sin(t * 0.4 * p.tw + p.ph) * p.sway * 0.4;
      ctx.globalAlpha = alpha * (0.18 + 0.14 * Math.sin(t * p.tw + p.ph));
      ctx.beginPath();
      ctx.arc(x, y, 1.6 * p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
function mix(a, b, k) {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const c = (sh) => Math.round(((A >> sh) & 255) * (1 - k) + ((B >> sh) & 255) * k);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

// ------------------------------------------------------------------ the film
export async function run() {
  const params = new URLSearchParams(location.search);
  const RENDER = params.get('render') === '1';
  const film = await getJSON('film.json');
  const grid = await getJSON('beats.json');
  // no vignette by default: darkened corners are a lens effect that paper does not have (research brief A2)
  const style = { transition: 'arch', arch: 'pointed', particles: {}, gold: '#c9a45c', grain: 0.035, vignette: 0, ...(film.style || {}) };
  const pace = { ...PACE, ...(style.pace || {}) };
  const ease = cubicBezier(...pace.ease);
  const beat = grid.period;
  const DURATION = Number(film.duration || grid.duration);
  const openCard = film.open_card || 'wedding';

  // cards
  const names = new Set(film.timeline.map((s) => s.card || (s.scene === 'card' ? null : openCard)).filter(Boolean));
  names.add(openCard);
  if (film.close_card) names.add(film.close_card);
  const cards = {};
  await Promise.all([...names].map(async (n) => { cards[n] = await loadCard(`cards/${n}`); }));

  // scenes on the grid (beats.json sections are in timeline order)
  const scenes = film.timeline.map((s, i) => {
    const sec = grid.sections[i];
    const t0 = sec.t, t1 = i + 1 < grid.sections.length ? grid.sections[i + 1].t : DURATION;
    const card = s.card || (s.scene === 'open' ? openCard : s.scene === 'close' ? (film.close_card || openCard) : null);
    const fn = s.card || card;
    const parts = s.particles ?? style.particles[s.scene === 'card' ? fn : s.scene] ?? DEFAULT_PARTICLES[s.scene === 'card' ? fn : s.scene] ?? 'none';
    return { ...s, i, t0, t1, card, cardData: cards[card], particles: parts, list: makeParticles(parts, 1000 + i * 77, parts === 'dust' ? 40 : parts === 'flakes' || parts === 'sparkle' ? 22 : 13) };
  });
  // The one name reveal: the main card's own scene (default), the close ("close"), or none ("none"). A cut or a single
  // has no such scene (its names are on the poster from frame 0 and its close holds the whole card), so it has no
  // reveal; nor has a close that continues a scene showing the names (they stay still there).
  const mainScene = scenes.findIndex((s) => s.scene === 'card' && s.card === openCard);
  const closeScene = film.close_full ? -1 : scenes.findIndex((s) => s.scene === 'close');
  const revealAt = style.name_reveal === 'none' ? -1 : style.name_reveal === 'close' ? closeScene : mainScene;
  // A film whose main card has no scene of its own opens on the whole card, as a cut does. make-film writes
  // film.open_full (a single has it); a film.json from before it has the key goes by its timeline.
  const openFull = film.open_full ?? mainScene < 0;
  // transitions stay between 0.5 and 0.9 s whatever the tempo (research/notes/video.md 3.3)
  const transLen = style.transition_s || Math.min(0.9, Math.max(0.5, 1.25 * beat));
  // The window an arch or mandala transition has opened at share p of it: an arch from a sliver 8 px wide, a mandala
  // from a ring of MANDALA_R0, each growing past the frame's corners.
  function windowPath(kind, p) {
    if (kind === 'mandala') {
      const r = lerp(MANDALA_R0, Math.hypot(W, H) * 0.62, E.inOutCubic(p));
      const path = new Path2D();
      const lobes = 16;
      for (let i = 0; i <= 360; i++) {
        const a = (i / 360) * Math.PI * 2;
        const rr = r * (1 + 0.035 * Math.cos(a * lobes));
        const px = W / 2 + Math.cos(a) * rr, py = H * 0.5 + Math.sin(a) * rr;
        if (i) path.lineTo(px, py); else path.moveTo(px, py);
      }
      path.closePath();
      return path;
    }
    const w = 8 * Math.pow((W * 2.2) / 8, E.inOutSine(p)), h = w * 1.75;
    const box = { x: W / 2 - w / 2, y: H * 0.58 - h * 0.42, w, h, spring: w * 0.62, lobes: 5 };
    return new Path2D(window.Craft.arch(style.arch || 'pointed', box));
  }
  // The share of an arch or mandala transition at which the window, with its gold rule (8 px, taken as 12), first
  // reaches a line's ink (alpha 10% or more), or 1 if it never does before the end (E23). The window only grows, so
  // the first touching step of 32 is found, then the moment inside it, to 1/16 of a step.
  function windowTouch(kind, x) {
    const c = canvas(Math.max(1, Math.ceil(x.w)), Math.max(1, Math.ceil(x.h)));
    const g = c.getContext('2d', { willReadFrequently: true });
    const touched = (p) => {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = 'source-over';
      g.clearRect(0, 0, c.width, c.height);
      g.translate(-x.x, -x.y);
      const path = windowPath(kind, p);
      g.fillStyle = '#000';
      g.fill(path);
      g.strokeStyle = '#000';
      g.lineWidth = 12;
      g.stroke(path);
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = 'destination-in';
      g.drawImage(x.img, 0, 0, x.w, x.h);
      const d = g.getImageData(0, 0, c.width, c.height).data;
      for (let i = 3; i < d.length; i += 4) if (d[i] >= INK_ALPHA) return true;
      return false;
    };
    const N = 32;
    let k = 0;
    while (k <= N && !touched(k / N)) k++;
    if (k > N) return 1;
    if (k === 0) return 0;
    let lo = (k - 1) / N, hi = k / N;
    for (let i = 0; i < 4; i++) { const m = (lo + hi) / 2; if (touched(m)) hi = m; else lo = m; }
    return lo;
  }
  const plans = planScenes(scenes, Object.fromEntries(Object.entries(cards).map(([n, c]) => [n, c.text])),
    { openFull: !!openFull, closeFull: !!film.close_full, revealAt, shimmer: style.shimmer || 0, pace });
  for (const sc of scenes) {
    const { from, shows, leaving, plan } = plans[sc.i];
    // reveal: a line arrives in this scene with the ink reveal (a kept line, already revealed, does not count)
    Object.assign(sc, { from: from >= 0 ? scenes[from] : null, shows, leaving, plan, reveal: plan.lines.some((l) => l.how === 'ink') });
    if (sc.from) {
      // A line kept from the scene before goes on as it was drawn there (in a timed film it has long landed, so it is
      // simply still), and the scene keeps that scene's grain tile and, with the same particles, its particles.
      const before = new Map(sc.from.plan.lines.map((l) => [l.x, l]));
      const shift = sc.from.t0 - sc.t0;
      plan.lines = plan.lines.map((l) => {
        const b = l.how === 'still' && before.get(l.x);
        return b && b.how !== 'still' ? { ...b, at: b.at + shift, still: b.still + shift } : l;
      });
      plan.still = Math.max(plan.still, ...plan.lines.map((l) => l.still), 0);
      plan.settled = Math.max(plan.settled, ...plan.lines.map((l) => (l.how === 'still' ? 0 : l.at + l.dur)), 0);
      sc.grain = sc.from.grain;
      if (sc.particles === sc.from.particles) sc.list = sc.from.list;
    } else {
      sc.grain = sc.i % 4;   // one grain tile per scene
    }
  }
  // What fades out at a scene's end, in the slot before the next scene: the lines a continuing scene does not show
  // (over the whole slot), and an invocation or blessing before an arch or mandala window's edge reaches its ink
  // (windowTouch), so a window never slices it. ends: line -> the share of the slot its fade takes.
  for (const sc of scenes) {
    const nx = scenes[sc.i + 1];
    if (!nx) continue;
    const ends = new Map();
    const kind = nx.transition || style.transition;
    if (nx.from === sc) for (const x of sc.leaving) ends.set(x, 1);
    else if (kind === 'arch' || kind === 'mandala') {
      for (const x of sc.shows) if (x.role === 'invocation' || x.role === 'blessing') ends.set(x, Math.max(0.05, windowTouch(kind, x)));
    }
    sc.out = { at: nx.t0 - transLen - sc.t0, len: transLen, ends };
    // particles that differ across a continued scene change cross-fade in the same slot
    if (nx.from === sc && nx.particles !== sc.particles) sc.swap = nx;
  }

  // grain tiles (seeded): one per scene, so a hold is bit-still and every keyframe of the encode matches its frames
  const grain = [0, 1, 2, 3].map((k) => {
    const c = canvas(256, 256), g = c.getContext('2d');
    const d = g.createImageData(256, 256), r = mulberry32(31 + k);
    for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    g.putImageData(d, 0, 0);
    return c;
  });

  const main = document.getElementById('film');
  main.width = W; main.height = H;
  const ctx = main.getContext('2d', { alpha: false });
  const bufA = canvas(), bufB = canvas();

  function sceneAt(t) {
    let k = 0;
    for (let i = 0; i < scenes.length; i++) if (t >= scenes[i].t0) k = i;
    return k;
  }

  // ---- one card, fully composed, into g
  function drawCard(g, sc, t) {
    const local = t - sc.t0;                       // seconds into the scene (negative while it transitions in)
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = style.paper || '#f4ecdc';
    g.fillRect(0, 0, W, H);
    // The camera never moves (brief 6.5.5, 6.5.9; T1): the card is one printed object at zoom 1.0, every layer
    // locked to it, in every scene. The open is the poster as frame 0 shows it; the transition brings each card in.
    for (const L of sc.cardData.layers) g.drawImage(L.img, 0, 0, W, H);
    // particles between the art and the text, where the design asks for them (from frame 0 in the open: nothing
    // arrives in the poster); into a continuing scene with other particles, they cross-fade in the slot
    const pa = style.particle_alpha ?? 0.9, ps = style.particle_size ?? 1;
    const q = sc.swap ? clamp((local - sc.out.at) / sc.out.len) : 0;
    drawParticles(g, sc.particles, t, sc.list, pa * (1 - q), style.gold, ps);
    if (q > 0) drawParticles(g, sc.swap.particles, t, sc.swap.list, pa * q, style.gold, ps);
    drawText(g, sc, local);
    // a whisper of print grain so flat colour never bands: the same tile for the whole scene
    if (style.grain > 0) {
      g.globalAlpha = style.grain;
      g.globalCompositeOperation = 'overlay';
      g.fillStyle = g.createPattern(grain[sc.grain], 'repeat');
      g.fillRect(0, 0, W, H);
    }
    g.restore();
  }

  function drawText(g, sc, local) {
    const out = sc.out;
    for (const { x, at, dur, how, still } of sc.plan.lines) {
      // a line fading out at the scene's end (sc.out): leaving for a continuing scene, or ahead of a window's edge
      let a = 1;
      const end = out && out.ends.get(x);
      if (end && local > out.at) {
        a = 1 - E.inOutSine(clamp((local - out.at) / (out.len * end)));
        if (a <= 0) continue;
      }
      // a line that has landed (what is left of its arrival cannot change a pixel) is drawn as its final image
      if (how === 'still' || local >= still) { drawAt(g, x, a); continue; }
      const p = prog(local, at, at + dur);
      if (p <= 0) continue;
      if (how === 'ink') inkReveal(g, x, p, local - at - dur, a);
      else if (how === 'rule') ruleReveal(g, x, p, a);
      else fadeUp(g, x, p, a);
    }
  }
  // A line as its final image, at opacity a.
  function drawAt(g, x, a = 1) {
    if (a >= 1) { g.drawImage(x.img, x.x, x.y, x.w, x.h); return; }
    g.save();
    g.globalAlpha = a;
    g.drawImage(x.img, x.x, x.y, x.w, x.h);
    g.restore();
  }
  // A line fades in as it rises 16 px, both on the brief's ease; once in, it is drawn exactly as a still line. Once
  // less than 0.5 px of the rise is left it is drawn at its own place (whole pixels), so its last frames do not pass
  // through the image smoothing of a fractional position and only its opacity finishes (VP11).
  function fadeUp(g, x, p, a = 1) {
    if (p >= 1) { drawAt(g, x, a); return; }
    const k = ease(p);
    g.save();
    g.globalAlpha = a * k;
    const blur = (1 - k) * (style.text_blur ?? 0);
    if (blur > 0.3) g.filter = `blur(${blur.toFixed(2)}px)`;
    const rise = (1 - k) * pace.rise;
    g.drawImage(x.img, x.x, x.y + (rise < 0.5 ? 0 : rise), x.w, x.h);
    g.restore();
  }
  // A rule or small ornament draws outwards from its centre at a hand's even pace, its opacity on the brief's ease.
  function ruleReveal(g, x, p, a = 1) {
    if (p >= 1) { drawAt(g, x, a); return; }
    const half = (x.w / 2) * E.inOutSine(p);
    g.save();
    g.globalAlpha = a * ease(p);
    g.beginPath();
    g.rect(x.x + x.w / 2 - half, x.y - 2, half * 2, x.h + 4);
    g.clip();
    g.drawImage(x.img, x.x, x.y, x.w, x.h);
    g.restore();
  }
  // The one name treatment: a soft-edged wipe across the ink in the direction of writing, as if written, then
  // (style.shimmer) one band of light across the letters. The wipe spans the ink itself, not the image's padded box,
  // so the writing shows for most of the reveal's 1.2 s. (planScene gives it to Latin lines only, E27; the
  // right-to-left path for x.rtl stays for a later ruling.)
  function inkReveal(g, x, p, after, a = 1) {
    const sh = prog(after, 0, pace.shimmer);
    const shimmer = (style.shimmer ?? 0) > 0 && sh > 0 && sh < 1;
    if (p >= 1 && !shimmer) { drawAt(g, x, a); return; }
    const s = scratchFor(x.w, x.h);
    s.drawImage(x.img, 0, 0, x.w, x.h);
    const il = clamp(x.ink.left - x.x, 0, x.w), ir = clamp(x.ink.right - x.x, il + 1, x.w), L = ir - il;
    const soft = L * INK_SOFT;
    const edge = lerp(il - soft * 0.2, ir + soft, E.inOutSine(p));   // all hidden at p = 0, all written at p = 1
    s.globalCompositeOperation = 'destination-in';
    const mr = il + ir - edge;                                        // the same edge, mirrored, for right to left
    const m = x.rtl ? s.createLinearGradient(mr + soft, 0, mr - soft * 0.2, 0) : s.createLinearGradient(edge - soft, 0, edge + soft * 0.2, 0);
    m.addColorStop(0, 'rgba(0,0,0,1)');
    m.addColorStop(1, 'rgba(0,0,0,0)');
    s.fillStyle = m;
    s.fillRect(0, 0, x.w, x.h);
    if (shimmer) {
      s.globalCompositeOperation = 'source-atop';
      const bx = x.rtl ? lerp(ir + L * 0.4, il - L * 0.4, E.inOutSine(sh)) : lerp(il - L * 0.4, ir + L * 0.4, E.inOutSine(sh));
      const band = s.createLinearGradient(bx - L * 0.18, 0, bx + L * 0.18, x.h);
      band.addColorStop(0, 'rgba(255,248,228,0)');
      band.addColorStop(0.5, `rgba(255,248,228,${style.shimmer})`);
      band.addColorStop(1, 'rgba(255,248,228,0)');
      s.fillStyle = band;
      s.fillRect(0, 0, x.w, x.h);
    }
    g.save();
    g.globalAlpha = a * ease(p);
    const z = lerp(1.025, 1, E.outCubic(p));
    g.translate(x.x + x.w / 2, x.y + x.h / 2);
    g.scale(z, z);
    g.drawImage(scratch, 0, 0, x.w, x.h, -x.w / 2, -x.h / 2, x.w, x.h);
    g.restore();
  }

  // ---- transitions: prev and next are full frames; p goes 0 -> 1
  function transition(kind, p, prev, next) {
    const e = E.inOutCubic(p);
    if (kind === 'fade') {
      // a plain cross-fade: the incoming card is at zoom 1.0 too (no push, which would move the camera at every cut)
      ctx.drawImage(prev, 0, 0);
      ctx.save();
      ctx.globalAlpha = E.inOutSine(p);
      ctx.drawImage(next, 0, 0);
      ctx.restore();
      return;
    }
    if (kind === 'doors') {
      ctx.drawImage(next, 0, 0);
      const open = E.inOutCubic(p);
      for (const side of [0, 1]) {
        ctx.save();
        const sx = side ? W / 2 : 0;
        ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
        ctx.translate(side ? W : 0, 0);           // hinge on the outer edge
        ctx.scale(1 - open * 0.9, 1);
        ctx.translate(side ? -W : 0, 0);
        ctx.drawImage(prev, sx, 0, W / 2, H, sx, 0, W / 2, H);
        // the door turns away from the light: darker towards its free edge, and a bright lip on that edge
        const edge = side ? W / 2 : W / 2;
        const sh = ctx.createLinearGradient(side ? W : 0, 0, edge, 0);
        sh.addColorStop(0, 'rgba(30,15,5,0)');
        sh.addColorStop(1, `rgba(30,15,5,${0.22 * open})`);
        ctx.fillStyle = sh;
        ctx.fillRect(sx, 0, W / 2, H);
        ctx.fillStyle = hexA(style.gold, 0.85);
        ctx.fillRect(side ? W / 2 : W / 2 - 4, 0, 4, H);
        ctx.restore();
      }
      return;
    }
    // arch (default) / mandala: the next card opens inside a growing shape with a fine gold edge (windowPath)
    ctx.drawImage(prev, 0, 0);
    const path = windowPath(kind, p);
    // the window and its printed double rule (gold, paper, gold) fade in together over the first 0.1 s (3 frames), so
    // the first frame shows no rimless speck of the next card; the rule fades out as the window passes the frame's edges
    const opening = clamp((p * transLen) / 0.1);
    ctx.save();
    ctx.clip(path);
    ctx.globalAlpha = opening;
    ctx.drawImage(next, 0, 0);
    ctx.restore();
    ctx.save();
    const edgeA = opening * (1 - E.inCubic(p));
    ctx.strokeStyle = hexA(style.gold, 0.95 * edgeA);
    ctx.lineWidth = 8;
    ctx.stroke(path);
    ctx.strokeStyle = hexA(style.paper || '#f4ecdc', 0.95 * edgeA);
    ctx.lineWidth = 3.5;
    ctx.stroke(path);
    ctx.restore();
  }

  function post() {
    if (style.vignette > 0) {
      const v = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.28, W / 2, H * 0.5, H * 0.78);
      v.addColorStop(0, 'rgba(0,0,0,0)');
      v.addColorStop(1, `rgba(20,12,6,${style.vignette})`);
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, W, H);
    }
    // the film ends on a held, complete frame (never a fade to black or to an empty card)
  }

  window.seek = (t) => {
    const k = sceneAt(t);
    const sc = scenes[k];
    const nx = scenes[k + 1];
    const tIn = nx ? nx.t0 - transLen : Infinity;
    // a scene that continues this one (the same card) has no transition: this scene's leaving lines fade out in drawCard
    if (nx && t >= tIn && !nx.from) {
      const ga = bufA.getContext('2d'), gb = bufB.getContext('2d');
      drawCard(ga, sc, t);
      drawCard(gb, nx, t);
      transition(nx.transition || style.transition, prog(t, tIn, nx.t0), bufA, bufB);
    } else {
      drawCard(ctx, sc, t);
    }
    post();
  };
  window.DURATION = DURATION;
  window.SCENES = scenes.map((s) => ({ scene: s.scene, card: s.card, t0: s.t0, t1: s.t1, settled: +s.plan.settled.toFixed(3),
    still: +s.plan.still.toFixed(4), reveal: s.reveal, ...(s.from ? { continued: true } : {}),
    ...(s.leaving.length ? { leaving: s.leaving.length } : {}) }));
  // The frames where the encode should start a fresh picture (render.cjs forces keyframes there): frame 0, and the
  // first frame of each scene's still hold, the frame its last line lands on. A hold then starts on a keyframe, so each
  // later keyframe in it codes the same picture as the frames around it. A scene with particles never holds still. A
  // scene that continues the one before with nothing leaving it, nothing arriving and the same particles (a single's
  // close, a cut's close) is that scene's hold going on, so it adds none. A hold ends where the next scene's transition
  // starts, or where lines start to fade out ahead of a continuing scene; a continuing scene with nothing leaving and the
  // same particles leaves the hold running to its start.
  window.keyframes = (fps = 30) => {
    const last = Math.round(DURATION * fps) - 1, out = new Set([0]);
    for (const s of scenes) {
      if (s.particles && s.particles !== 'none') continue;
      if (s.from && !s.from.leaving.length && s.from.particles === s.particles && s.plan.still <= 0) continue;
      const nx = scenes[s.i + 1];
      const end = !nx ? DURATION : nx.from === s && !s.leaving.length && !s.swap ? nx.t0 : nx.t0 - transLen;
      let k = Math.max(0, Math.ceil((s.t0 + s.plan.still) * fps) - 1);
      while (k / fps - s.t0 < s.plan.still) k++;       // the first frame drawn still, by the comparison drawText makes
      if (k <= last && k / fps < end) out.add(k);
    }
    return [...out].sort((a, b) => a - b);
  };
  window.filmReady = true;
  window.seek(Number(params.get('t') || 0));
  if (!RENDER) preview(main, DURATION);
}

// Nothing floats unless the design asks for it in design.json film.particles: the research brief (6.5) allows
// particles on at most two scenes, each with a cause drawn on the card (petals from a drawn plant or toran,
// leaves from a drawn tree), and bans floating gold (flakes, dust) and petal showers.
const DEFAULT_PARTICLES = { open: 'none', close: 'none', haldi: 'none', mehendi: 'none', sangeet: 'none', wedding: 'none',
  reception: 'none', engagement: 'none', roka: 'none', 'save-the-date': 'none', cocktail: 'none' };

// A minimal player for looking at a film in a browser (not used when rendering).
function preview(cv, dur) {
  const audio = new Audio('audio/music.wav');
  let playing = false;
  const loop = () => { if (!playing) return; window.seek(audio.currentTime % dur); requestAnimationFrame(loop); };
  addEventListener('keydown', (e) => {
    if (e.code === 'Space') { playing = !playing; if (playing) { audio.play(); loop(); } else audio.pause(); }
    if (e.code === 'ArrowRight') { audio.currentTime += 1 / 30; window.seek(audio.currentTime); }
    if (e.code === 'ArrowLeft') { audio.currentTime -= 1 / 30; window.seek(audio.currentTime); }
  });
  cv.addEventListener('click', (e) => {
    const r = cv.getBoundingClientRect();
    audio.currentTime = ((e.clientX - r.left) / r.width) * dur;
    window.seek(audio.currentTime);
  });
}

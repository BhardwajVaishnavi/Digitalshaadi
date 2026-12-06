// Invitation film engine. A film is a pure function of time: window.seek(t) paints frame t, so
// render.cjs can screenshot frames in any order and get the same pixels every time.
//
// A film folder holds:
//   film.json   title, duration, timeline (scenes in bars), style (transition, arch, particles, colours)
//   beats.json  the music's grid from _music/score.py (bar times, one section per scene)
//   cards/<name>/layers.json + PNGs   each card split into art layers and text images (tools/export-layers.cjs)
//
// Scenes: "open"  the wedding card's art settles and its blessing, hosts and names are revealed;
//         "card"  one function's card, every line revealed in reading order, then held to be read;
//         "close" the couple's names and date on the wedding card, then a slow settle.
// Motion is quiet on purpose: holds are still (only the opening and the close settle a touch), text arrives in
// groups, scene changes land on the bar line with the music's accent.

const W = 1080, H = 1920;
const params = new URLSearchParams(location.search);
const RENDER = params.get('render') === '1';

// ------------------------------------------------------------------ math
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  outCubic: (x) => 1 - (1 - x) ** 3,
  inOutCubic: (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2),
  outQuint: (x) => 1 - (1 - x) ** 5,
  inOutSine: (x) => -(Math.cos(Math.PI * x) - 1) / 2,
  outBack: (x, s = 1.4) => 1 + (s + 1) * (x - 1) ** 3 + s * (x - 1) ** 2,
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
const ROLE_GROUP = {
  invocation: 1, blessing: 1,
  hosts: 2, invite: 2, compliments: 2,
  names: 3, bride: 3, groom: 3, connector: 3, title: 3, subtitle: 3, parents: 3,
  divider: 4, date: 4, day: 4, time: 4, venue: 4, address: 4, dress: 4, rsvp: 4, kids: 4, hashtag: 4, note: 4,
};
const NAME_ROLES = new Set(['names', 'bride', 'groom']);
const OPEN_DETAILS = new Set(['date', 'day', 'time', 'venue', 'address', 'divider']);   // the opening's when and where
async function loadCard(dir) {
  const meta = await getJSON(`${dir}/layers.json`);
  const layers = await Promise.all(meta.layers.map(async (l) => ({ ...l, img: await img(`${dir}/${l.file}`) })));
  if (meta.rest) layers.push({ id: 'rest', depth: 1, img: await img(`${dir}/${meta.rest}`) });
  const text = await Promise.all(meta.text.map(async (t, i) => ({
    ...t, i, group: t.group || ROLE_GROUP[t.role] || 4, img: await img(`${dir}/${t.file}`),
  })));
  text.sort((a, b) => a.group - b.group || a.y - b.y);
  return { dir, layers: layers.filter((l) => l.img), text: text.filter((t) => t.img) };
}

// ------------------------------------------------------------------ canvases
function canvas(w = W, h = H) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
let scratch = canvas(64, 64);
function scratchFor(w, h) {
  if (scratch.width < w || scratch.height < h) scratch = canvas(Math.max(w, scratch.width), Math.max(h, scratch.height));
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
  const film = await getJSON('film.json');
  const grid = await getJSON('beats.json');
  // no vignette by default: darkened corners are a lens effect that paper does not have (research brief A2)
  const style = { transition: 'arch', arch: 'pointed', particles: {}, gold: '#c9a45c', grain: 0.035, vignette: 0, ...(film.style || {}) };
  const beat = grid.period;
  const DURATION = Number(film.duration || grid.duration);

  // cards
  const names = new Set(film.timeline.map((s) => s.card || (s.scene === 'card' ? null : (film.open_card || 'wedding'))).filter(Boolean));
  names.add(film.open_card || 'wedding');
  if (film.close_card) names.add(film.close_card);
  const cards = {};
  await Promise.all([...names].map(async (n) => { cards[n] = await loadCard(`cards/${n}`); }));

  // scenes on the grid (beats.json sections are in timeline order)
  const scenes = film.timeline.map((s, i) => {
    const sec = grid.sections[i];
    const t0 = sec.t, t1 = i + 1 < grid.sections.length ? grid.sections[i + 1].t : DURATION;
    const card = s.card || (s.scene === 'open' ? (film.open_card || 'wedding') : s.scene === 'close' ? (film.close_card || film.open_card || 'wedding') : null);
    const fn = s.card || card;
    const parts = s.particles ?? style.particles[s.scene === 'card' ? fn : s.scene] ?? DEFAULT_PARTICLES[s.scene === 'card' ? fn : s.scene] ?? 'none';
    return { ...s, i, t0, t1, card, cardData: cards[card], particles: parts, list: makeParticles(parts, 1000 + i * 77, parts === 'dust' ? 40 : parts === 'flakes' || parts === 'sparkle' ? 22 : 13) };
  });
  // transitions stay between 0.5 and 0.9 s whatever the tempo (research/notes/video.md 3.3)
  const transLen = style.transition_s || Math.min(0.9, Math.max(0.5, 1.25 * beat));

  // grain tiles (seeded), cycled per frame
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
  const fps = Number(params.get('fps') || 30);

  function sceneAt(t) {
    let k = 0;
    for (let i = 0; i < scenes.length; i++) if (t >= scenes[i].t0) k = i;
    return k;
  }

  // ---- one card, fully composed, into ctx
  function drawCard(g, sc, t) {
    const card = sc.cardData;
    const local = t - sc.t0;                       // seconds into the scene (negative while it transitions in)
    const len = sc.t1 - sc.t0;
    const u = local / beat;                        // beats into the scene
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
    g.fillStyle = style.paper || '#f4ecdc';
    g.fillRect(0, 0, W, H);
    // camera: a hold is still (brief 6.5: no drift or breathing across text; 6.8: no Ken Burns on every scene).
    // Frame 0 is a composed poster that settles a touch while the opening's lines arrive, then holds; the cards
    // never move (the transition brings each one in); the close pulls back a touch and holds the last frame.
    let zoom, fy = 0.46;
    if (sc.scene === 'open') zoom = lerp(1.03, 1.0, E.inOutSine(prog(local, 0, Math.min(0.6 * len, 5))));
    else if (sc.scene === 'close') zoom = film.close_full ? 1.0 : lerp(1.025, 1.0, E.outCubic(prog(u, -1, 5)));   // a one-card cut's close continues the held frame
    else zoom = 1.0;
    // The card is one printed object: every layer shares the camera, and depth adds only a whisper of
    // separation (style.parallax, 0 = none) so ornaments drawn to touch the frame stay touching it.
    const PAR = style.parallax ?? 0.25;
    const layerXf = (depth) => {
      const dd = depth * PAR;
      const z = 1 + (zoom - 1) * (1 + dd * 0.3) + dd * 0.006;
      const dx = Math.sin(t * 0.31) * 2.0 * dd;
      const dy = Math.cos(t * 0.27) * 2.4 * dd;
      return { z, dx, dy };
    };
    // layers
    for (const L of card.layers) {
      const d = L.depth || 0;
      const { z, dx, dy } = layerXf(d);
      let a = 1, rise = 0, extra = 0;
      // (no fade-in: the first frame of the film shows the whole card)
      g.save();
      g.globalAlpha = a;
      g.translate(W / 2 + dx, H * fy + dy + rise);
      g.scale(z + extra, z + extra);
      g.translate(-W / 2, -H * fy);
      g.drawImage(L.img, 0, 0, W, H);
      g.restore();
    }
    // particles between the art and the text
    const pa = sc.scene === 'open' ? prog(u, 0.5, 2.5) : 1;
    drawParticles(g, sc.particles, t, sc.list, pa * (style.particle_alpha ?? 0.9), style.gold, style.particle_size ?? 1);
    // text
    const tx = layerXf(1.3);
    g.translate(W / 2 + tx.dx * 0.4, H * fy + tx.dy * 0.4);
    g.scale(tx.z, tx.z);
    g.translate(-W / 2, -H * fy);
    drawText(g, sc, u);
    g.restore();
  }

  // Which lines a scene shows, and when each starts (in beats from the scene's start).
  function textPlan(sc) {
    if (sc._plan) return sc._plan;
    const card = sc.cardData;
    let items = card.text;
    // the opening is the poster: the couple's names and the date are there from frame 0, then the
    // blessing, the hosts' lines and the parents arrive around them, and then the when and where (time,
    // venue, city), so the names, date and venue read in the first 10 s (brief 6.3); dress codes, notes
    // and hashtags wait for the card's own scene (film.open_full, for a one-card cut such as the
    // save-the-date: every line arrives, details last)
    if (sc.scene === 'open' && !film.open_full) items = items.filter((x) => x.group <= 3 || OPEN_DETAILS.has(x.role));
    // the close is a quiet sign-off: the couple (or the title), the date and the hashtag; parentage and
    // subtitles stay with the full card (film.close_full: the whole card, still, as the opening left it)
    if (sc.scene === 'close' && film.close_full) return (sc._plan = items.map((x) => ({ x, at: -1e9, dur: 1, poster: true })));
    if (sc.scene === 'close') items = items.filter((x) => (x.group === 3 && x.role !== 'parents' && x.role !== 'subtitle') || x.role === 'date' || x.role === 'hashtag');
    const pace = sc.scene === 'open' ? { start: 0.7, gap: 1.35, stagger: 0.35, names: 0.55 } :
      sc.scene === 'close' ? { start: 0.35, gap: 0.6, stagger: 0.2, names: 0.4 } :
        { start: 0.15, gap: 0.42, stagger: 0.12, names: 0.22 };
    const plan = [];
    if (sc.scene === 'open') {
      const poster = items.filter((x) => NAME_ROLES.has(x.role) || x.role === 'connector' || x.role === 'date' || (x.role === 'title' && !items.some((y) => NAME_ROLES.has(y.role))));
      for (const x of poster) plan.push({ x, at: -1e9, dur: 1, poster: true });
      items = items.filter((x) => !poster.includes(x));
    }
    const groups = [...new Set(items.map((x) => x.group))].sort();
    let at = pace.start;
    for (const gnum of groups) {
      // lines of a group follow each other top to bottom; a line never starts before the name above it
      // is mostly written, so "son of…" cannot appear before the groom's name
      let t = at;
      for (const x of items.filter((y) => y.group === gnum)) {
        const isName = NAME_ROLES.has(x.role);
        const dur = isName ? (sc.scene === 'card' ? 0.9 : 1.4) : (sc.scene === 'card' ? 0.6 : 1.0);
        plan.push({ x, at: t, dur });
        t += isName ? Math.max(pace.names, dur * 0.55) : pace.stagger;
      }
      at = Math.max(at + pace.gap, t + 0.25);
    }
    sc._plan = plan;
    return plan;
  }

  function drawText(g, sc, u) {
    for (const { x, at, dur } of textPlan(sc)) {
      const p = prog(u, at, at + dur);
      if (p <= 0) continue;
      if (NAME_ROLES.has(x.role) || (x.role === 'title' && sc.scene === 'card')) inkReveal(g, x, p, u - at - dur);
      else if (x.role === 'divider') ruleReveal(g, x, p);
      else fadeUp(g, x, p);
    }
  }
  function fadeUp(g, x, p) {
    const k = E.outCubic(p);
    g.save();
    g.globalAlpha = clamp(p * 1.6);
    const blur = (1 - k) * (style.text_blur ?? 0);
    if (blur > 0.3) g.filter = `blur(${blur.toFixed(2)}px)`;
    g.drawImage(x.img, x.x, x.y + (1 - k) * 12, x.w, x.h);
    g.restore();
  }
  // A rule or small ornament draws outwards from its centre.
  function ruleReveal(g, x, p) {
    const k = E.inOutSine(p);
    const half = (x.w / 2) * k;
    g.save();
    g.globalAlpha = clamp(p * 2.5);
    g.beginPath();
    g.rect(x.x + x.w / 2 - half, x.y - 2, half * 2, x.h + 4);
    g.clip();
    g.drawImage(x.img, x.x, x.y, x.w, x.h);
    g.restore();
  }
  // A soft-edged wipe left to right, as if written, then a pass of light across the letters.
  function inkReveal(g, x, p, after) {
    const s = scratchFor(x.w, x.h);
    s.drawImage(x.img, 0, 0, x.w, x.h);
    const k = E.inOutSine(p);
    const soft = x.w * 0.22;
    const edge = lerp(-soft, x.w + soft, k);
    s.globalCompositeOperation = 'destination-in';
    const m = s.createLinearGradient(edge - soft, 0, edge + soft * 0.2, 0);
    m.addColorStop(0, 'rgba(0,0,0,1)');
    m.addColorStop(1, 'rgba(0,0,0,0)');
    s.fillStyle = m;
    s.fillRect(0, 0, x.w, x.h);
    // shimmer: one band of light after the reveal
    const sh = prog(after, 0.0, 1.4);
    if ((style.shimmer ?? 0) > 0 && sh > 0 && sh < 1) {
      s.globalCompositeOperation = 'source-atop';
      const bx = lerp(-x.w * 0.4, x.w * 1.4, E.inOutSine(sh));
      const band = s.createLinearGradient(bx - x.w * 0.18, 0, bx + x.w * 0.18, x.h);
      band.addColorStop(0, 'rgba(255,248,228,0)');
      band.addColorStop(0.5, `rgba(255,248,228,${style.shimmer})`);
      band.addColorStop(1, 'rgba(255,248,228,0)');
      s.fillStyle = band;
      s.fillRect(0, 0, x.w, x.h);
    }
    g.save();
    g.globalAlpha = clamp(p * 3);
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
      ctx.drawImage(prev, 0, 0);
      ctx.save();
      ctx.globalAlpha = E.inOutSine(p);
      const z = lerp(1.04, 1, e);
      ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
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
    // arch (default) / mandala: the next card opens inside a growing shape with a fine gold edge
    ctx.drawImage(prev, 0, 0);
    let path;
    if (kind === 'mandala') {
      const r = lerp(30, Math.hypot(W, H) * 0.62, e);
      path = new Path2D();
      const lobes = 16;
      for (let i = 0; i <= 360; i++) {
        const a = (i / 360) * Math.PI * 2;
        const rr = r * (1 + 0.035 * Math.cos(a * lobes));
        const px = W / 2 + Math.cos(a) * rr, py = H * 0.5 + Math.sin(a) * rr;
        if (i) path.lineTo(px, py); else path.moveTo(px, py);
      }
      path.closePath();
    } else {
      const w = 120 * Math.pow((W * 2.2) / 120, E.inOutSine(p)), h = w * 1.75;
      const box = { x: W / 2 - w / 2, y: H * 0.58 - h * 0.42, w, h, spring: w * 0.62, lobes: 5 };
      path = new Path2D(window.Craft.arch(style.arch || 'pointed', box));
    }
    ctx.save();
    ctx.clip(path);
    ctx.drawImage(next, 0, 0);
    ctx.restore();
    ctx.save();
    const fadeEdge = 1 - E.inCubic(p);
    ctx.strokeStyle = hexA(style.gold, 0.95 * fadeEdge);   // a printed double rule: gold, paper, gold
    ctx.lineWidth = 8;
    ctx.stroke(path);
    ctx.strokeStyle = hexA(style.paper || '#f4ecdc', 0.95 * fadeEdge);
    ctx.lineWidth = 3.5;
    ctx.stroke(path);
    ctx.restore();
  }

  function post(t) {
    // a whisper of print grain so flat colour never bands, and a soft vignette
    if (style.grain > 0) {
      ctx.save();
      ctx.globalAlpha = style.grain;
      ctx.globalCompositeOperation = 'overlay';
      ctx.fillStyle = ctx.createPattern(grain[Math.floor(t * fps) % 4], 'repeat');
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    if (style.vignette > 0) {
      const v = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.28, W / 2, H * 0.5, H * 0.78);
      v.addColorStop(0, 'rgba(0,0,0,0)');
      v.addColorStop(1, `rgba(20,12,6,${style.vignette})`);
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, W, H);
    }
    // the last moment settles to the paper colour
    // the film ends on a held, complete frame (never a fade to black or to an empty card)
  }

  window.seek = (t) => {
    const k = sceneAt(t);
    const sc = scenes[k];
    const nx = scenes[k + 1];
    const tIn = nx ? nx.t0 - transLen : Infinity;
    // a one-card cut runs straight on into its close: the same card, already complete, so no transition
    if (nx && t >= tIn && !(film.close_full && nx.scene === 'close')) {
      const ga = bufA.getContext('2d'), gb = bufB.getContext('2d');
      drawCard(ga, sc, t);
      drawCard(gb, nx, t);
      transition(nx.transition || style.transition, prog(t, tIn, nx.t0), bufA, bufB);
    } else {
      drawCard(ctx, sc, t);
    }
    post(t);
  };
  window.DURATION = DURATION;
  window.SCENES = scenes.map((s) => ({ scene: s.scene, card: s.card, t0: s.t0, t1: s.t1 }));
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

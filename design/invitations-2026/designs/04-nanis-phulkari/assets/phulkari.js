/* Nani’s Phulkari (S04): the shared hand of the suite. Load after studio/lib/craft.js:
 *   <script src="../../studio/lib/craft.js"></script><script src="assets/phulkari.js"></script>
 * One idea on every card: a real nineteenth-century phulkari (Cleveland Museum of Art, CC0), cut to a straight panel,
 * run off at least one card edge and tacked onto plain card stock with a kesri running stitch along its inner edges.
 * The cloth is the ornament. The only drawn things are the stitch, the bagh diamond (wedding) and the gaagar (Jaggo).
 * Everything is seeded (Craft.rng): a card renders identically every time and in every film frame.
 *
 *   NP.FN[fn]        {ground, ink, accent, thread} per function (wedding, haldi, mehendi, sangeet, reception)
 *   NP.PANELS[fn]    {src, x, y, w, h, tack:[edges]}: the slate’s five museum panels, in card px (edges: top, right,
 *                    bottom, left; every on-card edge is tacked, every off-card edge runs off the trim)
 *   NP.LW            the stroke family: thread 3 px, hair 1 px
 *   NP.ground(svg, fn)              the card stock in #bg: the function’s ground with a 3% tooth and fibre
 *   NP.panel(div, fn | spec, opts)  a .layer div: the crop at its own tones, a 1 px 20% contact shadow on every on-card
 *                                   edge, the running stitch 10–14 px inside every tacked edge. opts: {seed, thread}
 *   NP.stitchRun(a, b, n, opts)     one run of running stitch (SVG), used by NP.panel; a, b = [x, y]; n = inward normal
 *   NP.bagh(cx, cy, {size: 96})     the bagh diamond (SVG string, for an <svg class="layer" id="bagh-diamond">): its
 *                                   filters, path#bagh-ground, then g#bagh-rows holding nine darn rows, each its own
 *                                   <path data-step="1…9"> in stitching order (the film stitches it row by row); the
 *                                   picks are counted on nested diamonds, so it is exactly symmetric
 *   NP.gaagar(cx, base, {h: 220})   the Jaggo gaagar (SVG string): a Punjabi brass gaagar h px tall (foot to rim) with
 *                                   five dough diyas round its mouth, flat almond flames in kesri; base = the y of its
 *                                   foot; film hook: g.diya[data-diya] > path.flame, path.core
 *   NP.tooth(id, seed, {k, streak}) the card’s tooth as a <filter> for a drawn shape (used by the bagh and the gaagar)
 *   NP.mix(a, b, t), NP.lum(hex)    colour helpers (mix two hex colours; WCAG relative luminance)
 * No feDisplacementMap anywhere: the stitch is drawn thread by thread, the geometry is crisp with the card’s own grain.
 */
(function (g) {
  const C = g.Craft;
  const NP = {};
  const f = (n) => +(+n).toFixed(2);
  NP.W = 1080; NP.H = 1920; NP.SEED = 37;

  // ---------------------------------------------------------------- colour (slate S04)
  NP.C = {
    surmai: '#29324a', cream: '#f3ead7', kesri: '#e4a03c', madder: '#b5432a', khaddar: '#ebe2cc',
    baghGround: '#e3a73a', baghFloss: '#f2c46b',
  };
  NP.FN = {
    wedding:   { ground: '#29324a', ink: '#f3ead7', accent: '#e4a03c', thread: '#e4a03c' },
    // the Maiyan's thread is madder, the colour of the khaddar ground between the panel's gold floss: the slate's #c98a1f
    // vanishes on the gold cloth it is stitched through (stage 2, judged at 2:1); its accent is never text
    haldi:     { ground: '#ebe2cc', ink: '#29324a', accent: '#c98a1f', thread: '#b5432a' },
    mehendi:   { ground: '#2d4630', ink: '#f2e9d6', accent: '#e4a03c', thread: '#e4a03c' },
    sangeet:   { ground: '#1b1e2b', ink: '#efe5d1', accent: '#e4a03c', thread: '#e4a03c' },
    reception: { ground: '#6b1b1a', ink: '#f6ecda', accent: '#e4a03c', thread: '#e4a03c' },
  };
  // One stroke family for the suite: the 3 px thread (stitch dashes, darn floats, any rule) and the 1 px hairline
  // (the twist line, the thread’s shadow, the contact shadow).
  NP.LW = { thread: 3, hair: 1 };

  // ---------------------------------------------------------------- the panels (slate S04, art_source and craft_system)
  NP.PANELS = {
    wedding:   { src: 'assets/ak-band.jpg',        x: 0,   y: 0,    w: 1080, h: 340,  tack: ['bottom'] },
    haldi:     { src: 'assets/maiyan-panel.jpg',   x: 0,   y: 320,  w: 336,  h: 800,  tack: ['top', 'right', 'bottom'] },
    mehendi:   { src: 'assets/mehndi-panel.jpg',   x: 110, y: 0,    w: 860,  h: 516,  tack: ['left', 'right', 'bottom'] },
    sangeet:   { src: 'assets/jaggo-strip.jpg',    x: 0,   y: 27,   w: 120,  h: 1865, tack: ['top', 'right', 'bottom'] },
    reception: { src: 'assets/reception-band.jpg', x: 0,   y: 1699, w: 1080, h: 221,  tack: ['top'] },
  };

  // ---------------------------------------------------------------- helpers
  const rgb = (hex) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const hex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
  const lum = (h) => rgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  NP.mix = mix; NP.lum = lum;

  // ---------------------------------------------------------------- the card stock
  // Plain card, felt rather than seen: a fine tooth and a few long fibres in a tint just off the ground (lighter on a
  // dark stock, darker on a light one), about 3% at most, clipped to the sheet so no other layer carries it.
  NP.ground = function (svg, fn, o = {}) {
    const F = NP.FN[fn] || fn, seed = o.seed ?? NP.SEED;
    const dark = lum(F.ground) < 0.2;
    const tint = dark ? mix(F.ground, '#e8e4dc', 0.55) : mix(F.ground, '#4a3a26', 0.7);
    const k = o.strength ?? 0.06;
    const [r, gg, b] = rgb(tint).map((v) => f(v / 255));
    const m = (a, c) => `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${f(k * a)} ${f(-k * c)}`;
    svg.innerHTML = `<defs><filter id="bg-stock" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seed}" result="n"/>
  <feColorMatrix in="n" type="matrix" values="${m(1.5, 0.55)}" result="tooth"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.011 0.16" numOctaves="2" seed="${seed + 7}" result="fb"/>
  <feColorMatrix in="fb" type="matrix" values="${m(5, 3.6)}" result="fibre"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.005" numOctaves="2" seed="${seed + 13}" result="mo"/>
  <feColorMatrix in="mo" type="matrix" values="${m(0.6, 0.25)}" result="mottle"/>
  <feMerge result="sheet"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="fibre"/><feMergeNode in="tooth"/></feMerge>
  <feComposite in="sheet" in2="SourceAlpha" operator="in"/>
</filter></defs><rect width="${NP.W}" height="${NP.H}" fill="${F.ground}" filter="url(#bg-stock)"/>`;
  };

  // The same tooth inside a drawn shape (the bagh ground, the gaagar): the card's own 0.85 tooth plus a few long
  // fibres (streak 0 leaves them out: brass has no fibre), as a warm dark tint at about 5%, composited inside the
  // shape only. NP.tooth(id, seed, {k: 1, streak: 1, tint}) -> a <filter> string.
  NP.tooth = function (id, seed, o = {}) {
    const tint = o.tint ?? '0 0 0 0 0.36 0 0 0 0 0.2 0 0 0 0 0.04', k = o.k ?? 1, st = o.streak ?? 1;
    return `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seed}" result="n"/>
    <feColorMatrix in="n" type="matrix" values="${tint} 0 0 0 ${f(0.16 * k)} ${f(-0.06 * k)}" result="t"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.02 0.3" numOctaves="2" seed="${seed + 1}" result="m"/>
    <feColorMatrix in="m" type="matrix" values="${tint} 0 0 0 ${f(0.3 * k * st)} ${f(-0.12 * k * st)}" result="mt"/>
    <feMerge result="g"><feMergeNode in="SourceGraphic"/><feMergeNode in="mt"/><feMergeNode in="t"/></feMerge>
    <feComposite in="g" in2="SourceAlpha" operator="in"/>
  </filter>`;
  };

  // ---------------------------------------------------------------- the running stitch
  // One run of tacking stitch from a to b, about 12 px inside a panel edge (the inset is already in a and b). Finisher
  // round 1 (review C2; the slate's 9–12 / 7–9 / 3 px read as a coupon's dashed line at 2× and vanished on the phone):
  // the track's inset wanders ±3 px between knots about 120 px apart (fixed ends stay on their corner holes); stitches
  // 14–22 px with gaps of 8–14 px from the card's rng; each stitch is a 4 px thread laid from hole to hole, turned
  // ±3–5° off the track, bowed 0.5–1 px at its middle and pinched to 2.4 px where it enters the cloth; 2–3 short 1 px
  // ply lines cross it (the twist, one handedness for the whole thread); its shadow is the same thread 1.5 px down and
  // right at 40%. At every gap the thread is under the cloth, so nothing is drawn there.
  //   opts: {rnd, fixA, fixB (ends that are corners: start or end exactly there), thread (colour)}
  NP.ST = { dash: [14, 22], gap: [8, 14], w: 4, end: 0.6, turn: [3, 5], sag: [0.5, 1], wander: 3, knot: 120,
            shadow: [0.9, 1.2, 0.4] };
  // one stitch as a filled outline: a quadratic from A to B bowed by `sag` px, half-width hw at the middle, pinched to
  // hw * end at both holes, with small round tips
  const threadPath = (A, B, sag, hw, end) => {
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const C1 = [(A[0] + B[0]) / 2 + nx * sag * 2, (A[1] + B[1]) / 2 + ny * sag * 2];
    const pt = (t) => { const v = 1 - t; return [v * v * A[0] + 2 * v * t * C1[0] + t * t * B[0], v * v * A[1] + 2 * v * t * C1[1] + t * t * B[1]]; };
    const tg = (t) => { const gx = 2 * (1 - t) * (C1[0] - A[0]) + 2 * t * (B[0] - C1[0]), gy = 2 * (1 - t) * (C1[1] - A[1]) + 2 * t * (B[1] - C1[1]); const l = Math.hypot(gx, gy) || 1; return [gx / l, gy / l]; };
    const N = 10, left = [], right = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, c = pt(t), g = tg(t), k = hw * (end + (1 - end) * (1 - Math.abs(2 * t - 1) ** 2.2));
      left.push([c[0] - g[1] * k, c[1] + g[0] * k]); right.push([c[0] + g[1] * k, c[1] - g[0] * k]);
    }
    const r = hw * end, g1 = tg(1), g0 = tg(0), B1 = pt(1), A0 = pt(0);
    let d = `M${f(left[0][0])} ${f(left[0][1])}`;
    for (let i = 1; i <= N; i++) d += ` L${f(left[i][0])} ${f(left[i][1])}`;
    d += ` Q${f(B1[0] + g1[0] * r * 1.3)} ${f(B1[1] + g1[1] * r * 1.3)} ${f(right[N][0])} ${f(right[N][1])}`;
    for (let i = N - 1; i >= 0; i--) d += ` L${f(right[i][0])} ${f(right[i][1])}`;
    d += ` Q${f(A0[0] - g0[0] * r * 1.3)} ${f(A0[1] - g0[1] * r * 1.3)} ${f(left[0][0])} ${f(left[0][1])} Z`;
    return { d, pt, tg };
  };
  NP.stitchRun = function (a, b, n, o) {
    const rnd = o.rnd, S = NP.ST;
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    // the inset profile, relative to the straight line a–b: knots about 120 px apart, ±3 px
    const nk = Math.max(1, Math.round(L / S.knot));
    const knots = [];
    for (let i = 0; i <= nk; i++) knots.push((rnd() - 0.5) * 2 * S.wander);
    if (o.fixA) knots[0] = 0;
    if (o.fixB) knots[nk] = 0;
    const off = (s) => {   // smooth (cosine) interpolation between knots
      const t = Math.max(0, Math.min(1, s / L)) * nk, i = Math.min(nk - 1, Math.floor(t)), fr = t - i;
      const w = (1 - Math.cos(Math.PI * fr)) / 2;
      return knots[i] + (knots[i + 1] - knots[i]) * w;
    };
    // stitch lengths (hole to hole): 14–22, gaps 8–14
    const rr = (r) => r[0] + rnd() * (r[1] - r[0]);
    const segs = [];
    let s = o.fixA ? 0 : -rnd() * (S.dash[1] + S.gap[1]);
    for (;;) {
      const dash = rr(S.dash), gap = rr(S.gap);
      segs.push([s, s + dash]);
      s += dash + gap;
      if (s >= L) break;
    }
    if (o.fixB) {   // end exactly on the corner hole: keep or drop the last stitch, whichever needs less stretch
      const kKeep = L / segs[segs.length - 1][1];
      const kDrop = segs.length > 1 ? L / segs[segs.length - 2][1] : Infinity;
      if (Math.abs(kDrop - 1) < Math.abs(kKeep - 1)) segs.pop();
      const k = L / segs[segs.length - 1][1];
      for (const sg of segs) { sg[0] *= k; sg[1] *= k; }
    }
    const P = (sv) => { const d = off(sv); return [a[0] + u[0] * sv + n[0] * d, a[1] + u[1] * sv + n[1] * d]; };
    const col = o.thread || NP.C.kesri;
    const twistCol = mix(col, '#5a2a08', 0.42);
    const [sdx, sdy, sa] = S.shadow;
    let sh = '', th = '', tw = '';
    for (const [s0, s1] of segs) {
      if (s1 < -30 || s0 > L + 30) continue;
      const H0 = P(s0), H1 = P(s1);                                   // the two holes
      const m = [(H0[0] + H1[0]) / 2, (H0[1] + H1[1]) / 2], half = Math.hypot(H1[0] - H0[0], H1[1] - H0[1]) / 2;
      const ang = Math.atan2(H1[1] - H0[1], H1[0] - H0[0]) + (rnd() < 0.5 ? -1 : 1) * rr(S.turn) * Math.PI / 180;
      const A = [m[0] - Math.cos(ang) * half, m[1] - Math.sin(ang) * half], B = [m[0] + Math.cos(ang) * half, m[1] + Math.sin(ang) * half];
      const sag = (rnd() < 0.5 ? -1 : 1) * rr(S.sag);
      const tone = mix(col, rnd() < 0.5 ? '#fff6dc' : '#5a2a08', rnd() * 0.05);   // one thread, lit a little differently per stitch
      const T = threadPath(A, B, sag, S.w / 2, S.end);
      sh += `<path transform="translate(${sdx} ${sdy})" d="${T.d}"/>`;
      th += `<path fill="${tone}" d="${T.d}"/>`;
      // the twist: 2–3 ply lines across the thread, all leaning the same way
      const nT = half * 2 > 18 ? 3 : 2;
      for (let k = 0; k < nT; k++) {
        const t = nT === 3 ? 0.24 + k * 0.26 : 0.3 + k * 0.4, c = T.pt(t), g = T.tg(t);
        const e = S.w / 2 - 0.55, ax = (g[0] - g[1]) * 0.72 * e, ay = (g[1] + g[0]) * 0.72 * e;
        tw += `<line x1="${f(c[0] - ax)}" y1="${f(c[1] - ay)}" x2="${f(c[0] + ax)}" y2="${f(c[1] + ay)}"/>`;
      }
    }
    return `<g fill="rgba(28,14,4,${sa})">${sh}</g><g>${th}</g>` +
      `<g stroke="${twistCol}" stroke-width="${NP.LW.hair}" stroke-linecap="butt" fill="none" opacity="0.85">${tw}</g>`;
  };

  // ---------------------------------------------------------------- a tacked panel
  // The crop, cut straight (or, on the Jaggo strip, ending in the shawl's own hem), run off the trim on its off-card
  // edges and tacked along its on-card edges. Finisher round 1 (reviews C6 and C14) gives every on-card cut edge a
  // thickness: the edge wanders 0–1 px inward from Craft.rng (no straight digital cut), a turned-hem crest runs along
  // it (the cloth's own pixels lightened, 1 px, or 2 px at 18% on the Reception, review C6), a 1 px fold line lies
  // 5 px inside (the turned-under allowance, 12%), and the cloth casts a soft contact shadow on the card all round
  // (CSS drop-shadow on the cut-out cloth, 1–2 px, 25–35%: a shadow, never a glow). A panel spec may give `ends`:
  // the shawl's real hem lines as {top: [yAtLeft, yAtRight], bottom: [...]} in card px; those ends keep their own
  // edge (no wobble, crest or fold) and their stitch follows the hem's slope.
  const EDGES = ['top', 'right', 'bottom', 'left'];   // clockwise
  const hit = (p1, d1, p2, d2) => {   // where two lines meet
    const den = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(den) < 1e-9) return p2;
    const t = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / den;
    return [p1[0] + d1[0] * t, p1[1] + d1[1] * t];
  };
  NP.panel = function (div, which, o = {}) {
    const p = typeof which === 'string' ? NP.PANELS[which] : which;
    const F = typeof which === 'string' ? NP.FN[which] : (o.fn ? NP.FN[o.fn] : NP.FN.wedding);
    const thread = o.thread || F.thread;
    const rnd = C.rng(o.seed ?? NP.SEED);
    const erng = C.rng((o.seed ?? NP.SEED) + 5);   // the edges' own stream
    const { x, y, w, h } = p;
    const E = p.edge || {};
    const crestW = E.crest ?? 1, crestA = E.crestA ?? 0.15, foldA = E.foldA ?? 0.12, foldIn = E.fold ?? 5;
    const [shA, shB] = E.shadow ?? [0.25, 0.28], blur = E.blur ?? 1;
    const ext = 24;   // runs that leave the card start or end this far past the trim
    const IN = 12;    // the stitch's inset, and the corner hole where two tacked runs meet
    const ends = p.ends || {};
    const unit = (s, t) => { const l = Math.hypot(t[0] - s[0], t[1] - s[1]); return [(t[0] - s[0]) / l, (t[1] - s[1]) / l]; };
    // the image box, and the cloth's edge lines (the box, except where the shawl's own hem ends it)
    const box = { top: [[x, y], [x + w, y]], right: [[x + w, y], [x + w, y + h]], bottom: [[x + w, y + h], [x, y + h]], left: [[x, y + h], [x, y]] };
    const TL = [x, ends.top ? ends.top[0] : y], TR = [x + w, ends.top ? ends.top[1] : y];
    const BR = [x + w, ends.bottom ? ends.bottom[1] : y + h], BL = [x, ends.bottom ? ends.bottom[0] : y + h];
    const edge = { top: [TL, TR], right: [TR, BR], bottom: [BR, BL], left: [BL, TL] };
    const dir = (e) => unit(edge[e][0], edge[e][1]);
    const nrm = (e) => { const u = dir(e); return [-u[1], u[0]]; };
    const offLine = (e, d) => { const s = edge[e][0], n = nrm(e); return { p: [s[0] + n[0] * d, s[1] + n[1] * d], u: dir(e) }; };
    const meet = (e1, d1, e2, d2) => { const A = offLine(e1, d1), B = offLine(e2, d2); return hit(A.p, A.u, B.p, B.u); };
    const onCard = (e) => (e === 'top' && y > 0) || (e === 'bottom' && y + h < NP.H) || (e === 'left' && x > 0) || (e === 'right' && x + w < NP.W);
    const cut = (e) => onCard(e) && !ends[e];
    const nb = (e, k) => EDGES[(EDGES.indexOf(e) + k + 4) % 4];
    // the cut-out (on the box): straight on-card edges wander 0–1 px inward, everything else is left as it is
    const poly = [], crest = [], folds = [];
    for (const e of EDGES) {
      const [s, t] = box[e], u = unit(s, t), n = [-u[1], u[0]], L = Math.hypot(t[0] - s[0], t[1] - s[1]);
      if (!cut(e)) { poly.push(s); continue; }
      const [ls, lt] = edge[e];
      const a0 = (ls[0] - s[0]) * u[0] + (ls[1] - s[1]) * u[1], a1 = (lt[0] - s[0]) * u[0] + (lt[1] - s[1]) * u[1];
      const pts = [];
      for (let d = 0; d < L - 0.5; d += 7) { const q = erng(); pts.push({ d, p: [s[0] + u[0] * d + n[0] * q, s[1] + u[1] * d + n[1] * q] }); }
      pts.push({ d: L, p: [t[0] + n[0] * 0.5, t[1] + n[1] * 0.5] });
      for (const q of pts.slice(0, -1)) poly.push(q.p);
      const k = crestW / 2;
      crest.push(pts.filter((q) => q.d >= a0 - 0.01 && q.d <= a1 + 0.01).map((q) => [q.p[0] + n[0] * k, q.p[1] + n[1] * k]));
      // the turned-under allowance: a fold line foldIn px inside, mitred where it meets another fold, stopped short of a hem
      const F0 = offLine(e, foldIn + 0.5), pv = nb(e, -1), nx = nb(e, 1);
      const at = (other, sign) => cut(other) ? meet(e, foldIn + 0.5, other, foldIn + 0.5)
        : ends[other] ? meet(e, foldIn + 0.5, other, 4)
        : null;
      const q0 = at(pv) || [F0.p[0] - F0.u[0] * 30, F0.p[1] - F0.u[1] * 30];
      const tt = edge[e][1], q1 = at(nx) || [tt[0] + n[0] * (foldIn + 0.5) + u[0] * 30, tt[1] + n[1] * (foldIn + 0.5) + u[1] * 30];
      folds.push([q0, q1]);
    }
    const clipD = 'M' + poly.map((q) => `${f(q[0] - x)} ${f(q[1] - y)}`).join(' L') + ' Z';
    const cardD = 'M' + poly.map((q) => `${f(q[0])} ${f(q[1])}`).join(' L') + ' Z';
    // the stitch, 12 px inside each tacked edge (following a hem's slope); corners meet on one hole
    let runs = '';
    for (const e of EDGES) {
      if (!p.tack.includes(e)) continue;
      const pv = nb(e, -1), nx = nb(e, 1), fixA = p.tack.includes(pv), fixB = p.tack.includes(nx);
      const u = dir(e), n = nrm(e), t = edge[e][1], me = offLine(e, IN);
      const a = fixA ? meet(e, IN, pv, IN) : [me.p[0] - u[0] * ext, me.p[1] - u[1] * ext];
      const b = fixB ? meet(e, IN, nx, IN) : [t[0] + n[0] * IN + u[0] * ext, t[1] + n[1] * IN + u[1] * ext];
      runs += NP.stitchRun(a, b, n, { rnd, fixA, fixB, thread });
    }
    const id = 'np-' + (p.id || (typeof which === 'string' ? which : 'panel'));
    const crestSvg = crest.filter((pl) => pl.length > 1).map((pl) => `<polyline points="${pl.map((q) => `${f(q[0])},${f(q[1])}`).join(' ')}"/>`).join('');
    const foldSvg = folds.map(([q0, q1]) => `<line x1="${f(q0[0])}" y1="${f(q0[1])}" x2="${f(q1[0])}" y2="${f(q1[1])}"/>`).join('');
    const shadow = `drop-shadow(0 0 ${blur}px rgba(16,8,4,${shA})) drop-shadow(1px 1px ${blur}px rgba(16,8,4,${shB}))`;
    div.innerHTML =
      `<div style="position:absolute;left:0;top:0;width:${NP.W}px;height:${NP.H}px;filter:${shadow}">` +
      `<img src="${p.src}" alt="" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;display:block;clip-path:path('${clipD}')"></div>` +
      `<svg width="${NP.W}" height="${NP.H}" viewBox="0 0 ${NP.W} ${NP.H}" style="position:absolute;left:0;top:0">` +
      `<defs><clipPath id="${id}-cloth"><path d="${cardD}"/></clipPath></defs>` +
      `<g clip-path="url(#${id}-cloth)" fill="none">` +
      `<g stroke="#fffaf0" stroke-opacity="${foldA}" stroke-width="1">${foldSvg}</g>` +
      `<g stroke="#fffaf0" stroke-opacity="${crestA}" stroke-width="${crestW}" stroke-linejoin="round" stroke-linecap="butt">${crestSvg}</g></g>` +
      `${runs}</svg>`;
    const img = div.querySelector('img');
    return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
  };

  // ---------------------------------------------------------------- the bagh diamond
  // A solid gold diamond (its own path, #bagh-ground, with the card's tooth in it) and its darn rows laid over it:
  // nine rows of 3 px floats on a 10 px pitch, each row one <path data-step="1…9"> in stitching order (top to bottom,
  // the needle running left to right, then right to left, so a row's segments are listed in needle order). The picks
  // (the 2 px gaps where the needle takes up a thread of the ground) are counted as in a bagh: they fall on nested
  // diamonds 16 px apart round a centre pick, so the darning draws the same nested diamond as the cloth's own bagh
  // motifs. Darning is counted on the ground's threads, so the picks sit exactly on the count and the diamond is exactly
  // symmetric (the hand shows in the tacking stitch, never here). Floats shorter than 6 px are not made (two picks that
  // close become one). The rows share one filter: the float ends softened (floss is pinched where it enters the
  // ground), fine fibre streaks along each float and a faint 1 px shadow under it.
  // Nothing in it repeats finer than 10 px.
  //   NP.bagh(cx, cy, {size: 96, rows: 9, pitch: 10, ring: 16, seed}) -> SVG string (defs, #bagh-ground, #bagh-rows)
  NP.bagh = function (cx, cy, o = {}) {
    const S = o.size ?? 96, h = S / 2, rows = o.rows ?? 9, pitch = o.pitch ?? 10, ring = o.ring ?? 16;
    const ground = o.ground ?? NP.C.baghGround, floss = o.floss ?? NP.C.baghFloss;
    const seed = o.seed ?? NP.SEED;
    const pick = 2, margin = 2.5, minFloat = 6;
    let rowsSvg = '';
    for (let i = 0; i < rows; i++) {
      const dy = (i - (rows - 1) / 2) * pitch, yy = cy + dy;
      const hw = h - Math.abs(dy) - NP.LW.thread / 2 - margin;   // the float's square end stays inside the diamond
      if (hw <= 2) continue;
      const x0 = cx - hw, x1 = cx + hw;
      // picks where the nested diamonds |x| + |dy| = k * ring cross this row
      let at = [];
      for (let k = 0; k * ring - Math.abs(dy) <= hw; k++) {
        const r = k * ring - Math.abs(dy);
        if (r < 0) continue;
        if (r === 0) at.push(0); else at.push(-r, r);
      }
      at = at.filter((r) => hw - Math.abs(r) - pick / 2 >= minFloat).sort((p, q) => p - q);
      // two picks closer than a float become one, at their middle
      const merged = [];
      for (const r of at) {
        const last = merged[merged.length - 1];
        if (last != null && r - last < minFloat + pick) merged[merged.length - 1] = (last + r) / 2; else merged.push(r);
      }
      const cuts = merged.map((r) => cx + r);
      const segs = [];
      let s = x0;
      for (const c of cuts) { segs.push([s, c - pick / 2]); s = c + pick / 2; }
      segs.push([s, x1]);
      const ltr = i % 2 === 0;
      const ordered = ltr ? segs : segs.slice().reverse().map(([p0, p1]) => [p1, p0]);
      const d = ordered.map(([p0, p1]) => `M${f(p0)} ${f(yy)} H${f(p1)}`).join(' ');
      rowsSvg += `<path data-step="${i + 1}" d="${d}" fill="none" stroke="${floss}" stroke-width="${NP.LW.thread}" stroke-linecap="butt"/>`;
    }
    return `<defs>
  ${NP.tooth('bagh-tooth', seed + 21)}
  <filter id="bagh-floss" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="0.45" result="b"/>
    <feComponentTransfer in="b" result="body"><feFuncA type="linear" slope="2.6" intercept="-0.75"/></feComponentTransfer>
    <feOffset in="body" dx="0" dy="1" result="o"/>
    <feFlood flood-color="#6a3b08" flood-opacity="0.3"/>
    <feComposite in2="o" operator="in" result="shadow"/>
    <feFlood flood-color="${floss}"/>
    <feComposite in2="body" operator="in" result="fl"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.035 0.95" numOctaves="2" seed="${seed + 23}" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 1 0 0 0 0 0.97 0 0 0 0 0.88 0.55 0 0 0 -0.24" result="hi"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.55 0 0 0 0 0.33 0 0 0 0 0.05 -0.55 0 0 0 0.3" result="lo"/>
    <feMerge result="m"><feMergeNode in="fl"/><feMergeNode in="hi"/><feMergeNode in="lo"/></feMerge>
    <feComposite in="m" in2="body" operator="in" result="floss"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="floss"/></feMerge>
  </filter>
</defs>` +
      `<path id="bagh-ground" d="M${f(cx)} ${f(cy - h)} L${f(cx + h)} ${f(cy)} L${f(cx)} ${f(cy + h)} L${f(cx - h)} ${f(cy)} Z" fill="${ground}" filter="url(#bagh-tooth)"/>` +
      `<g id="bagh-rows" filter="url(#bagh-floss)">${rowsSvg}</g>`;
  };

  // ---------------------------------------------------------------- the Jaggo gaagar
  // A Punjabi brass gaagar seen from the front and a little above (a horizontal circle is an ellipse, ry = 0.14 rx):
  // a low ring foot, a round, squat belly (208 px wide when h is 220), a shoulder, a short neck and a flared, rolled lip
  // whose top face catches the lamps' light; lathe-turned engraving in the suite's stroke family (a 3 px line with a
  // 1 px hairline beside it at the shoulder and the lower belly, one hairline round the neck), clipped to the pot; five
  // dough diyas round the mouth (two behind, two at the sides, one in front), each with a flat almond flame in kesri and
  // a pale core, the flames leaning a little from the card's rng. Flat colour with the card's tooth inside (NP.tooth,
  // streak 0: brass has no fibre). No glow, no shading, no highlight.
  // Film hook: g.gaagar holds path.gaagar-body, the engraving and five g.diya[data-diya="1…5"] (back to front), each
  // with its path.flame and path.core, so the engine can flicker the flames alone.
  //   NP.gaagar(cx, base, {h: 220, brass, lit, engrave, dough, oil, flame, core, id, seed}) -> SVG string;
  //   base = the y of the foot; the flames reach about 1.16 h above it.
  NP.gaagar = function (cx, base, o = {}) {
    const H = o.h ?? 220, k = H / 220, T = 0.14;
    const brass = o.brass ?? '#b0843a', lit = o.lit ?? '#d1a352', engrave = o.engrave ?? '#5f3f13';
    const dough = o.dough ?? '#e0c38f', oil = o.oil ?? '#b8955c';
    const flame = o.flame ?? NP.C.kesri, core = o.core ?? '#fbe3a4';
    const id = o.id ?? 'gaagar', rnd = C.rng((o.seed ?? NP.SEED) + 41);
    const X = (dx) => f(cx + dx * k), Y = (dy) => f(base - dy * k), P = (dx, dy) => `${X(dx)} ${Y(dy)}`;
    // the left half of the silhouette from the foot to the rim, as [end] and [cmd, ...controls, end] in (dx, dy) with
    // dx the distance from the axis and dy the height above the foot
    const SIL = [[34, 0], ['L', 30, 8],
      ['C', 66, 10, 104, 38, 104, 80],      // the lower belly, out to its widest
      ['C', 104, 122, 78, 148, 54, 156],    // up to the shoulder
      ['C', 45, 159, 39, 165, 38, 173],     // into the neck
      ['L', 37, 184],
      ['C', 38, 194, 48, 201, 60, 204],     // the lip flares
      ['C', 64, 206, 64, 212, 60, 214]];    // and rolls over
    const RIM = 214, R = 60;
    const ends = SIL.map((s) => s.slice(-2));
    let d = `M${P(-ends[0][0], ends[0][1])}`;
    for (const [c, ...v] of SIL.slice(1)) {
      const pts = []; for (let i = 0; i < v.length; i += 2) pts.push(P(-v[i], v[i + 1]));
      d += ` ${c}${pts.join(' ')}`;
    }
    d += ` A${f(R * k)} ${f(R * T * k)} 0 0 1 ${P(R, RIM)}`;   // across the back of the rim
    for (let i = SIL.length - 1; i >= 1; i--) {                  // and down the right side, each segment reversed
      const [c, ...v] = SIL[i], e = ends[i - 1];
      d += c === 'C' ? ` C${P(v[2], v[3])} ${P(v[0], v[1])} ${P(e[0], e[1])}` : ` L${P(e[0], e[1])}`;
    }
    d += ' Z';
    // the rim's top face (an elliptic ring) and the dark mouth inside it
    const ell = (cy, r) => `M${P(-r, cy)} A${f(r * k)} ${f(r * T * k)} 0 1 0 ${P(r, cy)} A${f(r * k)} ${f(r * T * k)} 0 1 0 ${P(-r, cy)} Z`;
    // engraving: the near half of a horizontal circle at height dy, run past the silhouette and clipped to it
    const hw = (dy) => {   // the silhouette's half-width at height dy
      let p0 = ends[0], best = 0, bd = 1e9;
      for (const [c, ...v] of SIL.slice(1)) {
        const p3 = v.slice(-2), [x1, y1, x2, y2] = c === 'C' ? v : [p0[0], p0[1], p3[0], p3[1]];
        for (let t = 0; t <= 1; t += 0.005) {
          const u = 1 - t, b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
          const x = b[0] * p0[0] + b[1] * x1 + b[2] * x2 + b[3] * p3[0], y = b[0] * p0[1] + b[1] * y1 + b[2] * y2 + b[3] * p3[1];
          if (Math.abs(y - dy) < bd) { bd = Math.abs(y - dy); best = x; }
        }
        p0 = p3;
      }
      return best;
    };
    const arc = (dy) => { const r = hw(dy) + 3; return `<path d="M${P(-r, dy)} A${f(r * k)} ${f(r * T * k)} 0 0 0 ${P(r, dy)}"/>`; };
    // five dough diyas on a ring of radius 50 on the rim: [angle (90 = nearest), scale], drawn back to front
    const lamp = (n, dx, dy, s) => {
      const w = 16.5 * s, hb = 10 * s, fh = 38 * s, fw = 9.6 * s, lean = (rnd() - 0.5) * 4 * s, by = dy + 3 * s;
      const drop = (h, w2, tip) =>   // an almond flame: a pointed tip, full sides, a round base
        `M${P(tip, by + h)} C${P(dx + w2 * 0.35 + (tip - dx) * 0.6, by + h * 0.8)} ${P(dx + w2 * 1.02, by + h * 0.52)} ${P(dx + w2, by + h * 0.25)}` +
        ` C${P(dx + w2 * 0.98, by - w2 * 0.55)} ${P(dx - w2 * 0.98, by - w2 * 0.55)} ${P(dx - w2, by + h * 0.25)}` +
        ` C${P(dx - w2 * 1.02, by + h * 0.52)} ${P(dx - w2 * 0.35 + (tip - dx) * 0.6, by + h * 0.8)} ${P(tip, by + h)} Z`;
      const bowl = `M${P(dx - w, dy)} C${P(dx - w * 0.9, dy - hb * 1.05)} ${P(dx + w * 0.9, dy - hb * 1.05)} ${P(dx + w, dy)} Z`;
      const ry = w * T * 1.3;
      const top = `M${P(dx - w, dy)} A${f(w * k)} ${f(ry * k)} 0 0 1 ${P(dx + w, dy)} A${f(w * k)} ${f(ry * k)} 0 0 1 ${P(dx - w, dy)} Z`;
      return `<g class="diya" data-diya="${n}"><path class="flame" d="${drop(fh, fw, dx + lean)}" fill="${flame}"/>` +
        `<path class="core" d="${drop(fh * 0.52, fw * 0.52, dx + lean * 0.4)}" fill="${core}"/>` +
        `<path d="${bowl}" fill="${dough}"/><path d="${top}" fill="${oil}"/></g>`;
    };
    const ring = 50, lamps = [[-124, 0.86], [-56, 0.86], [162, 0.94], [18, 0.94], [90, 1]]
      .map(([deg, s], i) => lamp(i + 1, ring * Math.cos(deg * Math.PI / 180), RIM - ring * T * Math.sin(deg * Math.PI / 180), s)).join('');
    return `<defs>${NP.tooth(id + '-tooth', (o.seed ?? NP.SEED) + 31, { streak: 0 })}` +
      `<clipPath id="${id}-clip"><path d="${d}"/></clipPath></defs>` +
      `<g class="gaagar" filter="url(#${id}-tooth)">` +
      `<path class="gaagar-body" d="${d}" fill="${brass}"/>` +
      `<path d="${ell(RIM, R)} ${ell(RIM, 47)}" fill="${lit}" fill-rule="evenodd"/><path d="${ell(RIM, 47)}" fill="${engrave}"/>` +
      `<g fill="none" stroke="${engrave}" clip-path="url(#${id}-clip)">` +
      `<g stroke-width="${NP.LW.thread}">${arc(146)}${arc(58)}</g><g stroke-width="${NP.LW.hair}">${arc(139)}${arc(65)}${arc(186)}</g></g>` +
      lamps + `</g>`;
  };

  g.NP = NP;
})(typeof window !== 'undefined' ? window : globalThis);

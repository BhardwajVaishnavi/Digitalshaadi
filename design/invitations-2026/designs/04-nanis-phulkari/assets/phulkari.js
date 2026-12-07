/* Nani’s Phulkari (S04): the shared hand of the suite. Load after studio/lib/craft.js:
 *   <script src="../../studio/lib/craft.js"></script><script src="assets/phulkari.js"></script>
 * One idea on every card: a real nineteenth-century phulkari (Cleveland Museum of Art, CC0), cut to a straight panel,
 * run off at least one card edge and tacked onto plain card stock with a kesri running stitch along its inner edges.
 * The cloth is the ornament. The only drawn things are the stitch, the bagh diamond (wedding) and the gaagar (Jaggo).
 * Everything is seeded (Craft.rng): a card renders identically every time and in every film frame.
 *
 *   NP.FN[fn]        {ground, ink, accent, thread} per function (wedding, haldi, mehendi, sangeet, reception)
 *   NP.PANELS[fn]    {src, x, y, w, h, tack:[edges], ends?, edge?}: the slate’s five museum panels in card px (the
 *                    Maiyan and Jaggo placements as amended in finisher round 1); edges: top, right, bottom, left;
 *                    every on-card edge is tacked, every off-card edge runs off the trim
 *   NP.FLOSS[fn]     the cloth’s luminance under each tacked edge’s stitch, measured offline from the assets
 *   NP.LW            the stroke family: the tacking thread 4 px (NP.ST.w), the hairline 1 px (its twist lines);
 *                    the darned floss of the bagh and the gaagar is laid as floats with its own widths
 *   NP.ground(svg, fn)              the card stock in #bg: the function’s ground with a 3% tooth and fibre
 *   NP.panel(div, fn | spec, opts)  a .layer div: the crop at its own tones; every on-card cut edge wobbles 0–1 px and
 *                                   carries a turned-hem crest, a fold line 5 px in and a soft contact shadow; the
 *                                   running stitch 12 px inside every tacked edge. opts: {seed, thread}
 *   NP.stitchRun(a, b, n, opts)     one run of running stitch (SVG), used by NP.panel; a, b = [x, y]; n = inward normal;
 *                                   stitches 14–22 px, gaps 8–14 px, a 4 px thread with its twist and shadow (NP.ST)
 *   NP.bagh(cx, cy, {size: 96})     the bagh diamond (SVG string, for an <svg class="layer" id="bagh-diamond">): its
 *                                   filters, path#bagh-ground, then g#bagh-rows holding nine passes of darned floss
 *                                   in stitching order, each a plain g.pass; film hook: each pass’s path.h and path.v
 *                                   share one data-step, 1…9 (pass 5 is a single path.h), so 17 path[data-step] and
 *                                   no g[data-step] (the film can stitch it pass by pass); four lozenges, floats
 *                                   7.5 px on a 10 px pitch in two directions and two tones; counted, so it is
 *                                   exactly symmetric
 *   NP.gaagar(cx, base, {h: 220})   the Jaggo gaagar (SVG string): a Punjabi brass gaagar h px tall (foot to rim),
 *                                   darned in floss as a phulkari motif, with five dough diyas round its mouth (three
 *                                   in front, two behind), each flame satin floats of kesri round one cream core
 *                                   float; base = the y of its foot; film hooks: g.gaagar > path.gaagar-body,
 *                                   g.diya[data-diya] > path.flame, path.core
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
  // One stroke family for the suite: the 4 px tacking thread (review C2; NP.ST.w takes it from here) and the 1 px
  // hairline (the thread's twist lines, the hem's fold line). The thread's shadow is the same thread offset, and the
  // contact shadow is a CSS drop-shadow; the bagh's and the gaagar's floss are floats of their own widths, not lines.
  NP.LW = { thread: 4, hair: 1 };

  // ---------------------------------------------------------------- the panels (slate S04, art_source and craft_system)
  NP.PANELS = {
    wedding:   { src: 'assets/ak-band.jpg',        x: 0,   y: 0,    w: 1080, h: 340,  tack: ['bottom'] },
    // the Maiyan panel 13 px lower than the slate's y 320 (finisher round 1): at 160 px (review C7) the headline's top
    // bar sits at y 849–860, and the cloth's madder seam (panel y 516–527) comes down to meet it
    haldi:     { src: 'assets/maiyan-panel.jpg',   x: 0,   y: 333,  w: 336,  h: 800,  tack: ['top', 'right', 'bottom'] },
    mehendi:   { src: 'assets/mehndi-panel.jpg',   x: 110, y: 0,    w: 860,  h: 516,  tack: ['left', 'right', 'bottom'] },
    // the Jaggo strip keeps the shawl's own hem at both ends (review C10): its alpha follows the hem, so the stitch
    // follows the hem's slope (ends: the hem line's y at the strip's left and right edges)
    sangeet:   { src: 'assets/jaggo-strip.png',    x: 0,   y: 14,   w: 120,  h: 1890, tack: ['top', 'right', 'bottom'],
                 ends: { top: [24.1, 20.9], bottom: [1899.3, 1898.6] } },
    // the Reception band's top is a turned hem (review C6): a 2 px crest at 18%, a deeper contact shadow
    reception: { src: 'assets/reception-band.jpg', x: 0,   y: 1699, w: 1080, h: 221,  tack: ['top'],
                 edge: { crest: 2, crestA: 0.18, shadow: [0.35, 0.3] } },
  };

  // The cloth under each tacked edge's stitch (review C2: where the stitch crosses ivory floss, the kesri is mixed 20%
  // toward madder so it holds): the cloth's relative luminance along the stitch track (12 px inside the edge, a 6 px
  // window), one hex digit (x 15) every 4 px from 24 px before the edge's start (its first corner, clockwise) to 24 px
  // after its end. Measured from the assets themselves (a scratch script over NP.PANELS), in the panel's own frame, so
  // moving a panel does not change it; re-measure if a crop changes. The page cannot read the images' pixels itself:
  // the cards load from file://, where a canvas over an image is tainted.
  NP.FLOSS = {
    wedding: { bottom: '7777777731257888987522588888888731358899874257888888887522689986323578888877763125899975225888888888742247899986312577778888742258999986313688999997423689999973136888888886313689989863137888888874237889998632467777777632367888886412477788777632468888763125885122211222222222222222222' },
    haldi: { top: '3333333333344445445443344444444443344444444445544445444445543334444444455443344433123344344444444', right: '333333334445444223444443234444444444444444443333444554544322234444444444433234445454455444433444555655544311122333333333333334344444443111222222112221112333233333322333332333434333333322233333344322222222222222222', bottom: '2222222222223223233333333334333333333333333333333333333333333333333332333333332112222332222222222' },
    mehendi: { left: '6666666667777777777776311112344211114788877777764111467788877777777787642111256776311113567411111257877777777776777776777667641111113788888888', right: '7777777777777752111245677776776311114677777652111135666555555432112467887888887875312357887777777421246787787777777652111124677776421111111111', bottom: '111111111136777777788777777777765211111123554321111146777777776677777667753111111111111112567777777766777777777764211111111112578777788777777777777775211111111113676666778777877887777777741111111111124666777777777777777766666666' },
    sangeet: { top: '2222222233333333233233333333333333333333333', right: '33333333333343444444333333333333322223334334433333334333344443334444434311111145444344333333333332222223222332222222222333322222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221111111111111111112355444445556667742222122222222222222222222232222222222356666666667777753333333333333333333333333333333333333333334444444443333444334444444444443344444433443443444444444444444443444444333322222222', bottom: '3333333333333333333333333333333333333333333' },
    reception: { top: '7777777766665213454211477777777777411122112566677777777621134211367777777777642111111125777777777763112211136777877777752111111477787777777776311111267788777777777664211111147777888778777776311111147777778888877777311111147777777777777777411111136777777778887763111111147777777777777' },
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
  // Where the stitch crosses light floss (the cloth's luminance 0.4 or more under it), its thread is mixed 20% toward
  // madder so it holds (review C2); over madder and the darker gold floss the kesri is already the lighter thing.
  //   opts: {rnd, fixA, fixB (ends that are corners: start or end exactly there), thread (colour),
  //          lumAt (card point -> the cloth's luminance there, 0–1; optional)}
  NP.ST = { dash: [14, 22], gap: [8, 14], w: NP.LW.thread, end: 0.6, turn: [3, 5], sag: [0.5, 1], wander: 3, knot: 120,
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
      const lit = o.lumAt ? o.lumAt(m) : 0, toMadder = 0.2 * Math.max(0, Math.min(1, (lit - 0.33) / 0.07));
      const base = toMadder > 0 ? mix(col, NP.C.madder, toMadder) : col;
      const tone = mix(base, rnd() < 0.5 ? '#fff6dc' : '#5a2a08', rnd() * 0.05);   // one thread, lit a little differently per stitch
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
    const floss = (typeof which === 'string' && NP.FLOSS[which]) || {};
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
      const prof = floss[e], s0 = edge[e][0];
      const lumAt = prof ? (q) => {
        const sv = (q[0] - s0[0]) * u[0] + (q[1] - s0[1]) * u[1];
        const i = Math.max(0, Math.min(prof.length - 1, Math.round((sv + 24) / 4)));
        return parseInt(prof[i], 16) / 15;
      } : null;
      runs += NP.stitchRun(a, b, n, { rnd, fixA, fixB, thread, lumAt });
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
  // Darned as a bagh is darned (finisher round 1, review C3): the floss covers the ground and the pattern comes from
  // the direction of the floats. The two diagonals divide the 96 px diamond into four lozenges (AD20: one float
  // direction per lozenge, so the light changes between them): horizontal floats in #F2C46B in the top and bottom
  // lozenges, vertical floats in #E6B254 in the left and right ones, each 7.5 px thick on the slate's 10 px pitch, so
  // only 2.5 px valleys of the solid #E3A73A ground (path#bagh-ground, kept as its own path) show between them, and the
  // same valley runs along both diagonals where the lozenges meet. A band is many passes of floss laid side by side, so
  // its ends follow the motif's outline (the diamond's edge, the diagonals) as a bagh's do. Darning is counted, so it is
  // exactly symmetric (the hand shows in the tacking stitch); flat tones and the card's tooth only, no per-float shadow
  // or highlight. Nothing in it repeats finer than 10 px. Nine passes in stitching order in g#bagh-rows, each a plain
  // g.pass: pass m holds the m-th row of the top or bottom lozenge (path.h) and the m-th column of the left or right
  // one (path.v), so the darning runs from the top and left tips to the bottom and right tips; pass 5 is a single
  // path.h, the square float at the centre, where the four lozenges meet. Film hook (PRODUCTION, Engine hooks: each
  // row its own <path data-step>, the paths of one row sharing a number): both paths of pass m carry data-step="m",
  // 1…9, so the film can stitch it pass by pass; no g carries a step. 17 path[data-step] in all.
  //   NP.bagh(cx, cy, {size: 96, pitch: 10, float: 7.5, tones: [h, v], ground, seed}) -> SVG string
  NP.bagh = function (cx, cy, o = {}) {
    const S = o.size ?? 96, A = S / 2, pitch = o.pitch ?? 10, t = (o.float ?? 7.5) / 2;
    const valley = pitch - 2 * t, d = (valley / 2) * Math.SQRT2;   // a float ends valley/2 short of a diagonal
    const ground = o.ground ?? NP.C.baghGround, [toneH, toneV] = o.tones ?? [NP.C.baghFloss, '#e6b254'];
    const seed = o.seed ?? NP.SEED;
    // one band, its centre line c (> 0) from the centre, in (u along it, v across it); its ends on the outline
    // |u| + |v| = A or on the diagonal |u| = |v| - d, whichever is nearer
    const band = (c) => {
      const e = (v) => Math.min(A - v, v - d), vs = (A + d) / 2, v0 = c - t, v1 = c + t;
      const at = [v0, ...(vs > v0 && vs < v1 ? [vs] : []), v1];
      return [...at.map((v) => [e(v), v]), ...at.slice().reverse().map((v) => [-e(v), v])];
    };
    const poly = (pts) => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L') + ' Z';
    let passes = '';
    for (let m = 1; m <= 9; m++) {
      const kk = m - 5, c = Math.abs(kk) * pitch, sg = Math.sign(kk);
      let inner;
      if (kk === 0) {
        const s = pitch - t - valley;   // the centre float, square, a valley from the four innermost bands
        inner = `<path class="h" data-step="${m}" d="${poly([[cx - s, cy - s], [cx + s, cy - s], [cx + s, cy + s], [cx - s, cy + s]])}" fill="${toneH}"/>`;
      } else {
        const b = band(c);
        const hRow = b.map(([u, v]) => [cx + u, cy + sg * v]);   // top lozenge (kk < 0) or bottom (kk > 0)
        const vCol = b.map(([u, v]) => [cx + sg * v, cy + u]);   // left lozenge (kk < 0) or right (kk > 0)
        inner = `<path class="h" data-step="${m}" d="${poly(hRow)}" fill="${toneH}"/><path class="v" data-step="${m}" d="${poly(vCol)}" fill="${toneV}"/>`;
      }
      passes += `<g class="pass">${inner}</g>`;   // the step is on the paths (PRODUCTION, Engine hooks), never on the g
    }
    return `<defs>${NP.tooth('bagh-tooth', seed + 21)}${NP.tooth('bagh-floss', seed + 23, { streak: 0 })}</defs>` +
      `<path id="bagh-ground" d="M${f(cx)} ${f(cy - A)} L${f(cx + A)} ${f(cy)} L${f(cx)} ${f(cy + A)} L${f(cx - A)} ${f(cy)} Z" fill="${ground}" filter="url(#bagh-tooth)"/>` +
      `<g id="bagh-rows" filter="url(#bagh-floss)">${passes}</g>`;
  };

  // ---------------------------------------------------------------- the Jaggo gaagar
  // Darned in floss as a phulkari motif, in the suite's textile hand (finisher round 1, review C1: the flat drawing read
  // as a stock pot-with-diyas icon). A Punjabi brass gaagar seen from the front and a little above (a horizontal circle
  // is an ellipse, ry = 0.14 rx): a ring foot, a round, squat belly (208 px wide when h is 220), a shoulder, a short neck
  // and a flared, rolled lip. Under the floss, path.gaagar-body is the pot's ground in a darker brass, held 1.2 px inside
  // the outline, so the float ends make the edge and the valleys between the floats read as the ground between rows of
  // darning. On it: (1) the belly in horizontal brass floats 6 px thick on a 9 px pitch (counted at the front of the
  // pot), each row following the belly's own ellipse, broken by picks into floats about 24 px long and offset by half a
  // float from row to row, clipped to the silhouette; (2) the neck and the foot band in vertical floats, lighter, so the
  // light changes between them (AD20); (3) the two engraved bands of the brass as rows of counted two-float chevrons in
  // the engraving colour; (4) the lip in two rows of horizontal floats, under a flat rim. On the rim, five dough diyas
  // as a Jaggo gaagar carries them: three on its front, two behind them 11 px higher at 0.85×, between and partly
  // behind the front flames; each diya a small darned saucer (two dough floats round its bowl and its oil), each flame
  // three or four satin floats of kesri laid from the wick to the tip with one cream core float, leaning a little from
  // the card's rng. Flat floss tones with the card's tooth inside (NP.tooth, streak 0); no glow, shading or highlight.
  // Film hook: g.gaagar holds path.gaagar-body, the floss and five g.diya[data-diya="1…5"] (back to front), each with
  // its path.flame and path.core, so the engine can flicker the flames alone.
  //   NP.gaagar(cx, base, {h: 220, brass, lit, engrave, under, dough, oil, flame, core, id, seed}) -> SVG string;
  //   base = the y of the foot at its sides (the foot's front curve dips 5 px below it); the flames reach about
  //   1.15 h above it.
  NP.gaagar = function (cx, base, o = {}) {
    const H = o.h ?? 220, k = H / 220, T = 0.14;
    const brass = o.brass ?? '#b0843a', lit = o.lit ?? '#d1a352', engrave = o.engrave ?? '#5f3f13';
    const under = o.under ?? mix(brass, engrave, 0.38);
    const dough = o.dough ?? '#e0c38f', oil = o.oil ?? '#b8955c';
    const flame = o.flame ?? NP.C.kesri, core = o.core ?? '#fbe3a4';
    const id = o.id ?? 'gaagar', rnd = C.rng((o.seed ?? NP.SEED) + 41);
    const FW = 6, PITCH = 9, PICK = 1.5, FL = 38;   // float width, row pitch, pick, float length (along the row)
    const X = (dx) => f(cx + dx * k), Y = (dy) => f(base - dy * k), P = (dx, dy) => `${X(dx)} ${Y(dy)}`;
    // the left half of the silhouette from the foot to the rim, as [end] and [cmd, ...controls, end] in (dx, dy) with
    // dx the distance from the axis and dy the height above the foot
    const SIL = [[34, 0], ['L', 31, 12],                  // the ring foot
      ['C', 64, 13, 104, 40, 104, 82],      // the lower belly, out to its widest
      ['C', 104, 124, 78, 148, 54, 157],    // up to the shoulder
      ['C', 45, 160, 39, 166, 38, 174],     // into the neck
      ['L', 37, 186],
      ['C', 38, 195, 48, 201, 60, 204],     // the lip flares
      ['C', 64, 206, 64, 212, 60, 214]];    // and rolls over
    const RIM = 214, R = 60, FOOT = 12, SHOULDER = 157, LIP = 186;
    const ends = SIL.map((s) => s.slice(-2));
    let d = `M${P(-ends[0][0], ends[0][1])}`;
    for (const [c, ...v] of SIL.slice(1)) {
      const pts = []; for (let i = 0; i < v.length; i += 2) pts.push(P(-v[i], v[i + 1]));
      d += ` ${c}${pts.join(' ')}`;
    }
    d += ` A${f(R * k)} ${f(R * T * k)} 0 0 1 ${P(R, RIM)}`;   // across the back of the rim
    for (let i = SIL.length - 1; i >= 1; i--) {                  // down the right side, each segment reversed
      const [c, ...v] = SIL[i], e = ends[i - 1];
      d += c === 'C' ? ` C${P(v[2], v[3])} ${P(v[0], v[1])} ${P(e[0], e[1])}` : ` L${P(e[0], e[1])}`;
    }
    d += ` A${f(34 * k)} ${f(34 * T * k)} 0 0 1 ${P(-34, 0)} Z`;   // and round the front of the foot
    // the silhouette's radius at height dy, from a table of the curve
    const tab = [];
    { let p0 = ends[0];
      for (const [c, ...v] of SIL.slice(1)) {
        const p3 = v.slice(-2), [x1, y1, x2, y2] = c === 'C' ? v : [p0[0], p0[1], p3[0], p3[1]];
        for (let i = 0; i <= 200; i++) {
          const t = i / 200, u = 1 - t, b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
          tab.push([b[0] * p0[1] + b[1] * y1 + b[2] * y2 + b[3] * p3[1], b[0] * p0[0] + b[1] * x1 + b[2] * x2 + b[3] * p3[0]]);
        }
        p0 = p3;
      } }
    const rad = (dy) => {
      for (let i = 1; i < tab.length; i++) {
        const [y0, x0] = tab[i - 1], [y1, x1] = tab[i];
        if (dy >= y0 && dy <= y1) return y1 === y0 ? x1 : x0 + (x1 - x0) * (dy - y0) / (y1 - y0);
      }
      return dy < tab[0][0] ? tab[0][1] : tab[tab.length - 1][1];
    };
    // a point on the pot's surface: angle phi round it (pi/2 = the nearest point), height dy, radius r
    const S3 = (phi, dy, r) => [r * Math.cos(phi), dy - T * r * Math.sin(phi)];   // (dx, apparent dy)
    const app = (dy) => dy - T * (rad(dy) + 3);   // the apparent height of a row's front, its arc 3 px outside
    const solve = (a, lo, hi) => { for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (app(m) < a) lo = m; else hi = m; } return (lo + hi) / 2; };
    const jit = (c, s) => mix(c, rnd() < 0.5 ? '#f4d79a' : engrave, rnd() * s);
    // a row of horizontal floats at height dy: elliptic arcs broken by picks; each row's picks a third of a float on
    // from the row below, so they climb in diagonals as a phulkari's do
    const row = (dy, shift) => {
      const r = rad(dy) + 3, L = FL + PICK, dphi = L / r, half = PICK / 2 / r;
      let s = '';
      for (let j = -12; j <= 12; j++) {
        const c0 = Math.PI / 2 + (j + shift) * dphi;   // a pick's centre
        const a0 = Math.max(0, c0 + half), a1 = Math.min(Math.PI, c0 + dphi - half);
        if (a1 <= a0 + 1e-3) continue;
        const [x0, y0] = S3(a0, dy, r), [x1, y1] = S3(a1, dy, r);
        s += `M${P(x0, y0)} A${f(r * k)} ${f(r * T * k)} 0 0 1 ${P(x1, y1)}`;
      }
      return s;
    };
    // a column of vertical floats between heights y0 and y1 at angle phi, its width a share of the angular pitch
    const column = (phi, w, y0, y1) => {
      const L = [], Rr = [];
      for (let i = 0; i <= 8; i++) {
        const dy = y0 + (y1 - y0) * i / 8, r = rad(dy);
        const a = Math.max(0, phi - w), b = Math.min(Math.PI, phi + w);
        L.push(S3(b, dy, r)); Rr.push(S3(a, dy, r));
      }
      return 'M' + [...L, ...Rr.reverse()].map(([x, y]) => P(x, y)).join(' L') + ' Z';
    };
    const columns = (y0, y1, rRef) => {
      const dphi = PITCH / rRef, w = dphi * FW / PITCH / 2;
      let s = '';
      for (let j = -9; j <= 9; j++) { const phi = Math.PI / 2 + j * dphi; if (phi + w > 0 && phi - w < Math.PI) s += column(phi, w, y0, y1); }
      return s;
    };
    // the belly: rows counted down from the shoulder at a 9 px pitch at the front, two of them each time given to a
    // band of chevrons (just under the shoulder and on the lower belly, where the brass was engraved)
    const top = app(SHOULDER) - FW;   // the top row's front, a valley under the neck floats
    let bellySvg = '', chevSvg = '';
    for (let j = 0; j <= 15; j++) {
      const a = top - j * PITCH;
      if (j === 1 || j === 10) {   // a chevron band in place of rows j and j + 1
        const dy = solve(a - PITCH / 2, FOOT + 1.1, SHOULDER), r = rad(dy) + 3;
        const w = 5, hc = 5, step = 15, dphi = step / r;
        for (let i = -12; i <= 12; i++) {
          const phi = Math.PI / 2 + (i + 0.5) * dphi;
          if (phi < 0.3 || phi > Math.PI - 0.3) continue;
          const pt = (s, n) => { const [x, y] = S3(phi - s / r, dy, r); return P(x, y + n); };
          chevSvg += `M${pt(-w, hc)} L${pt(0, -hc)} M${pt(0, -hc)} L${pt(w, hc)}`;
        }
        j++;
        continue;
      }
      const dy = solve(a, FOOT + 1.1, SHOULDER);
      bellySvg += `<path d="${row(dy, ((15 - j) % 3) / 3)}" stroke="${jit(brass, 0.05)}"/>`;
    }
    // the lip: three rows under the rim, counted down from its front edge
    let lipSvg = '';
    const rimFront = RIM - T * R;
    for (let i = 0; i < 3; i++) {
      const dy = solve(rimFront - 3.5 - FW / 2 - i * PITCH, LIP - 2, RIM);
      lipSvg += `<path d="${row(dy, ((2 - i) % 3) / 3 + 1 / 6)}" stroke="${jit(brass, 0.05)}"/>`;
    }
    const neckSvg = columns(SHOULDER + 0.5, LIP - 6, 42), footSvg = columns(0.6, FOOT - 0.6, 33);
    // the region above the foot band's front (the belly passes behind the foot)
    const above = `M${P(-140, FOOT - 0.3)} L${P(-rad(FOOT) - 2, FOOT - 0.3)} A${f((rad(FOOT) + 2) * k)} ${f((rad(FOOT) + 2) * T * k)} 0 0 0 ${P(rad(FOOT) + 2, FOOT - 0.3)} L${P(140, FOOT - 0.3)} L${P(140, 300)} L${P(-140, 300)} Z`;
    // the rim's top face, the mouth inside it
    const ell = (cy, r) => `M${P(-r, cy)} A${f(r * k)} ${f(r * T * k)} 0 1 0 ${P(r, cy)} A${f(r * k)} ${f(r * T * k)} 0 1 0 ${P(-r, cy)} Z`;
    // a diya: a darned dough saucer seated at (dx, dy) (its rim's centre line), its flame in satin floats from the
    // wick to the tip with a cream core float
    const lamp = (n, dx, dy, s, floats) => {
      const w = 15 * s, ry = w * T * 1.3, db = 9.5 * s, fh = 36 * s, fw = 6 * s, lean = (rnd() - 0.5) * 4 * s;
      const by = dy + 1.2 * s;   // the wick, at the oil's centre
      const N = 16, us = Array.from({ length: N + 1 }, (_, i) => -1 + 2 * i / N);
      const dBowl = (u) => db * Math.pow(Math.max(0, 1 - u * u), 0.75), dRim = (u) => ry * Math.sqrt(Math.max(0, 1 - u * u));
      const outline = (fn) => us.map((u) => [dx + w * u, dy - fn(u)]);
      const shape = (a, b) => 'M' + [...outline(a), ...outline(b).reverse()].map(([x, y]) => P(x, y)).join(' L') + ' Z';
      // the bowl's ground, then two dough floats round its front (the lower one a little darker), a valley between
      const bowl = shape(dBowl, () => 0);
      const mid = (u) => (dRim(u) + 0.6 * s + dBowl(u)) / 2, v = 0.5 * s;
      const f1 = shape((u) => dRim(u) + 0.6 * s, (u) => Math.max(dRim(u) + 0.6 * s, mid(u) - v));
      const f2 = shape((u) => Math.min(dBowl(u), mid(u) + v), dBowl);
      const rim = `M${P(dx - w, dy)} A${f(w * k)} ${f(ry * k)} 0 0 1 ${P(dx + w, dy)} A${f(w * k)} ${f(ry * k)} 0 0 1 ${P(dx - w, dy)} Z`;
      const oilD = `M${P(dx - w * 0.74, dy)} A${f(w * 0.74 * k)} ${f(ry * 0.74 * k)} 0 0 1 ${P(dx + w * 0.74, dy)} A${f(w * 0.74 * k)} ${f(ry * 0.74 * k)} 0 0 1 ${P(dx - w * 0.74, dy)} Z`;
      // the flame: a half-width profile, round at the wick and pointed at the tip, leaning toward the tip
      const prof = (u) => Math.pow(u, 0.45) * Math.pow(1 - u, 0.9) / 0.4235;
      const cl = (u) => dx + lean * u * u;
      const lens = (a, b, u0, u1, own) => {   // a float over the share a…b of the width, from u0 to u1
        const L = [], Rr = [];
        for (let i = 0; i <= 16; i++) {
          const q = i / 16, u = u0 + (u1 - u0) * q, hw = fw * (own ? prof(q) * own : prof(u)), c = cl(u);
          L.push([c - hw + 2 * hw * a, by + fh * u]); Rr.push([c - hw + 2 * hw * b, by + fh * u]);
        }
        return 'M' + [...L, ...Rr.reverse()].map(([x, y]) => P(x, y)).join(' L') + ' Z';
      };
      let fl = '';
      const g = 0.055;
      for (let i = 0; i < floats; i++) fl += lens(i / floats + (i ? g : 0), (i + 1) / floats - (i < floats - 1 ? g : 0), 0, 1);
      const coreD = lens(0, 1, 0.03, 0.55, 0.36);
      return `<g class="diya" data-diya="${n}">` +
        `<path class="saucer" d="${bowl}" fill="${mix(dough, engrave, 0.5)}"/>` +
        `<path d="${f1}" fill="${dough}"/><path d="${f2}" fill="${mix(dough, engrave, 0.2)}"/>` +
        `<path d="${rim}" fill="${dough}"/><path d="${oilD}" fill="${oil}"/>` +
        `<path class="flame" d="${fl}" fill="${flame}"/><path class="core" d="${coreD}" fill="${core}"/></g>`;
    };
    // on a ring of radius 50 on the rim: two behind at x ±19 (0.85×), three in front at x 0 and ±38
    const ring = 50, seat = (dx, front) => RIM + (front ? -1 : 1) * T * Math.sqrt(ring * ring - dx * dx);
    const lamps = lamp(1, -19, seat(-19, false), 0.85, 3) + lamp(2, 19, seat(19, false), 0.85, 3) +
      lamp(3, -38, seat(-38, true), 0.94, 4) + lamp(4, 38, seat(38, true), 0.94, 4) + lamp(5, 0, seat(0, true), 1, 4);
    return `<defs>${NP.tooth(id + '-tooth', (o.seed ?? NP.SEED) + 31, { streak: 0 })}` +
      `<clipPath id="${id}-clip"><path d="${d}"/></clipPath>` +
      `<clipPath id="${id}-above"><path d="${above}"/></clipPath>` +
      `<mask id="${id}-in" maskUnits="userSpaceOnUse" x="0" y="0" width="${NP.W}" height="${NP.H}">` +
      `<path d="${d}" fill="#fff" stroke="#000" stroke-width="${f(2.4 * k)}"/></mask></defs>` +
      `<g class="gaagar" filter="url(#${id}-tooth)">` +
      `<path class="gaagar-body" d="${d}" fill="${under}" mask="url(#${id}-in)"/>` +
      `<g clip-path="url(#${id}-clip)" fill="none" stroke-linecap="butt">` +
      `<g clip-path="url(#${id}-above)" stroke-width="${f(FW * k)}">${bellySvg}</g>` +
      `<path d="${chevSvg}" stroke="${engrave}" stroke-width="${f(3.4 * k)}"/>` +
      `<path d="${neckSvg}" fill="${lit}" stroke="none"/><path d="${footSvg}" fill="${lit}" stroke="none"/>` +
      `<g stroke-width="${f(FW * k)}">${lipSvg}</g></g>` +
      `<path d="${ell(RIM, R)} ${ell(RIM, 47)}" fill="${lit}" fill-rule="evenodd"/><path d="${ell(RIM, 47)}" fill="${engrave}"/>` +
      lamps + `</g>`;
  };

  g.NP = NP;
})(typeof window !== 'undefined' ? window : globalThis);

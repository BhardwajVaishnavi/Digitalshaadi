/* Lal Mejhe (S03): the shared hand of the suite.
 * A floor drawing in rice paste, made with one finger: every mark is a single stroke with a tapered entry where the
 * finger lands and a pooled dot where it lifts. All five cards draw their alpana, the prajapati and their motifs with
 * these functions, so the suite is one hand on five floors. Needs studio/lib/craft.js first. Everything is seeded
 * (Craft.rng): a card renders the same every time and in every frame of the film.
 *
 *   LM.GRID, LM.TYPE, LM.STROKE, LM.PAL        the suite's numbers: grid, type ladder, stroke family, colours per card
 *   LM.floor({ground, seed, veins, ...})       #bg layer content: flat oxide, grain, trowel arcs (+ marble veins), the
 *                                              black-oxide skirting (64 px) and its 2 px fillet
 *   LM.spline(points, {closed})                a smooth centreline through points (centripetal Catmull-Rom)
 *   LM.bezier(p0, p1, p2, p3) / LM.arc(...)    centreline helpers;  LM.polar(r, deg) a point on the prajapati's grid
 *   LM.stroke(points, opts)                    one finger stroke as a filled outline path: width 9–14 px wandering
 *                                              slowly, a 30 px tapered entry, a pool 1.4x the width at the lift
 *   LM.drawing({seed})                         collects strokes in drawing order; .svg() writes one <path> per stroke
 *                                              with data-step="1", "2", … (the film draws the alpana on in this order)
 *   LM.defs(prefix, {seed})                    the paste's grit filter (ids are document-global: one prefix per svg)
 *   motifs (draw into a drawing): LM.paddyEar (ripe: a bowing head), LM.tendril, LM.creeper, LM.vine (a
 *                                              creeper with its ears, leaves and curls in drawing order), LM.grain,
 *                                              LM.shankha (a conch), LM.fish (wing scale), LM.machh (floor
 *                                              scale), LM.betelLeaf, LM.leaf (a henna leaf: one loop stroke),
 *   LM.prajapati(dr, {cx, cy, fill})           the butterfly, 300 x 210, built on a polar grid and mirrored exactly;
 *                                              fill: 'paddy' | 'fishBetel' | 'creeper' | 'conch' | 'fishPair' | fn
 *   LM.prajapatiSVG({fill, paste, ...})        the butterfly as a ready inline <svg> (the wedding's connector)
 *
 * Never use Craft's `ink` filter here: the floor, the skirting and the fillet stay crisp; the hand is in the strokes.
 */
(function (g) {
  const C = g.Craft;
  const LM = {};
  const f1 = (n) => +(+n).toFixed(1);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const rad = (d) => (d * Math.PI) / 180;

  LM.W = 1080; LM.H = 1920; LM.SEED = 23;
  // 12 columns of 78 px between 72 px margins; the alpana keeps to x 0–228 (columns 1–2), so the text is centred in
  // the bare floor on x 618 (.tx{left:156px;right:0}). The skirting is 64 px at the foot with a 2 px fillet above it.
  LM.GRID = { margin: 72, cols: 12, col: 78, band: 228, axis: 618, safeTop: 144, safeBottom: 1700,
    skirting: 64, fillet: 2, floorBottom: 1854 };
  // One ladder of four sizes: names / headline 130, Galada display and function-card names 100,
  // Bengali lines and the date 44, English details 40.
  LM.TYPE = { hero: 130, display: 100, line: 44, detail: 40 };
  // The stroke family: every stroke 9–14 px, a 30 px tapered entry, a pool 1.4x the width, paste at 92%.
  LM.STROKE = { min: 9, max: 14, taper: 30, pool: 1.4, opacity: 0.92,
    job: { stem: [12, 13.6], stalk: [10, 11.5], grain: [9.2, 10.6], wing: [11, 12.6], fine: [9.2, 10.2] } };
  LM.PAL = {
    wedding: { ground: '#8b2a1e', ink: '#f7efe2', paste: '#f7efe2', accent: '#f0cf7a', skirting: '#1d1b19' },
    haldi: { ground: '#d29a38', ink: '#1f3a22', paste: '#f7efe2', accent: '#8b2a1e', leaf: '#3d6b35', skirting: '#1d1b19' },
    mehendi: { ground: '#34523c', ink: '#f5eedf', paste: '#f5eedf', accent: '#f0cf7a', skirting: '#1d1b19' },
    sangeet: { ground: '#1d2b25', ink: '#efe7d7', paste: '#efe7d7', accent: '#d9b866', skirting: '#1d1b19' },
    reception: { ground: '#f1eee8', ink: '#3a1512', paste: '#a3271c', accent: '#a3271c', skirting: '#1d1b19', vein: '#b8b0a3' },
  };

  // ------------------------------------------------------------------ centrelines
  // Centripetal Catmull-Rom through the points, sampled about every `step` px. Open curves extend their ends linearly.
  LM.spline = function (pts, { closed = false, step = 1.5 } = {}) {
    const P = pts.map((p) => [p[0], p[1]]), n = P.length;
    if (n < 2) return P;
    const get = (i) => {
      if (closed) return P[((i % n) + n) % n];
      if (i < 0) return [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]];
      if (i >= n) return [2 * P[n - 1][0] - P[n - 2][0], 2 * P[n - 1][1] - P[n - 2][1]];
      return P[i];
    };
    const out = [], segs = closed ? n : n - 1;
    const kn = (a, b) => Math.pow(Math.max(1e-6, dist(a, b)), 0.5);
    for (let i = 0; i < segs; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      const t0 = 0, t1 = t0 + kn(p0, p1), t2 = t1 + kn(p1, p2), t3 = t2 + kn(p2, p3);
      const m = Math.max(2, Math.ceil(dist(p1, p2) / step));
      for (let k = 0; k < m; k++) {
        const t = t1 + ((t2 - t1) * k) / m;
        const L = (a, b, ta, tb) => [((tb - t) * a[0] + (t - ta) * b[0]) / (tb - ta), ((tb - t) * a[1] + (t - ta) * b[1]) / (tb - ta)];
        const A1 = L(p0, p1, t0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
        const B1 = L(A1, A2, t0, t2), B2 = L(A2, A3, t1, t3);
        out.push(L(B1, B2, t1, t2));
      }
    }
    out.push(closed ? [...P[0]] : [...P[n - 1]]);
    return out;
  };
  LM.bezier = (p0, p1, p2, p3, n = 48) => {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      out.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
    }
    return out;
  };
  // an arc of a circle, angles in degrees (screen: 0 = right, 90 = down)
  LM.arc = (cx, cy, r, a0, a1, n = 48) => Array.from({ length: n + 1 }, (_, i) => {
    const a = rad(lerp(a0, a1, i / n));
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
  // The prajapati's polar grid: r from the body's centre, deg measured from straight up, positive towards the left wing.
  LM.polar = (r, deg, cx = 0, cy = 0) => [cx - r * Math.sin(rad(deg)), cy - r * Math.cos(rad(deg))];
  LM.mirror = (pts, cx = 0) => pts.map(([x, y]) => [2 * cx - x, y]);
  LM.move = (pts, dx, dy) => pts.map(([x, y]) => [x + dx, y + dy]);
  LM.rotate = (pts, deg, cx = 0, cy = 0) => {
    const c = Math.cos(rad(deg)), s = Math.sin(rad(deg));
    return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
  };

  // even spacing along the curve
  function resample(pts, step) {
    const S = [0];
    for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + dist(pts[i - 1], pts[i]));
    const L = S[S.length - 1], out = [];
    const n = Math.max(2, Math.round(L / step));
    let j = 0;
    for (let k = 0; k <= n; k++) {
      const s = (L * k) / n;
      while (j < S.length - 2 && S[j + 1] < s) j++;
      const seg = S[j + 1] - S[j] || 1;
      const t = clamp((s - S[j]) / seg, 0, 1);
      out.push([lerp(pts[j][0], pts[j + 1][0], t), lerp(pts[j][1], pts[j + 1][1], t)]);
    }
    return out;
  }
  function normals(P) {
    const n = P.length, N = [];
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 2)], b = P[Math.min(n - 1, i + 2)];
      const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
      N.push([-ty / l, tx / l]);
    }
    return N;
  }
  LM.length = (pts) => pts.reduce((s, p, i) => (i ? s + dist(pts[i - 1], p) : 0), 0);
  // point and heading (degrees) at arc length s along a polyline
  LM.at = function (pts, s) {
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const d = dist(pts[i - 1], pts[i]);
      if (acc + d >= s || i === pts.length - 1) {
        const t = d ? clamp((s - acc) / d, 0, 1) : 0;
        const a = pts[Math.max(0, i - 3)], b = pts[Math.min(pts.length - 1, i + 2)];
        return { x: lerp(pts[i - 1][0], pts[i][0], t), y: lerp(pts[i - 1][1], pts[i][1], t),
          deg: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI };
      }
      acc += d;
    }
    return { x: pts[0][0], y: pts[0][1], deg: 0 };
  };
  // part of a polyline between arc lengths s0 and s1
  LM.slice = function (pts, s0, s1) {
    const out = [];
    let acc = 0;
    for (let i = 0; i < pts.length; i++) {
      if (i) acc += dist(pts[i - 1], pts[i]);
      if (acc >= s0 && acc <= s1) out.push(pts[i]);
    }
    const a = LM.at(pts, s0), b = LM.at(pts, s1);
    return [[a.x, a.y], ...out, [b.x, b.y]];
  };

  // ------------------------------------------------------------------ the finger stroke
  // pts: the centreline, drawn from pts[0] (where the finger lands) to the last point (where it lifts).
  // opts: w (base width) or job ('stem' | 'stalk' | 'grain' | 'wing' | 'fine') or wMin/wMax; taper (px, default 30,
  // seeded ±13%); pool (x width, default 1.4); drift (px of sideways lift, default ±1.5); rnd (a Craft.rng).
  LM.stroke = function (pts, o = {}) {
    const rnd = o.rnd || C.rng(o.seed ?? LM.SEED);
    const S0 = LM.STROKE;
    const [wMin, wMax] = o.job ? S0.job[o.job] : [o.wMin ?? 10.5, o.wMax ?? 13];
    // widthSeed: two strokes that share it share their width and its wander (the mirrored wings of the prajapati),
    // so they differ only in their own taper, pool and lift
    const wr = o.widthSeed != null ? C.rng(o.widthSeed) : rnd;
    const w0 = o.w ?? lerp(wMin, wMax, wr());
    const ph1 = wr() * 6.283, ph2 = wr() * 6.283, l1 = lerp(70, 140, wr()), l2 = lerp(25, 45, wr());
    const taperLen = (o.taper ?? S0.taper) * lerp(0.87, 1.13, rnd());
    const poolK = o.pool ?? S0.pool;
    const drift = (o.drift ?? 1.5) * (rnd() * 2 - 1);
    let P = resample(pts, 1.6);
    const n = P.length, S = [0];
    for (let i = 1; i < n; i++) S.push(S[i - 1] + dist(P[i - 1], P[i]));
    const L = S[n - 1];
    // the finger slows in a bend and leaves more paste there: up to +7% width where the radius is 30 px or less
    const K = P.map((p, i) => {
      const a = P[Math.max(0, i - 4)], b = P[Math.min(n - 1, i + 4)];
      const a1 = Math.atan2(p[1] - a[1], p[0] - a[0]), a2 = Math.atan2(b[1] - p[1], b[0] - p[0]);
      let da = Math.abs(a2 - a1); if (da > Math.PI) da = 2 * Math.PI - da;
      const ds = dist(a, p) + dist(p, b);
      return ds ? da / (ds / 2) : 0;
    });
    const wAt = (s, i) => clamp(w0 * (1 + 0.09 * Math.sin((s / l1) * 6.283 + ph1) + 0.04 * Math.sin((s / l2) * 6.283 + ph2) +
      0.07 * smooth((i == null ? 0 : K[i]) * 30)), S0.min, S0.max);
    // the paste's edge: each side wanders on its own by a fraction of a pixel (seeded value noise, 9 and 23 px)
    const noise = (lam, amp) => {
      const m = Math.ceil(L / lam) + 2, v = Array.from({ length: m }, () => (rnd() * 2 - 1) * amp);
      return (s) => { const x = s / lam, i = Math.floor(x), t = smooth(x - i); return lerp(v[i], v[i + 1], t); };
    };
    const eA1 = noise(9, 0.32), eA2 = noise(23, 0.45), eB1 = noise(9, 0.32), eB2 = noise(23, 0.45);
    // the lift drifts: the last 16 px lean sideways by up to 1.5 px
    const N0 = normals(P);
    P = P.map((p, i) => { const k = smooth((S[i] - (L - 16)) / 16) * drift; return [p[0] + N0[i][0] * k, p[1] + N0[i][1] * k]; });
    const N = normals(P);
    const taper = Math.min(taperLen, L * (o.taperShare ?? 0.8));
    const rPool = (poolK * wAt(L, n - 1)) / 2;
    const nib = o.nib ?? 0.3;     // the finger lands: the entry starts at 30% of the width, not at a needle point
    let H;
    if (o.tear) {
      // a grain: the two sides run straight from the landing point to meet the pool's disc on its tangents
      const R = rPool, st = L - (R * R) / L, ht = R * Math.sqrt(Math.max(0, 1 - (R * R) / (L * L))), h0 = 1.1;
      H = S.map((s) => (s < st ? h0 + (ht - h0) * (s / st) : Math.sqrt(Math.max(0, R * R - (L - s) * (L - s)))));
    } else {
      H = S.map((s, i) => {
        let h = wAt(s, i) / 2;
        if (taper > 0 && s < taper) { const t = s / taper; h *= nib + (1 - nib) * (1 - Math.pow(1 - t, 1.8)); }
        // the pool: a disc of rPool on the lift point, joined to the line by a soft fillet of paste
        const dd = L - s, near = smooth((s - (L - rPool - 9)) / 9);
        if (near > 0) {
          const hc = dd < rPool ? Math.sqrt(rPool * rPool - dd * dd) : 0;
          const k = 2.6, sm = (h + hc + Math.sqrt((h - hc) * (h - hc) + k * k)) / 2;
          h = h + (Math.max(h, sm) - h) * near;
        }
        return h;
      });
    }
    H[n - 1] = Math.max(H[n - 1], rPool);
    const A = [], B = [];
    for (let i = 0; i < n; i++) {
      // the edge noise fades out over the entry's first 6 px and into the pool
      const s = S[i], fade = smooth(s / 6) * (1 - smooth((s - (L - rPool - 10)) / 8)) * (o.tear ? 0.4 : 1);
      let ha = Math.max(0.4, H[i] + (eA1(s) + eA2(s)) * fade), hb = Math.max(0.4, H[i] + (eB1(s) + eB2(s)) * fade);
      // outside the entry and the pool the line keeps to the family's 9–14 px, edge wander included
      if (!o.tear && s > taper && s < L - rPool - 10) {
        const tot = ha + hb, k = tot > S0.max ? (tot - S0.max) / 2 : tot < S0.min ? (tot - S0.min) / 2 : 0;
        ha -= k; hb -= k;
      }
      A.push([P[i][0] + N[i][0] * ha, P[i][1] + N[i][1] * ha]);
      B.push([P[i][0] - N[i][0] * hb, P[i][1] - N[i][1] * hb]);
    }
    const pt = (p) => `${f1(p[0])} ${f1(p[1])}`;
    const rEnd = Math.max(0.3, dist(A[n - 1], B[n - 1]) / 2), rBeg = Math.max(0.3, dist(A[0], B[0]) / 2);
    let d = `M${pt(A[0])}`;
    for (let i = 1; i < n; i++) d += `L${pt(A[i])}`;
    d += `A${f1(rEnd)} ${f1(rEnd)} 0 0 0 ${pt(B[n - 1])}`;
    for (let i = n - 2; i >= 0; i--) d += `L${pt(B[i])}`;
    d += `A${f1(rBeg)} ${f1(rBeg)} 0 0 0 ${pt(A[0])}Z`;
    return { d, length: L, w: w0, end: P[n - 1], start: P[0], pool: rPool };
  };

  // ------------------------------------------------------------------ a drawing: strokes in the order drawn
  LM.drawing = function ({ seed = LM.SEED } = {}) {
    const rnd = C.rng(seed);
    const strokes = [];
    const dr = {
      rnd, strokes,
      // add one stroke; returns its info (start, end, pool...). o.fill overrides the paste colour for this stroke.
      add(pts, o = {}) {
        const s = LM.stroke(pts, { ...o, rnd });
        strokes.push({ ...s, step: o.step ?? strokes.length + 1, fill: o.fill || null, tag: o.tag || null });
        return s;
      },
      // one <path> per stroke, data-step in drawing order; per-path opacity so overlapping paste reads denser
      svg({ fill = LM.PAL.wedding.paste, opacity = LM.STROKE.opacity, from = 0 } = {}) {
        return strokes.slice(from).map((s) => `<path d="${s.d}" data-step="${s.step}"${s.tag ? ` data-motif="${s.tag}"` : ''} fill="${s.fill || fill}" fill-opacity="${opacity}"/>`).join('');
      },
    };
    return dr;
  };

  // The paste's grit and body. Dried rice paste loses a few specks (about 2–3% of the stroke area) and lies a little
  // thicker in some places than others: a slow mottle moves its opacity by about ±4%.
  LM.defs = (prefix, { seed = LM.SEED, grit = 1.6, body = 0.08 } = {}) =>
    `<filter id="${prefix}-grit" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed}" result="n"/>` +
    `<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${-grit} ${f1(1 + grit * 0.62)}" result="keep"/>` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${seed + 3}" result="m"/>` +
    `<feColorMatrix in="m" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${body * 2} ${f1(1 - body * 1.5)}" result="thick"/>` +
    `<feComposite in="keep" in2="thick" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="mask"/>` +
    `<feComposite in="SourceGraphic" in2="mask" operator="in"/></filter>`;

  // ------------------------------------------------------------------ the floor
  // Flat oxide with 3.5% grain (the film's grain) and faint trowel arcs at 2%; veins for marble only. `mottle` (off by
  // default) would add a slow cloudiness: the slate asks for flat colour, so leave it at 0.
  // The grain is clipped to the floor's own alpha, so the film's layer export carries no stray noise.
  LM.floor = function ({ ground, seed = LM.SEED, grain = 0.035, arcs = 0.02, mottle = 0, veins = false, vein = '#b8b0a3',
    skirting = '#1d1b19', fillet = null } = {}) {
    const rnd = C.rng(seed + 101), G = LM.GRID, top = LM.H - G.skirting;
    const fil = fillet || '#f7efe2';
    let s = `<defs><filter id="bg-floor" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="3 0 0 0 -1  3 0 0 0 -1  3 0 0 0 -1  0 0 0 0 ${grain}" result="speck"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="3" seed="${seed + 7}" result="m"/>` +
      `<feColorMatrix in="m" type="matrix" values="2.4 0 0 0 -0.7  2.4 0 0 0 -0.7  2.4 0 0 0 -0.7  0 0 0 0 ${mottle}" result="mottle"/>` +
      `<feMerge result="all"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="speck"/></feMerge>` +
      `<feComposite in="all" in2="SourceAlpha" operator="in"/></filter>` +
      `<filter id="bg-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>` +
      (veins ? `<filter id="bg-vein" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="0.7"/></filter>` : '') +
      `</defs>`;
    s += `<g filter="url(#bg-floor)"><rect width="${LM.W}" height="${top}" fill="${ground}"/>` +
      `<rect y="${top}" width="${LM.W}" height="${G.skirting}" fill="${skirting}"/></g>`;
    // trowel arcs: the mason polishes the oxide in short overlapping sweeps from where he kneels, so the floor carries
    // fans of short arcs a shade lighter, felt rather than seen
    let a = '';
    for (let i = 0; i < 7; i++) {
      const cx = lerp(-60, 1140, rnd()), cy = lerp(80, top - 60, rnd()), r0 = lerp(260, 420, rnd()), a0 = lerp(0, 360, rnd());
      for (let j = 0; j < 4; j++) {
        const r = r0 + j * lerp(34, 60, rnd()), st = a0 + lerp(-14, 14, rnd()), span = lerp(16, 30, rnd()), w = lerp(26, 60, rnd());
        const p = LM.arc(cx, cy, r, st, st + span, 12);
        a += `<path d="M${p.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L')}" fill="none" stroke="#ffffff" stroke-width="${f1(w)}" stroke-linecap="round"/>`;
      }
    }
    s += `<g opacity="${arcs}" filter="url(#bg-soft)"><clipPath id="bg-floorclip"><rect width="${LM.W}" height="${top}"/></clipPath><g clip-path="url(#bg-floorclip)">${a}</g></g>`;
    if (veins) {
      let v = '';
      for (let i = 0; i < 6; i++) {
        const x0 = lerp(-100, 1180, rnd()), y0 = lerp(-50, top, rnd()), ang = lerp(-35, 35, rnd()) + (rnd() < 0.5 ? 0 : 180);
        const pts = [];
        let x = x0, y = y0, a2 = rad(ang);
        for (let k = 0; k < 14; k++) { pts.push([x, y]); a2 += (rnd() - 0.5) * 0.7; x += Math.cos(a2) * 70; y += Math.sin(a2) * 70; }
        const p = LM.spline(pts, { step: 6 });
        v += `<path d="M${p.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L')}" fill="none" stroke="${vein}" stroke-width="${f1(lerp(0.8, 2.4, rnd()))}" stroke-opacity="${f1(lerp(0.25, 0.5, rnd()) * 100) / 100}"/>`;
      }
      s += `<g filter="url(#bg-vein)" clip-path="url(#bg-floorclip)">${v}</g>`;
    }
    s += `<rect y="${top - G.fillet}" width="${LM.W}" height="${G.fillet}" fill="${fil}"/>`;
    return s;
  };

  // ------------------------------------------------------------------ motifs
  // a heading-and-bend centreline: start (x, y), heading deg, length len, total turn bend (deg). ripe > 0 moves the
  // turning towards the end (the curvature grows as t^ripe), so a stalk stands straight and its head bows over.
  LM.sweep = function (x, y, deg, len, bend = 0, n = 40, ripe = 0) {
    const pts = [[x, y]];
    let a = rad(deg), px = x, py = y;
    const ds = len / n, wt = Array.from({ length: n }, (_, i) => (ripe ? Math.pow((i + 0.5) / n, ripe) : 1));
    const W = wt.reduce((s, v) => s + v, 0);
    for (let i = 0; i < n; i++) { a += (rad(bend) * wt[i]) / W; px += Math.cos(a) * ds; py += Math.sin(a) * ds; pts.push([px, py]); }
    return pts;
  };
  // A grain: one short dab from (x, y) along deg, shaped as a teardrop: the finger lands at the narrow end and lifts at
  // the round one, so the pool is the grain.
  LM.grain = (dr, x, y, deg, len = 20, o = {}) =>
    dr.add(LM.sweep(x, y, deg, len, o.bend || 0, 12), { job: 'grain', tear: true, drift: 0.6, ...o });
  // A paddy ear (dhaner shish): a stalk from (x, y), heading deg, curving by bend, with teardrop grains on alternate
  // sides. side = +1/-1 picks which side gets the first grain. ripe (see LM.sweep): the stalk stands and the head
  // bows (the Gaye Holud's ripe paddy); 0, the default, bends it evenly (the wedding's ears). Returns the centreline.
  LM.paddyEar = function (dr, { x, y, deg, len = 120, bend = 30, ripe = 0, grains = 6, side = 1, spread = 38, glen = 19, from = 0.3, fill } = {}) {
    const stalk = LM.sweep(x, y, deg, len, bend, 48, ripe);
    dr.add(stalk, { job: 'stalk', fill, tag: 'paddy' });
    const L = LM.length(stalk);
    for (let i = 0; i < grains; i++) {
      const t = from + ((0.88 - from) * i) / Math.max(1, grains - 1);
      const p = LM.at(stalk, L * t), sd = (i % 2 ? -1 : 1) * side;
      const off = 2.5;   // the grain starts inside the stalk's edge: a small overlap blob, never a tangent
      const nx = Math.cos(rad(p.deg + 90 * sd)) * off, ny = Math.sin(rad(p.deg + 90 * sd)) * off;
      LM.grain(dr, p.x + nx, p.y + ny, p.deg + sd * spread, glen * (1 - 0.035 * i), { fill, tag: 'paddy' });
    }
    return stalk;
  };
  // A creeper curl: from (x, y) heading deg, turning dir (+1 clockwise on screen) through `turn` degrees while the
  // radius closes geometrically from r0 to r1, so it leaves as an open arc and ends in a tight spiral with the pool
  // inside. Keep r1 >= 11 px so the paste never pinches.
  LM.tendril = function (dr, { x, y, deg, r0 = 66, r1 = 14, turn = 420, dir = 1, fill, job = 'fine' } = {}) {
    const pts = [[x, y]];
    let a = rad(deg), px = x, py = y;
    const n = Math.max(40, Math.round(turn / 5)), da = rad(turn) / n;
    for (let i = 1; i <= n; i++) {
      const r = r0 * Math.pow(r1 / r0, (i - 0.5) / n);
      a += da * dir; px += Math.cos(a) * r * da; py += Math.sin(a) * r * da; pts.push([px, py]);
    }
    dr.add(pts, { job, fill, tag: 'creeper' });
    return pts;
  };
  // A creeper stem through control points, drawn in re-dipped strokes: each new stroke starts 6 px back over the last
  // one's pool (the overlap blob). breaks: arc lengths where the hand lifts (put them where a branch leaves, as a
  // painter would), or seg: an even length. enter: the first stroke comes in from beyond the card's edge at full
  // width. Returns the whole centreline so ears and curls can hang on it.
  LM.creeper = function (dr, o = {}) { return LM.vine(dr, { ...o, branches: [] }); };
  // A creeper with what hangs on it, in drawing order: each stem stroke is followed by the ears and curls that leave
  // it. branches: [{ y | s, kind: 'ear' | 'curl', side: +1 | -1 (+1 = right of the stem's direction of travel),
  //   angle (deg off the stem's direction of travel: 140 for an ear, which rises back against the stem and then arches
  //   over and down by `droop` degrees like a ripe panicle; 34 for a curl), deg (an explicit heading instead), and the
  //   motif's own options (len, bend, droop, grains, glen, r0, r1, turn) }]. y picks the first point at that height.
  LM.vine = function (dr, { points, breaks = null, seg = 320, fill, job = 'stem', enter = false, branches = [] } = {}) {
    const line = LM.spline(points, { step: 2 }), L = LM.length(line);
    const S = [0];
    for (let i = 1; i < line.length; i++) S.push(S[i - 1] + dist(line[i - 1], line[i]));
    const sAtY = (y) => { for (let i = 1; i < line.length; i++) if ((line[i - 1][1] - y) * (line[i][1] - y) <= 0) return S[i]; return null; };
    const B = branches.map((b) => ({ ...b, s: b.s ?? sAtY(b.y) })).filter((b) => b.s != null);
    let cuts;
    if (breaks) cuts = [0, ...breaks.filter((b) => b > 0 && b < L), L];
    else { const k = Math.max(1, Math.round(L / seg)); cuts = Array.from({ length: k + 1 }, (_, i) => (L * i) / k); }
    for (let i = 0; i < cuts.length - 1; i++) {
      const s0 = Math.max(0, cuts[i] - (i ? 6 : 0)), s1 = cuts[i + 1];
      const st = dr.add(LM.slice(line, s0, s1), { job, fill, tag: 'creeper', ...(enter && i === 0 ? { taper: 0.01, nib: 1 } : {}) });
      for (const b of B.filter((q) => q.s >= cuts[i] && q.s < cuts[i + 1])) {
        const p = LM.at(line, b.s), sd = b.side || 1;
        const kind = b.kind || 'ear';
        const deg = b.deg ?? p.deg + sd * (b.angle ?? (kind === 'ear' ? 140 : kind === 'leaf' ? 42 : 34));
        const off = st.w / 2 - 1.5;   // begin just inside the stem's edge: an overlap blob, never a tangent
        const x = p.x + Math.cos(rad(p.deg + 90 * sd)) * off, y = p.y + Math.sin(rad(p.deg + 90 * sd)) * off;
        // an ear rises from the stem and arches over: its bend always turns it down the floor (towards 90 degrees)
        const toDown = ((90 - deg) % 360 + 540) % 360 - 180;
        if (kind === 'ear') LM.paddyEar(dr, { len: 160, bend: Math.sign(toDown || 1) * (b.droop ?? 62), grains: 7, side: sd, spread: 27, glen: 24, from: 0.24, ...b, x, y, deg, fill });
        else if (kind === 'leaf') LM.leaf(dr, { side: -sd, ...b, x, y, deg, fill });   // a henna leaf (the Mehendi creeper)
        else LM.tendril(dr, { dir: sd, ...b, x, y, deg, fill });
      }
    }
    return line;
  };
  // A conch (shankha): a long pointed canal and a body that rolls into a spiral, the way alpana draws it. Three
  // strokes: the upper edge from the canal tip over the shoulder, round the broad end and into the whorl (the pool is
  // the whorl's eye); the lower edge from the canal tip to where the first turn passes; the lip of the opening inside
  // the body. size is canal tip to the back of the whorl (the Sangeet floor: 160–280 px; the prajapati's wing: 80 px
  // with turns 1 and no lip); deg the heading from the whorl to the canal tip; flip mirrors it across its axis.
  LM.shankha = function (dr, { x, y, size = 224, deg = 0, flip = 1, fill, turns = 1.6, lip = true } = {}) {
    const s = size / 224, R = 56, cx = -44;
    const T = (pts) => LM.move(LM.rotate(pts.map(([px, py]) => [px * s, py * s * flip]), deg), x, y);
    // the whorl: round the back of the body at full radius, then closing in to the eye
    const spiral = [], tot = 360 * turns, n = Math.round(tot / 4);
    for (let i = 0; i <= n; i++) {
      const p = (tot * i) / n, a = rad(-90 - p);
      const r = p <= 170 ? R : R * Math.pow(0.22, Math.pow((p - 170) / (tot - 170), 0.9));
      spiral.push([cx + r * Math.cos(a), r * Math.sin(a)]);
    }
    // the canal is long and narrow (a conch, not a paisley): tip 124 px from the whorl's centre line at size 224
    const upper = LM.spline([[124, 0], [86, -19], [36, -45], [-12, -56]], { step: 1.5 });
    dr.add(T([...upper, ...spiral.slice(2)]), { job: 'fine', fill, tag: 'conch' });
    dr.add(T(LM.spline([[124, 1.5], [86, 21], [34, 46], [-14, 56], [-36, 56.5]], { step: 1.5 })), { job: 'fine', fill, tag: 'conch' });
    if (lip) dr.add(T(LM.spline([[98, 5], [58, 18], [16, 28], [-6, 29]], { step: 1.5 })), { job: 'fine', fill, tag: 'conch', taperShare: 0.5 });
  };
  // A fish (machh): body outline from the mouth over the back to the tail root and back along the belly, a tail,
  // and the eye as a single dab. len is nose to tail tip; deg is the heading of the nose. (The small fish of the
  // prajapati's wings; LM.machh is the floor-scale fish.)
  LM.fish = function (dr, { x, y, len = 80, deg = 0, flip = 1, fill } = {}) {
    const s = len / 80;
    const T = (pts) => LM.move(LM.rotate(pts.map(([px, py]) => [px * s, py * s * flip]), deg), x, y);
    dr.add(T(LM.spline([[34, 0], [20, -13], [0, -16], [-18, -10], [-28, -2], [-18, 9], [0, 15], [20, 12], [31, 3]], { step: 1.5 })), { job: 'fine', fill, tag: 'fish' });
    dr.add(T(LM.spline([[-27, -1], [-38, -12], [-44, -16]])), { job: 'fine', fill, tag: 'fish', taperShare: 0.6 });
    dr.add(T(LM.spline([[-27, 1], [-38, 11], [-44, 15]])), { job: 'fine', fill, tag: 'fish', taperShare: 0.6 });
    dr.add(T([[22, -3], [21.5, -3.2], [21, -3.4]]), { w: 9.4, taper: 0.01, pool: 1.4, fill, tag: 'fish' });
  };
  // A floor-scale fish (the Bou Bhaat's pair, 150–220 px): a fuller rui with a forked fan tail drawn as one loop (so
  // it never reads as two crossed lines), a fin on the back and one on the belly, the gill and the eye. Six strokes,
  // in the order a hand draws them: body, tail, back fin, belly fin, gill, eye. len is nose to tail tip.
  LM.machh = function (dr, { x, y, len = 186, deg = 0, flip = 1, fill } = {}) {
    const s = len / 90;
    const T = (pts) => LM.move(LM.rotate(pts.map(([px, py]) => [px * s, py * s * flip]), deg), x, y);
    const S = (pts) => T(LM.spline(pts, { step: 1.2 }));
    dr.add(S([[44, 1], [33, -10], [16, -16], [-4, -17], [-20, -13], [-32, -5], [-24, 6], [-8, 13], [12, 14], [31, 9], [42, 3]]), { job: 'fine', fill, tag: 'fish' });
    dr.add(S([[-30, -3], [-38, -10], [-48, -18], [-45, -7], [-41, 0], [-45, 7], [-48, 17], [-38, 9], [-31, 3]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.4 });
    dr.add(S([[6, -16], [-2, -24], [-14, -25], [-17, -15]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.5 });
    dr.add(S([[-6, 13], [-11, 20], [-19, 19], [-20, 11]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.5 });
    dr.add(S([[20, -11], [15, -4], [15, 3], [19, 9]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.5 });
    dr.add(T([[30, -3.5], [29.6, -3.7], [29.2, -3.9]]), { w: 10, taper: 0.01, pool: 1.4, fill, tag: 'fish' });
  };
  // A henna leaf (mehendi pata): one loop. The finger lands on the stem, runs out along one edge to the tip, turns and
  // comes back along the other edge, and lifts where it began, so the pool closes the leaf at its stalk. deg is the
  // heading from the stalk to the tip; side picks which edge is drawn first.
  LM.leaf = function (dr, { x, y, deg = 0, len = 66, wid = 32, side = 1, fill, tag = 'leaf' } = {}) {
    const k = side, w = wid / 2;
    const pts = [[0, 0], [len * 0.2, -w * 0.86 * k], [len * 0.52, -w * k], [len * 0.84, -w * 0.52 * k], [len, 0],
      [len * 0.84, w * 0.48 * k], [len * 0.52, w * 0.96 * k], [len * 0.2, w * 0.8 * k], [len * 0.05, w * 0.16 * k]];
    return dr.add(LM.move(LM.rotate(LM.spline(pts, { step: 1.5 }), deg), x, y), { job: 'fine', fill, tag, taperShare: 0.3 });
  };
  // A betel leaf (paan): heart-shaped outline from the stem notch, then the midrib from the notch to the tip.
  LM.betelLeaf = function (dr, { x, y, len = 70, deg = -90, fill } = {}) {
    const s = len / 70;
    const T = (pts) => LM.move(LM.rotate(pts.map(([px, py]) => [px * s, py * s]), deg + 90), x, y);
    dr.add(T(LM.spline([[0, 0], [-14, 6], [-24, -6], [-22, -26], [-10, -46], [0, -62], [10, -46], [22, -26], [24, -6], [13, 5], [2, 1]], { step: 1.5 })), { job: 'fine', fill, tag: 'betel' });
    dr.add(T(LM.spline([[0, 4], [0, -24], [0, -50]])), { job: 'fine', fill, tag: 'betel', taperShare: 0.5 });
  };

  // ------------------------------------------------------------------ the prajapati
  // 300 px across, about 210 px tall, centred on (cx, cy) = the body's middle. Constructed on a polar grid round the
  // body's centre (LM.polar: r in px, angle from straight up, positive towards the left wing) and mirrored exactly:
  // the right wing's centrelines are the left's reflected. Only each stroke's own taper, width wander, pool and lift
  // differ, as they do when the same hand draws both wings. The forewing and hindwing are separate strokes that meet
  // only at the body, with 6–16 px of bare floor between them.
  const PJ = {
    body: [[0, 84], [0.4, 40], [0, 0], [0, -34]],                     // tail to head: the head is the pool
    antenna: [[-2.5, -38], [-7, -58], [-16, -78], [-30, -96]],         // from inside the head out; the club is the pool
    fore: [[-7, -20], LM.polar(60, 30), LM.polar(100, 40), LM.polar(130, 52), LM.polar(148, 67), LM.polar(146, 82),
      LM.polar(130, 93), [-96, 6], [-56, 0], [-22, -8], [-10, -13]],
    hind: [[-7, 6], [-34, 14], LM.polar(78, 118), LM.polar(108, 136), LM.polar(112, 152), LM.polar(92, 165),
      [-23, 62], [-20, 36], [-9.5, 15]],
    // the inner field of each wing, where the card's filling sits: centre, axis (screen degrees, pointing away from
    // the body) and the room inside the outline's paste (len along the axis, wid across it)
    fieldFore: { c: LM.polar(83, 64), deg: 206, len: 76, wid: 44 },
    fieldHind: { c: [-44, 58], deg: 122, len: 44, wid: 26 },
  };
  LM.PJ = PJ;
  // a frame in a field: F(u, v) is u px along the field's axis and v px across it from its centre
  const frame = (fd) => {
    const a = rad(fd.deg), ux = Math.cos(a), uy = Math.sin(a);
    return (u, v = 0) => [fd.c[0] + ux * u - uy * v, fd.c[1] + uy * u + ux * v];
  };
  const FILLS = {
    // wedding: paddy loops: a long grain-shaped loop in each forewing, drawn from the middle of its lower side round
    // and back onto its own start; a single paddy grain in each hindwing
    paddy(dr, T, o) {
      const F = frame(PJ.fieldFore), G = frame(PJ.fieldHind);
      dr.add(T(LM.spline([F(0, -12), F(22, -9.5), F(33, -4), F(39, 0), F(33, 4), F(22, 9.5), F(0, 12), F(-22, 9.5), F(-32, 4), F(-37, 0), F(-32, -4), F(-22, -9.5), F(-4, -12.5)], { step: 1.5 })), { job: 'fine', fill: o.fill, tag: 'paddy' });
      dr.add(T(LM.sweep(...G(-16, 0), PJ.fieldHind.deg, 24, 0, 12)), { job: 'grain', tear: true, w: 10.4, fill: o.fill, tag: 'paddy' });
    },
    // haldi: a fish in each forewing swimming out (o.fish colour), a betel leaf in each hindwing (o.leaf colour)
    fishBetel(dr, T, o) {
      const F = frame(PJ.fieldFore), G = frame(PJ.fieldHind);
      const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd };
      LM.fish(f, { x: F(4, 0)[0], y: F(4, 0)[1], len: 62, deg: PJ.fieldFore.deg, fill: o.fish || o.fill });
      LM.betelLeaf(f, { x: G(-17, 0)[0], y: G(-17, 0)[1], len: 40, deg: PJ.fieldHind.deg, fill: o.leaf || o.fill });
    },
    // mehendi: the creeper's two marks: an open curl centred in each forewing, a henna leaf in each hindwing
    creeper(dr, T, o) {
      const F = frame(PJ.fieldFore), G = frame(PJ.fieldHind);
      const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd };
      LM.tendril(f, { x: F(-6, 20)[0], y: F(-6, 20)[1], deg: PJ.fieldFore.deg, r0: 21, r1: 11, turn: 330, dir: -1, fill: o.fill });
      LM.leaf(f, { x: G(-19, 0)[0], y: G(-19, 0)[1], deg: PJ.fieldHind.deg, len: 36, wid: 18, fill: o.fill });
    },
    // sangeet: a shankha in each forewing, the whorl out and the canal towards the body (o.accent: the slate's pale
    // gold): the floor's conch drawn small, one turn of whorl and no lip; a grain in each hindwing
    conch(dr, T, o) {
      const F = frame(PJ.fieldFore), G = frame(PJ.fieldHind);
      const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd };
      LM.shankha(f, { x: F(-2, 0)[0], y: F(-2, 0)[1], size: 80, deg: PJ.fieldFore.deg + 180, turns: 1.0, lip: false, fill: o.accent || o.fill });
      dr.add(T(LM.sweep(...G(-16, 0), PJ.fieldHind.deg, 24, 0, 12)), { job: 'grain', tear: true, w: 10.4, fill: o.fill, tag: 'paddy' });
    },
    // reception (Bou Bhaat): a fish in each forewing swimming towards the body, so the two face each other: the pair
    fishPair(dr, T, o) {
      const F = frame(PJ.fieldFore), G = frame(PJ.fieldHind);
      const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd };
      LM.fish(f, { x: F(-4, 0)[0], y: F(-4, 0)[1], len: 64, deg: PJ.fieldFore.deg + 180, fill: o.fill });
      dr.add(T(LM.sweep(...G(-16, 0), PJ.fieldHind.deg, 24, 0, 12)), { job: 'grain', tear: true, w: 10.4, fill: o.fill, tag: 'paddy' });
    },
  };
  // Draws into dr in this order: the body (tail to head), the antennae, the forewings, the hindwings (each pair left
  // then right), then the card's filling, left wing then right.
  LM.prajapati = function (dr, { cx = 0, cy = 0, fill = 'paddy', paste, ...o } = {}) {
    const T = (pts) => LM.move(pts, cx, cy);
    const R = (pts) => LM.move(LM.mirror(pts), cx, cy);
    const add = (pts, so) => dr.add(pts, { fill: paste, tag: 'prajapati', ...so });
    // each mirrored pair shares one width (widthSeed); its two strokes keep their own taper, pool and lift
    const pair = () => Math.floor(dr.rnd() * 1e6);
    add(T(LM.spline(PJ.body, { step: 1.5 })), { w: 12.4, taperShare: 0.45, pool: 1.45, drift: 0 });
    const ant = pair();
    for (const M of [T, R]) add(M(LM.spline(PJ.antenna, { step: 1.5 })), { job: 'fine', taperShare: 0.4, widthSeed: ant });
    for (const part of ['fore', 'hind']) {
      const ws = pair();
      for (const M of [T, R]) add(M(LM.spline(PJ[part], { step: 1.5 })), { job: 'wing', widthSeed: ws });
    }
    const fn = typeof fill === 'function' ? fill : FILLS[fill];
    if (fn) {
      const base = pair();
      for (const M of [T, R]) {
        let k = 0;
        const side = { rnd: dr.rnd, add: (pts, so) => dr.add(pts, { widthSeed: base + k++, ...so }) };
        fn(side, M, { fill: paste, ...o });
      }
    }
  };
  // The butterfly as one inline <svg> 300 x 210 (viewBox centred on the body), for a card's connector line.
  LM.prajapatiSVG = function ({ fill = 'paddy', paste = '#f7efe2', opacity = LM.STROKE.opacity, seed = LM.SEED, prefix = 'pj', ...o } = {}) {
    const dr = LM.drawing({ seed });
    LM.prajapati(dr, { fill, paste, ...o });
    return `<svg width="300" height="210" viewBox="-150 -105 300 210" overflow="visible" style="display:block;margin:0 auto;overflow:visible" aria-hidden="true">` +
      `<defs>${LM.defs(prefix, { seed })}</defs><g filter="url(#${prefix}-grit)">${dr.svg({ fill: paste, opacity })}</g></svg>`;
  };

  g.LM = LM;
})(typeof window !== 'undefined' ? window : globalThis);

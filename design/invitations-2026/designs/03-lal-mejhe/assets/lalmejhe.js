/* Lal Mejhe (S03): the shared hand of the suite.
 * A floor drawing in rice paste, made with one finger: every mark is a single stroke with a tapered entry where the
 * finger lands and a pooled dot where it lifts. All five cards draw their alpana, the prajapati and their motifs with
 * these functions, so the suite is one hand on five floors. Needs studio/lib/craft.js first. Everything is seeded
 * (Craft.rng): a card renders the same every time and in every frame of the film.
 *
 *   LM.GRID, LM.TYPE, LM.STROKE, LM.PAL        the suite's numbers: grid, type ladder, stroke family, colours per card
 *   LM.floor({ground, seed, card, keep, ...})  #bg layer content: flat oxide, grain, long shallow trowel sweeps seeded
 *                                              per card and kept out of the text field (keep: x0, y0, x1, y1), the
 *                                              Bou Bhaat's marble veins as soft drifts outside it, an optional border
 *                                              band, the skirting (64 px; black oxide unless the card tints it) and its
 *                                              2 px fillet
 *   LM.spline(points, {closed})                a smooth centreline through points (centripetal Catmull-Rom)
 *   LM.bezier(p0, p1, p2, p3) / LM.arc(...)    centreline helpers;  LM.polar(r, deg) a point on the prajapati's grid
 *   LM.stroke(points, opts)                    one finger stroke as a filled outline path: width 9–14 px wandering
 *                                              slowly, a 30 px tapered entry, a pool 1.4x the width at the lift; or a
 *                                              dab (drop, or a shaped profile: LM.RICE, LM.LEAF, LM.SHANKHA_DAB)
 *   LM.drawing({seed})                         collects strokes in drawing order; .svg() writes one <path> per stroke
 *                                              with data-step="1", "2", … (the film draws the alpana on in this order);
 *                                              .group(fn) puts one motif's strokes in one <g> at the paste's opacity,
 *                                              so where its strokes cross nothing shows through
 *   LM.defs(prefix, {seed})                    the paste's grit filter (ids are document-global: one prefix per svg)
 *   motifs (draw into a drawing): LM.paddyEar (a stalk with rice-shaped grain dabs; ripe: a bowing head),
 *                                              LM.grain, LM.tendril, LM.creeper, LM.vine (a creeper with its ears,
 *                                              leaves, buds, bindus and curls in drawing order), LM.leaf (a filled
 *                                              leaf: two shaped dabs either side of a bare midrib), LM.bud, LM.bindu,
 *                                              LM.shankha (the conch from its side: stepped spire, body, lip, canal),
 *                                              LM.shankhaDab (the same at wing scale, as one dab), LM.fish (wing
 *                                              scale), LM.machh (floor scale), LM.betelLeaf
 *   LM.prajapati(dr, {cx, cy, fill, scale})    the butterfly, 300 x 210 at scale 1, built on a polar grid and
 *                                              mirrored exactly, drawn as one group; fill: 'paddy' | 'fishBetel' |
 *                                              'creeper' | 'conch' | 'fishPair' | fn
 *   LM.prajapatiSVG({fill, paste, scale, ...}) the butterfly as a ready inline <svg> (each card's connector)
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
    job: { stem: [12, 13.6], stalk: [10, 11.5], grain: [9.2, 10.6], dhaan: [10.8, 12.4], wing: [11, 12.6], fine: [9.2, 10.2] } };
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
    const dab = o.drop || o.profile;
    let P = resample(pts, dab ? 0.8 : 1.6);   // a dab is short and ends in a round cap: sample it finer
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
    const rPool = o.R ?? (poolK * wAt(L, n - 1)) / 2;
    const nib = o.nib ?? 0.3;     // the finger lands: the entry starts at 30% of the width, not at a needle point
    let H;
    if (o.drop) {
      // a dab (a paddy grain, half a leaf): the finger lands lightly on a small nib, swells steadily as it runs and
      // lifts in a round end of rPool, so the mark is an elongated drop with no stub and no lollipop head
      const R = rPool, Ls = Math.max(1, L - R), nb = o.nib ?? 0.25, p = o.dropExp ?? 1.4;
      H = S.map((s) => (s < Ls ? R * (nb + (1 - nb) * (1 - Math.pow(1 - s / Ls, p))) : Math.sqrt(Math.max(0, R * R - (s - Ls) * (s - Ls)))));
    } else if (o.profile) {
      // a shaped dab (half a filled leaf): the half-width follows profile(u) x rPool, u running from 0 where the finger
      // lands to 1 where it lifts; the lift closes in a round end of the width it has there
      H = S.map((s) => rPool * o.profile(s / L));
    } else if (o.tear) {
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
    if (!dab) H[n - 1] = Math.max(H[n - 1], rPool);   // a dab's cap closes on its own centre line
    const A = [], B = [];
    for (let i = 0; i < n; i++) {
      // the edge noise fades out over the entry's first 6 px and into the pool
      const s = S[i], fade = smooth(s / 6) * (1 - smooth((s - (L - rPool - 10)) / 8)) * (o.tear || dab ? 0.4 : 1);
      let ha = Math.max(0.4, H[i] + (eA1(s) + eA2(s)) * fade), hb = Math.max(0.4, H[i] + (eB1(s) + eB2(s)) * fade);
      // outside the entry and the pool the line keeps to the family's 9–14 px, edge wander included
      if (!o.tear && !dab && s > taper && s < L - rPool - 10) {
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
    // flatStart: a blunt, square-cut start (a cut stalk) instead of the round landing
    d += o.flatStart ? `L${pt(A[0])}Z` : `A${f1(rBeg)} ${f1(rBeg)} 0 0 0 ${pt(A[0])}Z`;
    return { d, length: L, w: w0, end: P[n - 1], start: P[0], pool: rPool };
  };

  // ------------------------------------------------------------------ a drawing: strokes in the order drawn
  LM.drawing = function ({ seed = LM.SEED } = {}) {
    const rnd = C.rng(seed);
    const strokes = [];
    let grp = null, gid = 0;
    const dr = {
      rnd, strokes,
      // add one stroke; returns its info (start, end, pool...). o.fill overrides the paste colour for this stroke.
      add(pts, o = {}) {
        const s = LM.stroke(pts, { ...o, rnd });
        strokes.push({ ...s, step: o.step ?? strokes.length + 1, fill: o.fill || null, tag: o.tag || null, grp });
        return s;
      },
      // strokes added inside fn() are one motif drawn in one go (a paddy ear: its stalk and its grains; the butterfly).
      // They print as full-opacity paths inside one group at the paste's opacity, so where the motif's own strokes
      // cross (grain starts on the stalk, the wing roots under the body) the paste does not double into a bright
      // ridge or a ghost; a motif that starts on another (an ear on its stem, a re-dip) still shows its overlap blob.
      // A motif inside a motif (a leaf in the butterfly's wing) joins the outer group.
      group(fn) { if (grp != null) return fn(); grp = ++gid; try { return fn(); } finally { grp = null; } },
      // one <path> per stroke, data-step in drawing order; per-path opacity so overlapping paste reads denser
      svg({ fill = LM.PAL.wedding.paste, opacity = LM.STROKE.opacity, from = 0 } = {}) {
        let out = '', open = null;
        for (const s of strokes.slice(from)) {
          if (s.grp !== open) {
            if (open != null) out += '</g>';
            if (s.grp != null) out += `<g opacity="${opacity}">`;
            open = s.grp;
          }
          out += `<path d="${s.d}" data-step="${s.step}"${s.tag ? ` data-motif="${s.tag}"` : ''} fill="${s.fill || fill}"${s.grp != null ? '' : ` fill-opacity="${opacity}"`}/>`;
        }
        if (open != null) out += '</g>';
        return out;
      },
    };
    return dr;
  };
  const inGroup = (dr, fn) => (dr.group ? dr.group(fn) : fn());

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
  // Flat oxide with 3.5% grain (the film's grain) and faint trowel sweeps; veins for marble only. `mottle` (off by
  // default) would add a slow cloudiness: the slate asks for flat colour, so leave it at 0.
  // The grain is clipped to the floor's own alpha, so the film's layer export carries no stray noise.
  //   card     the card's index (wedding 0, haldi 1, mehendi 2, sangeet 3, reception 4): seeds its own sweeps
  //   arcs     the sweeps' strength (white over the oxide); set per card so the floor moves by ΔE 1 or less at phone size
  //   keep     [x0, y0, x1, y1]: the text field. Sweeps and veins fade to nothing over the 60 px outside it, so the type
  //            and the website's own text sit on plain floor
  //   border   { fill, h }: the floor's border strip along the wall, h px above the skirting (old Kolkata oxide floors
  //            are laid with a border of a second oxide where they meet the wall)
  LM.floor = function ({ ground, seed = LM.SEED, card = 0, grain = 0.035, arcs = 0.012, sweeps = 6, keep = [240, 130, 1000, 1600],
    mottle = 0, veins = false, vein = '#b8b0a3', skirting = '#1d1b19', fillet = null, border = null } = {}) {
    const G = LM.GRID, top = LM.H - G.skirting;
    const fil = fillet || '#f7efe2';
    const [kx0, ky0, kx1, ky1] = keep;
    let s = `<defs><filter id="bg-floor" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="3 0 0 0 -1  3 0 0 0 -1  3 0 0 0 -1  0 0 0 0 ${grain}" result="speck"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="3" seed="${seed + 7}" result="m"/>` +
      `<feColorMatrix in="m" type="matrix" values="2.4 0 0 0 -0.7  2.4 0 0 0 -0.7  2.4 0 0 0 -0.7  0 0 0 0 ${mottle}" result="mottle"/>` +
      `<feMerge result="all"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="speck"/></feMerge>` +
      `<feComposite in="all" in2="SourceAlpha" operator="in"/></filter>` +
      `<filter id="bg-sweep" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"/></filter>` +
      `<filter id="bg-feather" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="15"/></filter>` +
      `<clipPath id="bg-floorclip"><rect width="${LM.W}" height="${top}"/></clipPath>` +
      `<mask id="bg-keep" maskUnits="userSpaceOnUse" x="0" y="0" width="${LM.W}" height="${LM.H}">` +
      `<rect width="${LM.W}" height="${LM.H}" fill="#fff"/>` +
      `<rect x="${kx0 - 30}" y="${ky0 - 30}" width="${kx1 - kx0 + 60}" height="${ky1 - ky0 + 60}" fill="#000" filter="url(#bg-feather)"/></mask>` +
      (veins ? `<filter id="bg-vein" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="0.6"/></filter>` : '') +
      `</defs>`;
    s += `<g filter="url(#bg-floor)"><rect width="${LM.W}" height="${top}" fill="${ground}"/>` +
      (border ? `<rect y="${top - border.h}" width="${LM.W}" height="${border.h}" fill="${border.fill}"/>` : '') +
      `<rect y="${top}" width="${LM.W}" height="${G.skirting}" fill="${skirting}"/></g>`;
    // Trowel sweeps: the mason polishes the oxide with a steel trowel in long, shallow sweeps from where he kneels, so
    // the floor keeps a few long arcs a shade lighter, each with a crisp leading edge that fades back across the
    // blade's width. They lie in the bare floor (the drawing's band, the margin, the floor under the text), each card
    // with its own, and are felt rather than seen.
    const tr = C.rng(seed + 101 + card);
    const spots = [
      () => [lerp(40, 200, tr()), lerp(160, top - 160, tr()), lerp(68, 112, tr())],     // the drawing's band
      () => [lerp(330, 950, tr()), lerp(ky1 + 60, top - 50, tr()), lerp(-16, 16, tr())],  // the floor under the text
      () => [lerp(1012, 1066, tr()), lerp(160, top - 160, tr()), lerp(72, 108, tr())],   // the right margin
    ];
    let a = '';
    for (let i = 0; i < sweeps; i++) {
      const [mx, my, tdeg] = spots[i % 3]();
      const r = lerp(300, 600, tr()), len = lerp(200, 360, tr()), w = lerp(24, 40, tr()), sd = tr() < 0.5 ? 1 : -1;
      const nrm = rad(tdeg + 90 * sd), cx = mx + Math.cos(nrm) * r, cy = my + Math.sin(nrm) * r;
      const a0 = (Math.atan2(my - cy, mx - cx) * 180) / Math.PI, half = ((len / r) * 90) / Math.PI;
      // the leading edge is the outer one; the polish fades back towards the pivot in six steps, and the inner steps
      // stop short, so each sweep is a long crescent
      [1, 0.7, 0.48, 0.3, 0.16, 0.07].forEach((op, k) => {
        const rr = r - (k + 0.5) * (w / 6), sp = half * (1 - 0.08 * k);
        const p = LM.arc(cx, cy, rr, a0 - sp, a0 + sp, 32);
        a += `<path d="M${p.map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L')}" fill="none" stroke="#ffffff" stroke-opacity="${op}" stroke-width="${f1(w / 6 + 0.8)}" stroke-linecap="round"/>`;
      });
    }
    s += `<g opacity="${arcs}" mask="url(#bg-keep)"><g clip-path="url(#bg-floorclip)"><g filter="url(#bg-sweep)">${a}</g></g></g>`;
    if (veins) {
      // White marble: two or three long drifts running one way across the slab, each branching once or twice. The width
      // wanders between 0.6 and 3 px along a drift, the edge is soft, and the drifts fade out before the text field.
      const vr = C.rng(seed + 211);
      const noise = (lam, n) => { const v = Array.from({ length: n }, () => vr()); return (s2) => { const x = s2 / lam, i = Math.max(0, Math.min(n - 2, Math.floor(x))), t = smooth(x - i); return lerp(v[i], v[i + 1], t); }; };
      const ribbon = (pts, wfn, op) => {
        const N = normals(pts), A = [], B = [];
        let acc = 0;
        pts.forEach((p, i) => { if (i) acc += dist(pts[i - 1], p); const h = wfn(acc) / 2; A.push([p[0] + N[i][0] * h, p[1] + N[i][1] * h]); B.push([p[0] - N[i][0] * h, p[1] - N[i][1] * h]); });
        return `<path d="M${[...A, ...B.reverse()].map((q) => `${f1(q[0])} ${f1(q[1])}`).join('L')}Z" fill="${vein}" fill-opacity="${op}"/>`;
      };
      // a drift: from (x, y) heading deg, wandering slowly, len px long
      const drift = (x, y, deg, len, wander) => {
        const pts = [[x, y]], turn = noise(260, Math.ceil(len / 260) + 3);
        let a2 = rad(deg);
        for (let k = 1; k <= len / 6; k++) { a2 = rad(deg) + (turn(k * 6) - 0.5) * wander; x += Math.cos(a2) * 6; y += Math.sin(a2) * 6; pts.push([x, y]); }
        return pts;
      };
      let v = '';
      const D = [[-40, 330, 27, 1500], [-40, 1180, 24, 1500], [560, -40, 31, 900]];
      for (const [x0, y0, deg, len] of D) {
        const pts = drift(x0, y0, deg + lerp(-3, 3, vr()), len, 0.5);
        const wn = noise(90, Math.ceil(len / 90) + 3), op = f1(lerp(0.14, 0.24, vr()) * 100) / 100;
        const wAt = (s2) => lerp(0.6, 3, Math.pow(wn(s2), 1.3));
        v += ribbon(pts, wAt, op);
        // one or two branches leave at a shallow angle and thin out to nothing
        const nb = vr() < 0.5 ? 1 : 2;
        for (let b = 0; b < nb; b++) {
          const at = lerp(0.2, 0.75, vr()) * len, p = LM.at(pts, at), bl = lerp(160, 360, vr()), w0 = wAt(at);
          const bp = drift(p.x, p.y, p.deg + (vr() < 0.5 ? -1 : 1) * lerp(14, 30, vr()), bl, 0.6);
          v += ribbon(bp, (s2) => Math.max(0.3, w0 * (1 - s2 / bl) * 0.9), op);
        }
      }
      s += `<g mask="url(#bg-keep)"><g filter="url(#bg-vein)" clip-path="url(#bg-floorclip)">${v}</g></g>`;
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
  // A grain (dhaan): one dab from (x, y) along deg, two to three times as long as it is wide. The finger lands lightly
  // at the stalk, swells as it runs out and closes again just before it lifts, so the grain is a rice grain: a narrow
  // neck at the stalk, fullest about 60% along, a small round end. No stub, no lollipop head. (On the cards a grain
  // is 12–14 px wide and 34 px long at the foot of its ear, each one 3% shorter towards the tip.)
  LM.RICE = (u) => (u < 0.6 ? 0.16 + 0.84 * Math.sin((Math.PI / 2) * (u / 0.6))
    : 0.34 + 0.66 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.6) / 0.4, 2))));
  LM.grain = (dr, x, y, deg, len = 36, o = {}) =>
    dr.add(LM.sweep(x, y, deg, len, o.bend || 0, 14), { job: 'dhaan', profile: LM.RICE, pool: 1.1, drift: 0.4, ...o });
  // A paddy ear (dhaner shish): a stalk from (x, y), heading deg, curving by bend, with long grains set close on
  // alternate sides, each leaving the stalk's edge 18–25° off it and pointing on towards the ear's tip. side = +1/-1
  // picks which side gets the first grain. ripe (see LM.sweep): the stalk stands and the head bows (the Gaye Holud's
  // ripe paddy); 0, the default, bends it evenly (the wedding's ears). path: a ready centreline for the stalk instead
  // (the sheaf's stalks, which run straight and close below the tie and fan out above it); base: stroke options for
  // the stalk (a blunt, square-cut base). The ear is drawn as one group, so its grains never print a bright ridge where
  // they start on the stalk. Returns the stalk's centreline.
  LM.paddyEar = function (dr, { x, y, deg, len = 120, bend = 30, ripe = 0, grains = 6, side = 1, spread = 22, glen = 36, from = 0.3,
    to = 0.86, path = null, base = null, fill } = {}) {
    return inGroup(dr, () => {
      const stalk = path || LM.sweep(x, y, deg, len, bend, 48, ripe);
      const st = dr.add(stalk, { job: 'stalk', fill, tag: 'paddy', pool: 1.1, ...(base || {}) });
      const L = LM.length(stalk);
      const off = st.w / 2 - 1.5;   // each grain starts on the stalk's edge, 1.5 px inside it: an overlap, never a tangent
      for (let i = 0; i < grains; i++) {
        const t = from + ((to - from) * i) / Math.max(1, grains - 1);
        const p = LM.at(stalk, L * t), sd = (i % 2 ? -1 : 1) * side;
        const nx = Math.cos(rad(p.deg + 90 * sd)) * off, ny = Math.sin(rad(p.deg + 90 * sd)) * off;
        LM.grain(dr, p.x + nx, p.y + ny, p.deg + sd * spread, glen * (1 - 0.03 * i), { fill, tag: 'paddy' });
      }
      return stalk;
    });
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
        const deg = b.deg ?? p.deg + sd * (b.angle ?? (kind === 'ear' ? 140 : kind === 'leaf' ? 44 : kind === 'bud' ? 36 : 34));
        const off = st.w / 2 - 1.5;   // begin just inside the stem's edge: an overlap blob, never a tangent
        const x = p.x + Math.cos(rad(p.deg + 90 * sd)) * off, y = p.y + Math.sin(rad(p.deg + 90 * sd)) * off;
        // an ear rises from the stem and arches over: its bend always turns it down the floor (towards 90 degrees)
        const toDown = ((90 - deg) % 360 + 540) % 360 - 180;
        if (kind === 'ear') LM.paddyEar(dr, { len: 160, bend: Math.sign(toDown || 1) * (b.droop ?? 62), grains: 7, side: sd, spread: 22, glen: 34, from: 0.26, to: 0.84, ...b, x, y, deg, fill });
        else if (kind === 'leaf') LM.leaf(dr, { ...b, x, y, deg, fill });      // a filled leaf, its midrib left as floor
        else if (kind === 'bud') LM.bud(dr, { ...b, x, y, deg, fill });        // a closed bud on a short stalk
        else LM.tendril(dr, { dir: sd, ...b, x, y, deg, fill });
        // a bindu at the node: one dot on the stem's other side, a finger's width clear of it
        if (b.bindu) {
          const bo = st.w / 2 + (b.binduGap ?? 13);
          LM.bindu(dr, { x: p.x - Math.cos(rad(p.deg + 90 * sd)) * bo + Math.cos(rad(p.deg)) * 4,
            y: p.y - Math.sin(rad(p.deg + 90 * sd)) * bo + Math.sin(rad(p.deg)) * 4, fill });
        }
      }
    }
    return line;
  };
  // A bindu: a single dab where the finger touches the floor and lifts, so it is all pool.
  LM.bindu = (dr, { x, y, w = 9.4, fill, tag = 'bindu' } = {}) =>
    dr.add([[x, y], [x - 0.4, y - 0.2], [x - 0.8, y - 0.4]], { w, taper: 0.01, pool: 1.4, drift: 0, fill, tag });
  // A closed bud (kuri): a short stalk from (x, y) along deg, curving by bend, and the bud on its end as one plump dab
  // drawn from its pointed tip back to the stalk, where the finger lifts in the bud's round base (about twice as long
  // as it is wide, so it never reads as a grain). Drawn as one group.
  LM.bud = function (dr, { x, y, deg = 0, stalk = 30, bend = 0, len = 27, wid = 16.5, fill, tag = 'bud' } = {}) {
    return inGroup(dr, () => {
      const st = LM.sweep(x, y, deg, stalk, bend, 12), e = LM.at(st, LM.length(st));
      dr.add(st, { job: 'fine', taperShare: 0.5, pool: 1.0, fill, tag });
      const tip = [e.x + Math.cos(rad(e.deg)) * len, e.y + Math.sin(rad(e.deg)) * len];
      dr.add(LM.sweep(tip[0], tip[1], e.deg + 180, len + 2, 0, 16), { drop: true, R: wid / 2, nib: 0.16, dropExp: 2.1, drift: 0, fill, tag });
    });
  };
  // A conch (shankha), the Bengali shankha seen from its side, lying on the floor: a raised spire of stepped whorls at
  // the broad end, a full body tapering into a long siphonal canal drawn out to a point, and the outer lip of the
  // opening as a second curve along one side. Drawn as a finger draws it: (1) the outline in one stroke, landing at the
  // lower shoulder, out along the front edge to the canal's point, back along the back, over the shoulder, up the
  // spire's steps, round the apex and down the other side, lifting where it began; (2) the lip, from the shoulder
  // along the opening until it runs into the front edge near the canal; (3) the sutures across the spire, one at each
  // step (`sutures`, 0–2). size is apex to canal point (the Sangeet floor: 180–300 px; at wing scale use
  // LM.shankhaDab); deg the heading from the apex to the point; flip mirrors it across its own axis.
  LM.SHANKHA = {
    front: [[-34, 57], [-20, 58.5], [0, 55], [22, 45], [44, 31], [64, 18.5], [82, 11], [100, 6.5], [114, 3.5], [124, 1]],
    back: [[114, -3.5], [100, -6.5], [82, -10.5], [64, -17], [44, -29], [22, -43], [0, -52.5], [-20, -55.5], [-35, -54]],
    // the spire: three whorls stepped like a turret, each set in from the one below it by a ledge at its suture, and
    // the apex
    spire: [[-40, -50], [-42.5, -43], [-43.5, -36], [-50, -34], [-58, -31], [-60.5, -26.5], [-61.5, -22], [-67, -20.5],
      [-74, -18], [-75.5, -14.5], [-76.5, -11.5], [-82, -10], [-89, -7.5], [-91.5, -5.5], [-97, -4], [-104, -2], [-112, 0],
      [-104, 2.2], [-97, 4.4], [-91.5, 6], [-89, 8], [-82, 10.6], [-76.5, 12.2], [-75.5, 15.2], [-74, 19], [-67, 21.5],
      [-61.5, 23], [-60.5, 27.5], [-58, 32.5], [-50, 35.6], [-43.5, 37.6], [-42.5, 45], [-40, 52], [-36, 55.5]],
    // the outer lip of the opening, from the shoulder along the front until it runs into the canal
    lip: [[-26, 43], [0, 41.5], [24, 33.5], [46, 22.5], [62, 16.5]],
    // the sutures wind round the spire: each runs slantwise from a step on one side to the next step on the other
    sutures: [[[-43.5, -36], [-50, -12], [-56, 12], [-61, 25]], [[-61.5, -22], [-66, -6], [-71, 7], [-76, 14]]],
  };
  LM.shankha = function (dr, { x, y, size = 236, deg = 0, flip = 1, fill, lip = true, sutures = 2, job = 'stalk', tag = 'conch' } = {}) {
    const s = size / 236, K = LM.SHANKHA;
    // (x, y) is the middle of the shell, halfway from the apex to the canal's point
    const T = (pts) => LM.move(LM.rotate(pts.map(([px, py]) => [(px - 6) * s, py * s * flip]), deg), x, y);
    const S = (pts) => T(LM.spline(pts, { step: 1.2 }));
    dr.add(S([...K.front, ...K.back, ...K.spire]), { job, fill, tag, taperShare: 0.08 });
    if (lip) dr.add(S(K.lip), { job: 'fine', fill, tag, taperShare: 0.25 });
    K.sutures.slice(0, sutures).forEach((q) => dr.add(S(q), { job: 'fine', fill, tag, taperShare: 0.4, pool: 1.15 }));
  };
  // The shankha at wing scale (60–80 px), where an outline of 9–14 px strokes closes into a blob: one shaped dab, the
  // conch's silhouette pressed in paste. The finger lands at the canal's point, swells through the body to the
  // shoulder and steps down the spire's whorls, lifting at the apex. LM.SHANKHA_DAB is the half-width along the
  // dab (0 at the canal's point, 1 at the apex) as a fraction of R: knots joined by smoothsteps, a ledge at each whorl.
  const KNOTS = [[0, 0.14], [0.1, 0.24], [0.36, 0.5], [0.56, 0.94], [0.64, 1], [0.7, 0.94], [0.73, 0.64], [0.8, 0.56],
    [0.83, 0.4], [0.9, 0.32], [0.925, 0.2], [1, 0.06]];
  LM.SHANKHA_DAB = (u) => {
    for (let i = 1; i < KNOTS.length; i++) {
      if (u <= KNOTS[i][0]) { const [u0, h0] = KNOTS[i - 1], [u1, h1] = KNOTS[i]; return lerp(h0, h1, smooth((u - u0) / (u1 - u0))); }
    }
    return KNOTS[KNOTS.length - 1][1];
  };
  // (x, y) the middle of the shell, deg the heading from the apex to the canal's point, len apex to point, R half the
  // width at the shoulder
  LM.shankhaDab = function (dr, { x, y, len = 72, R = 13, deg = 0, fill, tag = 'conch' } = {}) {
    const a = rad(deg), ux = Math.cos(a), uy = Math.sin(a), n = 36, pts = [];
    for (let i = 0; i <= n; i++) { const t = len / 2 - (len * i) / n; pts.push([x + ux * t, y + uy * t]); }
    return dr.add(pts, { profile: LM.SHANKHA_DAB, R, drift: 0, fill, tag });
  };
  // A fish (machh): body outline from the mouth over the back to the tail root and back along the belly, a tail,
  // the head line (the gill) and the eye as a single dab. len is nose to tail tip; deg is the heading of the nose.
  // (The small fish of the prajapati's wings; LM.machh is the floor-scale fish.) At wing scale the paste fills the head
  // between the gill and the mouth; eye: false leaves that space as bare floor, which then reads as the eye.
  LM.fish = function (dr, { x, y, len = 80, deg = 0, flip = 1, fill, gill = true, eye = true } = {}) {
    const s = len / 80;
    const T = (pts) => LM.move(LM.rotate(pts.map(([px, py]) => [px * s, py * s * flip]), deg), x, y);
    dr.add(T(LM.spline([[36, 0], [25, -14], [6, -18.5], [-12, -14.5], [-23, -7], [-29, -1.5], [-22, 7], [-6, 15], [12, 17], [27, 11.5], [33.5, 4]], { step: 1.5 })), { job: 'fine', fill, tag: 'fish' });
    dr.add(T(LM.spline([[-27, -1], [-38, -12], [-44, -16]])), { job: 'fine', fill, tag: 'fish', taperShare: 0.6 });
    dr.add(T(LM.spline([[-27, 1], [-38, 11], [-44, 15]])), { job: 'fine', fill, tag: 'fish', taperShare: 0.6 });
    if (gill) dr.add(T(LM.spline([[14, -17.5], [9, -7], [9, 5], [12.5, 16]])), { job: 'fine', fill, tag: 'fish', taperShare: 0.5, pool: 1.1 });
    if (eye) dr.add(T([[24, -2.5], [23.6, -2.7], [23.2, -2.9]]), { w: 9.2, taper: 0.01, pool: 1.0, drift: 0, fill, tag: 'fish' });
  };
  // A floor-scale fish (the Bou Bhaat's pair, 150–220 px): a fuller rui with a forked fan tail drawn as one loop (so
  // it never reads as two crossed lines), a fin on the back, the pelvic and anal fins under it, the gill and the eye.
  // Seven strokes, in the order a hand draws them: body, tail, back fin, pelvic fin, anal fin, gill, eye. len is nose
  // to tail tip.
  LM.machh = function (dr, { x, y, len = 186, deg = 0, flip = 1, fill } = {}) {
    const s = len / 90;
    const T = (pts) => LM.move(LM.rotate(pts.map(([px, py]) => [px * s, py * s * flip]), deg), x, y);
    const S = (pts) => T(LM.spline(pts, { step: 1.2 }));
    dr.add(S([[44, 1], [33, -10], [16, -16], [-4, -17], [-20, -13], [-32, -5], [-24, 6], [-8, 13], [12, 14], [31, 9], [42, 3]]), { job: 'fine', fill, tag: 'fish' });
    dr.add(S([[-30, -3], [-38, -10], [-48, -18], [-45, -7], [-41, 0], [-45, 7], [-48, 17], [-38, 9], [-31, 3]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.4 });
    dr.add(S([[6, -16], [-2, -24], [-14, -25], [-17, -15]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.5 });
    // the pelvic fin and the anal fin: two short strokes, each landing at its fin's free tip and lifting on the belly
    dr.add(S([[-1, 25], [3, 20.5], [8.5, 15]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.7, pool: 1.15 });
    dr.add(S([[-27, 16.5], [-23, 12], [-17.5, 9.5]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.7, pool: 1.15 });
    dr.add(S([[20, -11], [15, -4], [15, 3], [19, 9]]), { job: 'fine', fill, tag: 'fish', taperShare: 0.5 });
    dr.add(T([[30, -3.5], [29.6, -3.7], [29.2, -3.9]]), { w: 10, taper: 0.01, pool: 1.4, fill, tag: 'fish' });
  };
  // A filled leaf (pata), the way alpana draws it: two dabs laid side by side, each drawn from the leaf's tip back to
  // its base, with a hair of bare floor left between them for the midrib. Each dab's inner edge runs straight along
  // the midrib and its outer edge carries the leaf's swell: pointed at the tip, fullest a little below the middle,
  // rounding in to a narrow base where the finger lifts. (x, y) is the base (on the stem); deg the heading from the
  // base to the tip; len base to tip; wid the full width (22–34 px: each dab is up to 15 px); gap the midrib (about
  // 3 px, closing to nothing at the tip); bend curves the leaf (degrees, positive clockwise on screen); side picks the
  // half drawn first. Drawn as one group.
  LM.LEAF = (u) => (u < 0.58 ? 0.22 + 0.78 * Math.pow(Math.sin((Math.PI / 2) * (u / 0.58)), 1.15)
    : 0.52 + 0.48 * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.58) / 0.42, 2))));
  LM.leaf = function (dr, { x, y, deg = 0, len = 58, wid = 28, gap = 3, bend = 0, side = 1, fill, tag = 'leaf' } = {}) {
    const R = clamp((wid - gap) / 4, 4.95, 7.7), n = 48;
    const axis = LM.sweep(0, 0, 0, len, bend, n), N = normals(axis);
    return inGroup(dr, () => {
      for (const k of [side, -side]) {
        const pts = [];
        for (let i = n; i >= 0; i--) {
          const u = (n - i) / n;   // 0 at the tip, 1 at the base
          const o = k * ((gap * smooth(u / 0.45)) / 2 + R * LM.LEAF(u));
          pts.push([axis[i][0] + N[i][0] * o, axis[i][1] + N[i][1] * o]);
        }
        dr.add(LM.move(LM.rotate(pts, deg), x, y), { profile: LM.LEAF, R, drift: 0, fill, tag });
      }
    });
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
  // a grain in the hindwing, along its axis: the same dab as the paddy ears' grains, a little shorter
  const hindGrain = (dr, T, o) => {
    const G = frame(PJ.fieldHind), [gx, gy] = G(-14, 0);
    LM.grain({ add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd }, gx, gy, PJ.fieldHind.deg, 28, { fill: o.fill, tag: 'paddy' });
  };
  // the paddy loop: a long grain-shaped loop along the forewing's long axis, drawn from the middle of its lower side
  // round and back onto its own start (the wedding's forewing filling, and the Sangeet's)
  const paddyLoop = (dr, T, o) => {
    const F = frame(PJ.fieldFore);
    dr.add(T(LM.spline([F(0, -12), F(22, -9.5), F(33, -4), F(39, 0), F(33, 4), F(22, 9.5), F(0, 12), F(-22, 9.5), F(-32, 4), F(-37, 0), F(-32, -4), F(-22, -9.5), F(-4, -12.5)], { step: 1.5 })), { job: 'fine', fill: o.fill, tag: 'paddy' });
  };
  // Each forewing's filling lies along the wing's long axis. Never one round mark in the middle of each forewing, and
  // never a lone dab or solid dot in each forewing level with the head (a gold shankha dab, a fish's eye at the end
  // nearest the body): two of those over the body read as a pair of eyes.
  const FILLS = {
    // wedding: paddy loops: the paddy loop in each forewing; a single paddy grain in each hindwing
    paddy(dr, T, o) {
      paddyLoop(dr, T, o);
      hindGrain(dr, T, o);
    },
    // haldi: a fish in each forewing swimming out (o.fish colour), a betel leaf in each hindwing (o.leaf colour)
    fishBetel(dr, T, o) {
      const F = frame(PJ.fieldFore), G = frame(PJ.fieldHind);
      const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd };
      LM.fish(f, { x: F(4, 0)[0], y: F(4, 0)[1], len: 62, deg: PJ.fieldFore.deg, fill: o.fish || o.fill, ...(o.fishOpts || {}) });
      LM.betelLeaf(f, { x: G(-17, 0)[0], y: G(-17, 0)[1], len: 40, deg: PJ.fieldHind.deg, fill: o.leaf || o.fill });
    },
    // mehendi: the creeper's leaf in each forewing, filled, its midrib along the wing's long axis and its tip towards
    // the wing's tip; a closed bud in each hindwing
    creeper(dr, T, o) {
      const F = frame(PJ.fieldFore), G = frame(PJ.fieldHind);
      const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd };
      const [lx, ly] = F(-22, 3);
      LM.leaf(f, { x: lx, y: ly, deg: PJ.fieldFore.deg - 4, len: 60, wid: 25, bend: -8, fill: o.fill });
      const [bx, by] = G(-24, 0);
      LM.bud(f, { x: bx, y: by, deg: PJ.fieldHind.deg, stalk: 14, len: 24, wid: 14, fill: o.fill });
    },
    // sangeet: the paddy loop in each forewing, in paste, and a pale-gold shankha in each hindwing (o.accent: the
    // slate's pale gold), pressed as one slim dab (LM.shankhaDab) along the hindwing's axis, its spire towards the
    // body and its canal drawn out towards the wing's edge. (A gold dab in each forewing, level with the head, read as
    // a pair of slanted eyes at phone size and at 25%, and so did an outlined shankha there, which closes into a gold
    // diamond; set low in the hindwings, the gold reads as two shells.)
    conch(dr, T, o) {
      const G = frame(PJ.fieldHind);
      const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd };
      paddyLoop(dr, T, o);
      const [hx, hy] = G(-2, 0);
      LM.shankhaDab(f, { x: hx, y: hy, len: 44, R: 9, deg: PJ.fieldHind.deg, fill: o.accent || o.fill });
    },
    // reception (Bou Bhaat): a fish in each forewing swimming towards the body, so the two face each other: the pair.
    // The card draws them with fishOpts { eye: false }: an eye dab at each head, by the body, made a pair of pupils.
    fishPair(dr, T, o) {
      const F = frame(PJ.fieldFore);
      const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd };
      LM.fish(f, { x: F(-4, 0)[0], y: F(-4, 0)[1], len: 64, deg: PJ.fieldFore.deg + 180, fill: o.fill, ...(o.fishOpts || {}) });
      hindGrain(dr, T, o);
    },
  };
  LM.FILLS = FILLS;
  // Draws into dr in this order: the body (tail to head), the antennae, the forewings, the hindwings (each pair left
  // then right), then the card's filling, left wing then right. scale draws it smaller or larger (the centrelines
  // scale; the strokes keep the family's widths). The whole butterfly is one group: one finger, one paste, so where
  // the wing roots run under the body nothing shows through.
  LM.prajapati = function (dr, { cx = 0, cy = 0, fill = 'paddy', paste, scale = 1, ...o } = {}) {
    const K = (pts) => pts.map(([px, py]) => [px * scale, py * scale]);
    const T = (pts) => LM.move(K(pts), cx, cy);
    const R = (pts) => LM.move(K(LM.mirror(pts)), cx, cy);
    const add = (pts, so) => dr.add(pts, { fill: paste, tag: 'prajapati', ...so });
    // each mirrored pair shares one width (widthSeed); its two strokes keep their own taper, pool and lift
    const pair = () => Math.floor(dr.rnd() * 1e6);
    inGroup(dr, () => {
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
    });
  };
  // The butterfly as one inline <svg>, 300 x 210 at scale 1 (viewBox centred on the body), for a card's connector.
  LM.prajapatiSVG = function ({ fill = 'paddy', paste = '#f7efe2', opacity = LM.STROKE.opacity, seed = LM.SEED, prefix = 'pj', scale = 1, ...o } = {}) {
    const dr = LM.drawing({ seed });
    LM.prajapati(dr, { fill, paste, scale, ...o });
    const W = f1(300 * scale), H = f1(210 * scale);
    return `<svg width="${W}" height="${H}" viewBox="${f1(-W / 2)} ${f1(-H / 2)} ${W} ${H}" overflow="visible" style="display:block;margin:0 auto;overflow:visible" aria-hidden="true">` +
      `<defs>${LM.defs(prefix, { seed })}</defs><g filter="url(#${prefix}-grit)">${dr.svg({ fill: paste, opacity })}</g></svg>`;
  };

  g.LM = LM;
})(typeof window !== 'undefined' ? window : globalThis);

/* sanjhi.js: the Sanjhi Cutwork system (S08), shared by the five cards of the suite. Needs studio/lib/craft.js.
 *
 * One white sheet (#f3f1ea), cut with scissors the way Sanjhi stencils are cut in Mathura and Vrindavan, lies a
 * paper's thickness above a flat coloured underlay that shows only through the cuts. The sheet is ONE SVG path:
 * the card's rectangle minus every hole (fill-rule evenodd). Holes never touch: the paper left between them (the
 * bridges) holds the stencil together, so the sheet is one piece, and SJ.validate proves it on every render.
 *
 * A card has three layer SVGs and its text, and calls, after the text:
 *     SJ.render({ fn: 'wedding', object: SJ.lotusPond })
 * which fills <svg id="underlay"> (depth 0), <svg id="shadow"> (depth 0; the film's raking light moves it) and
 * <svg id="sheet"> (depth 1), validates the sheet once the fonts are in (a failure is a console.error, which
 * render-card reports as a problem), keeps the numbers in window.SJ_CHECK and sets window.ready.
 *
 * The same on every card (never change per card): SJ.CUT (the cut family), SJ.FIELD (the uncut text field),
 * SJ.grove() (identical holes on all five cards: the kadamb, its trunk, three tiers of level limbs, broad leaf
 * pairs and ball-flower heads cut as lace in the bottom-left corner, and the creeper coming over the top edge and
 * down the right edge), SJ.SHEET and its laid texture, SJ.SHADOW. Per card: SJ.TONES[fn] (the underlay, its
 * shadow tone and the text ink) and ONE cut object, a function (G, rng) => void that adds holes in the lower right
 * (SJ.SLOT, outside SJ.FIELD) through SJ.put(G, holes, motif, kin), or SJ.putAll for a set of cells that must fit
 * together or not at all. The wedding's is SJ.lotusPond (a side-view lotus cup, a bud and notched pads); the
 * haldi's SJ.marigolds (two compact bushes of frilled genda heads and pinnate leaves); the mehendi's SJ.parrots
 * (two rose-ringed parakeets on a henna shrub); the sangeet's SJ.moon (the full moon, its paper face held in a cut
 * ring of 22-sided near-circles, +-1.5 px, with two linked maria and, apart from them near the east limb, the small
 * oval of Mare Crisium, risen over the Yamuna and its column of light);
 * and the reception's SJ.diyas (five diyas, three and two, on the stone steps of a ghat beside its chhatri), all
 * cut from the same primitives. An object that cannot fit a piece leaves it out and names it in SJ_CHECK.missed.
 *
 * Primitives (each returns hole polygons, arrays of [x, y]): SJ.leaf, SJ.slit, SJ.sunburst, SJ.flower5,
 * SJ.nearCircle, SJ.teardrop, SJ.pad, SJ.petalFan, and SJ.scissor (the runs every cut goes through); the objects
 * add SJ.lotusCup, SJ.lotusBud, SJ.lily, SJ.keyhole, SJ.genda (a marigold head seen from the front),
 * SJ.gendaLeaf (its leaf, one comb-shaped cut), SJ.parrot (drawn at a scale s), SJ.diya (its bowl at scale s, its
 * flame at fs) and SJ.chhatri. Every random choice comes from Craft.rng(61 + n): the sheet is identical on every
 * render and in every frame of the film.
 */
(function (global) {
  'use strict';
  const Craft = global.Craft;
  const W = 1080, H = 1920, D = Math.PI / 180, TAU = 2 * Math.PI;
  const SJ = { W, H };

  // ------------------------------------------------------------------ the cut family: one hand for the suite
  SJ.CUT = {
    bridge: 5,       // paper between two cells of one motif: midribs, veins, bark lanes, petal partitions
    bark: 6,         // a cross bridge in a curved band (about 5 px where the band bends)
    gap: 8,          // paper between two motifs, or between a stem and what grows from it
    slit: 4,         // a narrow cut: stems, petioles, tendrils, water
    margin: 44,      // the uncut border at the trim
    clearance: 40,   // from any cut to any line of text
    run: [8, 14],    // scissor runs: a curved edge is a polygon of nearly straight runs this long...
    turn: [18, 24],  // ...ending sooner where the edge turns this many degrees within one run
    jitter: 0.35,    // the hand: each run ends up to this far off the drawn line
    nick: [1, 2],    // over-cut past a sharp convex corner of a hole, in px
    nickTurn: 70,    // a corner is sharp when the cut turns more than this many degrees
    nickShare: 0.5,  // about half of the sharp corners carry a nick
    minBridge: 4,    // the validator's floor for every bridge (5 px drawn, less the hand's wobble)
  };
  SJ.FIELD = { x0: 160, x1: 920, y0: 112, y1: 1380 };     // the uncut text field: no cut inside it
  // the card's own cut object: the grove keeps out of this on every card; the function cards' objects fill it, and the
  // wedding's pond, under its longer text, keeps to its lower part (y 1440 down)
  SJ.SLOT = { x0: 560, x1: 1036, y0: 1360, y1: 1876 };
  SJ.BANK = { x0: 250, x1: 560, y0: 1750, y1: 1876 };     // free paper under the canopy an object may also use
  SJ.SHADOW = { dx: 1.5, dy: 1.5, blur: 1, opacity: 0.22 };
  SJ.SHEET = '#f3f1ea';
  SJ.LAID = '#5e4a33';                                     // the tone of the sheet's laid and chain lines
  // underlay = seen through the cuts; deep = its shadow tone (drawn at 22%); ink = text; accent = a text accent
  SJ.TONES = {
    wedding:   { underlay: '#b5281f', deep: '#4e0f0b', ink: '#3a120e', accent: '#b5281f' },  // sindoor 5.65:1 on the sheet
    haldi:     { underlay: '#e0a526', deep: '#62470c', ink: '#3a1d0a', accent: '#3a1d0a' },  // turmeric is never text (1.94:1)
    mehendi:   { underlay: '#5d6b2f', deep: '#272e13', ink: '#2c3317', accent: '#5d6b2f' },
    sangeet:   { underlay: '#1f2a44', deep: '#0d111d', ink: '#1f2a44', accent: '#1f2a44' },
    reception: { underlay: '#4a2340', deep: '#1f0e1b', ink: '#4a2340', accent: '#4a2340' },
  };

  // ------------------------------------------------------------------ vectors and polygons
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (a, s) => [a[0] * s, a[1] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const crs = (a, b) => a[0] * b[1] - a[1] * b[0];
  const len = (a) => Math.hypot(a[0], a[1]);
  const unit = (a) => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };
  const rot = (a, t) => { const c = Math.cos(t), s = Math.sin(t); return [a[0] * c - a[1] * s, a[0] * s + a[1] * c]; };
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const dirOf = (deg) => [Math.cos(deg * D), Math.sin(deg * D)];
  const angOf = (v) => Math.atan2(v[1], v[0]) / D;
  const perp = (d) => [-d[1], d[0]];

  function area(P) { let s = 0; for (let i = 0, n = P.length; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
  function perimeter(P) { let s = 0; for (let i = 0, n = P.length; i < n; i++) s += len(sub(P[(i + 1) % n], P[i])); return s; }
  function bbox(P) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of P) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
    return { x0, y0, x1, y1 };
  }
  function inside(p, P) {
    let c = false;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const a = P[i], b = P[j];
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
    }
    return c;
  }
  // Sutherland-Hodgman against one half-plane: keep the points where f(p) >= 0 (f affine)
  function clip(P, f) {
    const out = [];
    for (let i = 0, n = P.length; i < n; i++) {
      const a = P[i], b = P[(i + 1) % n], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) out.push(lerp(a, b, fa / (fa - fb)));
    }
    return out;
  }
  // the half-plane on the side of the line through P0 that unit normal m points to, at least `off` px from it
  const keep = (P0, m, off) => (p) => (p[0] - P0[0]) * m[0] + (p[1] - P0[1]) * m[1] - off;
  function densify(P, step) {
    const out = [];
    for (let i = 0, n = P.length; i < n; i++) {
      const a = P[i], b = P[(i + 1) % n], k = Math.max(1, Math.ceil(len(sub(b, a)) / step));
      for (let j = 0; j < k; j++) out.push(lerp(a, b, j / k));
    }
    return out;
  }
  function dedupe(P) {
    const out = [];
    for (const p of P) if (!out.length || len(sub(p, out[out.length - 1])) > 0.05) out.push(p);
    while (out.length > 2 && len(sub(out[0], out[out.length - 1])) <= 0.05) out.pop();
    return out;
  }
  function ptSeg(p, a, b) {
    const ab = sub(b, a), l2 = dot(ab, ab);
    const t = l2 ? Math.max(0, Math.min(1, dot(sub(p, a), ab) / l2)) : 0;
    return len(sub(p, add(a, mul(ab, t))));
  }
  function segCross(a, b, c, d) {
    const d1 = crs(sub(b, a), sub(c, a)), d2 = crs(sub(b, a), sub(d, a));
    const d3 = crs(sub(d, c), sub(a, c)), d4 = crs(sub(d, c), sub(b, c));
    return (d1 > 0) !== (d2 > 0) && (d3 > 0) !== (d4 > 0);
  }
  function segDist(a, b, c, d) {
    if (segCross(a, b, c, d)) return 0;
    return Math.min(ptSeg(a, c, d), ptSeg(b, c, d), ptSeg(c, a, b), ptSeg(d, a, b));
  }
  const piece = (s, T) => {   // linear interpolation in a table of [s, value]
    if (s <= T[0][0]) return T[0][1];
    for (let i = 1; i < T.length; i++) if (s <= T[i][0]) return T[i - 1][1] + ((T[i][1] - T[i - 1][1]) * (s - T[i - 1][0])) / (T[i][0] - T[i - 1][0]);
    return T[T.length - 1][1];
  };

  // ------------------------------------------------------------------ centre lines
  function spline(pts, step) {
    const out = [], P = [pts[0], ...pts, pts[pts.length - 1]];
    for (let i = 1; i < P.length - 2; i++) {
      const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
      const n = Math.max(2, Math.ceil(len(sub(p2, p1)) / step));
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 +
          (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    out.push(pts[pts.length - 1].slice());
    return out;
  }
  // a centre line through hand-placed points (Catmull-Rom), with its arc length
  function densifyOpen(pts, step) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], k = Math.max(1, Math.ceil(len(sub(b, a)) / step));
      for (let j = 0; j < k; j++) out.push(lerp(a, b, j / k));
    }
    out.push(pts[pts.length - 1].slice());
    return out;
  }
  function Line(pts, step) {
    const q = pts.length > 2 ? spline(pts, step || 2) : densifyOpen(pts, step || 2);
    const S = [0];
    for (let i = 1; i < q.length; i++) S.push(S[i - 1] + len(sub(q[i], q[i - 1])));
    return { p: q, S, L: S[S.length - 1] };
  }
  function pointAt(ln, s) {
    const { p, S } = ln;
    if (s <= 0) return p[0].slice();
    if (s >= ln.L) return p[p.length - 1].slice();
    let lo = 0, hi = S.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] < s) lo = m; else hi = m; }
    return lerp(p[lo], p[hi], (s - S[lo]) / (S[hi] - S[lo] || 1));
  }
  const tangentAt = (ln, s) => unit(sub(pointAt(ln, Math.min(ln.L, s + 3)), pointAt(ln, Math.max(0, s - 3))));
  SJ.Line = Line; SJ.pointAt = pointAt; SJ.tangentAt = tangentAt;

  // ------------------------------------------------------------------ the scissors
  // Every hole goes through this: its edges become runs of nearly straight 8-14 px cuts (shorter on tight curves),
  // each run ending up to 0.35 px off the drawn line. Corners (a turn of more than 30 degrees) are kept exactly.
  SJ.scissor = function (poly, rng) {
    const R = SJ.CUT, P = densify(poly, 3), n = P.length;
    if (n < 6) return P;
    const T = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const a = sub(P[i], P[(i - 1 + n) % n]), b = sub(P[(i + 1) % n], P[i]);
      T[i] = Math.abs(Math.atan2(crs(a, b), dot(a, b)));
    }
    const corner = (i) => T[i] > 30 * D;
    let start = 0;
    for (let i = 0; i < n; i++) if (corner(i)) { start = i; break; }
    const rem = new Float64Array(n);   // length still to go to the next corner
    for (let k = n - 1; k >= 0; k--) {
      const i = (start + k) % n, j = (i + 1) % n;
      rem[i] = len(sub(P[j], P[i])) + (k === n - 1 || corner(j) ? 0 : rem[j]);
    }
    const draw = () => [R.run[0] + rng() * (R.run[1] - R.run[0]), (R.turn[0] + rng() * (R.turn[1] - R.turn[0])) * D];
    const out = [];
    let acc = 0, turn = 0, [tl, tt] = draw();
    for (let k = 0; k < n; k++) {
      const i = (start + k) % n;
      if (k === 0 || corner(i)) { out.push(P[i]); acc = 0; turn = 0; [tl, tt] = draw(); continue; }
      acc += len(sub(P[i], P[(i - 1 + n) % n]));
      turn += T[i];
      if ((acc >= tl || turn >= tt) && rem[i] >= 4) {
        const e = unit(sub(P[(i + 1) % n], P[(i - 1 + n) % n])), j = (rng() * 2 - 1) * R.jitter;
        out.push([P[i][0] - e[1] * j, P[i][1] + e[0] * j]);
        acc = 0; turn = 0; [tl, tt] = draw();
      }
    }
    return out;
  };

  // ------------------------------------------------------------------ primitives (each returns hole polygons)
  // A near-circle: `sides` straight cuts, each corner up to `wob` px off the radius. Nothing here is a true circle.
  SJ.nearCircle = function (c, r, sides, wob, rng) {
    const pts = [], a0 = rng() * TAU;
    for (let k = 0; k < sides; k++) {
      const a = a0 + ((k + (rng() - 0.5) * 0.3) * TAU) / sides, rr = r + (rng() * 2 - 1) * wob;
      pts.push([c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)]);
    }
    return pts;
  };

  // A teardrop from a point at `tip` to a round end of radius q centred on c.
  SJ.teardrop = function (tip, c, q) {
    const v = sub(tip, c), dd = len(v), base = Math.atan2(v[1], v[0]);
    if (dd < q * 1.3) throw new Error(`sanjhi: a teardrop too short for its round end (${dd.toFixed(1)} px, q ${q.toFixed(1)})`);
    const phi = Math.acos(Math.min(0.999, q / dd)), pts = [tip.slice()];
    const a0 = base + phi, a1 = base + TAU - phi, n = Math.max(8, Math.ceil(((a1 - a0) * q) / 1.6));
    for (let i = 0; i <= n; i++) { const a = a0 + ((a1 - a0) * i) / n; pts.push([c[0] + q * Math.cos(a), c[1] + q * Math.sin(a)]); }
    return pts;
  };

  // A narrow cut along a centre line (points or a Line): width w, flat or pointed ends.
  SJ.slit = function (line, o = {}) {
    const ln = line.p ? line : Line(line, 2);
    const w = o.w ?? SJ.CUT.slit, s0 = o.from || 0, s1 = o.to ?? ln.L, tp = o.taper ?? 7;
    const Lp = [], Rp = [], steps = Math.max(2, Math.ceil((s1 - s0) / 2.5));
    for (let i = 0; i <= steps; i++) {
      const s = s0 + ((s1 - s0) * i) / steps, c = pointAt(ln, s), N = perp(tangentAt(ln, s));
      let h = w / 2;
      if (o.pointStart) h *= Math.min(1, Math.pow(Math.max(0, s - s0) / tp, 0.7));
      if (o.pointEnd) h *= Math.min(1, Math.pow(Math.max(0, s1 - s) / tp, 0.7));
      if (o.endW != null) h *= 1 + (o.endW / w - 1) * ((s - s0) / (s1 - s0));
      Lp.push(add(c, mul(N, h))); Rp.push(add(c, mul(N, -h)));
    }
    return dedupe(Lp.concat(Rp.reverse()));
  };

  // A leaf cut as cells: its blade, a midrib bridge, and side veins (bridges) alternating on the two halves.
  // Built in a local frame (base 0,0; tip len,0), bent, then turned to `angle` (degrees) with its base at `at`.
  // o: { at, angle, len, wid, veins: [upper, lower], v0, v1 (where the veins start, as a share of the length),
  //      veinAngle (deg), asym (lower half / upper half), skew (where it is widest), round, bend (px at the tip) }
  SJ.leaf = function (o, rng) {
    const b = SJ.CUT.bridge, Lf = o.len, Wd = o.wid, lo = o.asym ?? 0.9, skew = o.skew ?? 0.82, pw = o.round ?? 0.85;
    const N = Math.max(30, Math.round(Lf / 1.5)), up = [], dn = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, h = (Wd / 2) * Math.pow(Math.sin(Math.PI * Math.pow(t, skew)), pw);
      up.push([t * Lf, h]); dn.push([t * Lf, -h * lo]);
    }
    const outline = up.concat(dn.reverse().slice(1, -1));
    const va = (o.veinAngle ?? 50) * D, v0 = o.v0 ?? 0.2, v1 = o.v1 ?? 0.78;
    const sound = (c) => c.length >= 3 && Math.abs(area(c)) >= 40 && (2 * Math.abs(area(c))) / perimeter(c) >= 2.2;
    // A leaf is never cut with a cell missing from its body: when a cell past the first vein would be too small or too
    // thin to cut, the whole leaf is cut again with one vein fewer a side, and below that without its midrib. Only the
    // little cell at the base, below the first of two or more veins, may be left uncut (paper, as cutters leave it).
    // veins: null cuts the leaf whole, without a midrib.
    const solid = o.veins === null;
    let veins = solid ? [0, 0] : (o.veins || [3, 3]).slice(), midrib = !solid, cells;
    for (;;) {
      cells = [];
      let bad = false;
      for (const sg of [1, -1]) {
        const half = midrib ? clip(outline, (p) => sg * p[1] - b / 2) : sg > 0 ? outline : [];
        if (!midrib && sg < 0) continue;
        const n = midrib ? (sg > 0 ? veins[0] : veins[1]) : 0, roots = [], ms = [];
        for (let k = 0; k < n; k++) {
          roots.push(Lf * (v0 + ((v1 - v0) * (k + (sg > 0 ? 0 : 0.5))) / Math.max(1, n - 0.5)));
          const a = va + (rng() - 0.5) * 8 * D;
          ms.push([Math.sin(a), -sg * Math.cos(a)]);   // unit normal of the vein, toward the tip
        }
        for (let k = 0; k <= n; k++) {
          let c = half;
          if (k > 0) c = clip(c, keep([roots[k - 1], 0], ms[k - 1], b / 2));
          if (k < n) c = clip(c, keep([roots[k], 0], mul(ms[k], -1), b / 2));
          if (sound(c)) cells.push(c); else if (!(k === 0 && n > 1)) bad = true;
        }
      }
      if (!bad || !midrib) break;
      if (veins[0] + veins[1] > 0) veins = veins.map((v) => Math.max(0, v - 1)); else midrib = false;
    }
    // the bend curves the midrib (bend px off straight at the tip) and carries every point along the midrib's normal,
    // so the midrib keeps its width and the veins theirs (a shear would narrow them)
    const th = o.angle * D, bend = o.bend || 0, k2 = (2 * bend) / (Lf * Lf);
    const place = (p) => {
      const x = p[0], sl = k2 * x, n = Math.hypot(1, sl);
      return add(o.at, rot([x - (p[1] * sl) / n, (bend * x * x) / (Lf * Lf) + p[1] / n], th));
    };
    return cells.map((c) => densify(c, 3).map(place));
  };

  // A round flower head (the kadamb's): a near-circle ball ringed by a fringe of short teardrop rays, every ray
  // bridged to the next and to the ball.
  SJ.sunburst = function (c, r, rng, o = {}) {
    const b = SJ.CUT.bridge;
    const n = o.rays ?? Math.max(10, Math.min(16, Math.round(r * 0.55))), s = Math.sin(Math.PI / n);
    const q = (0.9 * (2 * r * s - b)) / (2 + 2 * s);   // the widest round end that keeps a bridge between rays
    const core = Math.min(o.core ?? r * 0.46, 0.95 * r - 2.6 * q - b - 1);   // leave every ray at least 1.6 q long
    const holes = [SJ.nearCircle(c, core, Math.max(12, Math.min(22, Math.round(core * 1.6))), 0.9, rng)];
    const rIn = core + b + 1;
    if (0.95 * r - q - rIn < 1.4 * q) throw new Error(`sanjhi: a flower head of r ${r} is too small for its rays`);
    const a0 = rng() * TAU;
    for (let k = 0; k < n; k++) {
      const a = a0 + (k * TAU) / n + (rng() - 0.5) * 0.05, rr = r * (0.95 + rng() * 0.05), u = [Math.cos(a), Math.sin(a)];
      holes.push(SJ.teardrop(add(c, mul(u, rIn)), add(c, mul(u, rr - q)), q));
    }
    return holes;
  };

  // A small five-petal flower: a dot of an eye and five teardrop petals (r 20-26 keeps every bridge at 5 px);
  // o.aspect sets a petal's length over its width (2: a slender petal that reads as a petal, not a dot, at phone size).
  SJ.flower5 = function (c, r, rng, o = {}) {
    const b = SJ.CUT.bridge, eye = o.eye ?? 2.6, n = o.petals || 5;
    const holes = [SJ.nearCircle(c, eye, Math.max(7, Math.round(eye * 2.6)), 0.3, rng)];
    const rIn = eye + b + 0.6, s = Math.sin(Math.PI / n);
    let q = Math.min((0.9 * (2 * r * s - b)) / (2 + 2 * s), (0.95 * r - rIn) / 2.4);   // bridged, and long enough to be a petal
    if (o.aspect) q = Math.min(q, (0.975 * r - rIn) / (2 * o.aspect));
    const a0 = (o.turn ?? rng() * 72) * D;
    for (let k = 0; k < n; k++) {
      const a = a0 + (k * TAU) / n + (rng() - 0.5) * 0.06, rr = r * (0.95 + rng() * 0.05), u = [Math.cos(a), Math.sin(a)];
      holes.push(SJ.teardrop(add(c, mul(u, rIn)), add(c, mul(u, rr - q)), q));
    }
    return holes;
  };

  // A lotus pad seen at a slant: a near-ellipse cut as cells between radial vein bridges round a paper hub, the
  // pad's notch left as a wedge of paper. o: { c, rx, ry, tilt (deg), veins, notch (deg, in circle space),
  // notchWidth (deg), hub (share of the radius) }
  SJ.pad = function (o) {
    const b = SJ.CUT.bridge, th = (o.tilt || 0) * D, C = o.c;
    const toW = (a) => add(C, rot([o.rx * Math.cos(a), o.ry * Math.sin(a)], th));
    const outline = [], n = Math.ceil((Math.PI * (o.rx + o.ry)) / 1.5);
    for (let i = 0; i < n; i++) outline.push(toW((i / n) * TAU));
    const radius = (v) => { const u = rot(v, -th); return 1 / Math.hypot(u[0] / o.rx, u[1] / o.ry); };
    const m = o.veins || 7, nt = (o.notch ?? 90) * D, nw = (o.notchWidth ?? 12) * D;
    const A = [];
    for (let j = 0; j <= m; j++) A.push(nt + nw / 2 + (j * (TAU - nw)) / m);
    const U = A.map((a) => unit(sub(toW(a), C)));
    const cells = [];
    for (let j = 0; j < m; j++) {
      const u0 = U[j], u1 = U[j + 1];
      let m0 = perp(u0); if (dot(m0, u1) < 0) m0 = mul(m0, -1);
      let m1 = perp(u1); if (dot(m1, u0) < 0) m1 = mul(m1, -1);
      const bis = unit(add(u0, u1));
      let c = clip(outline, keep(C, m0, b / 2));
      c = clip(c, keep(C, m1, b / 2));
      c = clip(c, keep(C, bis, (o.hub ?? 0.3) * radius(bis)));
      if (c.length >= 3 && Math.abs(area(c)) > 40) cells.push(c);
    }
    return cells;
  };

  // A fan of petals from one base (the open lotus): each petal a pointed blade, split from its neighbours along
  // the bisector of their axes by a bridge, and cut off at `d0` from the base (the receptacle stays paper).
  // o: { base, up (deg), d0, petals: [{ a (deg from up), len, wid }] }
  SJ.petalFan = function (o) {
    const b = SJ.CUT.bridge, B = o.base, P = o.petals;
    const axes = P.map((p) => dirOf(o.up + p.a));
    const out = [];
    P.forEach((p, i) => {
      const d = axes[i], start = add(B, mul(d, o.d0 * 0.6));
      const N = 40, up = [], dn = [];
      for (let k = 0; k <= N; k++) {
        const t = k / N, h = (p.wid / 2) * Math.pow(Math.sin(Math.PI * Math.pow(t, p.skew ?? 1.15)), 0.75);
        up.push([t * p.len, h]); dn.push([t * p.len, -h * (p.asym ?? 1)]);
      }
      const th = Math.atan2(d[1], d[0]);
      let c = up.concat(dn.reverse().slice(1, -1)).map((q) => add(start, rot(q, th)));
      for (const j of [i - 1, i + 1]) {
        if (j < 0 || j >= P.length) continue;
        const bis = unit(add(d, axes[j]));
        let m = perp(bis); if (dot(m, d) < 0) m = mul(m, -1);
        c = clip(c, keep(B, m, b / 2));
      }
      c = clip(c, keep(B, d, o.d0));
      const parts = o.midrib ? [clip(c, keep(B, perp(d), b / 2)), clip(c, keep(B, mul(perp(d), -1), b / 2))] : [c];
      for (const q of parts) if (q.length >= 3 && Math.abs(area(q)) > 40) out.push(q);
    });
    return out;
  };

  // ------------------------------------------------------------------ the grid: where the holes are, for spacing
  function Grid(cell) { this.c = cell || 24; this.m = new Map(); this.holes = []; }
  Grid.prototype._each = function (x0, y0, x1, y1, f) {
    const c = this.c;
    for (let i = Math.floor(x0 / c), i1 = Math.floor(x1 / c); i <= i1; i++)
      for (let j = Math.floor(y0 / c), j1 = Math.floor(y1 / c); j <= j1; j++) if (f(i * 8192 + j) === false) return false;
    return true;
  };
  Grid.prototype.addSegs = function (segs, h) {
    for (const [a, b] of segs) {
      const seg = [a, b, h];
      this._each(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), (key) => {
        let L = this.m.get(key); if (!L) this.m.set(key, (L = [])); L.push(seg);
      });
    }
  };
  Grid.prototype.add = function (pts, motif) {
    const h = { id: this.holes.length, pts, motif, bb: bbox(pts) };
    this.holes.push(h);
    this.addSegs(pts.map((a, k) => [a, pts[(k + 1) % pts.length]]), h);
    return h;
  };
  // is polygon pts at least need(h) px from every stored hole h, and outside all of them?
  Grid.prototype.clear = function (pts, need, reach) {
    reach = reach || SJ.CUT.gap + 1;
    for (let k = 0, n = pts.length; k < n; k++) {
      const a = pts[k], b = pts[(k + 1) % n];
      const ok = this._each(Math.min(a[0], b[0]) - reach, Math.min(a[1], b[1]) - reach, Math.max(a[0], b[0]) + reach, Math.max(a[1], b[1]) + reach, (key) => {
        const L = this.m.get(key); if (!L) return true;
        for (const s of L) if (segDist(a, b, s[0], s[1]) < need(s[2])) { this.hit = s[2].motif; return false; }
        return true;
      });
      if (!ok) return false;
    }
    const bb = bbox(pts);
    for (const h of this.holes) {
      if (h.bb.x1 < bb.x0 || h.bb.x0 > bb.x1 || h.bb.y1 < bb.y0 || h.bb.y0 > bb.y1) continue;
      if (inside(pts[0], h.pts) || inside(h.pts[0], pts)) { this.hit = h.motif; return false; }
    }
    return true;
  };
  Grid.prototype.pointClear = function (p, need, self) {
    const ok = this._each(p[0] - need, p[1] - need, p[0] + need, p[1] + need, (key) => {
      const L = this.m.get(key); if (!L) return true;
      for (const s of L) if (s[2] !== self && ptSeg(p, s[0], s[1]) < need) return false;
      return true;
    });
    if (!ok) return false;
    for (const h of this.holes) if (h !== self && p[0] >= h.bb.x0 && p[0] <= h.bb.x1 && p[1] >= h.bb.y0 && p[1] <= h.bb.y1 && inside(p, h.pts)) return false;
    return true;
  };
  // the smallest distance from polygon pts to any stored hole other than those skip(h) excludes
  Grid.prototype.nearest = function (pts, reach, skip) {
    let best = Infinity, who = null;
    for (let k = 0, n = pts.length; k < n; k++) {
      const a = pts[k], b = pts[(k + 1) % n];
      this._each(Math.min(a[0], b[0]) - reach, Math.min(a[1], b[1]) - reach, Math.max(a[0], b[0]) + reach, Math.max(a[1], b[1]) + reach, (key) => {
        const L = this.m.get(key); if (!L) return true;
        for (const s of L) { if (skip && skip(s[2])) continue; const d = segDist(a, b, s[0], s[1]); if (d < best) { best = d; who = s[2]; } }
        return true;
      });
    }
    return { d: best, h: who };
  };
  SJ.Grid = Grid;

  // Can these holes go in? They must keep the margin, stay out of the forbidden rectangles (G.forbid), keep a
  // bridge (4 px) from their kin (the motif they grow from) and a gap (8 px) from everything else.
  SJ.fits = function (G, holes, kin) {
    const M = SJ.CUT.margin, K = new Set(kin || []);
    for (const pts of holes) {
      for (const p of pts) {
        if (p[0] < M || p[1] < M || p[0] > W - M || p[1] > H - M) { G.why = 'margin'; return false; }
        for (const f of G.forbid || []) if (p[0] > f.x0 && p[0] < f.x1 && p[1] > f.y0 && p[1] < f.y1) { G.why = 'field'; return false; }
      }
      if (!G.clear(pts, (h) => (K.has(h.motif) ? SJ.CUT.minBridge + 0.2 : SJ.CUT.gap))) { G.why = 'spacing: ' + G.hit; return false; }
    }
    return true;
  };
  // put holes in if they fit (after the scissors); returns true when they went in
  // (kin: the motifs these holes may come within a bridge of; everything else, their own motif included, needs a gap)
  SJ.put = function (G, holes, motif, kin, rng) {
    const cut = rng ? holes.map((h) => SJ.scissor(h, rng)) : holes;
    if (!SJ.fits(G, cut, kin || [])) return false;
    for (const h of cut) G.add(h, motif);
    return true;
  };

  // ------------------------------------------------------------------ the grove (identical on every card)
  // The kadamb (Neolamarckia cadamba) of the Yamuna banks, standing in the bottom-left corner as the tree grows: a
  // straight trunk, limbs held out nearly level in three tiers, large broad ovate leaves in opposite pairs (each cut
  // as its two halves either side of a midrib) and round flower heads, golf balls, at the limbs' tips. Its bark is
  // short lens-shaped fissures staggered from lane to lane, so no cross bridge runs through a limb (long lanes with
  // level ties read as bamboo). Every coordinate is placed by hand.

  // Bark fissures in `n` lanes along a limb, from arc length sa to sb: each fissure o.len px long (10-25 on the
  // trunk), pointed at both ends, and no fissure ends level with one in the lane beside it.
  function bark(G, name, ln, w, sa, sb, n, rng, o = {}) {
    const b = SJ.CUT.bridge, gap = SJ.CUT.bark, R = o.len || [10, 25], kin = [name, ...(o.kin || [])];
    const lw = (t) => (w(t) - (n - 1) * b) / n;
    const fissure = (k, s0, s1) => {
      if (s1 - s0 < 7) return;
      const pts = [], steps = Math.max(3, Math.ceil((s1 - s0) / 2));
      for (let i = 0; i <= steps; i++) {
        const t = s0 + ((s1 - s0) * i) / steps, c = pointAt(ln, t), N = perp(tangentAt(ln, t));
        pts.push(add(c, mul(N, -w(t) / 2 + k * (lw(t) + b) + lw(t) / 2)));
      }
      const tp = Math.min(o.taper ?? 5, (s1 - s0) / 3);
      const hole = SJ.slit(Line(pts, 1.5), { w: lw(s0), endW: lw(s1), pointStart: true, pointEnd: true, taper: tp });
      const cut = SJ.scissor(hole, rng);
      if (SJ.fits(G, [cut], kin)) G.add(cut, name); else G.dropped = (G.dropped || 0) + 1;
    };
    let prev = [];
    for (let k = 0; k < n; k++) {
      const mine = [];
      let s = sa + rng() * 3;
      if (k % 2) {   // every other lane opens with a short fissure, so its bridges fall between the next lane's
        const z0 = s + 0.45 * (R[0] + R[1]) * (0.8 + rng() * 0.4) - R[0];
        if (z0 - s >= 7) { fissure(k, s, z0); mine.push(z0 + gap / 2); s = z0 + gap; }
      }
      while (s < sb - R[0] * 0.6) {
        let z = Math.min(sb, s + R[0] + rng() * (R[1] - R[0]));
        if (sb - z < R[0] * 0.7) z = sb - rng() * 3;
        for (const e of prev) if (z < sb - 4 && Math.abs(e - gap / 2 - z) < 7) z = Math.min(sb, e - gap / 2 + 8 + rng() * 3);
        fissure(k, s, z);
        mine.push(z + gap / 2);
        s = z + gap;
      }
      prev = mine;
    }
  }
  // a limb: a centre line through hand-placed points, its widths ([arc length, px]; -1 = the tip) and its bark, in
  // as many lanes as each stretch holds (o.lanes: [[from, to, lanes], ...]); a limb that grows from another (o.parent)
  // starts where its end is a gap clear of the parent's outline
  function limb(G, name, pts, wt, rng, o = {}) {
    const ln = Line(pts, 2), w = (s) => piece(s, wt.map(([t, v]) => [t < 0 ? ln.L : t, v]));
    let from = 0;
    const P = o.parent;
    if (P) {
      const off = (p) => {
        let best = Infinity, bs = 0;
        for (let i = 0; i < P.ln.p.length; i++) { const d = len(sub(p, P.ln.p[i])); if (d < best) { best = d; bs = P.ln.S[i]; } }
        return best - P.w(bs) / 2;
      };
      for (; from < ln.L / 2; from += 1) {
        const c = pointAt(ln, from), N = perp(tangentAt(ln, from)), h = w(from) / 2;
        if (Math.min(off(c), off(add(c, mul(N, h))), off(add(c, mul(N, -h)))) >= SJ.CUT.gap) break;
      }
    }
    const lanes = o.lanes || [[0, -1, w(0) >= 18 ? 2 : 1]];
    lanes.forEach(([a, z, n], i) => {
      const sa = Math.max(from, a + (i ? SJ.CUT.bark / 2 : 0)), sb = (z < 0 ? ln.L : z) - (i < lanes.length - 1 ? SJ.CUT.bark / 2 : 0);
      if (sb - sa > 8) bark(G, name, ln, w, sa, sb, n, rng, { len: o.len, kin: P ? [P.name] : [] });
    });
    return { name, ln, w, from };
  }

  // a leaf on a stalk from the edge of a branch, at arc length s, on side sg (+1 or -1), turned `spread` degrees
  // from the branch toward its tip; tries nearby angles and smaller sizes until it fits
  function leafOn(G, br, s, sg, o, rng) {
    const c = pointAt(br.ln, s), d = tangentAt(br.ln, s), N = perp(d);
    const edge = add(c, mul(N, (sg * br.w(s)) / 2));
    const turns = o.turns || [0, 9, -9, 18, -18, 27, -27, 36];
    let why0 = null;   // what stopped the first (unturned, full-size) try: the useful reason when nothing fits
    for (const sc of o.scales || [1, 0.9, 0.8, 0.7]) for (const t of turns) {
      const pd = rot(d, sg * (o.spread + t) * D);
      const p0 = add(edge, mul(pd, SJ.CUT.gap - 1)), p1 = add(p0, mul(pd, o.stalk));
      const holes = [SJ.slit([p0, p1], { w: SJ.CUT.slit, pointStart: false })];
      const r2 = Craft.rng(Math.floor(rng() * 1e9));
      const cells = SJ.leaf({ ...o, veins: o.veinsBy ? o.veinsBy(o.len * sc) : o.veins,
        at: add(p1, mul(pd, SJ.CUT.bridge + 1.5)), angle: angOf(pd) + sg * (o.lean || 0), len: o.len * sc, wid: o.wid * sc,
        bend: sg * (o.bend || 0) * sc, asym: o.asym }, r2);
      holes.push(...cells);
      const cut = holes.map((h) => SJ.scissor(h, rng));
      if (SJ.fits(G, cut, [br.name, ...(G.lace || [])])) { cut.forEach((h) => G.add(h, br.name + '-leaf')); return true; }
      why0 = why0 || G.why;
    }
    G.why = why0;
    return false;
  }
  // a flower head on a short stalk from the edge of a branch (or at its tip when s >= the branch's length)
  function headOn(G, br, s, sg, o, rng) {
    const tip = s >= br.ln.L - 0.5;
    const c = pointAt(br.ln, Math.min(s, br.ln.L)), d = tangentAt(br.ln, Math.min(s, br.ln.L)), N = perp(d);
    for (const t of o.turns || [0, 10, -10, 20, -20, 30, -30]) {
      const pd = tip ? rot(d, t * D) : rot(d, sg * (o.spread + t) * D);
      const edge = tip ? add(c, mul(d, SJ.CUT.bark)) : add(c, mul(N, (sg * br.w(s)) / 2));
      const holes = [];
      let p1 = edge;
      if (o.stalk > 0) {
        const p0 = add(edge, mul(pd, SJ.CUT.gap - 1));
        p1 = add(p0, mul(pd, o.stalk));
        holes.push(SJ.slit([p0, p1], { w: SJ.CUT.slit }));
      }
      const ctr = add(p1, mul(pd, SJ.CUT.bridge + 1 + o.r));
      holes.push(...SJ.sunburst(ctr, o.r, rng, { rays: o.rays }));
      const cut = holes.map((h) => SJ.scissor(h, rng));
      if (SJ.fits(G, cut, [br.name])) { cut.forEach((h) => G.add(h, br.name + '-head')); return ctr; }
    }
    return null;
  }

  // Leaves in opposite pairs all along a limb, from arc length `from` to `to`, a node every step[0]-step[1] px; sizes
  // run from len[0] to len[1]; each pair tries its own angles, so the crown fills the way a tree's does. The kadamb's
  // leaves are cut open, as two halves either side of a midrib bridge (veins [0, 0]).
  function dress(G, br, o, rng) {
    const R = (a) => a[0] + rng() * (a[1] - a[0]);
    let s = o.from, i = 0;
    while (s <= o.to) {
      const t = (s - o.from) / Math.max(1, o.to - o.from), L0 = o.len[0] + (o.len[1] - o.len[0]) * t;
      for (const sg of i % 2 ? [-1, 1] : [1, -1]) {
        if (o.sides && !o.sides.includes(sg)) continue;
        const L = L0 * (0.94 + rng() * 0.12), Wd = L * (o.ratio || 0.5) * (0.95 + rng() * 0.1);
        const ok = leafOn(G, br, s, sg, { veins: [0, 0], skew: 0.8, round: 0.8, stalk: o.stalk || 8,
          spread: R(o.spread), len: L, wid: Wd, bend: 5, asym: 0.88 + rng() * 0.12, lean: (rng() - 0.5) * 8,
          turns: [0, 9, -9, 18, -18, 27, -27, 36, -36], scales: o.scales || [1, 0.9, 0.8, 0.72] }, rng);
        if (!ok && !G.quiet) (G.missed = G.missed || []).push(`${br.name}@${Math.round(s)}${sg > 0 ? '+' : '-'} (${G.why})`);
      }
      s += R(o.step); i++;
    }
  }

  function kadamb(G, rng) {
    // the trunk, straight from the ground, narrowing at each tier where limbs leave it; its bark in five lanes at
    // the foot, four, three and two above the tiers, and one in the leader
    const trunk = limb(G, 'kd-trunk', [[232, 1876], [234, 1800], [237, 1722], [241, 1640], [245, 1560], [248, 1500], [250, 1470]],
      [[0, 62], [150, 50], [156, 45], [266, 37], [272, 33], [372, 25], [378, 21], [-1, 9]], Craft.rng(61),
      { lanes: [[0, 152, 5], [154, 270, 4], [270, 375, 3], [375, -1, 1]], len: [12, 25] });
    // three tiers of limbs held out nearly level, each rising a little toward its tip (the lowest the widest)
    const T = (nm, seed, pts, w0, n2) => limb(G, nm, pts, [[0, w0], [n2, w0 * 0.62], [-1, 7]], Craft.rng(seed),
      { parent: trunk, lanes: [[0, n2, 2], [n2, -1, 1]], len: [28, 52] });
    const aL = T('kd-a-left', 62, [[218, 1722], [180, 1716], [140, 1708], [106, 1696]], 22, 50);
    const aR = T('kd-a-right', 63, [[256, 1724], [304, 1720], [362, 1714], [420, 1706], [468, 1694], [500, 1680]], 24, 110);
    const bL = T('kd-b-left', 64, [[226, 1608], [186, 1602], [142, 1594], [102, 1582], [74, 1566]], 20, 60);
    const bR = T('kd-b-right', 65, [[260, 1610], [314, 1604], [372, 1596], [428, 1584], [470, 1568]], 21, 90);
    const cL = T('kd-c-left', 60, [[234, 1502], [200, 1496], [162, 1488], [128, 1476]], 16, 40);
    const cR = T('kd-c-right', 59, [[264, 1504], [306, 1498], [352, 1490], [392, 1478]], 17, 50);
    // the crown is cut as lace: a leaf may come within a bridge of any other leaf or head of the tree, not a gap
    G.lace = [trunk, aL, aR, bL, bR, cL, cR].flatMap((br) => [br.name + '-leaf', br.name + '-head']);
    const r = Craft.rng(66);
    const hd = (br, s, sg, o) => headOn(G, br, s, sg, o, r) || (G.missed = G.missed || []).push(`head ${br.name}@${Math.round(s)} (${G.why})`);
    // the round flower heads first, at the tips: they are the tree's focus
    hd(trunk, trunk.ln.L, 1, { r: 23, stalk: 0 });
    hd(bR, bR.ln.L, 1, { r: 25, stalk: 0 });
    hd(aL, aL.ln.L, 1, { r: 24, stalk: 0 });
    // the leaves, in opposite pairs along every limb: broad ovate, 50-70 px, larger toward the trunk
    const rl = Craft.rng(67);
    const tier = (br, from, to, len, spread) => dress(G, br, { from, to, step: [40, 50], len, spread, ratio: 0.5 }, rl);
    tier(cR, 20, 128, [72, 60], [34, 58]);
    tier(cL, 20, 104, [70, 60], [34, 58]);
    tier(bR, 24, 214, [80, 64], [34, 58]);
    tier(bL, 22, 150, [78, 64], [34, 58]);
    tier(aR, 26, 250, [82, 66], [34, 58]);
    tier(aL, 22, 96, [80, 66], [34, 58]);
    // a second, smaller round between the first one's nodes fills the crown the way a tree's younger leaves do
    G.quiet = true;
    const young = (br, from, to, len) => dress(G, br, { from, to, step: [18, 24], len, spread: [36, 84], ratio: 0.5, scales: [1, 0.9, 0.8, 0.7] }, rl);
    for (const len of [[64, 56], [52, 46], [42, 38], [36, 32]]) {
      young(aR, 14, 260, len); young(aL, 12, 110, len); young(bR, 14, 224, len); young(bL, 12, 160, len); young(cR, 10, 140, len);
      young(cL, 10, 116, len); young(trunk, 40, 400, len);
    }
    G.quiet = false;
    G.lace = null;
  }

  // The creeper (lata) down the right edge: it comes over the top edge of the card and forks, one arm curling back
  // above the text, the other a waved stem cut as one slit broken at every node and ending in a curled tip above the
  // card's object. As in a bel, each half-wave makes a pocket on its inner side, and each pocket holds one thing grown
  // from the crest: a heart-shaped leaf (cut open, its two halves either side of a midrib), a five-petal flower or a
  // curled tendril.
  SJ.CREEPER_END = 1300;   // the stem's growing tip; everything below is the object's
  function creeper(G, rng) {
    const name = 'cr-stem', Y0 = 150, X0 = 984, wr = Craft.rng(70), b = SJ.CUT.bridge;
    // half-waves of seeded length (94-120 px), each as deep as a fifth of its length (so the stem never kinks where
    // two meet): it swings like a drawn bel, not a sine
    const halves = [];
    for (let y = Y0, k = 0; y < SJ.CREEPER_END + 40; k++) { const L = 94 + wr() * 26; halves.push({ y0: y, L, A: L * (0.19 + wr() * 0.04), sg: k % 2 ? -1 : 1 }); y += L; }
    const wave = (y) => { const h = halves.find((q) => y < q.y0 + q.L) || halves[halves.length - 1]; return X0 + h.sg * h.A * Math.sin((Math.PI * (y - h.y0)) / h.L); };
    // the fork just under the top margin: the stem comes in over the edge (the stub), the main arm turns right and
    // down the edge, the short arm runs left and curls
    const F = [925, 58];
    const stub = SJ.slit([[922, SJ.CUT.margin + 0.6], [924, F[1] - 5]], { w: SJ.CUT.slit });
    const pts = [[F[0] + 7, F[1] + 2], [946, 64], [968, 72], [988, 98]];
    for (let y = 140; y <= SJ.CREEPER_END - 10; y += 15) pts.push([wave(y), y]);
    pts.push([wave(SJ.CREEPER_END), SJ.CREEPER_END]);
    const ln = Line(pts, 2);
    const arm = Line([[F[0] - 7, F[1] + 3], [904, 66], [880, 70], [856, 82]], 2);
    const sAtY = (y) => { for (let i = 0; i < ln.p.length; i++) if (ln.p[i][1] >= y && ln.p[i][0] > 960) return ln.S[i]; return ln.L; };
    const sAtX = (x) => { for (let i = 0; i < ln.p.length; i++) if (ln.p[i][0] >= x) return ln.S[i]; return 0; };
    // nodes: one on the top edge, then every crest of the wave above the tip
    const crests = halves.filter((h) => h.y0 + h.L / 2 < SJ.CREEPER_END - 50).map((h) => ({ y: h.y0 + h.L / 2, sg: h.sg }));
    const nodes = [{ s: sAtX(952), sg: 1, top: true }, ...crests.map((c) => ({ s: sAtY(c.y), sg: c.sg }))];
    // the stem, cut between the nodes, the stub and the short arm
    const cuts = [stub, SJ.slit(arm, { w: SJ.CUT.slit })];
    let s0 = 0;
    for (const n of nodes) { cuts.push(SJ.slit(ln, { from: s0, to: n.s - 3 })); s0 = n.s + 3; }
    cuts.push(SJ.slit(ln, { from: s0, to: ln.L }));
    for (const c of cuts) { const cut = SJ.scissor(c, rng); if (SJ.fits(G, [cut], [name])) G.add(cut, name); else G.dropped = (G.dropped || 0) + 1; }
    const br = { name, ln, w: () => SJ.CUT.slit };
    const rl = Craft.rng(68);
    const plan = ['leaf', 'leaf', 'leaf', 'flower', 'leaf', 'leaf', 'tendril', 'leaf', 'flower', 'leaf', 'leaf', 'flower', 'leaf', 'tendril'];
    nodes.forEach((n, i) => {
      const what = plan[i] || 'leaf';
      const leaf = () => leafOn(G, br, n.s, n.sg, { veins: [0, 0], stalk: 8 + rl() * 3,
        spread: n.top ? 84 : 40 + rl() * 14, len: 62 + rl() * 8, wid: 40 + rl() * 4, skew: 0.72, round: 0.72, bend: 5,
        asym: 0.86 + rl() * 0.12, lean: (rl() - 0.5) * 10,
        turns: [0, -8, 8, -16, 16, -24, 24, -32], scales: [1, 0.92, 0.84, 0.76] }, rl);
      const ok = what === 'flower' ? flowerOn(G, br, n.s, n.sg, rl) || leaf()
        : what === 'tendril' ? tendrilOn(G, br, n.s, n.sg, rl) || leaf() : leaf();
      if (!ok) (G.missed = G.missed || []).push(`creeper ${what}@${Math.round(n.s)} (${G.why})`);
    });
    // the short arm's end curls up and back; the stem's growing tip curls under
    tendrilAt(G, name, pointAt(arm, arm.L), tangentAt(arm, arm.L - 2), 1, rl, true) || (G.missed = G.missed || []).push('creeper top curl');
    tendrilAt(G, name, pointAt(ln, ln.L), tangentAt(ln, ln.L - 2), -halves[halves.length - 1].sg || 1, rl, true) || (G.missed = G.missed || []).push('creeper tip curl');
  }
  function flowerOn(G, br, s, sg, rng) {
    const c = pointAt(br.ln, s), d = tangentAt(br.ln, s);
    for (const t of [0, -10, 10, -20, 20, 30]) {
      const pd = rot(d, sg * (46 + t) * D);
      const p0 = add(c, mul(pd, SJ.CUT.gap)), p1 = add(p0, mul(pd, 8));
      const r = 29 + rng() * 2, ctr = add(p1, mul(pd, SJ.CUT.bridge + 1 + r));
      const holes = [SJ.slit([p0, p1], { w: SJ.CUT.slit }), ...SJ.flower5(ctr, r, rng, { eye: 4.2, aspect: 2 })].map((h) => SJ.scissor(h, rng));
      if (SJ.fits(G, holes, [br.name])) { holes.forEach((h) => G.add(h, br.name + '-flower')); return true; }
    }
    return false;
  }
  // A tendril: a short lead and one open curl, its radius closing from about 12 px to 6.5 px over four fifths of a
  // turn, so it never comes round past its own start and the paper inside it stays joined to the sheet by a neck of
  // at least 6 px (a tighter spiral leaves strands of 2 px that would tear).
  function tendrilAt(G, kin, p0, d, sg, rng, isTip) {
    for (const t of [0, 15, -15, 30, -30, 45, -45]) {
      const dd = rot(d, sg * t * D), r0 = 11 + rng() * 2;
      const start = isTip ? add(p0, mul(dd, SJ.CUT.bridge + 1)) : p0;
      const reach = add(start, mul(dd, 12));
      const n0 = perp(dd), ctr = add(reach, mul(n0, sg * r0)), a0 = Math.atan2(reach[1] - ctr[1], reach[0] - ctr[0]);
      const pts = [start, reach];
      for (let i = 1; i <= 32; i++) { const u = i / 32, a = a0 + sg * u * 0.8 * TAU, rr = r0 + (6.5 - r0) * u; pts.push([ctr[0] + rr * Math.cos(a), ctr[1] + rr * Math.sin(a)]); }
      const hole = SJ.scissor(SJ.slit(Line(pts, 1.5), { w: 3.6, pointEnd: true, endW: 2.4 }), rng);
      if (SJ.fits(G, [hole], [kin])) { G.add(hole, kin + '-tendril'); return true; }
    }
    return false;
  }
  function tendrilOn(G, br, s, sg, rng) {
    const c = pointAt(br.ln, s), d = tangentAt(br.ln, s), pd = rot(d, sg * 62 * D);
    return tendrilAt(G, br.name, add(c, mul(pd, SJ.CUT.gap)), pd, sg, rng, false);
  }

  // The grove keeps out of the text field, out of the wedding's last line and its clearance (the venue ends at
  // y 1356, so nothing is cut above y 1398 under the text column), and out of the object's slot on every card.
  SJ.grove = function (G) {
    const forbid = G.forbid, S = SJ.SLOT, g = SJ.CUT.gap;
    G.forbid = [...(forbid || []), SJ.FIELD, { x0: 210, x1: 870, y0: SJ.FIELD.y0, y1: 1398 }, { x0: S.x0 - g, x1: W, y0: S.y0 - g, y1: H }];
    kadamb(G, Craft.rng(61));
    creeper(G, Craft.rng(62));
    G.forbid = forbid;
  };

  // ------------------------------------------------------------------ the wedding's object: a lotus pond
  // Shapes that lie behind others: a shape grown outward by b (each corner pushed out along its bisector, sharp
  // corners bevelled), and the part of a polygon outside another, which is how a back petal is cut so that only its
  // tip shows, a bridge clear of the petals in front of it.
  function grow(P, b) {
    const n = P.length, s = Math.sign(area(P)) || 1, out = [];
    for (let i = 0; i < n; i++) {
      const a = P[(i - 1 + n) % n], v = P[i], c = P[(i + 1) % n];
      const e1 = unit(sub(v, a)), e2 = unit(sub(c, v));
      const n1 = mul([e1[1], -e1[0]], s), n2 = mul([e2[1], -e2[0]], s);   // outward normals
      const m = add(n1, n2), ml = len(m), cosh = ml / 2;
      if (cosh < 0.5) { out.push(add(v, mul(n1, b)), add(v, mul(n2, b))); continue; }   // a sharp corner: bevel it
      out.push(add(v, mul(m, b / (ml * cosh))));
    }
    return out;
  }
  // P minus Q (simple polygons, Q's outline met by P's at most a few times): the pieces of P outside Q, largest first
  function minus(P, Q) {
    if (area(P) < 0) P = P.slice().reverse();
    if (area(Q) < 0) Q = Q.slice().reverse();
    const X = [];   // crossings: position along P (i + t), along Q (j + u), point
    for (let i = 0, n = P.length; i < n; i++) {
      const a = P[i], e = sub(P[(i + 1) % n], a);
      for (let j = 0, m = Q.length; j < m; j++) {
        const c = Q[j], f = sub(Q[(j + 1) % m], c), den = crs(e, f);
        if (Math.abs(den) < 1e-12) continue;
        const w = sub(c, a), t = crs(w, f) / den, u = crs(w, e) / den;
        if (t >= 0 && t < 1 && u >= 0 && u < 1) X.push({ p: i + t, q: j + u, pt: add(a, mul(e, t)) });
      }
    }
    if (!X.length) return inside(P[0], Q) ? [] : [P];
    const n = P.length, m = Q.length, at = (A, k) => A[((k % A.length) + A.length) % A.length];
    const byP = X.slice().sort((x, y) => x.p - y.p), byQ = X.slice().sort((x, y) => x.q - y.q);
    byP.forEach((x, k) => { x.kp = k; });
    byQ.forEach((x, k) => { x.kq = k; });
    // a crossing is an exit when P runs on outside Q after it
    for (const x of byP) {
      const nx = byP[(x.kp + 1) % byP.length], pe = nx.p > x.p ? nx.p : nx.p + n, mid = (x.p + pe) / 2;
      const i = Math.floor(mid), t = mid - i;
      x.exit = !inside(lerp(at(P, i), at(P, i + 1), t), Q);
    }
    const pieces = [];
    for (const s0 of byP) {
      if (!s0.exit || s0.used) continue;
      const out = [];
      let x = s0, guard = 0;
      do {
        x.used = true;
        out.push(x.pt);
        // along P, forward, to the next crossing (an entry)
        const e = byP[(x.kp + 1) % byP.length];
        const pe = e.p > x.p ? e.p : e.p + n;
        for (let k = Math.floor(x.p) + 1; k <= Math.floor(pe - 1e-9) && k < x.p + n; k++) out.push(at(P, k));
        out.push(e.pt);
        e.used = true;
        // along Q, backward, to the crossing before it (an exit)
        const y = byQ[(e.kq - 1 + byQ.length) % byQ.length];
        const qe = y.q < e.q ? y.q : y.q - m;
        for (let k = Math.ceil(e.q) - 1; k > qe; k--) out.push(at(Q, k));
        x = y;
      } while (x !== s0 && ++guard < 50);
      const c = dedupe(out);
      if (c.length >= 3 && Math.abs(area(c)) > 1) pieces.push(c);
    }
    return pieces.sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)));
  }
  SJ.grow = grow; SJ.minus = minus;

  // a lotus petal: pointed at both ends, widest at about 0.56 of its length (skew), its axis bent sideways by `bend`
  // px at the tip; from its base `at` along `angle` (deg)
  function petal(at, angle, L, wd, o = {}) {
    const skew = o.skew ?? 1.15, pw = o.round ?? 0.75, bend = o.bend || 0, N = Math.max(40, Math.round(L / 1.5));
    const up = [], dn = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, h = (wd / 2) * Math.pow(Math.sin(Math.PI * Math.pow(t, skew)), pw), y = bend * t * t;
      up.push([t * L, y + h]); dn.push([t * L, y - h]);
    }
    const th = angle * D;
    return up.concat(dn.reverse().slice(1, -1)).map((p) => add(at, rot(p, th)));
  }
  // A lotus seen from the side, as the painters of Braj draw it: a cup of broad pointed petals in two tiers. The
  // front tier (a centre petal and one each side, leaning out and curving back up) is cut whole; the back tier shows
  // only its tips, cut a bridge clear of the front; two short outer petals open wide below; all of them rise out of
  // a small cup (the receptacle), a bridge above it. `s` scales it; `B` is the receptacle's centre.
  SJ.lotusCup = function (B, s, rng) {
    const b = SJ.CUT.bridge + 0.6, j = () => (rng() - 0.5) * 3;   // a bridge, and the scissors' wobble
    const L = (p) => add(B, mul(p, s));
    const cup = [];
    for (let i = 0; i <= 24; i++) { const a = (Math.PI * i) / 24; cup.push(L([17 * Math.cos(a), 3 + 12 * Math.sin(a)])); }
    const cupOff = grow(cup, b);
    const F0 = petal(L([0, 8]), -90 + j(), 92 * s, 46 * s);
    const F1 = petal(L([-10, 6]), -127 + j(), 84 * s, 42 * s, { bend: 16 * s });
    const F2 = petal(L([10, 6]), -53 + j(), 84 * s, 42 * s, { bend: -16 * s });
    const O1 = petal(L([-16, 6]), -170 + j(), 54 * s, 24 * s, { bend: 9 * s, skew: 1 });
    const O2 = petal(L([16, 6]), -10 + j(), 54 * s, 24 * s, { bend: -9 * s, skew: 1 });
    const K1 = petal(L([-4, 4]), -106 + j(), 100 * s, 40 * s);
    const K2 = petal(L([4, 4]), -74 + j(), 100 * s, 40 * s);
    const cut = (P, ...front) => { let pcs = [P]; for (const Q of front) pcs = pcs.flatMap((x) => minus(x, Q)); return pcs.sort((a, b2) => Math.abs(area(b2)) - Math.abs(area(a)))[0]; };
    const f0 = cut(F0, cupOff), f1 = cut(F1, cupOff, grow(f0, b)), f2 = cut(F2, cupOff, grow(f0, b));
    const o1 = cut(O1, cupOff, grow(f1, b)), o2 = cut(O2, cupOff, grow(f2, b));
    const k1 = cut(K1, cupOff, grow(f0, b), grow(f1, b)), k2 = cut(K2, cupOff, grow(f0, b), grow(f2, b));
    return [cup, f0, f1, f2, o1, o2, k1, k2].filter((c) => sound(c, 60)).map((c) => densify(c, 3));
  };
  // A closed lotus bud: a pointed ovoid, its front petal cut whole and the two petals wrapped round it showing
  // either side, a bridge clear of it.
  SJ.lotusBud = function (base, angle, L, wd, rng) {
    const b = SJ.CUT.bridge + 0.6;
    const outer = petal(base, angle, L, wd, { skew: 0.95, round: 0.7 });
    const front = petal(add(base, mul(dirOf(angle), 3)), angle + (rng() - 0.5) * 3, L * 0.97, wd * 0.5, { skew: 1.05, round: 0.8 });
    const sides = minus(outer, grow(front, b));
    return [front, ...sides].filter((c) => sound(c, 60)).map((c) => densify(c, 3));
  };
  // A lotus pad: a near-circle (rx, ry, turned `tilt` degrees) cut as one piece, with its notch a narrow V of paper
  // (`notch` degrees wide, at angle `at`) and its veins paper fingers from the paper hub that stop short of the rim,
  // so the colour runs unbroken round the rim and the pad never reads as a pie. o: { c, rx, ry, tilt, at, notch,
  // veins (fingers), hub }
  SJ.lily = function (o) {
    const C = o.c, th = (o.tilt || 0) * D, rx = o.rx, ry = o.ry, hub = o.hub ?? 9.5, fw = 5.4;
    const rr = (a) => 1 / Math.hypot(Math.cos(a) / rx, Math.sin(a) / ry);   // the rim's radius at polar angle a
    const pt = (a, r) => add(C, rot([r * Math.cos(a), r * Math.sin(a)], th));
    const at = (o.at ?? 90) * D, half = ((o.notch ?? 24) / 2) * D;
    const hh = Math.asin(Math.min(0.95, 3.25 / hub)), fh = Math.asin(Math.min(0.95, fw / 2 / hub));
    // round the rim from one lip of the notch to the other
    const P = [], rimN = Math.ceil((TAU * Math.max(rx, ry)) / 2.5);
    for (let i = 0; i <= rimN; i++) { const a = at + half + ((TAU - 2 * half) * i) / rimN; P.push(pt(a, rr(a))); }
    // in along the notch's far edge to the hub (the notch is still 6.5 px wide there), back round the hub past every
    // vein finger, and out along the notch's near edge
    const vs = o.veins ?? 6, fingers = [], lo = at + hh + fh + 4 * D, hi = at + TAU - hh - fh - 4 * D;
    for (let k = 0; k < vs; k++) fingers.push(lo + ((hi - lo) * k) / (vs - 1));
    let prev = at + TAU - hh;
    const arcTo = (a1) => { const n = Math.max(1, Math.ceil(((prev - a1) * hub) / 1.5)); for (let i = 0; i <= n; i++) P.push(pt(prev - ((prev - a1) * i) / n, hub)); prev = a1; };
    for (const fa of fingers.slice().reverse()) {
      arcTo(fa + fh);
      const tip = rr(fa) * (o.reach ?? 0.74), u = rot([Math.cos(fa), Math.sin(fa)], th), nrm = perp(u);
      P.push(add(pt(fa, tip), mul(nrm, 1.9)), pt(fa, tip + 1.6), add(pt(fa, tip), mul(nrm, -1.9)));
      prev = fa - fh;
    }
    arcTo(at + hh);
    const out = dedupe(P);
    out.noNick = true;
    return out;
  };

  // The kamal talai of Braj painting, cut: a lotus open in a cup on its stem, a closed bud on a second stem, lotus
  // pads (one raised on its stalk, two floating), and staggered rows of water slits that run left under the kadamb
  // to its roots (the Yamuna bank). It keeps below y 1440, under the wedding's longer text.
  SJ.lotusPond = function (G, rng) {
    const name = 'pond';
    G.forbid = [SJ.FIELD];
    const miss = (what) => (G.missed = G.missed || []).push(`${what} (${G.why})`);
    const put = (holes, what, kin, motif) => SJ.putAll(G, holes, motif || name, kin || [], rng) || miss(what);
    // the lotus, its stem, the bud and its stem
    const B = [806, 1642];
    put(SJ.lotusCup(B, 1.16, rng), 'lotus', [], name + '-lotus');
    put([SJ.slit([[806, 1670], [809, 1712], [812, 1758]], { w: 4.6 })], 'lotus stem', [name + '-lotus']);
    put(SJ.lotusBud([672, 1660], -93, 78, 48, rng), 'bud', [], name + '-bud');
    put([SJ.slit([[672, 1668], [667, 1712], [669, 1758]], { w: 4.2 })], 'bud stem', [name + '-bud']);
    // a pad raised on its stalk at the right, and two floating on the water
    put([SJ.lily({ c: [952, 1648], rx: 52, ry: 38, tilt: -8, at: 100, notch: 24, veins: 6 })], 'raised pad', [], name + '-pad');
    put([SJ.slit([[950, 1696], [953, 1730], [951, 1760]], { w: 4.2 })], 'pad stalk', [name + '-pad']);
    put([SJ.lily({ c: [704, 1810], rx: 64, ry: 30, tilt: 3, at: 96, notch: 26, veins: 7 })], 'pad 1', [], name + '-pad');
    put([SJ.lily({ c: [918, 1828], rx: 52, ry: 24, tilt: -4, at: 70, notch: 26, veins: 6 })], 'pad 2', [], name + '-pad');
    // water: staggered rows of slits, gently waved, left out wherever anything else is cut
    const rows = [[1772, 560, 1030], [1804, 330, 1030], [1836, 270, 1030], [1864, 250, 1030]];
    rows.forEach(([y, x0, x1], ri) => {
      let x = x0 + (ri % 2 ? 26 : 0) + rng() * 20;
      while (x < x1 - 24) {
        const Ls = 34 + rng() * 62, xe = Math.min(x1, x + Ls), amp = 1.2 + rng() * 0.8, ph = rng() * TAU, yy = y + (rng() - 0.5) * 4;
        const pts = [];
        for (let k = 0; k <= 8; k++) { const xx = x + ((xe - x) * k) / 8; pts.push([xx, yy + amp * Math.sin(ph + ((xx - x) / 38) * TAU * 0.5)]); }
        if (xe - x > 24) SJ.put(G, [SJ.slit(pts, { w: 4, pointStart: true, pointEnd: true, taper: 9 })], name, [], rng);
        x = xe + 18 + rng() * 22;
      }
    });
    G.forbid = null;
  };

  // ================================================================== stage 2: the four function cards' objects
  // Each is SJ.<name> = function (G, rng), called by SJ.render after the grove, like SJ.lotusPond. They use the same
  // primitives, the same bridge (5 px), slit (4 px), gap (8 px) and scissor runs, so the five cards are cut by one
  // hand. A piece made of several cells goes in through SJ.putAll, which also checks its cells against each other.

  // put a batch of holes in only if every one fits, against the sheet and against the others in the batch
  function selfClear(holes) {
    const T = new Grid(24);
    for (const h of holes) {
      if (!T.clear(h, () => SJ.CUT.minBridge + 0.2)) return false;
      T.add(h, 'self');
    }
    return true;
  }
  SJ.putAll = function (G, holes, motif, kin, rng) {
    const cut = holes.filter((h) => h && h.length >= 3).map((h) => {
      const c = rng ? SJ.scissor(h, rng) : h;
      if (h.noNick) c.noNick = true;
      return c;
    });
    if (!cut.length) { G.why = 'empty'; return false; }
    if (!selfClear(cut)) { G.why = 'self'; return false; }
    if (!SJ.fits(G, cut, kin || [])) return false;
    for (const h of cut) { const g = G.add(h, motif); if (h.noNick) g.noNick = true; }
    return true;
  };
  const missed = (G, what) => { (G.missed = G.missed || []).push(`${what} (${G.why})`); return false; };
  // a cell worth cutting: big enough, and not a sliver (twice its area over its perimeter, about its width, over 2.2 px)
  const sound = (c, minA) => c && c.length >= 3 && Math.abs(area(c)) >= (minA || 40) && (2 * Math.abs(area(c))) / perimeter(c) >= 2.2;

  // a closed Catmull-Rom curve through hand-placed points
  function loop(pts, step) {
    const n = pts.length, out = [];
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      const m = Math.max(2, Math.ceil(len(sub(p2, p1)) / step));
      for (let k = 0; k < m; k++) {
        const t = k / m, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 +
          (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3)));
      }
    }
    return out;
  }
  // the first crossing of the ray o + t v (t > 0) with the outline of P: { t, i (edge), u (along it), p }
  function hitRay(P, o, v) {
    let best = null;
    for (let i = 0, n = P.length; i < n; i++) {
      const a = P[i], e = sub(P[(i + 1) % n], a), den = crs(v, e);
      if (Math.abs(den) < 1e-12) continue;
      const w = sub(a, o), t = crs(w, e) / den, u = crs(w, v) / den;
      if (t > 1e-9 && u >= 0 && u < 1 && (!best || t < best.t)) best = { t, i, u, p: add(o, mul(v, t)) };
    }
    return best;
  }
  // the outline of P from hit A to hit B, going with the vertex order or against it: [A, ...vertices, B]
  function between(P, A, B, forward) {
    const n = P.length, pa = A.i + A.u, pb = B.i + B.u, out = [A.p];
    if (forward) {
      let span = pb - pa; if (span <= 0) span += n;
      for (let k = Math.floor(pa) + 1; k < pa + span; k++) out.push(P[k % n]);
    } else {
      let span = pa - pb; if (span <= 0) span += n;
      for (let k = Math.ceil(pa) - 1; k > pa - span; k--) out.push(P[((k % n) + n) % n]);
    }
    out.push(B.p);
    return out;
  }
  function midOf(path) {
    let L = 0;
    const S = [0];
    for (let i = 1; i < path.length; i++) { L += len(sub(path[i], path[i - 1])); S.push(L); }
    for (let i = 1; i < path.length; i++) if (S[i] >= L / 2) return lerp(path[i - 1], path[i], (L / 2 - S[i - 1]) / (S[i] - S[i - 1] || 1));
    return path[0];
  }
  // the outline of P from A round to B, the way that keeps out of the region `avoid` marks
  function around(P, A, B, avoid) {
    const f = between(P, A, B, true);
    return avoid(midOf(f)) ? between(P, A, B, false) : f;
  }
  // P with a wedge taken out of it: the apex X lies inside P, the wedge's edges run from X along u1 and u2 out
  // through the outline, and inW(p) says whether p lies in the wedge
  function cutWedge(P, X, u1, u2, inW) {
    const A = hitRay(P, X, u1), B = hitRay(P, X, u2);
    if (!A || !B) return P;
    return dedupe([...around(P, A, B, inW), X]);
  }
  // where the line through a with normal ma meets the line through c with normal mc
  function meet(a, ma, c, mc) {
    const det = ma[0] * mc[1] - ma[1] * mc[0], r1 = dot(ma, a), r2 = dot(mc, c);
    return [(r1 * mc[1] - r2 * ma[1]) / det, (ma[0] * r2 - mc[0] * r1) / det];
  }
  // the unit normal of the line a-c, turned toward the point `toward`
  function normalTo(a, c, toward) {
    const m = perp(unit(sub(c, a)));
    return dot(m, sub(toward, a)) < 0 ? mul(m, -1) : m;
  }

  // A keyhole: the cell P with a paper eye (radius re, centre E) left in it, joined to the sheet by a paper channel
  // wc wide that runs from the eye along v out through the cell's outline, so the eye is never an island. Its cell
  // carries no over-cut nicks, which could narrow the channel.
  SJ.keyhole = function (P, E, re, v, wc) {
    v = unit(v);
    const n = perp(v), hw = wc / 2;
    if (re <= hw) return P;
    const sA = add(E, mul(n, hw)), sB = add(E, mul(n, -hw));
    const A = hitRay(P, sA, v), B = hitRay(P, sB, v);
    if (!A || !B) return P;
    const inChannel = (p) => Math.abs(dot(sub(p, E), n)) < hw + 0.01 && dot(sub(p, E), v) > 0;
    const path = around(P, A, B, inChannel);
    const k = Math.sqrt(re * re - hw * hw), Ai = add(sA, mul(v, k)), Bi = add(sB, mul(v, k));
    const aB = Math.atan2(Bi[1] - E[1], Bi[0] - E[0]), aA = Math.atan2(Ai[1] - E[1], Ai[0] - E[0]);
    let d = aA - aB;
    while (d <= -Math.PI) d += TAU;
    while (d > Math.PI) d -= TAU;
    d = d > 0 ? d - TAU : d + TAU;   // round the back of the eye, away from the channel
    const ring = [...path, Bi], m = Math.max(10, Math.ceil((Math.abs(d) * re) / 1.2));
    for (let j = 1; j < m; j++) { const a = aB + (d * j) / m; ring.push([E[0] + re * Math.cos(a), E[1] + re * Math.sin(a)]); }
    ring.push(Ai);
    const out = dedupe(ring);
    out.noNick = true;
    return out;
  };

  // ------------------------------------------------------------------ haldi: marigold bushes
  // A marigold (genda) head seen from the front, cut as the folk genda is drawn: a lobed centre and two concentric
  // frilled rings round it, every ring's outer edge a row of rounded scallops (the ruffle) and its inner edge
  // following the scallops of the ring inside, a bridge off, so the paper between the rings is a scalloped line of
  // even width. A ring is cut as three or four long cells, parted by bridges at scallop valleys, the outer ring's
  // bridges halfway between the inner ring's, so the colour reads as a dense ruffled ball.
  SJ.genda = function (c, r, rng, o = {}) {
    // the bridges a little over the family's 5 px, so the scissors' runs (up to 0.35 px off the line) keep them over 4
    const b = SJ.CUT.bridge + 0.4, N = o.rings ?? 2;
    const rc = 0.21 * r + 1.5, d = (r - rc - N * b) / N, lob = rng() * TAU;
    const cen = (t) => rc * (0.86 + 0.14 * Math.pow(Math.abs(Math.sin((5 * (t - lob)) / 2)), 0.6));
    const centre = [];
    for (let i = 0; i < 36; i++) { const t = (i * TAU) / 36; centre.push([c[0] + cen(t) * Math.cos(t), c[1] + cen(t) * Math.sin(t)]); }
    const holes = [centre];
    // the edge a bridge outside the edge f (radius as a function of angle, near radius rho): f grown by a disc of
    // radius b, so the paper between them is a bridge wide everywhere, in the scallops' valleys too
    const grown = (f, rho) => (t) => {
      let m = -Infinity;
      for (let i = -8; i <= 8; i++) { const ds = (b * i) / 8; m = Math.max(m, f(t + ds / rho) + Math.sqrt(Math.max(0, b * b - ds * ds))); }
      return m;
    };
    let inner = grown(cen, rc), phase = rng() * TAU, prevCells = 0;
    for (let k = 1; k <= N; k++) {
      const Rk = rc + k * (d + b), A = (k === N ? 0.5 : 0.4) * d, mid = Rk - d / 2;
      const cells = k === N ? 4 : 3, per = Math.max(2, Math.round((TAU * mid) / (cells * (1.15 * d + 3)))), n = cells * per;
      // the outer ring's bridges fall halfway between the inner ring's
      const ph = k === 1 ? phase : phase + Math.PI / prevCells, wob = [];
      for (let j = 0; j < n; j++) wob.push(0.93 + rng() * 0.14);
      // the scalloped edge: full radius at each scallop's middle, A in at the valleys
      const outer = (t) => {
        const u = ((((t - ph) / TAU) * n) % n + n) % n, j = Math.floor(u), f = u - j;
        return Rk - A * (1 - wob[j] * Math.pow(Math.sin(Math.PI * f), 0.55));
      };
      for (let j = 0; j < cells; j++) {
        const t0 = ph + (j * TAU) / cells, t1 = ph + ((j + 1) * TAU) / cells, pts = [], m = 24 * per;
        for (let i = 0; i <= m; i++) { const t = t0 + ((t1 - t0) * i) / m, rr = outer(t); pts.push([c[0] + rr * Math.cos(t), c[1] + rr * Math.sin(t)]); }
        for (let i = m; i >= 0; i--) { const t = t0 + ((t1 - t0) * i) / m, rr = inner(t); pts.push([c[0] + rr * Math.cos(t), c[1] + rr * Math.sin(t)]); }
        const u0 = [Math.cos(t0), Math.sin(t0)], u1 = [Math.cos(t1), Math.sin(t1)];
        let m0 = perp(u0); if (dot(m0, u1) < 0) m0 = mul(m0, -1);
        let m1 = perp(u1); if (dot(m1, u0) < 0) m1 = mul(m1, -1);
        const cell = dedupe(clip(clip(pts, keep(c, m0, b / 2)), keep(c, m1, b / 2)));
        if (sound(cell, 30)) holes.push(cell);
      }
      inner = grown(outer, Rk);
      phase = ph; prevCells = cells;
    }
    return holes;
  };
  // A marigold leaf, cut as one hole: a midrib and `pairs` pairs of narrow leaflets set opposite along it, each joined
  // to the midrib by a neck, with tongues of paper between them that stay over 4.5 px wide, and one more leaflet at
  // the tip; the leaflets shorten toward the tip. o: { at, angle, pairs, leaflet, wid, spread (deg), bend }
  SJ.gendaLeaf = function (o, rng) {
    const n = o.pairs ?? 5, lf = o.leaflet ?? 15, wl = o.wid ?? 5.4, th = (o.spread ?? 60) * D, w = 3.4, neck = 2.8;
    const step = (wl + 4.9) / Math.sin(th), s0 = 5, Lr = s0 + (n - 1) * step + 6, lt = Math.max(10, lf * 0.8);
    // one leaflet: its edges from where they leave the midrib out to the tip, nearer edge first
    const finger = (s, sg, ll, a) => {
      const u = [Math.cos(a), sg * Math.sin(a)], v = [-u[1], u[0]];
      const hw = (t) => { const q = t / ll; return Math.max((neck / 2) * (1 - q), (wl / 2) * Math.pow(Math.sin(Math.PI * Math.pow(q, 0.8)), 0.8)); };
      // the far edge flares where it leaves the midrib, so the paper tongue beyond it has no sharp corner there
      const edge = (e) => {
        const out = [], fl = (t) => (e === sg ? 0 : 2.2 * Math.max(0, 1 - t / 5) ** 2);
        let prev = null;
        for (let i = 0; i <= 36; i++) {
          const t = (ll * i) / 36, h = hw(t) + fl(t), p = [s + u[0] * t + e * v[0] * h, u[1] * t + e * v[1] * h];
          if (sg * p[1] >= w / 2) {
            if (!out.length && prev) out.push(lerp(prev, p, (w / 2 - sg * prev[1]) / (sg * p[1] - sg * prev[1])));
            if (i % 3 === 0 || i === 36) out.push(p);
          }
          prev = p;
        }
        return out;
      };
      const pe = edge(sg), de = edge(-sg);   // +v leans back toward the leaf's base on the upper side
      return [...pe, ...de.slice(0, -1).reverse()];
    };
    const side = (sg) => {
      const pts = [[0, (sg * w) / 2]];
      for (let k = 0; k < n; k++) {
        const ll = Math.max(9, lf * (1 - (0.35 * k) / Math.max(1, n - 1))) * (0.95 + rng() * 0.1);
        pts.push(...finger(s0 + k * step, sg, ll, th * (0.97 + rng() * 0.06)));
      }
      pts.push([Lr, (sg * w) / 2]);
      return pts;
    };
    const tip = [];
    for (let i = 1; i < 16; i++) {
      const t = i / 16, h = Math.max((w / 2) * Math.pow(1 - t, 1.5), (wl / 2) * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.75)), 0.8));
      tip.push([Lr + lt * t, h]);
    }
    const outline = [...side(1), ...tip, [Lr + lt, 0], ...tip.map(([x, y]) => [x, -y]).reverse(), ...side(-1).reverse()];
    const d = dirOf(o.angle), N = perp(d), L = Lr + lt, bend = o.bend || 0;
    const hole = dedupe(outline.map(([x, y]) => add(o.at, add(mul(d, x), mul(N, y + bend * (x / L) ** 2)))));
    return [hole];
  };

  // Two compact marigold bushes standing on the uncut border, a taller one and a lower one, side by side: each a
  // dome of pinnate leaves with its heads crowded on and in it at many heights, every head on a short stem that
  // runs down into the leaves, and the bush's own stems showing at its foot.
  SJ.marigolds = function (G, rng) {
    const name = 'mg', w = SJ.CUT.slit;
    G.forbid = [SJ.FIELD, { x0: 0, x1: 566, y0: 0, y1: H }];
    // the bushes: foot, and heads [x, y, r]
    const bushes = [
      { foot: [716, 1868], heads: [[724, 1546, 36], [650, 1594, 32], [806, 1590, 33], [602, 1684, 30], [728, 1654, 32], [852, 1682, 30], [676, 1752, 28]] },
      { foot: [952, 1868], heads: [[962, 1626, 32], [916, 1718, 29], [1004, 1732, 28], [952, 1808, 26], [880, 1812, 24]] },
    ];
    // a leaf may come a bridge from the stems, the heads and the other leaves, as a bush's leaves crowd; and it keeps
    // under the crown, the line the bushes' heads stand on, so that the flowers top the bushes
    const lines = [], kinLeaf = [name, name + '-head', name + '-leaf'];
    const crown = (x) => Math.min(1566 + ((x - 724) / 150) ** 2 * 100, 1656 + ((x - 962) / 80) ** 2 * 80);
    const under = (cells) => cells && cells.every((c) => c.every((p) => p[1] >= crown(p[0])));
    // the heads first, then the stems, which may come a bridge from their heads
    bushes.forEach((bu, bi) => bu.heads.forEach(([x, y, r], i) => {
      const cells = SJ.genda([x, y], r, rng);
      let ok = false;
      for (let k = 0; k < 3 && !ok; k++) ok = SJ.putAll(G, cells, name + '-head', [], rng);
      ok || missed(G, `marigold ${bi}.${i} head`);
    }));
    const stem = (pts, what) => {
      const ln = Line(pts, 2);
      if (SJ.putAll(G, [SJ.slit(ln, { w, pointStart: true, taper: 6 })], name, [name, name + '-head'], rng)) { lines.push({ ln }); return true; }
      return what ? missed(G, what) : false;
    };
    bushes.forEach((bu, bi) => {
      const [fx, fy] = bu.foot;
      // a short stem under every head, leaning toward the bush's foot
      bu.heads.forEach(([x, y, r], i) => {
        const v = unit(add(unit(sub([fx, fy], [x, y])), [0, 1.2])), top = add([x, y], mul(v, r + SJ.CUT.bridge + 2.5)), dx = (rng() - 0.5) * 6;
        let ok = false;
        for (const L of [32, 24, 16]) if ((ok = stem([top, add(top, mul(v, L * 0.45)), add(add(top, mul(v, L)), [dx, 0])]))) break;
        ok || missed(G, `marigold ${bi}.${i} stem`);
      });
      // the bush's stems at its foot: two or three, fanning up out of the ground, as long as they fit under the heads
      [[-0.32, 96], [0.06, 120], [0.4, 84]].slice(0, bi ? 2 : 3).forEach(([sl, L0], k) => {
        const x0 = fx + k * 9 - 9;
        for (let L = L0; L >= 36; L -= 12) if (stem([[x0, fy], [x0 + sl * L * 0.4, fy - L * 0.5], [x0 + sl * L, fy - L]])) break;
      });
    });
    // leaves: every place along every stem where one fits, tried in a shuffled order so that no stem takes them all;
    // a leaf leaves its stem a bridge off it, angled toward the stem's head, and is cut as large as it will fit, with
    // five to seven pairs of leaflets (fewer would read as a fern, not as the genda's feathery leaf)
    const tries = [];
    for (const { ln } of lines) for (let s = 8; s < ln.L - 8; s += 7) for (const side of [1, -1]) tries.push([ln, s, side, rng()]);
    tries.sort((p, q) => p[3] - q[3]);
    for (const [ln, s, side] of tries) {
      const c = pointAt(ln, s), d = tangentAt(ln, s), at = add(c, mul(perp(d), side * (w / 2 + SJ.CUT.bridge + 0.6)));
      let ok = false;
      for (const [pairs, lf] of [[7, 13], [6, 12], [5, 11], [5, 9]]) {
        for (const t of [50, 36, 64, 78]) {
          const cells = SJ.gendaLeaf({ at, angle: angOf(rot(d, side * t * D)), pairs, leaflet: lf, spread: 60, bend: side * 3 }, rng);
          if (under(cells) && SJ.putAll(G, cells, name + '-leaf', kinLeaf, rng)) { ok = true; break; }
        }
        if (ok) break;
      }
    }
    // and the bushes' mass: more leaves anywhere inside each bush's dome where they fit, pointing out from the
    // bush's foot as its leaves do, so the bushes are leafy all through and to the ground
    const domes = [[712, 1872, 180, 424], [956, 1872, 100, 304]];
    for (let k = 0; k < 6000; k++) {
      const [bx, by, rx, ry] = domes[k % 2], u = rng() * Math.PI, q = Math.sqrt(rng());
      const p = [bx + Math.cos(u) * rx * q, by - Math.sin(u) * ry * q];
      if (p[1] > 1862 || p[1] < crown(p[0])) continue;
      const out = angOf(sub(p, [bx, by + 150])) + (rng() - 0.5) * 50;
      for (const [pairs, lf] of [[6, 11], [5, 10], [5, 8]]) {
        const cells = SJ.gendaLeaf({ at: p, angle: out, pairs, leaflet: lf, spread: 70, wid: 4.8, bend: (rng() - 0.5) * 8 }, rng);
        if (under(cells) && SJ.putAll(G, cells, name + '-leaf', kinLeaf, rng)) break;
      }
    }
    G.forbid = null;
  };

  // ------------------------------------------------------------------ mehendi: two parrots on a henna shrub
  // A rose-ringed parakeet (tota) in profile, drawn facing right with its body upright over the perch at (0, 0), then
  // turned and set: a round head with a keyhole eye (the paper eye joined by a channel to the bridge behind the
  // beak), the big hooked beak, the breast, the folded wing in two cells (coverts and flight feathers) and the long
  // tail as two feathers split by a midrib. The male's head is cut apart from his body by a straight bridge, the
  // ring he is named for; the female has none, and her head and breast are one cell.
  // o: { at, face (+1 right, -1 left), lean (deg, the body tipped toward the face), s, ring, tail }
  SJ.parrot = function (o, rng) {
    // drawn at scale s, with its bridges, the eye's channel and the tail's midrib kept at the family's widths
    const s = o.s || 1, b = SJ.CUT.bridge / s, f = o.face || 1, jj = () => (rng() - 0.5) * 1.2;
    const Ts = (p) => add(o.at, rot([f * p[0], p[1]], f * (o.lean || 0) * D)), T = (p) => Ts([p[0] * s, p[1] * s]);
    const cells = [];
    // the upper mandible: its underside from the root to the hooked tip, and its culmen back over the top
    const beak = Line([[32.6, -77.4], [36.6, -76.4], [40.2, -73.4], [42.6, -69.6], [44.6, -65.2]], 1).p
      .concat(Line([[44.6, -65.2], [47, -71.2], [46.8, -77.8], [43.4, -83.8], [37.8, -87.4], [32.6, -86.8]], 1).p.slice(1, -1));
    cells.push(beak);
    // the eye, and the channel that holds it, running forward to the bridge behind the beak
    const E = [15.4, -81.2], re = 3.1, v = [1, 0.03], wc = 5 / s;
    // the body: the back, the vent and the breast; its top is cut off a bridge below the head (the male) or runs
    // on into the head (the female)
    const L1 = [[9, -59], [2.5, -9.6]];          // between the breast and the folded wing
    const L3 = [[-13.5, -37], [6.5, -30.5]];      // between the wing's coverts and its flight feathers
    const breastPt = [20, -40], wingPt = [-6, -30];
    let wing;
    if (o.ring) {
      const Hc = [12 + jj() * 0.4, -78], rh = 14.6;
      const body = loop([[20.5, -63], [25.5, -52], [26.8, -39], [23, -26], [15, -15.4], [6, -9.6], [-3, -9.2], [-9.2, -17], [-12.2, -32],
        [-10.8, -47], [-5, -58.5], [6, -65.5]].map(([x, y]) => [x + jj(), y + jj()]), 1.5);
      const u = unit(sub([7, -38], Hc));
      const trunk = clip(body, keep(Hc, u, rh + b));
      cells.push(SJ.keyhole(densify(SJ.nearCircle(Hc, rh, 18, 0.5, rng), 2), E, re, v, wc));
      const m1 = normalTo(L1[0], L1[1], breastPt);
      cells.push(clip(trunk, keep(L1[0], m1, b / 2)));
      wing = clip(trunk, keep(L1[0], mul(m1, -1), b / 2));
    } else {
      const P = loop([[4, -92.2], [15, -92.6], [23.4, -86.6], [26.4, -78.4], [24.6, -69.2], [26.6, -57], [27.4, -42], [23.6, -27], [15.6, -15.6],
        [6, -9.6], [-3, -9.2], [-9.2, -17], [-12.2, -32], [-11.2, -47], [-7.8, -60], [-5.4, -72], [-3, -84.4]].map(([x, y]) => [x + jj() * 0.6, y + jj() * 0.6]), 1.5);
      const X = [9.6, -58.6], m1 = normalTo(L1[0], L1[1], wingPt), m2 = normalTo([-14, -56], X, wingPt);   // both point into the wing
      wing = clip(clip(P, keep(X, m1, b / 2)), keep(X, m2, b / 2));
      const Xo = meet(add(X, mul(m1, -b / 2)), m1, add(X, mul(m2, -b / 2)), m2);
      const inW = (p) => dot(sub(p, Xo), m1) > 0 && dot(sub(p, Xo), m2) > 0;
      const headBreast = cutWedge(P, Xo, unit(sub([-14, -56], X)), unit(sub(L1[1], L1[0])), inW);
      cells.push(SJ.keyhole(headBreast, E, re, v, wc));
    }
    const m3 = normalTo(L3[0], L3[1], [-4, -50]);
    cells.push(clip(wing, keep(L3[0], m3, b / 2)), clip(wing, keep(L3[0], mul(m3, -1), b / 2)));
    // the tail, two long feathers either side of a paper midrib, cut at full size
    const tail = SJ.leaf({ at: [-3 * s, -1 * s], angle: 100, len: (o.tail || 88) * s, wid: 15 * s, veins: [0, 0], skew: 0.36, round: 0.85, asym: 1, bend: 3 * s }, rng);
    return cells.filter((c) => sound(c, 40 / (s * s))).map((c) => { const q = c.map(T); if (c.noNick) q.noNick = true; return q; })
      .concat(tail.filter((c) => sound(c, 40)).map((c) => c.map(Ts)));
  };

  SJ.parrots = function (G, rng) {
    const name = 'henna', b = SJ.CUT.bridge, w = SJ.CUT.slit;
    G.forbid = [SJ.FIELD];
    // the pair first, facing each other on the high shoot: the shoots and their leaves give way to them
    const birds = [
      { at: [724, 1524], face: 1, lean: 4, s: 1.2, ring: true, tail: 92, what: 'the male parrot' },
      { at: [886, 1518], face: -1, lean: 16, s: 1.13, ring: false, tail: 78, what: 'the female parrot' },
    ];
    for (const bd of birds) SJ.putAll(G, SJ.parrot(bd, rng), 'parrot', [], rng) || missed(G, bd.what);
    // three shoots of one henna shrub from the ground at the right: the high one rises and arches left under the
    // pair, the middle one runs left under their tails, the low one along the ground; each ends in a drooping spray
    // of flower buds
    const shoots = [
      Line([[1006, 1868], [1009, 1800], [1007, 1720], [997, 1640], [978, 1582], [948, 1542], [906, 1522], [864, 1516], [822, 1516], [780, 1519],
        [740, 1523], [704, 1530], [672, 1541], [644, 1558], [620, 1582], [603, 1610], [594, 1638]], 2),
      Line([[995, 1868], [986, 1812], [962, 1766], [924, 1734], [878, 1716], [830, 1708], [782, 1710], [736, 1720], [698, 1738], [670, 1762]], 2),
      Line([[984, 1868], [958, 1851], [918, 1837], [870, 1829], [822, 1828], [780, 1833]], 2),
    ];
    // the shoots first, cut in runs wherever they clear the birds (a tail hangs in front of its shoot), then the
    // leaves of both, then the sprays
    shoots.forEach((br, k) => {
      const runs = [];
      let r0 = null, r1 = null;
      for (let s = 0; s <= br.L; s += 1) {
        if (G.pointClear(pointAt(br, s), w / 2 + b + 0.6, null)) { if (r0 === null) r0 = s; r1 = s; }
        else if (r0 !== null) { runs.push([r0, r1]); r0 = null; }
      }
      if (r0 !== null) runs.push([r0, r1]);
      for (const [s0, s1] of runs) {
        if (s1 - s0 < 12) continue;
        SJ.putAll(G, [SJ.slit(br, { from: s0, to: s1, pointEnd: s1 >= br.L - 0.5, taper: 12 })], name, ['parrot', name], rng) || missed(G, `henna shoot ${k}`);
      }
    });
    shoots.forEach((br, k) => {
      // henna leaves: small, elliptic and whole, in opposite pairs close along the shoot, wherever they fit
      const leafAt = (s, sg, Lf) => {
        const c = pointAt(br, s), d = tangentAt(br, s), N = perp(d);
        for (const tt of [0, 12, -12, 24]) {
          const dir = rot(d, sg * (44 + tt) * D), at = add(c, mul(N, sg * (w / 2 + b + 1)));
          const cells = SJ.leaf({ at, angle: angOf(dir), len: Lf, wid: Lf * 0.44, veins: null, skew: 0.85, round: 0.8, bend: sg * 2, asym: 0.92 }, rng);
          if (cells.length && SJ.putAll(G, cells, name + '-leaf', [name], rng)) return true;
        }
        return false;
      };
      for (let s = 24; s < br.L - 24; s += 24 + rng() * 6) {
        const Lf = (k ? 31 : 34) + rng() * 6 - (s > br.L * 0.75 ? 5 : 0);
        leafAt(s, 1, Lf);
        leafAt(s + 2, -1, Lf * (0.92 + rng() * 0.1));
      }
    });
    shoots.forEach((br, k) => {
      // the spray at the tip: tiny buds on short pedicels set alternately along a drooping axis
      const tp = pointAt(br, br.L), td = tangentAt(br, br.L), a0 = add(tp, mul(td, b + 2));
      // the long shoot's spray droops; the low one, near the ground, turns up off it (10 then 20 degrees) and
      // only its tip droops
      const turn = k ? [10, 20] : [0, 0], sag = k ? [0, 3] : [3, 10];
      // (drawn again, with fresh buds, if the scissors bring two buds too close)
      let ok = false;
      for (let attempt = 0; attempt < 4 && !ok; attempt++) {
        const axis = Line([a0, add(a0, add(mul(rot(td, turn[0] * D), 28), [0, sag[0]])), add(a0, add(mul(rot(td, turn[1] * D), 54), [0, sag[1]]))], 1.5);
        const spray = [SJ.slit(axis, { w: 3.2, pointEnd: true, taper: 6 })];
        for (let j = 0; j < 6; j++) {
          const s = 5 + j * 8.5, sg = j % 2 ? -1 : 1, c = pointAt(axis, s), d = tangentAt(axis, s), dir = rot(d, sg * 64 * D);
          const p0 = add(c, mul(perp(d), sg * (1.6 + b + 0.8))), p1 = add(p0, mul(dir, 6 + rng() * 3));
          spray.push(SJ.slit([p0, p1], { w: 2.8 }), SJ.nearCircle(add(p1, mul(dir, b + 3.8)), 3.6 + rng() * 0.6, 7, 0.25, rng));
        }
        spray.push(SJ.nearCircle(add(pointAt(axis, axis.L), mul(tangentAt(axis, axis.L), b + 4.4)), 4, 7, 0.25, rng));
        ok = SJ.putAll(G, spray, name + '-flowers', [name], rng);
      }
      ok || missed(G, `henna flowers ${k}`);
    });
    G.forbid = null;
  };

  // ------------------------------------------------------------------ sangeet: the full moon over the Yamuna
  // The moon rising over the Yamuna: the moon is the sheet itself, a paper disc held inside a cut ring (both its
  // edges 22-sided near-circles, +-1.5 px) by six bridges, with its seas cut in its upper left as two linked
  // irregular maria (the hare of शशांक), Mare Crisium apart near the east limb, and the rest of its face left whole;
  // under it the river, rows of wavy slits
  // that give way below the moon to a broken column of short straight slits, the path of its light.
  // one cell of a ring between bridges centred on angles t0 and t1 (t1 > t0, less than half a turn apart)
  function arcCell(C, outer, inner, t0, t1, b) {
    const dl = 0.2, span = t1 - t0 + 2 * dl;
    const rel = (p) => { const a = Math.atan2(p[1] - C[1], p[0] - C[0]) - (t0 - dl); return ((a % TAU) + TAU) % TAU; };
    const pick = (P) => P.map((p) => [rel(p), p]).filter((x) => x[0] <= span).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    let cell = pick(outer).concat(pick(inner).reverse());
    const u0 = [Math.cos(t0), Math.sin(t0)], u1 = [Math.cos(t1), Math.sin(t1)];
    let m0 = perp(u0); if (dot(m0, u1) < 0) m0 = mul(m0, -1);
    let m1 = perp(u1); if (dot(m1, u0) < 0) m1 = mul(m1, -1);
    cell = clip(clip(cell, keep(C, m0, b / 2)), keep(C, m1, b / 2));
    return dedupe(cell);
  }
  SJ.moon = function (G, rng) {
    const name = 'moon', b = SJ.CUT.bridge;
    G.forbid = [SJ.FIELD];
    const C = [790, 1505], Ro = 118, Ri = 106;   // its top at the text field's floor (y 1380), the river below it
    const outer = densify(SJ.nearCircle(C, Ro, 22, 1.5, rng), 2), inner = densify(SJ.nearCircle(C, Ri, 22, 1.5, rng), 2);
    const nb = 6, a0 = rng() * TAU, cuts = [];
    for (let k = 0; k < nb; k++) cuts.push(a0 + ((k + (rng() - 0.5) * 0.3) * TAU) / nb);
    const ring = [];
    for (let k = 0; k < nb; k++) ring.push(arcCell(C, outer, inner, cuts[k], k + 1 < nb ? cuts[k + 1] : cuts[0] + TAU, b));
    SJ.putAll(G, ring, name, [], rng) || missed(G, 'the moon');
    // its seas, as the full moon shows them from the north: in the upper left of the face a great western mass
    // (Procellarum running into Imbrium and down into Nubium) and, beside it across a bridge, Serenitatis with
    // Tranquillitatis, so that the two read as one linked figure, about 30% of the face; and, apart from them near
    // the east limb, Mare Crisium, a small oval sea (about 17 x 25 px, foreshortened as it is seen from the earth)
    // with paper all round it, the third landmark of the full moon's face; their shores are ragged
    const seas = [
      ['Procellarum, Imbrium and Nubium', [[-92, -6], [-88, -26], [-80, -44], [-70, -58], [-56, -66], [-40, -74], [-22, -78], [-6, -74], [2, -62], [-4, -50],
        [-16, -46], [-26, -38], [-28, -26], [-20, -16], [-10, -10], [-4, 2], [-10, 14], [-24, 22], [-40, 22], [-52, 30], [-62, 40], [-76, 38], [-86, 26], [-92, 10]]],
      ['Serenitatis and Tranquillitatis', [[12, -66], [28, -72], [44, -66], [54, -52], [52, -38], [60, -26], [58, -10], [46, 2], [30, 4], [16, -4], [10, -18], [8, -34], [8, -52]]],
      ['Crisium', [[82.2, -42.6], [86.5, -41], [89.8, -35.5], [90.6, -29], [89, -23], [85.8, -18.8], [81.5, -17.4], [77.2, -19.6], [74.4, -24.5], [73.6, -30.5], [74.9, -36.6], [78, -41.2]]],
    ];
    const rough = (P) => {
      const n = P.length, f1 = rng() * TAU, f2 = rng() * TAU, out = [];
      let S = 0;
      for (let i = 0; i < n; i++) {
        if (i) S += len(sub(P[i], P[i - 1]));
        const t = unit(sub(P[(i + 1) % n], P[(i - 1 + n) % n]));
        out.push(add(P[i], mul([-t[1], t[0]], 2.4 * (0.6 * Math.sin(S / 6 + f1) + 0.4 * Math.sin(S / 2.7 + f2)))));
      }
      return out;
    };
    const cutSea = ([sea, pts]) => SJ.putAll(G, [rough(loop(pts.map((q) => add(C, q)), 1.5))], name + '-sea', [name + '-sea', name], rng) ||
      missed(G, `moon sea ${sea}`);
    seas.slice(0, 2).forEach(cutSea);   // Crisium is cut after the river (below)
    // the Yamuna: rows of wavy slits, the far ones short, the near ones running left under the kadamb; under the
    // moon each row gives way to a few short straight slits, the column of its light, widening toward the near bank
    const rows = [[1712, 640, 960], [1740, 600, 1000], [1768, 556, 1030], [1796, 470, 1030], [1824, 360, 1030], [1852, 280, 1030]];
    rows.forEach(([y, x0, x1], ri) => {
      const half = 26 + ri * 9, L0 = C[0] - half, L1 = C[0] + half;
      let x = x0 + rng() * 14;
      while (x < x1 - 12) {
        const inPath = x >= L0 && x < L1;
        let xe = Math.min(x1, x + (inPath ? 12 + rng() * 10 : 30 + rng() * 54));
        if (inPath) xe = Math.min(xe, L1);
        if (!inPath && x < L0 && xe > L0 - 6) xe = L0 - 6;
        const amp = inPath ? 0 : 1 + rng() * 0.8, ph = rng() * TAU, yy = y + (rng() - 0.5) * 3;
        if (xe - x >= 6) {
          const pts = [];
          for (let k = 0; k <= 8; k++) { const xx = x + ((xe - x) * k) / 8; pts.push([xx, yy + amp * Math.sin(ph + ((xx - x) / 38) * Math.PI)]); }
          SJ.put(G, [SJ.slit(pts, { w: inPath ? 5 : 4, pointStart: true, pointEnd: true, taper: inPath ? 2.5 : 9 })], name + '-water', [], rng);
        }
        x = xe + (inPath ? 9 + rng() * 6 : 16 + rng() * 20);
        if (!inPath && x >= L0 && x < L0 + 6) x = L0 + 2 + rng() * 6;
      }
    });
    // Mare Crisium, cut last from the moon's stream so that the river keeps the cuts it had before this third sea
    cutSea(seas[2]);
    G.forbid = null;
  };

  // ------------------------------------------------------------------ reception: diyas on the steps of a ghat
  // A diya in profile: a clay bowl pinched to a spout, cut as one cell, and its flame, a pointed almond outline cut
  // round a paper core and left open at the wick, so the bright core stays part of the sheet (a flame cut as a
  // hole would read dark). The bowl is drawn at scale s (1: about 42 px across); the flame at its own scale fs, so
  // that its walls stay a cut's width.
  // o: { at (the foot of the bowl), s, fs, face (+1: the spout to the right), lean (deg) }
  SJ.diya = function (o, rng) {
    const s = o.s || 1, fs = o.fs || 0.85, f = o.face || 1;
    const T = (p) => add(o.at, rot([f * p[0], p[1]], f * (o.lean || 0) * D));
    const under = Line([[-18.2, -10.9], [-16.1, -5.6], [-9.8, -1.7], [0, 0], [9.1, -1.7], [15.4, -5.3], [19.6, -8.8], [23.8, -13.3]].map((q) => mul(q, s)), 1).p;
    const rim = Line([[23.8, -13.3], [17.5, -11.6], [8.4, -11.2], [-1.4, -10.9], [-11.2, -11.2], [-18.2, -10.9]].map((q) => mul(q, s)), 1).p;
    const bowl = dedupe(under.concat(rim.slice(1, -1)));
    // the flame: a pointed almond outline round a rounder paper core, its two walls ending a bridge apart at the
    // wick, which stands a bridge and a little above the spout
    const W = [23.1 * s, -13.3 * s - 7.5], sw = (rng() - 0.5) * 2.4;
    const outer = Line([[-7, 0], [-9, -8.5], [-7.8, -17.5], [-4.2, -25.5], [sw, -33.5]], 1).p
      .concat(Line([[sw, -33.5], [4.4, -25.5], [8, -17.5], [9.2, -8.5], [7.2, 0]], 1).p.slice(1));
    const inner = Line([[3.2, 0], [5.2, -8.2], [4.2, -16.4], [1.6 + sw * 0.3, -23], [sw * 0.5, -25.4], [-1.4 + sw * 0.3, -23],
      [-4, -16.4], [-5, -8.2], [-3, 0]], 1).p;
    const cut = dedupe(outer.concat(inner)).map((q) => T(add(mul(q, fs), W)));
    cut.noNick = true;
    return [bowl.map(T), cut];
  };
  // A chhatri on the ghat's top landing, seen from the front: the dark of its cusped arch between two paper
  // pillars (their outer edges cut as slits), the drooping eave (chhajja) above, the dome over that, and the
  // finial, a stem with the kalash on it. o: { cx, base (y) }
  SJ.chhatri = function (o, rng) {
    const cx = o.cx, y0 = o.base, j = () => (rng() - 0.5) * 0.8, hw = 34, spring = y0 - 92, apex = y0 - 124;
    // the arch: straight jambs, then three cusps a side rising to a pointed crown
    const arch = [[cx - hw, y0], [cx + hw, y0], [cx + hw, spring]];
    const lobes = 3;
    for (const sg of [1, -1]) {
      const from = sg > 0 ? [cx + hw, spring] : [cx, apex], to = sg > 0 ? [cx, apex] : [cx - hw, spring];
      for (let k = 0; k < lobes; k++) {
        const p0 = lerp(from, to, k / lobes), p1 = lerp(from, to, (k + 1) / lobes), m = lerp(p0, p1, 0.5);
        const d = unit(sub(p1, p0)), n = [d[1], -d[0]];   // outward, away from the opening's middle
        const bulge = add(m, mul(n, 4.2));
        for (let i = 1; i <= 8; i++) {
          const t = i / 8, q = lerp(lerp(p0, bulge, t), lerp(bulge, p1, t), t);
          arch.push([q[0] + j() * 0.3, q[1] + j() * 0.3]);
        }
      }
    }
    const opening = dedupe(arch);
    // the pillars' outer edges
    const edges = [-1, 1].map((sg) => SJ.slit([[cx + sg * (hw + 16), y0 - 2], [cx + sg * (hw + 16), apex + 6]], { w: 4 }));
    // the eave, wider at its lip than at the wall, its ends turned down
    const eT = apex - 20, eB = apex - 14, ew = hw + 30;
    const eave = dedupe([[cx - ew + 8, eT], [cx + ew - 8, eT], [cx + ew + 2, eB + 4], [cx + ew - 4, eB + 6], [cx - ew + 4, eB + 6], [cx - ew - 2, eB + 4]]
      .map(([x, y]) => [x + j(), y + j()]));
    // the dome: a bulb on a short drum, a bridge above the eave
    const dB = eT - SJ.CUT.bridge - 1.5, dw = hw + 12, dome = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40, a = Math.PI * t, bulb = 1 + 0.12 * Math.sin(Math.PI * Math.min(1, t * 1.6));
      dome.push([cx - Math.cos(a) * dw * (1 - 0.1 * Math.sin(a) ** 6) * (t < 0.5 ? bulb : 1 + 0.12 * Math.sin(Math.PI * Math.min(1, (1 - t) * 1.6))),
        dB - Math.sin(a) ** 0.85 * 52 - (Math.abs(t - 0.5) < 0.08 ? 6 * (1 - Math.abs(t - 0.5) / 0.08) : 0)]);
    }
    const domeHole = dedupe(dome.map(([x, y]) => [x + j() * 0.5, y + j() * 0.5]));
    const top = dB - 52 - 6 - SJ.CUT.bridge - 1;
    const finial = SJ.slit([[cx, top], [cx + j() * 0.3, top - 16]], { w: 3.6, pointEnd: true, taper: 4 });
    const kalash = SJ.nearCircle([cx, top - 16 - SJ.CUT.bridge - 4.5], 4.5, 8, 0.3, rng);
    return [opening, ...edges, eave, domeHole, finial, kalash];
  };
  SJ.diyas = function (G, rng) {
    const name = 'ghat', b = SJ.CUT.bridge;
    G.forbid = [SJ.FIELD];
    // the ghat: its top landing and three steps going down to the water at the left, each step's face (riser) cut
    // as a shadow band 16 px deep, broken into stone slabs; the treads between are the lit paper
    const steps = [[1596, 806], [1672, 736], [1748, 666], [1824, 596]];   // [top of the riser, its left end]
    steps.forEach(([y, x0], i) => {
      let x = x0;
      while (x < 1032) {
        let xe = Math.min(1032, x + 84 + rng() * 60);
        if (1032 - xe < 50) xe = 1032;
        const t = 16 + (rng() - 0.5) * 1.6, sl = [[x, y + (rng() - 0.5)], [xe, y + (rng() - 0.5)], [xe, y + t + (rng() - 0.5)], [x, y + t + (rng() - 0.5)]];
        SJ.putAll(G, [densify(sl, 6)], name, [name], rng) || missed(G, `step ${i}`);
        x = xe + b + 0.8;
      }
    });
    // the chhatri on the landing at the right
    SJ.putAll(G, SJ.chhatri({ cx: 948, base: 1588 }, rng), name + '-chhatri', [name], rng) || missed(G, 'the chhatri');
    // the lamps, three on the first step and two on the next, cut one by one from one pattern so each is a little
    // different, standing at the front of their treads
    const lamps = [[770, 1667], [834, 1667], [898, 1667], [700, 1743], [766, 1743]];
    lamps.forEach(([x, y], i) => {
      const s = 0.98 + rng() * 0.06, lean = (rng() - 0.5) * 4;
      SJ.putAll(G, SJ.diya({ at: [x + (rng() - 0.5) * 3, y], s, fs: 0.82, face: 1, lean }, rng), 'diya', [name], rng) || missed(G, `lamp ${i}`);
    });
    // the Yamuna at the ghat's foot, running left under the kadamb
    const rows = [[1766, 566, 650], [1794, 520, 652], [1822, 430, 584], [1850, 330, 584]];
    rows.forEach(([y, x0, x1]) => {
      let x = x0 + rng() * 10;
      while (x < x1 - 12) {
        const xe = Math.min(x1, x + 30 + rng() * 44), amp = 1 + rng() * 0.8, ph = rng() * TAU, yy = y + (rng() - 0.5) * 3;
        if (xe - x >= 14) {
          const pts = [];
          for (let k = 0; k <= 8; k++) { const xx = x + ((xe - x) * k) / 8; pts.push([xx, yy + amp * Math.sin(ph + ((xx - x) / 38) * Math.PI)]); }
          SJ.put(G, [SJ.slit(pts, { w: 4, pointStart: true, pointEnd: true, taper: 9 })], name + '-water', [], rng);
        }
        x = xe + 16 + rng() * 20;
      }
    });
    G.forbid = null;
  };

  // ------------------------------------------------------------------ nicks: the scissors' over-cuts
  // does any of the segments segs cross an edge of the outline poly (edges meeting at the corner v aside)?
  function crossesOwn(segs, poly, v) {
    for (let k = 0, m = poly.length; k < m; k++) {
      const p = poly[k], q = poly[(k + 1) % m];
      if (len(sub(p, v)) < 1e-9 || len(sub(q, v)) < 1e-9) continue;
      for (const [s0, s1] of segs) if (segCross(s0, s1, p, q)) return true;
    }
    return false;
  }
  function nick(G, rng) {
    const R = SJ.CUT, M = R.margin;
    for (const h of G.holes) {
      const P = h.pts, n = P.length;
      if (n < 5 || h.noNick) continue;   // a keyhole's channel and a flame's open wick keep their exact edges
      const o = Math.sign(area(P)), out = [];
      for (let i = 0; i < n; i++) {
        const a = P[(i - 1 + n) % n], v = P[i], c = P[(i + 1) % n];
        out.push(v);
        const e1 = unit(sub(v, a)), e2 = unit(sub(c, v)), t = Math.atan2(crs(e1, e2), dot(e1, e2));
        // a corner that turns 70-150 degrees (a needle-sharp one has no room for the over-cut to come back)
        if (Math.sign(t) !== o || Math.abs(t) < R.nickTurn * D || Math.abs(t) > 150 * D) continue;
        if (rng() > R.nickShare) continue;
        const L = R.nick[0] + rng() * (R.nick[1] - R.nick[0]), alongIn = rng() < 0.5;
        const tip = alongIn ? add(v, mul(e1, L)) : sub(v, mul(e2, L));
        if (tip[0] < M || tip[1] < M || tip[0] > W - M || tip[1] > H - M) continue;
        if (!G.pointClear(tip, R.minBridge + 0.6, h)) continue;
        // nor may it cross the cut's own outline (a short edge next to the corner can put the tip across it)
        const v0 = alongIn ? null : sub(v, mul(e1, Math.min(0.9, len(sub(v, a)) / 3)));
        const v2 = alongIn ? add(v, mul(e2, Math.min(0.9, len(sub(c, v)) / 3))) : null;
        if (crossesOwn(alongIn ? [[v, tip], [tip, v2]] : [[v0, tip], [tip, v]], out.concat(P.slice(i + 1)), v)) continue;
        if (alongIn) { out.push(tip, v2); G.addSegs([[v, tip], [tip, v2]], h); }
        else { out.pop(); out.push(v0, tip, v); G.addSegs([[v0, tip], [tip, v]], h); }
      }
      h.pts = out;
    }
  }

  // ------------------------------------------------------------------ the validator
  // (1) every hole is a simple polygon, (2) holes keep at least SJ.CUT.minBridge px between them and the margin
  // from the trim, (3) no hole comes within the clearance of a line of text, (4) a flood fill on a 2 px raster
  // reaches every paper pixel from the margin: the sheet is one piece, and (5) the paper keeps no strand narrower
  // than 3 px anywhere, inside a single cut's turns as well as between cuts: on a 1 px raster the paper is eroded by
  // one pixel (every paper pixel beside a cut goes), and no piece of 3 px or more may come loose from the sheet.
  // (2) measures between different cuts; (5) is what catches a spiral whose turns leave a 2 px corridor.
  function textRects() {
    const out = [];
    for (const el of document.querySelectorAll('#card .tx')) {
      const r = document.createRange();
      r.selectNodeContents(el);
      for (const q of r.getClientRects()) if (q.width > 0 && q.height > 0) out.push({ x0: q.left, y0: q.top, x1: q.right, y1: q.bottom, role: el.dataset.role });
    }
    return out;
  }
  function rectDist(P, r) {
    let best = Infinity;
    const E = [[[r.x0, r.y0], [r.x1, r.y0]], [[r.x1, r.y0], [r.x1, r.y1]], [[r.x1, r.y1], [r.x0, r.y1]], [[r.x0, r.y1], [r.x0, r.y0]]];
    for (let k = 0, n = P.length; k < n; k++) {
      const a = P[k], b = P[(k + 1) % n];
      if (a[0] >= r.x0 && a[0] <= r.x1 && a[1] >= r.y0 && a[1] <= r.y1) return 0;
      for (const [c, d] of E) best = Math.min(best, segDist(a, b, c, d));
    }
    return best;
  }
  SJ.validate = function (holes) {
    const R = { holes: holes.length, cutShare: 0, minBridge: Infinity, minMargin: Infinity, minClear: Infinity, selfCross: 0,
      overlaps: 0, paperPx: 0, islandPx: 0, islands: 0, problems: [] };
    let cut = 0;
    for (const h of holes) {
      cut += Math.abs(area(h.pts));
      for (const p of h.pts) R.minMargin = Math.min(R.minMargin, p[0], p[1], W - p[0], H - p[1]);
      const P = h.pts, n = P.length;
      for (let i = 0; i < n && !h.bad; i++) for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        if (segCross(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) { h.bad = true; R.selfCross++; break; }
      }
    }
    R.cutShare = +(cut / (W * H)).toFixed(4);
    const G = new Grid(16);
    for (const h of holes) G.add(h.pts, h.motif);
    let where = null;
    for (const h of G.holes) {
      const r = G.nearest(h.pts, 10, (o) => o.id <= h.id);
      if (r.d < R.minBridge) { R.minBridge = r.d; where = [h.motif, r.h && r.h.motif, bbox(h.pts)]; R.bridgeAt = where[2]; R.bridgeIds = [h.id, r.h && r.h.id]; }
      for (const o of G.holes) {
        if (o.id <= h.id || o.bb.x1 < h.bb.x0 || o.bb.x0 > h.bb.x1 || o.bb.y1 < h.bb.y0 || o.bb.y0 > h.bb.y1) continue;
        if (inside(h.pts[0], o.pts) || inside(o.pts[0], h.pts)) R.overlaps++;
      }
    }
    const rects = textRects();
    for (const h of holes) for (const t of rects) {
      const bd = Math.max(t.x0 - h.bb.x1, h.bb.x0 - t.x1, t.y0 - h.bb.y1, h.bb.y0 - t.y1, 0);
      if (bd > 120) { R.minClear = Math.min(R.minClear, bd); continue; }
      const d = rectDist(h.pts, t);
      if (d < R.minClear) { R.minClear = d; R.clearWhere = [t.role, h.motif]; }
    }
    // connectivity on a 2 px raster
    const s = 0.5, cw = W * s, ch = H * s, cv = document.createElement('canvas');
    cv.width = cw; cv.height = ch;
    const g = cv.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, cw, ch);
    g.scale(s, s); g.fillStyle = '#000';
    const path = new Path2D();
    for (const h of holes) { h.pts.forEach((p, i) => (i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1]))); path.closePath(); }
    g.fill(path, 'evenodd');
    const px = g.getImageData(0, 0, cw, ch).data, N = cw * ch, paper = new Uint8Array(N);
    for (let i = 0; i < N; i++) if (px[i * 4] > 127) { paper[i] = 1; R.paperPx++; }
    const seen = new Uint8Array(N), stack = new Int32Array(N);
    const fill = (i0) => {
      let sp = 0, count = 0;
      stack[sp++] = i0; seen[i0] = 1;
      while (sp) {
        const i = stack[--sp], x = i % cw;
        count++;
        if (x > 0 && paper[i - 1] && !seen[i - 1]) { seen[i - 1] = 1; stack[sp++] = i - 1; }
        if (x < cw - 1 && paper[i + 1] && !seen[i + 1]) { seen[i + 1] = 1; stack[sp++] = i + 1; }
        if (i >= cw && paper[i - cw] && !seen[i - cw]) { seen[i - cw] = 1; stack[sp++] = i - cw; }
        if (i < N - cw && paper[i + cw] && !seen[i + cw]) { seen[i + cw] = 1; stack[sp++] = i + cw; }
      }
      return count;
    };
    const main = fill(0);
    R.islandPx = R.paperPx - main;
    for (let i = 0; i < N; i++) if (paper[i] && !seen[i]) { R.islands++; fill(i); }
    // (5) the 1 px erosion test
    R.strands = [];
    {
      const cv1 = document.createElement('canvas');
      cv1.width = W; cv1.height = H;
      const g1 = cv1.getContext('2d');
      g1.fillStyle = '#fff'; g1.fillRect(0, 0, W, H);
      g1.fillStyle = '#000'; g1.fill(path, 'evenodd');
      const q = g1.getImageData(0, 0, W, H).data, M = W * H, pp = new Uint8Array(M), er = new Uint8Array(M);
      for (let i = 0; i < M; i++) pp[i] = q[i * 4] > 127 ? 1 : 0;
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        er[i] = pp[i] & pp[i - 1] & pp[i + 1] & pp[i - W] & pp[i + W];
      }
      const lab = new Uint8Array(M), st = new Int32Array(M), parts = [];
      for (let i0 = 0; i0 < M; i0++) {
        if (!er[i0] || lab[i0]) continue;
        let sp = 0, n = 0;
        st[sp++] = i0; lab[i0] = 1;
        while (sp) {
          const i = st[--sp];
          n++;
          if (er[i - 1] && !lab[i - 1]) { lab[i - 1] = 1; st[sp++] = i - 1; }
          if (er[i + 1] && !lab[i + 1]) { lab[i + 1] = 1; st[sp++] = i + 1; }
          if (er[i - W] && !lab[i - W]) { lab[i - W] = 1; st[sp++] = i - W; }
          if (er[i + W] && !lab[i + W]) { lab[i + W] = 1; st[sp++] = i + W; }
        }
        parts.push({ n, x: i0 % W, y: (i0 / W) | 0 });
      }
      parts.sort((a, b) => b.n - a.n);
      R.strands = parts.slice(1).filter((p) => p.n >= 3).map((p) => [p.x, p.y, p.n]);
    }
    const C = SJ.CUT;
    if (R.selfCross) R.problems.push(`${R.selfCross} cut(s) cross themselves`);
    if (R.overlaps) R.problems.push(`${R.overlaps} pair(s) of cuts overlap`);
    if (R.minBridge < C.minBridge) R.problems.push(`a bridge is ${R.minBridge.toFixed(2)} px (${where && where[0]} / ${where && where[1]}; at least ${C.minBridge} px)`);
    if (R.minMargin < C.margin - 0.01) R.problems.push(`a cut is ${R.minMargin.toFixed(1)} px from the trim (the uncut margin is ${C.margin} px)`);
    if (R.minClear < C.clearance) R.problems.push(`a cut is ${R.minClear.toFixed(1)} px from the text (${R.clearWhere}; at least ${C.clearance} px)`);
    if (R.islands) R.problems.push(`the sheet falls apart: ${R.islands} island(s) of paper, ${R.islandPx} px at 2 px`);
    if (R.strands.length) R.problems.push(`${R.strands.length} piece(s) of paper hang on a strand under 3 px (first at ${R.strands[0][0]}, ${R.strands[0][1]})`);
    for (const k of ['minBridge', 'minMargin', 'minClear']) R[k] = +R[k].toFixed(2);
    return R;
  };

  // ------------------------------------------------------------------ drawing the three planes
  function pathD(holes) {
    let d = `M0 0H${W}V${H}H0Z`;
    for (const h of holes) d += 'M' + h.pts.map((p) => p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('L') + 'Z';
    return d;
  }
  function laid() {
    // laid lines every 8 px and chain lines every 212 px, about 1% darker than the sheet
    return `<pattern id="sjp-laid" width="212" height="8" patternUnits="userSpaceOnUse">` +
      `<rect width="212" height="8" fill="${SJ.SHEET}"/>` +
      `<rect y="3" width="212" height="1" fill="${SJ.LAID}" fill-opacity="0.022"/>` +
      `<rect x="97" width="1.6" height="8" fill="${SJ.LAID}" fill-opacity="0.03"/></pattern>`;
  }
  SJ.build = function (o = {}) {
    const G = new Grid(24);
    SJ.grove(G);
    if (o.object) o.object(G, Craft.rng(o.seed || 71));
    nick(G, Craft.rng(69));
    return G;
  };
  SJ.render = function (o = {}) {
    const fn = o.fn || 'wedding', tone = SJ.TONES[fn] || SJ.TONES.wedding;
    const G = SJ.build(o), d = pathD(G.holes);
    const el = (id) => document.getElementById(id);
    el('underlay').innerHTML = `<defs>${Craft.defs({ prefix: 'sju-', grain: { seed: 61, strength: 0.025 } })}</defs>` +
      `<rect width="${W}" height="${H}" fill="${tone.underlay}" filter="url(#sju-grain)"/>`;
    el('shadow').innerHTML = `<defs><filter id="sjs-blur" x="-1%" y="-1%" width="102%" height="102%">` +
      `<feGaussianBlur stdDeviation="${SJ.SHADOW.blur}"/></filter></defs>` +
      `<path d="${d}" fill-rule="evenodd" fill="${tone.deep}" fill-opacity="${SJ.SHADOW.opacity}" ` +
      `transform="translate(${SJ.SHADOW.dx} ${SJ.SHADOW.dy})" filter="url(#sjs-blur)"/>`;
    el('sheet').innerHTML = `<defs>${laid()}${Craft.defs({ prefix: 'sjp-', paper: { seed: 63, strength: 0.03, tint: SJ.LAID } })}</defs>` +
      `<path d="${d}" fill-rule="evenodd" fill="url(#sjp-laid)" filter="url(#sjp-paper)"/>`;
    global.SJ_CHECK = { fn, holes: G.holes.length, dropped: G.dropped || 0, missed: G.missed || [] };
    const els = [...document.querySelectorAll('#card .tx')];
    const loads = document.fonts ? els.map((e) => { const cs = getComputedStyle(e); return document.fonts.load(`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, e.textContent).catch(() => null); }) : [];
    global.ready = Promise.all(loads).then(() => (document.fonts ? document.fonts.ready : null)).then(() => {
      const r = SJ.validate(G.holes);
      Object.assign(global.SJ_CHECK, r);
      for (const p of r.problems) console.error('sanjhi sheet: ' + p);
    });
    return G;
  };

  global.SJ = SJ;
})(window);

/*
 * Kalava Knot (S02): the suite's one hand. Every card loads this after studio/lib/craft.js.
 * One two-ply kalava cord (red #b3261e and saffron #e59a2f) lies on the card; each function ties its own
 * knot in it. Everything is seeded with Craft.rng; nothing reads the clock.
 *
 *   KK.C, KK.FN[fn], KK.G            colours, per-function ground/ink/shadow, geometry (px at 1080 x 1920)
 *   KK.paper(ground, seed, o)        #bg content: the cotton sheet (tooth, mottle, short fibres), clipped to itself
 *   KK.P.line/cubic/arc/join/roundRect/zRamp/resample  centre lines as [x, y, z] points about 1 px apart
 *                                    (z: height above the paper; it decides crossings and paint order only)
 *   KK.border()                      the border loop strand: centre line 64 px inside the trim, 40 px corners
 *   KK.wind({x, y, r, turns, pitch, first, id, z})  the visible wraps of a cord wound round a cord or a neck,
 *                                    as capsule strands (front passes with rounded turns); see the note there
 *   KK.scene({prefix, fn, strands, cross})   draws strands as two-ply cord with their crossings; returns
 *                                    {layerName: svg} for every strand.layer. A crossing is decided by the
 *                                    nearest entry of `cross` ({near:[x, y], over: strandId}) or else by z.
 *                                    Strand: {id, layer, pts, closed, seed, phase, caps: [start, end], ends}
 *                                    caps: 'cut' (square, the default), 'round' (the cord turns away) or 'open'.
 *   KK.gathbandhan(o)                the wedding: two lengths wound twice round the border at y, run level,
 *                                    tied in a reef knot between the names. Returns {frame, knot}.
 *   KK.fray(x, y, angle, o)          a cut cord end opening into fibres
 *   KK.tassel(x, y, o)               a hanging tassel of 0.8 px strands (latkans, braid ends)
 *   KK.ghungroo(x, y, o), KK.kalash(x, y, o), KK.leaf(x, y, angle, o), KK.doob(x, y, angle, o),
 *   KK.latkan(x, y, angle, o)        stage-2 pieces: flat brass in two tones, leaves in leaf green
 *   KK.table(strands, [[over, under]])  a knot's crossing table as KK.scene rules
 *   KK.kalashWind(o), KK.braid(o), KK.bells(o), KK.bow(o)  the haldi, mehendi, sangeet and reception knots;
 *                                    each returns {frame, knot} like KK.gathbandhan
 */
(function (g) {
  'use strict';
  const C = g.Craft;
  const KK = {};
  const W = 1080, H = 1920, TAU = Math.PI * 2, D2R = Math.PI / 180;
  const f2 = (n) => +n.toFixed(2), f4 = (n) => +n.toFixed(4);
  KK.W = W; KK.H = H;

  // ---------------------------------------------------------------- colours
  KK.C = {
    paper: '#f7efe1', ink: '#5e1a1d',
    red: '#b3261e', saffron: '#e59a2f',            // the two plies
    redEdge: '#761811', saffronEdge: '#a35d16',    // each ply segment's 1 px edge: the groove between the plies
    brass: '#b8913a', brassDark: '#8a6a2a',        // ghungroo, kalash, latkan caps: two flat tones, no highlight
    leaf: '#3f6b2a', leafUnder: '#6f8f4a',          // Haldi's mango leaves and doob; a leaf's paler underside
    copper: '#9a4a26', copperDark: '#6e3218', copperRing: '#c9773f',   // the kalash: body, turned recesses, turned rings
  };
  // gap: the tone that fills the 3 px under-crossing gaps (the under-strand dipping into the over-strand's shade),
  // never the bare ground. saffronEdge (haldi only) holds the saffron ply against turmeric.
  KK.FN = {
    wedding:   { ground: '#f7efe1', ink: '#5e1a1d', accent: '#e59a2f', shadow: '#3a1a0e', shadowOpacity: 0.18, gap: '#2a0a04', gapOpacity: 0.35 },
    haldi:     { ground: '#f2c24f', ink: '#5a200c', accent: '#b3261e', shadow: '#5a3408', shadowOpacity: 0.30, gap: '#2a0a04', gapOpacity: 0.35, saffronEdge: '#8a4a10' },
    mehendi:   { ground: '#434e24', ink: '#f6eedc', accent: '#e59a2f', shadow: '#121706', shadowOpacity: 0.32, gap: '#121706', gapOpacity: 0.5 },
    sangeet:   { ground: '#12454b', ink: '#f3e9d6', accent: '#b8913a', shadow: '#031417', shadowOpacity: 0.32, gap: '#031417', gapOpacity: 0.5 },
    reception: { ground: '#1f3b2c', ink: '#f1e3c8', accent: '#b8913a', shadow: '#06120c', shadowOpacity: 0.32, gap: '#06120c', gapOpacity: 0.5 },
  };
  // the ply colours a strand is drawn in, for a function
  KK.cols = (fn) => { const c = KK.C, F = KK.FN[fn] || {}; return { red: c.red, saffron: c.saffron, redEdge: F.redEdge || c.redEdge, saffronEdge: F.saffronEdge || c.saffronEdge }; };

  // ---------------------------------------------------------------- geometry
  // The cord: two plies twisted together. Seen from above, each ply shows as a run of slanted segments
  // ("lenses") 22 px long and 11 px wide, at 38 degrees to the cord, red and saffron alternating, packed side by
  // side: 22 x sin 38 = 13.5 px of body, with each segment's rounded end standing 2.4 px proud of it (the plies
  // swell between the grooves, so the outline steps at every groove: about 18.2 px in all), and a segment every
  // 11 / sin 38 = 17.9 px along the cord. The step (+-5%) and the body (+-0.5 px) drift slowly along a strand
  // (a seeded wave of about 200 px), as a hand-twisted thread does.
  // Each segment is lit from one side: the 57% of it that faces the light (from the top of the page, a little
  // left) is the ply colour, the 43% turned away is the same colour 14% toward #2a0a04, split along the twist as a
  // shape (never a gradient). Four or five fibre hairlines run along the twist, and a few stray fibres lift off
  // the cord's edges.
  KK.G = {
    inset: 64, radius: 40,          // border cord centre line and its corner radius
    lens: { l: 22, w: 11, angle: 38 },
    body: 13.5, bump: 2.4, side: 1.1, step: 17.9,
    jitter: 0.4,                     // +-px per segment
    vary: { wave: 200, step: 0.05, body: 0.5 },
    lit: 0.57, shade: 0.14, light: [-0.45, -0.89],
    hairs: { width: 0.55, opacity: 0.4 },
    strays: 3.5,                     // stray fibres per 100 px of cord
    gap: 3,                          // under-crossing gap each side of the over-strand
    strand: 0.8,                     // fibre, tassel and latkan strands
    margin: 80, textEdge: 120, column: [120, 960],
    shadow: { dx: 0.5, dy: 1.4, blur: 0.6 },
  };
  // a cubic end bowed by `bump` stands 0.975 x bump proud of the body
  KK.G.cord = +(KK.G.body + 2 * 0.975 * KK.G.bump).toFixed(2);

  // ---------------------------------------------------------------- colour helpers
  const hexRGB = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const toHex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const A = hexRGB(a), B = hexRGB(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
  const lum = (h) => {
    const [r, gg, b] = hexRGB(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * gg + 0.0722 * b;
  };
  KK.mix = mix; KK.lum = lum;

  // ---------------------------------------------------------------- centre lines: arrays of [x, y, z]
  const P = {};
  P.resample = (pts, step = 1) => {
    const out = [pts[0].slice()];
    let carry = 0;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d === 0) continue;
      let s = step - carry;
      while (s <= d) {
        const t = s / d;
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * t]);
        s += step;
      }
      carry = d - (s - step);
    }
    const last = pts[pts.length - 1], q = out[out.length - 1];
    if (Math.hypot(last[0] - q[0], last[1] - q[1]) > 0.05) out.push(last.slice());
    return out;
  };
  P.line = (a, b, step = 1) => {
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * t]);
    }
    return out;
  };
  P.cubic = (p0, p1, p2, p3, step = 1) => {
    const fine = [], N = 800;
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t, b0 = u * u * u, b1 = 3 * u * u * t, b2 = 3 * u * t * t, b3 = t * t * t;
      fine.push([b0 * p0[0] + b1 * p1[0] + b2 * p2[0] + b3 * p3[0], b0 * p0[1] + b1 * p1[1] + b2 * p2[1] + b3 * p3[1],
        (p0[2] || 0) * u + (p3[2] || 0) * t]);
    }
    return P.resample(fine, step);
  };
  // angles in radians, screen coordinates (y down): 0 = right, PI/2 = down
  P.arc = (cx, cy, r, a0, a1, step = 1, z0 = 0, z1 = z0) => {
    const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * r / step));
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = a0 + (a1 - a0) * t;
      out.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z0 + (z1 - z0) * t]);
    }
    return out;
  };
  P.join = (...lists) => {
    const out = [];
    for (const l of lists) for (let i = 0; i < l.length; i++) {
      if (i === 0 && out.length) {
        const q = out[out.length - 1];
        if (Math.hypot(q[0] - l[0][0], q[1] - l[0][1]) < 0.05) continue;
      }
      out.push(l[i]);
    }
    return out;
  };
  // closed rounded rectangle, clockwise from the middle of the left side; the last point repeats the first
  P.roundRect = (inset = KK.G.inset, r = KK.G.radius, step = 1) => {
    const x0 = inset, y0 = inset, x1 = W - inset, y1 = H - inset;
    const pts = P.join(
      P.line([x0, (y0 + y1) / 2], [x0, y0 + r]),
      P.arc(x0 + r, y0 + r, r, Math.PI, 1.5 * Math.PI),
      P.line([x0 + r, y0], [x1 - r, y0]),
      P.arc(x1 - r, y0 + r, r, -0.5 * Math.PI, 0),
      P.line([x1, y0 + r], [x1, y1 - r]),
      P.arc(x1 - r, y1 - r, r, 0, 0.5 * Math.PI),
      P.line([x1 - r, y1], [x0 + r, y1]),
      P.arc(x0 + r, y1 - r, r, 0.5 * Math.PI, Math.PI),
      P.line([x0, y1 - r], [x0, (y0 + y1) / 2]));
    return P.resample(pts, step);
  };
  // set z along a point list from a function of the point (e.g. a cord dipping behind the border cord)
  P.zRamp = (pts, fz) => pts.map((p) => [p[0], p[1], fz(p)]);
  const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  P.smooth = smooth;
  KK.P = P;

  // ---------------------------------------------------------------- measuring a strand
  const prep = (st) => {
    const pts = st.pts, cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    st.cum = cum; st.L = cum[cum.length - 1];
    if (!st.closed) {   // unit tangents at the two ends, to run the centre line on past them
      const a = st.pts[0], a2 = st.pts[Math.min(3, st.pts.length - 1)], b = st.pts[st.pts.length - 1], b2 = st.pts[Math.max(0, st.pts.length - 4)];
      const la = Math.hypot(a2[0] - a[0], a2[1] - a[1]) || 1, lb = Math.hypot(b[0] - b2[0], b[1] - b2[1]) || 1;
      st.t0 = [(a2[0] - a[0]) / la, (a2[1] - a[1]) / la]; st.t1 = [(b[0] - b2[0]) / lb, (b[1] - b2[1]) / lb];
    }
    return st;
  };
  const at = (st, s) => {
    const { pts, cum, L } = st;
    if (st.closed) s = ((s % L) + L) % L;
    else if (s < 0) { const a = pts[0]; return [a[0] + st.t0[0] * s, a[1] + st.t0[1] * s, a[2] || 0]; }
    else if (s > L) { const b = pts[pts.length - 1]; return [b[0] + st.t1[0] * (s - L), b[1] + st.t1[1] * (s - L), b[2] || 0]; }
    let lo = 0, hi = cum.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m; }
    const t = (s - cum[lo]) / ((cum[hi] - cum[lo]) || 1), a = pts[lo], b = pts[hi];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * t];
  };
  const angleAt = (st, s) => {
    const a = at(st, s - 1.5), b = at(st, s + 1.5);
    return Math.atan2(b[1] - a[1], b[0] - a[0]);
  };
  const sdist = (st, s1, s2) => {
    const d = Math.abs(s1 - s2);
    return st.closed ? Math.min(d, st.L - d) : d;
  };
  // (u along the cord from arc length s, v across it) -> page point
  const frame = (st, s, u, v) => {
    const p = at(st, s + u), th = angleAt(st, s + u);
    return [p[0] - Math.sin(th) * v, p[1] + Math.cos(th) * v];
  };

  // ---------------------------------------------------------------- the cord: a chain of ply segments
  // A slow seeded wave along a strand (about `wave` px long), in [-1, 1].
  const slow = (seed, wave) => {
    const r = C.rng(seed), l1 = wave * (0.85 + 0.3 * r()), l2 = wave * (0.48 + 0.2 * r()), p1 = r() * TAU, p2 = r() * TAU;
    return (s) => 0.62 * Math.sin(TAU * s / l1 + p1) + 0.38 * Math.sin(TAU * s / l2 + p2);
  };
  // The segments of a strand, between grooves. A closed loop gets an even count (the plies alternate all the way
  // round). A wrap seen round a neck or a cord (st.fore) has its grooves evenly spaced on the round surface, so
  // seen from the front they crowd and steepen toward both ends, where the thread turns away.
  KK.segments = (st) => {
    const G = KK.G, seed = st.seed ?? 7, tanA = Math.tan(G.lens.angle * D2R);
    const vS = slow(seed * 7 + 3, G.vary.wave), vB = slow(seed * 11 + 5, G.vary.wave);
    const stepAt = (s) => G.step * (1 + G.vary.step * vS(s));
    const hAt = (s) => (G.body + G.vary.body * vB(s)) / 2;
    const gs = [];
    let fs = null;
    if (st.closed) {
      const N = Math.max(8, Math.ceil(st.L)), dl = st.L / N, phi = [0];
      for (let i = 1; i <= N; i++) phi.push(phi[i - 1] + dl / stepAt((i - 0.5) * dl));
      let n = Math.round(phi[N]);
      if (n % 2) n += 1;
      for (let k = 0, j = 0; k < n; k++) {
        const target = k * phi[N] / n;
        while (j < N - 1 && phi[j + 1] < target) j++;
        gs.push(dl * (j + (target - phi[j]) / ((phi[j + 1] - phi[j]) || 1)));
      }
      gs.push(st.L);
    } else if (st.fore) {
      // the chain runs on into both round ends (the clip's half ellipses), so a wrap's ends are full, not cut
      const r0 = C.rng(seed * 5 + 1), Ls = st.L * Math.PI / 2, run = 0.35 * G.cord + 1;
      fs = [];
      for (let sg = -r0() * G.step; ; sg += stepAt(sg)) {
        const c = Math.min(Ls, Math.max(0, sg));
        gs.push(st.L / 2 * (1 - Math.cos(Math.PI * c / Ls)));
        fs.push(Math.max(0.15, Math.sin(Math.PI * c / Ls)));
        if (sg >= Ls) break;
      }
      while (gs.length > 2 && gs[1] <= 0.35) { gs.shift(); fs.shift(); }
      while (gs.length > 2 && gs[gs.length - 2] >= st.L - 0.35) { gs.pop(); fs.pop(); }
      gs[0] = -run; gs[gs.length - 1] = st.L + run;
    } else {
      let s = -1.5 * stepAt(0);
      gs.push(s);
      while (s < st.L + 1.5 * G.step) { s += stepAt(s); gs.push(s); }
    }
    // where the thread turns away behind what it is wound round (a 'round' end), its segments darken toward the
    // end: up to 24% toward #2a0a04 over the last 18 px, so a wrap reads as a turn, not a slab
    const caps = st.caps || [], ends = [];
    if (!st.closed && caps[0] === 'round') ends.push(0);
    if (!st.closed && caps[1] === 'round') ends.push(st.L);
    const darkAt = (s) => ends.reduce((m, e) => Math.max(m, 0.24 * Math.max(0, Math.min(1, 1 - (Math.abs(s - e) + 6) / 24)) ** 1.5), 0);
    const rnd = C.rng(seed), out = [];
    for (let k = 0; k < gs.length - 1; k++) {
      const gL = gs[k], gR = gs[k + 1], d = gR - gL;
      if (d < 0.35) continue;
      const fL = fs ? fs[k] : 1, fR = fs ? fs[k + 1] : 1, hL = hAt(gL), hR = hAt(gR), s = (gL + gR) / 2;
      out.push({
        k, s, d, gL, gR, hL, hR, kL: hL / tanA * fL, kR: hR / tanA * fR,
        z: at(st, Math.max(0, Math.min(st.L, s)))[2],
        jx: (rnd() * 2 - 1) * G.jitter, jy: (rnd() * 2 - 1) * G.jitter,
        ply: (k + (st.phase || 0)) % 2, tone: (rnd() * 2 - 1) * 0.03, seed: Math.floor(rnd() * 1e9),
        dark: ends.length ? f4(darkAt(Math.max(-6, Math.min(st.L + 6, s)))) : 0,
      });
    }
    return out;
  };

  // cubic helpers in (s, v) cord coordinates
  const lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const splitCubic = (P, t) => {
    const a = lerp2(P[0], P[1], t), b = lerp2(P[1], P[2], t), c = lerp2(P[2], P[3], t), d = lerp2(a, b, t), e = lerp2(b, c, t), m = lerp2(d, e, t);
    return [[P[0], a, d, m], [m, e, c, P[3]]];
  };
  const cubicAt = (P, t) => {
    const u = 1 - t, b0 = u * u * u, b1 = 3 * u * u * t, b2 = 3 * u * t * t, b3 = t * t * t;
    return [b0 * P[0][0] + b1 * P[1][0] + b2 * P[2][0] + b3 * P[3][0], b0 * P[0][1] + b1 * P[1][1] + b2 * P[2][1] + b3 * P[3][1]];
  };
  // where the cubic P crosses the line through O along w
  const crossT = (P, O, w) => {
    const f = (t) => { const X = cubicAt(P, t); return w[0] * (X[1] - O[1]) - w[1] * (X[0] - O[0]); };
    let a = 0, b = 1, fa = f(0);
    if (fa * f(1) > 0) return Math.abs(fa) < Math.abs(f(1)) ? 0 : 1;
    for (let i = 0; i < 26; i++) { const m = (a + b) / 2, fm = f(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } }
    return (a + b) / 2;
  };
  // (s along the strand, v across it) -> page point
  const mapSV = (st, s, v) => { const p = at(st, s), th = angleAt(st, s); return [p[0] - Math.sin(th) * v, p[1] + Math.cos(th) * v]; };
  KK._mapSV = mapSV;
  // y of a sampled centre line at x (the line runs monotonically in x)
  const ySampled = (pts, x) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if ((a[0] - x) * (b[0] - x) <= 0 && a[0] !== b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return Math.abs(pts[0][0] - x) < Math.abs(pts[pts.length - 1][0] - x) ? pts[0][1] : pts[pts.length - 1][1];
  };

  // One segment between two grooves (38 degrees to the cord, so the twist has one handedness whichever way a
  // path runs): its ends stand `bump` proud where the ply turns under (the crown nearer the forward groove at the
  // top edge and the back groove at the bottom, so it is symmetric under a half turn), its grooves bow out by
  // `side`. Built in (s, v) and mapped point by point, so segments fan round bends.
  const segGeom = (q, e, side) => {
    const A = [q.gL - q.kL, -q.hL], B = [q.gR - q.kR, -q.hR], Cc = [q.gR + q.kR, q.hR], Dd = [q.gL + q.kL, q.hL];
    const d = q.d, hm = (q.hL + q.hR) / 2;
    const bowed = (P, Q, o) => {   // P -> Q bowed out to its right by o
      const dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy) || 1, n = [dy / l * o, -dx / l * o];
      return [P, [P[0] + dx / 3 + n[0], P[1] + dy / 3 + n[1]], [P[0] + 2 * dx / 3 + n[0], P[1] + 2 * dy / 3 + n[1]], Q];
    };
    return {
      A, B, Cc, Dd,
      top: [A, [A[0] + 0.45 * d, -hm - 1.35 * e], [B[0] - 0.06 * d, -hm - 1.25 * e], B],
      right: bowed(B, Cc, side),
      bot: [Cc, [Cc[0] - 0.45 * d, hm + 1.35 * e], [Dd[0] + 0.06 * d, hm + 1.25 * e], Dd],
      left: bowed(Dd, A, side),
    };
  };
  // A segment's SVG pieces: {body (filled, edged), shade (the side turned from the light), hairs (subpaths)}.
  // spec: {e, side, lit, shade, hairs: [min, max], mirror}; mirror turns v over (a ply twisted against the cord).
  const segPieces = (st, q, col, spec) => {
    const G = KK.G, g = segGeom(q, spec.e, spec.side), sg = spec.mirror ? -1 : 1, rnd = C.rng(q.seed);
    const P = (sv) => { const p = mapSV(st, sv[0], sg * sv[1]); return [p[0] + q.jx, p[1] + q.jy]; };
    const S = (sv) => { const p = P(sv); return `${f2(p[0])} ${f2(p[1])}`; };
    const Cu = (c) => `C${S(c[1])} ${S(c[2])} ${S(c[3])}`;
    const rev = (c) => [c[3], c[2], c[1], c[0]];
    const body = `M${S(g.A)}${Cu(g.top)}${Cu(g.right)}${Cu(g.bot)}${Cu(g.left)}Z`;
    const base = q.ply ? col.saffron : col.red, edge = q.ply ? col.saffronEdge : col.redEdge;
    let fill = q.tone >= 0 ? mix(base, '#fff6e8', q.tone) : mix(base, '#2a0a04', -q.tone);
    if (q.dark) fill = mix(fill, '#2a0a04', q.dark);
    // which side faces the light: the outward normal of the forward groove, on the page
    const Bp = P(g.B), Cp = P(g.Cc), Ap = P(g.A), gx = Cp[0] - Bp[0], gy = Cp[1] - Bp[1], gl = Math.hypot(gx, gy) || 1;
    let nx = gy / gl, ny = -gx / gl;
    if (nx * (Bp[0] - Ap[0]) + ny * (Bp[1] - Ap[1]) < 0) { nx = -nx; ny = -ny; }
    const L = KK._light, dot = nx * L[0] + ny * L[1], amt = spec.shade * Math.min(1, Math.abs(dot) / 0.35);
    let shade = '';
    if (amt > 0.004) {
      const left = dot > 0, t = left ? 1 - spec.lit : spec.lit;   // the shaded share sits on the side away from the light
      const T0 = lerp2(g.A, g.B, t), B0 = lerp2(g.Dd, g.Cc, t), w = [B0[0] - T0[0], B0[1] - T0[1]];
      const [tl, tr] = splitCubic(g.top, crossT(g.top, T0, w)), [bl, br] = splitCubic(g.bot, crossT(g.bot, T0, w));
      const X1 = tl[3], X2 = bl[3];
      shade = left
        ? `M${S(X1)}${Cu(rev(tl))}${Cu(rev(g.left))}${Cu(rev(br))}Z`
        : `M${S(X1)}${Cu(tr)}${Cu(g.right)}${Cu(bl)}Z`;
      shade = `<path d="${shade}" fill="${mix(fill, '#2a0a04', amt)}"/>`;
      void X2;
    }
    // fibre hairlines along the twist, inside the body
    let hairs = '';
    const nh = spec.hairs[0] + Math.floor(rnd() * (spec.hairs[1] - spec.hairs[0] + 1));
    for (let i = 0; i < nh; i++) {
      const a = 0.1 + 0.8 * (i + 0.5 + (rnd() - 0.5) * 0.7) / nh, a2 = a + (rnd() - 0.5) * 0.08;
      const t0 = lerp2(g.A, g.B, a), b0 = lerp2(g.Dd, g.Cc, a2);
      const p0 = [t0[0], t0[1] + 0.6 + rnd() * 2.6], p1 = [b0[0], b0[1] - 0.6 - rnd() * 2.6];
      const m = [(p0[0] + p1[0]) / 2 + (rnd() - 0.5) * 1.2, (p0[1] + p1[1]) / 2];
      hairs += `M${S(p0)}Q${S(m)} ${S(p1)}`;
    }
    return { body: `<path d="${body}" fill="${fill}" stroke="${edge}" stroke-width="${spec.edgeW ?? 1}" stroke-linejoin="round"/>${shade}`, hairs, ply: q.ply, outline: body };
  };
  KK._light = (() => { const l = KK.G.light, n = Math.hypot(l[0], l[1]); return [l[0] / n, l[1] / n]; })();
  const CORD = () => ({ e: KK.G.bump, side: KK.G.side, lit: KK.G.lit, shade: KK.G.shade, hairs: [4, 5] });
  // Stray fibres lifting off a segment's two edges, 4-9 px long at 0.5 px (KK.G.strays per 100 px).
  const straysFor = (st, q, col) => {
    const G = KK.G, rnd = C.rng(q.seed + 77), out = { red: '', saffron: '' };
    const n = Math.floor(q.d * G.strays / 100 + rnd());
    for (let i = 0; i < n; i++) {
      const s = q.gL + rnd() * q.d;
      if (!st.closed && (s < 10 || s > st.L - 10)) continue;
      const side = rnd() < 0.5 ? -1 : 1, h = (q.hL + q.hR) / 2 + G.bump * (0.2 + rnd() * 0.5);
      const p0 = mapSV(st, s, side * h), th = angleAt(st, s), fw = rnd() < 0.5 ? -1 : 1;
      const al = (12 + rnd() * 24) * D2R, len = 4 + rnd() * 5, ca = Math.cos(al), sa = Math.sin(al);
      // along the cord (forward or back) and out from its edge
      const dx = fw * Math.cos(th) * ca - side * Math.sin(th) * sa, dy = fw * Math.sin(th) * ca + side * Math.cos(th) * sa;
      const p2 = [p0[0] + dx * len, p0[1] + dy * len], bend = (rnd() - 0.5) * 2;
      const pm = [(p0[0] + p2[0]) / 2 - dy * bend, (p0[1] + p2[1]) / 2 + dx * bend];
      out[rnd() < 0.55 ? 'red' : 'saffron'] += `M${f2(p0[0])} ${f2(p0[1])}Q${f2(pm[0])} ${f2(pm[1])} ${f2(p2[0])} ${f2(p2[1])}`;
    }
    return out;
  };

  // ---------------------------------------------------------------- the outline of a strand (its clip)
  // 'cut' ends are square at the end point; 'round' ends are where the thread turns away behind what it is wound
  // round: a half ellipse only 35% of the cord deep (foreshortened, never a pill's half disc); 'open' ends run on
  // 30 px so nothing is clipped there; 'split' ends run on the same way, but the chain stops with the last whole
  // segment before the end point (KK.scene), where the cord opens into its two plies. A closed strand's outline is
  // its band (fill-rule evenodd). hw: the half width (default cord / 2 + 1.2).
  const outline = (st, hw = KK.G.cord / 2 + 1.2) => {
    const G = KK.G, caps = st.caps || ['cut', 'cut'], depth = 0.35 * G.cord;
    const P2 = (pts) => pts.map((p) => `${f2(p[0])} ${f2(p[1])}`).join('L');
    if (st.closed) {
      const O = [], I = [];
      for (let s = 0; s < st.L; s += 2) {
        const p = at(st, s), th = angleAt(st, s), nx = -Math.sin(th), ny = Math.cos(th);
        O.push([p[0] + nx * hw, p[1] + ny * hw]); I.push([p[0] - nx * hw, p[1] - ny * hw]);
      }
      return `M${P2(O)}ZM${P2(I.reverse())}Z`;
    }
    const runOn = (cp) => cp === 'open' || cp === 'split';
    const s0 = runOn(caps[0]) ? -30 : 0, s1 = runOn(caps[1]) ? st.L + 30 : st.L;
    const L = [], R = [];
    for (let s = s0; ; s = Math.min(s + 1, s1)) {
      const p = at(st, s), th = angleAt(st, s), nx = -Math.sin(th), ny = Math.cos(th);
      L.push([p[0] + nx * hw, p[1] + ny * hw]); R.push([p[0] - nx * hw, p[1] - ny * hw]);
      if (s >= s1) break;
    }
    const cap = (s, dir) => {   // half ellipse beyond the end point, from the left edge round to the right edge
      const p = at(st, s), th = angleAt(st, s), tx = Math.cos(th) * dir, ty = Math.sin(th) * dir, nx = -Math.sin(th), ny = Math.cos(th), out = [];
      for (let i = 1; i < 24; i++) {
        const a = Math.PI * i / 24, u = Math.sin(a) * depth, v = Math.cos(a) * hw * (dir > 0 ? 1 : -1);
        out.push([p[0] + tx * u + nx * v, p[1] + ty * u + ny * v]);
      }
      return out;
    };
    const pts = [...L, ...(caps[1] === 'round' ? cap(s1, 1) : []), ...R.reverse(), ...(caps[0] === 'round' ? cap(s0, -1) : [])];
    return 'M' + P2(pts) + 'Z';
  };

  // ---------------------------------------------------------------- crossings
  const boxes = (st) => {
    const out = [], n = st.pts.length, K = 24;
    for (let i = 0; i < n - 1; i += K) {
      const j = Math.min(n - 1, i + K);
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (let m = i; m <= j; m++) { const p = st.pts[m]; x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
      out.push({ i, j, x0, y0, x1, y1 });
    }
    return out;
  };
  const crossings = (A, B) => {
    const out = [], bA = boxes(A), bB = boxes(B);
    for (const a of bA) for (const b of bB) {
      if (a.x1 < b.x0 - 0.5 || b.x1 < a.x0 - 0.5 || a.y1 < b.y0 - 0.5 || b.y1 < a.y0 - 0.5) continue;
      for (let i = a.i; i < a.j; i++) for (let j = b.i; j < b.j; j++) {
        const p = A.pts[i], p2 = A.pts[i + 1], q = B.pts[j], q2 = B.pts[j + 1];
        const r0 = p2[0] - p[0], r1 = p2[1] - p[1], s0 = q2[0] - q[0], s1 = q2[1] - q[1];
        const den = r0 * s1 - r1 * s0;
        if (Math.abs(den) < 1e-9) continue;
        const qp0 = q[0] - p[0], qp1 = q[1] - p[1];
        const t = (qp0 * s1 - qp1 * s0) / den, u = (qp0 * r1 - qp1 * r0) / den;
        if (t < 0 || t >= 1 || u < 0 || u >= 1) continue;
        out.push({ x: p[0] + r0 * t, y: p[1] + r1 * t, sa: A.cum[i] + (A.cum[i + 1] - A.cum[i]) * t, sb: B.cum[j] + (B.cum[j + 1] - B.cum[j]) * u });
      }
    }
    // a crossing found twice at a shared vertex is one crossing
    return out.filter((c, k) => out.findIndex((d) => Math.hypot(d.x - c.x, d.y - c.y) < 1) === k);
  };

  // ---------------------------------------------------------------- filters
  const shadowFilter = (id, fn) => {
    const F = KK.FN[fn] || KK.FN.wedding, s = KK.G.shadow;
    return `<filter id="${id}" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">` +
      `<feGaussianBlur in="SourceAlpha" stdDeviation="${s.blur}" result="b"/><feOffset in="b" dx="${s.dx}" dy="${s.dy}" result="o"/>` +
      `<feFlood flood-color="${F.shadow}" flood-opacity="${F.shadowOpacity}"/><feComposite in2="o" operator="in" result="sh"/>` +
      `<feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  };

  // ---------------------------------------------------------------- a scene of strands
  // Optional art per layer name: `under` is drawn before the cord and casts no shadow, but takes the cord's grain
  // (the printed kalash and its leaves); `beneath` lies under the cord, inside its shadow and grain (the opened plies
  // of a split cord); `extras` lies on top, inside the shadow and the grain (tassels, latkan caps, ghungroo). All of
  // them share the cord's one grain filter (its seed and strength), so no fill on the card is left dead flat (A22:
  // one paper, one grain; V4). Without them the output is unchanged.
  // Every under-crossing keeps the slate's 3 px gap each side of the over-strand, filled (inside the under-strand's
  // own outline) with the function's shade tone rather than the bare ground, so no over-strand wears a sticker
  // outline. A segment of the under-strand left with less than a quarter of its area showing is drawn in that shade
  // tone instead of its ply, so no sliver of colour survives beside a crossing.
  KK.scene = ({ prefix = 'kk', fn = 'wedding', strands, cross = [], grain = 0.12, under = {}, beneath = {}, extras = {} }) => {
    const G = KK.G, hw = G.cord / 2, gap = G.gap, F = KK.FN[fn] || KK.FN.wedding, col = KK.cols(fn);
    const gapCol = F.gap || '#2a0a04', gapOp = F.gapOpacity ?? 0.35, spec = CORD();
    strands.forEach(prep);
    for (const st of strands) { st.unders = []; st.segs = KK.segments(st); }
    const defs = {}, shades = {};   // layer -> [svg]
    const addDef = (layer, s) => (defs[layer] = defs[layer] || []).push(s);
    const bodyClip = {};
    const bodyClipId = (U) => {
      if (!bodyClip[U.id]) {
        bodyClip[U.id] = `${prefix}-${U.layer}-body-${U.id}`;
        addDef(U.layer, `<clipPath id="${bodyClip[U.id]}" clipPathUnits="userSpaceOnUse"><path d="${outline(U, G.body / 2 + G.bump * 0.6)}" clip-rule="evenodd"/></clipPath>`);
      }
      return bodyClip[U.id];
    };
    KK._log = [];
    let mN = 0;
    for (let i = 0; i < strands.length; i++) for (let j = i + 1; j < strands.length; j++) {
      const A = strands[i], B = strands[j];
      for (const c of crossings(A, B)) {
        const za = at(A, c.sa)[2], zb = at(B, c.sb)[2];
        const rule = cross.find((r) => Math.hypot(r.near[0] - c.x, r.near[1] - c.y) < (r.r || 16) && (r.over === A.id || r.over === B.id));
        const overA = rule ? rule.over === A.id : za >= zb;
        const O = overA ? A : B, U = overA ? B : A, so = overA ? c.sa : c.sb, su = overA ? c.sb : c.sa;
        let phi = Math.abs(angleAt(O, so) - angleAt(U, su)) % Math.PI;
        if (phi > Math.PI / 2) phi = Math.PI - phi;
        phi = Math.max(phi, 0.2);
        // the over-strand's centre line, stroked cord + 2 x gap wide, only as far as it lies over the under-strand
        const hO = Math.min(80, hw / Math.sin(phi) + (hw + gap) / Math.tan(phi) + 2);
        // the under-strand's segments that can reach that stroke (a segment reaches 18 px along the cord)
        const hU = Math.min(110, (hw + gap) / Math.sin(phi) + hw / Math.tan(phi) + 20);
        // only as far as the over-strand runs: a short strand (a knot's wrap) cuts nothing beyond its own ends
        const capsO = O.caps || ['cut', 'cut'], ext = (cp) => (cp === 'open' || cp === 'split' ? 30 : cp === 'round' ? 0.35 * G.cord : 0);
        const sLo = O.closed ? so - hO : Math.max(so - hO, -ext(capsO[0])), sHi = O.closed ? so + hO : Math.min(so + hO, O.L + ext(capsO[1]));
        const d = [], poly = [];
        for (let s = sLo; ; s = Math.min(s + 1, sHi)) {
          const p = at(O, s); poly.push(p); d.push(`${f2(p[0])} ${f2(p[1])}`);
          if (s >= sHi) break;
        }
        const id = `${prefix}-${U.layer}-x${++mN}`;
        addDef(U.layer, `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">` +
          `<rect width="${W}" height="${H}" fill="#fff"/><path d="M${d.join('L')}" fill="none" stroke="#000" ` +
          `stroke-width="${f2(G.cord + 2 * gap)}" stroke-linejoin="round"/></mask>`);
        // the shade lies under the over-strand, so where that strand is drawn in a lower layer (the border cord
        // under a knot's layer) its own segments are cut out of the shade
        let keep = '';
        if (O.layer !== U.layer) {
          const segs = O.segs.filter((q) => sdist(O, q.s, so) <= hO + G.step).map((q) => segPieces(O, q, col, spec).outline);
          addDef(U.layer, `<mask id="${id}-o" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">` +
            `<rect width="${W}" height="${H}" fill="#fff"/><path d="${segs.join('')}" fill="#000" stroke="#000" stroke-width="1"/></mask>`);
          keep = ` mask="url(#${id}-o)"`;
        }
        (shades[U.layer] = shades[U.layer] || []).push(`<g clip-path="url(#${bodyClipId(U)})"${keep}><path d="M${d.join('L')}" fill="none" ` +
          `stroke="${gapCol}" stroke-opacity="${gapOp}" stroke-width="${f2(G.cord + 2 * gap)}" stroke-linejoin="round"/></g>`);
        U.unders.push({ s: su, h: hU, id, poly });
        KK._log.push({ over: O.id, under: U.id, x: f2(c.x), y: f2(c.y), deg: f2(phi / D2R) });
      }
    }
    // how much of a segment the masks leave showing (5 x 5 samples)
    const R2 = (G.cord / 2 + gap) ** 2;
    const masked = (p, polys) => polys.some((poly) => {
      for (let i = 0; i < poly.length - 1; i++) {
        const a = poly[i], b = poly[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1;
        const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2));
        const ex = a[0] + dx * t - p[0], ey = a[1] + dy * t - p[1];
        if (ex * ex + ey * ey < R2) return true;
      }
      return false;
    });
    const showing = (st, q, polys) => {
      let n = 0;
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
        const fv = (j + 0.5) / 5 * 2 - 1, fu = (i + 0.5) / 5;
        const sL = q.gL + q.kL * fv, sR = q.gR + q.kR * fv, v = fv * (q.hL + (q.hR - q.hL) * fu);
        if (!masked(mapSV(st, sL + (sR - sL) * fu, v), polys)) n++;
      }
      return n / 25;
    };
    const layers = {};
    for (const st of strands) {
      const runs = [];
      let cur = null;
      const caps = st.caps || [];
      for (const q of st.segs) {
        if ((caps[0] === 'split' && q.s < 0) || (caps[1] === 'split' && q.s > st.L)) continue;
        const us = st.unders.filter((u) => sdist(st, q.s, u.s) <= u.h), ms = us.map((u) => u.id);
        const zc = q.z < -4 ? 0 : q.z > 4 ? 2 : 1, key = zc + '|' + ms.join(',');
        if (!cur || cur.key !== key) { cur = { key, zc, ms, body: '', hairs: ['', ''], strays: { red: '', saffron: '' } }; runs.push(cur); }
        const pc = segPieces(st, q, col, spec);
        if (us.length && showing(st, q, us.map((u) => u.poly)) < 0.25) {
          cur.body += `<path d="${pc.outline}" fill="${gapCol}" fill-opacity="${gapOp}"/>`;
          continue;
        }
        cur.body += pc.body;
        cur.hairs[pc.ply] += pc.hairs;
        if (!st.fore && st.strays !== false) {
          const sf = straysFor(st, q, col);
          cur.strays.red += sf.red; cur.strays.saffron += sf.saffron;
        }
      }
      // a wrap pressed against the turn above it: one groove where they meet
      if (st.groove && runs.length) {   // stopping short of both ends, where the two turns go round the back
        const pts = [];
        for (let s = 0.1 * st.L; s <= 0.9 * st.L + 0.01; s += 1) pts.push(mapSV(st, s, -(G.cord / 2 - 1.1)));
        runs[runs.length - 1].body += `<path d="M${pts.map((p) => `${f2(p[0])} ${f2(p[1])}`).join('L')}" fill="none" ` +
          `stroke="${mix(col.redEdge, '#2a0a04', 0.35)}" stroke-width="1" stroke-opacity="0.7" stroke-linecap="round"/>`;
      }
      let clip = '';
      if (!st.closed) {
        clip = `${prefix}-${st.layer}-clip-${st.id}`;
        addDef(st.layer, `<clipPath id="${clip}" clipPathUnits="userSpaceOnUse"><path d="${outline(st)}"/></clipPath>`);
      }
      let ends = '';
      for (const e of st.ends || []) {
        const s = e.at === 'start' ? 0 : st.L, p = at(st, s);
        const outA = e.at === 'start' ? angleAt(st, 1.5) + Math.PI : angleAt(st, st.L - 1.5);
        ends += KK.fray(p[0], p[1], outA / D2R, { seed: (st.seed || 7) + (e.at === 'start' ? 3 : 5), col, ...(e.fray || {}) });
      }
      const L = (layers[st.layer] = layers[st.layer] || { runs: [], ends: '' });
      for (const r of runs) L.runs.push({ ...r, clip, order: L.runs.length });
      L.ends += ends;
    }
    const out = {};
    let li = 0;
    const hs = G.hairs;
    for (const [name, L] of Object.entries(layers)) {
      const pre = `${prefix}-${name}-`;
      const grained = (svg) => (svg ? `<g filter="url(#${pre}grain)">${svg}</g>` : '');
      L.runs.sort((a, b) => a.zc - b.zc || a.order - b.order);
      const body = L.runs.map((r) => {
        const hairs = [0, 1].map((p) => r.hairs[p] ? `<path d="${r.hairs[p]}" fill="none" stroke="${p ? col.saffronEdge : col.redEdge}" ` +
          `stroke-width="${hs.width}" stroke-opacity="${hs.opacity}" stroke-linecap="round"/>` : '').join('');
        const strays = (r.strays.red ? `<path d="${r.strays.red}" stroke="${col.red}"/>` : '') +
          (r.strays.saffron ? `<path d="${r.strays.saffron}" stroke="${mix(col.saffron, col.saffronEdge, 0.3)}"/>` : '');
        const wrap = (s) => r.ms.reduce((acc, m) => `<g mask="url(#${m})">${acc}</g>`, s);
        const inner = wrap(r.body + hairs);
        return (r.clip ? `<g clip-path="url(#${r.clip})">${inner}</g>` : inner) +
          (strays ? wrap(`<g fill="none" stroke-width="0.5" stroke-linecap="round" stroke-opacity="0.85">${strays}</g>`) : '');
      }).join('');
      out[name] = `<defs>${C.defs({ prefix: pre, grain: { seed: 31 + 10 * li++, strength: grain } })}` +
        `${shadowFilter(pre + 'shadow', fn)}${(defs[name] || []).join('')}</defs>${grained(under[name])}` +
        `<g filter="url(#${pre}shadow)"><g filter="url(#${pre}grain)">${(shades[name] || []).join('')}${beneath[name] || ''}${body}</g>${L.ends}${grained(extras[name])}</g>`;
    }
    return out;
  };

  // ---------------------------------------------------------------- winds
  // A cord wound round a straight cord or a neck, seen from the front: only the front passes show, each a wrap
  // running "\" (down to the right; one handedness everywhere, so a wind is never the mirror of another). The turns
  // lie pressed together: at the default pitch (16.2 px) each turn sits 2 px into the one above, a 1 px groove marks
  // where they meet, the ply segments crowd and steepen toward both ends where the thread turns away round the
  // back, and each end is foreshortened (KK.scene, outline). pitch is the drop from one turn to the next; the first
  // turn's left end is at (x - r, y). first: 'behind' (the arriving cord passes behind first, so every turn is a
  // front pass) or 'front' (the arriving cord itself becomes the first turn: the caller runs it on along the
  // returned `lead` and the wind gives only the later turns).
  KK.wind = ({ x, y, r = KK.G.cord, turns = 2, pitch = 16.2, first = 'behind', id = 'w', z = 16 }) => {
    const out = [], drop = pitch / 2, i0 = first === 'front' ? 1 : 0;
    for (let i = i0; i < turns; i++) {
      const y0 = y + i * pitch;
      out.push({ id: `${id}${i + 1}`, z, caps: ['round', 'round'], fore: true, groove: i > 0, strays: false,
        pts: P.line([x - r, y0, z], [x + r, y0 + drop, z]) });
    }
    return { wraps: out, lead: [[x - r, y, z], [x + r, y + drop, z]] };
  };

  // ---------------------------------------------------------------- thread ends
  // A cut end: the two plies part and open into 0.8 px fibres, red to one side and saffron to the other,
  // fanned about `angle` (degrees), unevenly trimmed.
  KK.fray = (x, y, angle, o = {}) => {
    const rnd = C.rng(o.seed ?? 5), n = o.n ?? 22, len = o.len ?? 13, spread = o.spread ?? 40;
    const c = o.col || KK.C, a0 = angle * D2R, nx = -Math.sin(a0), ny = Math.cos(a0);
    let s = '';
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n - 0.5, ply = u < 0 ? 0 : 1;
      const off = u * (KK.G.body + 1) + (rnd() - 0.5) * 1.6;
      // each fibre leaves at its own angle and from its own depth inside the cut, so the tuft is not a comb
      const a = a0 + (u * spread + (ply ? 7 : -7) + (rnd() - 0.5) * 18) * D2R, back = 2 + rnd() * 3;
      const x0 = x + nx * off - Math.cos(a0) * back, y0 = y + ny * off - Math.sin(a0) * back;
      const L = len * (0.4 + rnd() * 0.85), bend = (rnd() - 0.5) * 7;
      const x2 = x0 + Math.cos(a) * L, y2 = y0 + Math.sin(a) * L;
      const xm = (x0 + x2) / 2 - Math.sin(a) * bend, ym = (y0 + y2) / 2 + Math.cos(a) * bend;
      const col = ply ? [c.saffron, c.saffron, c.saffronEdge][i % 3] : [c.red, c.red, c.redEdge][i % 3];
      s += `<path d="M${f2(x0)} ${f2(y0)}Q${f2(xm)} ${f2(ym)} ${f2(x2)} ${f2(y2)}" stroke="${col}"/>`;
    }
    return `<g fill="none" stroke-width="${KK.G.strand}" stroke-linecap="round">${s}</g>`;
  };
  // A hanging tassel: n strands from a binding at (x, y), fanned about `angle` (degrees, 90 = straight down),
  // unevenly trimmed. Each strand leaves its root along the tassel and falls a little as it goes, so the fan
  // spreads below the head rather than at it.
  // o.cross: [{toward: degrees, n}] adds n strands that stray from the fan toward a neighbouring tassel, so the
  // tassels' strands cross where they meet.
  KK.tassel = (x, y, o = {}) => {
    const rnd = C.rng(o.seed ?? 9), n = o.n ?? 48, len = o.length ?? 90, spread = o.spread ?? 22, top = o.width ?? 14;
    const c = KK.C, cols = o.colors || [c.red, c.red, c.saffron, c.redEdge, c.saffron];
    const a0 = (o.angle ?? 90) * D2R, ux = Math.cos(a0), uy = Math.sin(a0), nx = -uy, ny = ux;
    const strays = [];
    for (const cr of o.cross || []) for (let k = 0; k < cr.n; k++) strays.push(cr.toward);
    let s = '';
    for (let i = 0; i < n + strays.length; i++) {
      const st = i >= n ? strays[i - n] : null;
      const u = st === null ? (i + 0.5) / n - 0.5 : (st * D2R > a0 ? 0.5 : -0.5) * (0.6 + rnd() * 0.4);
      const off = u * top + (rnd() - 0.5) * 0.8;
      const x0 = x + nx * off, y0 = y + ny * off;
      const a = st === null ? a0 + (u * spread * 2 + (rnd() - 0.5) * 3) * D2R : a0 + (st * D2R - a0) * (0.55 + rnd() * 0.4);
      const L = len * (0.86 + rnd() * 0.18);
      const x2 = x0 + Math.cos(a) * L, y2 = y0 + Math.sin(a) * L, sway = (rnd() - 0.5) * 3;
      // control point on the tassel's own axis, 55% down: the strand starts along the tassel and opens out
      const xm = x0 + ux * L * 0.55 + nx * sway, ym = y0 + uy * L * 0.55 + ny * sway;
      s += `<path d="M${f2(x0)} ${f2(y0)}Q${f2(xm)} ${f2(ym)} ${f2(x2)} ${f2(y2)}" stroke="${cols[Math.floor(rnd() * cols.length)]}"/>`;
    }
    return `<g fill="none" stroke-width="${KK.G.strand}" stroke-linecap="round">${s}</g>`;
  };

  // ---------------------------------------------------------------- stage-2 pieces (flat, two tones, no highlight)
  // A ghungroo hung from its eye at (x, y): a small ring on the crown of a brass dome (`d` px across, 26 unless
  // given), a darker crescent along the dome's lower edge and the slit (`slit` px, 1 unless given) straight across
  // it below the middle. It tilts a few degrees on its eye. eye: false leaves the ring off (the bell is threaded
  // on a ply and its ring is drawn round that).
  KK.ghungroo = (x, y, o = {}) => {
    const c = KK.C, r = (o.d ?? 26) / 2, rnd = C.rng(o.seed ?? 3), tilt = o.tilt ?? (rnd() - 0.5) * 8, cy = 3.2 + r;
    const sy = cy + r * 0.3, sx = r * 0.6;
    return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(tilt)})">` +
      `<circle cx="0" cy="${f2(cy)}" r="${r}" fill="${c.brass}"/>` +
      `<path d="M${-r} ${f2(cy)}A${r} ${r} 0 0 0 ${r} ${f2(cy)}A${r} ${f2(r * 0.62)} 0 0 1 ${-r} ${f2(cy)}Z" fill="${c.brassDark}"/>` +
      `<path d="M${f2(-sx)} ${f2(sy)}L${f2(sx)} ${f2(sy)}" fill="none" stroke="#3b2a10" stroke-width="${o.slit ?? 1}" stroke-linecap="round"/>` +
      (o.eye === false ? '' : `<ellipse cx="0" cy="0" rx="2.9" ry="3.3" fill="none" stroke="${c.brassDark}" stroke-width="1.6"/>`) + `</g>`;
  };

  // A copper kalash standing on (x, y = its base), 336 x 433 px at scale 1: a turned foot ring, a round belly, a
  // neck 84 px tall (room for five turns of the cord) and a flared lip seen a little from above. Flat copper in three
  // tones, as a lathe leaves it: the body; the darker tone in the turned recesses (a band on the lower belly between
  // two turned rings, the flare under the lip, the foot's joint) and inside the mouth; the bright turned rings that
  // edge the recesses and a pair on the shoulder. Every ring and band edge is an ellipse seen from the height of the
  // lip, so it bows down at the front. A turned vessel is symmetric, so the left half is the right half turned over.
  // Returns {svg, lip, neck: {x, y0, r}, lipY, mouthY}: `lip` is the lip's front band alone, to be drawn again over
  // whatever stands in the mouth.
  KK.kalash = (x, y, o = {}) => {
    const c = KK.C, s = o.scale ?? 1, id = o.id || 'kalash';
    const pt = (px, py) => `${f2(x + px * s)} ${f2(y + py * s)}`;
    // right half, from the middle of the base up to the middle of the lip's far edge: [c1, c2, end] or [end]
    const half = [
      [[74, 0]],
      [[79, 0], [81, -4], [79.5, -9]],
      [[77, -17], [68, -22], [60, -24]],
      [[104, -34], [160, -86], [160, -152]],
      [[160, -222], [108, -270], [64, -284]],
      [[52, -288], [46, -294], [46, -302]],
      [[46, -388]],
      [[48, -401], [84, -409], [106, -412]],
      [[112, -413], [112, -423], [107, -425]],
      [[107, -430], [58, -433], [0, -433]],
    ];
    let d = `M${pt(0, 0)}`;
    for (const seg of half) d += seg.length === 1 ? `L${pt(...seg[0])}` : `C${pt(...seg[0])} ${pt(...seg[1])} ${pt(...seg[2])}`;
    // the left half: the same segments mirrored, walked back down
    const pts = [[0, 0]];
    for (const seg of half) pts.push(seg[seg.length - 1]);
    for (let i = half.length - 1; i >= 0; i--) {
      const seg = half[i], from = pts[i];
      if (seg.length === 1) d += `L${pt(-from[0], from[1])}`;
      else d += `C${pt(-seg[1][0], seg[1][1])} ${pt(-seg[0][0], seg[0][1])} ${pt(-from[0], from[1])}`;
    }
    d += 'Z';
    // the profile's half width at a height (for the rings): the belly curves, the foot, the neck
    const bez = (a, b, cc, e, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * cc + t * t * t * e; };
    const R = (py) => {
      for (const [p0, seg] of [[[79.5, -9], half[2]], [[60, -24], half[3]], [[160, -152], half[4]], [[46, -388], half[7]]]) {
        let best = null;
        for (let i = 0; i <= 400; i++) {
          const t = i / 400, yy = bez(p0[1], seg[0][1], seg[1][1], seg[2][1], t);
          if (!best || Math.abs(yy - py) < best.e) best = { e: Math.abs(yy - py), x: bez(p0[0], seg[0][0], seg[1][0], seg[2][0], t) };
        }
        if (best.e < 1) return best.x;
      }
      return 46;
    };
    // an ellipse's front half at height py (its ends on the silhouette, run on 30 px sideways for the clip)
    const front = (py, rev) => {
      const r = R(py) + 1, b = r * 0.113 * 1.33;
      return rev ? `L${pt(r + 30, py)}L${pt(r, py)}C${pt(r, py + b)} ${pt(-r, py + b)} ${pt(-r, py)}L${pt(-r - 30, py)}`
        : `L${pt(-r - 30, py)}L${pt(-r, py)}C${pt(-r, py + b)} ${pt(r, py + b)} ${pt(r, py)}L${pt(r + 30, py)}`;
    };
    const band = (top, bot) => `M${pt(-R(top) - 31, top)}${front(top)}${front(bot, true)}Z`;
    const ring = (py) => { const r = R(py) + 1, b = r * 0.113 * 1.33; return `M${pt(-r, py)}C${pt(-r, py + b)} ${pt(r, py + b)} ${pt(r, py)}`; };
    const clip = `${id}-clip`;
    // the recesses: the lower belly's band, the joint above the foot, the flare under the lip
    const recess = band(-92, -56) + band(-27, -21) +
      `M${pt(-110, -414)}C${pt(-62, -404)} ${pt(62, -404)} ${pt(110, -414)}L${pt(60, -383)}${front(-383, true)}Z`;
    const rings = [-262, -253, -93, -55].map(ring).join('');
    // the lip seen a little from above: its top is an ellipse 107 x 8, the mouth inside it 90 x 6
    const mouth = `M${pt(-90, -425)}C${pt(-90, -433)} ${pt(90, -433)} ${pt(90, -425)}C${pt(90, -417)} ${pt(-90, -417)} ${pt(-90, -425)}Z`;
    const lipFront = `M${pt(-107, -425)}C${pt(-107, -413)} ${pt(107, -413)} ${pt(107, -425)}`;
    const lipBand = `M${pt(-107, -425)}L${pt(-90, -425)}C${pt(-90, -417)} ${pt(90, -417)} ${pt(90, -425)}L${pt(107, -425)}` +
      `C${pt(107, -413)} ${pt(-107, -413)} ${pt(-107, -425)}Z`;
    const lip = `<path d="${lipBand}" fill="${c.copper}"/>` +
      `<path d="${lipFront}" fill="none" stroke="${c.copperDark}" stroke-width="${f2(1.6 * s)}" stroke-linecap="round"/>`;
    return {
      svg: `<g><defs><clipPath id="${clip}"><path d="${d}"/></clipPath></defs>` +
        `<path d="${d}" fill="${c.copper}"/>` +
        `<g clip-path="url(#${clip})"><path d="${recess}" fill="${c.copperDark}"/>` +
        `<path d="${rings}" fill="none" stroke="${c.copperRing}" stroke-width="${f2(1.6 * s)}"/></g>` +
        `<path d="${mouth}" fill="${mix(c.copperDark, '#2a0a04', 0.45)}"/>${lip}</g>`,
      lip: `<g>${lip}</g>`,
      neck: { x, y0: y - 381 * s, r: 54 * s, halfWidth: 46 * s },
      lipY: y - 425 * s, mouthY: y - 425 * s,
    };
  };

  // A mango leaf from the base of its stalk at (x, y), pointing along `angle` (degrees): a short petiole, a
  // narrow lanceolate blade (about 5:1) widest a little below the middle, with a drawn-out tip and a slightly wavy
  // margin (each side its own wave); the midrib bowed to one side and the blade drooping toward its tip (`droop`,
  // px across the leaf at the tip, signed); seven pairs of lateral veins. Flat leaf green with the midrib and veins
  // in the pale ground colour; `under: true` turns the leaf over to show its paler underside, where the midrib
  // stands out more. Never a mirror: each leaf takes its own bow, waves and veins from `seed`.
  KK.leaf = (x, y, angle, o = {}) => {
    const c = KK.C, L = o.length ?? 150, w = o.width ?? 38, mid = o.rib || KK.FN.haldi.ground;
    const rnd = C.rng(o.seed ?? 11), pet = L * (o.petiole ?? 0.08), bl = L - pet, droop = o.droop ?? 0;
    const bow = (o.bow ?? (rnd() - 0.5) * 0.12) * bl, asym = 0.04 + rnd() * 0.04, side = rnd() < 0.5 ? -1 : 1;
    const midV = (t) => bow * 6.75 * t * t * (1 - t) + droop * t ** 2.2;
    const midDV = (t) => (bow * 6.75 * (2 * t - 3 * t * t) + droop * 2.2 * t ** 1.2) / bl;   // dv/du along the blade
    const shape = (t) => t ** 0.9 * (1 - t) ** 1.35 / 0.22;
    const ph1 = rnd() * 6, ph2 = rnd() * 6, f1 = 15 + rnd() * 5, f2w = 16 + rnd() * 5;
    const wave = (t, ph, f) => 1 + 0.03 * Math.sin(t * f + ph) * Math.min(1, t * 6);
    const hw = (t) => (w / 2) * shape(t);
    const N = 140, up = [], dn = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = pet + t * bl, v = midV(t), h = hw(t);
      up.push([u, v - h * (1 + side * asym) * wave(t, ph1, f1)]); dn.push([u, v + h * (1 - side * asym) * wave(t, ph2, f2w)]);
    }
    const poly = (a) => a.map((p) => `${f2(p[0])} ${f2(p[1])}`).join('L');
    const blade = `M${poly(up)}L${poly(dn.reverse())}Z`;
    const rib = [];
    for (let i = 0; i <= 40; i++) { const t = i / 40 * 0.94; rib.push([pet + t * bl, midV(t)]); }
    // lateral veins: from the midrib toward the margin at about 50 degrees, bending tipwards, stopping short of it
    let veins = '';
    const nv = o.veins ?? 7;
    for (let j = 0; j < nv; j++) for (const sd of [-1, 1]) {
      const t = 0.1 + (j + (sd > 0 ? 0.4 : 0) + (rnd() - 0.5) * 0.2) / nv * 0.78;
      const u0 = pet + t * bl, v0 = midV(t), h = hw(t) * (1 + sd * -side * asym) * 0.8;
      const a = Math.atan(midDV(t)) + sd * (48 + rnd() * 8) * D2R;
      const len = h / Math.sin(50 * D2R);
      const u2 = u0 + Math.cos(a) * len * 0.9, v2 = v0 + Math.sin(a) * len * 0.9;
      const um = u0 + Math.cos(a) * len * 0.45 - 1.2, vm = v0 + Math.sin(a) * len * 0.45;
      veins += `M${f2(u0)} ${f2(v0)}Q${f2(um)} ${f2(vm)} ${f2(u2 + len * 0.2)} ${f2(v2)}`;
    }
    const fill = o.under ? c.leafUnder : c.leaf;
    return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(angle)})">` +
      `<path d="M0 0L${f2(pet + 3)} ${f2(midV(0.01))}" stroke="${fill}" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="${blade}" fill="${fill}"/>` +
      `<path d="${veins}" fill="none" stroke="${mid}" stroke-width="0.7" stroke-linecap="round" opacity="${o.under ? 0.5 : 0.4}"/>` +
      `<path d="M${poly(rib)}" fill="none" stroke="${mid}" stroke-width="${o.under ? 2 : 1.5}" stroke-linecap="round" opacity="${o.under ? 0.8 : 0.7}"/></g>`;
  };

  // A doob (durva) sprig from (x, y) along `angle` (degrees): a thin jointed stem with a blade at each joint,
  // turning from side to side, and the three blades of its tip. Flat leaf green.
  KK.doob = (x, y, angle, o = {}) => {
    const c = KK.C, rnd = C.rng(o.seed ?? 4), L = o.length ?? 120, bend = o.bend ?? 10;
    const stem = (t) => [t * L, bend * Math.sin(Math.PI * t) * t];
    const blade = (px, py, a, len, wd) => {   // a narrow blade, widest near its base, curving a little outward
      const ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca, cur = (rnd() - 0.5) * 0.25 * len;
      const tip = [px + ca * len + nx * cur, py + sa * len + ny * cur];
      const m1 = [px + ca * len * 0.35 + nx * wd, py + sa * len * 0.35 + ny * wd];
      const m2 = [px + ca * len * 0.35 - nx * wd, py + sa * len * 0.35 - ny * wd];
      const q = (p) => `${f2(p[0])} ${f2(p[1])}`;
      return `<path d="M${q([px + nx * wd * 0.5, py + ny * wd * 0.5])}Q${q(m1)} ${q(tip)}Q${q(m2)} ${q([px - nx * wd * 0.5, py - ny * wd * 0.5])}Z"/>`;
    };
    let pts = [];
    for (let i = 0; i <= 30; i++) pts.push(stem(i / 30));
    let s = `<path d="M${pts.map((p) => `${f2(p[0])} ${f2(p[1])}`).join('L')}" fill="none" stroke="${c.leaf}" stroke-width="2.5" stroke-linecap="round"/>`;
    let g = '';
    [0.3, 0.52, 0.72].forEach((t, i) => {
      const [px, py] = stem(t), sd = i % 2 ? 1 : -1;
      g += blade(px, py, (sd * (24 + rnd() * 10)) * D2R, 32 + rnd() * 14, 2.8);
    });
    const [ex, ey] = stem(1);
    [-22, 2, 20].forEach((a, i) => { g += blade(ex - 2, ey, (a + (rnd() - 0.5) * 6) * D2R, [32, 40, 29][i] + rnd() * 6, 2.7); });
    return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(angle)})">${s}<g fill="${c.leaf}">${g}</g></g>`;
  };

  // A whipping: three turns of red thread bound round a cord's end at (x, y), the cord arriving along `angle`
  // (degrees), so the end can open into a tassel without unravelling. Each turn runs "\" like the wraps.
  KK.whip = (x, y, angle = 90, o = {}) => {
    const c = KK.C, rnd = C.rng(o.seed ?? 17), n = o.turns ?? 3, tw = o.width ?? 3.4, hw = KK.G.cord / 2 + 1.1;
    let s = '';
    for (let i = 0; i < n; i++) {
      const v0 = -2 - (n - i) * tw, v1 = v0 + tw - 0.3, sl = 1.4, j = (rnd() - 0.5) * 0.5;
      // local: u across the cord (left to right), v along it (toward the end); a slanted band, its sides bowed
      s += `<path d="M${f2(-hw)} ${f2(v0 - sl + j)}Q0 ${f2(v0 + 0.9)} ${f2(hw)} ${f2(v0 + sl + j)}L${f2(hw)} ${f2(v1 + sl + j)}` +
        `Q0 ${f2(v1 + 0.9)} ${f2(-hw)} ${f2(v1 - sl + j)}Z" fill="${mix(c.red, '#2a0a04', 0.06 * i)}" stroke="${c.redEdge}" stroke-width="0.8" stroke-linejoin="round"/>`;
    }
    return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(angle - 90)})">${s}</g>`;
  };

  // A latkan on the end of a cord at (x, y), the cord arriving along `angle` (degrees): a brass cap the cord runs
  // into (a narrow collar, then a bell flaring to 22 px) and a tassel of fine strands falling from its rim.
  KK.latkan = (x, y, angle = 90, o = {}) => {
    const c = KK.C, h = o.cap ?? 28, wTop = 19, wBot = 25;
    const tilt = angle - 90 + (o.tilt ?? 0);
    const pt = (px, py) => `${f2(px)} ${f2(py)}`;
    // local: the cord's end at (0, 0); the cap from y -5 to h - 5
    const y0 = -6, y1 = y0 + h;
    const bell = `M${pt(-wTop / 2, y0 + 5)}C${pt(-wTop / 2 - 0.5, y0 + 12)} ${pt(-wBot / 2 + 1, y1 - 7)} ${pt(-wBot / 2, y1 - 1)}` +
      `C${pt(-wBot / 2 + 3, y1 + 3.2)} ${pt(wBot / 2 - 3, y1 + 3.2)} ${pt(wBot / 2, y1 - 1)}` +
      `C${pt(wBot / 2 - 1, y1 - 7)} ${pt(wTop / 2 + 0.5, y0 + 12)} ${pt(wTop / 2, y0 + 5)}Z`;
    const collar = `M${pt(-wTop / 2 + 0.5, y0)}L${pt(wTop / 2 - 0.5, y0)}L${pt(wTop / 2, y0 + 5.5)}L${pt(-wTop / 2, y0 + 5.5)}Z`;
    const rim = `M${pt(-wBot / 2, y1 - 1)}C${pt(-wBot / 2 + 3, y1 + 3.2)} ${pt(wBot / 2 - 3, y1 + 3.2)} ${pt(wBot / 2, y1 - 1)}` +
      `C${pt(wBot / 2 - 3, y1 - 4.4)} ${pt(-wBot / 2 + 3, y1 - 4.4)} ${pt(-wBot / 2, y1 - 1)}Z`;
    const tas = KK.tassel(0, y1 - 1.5, { seed: o.seed ?? 13, n: o.n ?? 48, length: o.length ?? 92, spread: o.spread ?? 12, width: wBot - 3 });
    return `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(tilt)})">${tas}` +
      `<path d="${bell}" fill="${c.brass}"/><path d="${rim}" fill="${c.brassDark}"/><path d="${collar}" fill="${c.brassDark}"/></g>`;
  };

  // One ply of the cord on its own, where the cord is opened, along `pts` ([x, y]; ply 0 red, 1 saffron): the
  // cord's own lens drawing at half size (lenses 11 x 5.5 px, one every 9 px), in the ply's one colour with the
  // alternate lenses a shade apart, and slanted the other way ("/" where the cord's run "\"), since a ply is
  // twisted against the cord. It keeps the kink the twist left in it: an uneven wave of about `wave` px. A ply
  // carrying weight is drawn straighter (a smaller wave). The chain runs a lens past each end of `pts`; the ends
  // belong under the cord's last lenses.
  KK.ply = (pts, ply, o = {}) => {
    const body = o.body ?? 6.6, e = o.bump ?? 1, d = o.step ?? 9, al = 38 * D2R, rnd = C.rng(o.seed ?? 3);
    const st0 = prep({ pts: P.resample(pts.map((p) => [p[0], p[1], 0]), 1), closed: false });
    const amp = o.wave ?? 1, ph1 = rnd() * TAU, ph2 = rnd() * TAU, line = [];
    for (let s = 0; s <= st0.L + 0.01; s += 1) {
      const p = at(st0, s), th = angleAt(st0, s);
      const v = amp * (0.72 * Math.sin(TAU * s / 35.8 + ph1) + 0.43 * Math.sin(TAU * s / 61.3 + ph2));
      line.push([p[0] - Math.sin(th) * v, p[1] + Math.cos(th) * v, 0]);
    }
    const st = prep({ pts: line, closed: false });
    // each lens drawn as the cord's segments are (lit and shaded sides as two flat tones, two or three fibre
    // hairlines), at half size and mirrored
    const h = body / 2, k = h / Math.tan(al), col = KK.cols(o.fn || 'wedding');
    const spec = { e, side: 0.4, lit: KK.G.lit, shade: KK.G.shade, hairs: [2, 3], mirror: true, edgeW: 0.8 };
    let out = '', hairs = '';
    for (let i = 0, s = -d; s <= st.L + d; i++, s += d) {
      const q = { gL: s - d / 2, gR: s + d / 2, d, hL: h, hR: h, kL: k, kR: k, jx: (rnd() * 2 - 1) * 0.3, jy: (rnd() * 2 - 1) * 0.3,
        ply, tone: (i % 2 ? 0.05 : -0.03) + (rnd() * 2 - 1) * 0.02, seed: Math.floor(rnd() * 1e9) };
      const pc = segPieces(st, q, col, spec);
      out += pc.body; hairs += pc.hairs;
    }
    return `<g>${out}<path d="${hairs}" fill="none" stroke="${ply ? col.saffronEdge : col.redEdge}" stroke-width="${KK.G.hairs.width * 0.8}" ` +
      `stroke-opacity="${KK.G.hairs.opacity}" stroke-linecap="round"/></g>`;
  };

  // ---------------------------------------------------------------- strands used on every card
  KK.border = (o = {}) => ({ id: 'border', layer: o.layer || 'frame', closed: true, seed: o.seed ?? 7, phase: 0, pts: P.roundRect() });

  // ---------------------------------------------------------------- the wedding: the gathbandhan
  // Two lengths come off the border cord at y (each wound twice round it, the same way on both sides) and run
  // level to the centre, where they are tied in a reef knot. Rope A comes from the left, rope B from the right.
  // A's bight bends on the right, B's on the left; the legs swap from inner (9 px off the knot's centre line) to
  // outer (30 px) across the middle. Crossing sequence: X1 A's standing part under B's bend; X2 A's tail under
  // B's bend; X3 B's standing part under A's bend; X4 B's tail under A's bend; X5 the top legs, A over; X6 the
  // bottom legs, B over. Both standing parts are the top legs (straight in at y) and both tails the bottom legs
  // (out under the bends at y + 18), so it is a reef knot, not a thief or a granny.
  // The winds: A passes behind the border cord first and shows two wraps below the level cord; B arrives in
  // front, so its level cord itself crosses the border cord as the first wrap and one more wrap follows.
  KK.gathbandhan = (o = {}) => {
    const y = o.y ?? 800, cx = o.cx ?? 540, fn = o.fn || 'wedding';
    const G = KK.G, R = G.cord, pitch = o.pitch ?? 16.2, Z = 16;
    // dressed tight: each leg pair lies pressed side by side (2p, a fifth of a pixel over the cord), each bend
    // closes round the other rope's pair with 1 px to spare (q = p + cord + 1), and the bends' centres stand
    // 2L = 20 px apart, so the legs change sides steeply between them. A flat reef knot can be no shallower than
    // four cord widths (each bend holds two cords inside it): 75 x 95 px here.
    const p = o.p ?? 9.2, q = o.q ?? +(p + G.cord + 1).toFixed(2), L = o.L ?? 10, yc = y + p, xl = cx - L, xr = cx + L;
    const xIn = G.inset, xOut = W - G.inset;
    const edge = q + G.cord / 2;                         // the knot's half width beyond each bend's centre
    const tailA = o.tailA ?? 52, tailB = o.tailB ?? 42;    // how far each cut end lies past the knot (unequal)
    const leg = (x0, y0, x1, y1) => P.cubic([x0, y0], [cx, y0], [cx, y1], [x1, y1]);
    // A: from its cut tail to its hidden end behind the left border cord
    const aEnd = xl - edge - tailA, bEnd = xr + edge + tailB;
    const A = P.join(
      P.cubic([aEnd, yc + p + 5], [aEnd + 22, yc + p + 1], [xl - 22, yc + p], [xl, yc + p]),               // tail, from its cut end
      leg(xl, yc + p, xr, yc + q),                                                                          // bottom leg, inner to outer
      P.arc(xr, yc, q, Math.PI / 2, -Math.PI / 2),                                                         // A's bend, on the right
      leg(xr, yc - q, xl, yc - p),                                                                          // top leg, outer to inner
      P.zRamp(P.line([xl, y], [xIn - 6, y]), (pt) => -Z * smooth((xIn + 40 - pt[0]) / 40)));               // standing part, behind at the border
    // A's first wrap sits clear below the level cord (cord + gap), so the border cord is seen whole over A where
    // A goes behind it, and every over-under keeps its 3 px gap
    const wl = KK.wind({ x: xIn, y: y + G.cord + G.gap - pitch / 4 + 3, r: R, turns: 2, pitch, first: 'behind', id: 'A', z: Z });
    // B: from its cut tail, level to the right border cord, over it as the first wrap, round to the back
    const lead = KK.wind({ x: xOut, y, r: R, turns: 2, pitch, first: 'front', id: 'B', z: Z });
    const [l0, l1] = lead.lead, ll = Math.hypot(l1[0] - l0[0], l1[1] - l0[1]);
    const lu = [(l1[0] - l0[0]) / ll, (l1[1] - l0[1]) / ll], bendEnd = [l0[0] + lu[0] * ll * 0.35, l0[1] + lu[1] * ll * 0.35];
    const B = P.join(
      P.cubic([bEnd, yc + p + 6], [bEnd - 22, yc + p + 1], [xr + 22, yc + p], [xr, yc + p]),
      leg(xr, yc + p, xl, yc + q),
      P.arc(xl, yc, q, Math.PI / 2, 1.5 * Math.PI),
      leg(xl, yc - q, xr, yc - p),
      P.line([xr, y], [l0[0] - 16, y]),
      P.cubic([l0[0] - 16, y], [l0[0] - 7, y], [bendEnd[0] - lu[0] * 9, bendEnd[1] - lu[1] * 9], bendEnd),   // lifts onto the border cord
      P.line(bendEnd, l1));
    // inside the knot, whatever shows between the cords is their shade, never the paper: a fill bounded by the
    // centre lines of the cords round its outside (so its edge is always under a cord)
    const F = KK.FN[fn] || KK.FN.wedding;
    const upper = (x) => Math.min(...[leg(xl, yc - q, xr, yc - p), leg(xr, yc - q, xl, yc - p)].map((pts) => ySampled(pts, x)));
    const lower = (x) => Math.max(...[leg(xl, yc + p, xr, yc + q), leg(xr, yc + p, xl, yc + q)].map((pts) => ySampled(pts, x)));
    const ring = [];
    for (let x = xl; x <= xr + 0.01; x += 1) ring.push([x, upper(x)]);
    ring.push(...P.arc(xr, yc, q, -Math.PI / 2, Math.PI / 2));
    for (let x = xr; x >= xl - 0.01; x -= 1) ring.push([x, lower(x)]);
    ring.push(...P.arc(xl, yc, q, Math.PI / 2, 1.5 * Math.PI));
    const eye = `<path d="M${ring.map((pt) => `${f2(pt[0])} ${f2(pt[1])}`).join('L')}Z" fill="${F.gap || '#2a0a04'}" fill-opacity="${F.gapOpacity ?? 0.35}"/>`;
    const dx = Math.sqrt(q * q - p * p);
    const cross = [
      { near: [xl - dx, y], over: 'B' }, { near: [xl - dx, y + 2 * p], over: 'B' },
      { near: [xr + dx, y], over: 'A' }, { near: [xr + dx, y + 2 * p], over: 'A' },
      { near: [cx, yc - (p + q) / 2], over: 'A' }, { near: [cx, yc + (p + q) / 2], over: 'B' },
    ];
    // B's z: level (0) until it lifts onto the border cord as its first wrap
    const Bz = B.map((pt) => [pt[0], pt[1], pt[0] > xOut - R - 8 ? Z : pt[2] || 0]);
    return KK.scene({
      prefix: o.prefix || 'kk', fn, cross, beneath: { knot: eye },
      strands: [
        KK.border(),
        { id: 'A', layer: 'knot', seed: 17, phase: 1, pts: A, caps: ['cut', 'cut'], ends: [{ at: 'start', fray: { len: 15 } }] },
        { id: 'B', layer: 'knot', seed: 27, phase: 0, pts: Bz, caps: ['cut', 'round'], ends: [{ at: 'start', fray: { len: 11 } }] },
        ...wl.wraps.map((w, i) => ({ ...w, layer: 'knot', seed: 37 + i, phase: i })),
        ...lead.wraps.map((w, i) => ({ ...w, layer: 'knot', seed: 47 + i, phase: i + 1 })),
      ],
    });
  };

  // ---------------------------------------------------------------- stage 2: the functions' knots
  // A knot's crossing table: for each [over, under] pair of strand ids, a rule at every place the two centre lines
  // cross. The table is the knot's sequence written down; the geometry only says where each crossing falls.
  KK.table = (strands, pairs) => {
    strands.forEach(prep);
    const by = {};
    for (const s of strands) by[s.id] = s;
    const rules = [];
    for (const [o, u] of pairs) {
      if (!by[o] || !by[u]) throw new Error('KK.table: no strand ' + (by[o] ? u : o));
      for (const c of crossings(by[o], by[u])) rules.push({ near: [c.x, c.y], over: o, r: 3 });
    }
    return rules;
  };

  // The two ends of a level length, exactly as on the wedding: at the left border it passes behind the border
  // cord and shows two wraps below the level line (`left(x)`: from x to its hidden end); at the right border it
  // lifts over the border cord as its first wrap and one more wrap follows (`right(x)`: from x to that wrap).
  const levelEnds = (y, idL, idR) => {
    const G = KK.G, R = G.cord, pitch = 16.2, Z = 16, xIn = G.inset, xOut = W - G.inset;
    const wl = KK.wind({ x: xIn, y: y + G.cord + G.gap - pitch / 4 + 3, r: R, turns: 2, pitch, first: 'behind', id: idL, z: Z });
    const lead = KK.wind({ x: xOut, y, r: R, turns: 2, pitch, first: 'front', id: idR, z: Z });
    const [l0, l1] = lead.lead, ll = Math.hypot(l1[0] - l0[0], l1[1] - l0[1]);
    const lu = [(l1[0] - l0[0]) / ll, (l1[1] - l0[1]) / ll], bendEnd = [l0[0] + lu[0] * ll * 0.35, l0[1] + lu[1] * ll * 0.35];
    const left = (x) => P.zRamp(P.line([x, y], [xIn - 6, y]), (pt) => -Z * smooth((xIn + 40 - pt[0]) / 40));
    const right = (x) => P.join(P.line([x, y], [l0[0] - 16, y]),
      P.cubic([l0[0] - 16, y], [l0[0] - 7, y], [bendEnd[0] - lu[0] * 9, bendEnd[1] - lu[1] * 9], bendEnd),
      P.line(bendEnd, l1)).map((pt) => [pt[0], pt[1], pt[0] > xOut - R - 8 ? Z : pt[2] || 0]);
    return { wl: wl.wraps, wr: lead.wraps, left, right };
  };

  // ---- Haldi: the kalash wind
  // The cord wound five times round the kalash's neck (five "\" wraps, the wedding's handedness); both its ends
  // come out together from under the fifth wrap, right of centre, and hang over the shoulder to different
  // lengths, frayed. The kalash is dressed as it is for a puja, with pancha pallava: five mango leaves stand in its
  // mouth, the middle one near upright (4 degrees right of it) and two to each side fanned at increasing angles
  // (31-35 and 56-63 degrees off upright), tips up and outward and falling a little, overlapping at their bases;
  // a short doob sprig (66 px, 14 degrees off upright) stands among the bases, shorter than every leaf, its top
  // below the tips of the middle leaf and the inner pair (V2: a lone stem as tall as the leaves reads as a
  // seedling's shoot in a pot). Each leaf rises from the mouth's far rim and
  // its stem runs on down into the water: everything under the mouth's front edge is clipped and the lip's front
  // band is drawn again over the stems, so no stem or cut end shows outside the mouth. Drawn back to front (the
  // middle leaf, the doob, the inner pair, the outer pair), so the front leaves overlap the back ones at the base.
  // No two alike and no mirror: each leaf its own length, width, angle and droop, and its own seed (its bow, waves
  // and veins); the inner left and the outer right turn their undersides out. The middle leaf's height is held by
  // the dress line above it (the fan's top is y 1184, 217 px from the line's ink, as against the two-leaf fan's
  // 212), so the leaves grow longer outward (144 to 200 px above the rim) and the fan, inside x 333-725, carries
  // a little more green than the two-leaf fan did. Nothing is under the cord.
  // Crossing table: the fifth wrap over both ends. Returns {frame, knot}.
  KK.kalashWind = (o = {}) => {
    const cx = o.cx ?? 540, base = o.base ?? 1756, fn = o.fn || 'haldi', prefix = o.prefix || 'h', pitch = 16.2;
    const K = KK.kalash(cx, base, { id: prefix + '-kalash' });
    const { y0, r } = K.neck;
    const wind = KK.wind({ x: cx, y: y0, r, turns: 5, pitch, first: 'behind', id: 'k', z: 16 });
    const y5 = (x) => y0 + 4 * pitch + (pitch / 2) * (x - (cx - r)) / (2 * r);   // the fifth wrap's centre line
    const end = (x, pts) => P.cubic(...pts.map((p, i) => [x + p[0], y5(x) + p[1], 8]));
    const e1 = end(cx + 26, [[0, -4], [3, 22], [30, 44], [37, 96]]);
    const e2 = end(cx + 8, [[0, -4], [2, 24], [15, 52], [17, 74]]);
    // the fan, back to front. `at`: the root's offset from the axis along the far rim; `deg`: the leaf's direction
    // (-90 is upright); `blade`: its length above the rim; its stem (30 px) runs back from the root into the water.
    const FAN = [
      { at: 3, deg: -86, blade: 144, width: 42, droop: 5, seed: 29 },                    // the middle leaf
      { doob: true, at: -8, deg: -104, length: 66, bend: 6, seed: 5 },                    // the doob
      { at: -10, deg: -125, blade: 170, width: 47, droop: -10, seed: 31, under: true },   // inner left
      { at: 12, deg: -59, blade: 155, width: 45, droop: 12, seed: 37 },                   // inner right (V5: shorter than the inner left, so the pair's tips are not level)
      { at: -22, deg: -153, blade: 200, width: 51, droop: -16, seed: 19 },                // outer left
      { at: 21, deg: -34, blade: 193, width: 49, droop: 11, seed: 23, under: true },      // outer right
    ];
    const lv = o.leaves || {}, my = K.mouthY, stem = 30;
    // the mouth (90 x 6 at the kalash's scale 1): its far rim at x, and a clip that keeps everything above the
    // mouth's front edge (the card above the lip's line, and the mouth's opening)
    const rim = (x) => { const u = (x - cx) / 90; return my - 6 * Math.sqrt(Math.max(0, 1 - u * u)); };
    const clipId = `${prefix}-kalash-mouth`;
    const clip = `<defs><clipPath id="${clipId}"><path d="M0 0H${W}V${f2(my)}H${f2(cx + 90)}C${f2(cx + 90)} ${f2(my + 8)} ` +
      `${f2(cx - 90)} ${f2(my + 8)} ${f2(cx - 90)} ${f2(my)}H0Z"/></clipPath></defs>`;
    let leaves = '';
    for (const f of lv.fan || FAN) {
      const rx = cx + f.at;
      if (f.doob) { leaves += KK.doob(rx, rim(rx) + (f.dy ?? 4), f.deg, { length: f.length, bend: f.bend, seed: f.seed }); continue; }
      const a = f.deg * D2R, ry = rim(rx) + (f.dy ?? 2);
      leaves += KK.leaf(rx - stem * Math.cos(a), ry - stem * Math.sin(a), f.deg, { length: stem + f.blade, width: f.width,
        droop: f.droop, petiole: stem / (stem + f.blade), under: f.under, seed: f.seed, bow: f.bow });
    }
    const art = K.svg + clip + `<g clip-path="url(#${clipId})">${leaves}</g>` + K.lip;
    const strands = [
      KK.border(),
      ...wind.wraps.map((w, i) => ({ ...w, layer: 'knot', seed: 61 + i, phase: i % 2 })),
      { id: 'e1', layer: 'knot', seed: 71, phase: 0, pts: e1, caps: ['cut', 'cut'], ends: [{ at: 'end', fray: { len: 15 } }] },
      { id: 'e2', layer: 'knot', seed: 73, phase: 1, pts: e2, caps: ['cut', 'cut'], ends: [{ at: 'end', fray: { len: 13 } }] },
    ];
    const cross = KK.table(strands, [['k5', 'e1'], ['k5', 'e2']]);
    const out = KK.scene({ prefix, fn, strands, cross, under: { knot: art } });
    out.kalash = K;
    return out;
  };

  // ---- Mehendi: the braid
  // Three lengths are hitched over the top border cord with a lark's head: the bight lies across the front of the
  // border cord (a shallow smile, its ends turning away over the top), and the legs pass behind the border cord and
  // come out below it a little apart. They are plaited down the axis with a slow S-sway (8 px each way over the
  // plait): the outer strand crosses over the middle one, from the right and the left in turn (the front of a plait),
  // so p1 lies over p0, p2 over p1 and p0 over p2 wherever they meet. A three-turn binding gathers them; below it the
  // three ends part (splayed 115, 92 and 68 degrees), each is whipped with three turns of red thread, and opens into
  // a tassel; the three tassels are of unequal length (a paranda's tassels) and a few strands of each cross into its
  // neighbour. Returns {frame, knot}.
  KK.braid = (o = {}) => {
    const G = KK.G, cx = o.cx ?? 540, fn = o.fn || 'mehendi', prefix = o.prefix || 'm';
    const d = o.spacing ?? 19, m = o.steps ?? 22, yTop = o.yTop ?? 112, a0 = o.amp ?? 15, aBind = o.ampBind ?? 8;
    const Zp = 8, k = d / (Math.PI / 3), pitch = 16.2;
    const yS = yTop + m * d;                       // the plait stops between two crossings, above the binding
    const yBind = yS + 12;                         // first binding wrap's centre (left end)
    const yOut = yBind + 2 * pitch + 9 + G.cord / 2 + G.gap + 2;
    const phi = [0, 2 * Math.PI / 3, 4 * Math.PI / 3];
    const amp = (y) => a0 - (a0 - aBind) * smooth((y - (yS - 46)) / 46);
    const sway = (y) => (o.sway ?? 8) * Math.sin(2 * Math.PI * Math.max(0, Math.min(1, (y - yTop) / (yS - yTop))));
    const X = (i, y) => cx + sway(y) + amp(y) * Math.sin((y - yTop) / k + phi[i]);
    const Zf = (i, y) => -Zp * Math.sin(2 * ((y - yTop) / k + phi[i]));
    const byX = (y) => [0, 1, 2].sort((p, q) => X(p, y) - X(q, y));
    const top = byX(yTop), out = byX(yS), spread = o.spread ?? 24;
    const tails = o.tails || [
      { dx: -34, dy: 33, ang: 115, len: 128 }, { dx: 1, dy: 46, ang: 92, len: 146 }, { dx: 33, dy: 30, ang: 68, len: 118 }];
    const strands = [KK.border()];
    let tassels = '';
    for (let i = 0; i < 3; i++) {
      const xe0 = cx + (top.indexOf(i) - 1) * spread, xs = X(i, yTop), z0 = Zf(i, yTop);
      const slope = (amp(yTop) * Math.cos(phi[i])) / k + 8 * 2 * Math.PI / (yS - yTop);
      const head = P.cubic([xe0, G.inset - 7, z0 - 12], [xe0, G.inset + 18, z0], [xs - slope * 18, yTop - 18, z0], [xs, yTop, z0]);
      const plait = [];
      for (let y = yTop; y <= yS + 0.01; y += 1) plait.push([X(i, y), y, Zf(i, y)]);
      const xe = X(i, yS), ze = Zf(i, yS), oi = out.indexOf(i), t = tails[oi], ta = t.ang * D2R;
      const tip = [xe + t.dx, yOut + t.dy];
      const tail = P.cubic([xe, yS, ze], [xe, yOut, ze], [tip[0] - Math.cos(ta) * 16, tip[1] - Math.sin(ta) * 16, ze], [tip[0], tip[1], ze]);
      strands.push({ id: 'p' + i, layer: 'knot', seed: 81 + 4 * i, phase: i % 2, pts: P.join(head, plait, tail), caps: ['cut', 'cut'] });
      const nb = (j) => tails[j] ? [{ toward: tails[j].ang, n: oi === 1 ? 4 : 8 }] : [];
      tassels += KK.tassel(tip[0] - Math.cos(ta) * 3, tip[1] - Math.sin(ta) * 3,
        { seed: 141 + 6 * i, n: 62, length: t.len, spread: 9, width: 15, angle: t.ang, cross: [...nb(oi - 1), ...nb(oi + 1)] }) +
        KK.whip(tip[0], tip[1], t.ang, { seed: 161 + i });
    }
    // the lark's head: the bight across the front of the border cord, sagging 12 px, its ends turning over the top
    const hx = o.hitch ?? 38, yH = G.inset - 6, sag = 12;
    const hitchPts = [];
    for (let x = cx - hx; x <= cx + hx + 0.01; x += 1) { const t = (x - cx) / hx; hitchPts.push([x, yH + sag * (1 - t * t), 20]); }
    strands.push({ id: 'hitch', layer: 'knot', seed: 79, phase: 1, caps: ['round', 'round'], pts: hitchPts });
    const bind = KK.wind({ x: cx, y: yBind, r: o.bindR ?? 22, turns: 3, pitch, first: 'behind', id: 'bd', z: 16 });
    strands.push(...bind.wraps.map((w, i) => ({ ...w, layer: 'knot', seed: 97 + i, phase: i % 2 })));
    const pairs = [['hitch', 'border'], ['hitch', 'p0'], ['hitch', 'p1'], ['hitch', 'p2'],
      ['border', 'p0'], ['border', 'p1'], ['border', 'p2'], ['p1', 'p0'], ['p2', 'p1'], ['p0', 'p2']];
    for (const w of bind.wraps) for (let i = 0; i < 3; i++) pairs.push([w.id, 'p' + i]);
    const cross = KK.table(strands, pairs);
    const res = KK.scene({ prefix, fn, strands, cross, extras: { knot: tassels } });
    res.geom = { yS, yBind, yOut };
    return res;
  };

  // ---- Mahila Sangeet: five ghungroo strung on the saffron ply
  // One length run level across the card at y: its left end wound twice round the left border cord (behind
  // first), its right end twice round the right (front first), as the wedding's two lengths are. Over the middle
  // `open` px each side of the axis the cord is opened into its two plies: the red ply runs on level, still kinked
  // from the twist; the saffron ply carries the five ghungroo, threaded on it through their rings, and the weight
  // has drawn it straighter and down into a shallow curve (the kink the red ply keeps is the length the saffron
  // ply has given to the sag). The cord closes again on the far side. The bells are 38 px across (the slate's 26 px
  // read as beads at phone width; 38 px is still smaller than a real ghungroo against a kalava). Returns {frame, knot}.
  KK.bells = (o = {}) => {
    const y = o.y ?? 440, cx = o.cx ?? 540, fn = o.fn || 'sangeet', prefix = o.prefix || 's';
    const c = KK.C, E = levelEnds(y, 'L', 'R'), rnd = C.rng(o.seed ?? 29);
    const half = o.open ?? 215, sag = o.sag ?? 46, n = o.n ?? 5, gap = o.gap ?? 58, bd = o.d ?? 38, off = 3.6;
    const xa = cx - half, xb = cx + half;
    const SL = { id: 'S', layer: 'knot', seed: 91, phase: 0, pts: E.left(xa).reverse(), caps: ['cut', 'split'] };
    const SR = { id: 'S2', layer: 'knot', seed: 92, phase: 1, pts: E.right(xb), caps: ['split', 'round'] };
    // the saffron ply's line: half a parabola and half a cosine, level where it leaves the cord
    const ys = (x) => {
      const t = Math.min(1, Math.abs(x - cx) / half);
      return y + off + (sag - off) * (0.5 * (1 - t * t) + 0.25 * (1 + Math.cos(Math.PI * t)));
    };
    const red = [], saf = [];
    for (let x = xa - 12; x <= xb + 12.01; x += 1) { red.push([x, y - off]); saf.push([x, ys(x)]); }
    let rings = '', fronts = '', bells = '';
    for (let j = 0; j < n; j++) {
      const x = cx + (j - (n - 1) / 2) * gap + (rnd() - 0.5) * 1.2, yc = ys(x) + 0.4, rx = 3, ry = 8;
      rings += `<ellipse cx="${f2(x)}" cy="${f2(yc)}" rx="${rx}" ry="${ry}" fill="none" stroke="${c.brassDark}" stroke-width="2"/>`;
      const a0 = -55 * D2R, a1 = 55 * D2R;
      fronts += `<path d="M${f2(x + rx * Math.cos(a0))} ${f2(yc + ry * Math.sin(a0))}A${rx} ${ry} 0 0 1 ${f2(x + rx * Math.cos(a1))} ${f2(yc + ry * Math.sin(a1))}" ` +
        `fill="none" stroke="${c.brassDark}" stroke-width="2" stroke-linecap="round"/>`;
      bells += KK.ghungroo(x, yc + ry - 2.6, { seed: 101 + j, eye: false, tilt: (rnd() - 0.5) * 5, d: bd, slit: 1.3 });
    }
    const plies = KK.ply(red, 0, { wave: 1.3, seed: 5 }) + rings + KK.ply(saf, 1, { wave: 0.35, seed: 6 });
    const strands = [KK.border(), SL, SR,
      ...E.wl.map((w, i) => ({ ...w, layer: 'knot', seed: 93 + i, phase: i })),
      ...E.wr.map((w, i) => ({ ...w, layer: 'knot', seed: 95 + i, phase: i + 1 }))];
    const res = KK.scene({ prefix, fn, strands, cross: [], beneath: { knot: plies }, extras: { knot: fronts + bells } });
    res.geom = { xa, xb, bottom: ys(cx) + 0.4 + 8 - 2.6 + 3.2 + bd };
    return res;
  };

  // ---- Aashirwad Samaroh: the dori tie
  // The wedding's two lengths again, wound twice round the side borders at y and run level to the centre, where
  // they are tied as a lehenga's dori is: a half bow (a slipped knot) with one loop of about 60 px rising to the
  // right, and the two ends hanging on into their latkans, about 220 and 180 px from the knot to the tassels' tips.
  // Crossing table: the knot's wrap (`band`) over everything it gathers (both standing parts, the loop's legs, both
  // ends); the loop over the standing part and the end on its own side; the right end over the left. The loop's legs
  // leave the wrap at 34 degrees to the level cord, so each crossing cuts one clean gap. Returns {frame, knot}.
  KK.bow = (o = {}) => {
    const y = o.y ?? 1575, cx = o.cx ?? 540, fn = o.fn || 'reception', prefix = o.prefix || 'r';
    const E = levelEnds(y, 'A', 'B');
    const A = { id: 'A', layer: 'knot', seed: 17, phase: 1, pts: E.left(cx + 4).reverse(), caps: ['cut', 'cut'] };
    const B = { id: 'B', layer: 'knot', seed: 27, phase: 0, pts: E.right(cx - 4), caps: ['cut', 'round'] };
    const band = { id: 'band', layer: 'knot', seed: 57, phase: 1, caps: ['round', 'round'], pts: P.line([cx + 2.5, y - 17, 20], [cx - 2.5, y + 18, 20]) };
    const loop = (id, seed, deg, len, rEnd, b0) => {
      const th = deg * D2R, u = [Math.cos(th), Math.sin(th)], n = [-u[1], u[0]], hs = 8.6, z = 12;
      const B0 = [b0[0] - u[0] * 6, b0[1] - u[1] * 6], Oc = [b0[0] + u[0] * (len - rEnd), b0[1] + u[1] * (len - rEnd)];
      const s1 = [B0[0] + n[0] * hs, B0[1] + n[1] * hs], e1 = [Oc[0] + n[0] * rEnd, Oc[1] + n[1] * rEnd];
      const s2 = [Oc[0] - n[0] * rEnd, Oc[1] - n[1] * rEnd], e2 = [B0[0] - n[0] * hs, B0[1] - n[1] * hs];
      const L1 = len * 0.42, a1 = Math.atan2(n[1], n[0]);
      const leg1 = P.cubic([s1[0], s1[1], z], [s1[0] + u[0] * L1, s1[1] + u[1] * L1, z], [e1[0] - u[0] * L1 * 0.7, e1[1] - u[1] * L1 * 0.7, z], [e1[0], e1[1], z]);
      const arc = P.arc(Oc[0], Oc[1], rEnd, a1, a1 - Math.PI, 1, z, z);
      const leg2 = P.cubic([s2[0], s2[1], z], [s2[0] - u[0] * L1 * 0.7, s2[1] - u[1] * L1 * 0.7, z], [e2[0] + u[0] * L1, e2[1] + u[1] * L1, z], [e2[0], e2[1], z]);
      return { id, layer: 'knot', seed, phase: 0, caps: ['cut', 'cut'], pts: P.join(leg1, arc, leg2) };
    };
    const Lp = o.loop || {};
    const lp = loop('loop', 67, Lp.deg ?? -34, Lp.len ?? 60, Lp.r ?? 16, [cx + 2, y + 1]);
    const T = o.tails || {};
    const tailPts = (x, pts) => P.cubic(...pts.map((p) => [x + p[0], y + p[1], 10]));
    const tl = T.left || [[5, 6], [-20, 28], [-36, 70], [-37, 112]];
    const tr = T.right || [[-5, 9], [15, 24], [24, 48], [25, 72]];
    const tailL = { id: 'tailL', layer: 'knot', seed: 71, phase: 1, caps: ['cut', 'cut'], pts: tailPts(cx, tl) };
    const tailR = { id: 'tailR', layer: 'knot', seed: 77, phase: 0, caps: ['cut', 'cut'], pts: tailPts(cx, tr) };
    const endAng = (pts) => { const a = pts[pts.length - 2], b = pts[pts.length - 1]; return Math.atan2(b[1] - a[1], b[0] - a[0]) / D2R; };
    const lat = KK.latkan(cx + tl[3][0], y + tl[3][1], endAng(tl), { seed: 151, length: o.latL ?? 90 }) +
      KK.latkan(cx + tr[3][0], y + tr[3][1], endAng(tr), { seed: 157, length: o.latR ?? 88 });
    // paint order where cords touch without crossing: ends, then the loop, then the wrap
    const strands = [KK.border(), A, B, tailL, tailR, lp, band,
      ...E.wl.map((w, i) => ({ ...w, layer: 'knot', seed: 37 + i, phase: i })),
      ...E.wr.map((w, i) => ({ ...w, layer: 'knot', seed: 47 + i, phase: i + 1 }))];
    const pairs = [['band', 'A'], ['band', 'B'], ['band', 'loop'], ['band', 'tailL'], ['band', 'tailR'],
      ['loop', 'B'], ['loop', 'A'], ['loop', 'tailR'], ['loop', 'tailL'], ['tailR', 'tailL']];
    const cross = KK.table(strands, pairs);
    return KK.scene({ prefix, fn, strands, cross, extras: { knot: lat } });
  };

  // ---------------------------------------------------------------- the sheet
  // Cotton card: flat ground, a fine tooth, a faint mottle and short fibres at about 6%, clipped to the sheet's own
  // alpha (so the film's exported art layers never carry a copy of the paper).
  KK.paper = (ground, seed = 21, o = {}) => {
    const strength = o.strength ?? 0.06, dark = lum(ground) < 0.18;
    const tint = o.tint || (dark ? mix(ground, '#fff6e6', 0.6) : '#4a3624');
    const [r, gg, b] = hexRGB(tint).map((v) => f4(v / 255));
    const m = (a, k) => `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${f4(strength * a)} ${f4(-strength * k)}`;
    const fx = `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="${m(2.2, 0.75)}" result="tooth"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.05 0.4" numOctaves="2" seed="${seed + 7}" result="fb"/>` +
      `<feColorMatrix in="fb" type="matrix" values="${m(5, 3.4)}" result="fibre"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.005" numOctaves="3" seed="${seed + 13}" result="mo"/>` +
      `<feColorMatrix in="mo" type="matrix" values="${m(1.2, 0.45)}" result="mottle"/>` +
      `<feMerge result="sheet"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="fibre"/><feMergeNode in="tooth"/></feMerge>` +
      `<feComposite in="sheet" in2="SourceAlpha" operator="in"/>`;
    const rnd = C.rng(seed + 101), n = o.fibres ?? 150;
    let fib = '';
    for (let i = 0; i < n; i++) {
      const x = rnd() * W, y = rnd() * H, a = rnd() * TAU, L = 5 + rnd() * 9, bend = (rnd() - 0.5) * 4;
      const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L;
      fib += `<path d="M${f2(x)} ${f2(y)}Q${f2((x + x2) / 2 - Math.sin(a) * bend)} ${f2((y + y2) / 2 + Math.cos(a) * bend)} ${f2(x2)} ${f2(y2)}" opacity="${f2(0.05 + rnd() * 0.07)}"/>`;
    }
    return `<defs><filter id="bg-paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${fx}</filter></defs>` +
      `<rect width="${W}" height="${H}" fill="${ground}" filter="url(#bg-paper)"/>` +
      `<g fill="none" stroke="${tint}" stroke-width="0.6" stroke-linecap="round">${fib}</g>`;
  };

  g.KK = KK;
})(window);

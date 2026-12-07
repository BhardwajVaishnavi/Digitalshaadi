/* Shagun Thaal: the shared hand of the pair (D11, wedding and Roka).
 * The objects a Punjabi family lays on its trays, cut from flat coloured paper and seen from straight above. One
 * cutter, one shadow and one paper recipe serve both cards, so the two read as one hand. Needs studio/lib/craft.js.
 * Deterministic: every random choice comes from Craft.rng, seeded from 113 (one stream per object, by name).
 *
 *   ST.defs(pre, seed, fibre)         filters for one SVG layer, ids prefixed: pre-soft (shadow edge), pre-fibre-0..3
 *                                     (fibre: the paper's fibre strength, 4% by default; the thaal's board takes 2%)
 *   ST.ground(pre, color)             the card's ground: one sheet of coloured paper (fibre only: no mottle, no light)
 *   ST.cut(contours, rnd, {xf, drift}) the scissor cut: an SVG path from geometric contours. Every outline is resampled
 *                                     every 8–12 px and each point moved ±0.6 px along its normal, then joined with a
 *                                     Catmull-Rom spline; corners stay corners (short edges get finer, gentler cuts).
 *                                     `drift` adds the hand's slow wander on long free-hand cuts (cloth, coconut):
 *                                     up to ±1.4 px along the normal at 50–90 px wavelengths, zero at the corners.
 *                                     Rings, the thaal disc and the coin stay round (no drift)
 *   ST.piece(d, fill, look, opt)      one piece of paper over its own shadow (light from the top left: +2 px at 35%)
 *   ST.thaal, ST.cloth, ST.chooda, ST.kalira, ST.katli, ST.coconut, ST.chhuhara, ST.coin   the objects: 2–4 pieces
 *                                     each, except the chooda (one ring per bangle); ST.choodaEdge finds a tie point
 *
 * No piece is stroked, no fill is a gradient, and no displacement filter touches an edge: the waver is in the path.
 * look = {pre: layer id prefix, shadow: tinted dark}. Objects return a <g id> each, so a later film pass can move them.
 */
(function (g) {
  const C = g.Craft;
  const ST = {};
  const f = (n) => +(+n).toFixed(2);
  const TAU = Math.PI * 2;

  ST.SEED = 113;
  ST.WAVER = 0.6;               // px along the normal
  ST.GAP = [8, 12];             // px between resampled points
  ST.DRIFT = 1.4;               // px: the slow wander of a long free-hand cut (opt-in per cut)
  ST.DRIFT_KNOT = [25, 45];     // px between the wander's knots: a 50–90 px wave
  // one light from the top left: every piece of paper casts the same thin shadow, the board a slightly deeper one
  ST.SHADOW = { dx: 2, dy: 2, opacity: 0.35 };
  ST.SHADOW_THAAL = { dx: 2.5, dy: 2.5, opacity: 0.30 };
  ST.SOFT = 0.8;                // px: the shadow's soft edge
  ST.FIBRE = 0.04;              // 4% paper fibre inside every colour
  ST.FIBRE_THAAL = 0.02;        // the thaal is board under a light metal colour: half the fibre, or it reads as scratches
  ST.FIBRE_TINT = '#2b1a10';

  // one seeded stream per object, derived from 113 and the object's name (stable when other objects change)
  ST.rng = (name) => {
    let h = ST.SEED >>> 0;
    for (const ch of String(name)) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761) >>> 0;
    return C.rng(h || ST.SEED);
  };

  // ------------------------------------------------------------------ filters
  const rgb01 = (hex) => [1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4));
  // Paper fibre: long soft fibres plus a fine tooth, in one tint, clipped to the sheet's own alpha so a layer cut out
  // for the film carries no noise outside its paper. The same recipe for every sheet; each sheet its own seed.
  const fibreFX = (seed, s) => {
    const [r, gg, b] = rgb01(ST.FIBRE_TINT), q = (n) => +n.toFixed(4);
    const m = (a, k) => `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${q(s * a)} ${q(-s * k)}`;
    return `<feTurbulence type="fractalNoise" baseFrequency="0.022 0.09" numOctaves="3" seed="${seed}" result="fa"/>` +
      `<feColorMatrix in="fa" type="matrix" values="${m(7, 4.6)}" result="fibreA"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.09 0.025" numOctaves="3" seed="${seed + 5}" result="fb"/>` +
      `<feColorMatrix in="fb" type="matrix" values="${m(7, 4.6)}" result="fibreB"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed + 9}" result="t"/>` +
      `<feColorMatrix in="t" type="matrix" values="${m(1.8, 0.6)}" result="tooth"/>` +
      `<feMerge result="all"><feMergeNode in="SourceGraphic"/><feMergeNode in="fibreA"/><feMergeNode in="fibreB"/><feMergeNode in="tooth"/></feMerge>` +
      `<feComposite in="all" in2="SourceAlpha" operator="in"/>`;
  };
  ST.defs = (pre, seed = 3, fibre = ST.FIBRE) => {
    let s = `<filter id="${pre}-soft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${ST.SOFT}"/></filter>`;
    for (let k = 0; k < 4; k++)
      s += `<filter id="${pre}-fibre-${k}" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">${fibreFX(seed + 17 * k, fibre)}</filter>`;
    return s;
  };
  ST.ground = (pre, color, seed = 3) =>
    `<defs><filter id="${pre}-sheet" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${fibreFX(seed, ST.FIBRE)}</filter></defs>` +
    `<rect width="1080" height="1920" fill="${color}" filter="url(#${pre}-sheet)"/>`;

  // ------------------------------------------------------------------ geometry
  // A contour is a closed list of segments; each segment is a function t -> [x, y] for t in 0..1, and each starts
  // where the one before it ends. A contour may be wrapped as {c: contour, hole: true} to cut a hole (nonzero fill).
  const seg = {
    L: (x0, y0, x1, y1) => (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t],
    C: (x0, y0, a, b, c, d, x1, y1) => (t) => {
      const u = 1 - t;
      return [u * u * u * x0 + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * x1, u * u * u * y0 + 3 * u * u * t * b + 3 * u * t * t * d + t * t * t * y1];
    },
    E: (cx, cy, rx, ry, a0, a1) => (t) => { const a = a0 + (a1 - a0) * t; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; },
  };
  ST.seg = seg;
  ST.circle = (cx, cy, r) => [seg.E(cx, cy, r, r, 0, TAU)];
  ST.ellipse = (cx, cy, rx, ry) => [seg.E(cx, cy, rx, ry, 0, TAU)];
  ST.poly = (pts) => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return seg.L(p[0], p[1], q[0], q[1]); });

  // local -> card: scale (with optional mirror), rotate (degrees, clockwise on screen), translate
  const xform = (o) => {
    if (!o) return (p) => p;
    const s = o.s ?? 1, sx = s * (o.fx ?? 1), sy = s * (o.fy ?? 1), a = ((o.rot || 0) * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
    return ([x, y]) => { const X = x * sx, Y = y * sy; return [(o.x || 0) + X * ca - Y * sa, (o.y || 0) + X * sa + Y * ca]; };
  };
  ST.xform = xform;

  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function densify(contour, xf) {
    const pts = [], junc = [];
    for (const s of contour) {
      let L = 0, p = xf(s(0));
      for (let i = 1; i <= 48; i++) { const q = xf(s(i / 48)); L += dist(p, q); p = q; }
      const n = Math.max(2, Math.ceil(L / 0.5));
      junc.push(pts.length);
      for (let i = 0; i < n; i++) pts.push(xf(s(i / n)));
    }
    return { pts, junc };
  }
  const area = (pts) => { let A = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; A += p[0] * q[1] - q[0] * p[1]; } return A / 2; };
  const reverse = (contour) => contour.slice().reverse().map((s) => (t) => s(1 - t));

  // point and unit tangent at arc length s along a polyline with cumulative lengths cum
  function at(P, cum, s) {
    let lo = 0, hi = cum.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (cum[m] <= s) lo = m; else hi = m; }
    const seglen = cum[hi] - cum[lo] || 1, t = Math.min(1, Math.max(0, (s - cum[lo]) / seglen));
    const a = P[lo], b = P[hi];
    const i0 = Math.max(0, lo - 2), i1 = Math.min(P.length - 1, hi + 2);
    const tx = P[i1][0] - P[i0][0], ty = P[i1][1] - P[i0][1], tl = Math.hypot(tx, ty) || 1;
    return [[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [tx / tl, ty / tl]];
  }
  // The hand's slow wander along one long cut: knots every 25–45 px, each moved up to ±dr along the normal, eased
  // from one to the next; zero at an open edge's two corners (they stay where the two cuts meet), periodic round a
  // closed loop. Edges shorter than one wave get none. Draws nothing from rnd when dr is 0, so cuts without a drift
  // keep their old waver exactly.
  function drifter(L, closed, rnd, dr) {
    const minWave = 2 * ST.DRIFT_KNOT[0];
    if (!dr || L < minWave) return () => 0;
    const gaps = [];
    let tot = 0;
    while (tot < L) { const gp = ST.DRIFT_KNOT[0] + rnd() * (ST.DRIFT_KNOT[1] - ST.DRIFT_KNOT[0]); gaps.push(gp); tot += gp; }
    const xs = [0];
    for (const gp of gaps) xs.push(xs[xs.length - 1] + (gp * L) / tot);
    const vs = xs.map(() => (rnd() * 2 - 1) * dr);
    if (closed) vs[vs.length - 1] = vs[0]; else { vs[0] = 0; vs[vs.length - 1] = 0; }
    return (s) => {
      let i = 0;
      while (i < xs.length - 2 && xs[i + 1] < s) i++;
      const u = Math.min(1, Math.max(0, (s - xs[i]) / (xs[i + 1] - xs[i] || 1)));
      return vs[i] + (vs[i + 1] - vs[i]) * (1 - Math.cos(Math.PI * u)) / 2;
    };
  }
  // samples along one edge (open: both ends are corners and stay put; closed: a smooth loop)
  function samples(P, closed, rnd, amp, dr = 0) {
    const Q = closed ? P.concat([P[0]]) : P;
    const cum = [0];
    for (let i = 1; i < Q.length; i++) cum.push(cum[i - 1] + dist(Q[i], Q[i - 1]));
    const L = cum[cum.length - 1];
    const gap = () => ST.GAP[0] + rnd() * (ST.GAP[1] - ST.GAP[0]);
    const ss = [];
    let a = amp;
    if (L < 26) { const n = L < 10 ? 2 : 4; for (let i = 1; i < n; i++) ss.push((L * i) / n); a = amp * 0.5; }
    else { let s = closed ? rnd() * ST.GAP[0] : gap(); while (s < L - ST.GAP[0] * 0.55) { ss.push(s); s += gap(); } }
    const wander = drifter(L, closed, rnd, dr);
    const out = ss.map((s) => { const [p, tn] = at(Q, cum, s); const d = (rnd() * 2 - 1) * a + wander(s); return [p[0] - tn[1] * d, p[1] + tn[0] * d]; });
    return closed ? out : [P[0], ...out, P[P.length - 1]];
  }
  const C6 = (p0, p1, p2, p3) => ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  const splineOpen = (Q) => { let d = ''; for (let i = 0; i < Q.length - 1; i++) d += C6(Q[Math.max(0, i - 1)], Q[i], Q[i + 1], Q[Math.min(Q.length - 1, i + 2)]); return d; };
  const splineClosed = (Q) => { const n = Q.length; let d = `M${f(Q[0][0])} ${f(Q[0][1])}`; for (let i = 0; i < n; i++) d += C6(Q[(i - 1 + n) % n], Q[i], Q[(i + 1) % n], Q[(i + 2) % n]); return d + 'Z'; };

  // The cut. contours: [contour | {c, hole}], all transformed by o.xf; outer contours are oriented one way and holes
  // the other, so overlapping outers join (nonzero) and holes open. o.amp: the waver (±0.6 px); o.drift: the slow
  // wander of a long free-hand cut (0 by default: rings, discs and punched or small pieces stay true).
  ST.cut = function (contours, rnd, o = {}) {
    const xf = xform(o.xf), amp = o.amp ?? ST.WAVER, dr = o.drift || 0;
    let d = '';
    for (const item of contours) {
      let c = item.c || item;
      const hole = !!item.hole;
      const probe = densify(c, xf).pts;
      if ((area(probe) > 0) === hole) c = reverse(c);
      const { pts, junc } = densify(c, xf);
      const n = pts.length;
      // corners: junctions where the cut turns by more than 20 degrees
      const corners = junc.filter((k) => {
        const a = pts[(k - 1 + n) % n], b = pts[k], c2 = pts[(k + 2) % n];
        const ax = b[0] - a[0], ay = b[1] - a[1], bx = c2[0] - b[0], by = c2[1] - b[1];
        const cos = (ax * bx + ay * by) / ((Math.hypot(ax, ay) * Math.hypot(bx, by)) || 1);
        return cos < Math.cos((20 * Math.PI) / 180);
      });
      if (!corners.length) { d += splineClosed(samples(pts, true, rnd, amp, dr)); continue; }
      // a corner is where two cuts meet: nudge it once (both edges share the nudge)
      const cp = {};
      for (const k of corners) cp[k] = [pts[k][0] + (rnd() - 0.5) * 0.6, pts[k][1] + (rnd() - 0.5) * 0.6];
      d += `M${f(cp[corners[0]][0])} ${f(cp[corners[0]][1])}`;
      for (let i = 0; i < corners.length; i++) {
        const k0 = corners[i], k1 = corners[(i + 1) % corners.length];
        const P = [];
        for (let k = k0; ; k = (k + 1) % n) { P.push(pts[k]); if (k === k1 && P.length > 1) break; if (P.length > n + 1) break; }
        P[0] = cp[k0]; P[P.length - 1] = cp[k1];
        d += splineOpen(samples(P, false, rnd, amp, dr));
      }
      d += 'Z';
    }
    return d;
  };

  // one piece of paper and its shadow (same path, tinted dark, offset down-right, softened by ST.SOFT)
  ST.piece = (d, fill, look, o = {}) => {
    const sh = { ...ST.SHADOW, ...(o.shadow || {}) };
    const rule = o.rule ? ` fill-rule="${o.rule}"` : '';
    return `<path d="${d}"${rule} fill="${look.shadow}" fill-opacity="${sh.opacity}" transform="translate(${sh.dx} ${sh.dy})" filter="url(#${look.pre}-soft)"/>` +
      `<path d="${d}"${rule} fill="${fill}"/>`;
  };
  let sheet = 0;
  const obj = (look, id, inner) => `<g id="${id}" filter="url(#${look.pre}-fibre-${sheet++ % 4})">${inner}</g>`;

  // ------------------------------------------------------------------ objects
  // The thaal: a silver disc with a 6 px rim ring laid over its edge (the rim's shadow falls inside it at the top left
  // and onto the ground at the bottom right). The thaal is board, not paper: a deeper shadow (ST.SHADOW_THAAL).
  ST.thaal = (look, { cx, cy, R, rim = 6, floor, rimTone, name = 'thaal' }) => {
    const rnd = ST.rng(name), sh = { shadow: ST.SHADOW_THAAL };
    const disc = ST.cut([ST.circle(cx, cy, R - 2)], rnd);
    const ring = ST.cut([ST.circle(cx, cy, R), { c: ST.circle(cx, cy, R - rim), hole: true }], rnd);
    return obj(look, name, ST.piece(disc, floor, look, sh) + ST.piece(ring, rimTone, look, sh));
  };

  // A square of cloth with a gota border, one corner folded back over it along a 45-degree crease `fold` px from the
  // corner: the gota under the body (only the outer edges show it), the body, then the flap with its own gota.
  // Local frame: centred, the folded corner at bottom left; fx/fy mirror it to another corner. The flap shows the
  // cloth's back, a shade deeper (`back`), so the turned corner reads as a fold, not as a notch cut out. Cloth is cut
  // free-hand along a long edge, so every piece carries the slow drift.
  ST.cloth = (look, { x, y, w, h, rot = 0, fold, border, cloth, back = cloth, gota, name, fx = 1, fy = 1 }) => {
    const rnd = ST.rng(name), xf = { x, y, rot, fx, fy };
    const X = w / 2, Y = h / 2, b = border, k = fold;
    const P = (pts) => ST.cut([ST.poly(pts)], rnd, { xf, drift: ST.DRIFT });
    const gb = P([[-X - b, -Y - b], [X + b, -Y - b], [X + b, Y + b], [-X + k + b, Y + b], [-X - b, Y - k - b]]);
    const body = P([[-X, -Y], [X, -Y], [X, Y], [-X + k, Y], [-X, Y - k]]);
    const gf = P([[-X - b, Y - k - b], [-X + k + b, Y - k - b], [-X + k + b, Y + b]]);
    const flap = P([[-X, Y - k], [-X + k, Y - k], [-X + k, Y]]);
    return obj(look, name, ST.piece(gb, gota, look) + ST.piece(body, cloth, look) + ST.piece(gf, gota, look) + ST.piece(flap, back, look));
  };

  // The chooda, one arm's set lying on the thaal as a stack that has slid: each bangle is one ring cut from one sheet,
  // laid from the bottom up, each a `step` further along `dir` (degrees) and a little smaller (the wrist end on top).
  // The lower bangles show as crescents outside the top bangle on one side and inside its hole on the other, so the
  // set reads as many bangles, never as a plate. `pattern` names each bangle's colour from the bottom: r, i or g.
  ST.chooda = (look, { x, y, r = 80, w = 11, step = 9, dir = -30, grad = 0.8, pattern = 'riirrirr', red, ivory, gold, name }) => {
    const rnd = ST.rng(name), a = (dir * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), n = pattern.length;
    const col = { r: red, i: ivory, g: gold };
    let s = '';
    for (let i = 0; i < n; i++) {
      const k = i - (n - 1) / 2, cx = x + ux * step * k, cy = y + uy * step * k, R = r - grad * i;
      // a gold bangle (g) is the kangan at the wrist end: its outer edge cut into 4 px gota scallops
      let outer = ST.circle(cx, cy, R);
      if (pattern[i] === 'g') {
        const m = Math.round((TAU * R) / 9.5), base = R - 3.5;
        outer = [];
        for (let j = 0; j < m; j++) {
          const a0 = (j / m) * TAU, a1 = ((j + 1) / m) * TAU;
          outer.push((t) => { const aa = a0 + (a1 - a0) * t, rr = base + 4 * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)); return [cx + rr * Math.cos(aa), cy + rr * Math.sin(aa)]; });
        }
      }
      s += ST.piece(ST.cut([outer, { c: ST.circle(cx, cy, R - w), hole: true }], rnd), col[pattern[i]], look);
    }
    return obj(look, name, s);
  };
  // where the top bangle's ring is, for tying things to it: the point on its outer edge at `deg`
  ST.choodaEdge = ({ x, y, r = 80, w = 11, step = 9, dir = -30, grad = 0.8, pattern = 'riirrirr' }, deg, inset = 0.5) => {
    const n = pattern.length, a = (dir * Math.PI) / 180, k = (n - 1) / 2, R = r - grad * (n - 1) - w * inset, b = (deg * Math.PI) / 180;
    return [x + Math.cos(a) * step * k + R * Math.cos(b), y + Math.sin(a) * step * k + R * Math.sin(b)];
  };

  // A kalira lying on its side: the tie loop at (x, y), its axis turned `rot` degrees from straight down (clockwise).
  // Seven strings of beads fan out from under the dome, each bowed a little as a chain lies, each ending in a pipal
  // leaf (a heart-shaped top, a drip tip); the dome with its scalloped rim; an ivory band round the dome. The beads
  // are punched, not cut: a finer, gentler waver, and they lie flat on the cloth, so their shadow is shallower.
  ST.kalira = (look, { x, y, rot = 0, s = 1, gold, ivory, name }) => {
    const rnd = ST.rng(name), xf = { x, y, rot, s };
    const lens = [80, 98, 110, 116, 108, 96, 84], bows = [-2.5, 2, -1.5, 2.5, -2, 1.5, -2.5];
    const beads = [], leaves = [];
    lens.forEach((len, i) => {
      const x0 = -36 + 12 * i, y0 = 70, x1 = x0 * 1.38, y1 = 66 + len;
      const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, c = bows[i];
      const line = seg.C(x0, y0, x0 + dx / 3 + nx * c, y0 + dy / 3 + ny * c, x0 + (2 * dx) / 3 + nx * c, y0 + (2 * dy) / 3 + ny * c, x1, y1);
      // beads every 6.4 px of arc length
      const N = 64, pts = [], cum = [0];
      for (let k = 0; k <= N; k++) pts.push(line(k / N));
      for (let k = 1; k <= N; k++) cum.push(cum[k - 1] + dist(pts[k - 1], pts[k]));
      const L = cum[N];
      for (let sArc = 4; sArc <= L - 2; sArc += 6.4) {
        let k = 1; while (k < N && cum[k] < sArc) k++;
        const u = (sArc - cum[k - 1]) / (cum[k] - cum[k - 1] || 1), p = [pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * u, pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * u];
        beads.push(ST.circle(p[0], p[1], 2.3));
      }
      // the leaf hangs along the line's end tangent
      const q = line(0.97), tl = dist(q, [x1, y1]), vx = (x1 - q[0]) / tl, vy = (y1 - q[1]) / tl, mx = -vy, my = vx;
      const A = [x1 + vx * 1.5, y1 + vy * 1.5], Q = (u, t) => [A[0] + mx * u + vx * t, A[1] + my * u + vy * t];
      leaves.push([
        seg.C(...Q(0, 0), ...Q(2.4, -2.2), ...Q(6.6, 1.6), ...Q(6.2, 5.5)),
        seg.C(...Q(6.2, 5.5), ...Q(5.8, 10.5), ...Q(2.2, 15), ...Q(0, 19)),
        seg.C(...Q(0, 19), ...Q(-2.2, 15), ...Q(-5.8, 10.5), ...Q(-6.2, 5.5)),
        seg.C(...Q(-6.2, 5.5), ...Q(-6.6, 1.6), ...Q(-2.4, -2.2), ...Q(0, 0)),
      ]);
    });
    const rimY = 66, rimB = 73, sc = 6, half = 49;
    const dome = [seg.E(0, rimY, 44, 52, Math.PI, TAU), seg.L(44, rimY, half, rimY), seg.L(half, rimY, half, rimB)];
    for (let i = 0; i < sc; i++) {
      const xa = half - (2 * half * i) / sc, xb = half - (2 * half * (i + 1)) / sc;
      dome.push((t) => [xa + (xb - xa) * t, rimB + 5 * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2))]);
    }
    dome.push(seg.L(-half, rimB, -half, rimY), seg.L(-half, rimY, -44, rimY));
    const loop = ST.circle(0, 8, 7.5);
    const bw = (yy) => 44 * Math.sqrt(1 - ((yy - rimY) / 52) ** 2) - 3.5;
    const band = ST.poly([[-bw(39), 39], [bw(39), 39], [bw(50), 50], [-bw(50), 50]]);
    return obj(look, name,
      ST.piece(ST.cut(beads, rnd, { xf, amp: 0.25 }) + ST.cut(leaves, rnd, { xf }), gold, look, { shadow: { dx: 1.4, dy: 1.4 } }) +
      ST.piece(ST.cut([dome, loop, { c: ST.circle(0, 8, 3), hole: true }], rnd, { xf }), gold, look) +
      ST.piece(ST.cut([band], rnd, { xf }), ivory, look));
  };

  // Kaju katli: a diamond with its silver varq laid on top, the varq's edge torn (ten points, each moved a little,
  // so no two pieces carry the same leaf). The varq is foil-thin: a faint, shallow shadow.
  ST.katli = (look, { x, y, a = 42, b = 24, rot = 0, ivory, varq, name }) => {
    const rnd = ST.rng(name), xf = { x, y, rot }, j = a / 28;
    const body = ST.cut([ST.poly([[-a, 0], [0, -b], [a, 0], [0, b]])], rnd, { xf });
    const torn = [];
    for (let k = 0; k < 10; k++) {
      const t = k / 10, side = Math.floor(t * 4), u = t * 4 - side;
      const C4 = [[-a, 0], [0, -b], [a, 0], [0, b]], p0 = C4[side], p1 = C4[(side + 1) % 4];
      const sc = 0.72 + rnd() * 0.08;
      torn.push([(p0[0] + (p1[0] - p0[0]) * u) * sc + (rnd() - 0.5) * 2 * j, (p0[1] + (p1[1] - p0[1]) * u) * sc + (rnd() - 0.5) * 1.2 * j]);
    }
    const leaf = ST.cut([ST.poly(torn)], rnd, { xf, amp: 0.4 });
    return obj(look, name, ST.piece(body, ivory, look) + ST.piece(leaf, varq, look, { shadow: { opacity: 0.18, dx: 1, dy: 1 } }));
  };

  // A dry coconut with its coir tuft left on, tied round the girth with moli (red, a marigold thread twisted in).
  // Local frame: long axis along +x, the eye end (and its tuft) at +x. The tuft is a bundle of eight long tapering
  // strands rooted on the eye end, leaving it together and flopping over to one side (`sweep` 1 bends them toward +y,
  // -1 toward -y), as the fibres lie on a dry coconut: never a crown.
  ST.coconut = (look, { x, y, rot = 0, s = 1, sweep = 1, tails: side = 1, shell, coir, moli, thread, name }) => {
    const rnd = ST.rng(name), xf = { x, y, rot, s };
    // an egg, narrower at the eye end where the tuft grows
    const RX = 78, RY = 55, TP = 0.2, egg = (a) => [RX * Math.cos(a), RY * Math.sin(a) * (1 - TP * Math.cos(a))];
    const body = [(t) => egg(t * TAU)];
    const halfAt = (xx) => { const ca = xx / RX, sa = Math.sqrt(1 - ca * ca); return RY * sa * (1 - TP * ca); };
    // the moli band crosses the shell (a strip between x0 and x1, bowed 1.2 px); its ends follow the shell's outline
    const aOf = (xx) => Math.acos(xx / RX);
    const strip = (x0, x1, bow) => [
      (t) => [x0 + bow * Math.sin(Math.PI * t), -halfAt(x0) + 2 * halfAt(x0) * t],
      (t) => egg(aOf(x0) + (aOf(x1) - aOf(x0)) * t),
      (t) => [x1 + bow * Math.sin(Math.PI * t), halfAt(x1) - 2 * halfAt(x1) * t],
      (t) => egg(TAU - aOf(x1) + (aOf(x1) - aOf(x0)) * t),
    ];
    const band = strip(-16, -2, 1.2), strand = strip(-11.4, -6.6, 1.0);
    // the moli's knot ends: two short thread ends splayed from the knot on the shell's edge, each lying in a soft
    // curve (side 1: the +y edge, -1: the -y edge)
    const ribbon = (c, w0, w1) => {
      const L = [], R = [];
      c.forEach((p, i) => {
        const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1;
        const w = w0 + ((w1 - w0) * i) / (c.length - 1);
        L.push([p[0] - (ty / tl) * w, p[1] + (tx / tl) * w]); R.push([p[0] + (ty / tl) * w, p[1] - (tx / tl) * w]);
      });
      return ST.poly([...L, ...R.reverse()]);
    };
    const ty0 = halfAt(-8) - 5, S = (pts) => pts.map(([u, v]) => [u, side * v]);
    const tails = [
      ribbon(S([[-10.5, ty0], [-16.5, ty0 + 9], [-25, ty0 + 15], [-33, ty0 + 17]]), 2.2, 1.5),
      ribbon(S([[-5.5, ty0], [-0.5, ty0 + 10], [7, ty0 + 17], [15, ty0 + 20]]), 2.2, 1.5),
    ];
    // coir: eight strands of designed, uneven length, rooted together on the eye end (their wide roots overlap into
    // one bundle), each leaving nearly along +x and bending over to the `sweep` side as it goes, tapering to a tip
    const tuft = [];
    const lens = [33, 40, 46, 50, 51, 47, 41, 34], bend = [26, 30, 34, 38, 42, 46, 50, 54];
    for (let i = 0; i < lens.length; i++) {
      const ph = ((-36 + (72 * i) / (lens.length - 1)) * Math.PI) / 180;
      const B = [61 + 4 * Math.cos(ph), -1 + 13 * Math.sin(ph)];
      const d0 = [Math.cos(ph * 0.6), Math.sin(ph * 0.6)], L = lens[i], be = (sweep * bend[i] * Math.PI) / 180;
      const d1 = [d0[0] * Math.cos(be) - d0[1] * Math.sin(be), d0[0] * Math.sin(be) + d0[1] * Math.cos(be)];
      const Cc = [B[0] + d0[0] * L * 0.55, B[1] + d0[1] * L * 0.55], T = [B[0] + d1[0] * L, B[1] + d1[1] * L];
      const q = (t) => [(1 - t) * (1 - t) * B[0] + 2 * t * (1 - t) * Cc[0] + t * t * T[0], (1 - t) * (1 - t) * B[1] + 2 * t * (1 - t) * Cc[1] + t * t * T[1]];
      const left = [], right = [];
      for (let k = 0; k <= 10; k++) {
        const t = k / 10, p = q(t), p2 = q(Math.min(1, t + 0.02)), p1 = q(Math.max(0, t - 0.02));
        const tx = p2[0] - p1[0], ty = p2[1] - p1[1], tlen = Math.hypot(tx, ty) || 1, nx = -ty / tlen, ny = tx / tlen;
        const w = 3.2 * Math.pow(1 - t, 0.9) + 0.25;
        left.push([p[0] + nx * w, p[1] + ny * w]); right.push([p[0] - nx * w, p[1] - ny * w]);
      }
      tuft.push(ST.poly([...left, ...right.reverse()]));
    }
    return obj(look, name,
      ST.piece(ST.cut([body], rnd, { xf, drift: ST.DRIFT }), shell, look) +
      ST.piece(ST.cut(tuft, rnd, { xf, amp: 0.35 }), coir, look) +
      ST.piece(ST.cut([band, ...tails], rnd, { xf }), moli, look) +
      ST.piece(ST.cut([strand], rnd, { xf, amp: 0.3 }), thread, look));
  };

  // A chhuhara (dried date): a wrinkled oblong in the coconut's dark brown, one lighter crease piece along its back.
  // Local frame: long axis along +x, `len` long.
  ST.chhuhara = (look, { x, y, rot = 0, len = 62, wd = 26, body, crease, name }) => {
    const rnd = ST.rng(name), xf = { x, y, rot };
    const hl = len / 2, hw = wd / 2, pts = [];
    // the outline: an oblong with blunt ends, its sides puckered by the drying (a few shallow dents)
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * TAU, pucker = 1 - 0.07 * Math.abs(Math.sin(3 * a + rnd() * 0.6));
      pts.push([hl * Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), 0.7) * pucker, hw * Math.sin(a) * pucker]);
    }
    const shellP = ST.cut([ST.poly(pts)], rnd, { xf, amp: 0.5 });
    // the crease: a slim lighter sliver along the back, off centre
    const c = [[-hl * 0.62, -hw * 0.18], [-hl * 0.1, -hw * 0.42], [hl * 0.58, -hw * 0.22], [hl * 0.12, -hw * 0.02]];
    const creaseP = ST.cut([ST.poly(c)], rnd, { xf, amp: 0.3 });
    return obj(look, name, ST.piece(shellP, body, look) + ST.piece(creaseP, crease, look, { shadow: { opacity: 0.18, dx: 1, dy: 1 } }));
  };

  // A coin: a disc of its metal, a 4 px rim ring laid over its edge in a darker cut of the same metal (as the thaal
  // has its rim), and a raised centre at 60% of the radius whose shadow lifts it off the field.
  ST.coin = (look, { x, y, r = 33, metal, rim, name }) => {
    const rnd = ST.rng(name);
    const disc = ST.cut([ST.circle(x, y, r - 1)], rnd);
    const ring = ST.cut([ST.circle(x, y, r), { c: ST.circle(x, y, r - 4), hole: true }], rnd);
    const boss = ST.cut([ST.circle(x + 0.4, y - 0.3, r * 0.6)], rnd);
    return obj(look, name, ST.piece(disc, metal, look) + ST.piece(ring, rim, look) + ST.piece(boss, metal, look));
  };

  g.ST = ST;
})(typeof window !== 'undefined' ? window : globalThis);

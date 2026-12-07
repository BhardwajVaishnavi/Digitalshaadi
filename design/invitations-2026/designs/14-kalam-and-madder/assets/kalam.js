/* kalam.js: the pen, the dyes and the cloth of D14 Kalam & Madder. Both cards load it after studio/lib/craft.js.
 * Everything hangs off window.Kalam. Every random choice comes from Craft.rng seeded from the slate's 103, so a card
 * renders identically every time (and frame by frame in the film).
 *
 *   Kalam.P                       the dyes: cotton, madder, indigo, ochre, iron black, brown, cream
 *   Kalam.G                       the shared grid: the frame column (x 108-972) and the rule's measures
 *   Kalam.cloth(id, o)            filter: the cotton's thread grain inside a shape's own alpha; the noise is laid in the
 *                                 card's own coordinates, so the sheet and a dyed field show the same threads
 *   Kalam.cotton()                the background layer: the sheet of cotton
 *   Kalam.panel(frame, o)         a flat dyed text panel inside a closed double kalam rule
 *   Kalam.crop(frame, o)          a palampore crop inside an open double rule that runs off the card's edge
 *   Kalam.loaded(svg)             promise: every <image> in a layer has loaded (for window.ready)
 *   Kalam.pair(con, name)         "with" and the groom's name as one line centred on the card, on the name's baseline
 *
 * The double kalam rule. Two iron-black pen lines, each a filled outline (not a stroked path) so its width can follow
 * the pen: about 4 px after each dip, thinning toward 3.3 px (never under 3), swelling 1.5-2.2 px over the first 5-8 px
 * where fresh ink came down and 1.5-2 px where the pen lifted at a corner. Each swell is a lopsided drop, heavier on one
 * side of the line and a little way in from the end, never a round ball on the tip.
 * The outer line is ruled one side at a time, horizontals left to right and verticals top to bottom, as a right hand
 * rules a frame: each side runs on 6-9 px past its corner and lifts, and the next side starts 6-9 px before the corner
 * and crosses it, so every corner is a small cross with the ink pooled where the two wet lines met. The inner line
 * runs round in one go and turns each corner on a 3.5 px radius.
 * Each side has one re-ink joint at a seeded place: the old stroke runs dry, the new one starts 1.5 px back with fresh
 * ink and a 0.6-0.9 px jog that the hand corrects over the next 40-60 px.
 * The hand's wobble is drawn into the geometry: a slow drift that both lines of a rule share (+-1 px over 260-430 px
 * and +-0.25 px over 88-140 px: the second line is drawn by eye along the first, so the channel breathes but never
 * pinches) plus each line's own unsteadiness (+-0.5 px over 260-430 px, +-0.3 px over 88-140, +-0.2 px over 34-54).
 * Per band that has the spread of single waves of +-1.1, +-0.4 and +-0.2 px, and peaks at about 1.5, 0.55 and 0.2 px
 * where the two waves meet. There is no displacement filter anywhere, so the long rules cannot stair-step.
 * Outer line centre 1.75 px inside the frame's edge, inner line centre 12.25 px inside: a 7 px channel between two
 * lines of about 3.5 px, 13-15 px across. The channel is dye at 85%, flooded by hand after the lines: it follows the
 * lines as they wander, pools a little (a slow noise, and the corners), creeps 0.5-1.5 px past a line in two or three
 * runs of 20-60 px on each side, and in one run on each side stops 1 px short of a line and leaves the cotton showing.
 */
(function (global) {
  const C = global.Craft;
  const K = {};
  K.W = 1080; K.H = 1920; K.SEED = 103;
  K.P = {
    cotton: '#e3c9a0', madder: '#93362a', indigo: '#2d3b5a', ochre: '#c9963f',
    iron: '#2a1f1a', brown: '#6b4a2b', cream: '#f3e8d2', madderDeep: '#5f1d14',
  };
  // over: how far the outer line runs past a corner, or starts before it (seeded per arm)
  K.G = { x0: 108, x1: 972, outer: 1.75, inner: 12.25, turn: 3.5, over: [6, 9] };

  const f2 = (n) => (Math.round(n * 100) / 100).toString();
  const rgb01 = (hex) => [1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4));
  const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

  // ------------------------------------------------------------------ the cloth
  // Short dark threads one way and short light threads the other (a plain weave seen from arm's length), a mottle
  // the size of a thumbprint and a slower one where the cloth took the wash unevenly. All four noises are laid in
  // the card's own coordinates (userSpaceOnUse), so the sheet and every dyed field show the same threads.
  // fd, fl, mid, coarse are their strengths; each field is tuned so the grain reads about the same on pale cotton
  // and on deep dye (about 2.5% in luminance on the cotton, as the slate asks).
  K.cloth = (id, { dark = K.P.iron, light = '#fff7e6', fd = 0.05, fl = 0.04, mid = 0.03, coarse = 0.03, seed = K.SEED } = {}) => {
    const [dr, dg, db] = rgb01(dark), [lr, lg, lb] = rgb01(light), q = (n) => +n.toFixed(4);
    const tint = (r, g, b, k, c) => `0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} ${q(k)} 0 0 0 ${q(c)}`;
    const layer = (freq, oct, sd, rgb, k, name) => k > 0 ?
      `<feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="${sd}" result="${name}n"/>` +
      `<feColorMatrix in="${name}n" type="matrix" values="${tint(...rgb, 4 * k, -2 * k)}" result="${name}"/>` : '';
    const parts = [
      ['co', layer('0.006', 3, seed + 3, [dr, dg, db], coarse, 'co')],
      ['mi', layer('0.032', 2, seed + 2, [dr, dg, db], mid, 'mi')],
      ['fd', layer('0.95 0.42', 2, seed, [dr, dg, db], fd, 'fd')],
      ['fl', layer('0.42 0.95', 2, seed + 1, [lr, lg, lb], fl, 'fl')],
    ].filter(([, x]) => x);
    return `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${K.W}" height="${K.H}" color-interpolation-filters="sRGB">` +
      parts.map(([, x]) => x).join('') +
      `<feMerge result="all"><feMergeNode in="SourceGraphic"/>${parts.map(([n]) => `<feMergeNode in="${n}"/>`).join('')}</feMerge>` +
      `<feComposite in="all" in2="SourceAlpha" operator="in"/></filter>`;
  };
  // the sheet: the thread grain as before, the two slow mottles kept low so a wide stretch of bare cotton stays calm
  K.CLOTH = { fd: 0.05, fl: 0.035, mid: 0.02, coarse: 0.018 };

  K.cotton = () =>
    `<defs>${K.cloth('bg-cloth', K.CLOTH)}</defs>` +
    `<rect width="${K.W}" height="${K.H}" fill="${K.P.cotton}" filter="url(#bg-cloth)"/>`;

  // Pooling: where the dye gathered, a slow patchy darkening inside the channel's own alpha.
  K.pool = (id, tint, seed, k = 0.16) => {
    const [r, g, b] = rgb01(tint);
    return `<filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${K.W}" height="${K.H}" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.05 0.035" numOctaves="2" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} ${+(4 * k).toFixed(4)} 0 0 0 ${+(-2.1 * k).toFixed(4)}" result="p"/>` +
      `<feComposite in="p" in2="SourceAlpha" operator="in" result="pin"/>` +
      `<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="pin"/></feMerge></filter>`;
  };

  // ------------------------------------------------------------------ the pen's track
  // A centre line sampled densely: lines and circular arcs, tangent-continuous, each sample {x, y, tx, ty, s}.
  function Track(step) { this.p = []; this.L = 0; this.step = step || 1.5; this.marks = []; }
  Track.prototype.move = function (x, y) { this.x = x; this.y = y; return this; };
  Track.prototype.line = function (x, y) {
    const x0 = this.x, y0 = this.y, d = Math.hypot(x - x0, y - y0);
    if (d < 1e-9) return this;
    const tx = (x - x0) / d, ty = (y - y0) / d, n = Math.max(1, Math.ceil(d / this.step));
    for (let i = this.p.length ? 1 : 0; i <= n; i++) this.p.push({ x: x0 + (x - x0) * i / n, y: y0 + (y - y0) * i / n, tx, ty, s: this.L + d * i / n });
    this.L += d; this.x = x; this.y = y; return this;
  };
  Track.prototype.arc = function (ox, oy, r, a0, sweep) {
    const len = Math.abs(sweep) * r, n = Math.max(4, Math.ceil(len / 0.5)), dir = Math.sign(sweep);
    for (let i = 1; i <= n; i++) {
      const a = a0 + sweep * i / n;
      this.p.push({ x: ox + r * Math.cos(a), y: oy + r * Math.sin(a), tx: -Math.sin(a) * dir, ty: Math.cos(a) * dir, s: this.L + len * i / n });
    }
    const a1 = a0 + sweep;
    this.L += len; this.x = ox + r * Math.cos(a1); this.y = oy + r * Math.sin(a1); return this;
  };

  // The inner line's corner c, reached along d1 and left along d2, turned on radius r. Records where the turn begins
  // and ends on the track (for the joints and the blot the pen leaves as it slows round the turn).
  function turn(t, c, d1, d2, r) {
    const [cx, cy] = c;
    t.line(cx - r * d1[0], cy - r * d1[1]);
    const sIn = t.L;
    if (r > 0) {
      const ox = cx - r * d1[0] + r * d2[0], oy = cy - r * d1[1] + r * d2[1];
      const sign = (d2[1] * d1[0] - d2[0] * d1[1]) > 0 ? 1 : -1;
      t.arc(ox, oy, r, Math.atan2(-d2[1], -d2[0]), sign * 0.5 * Math.PI);
    }
    t.marks.push({ sIn, sOut: t.L, c });
  }
  const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
  // pts: [start, corner, corner, ..., end]; every interior point is a turn.
  function turnTrack(pts, r) {
    const t = new Track(1.5).move(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) turn(t, pts[i], unit(pts[i - 1], pts[i]), unit(pts[i], pts[i + 1]), r);
    t.line(pts[pts.length - 1][0], pts[pts.length - 1][1]);
    return t;
  }

  // ------------------------------------------------------------------ the hand
  // A few sines with seeded wavelengths and phases: spec [[amplitude, shortest, longest wavelength], ...].
  const waves = (rnd, spec) => {
    const parts = spec.map(([a, l0, l1]) => [a, (2 * Math.PI) / (l0 + rnd() * (l1 - l0)), rnd() * 2 * Math.PI]);
    return (u) => parts.reduce((v, [a, k, ph]) => v + a * Math.sin(k * u + ph), 0);
  };
  // The drift both lines of one rule share: each vertical side wanders in x along y, each horizontal side in y along
  // x, blended across the frame, so the lines stay whole round the corners and a closed line meets its own start.
  function drift(rnd, b) {
    const spec = [[1.0, 260, 430], [0.25, 88, 140]];
    const L = waves(rnd, spec), R = waves(rnd, spec), T = waves(rnd, spec), B = waves(rnd, spec);
    return (x, y) => {
      const sx = smooth(b.x0 + 30, b.x1 - 30, x), sy = smooth(b.y0 + 30, b.y1 - 30, y);
      return [L(y) * (1 - sx) + R(y) * sx, T(x) * (1 - sy) + B(x) * sy];
    };
  }
  // Each line's own unsteadiness along its normal.
  const unsteady = (rnd) => waves(rnd, [[0.5, 260, 430], [0.3, 88, 140], [0.2, 34, 54]]);

  // ------------------------------------------------------------------ the pen
  // The filled outline of one stroke from its sample records, with round ends.
  function outline(rs) {
    const Lp = rs.map((r) => [r.x + r.nx * r.hl, r.y + r.ny * r.hl]);
    const Rp = rs.map((r) => [r.x - r.nx * r.hr, r.y - r.ny * r.hr]).reverse();
    const cap = (r, end) => {
      const h = (r.hl + r.hr) / 2, out = [];
      for (let i = 1; i < 8; i++) {
        const th = (Math.PI * i) / 8, cs = Math.cos(th), sn = Math.sin(th);
        out.push(end ? [r.x + h * (r.nx * cs + r.tx * sn), r.y + h * (r.ny * cs + r.ty * sn)]
          : [r.x + h * (-r.nx * cs - r.tx * sn), r.y + h * (-r.ny * cs - r.ty * sn)]);
      }
      return out;
    };
    const ring = [...Lp, ...cap(rs[rs.length - 1], true), ...Rp, ...cap(rs[0], false)];
    return 'M' + ring.map(([x, y]) => f2(x) + ' ' + f2(y)).join('L') + 'Z';
  }
  // One pen line along a track, cut into strokes at its re-ink joints. Returns the outline of every stroke (d) and
  // the sample records the line owns in order (recs: the centre after the hand's drift and wobble, the base point on
  // the track, the normal, and the half-width on each side), which the channel follows.
  function pen(t, { joints = [], rnd, hand, wob, swells = [], offStart = false, offEnd = false, closed = false, lift = null }) {
    const cuts = [0, ...joints, t.L], n = cuts.length - 1;
    // a closed line meets its own start: its own wobble is eased onto the start's over the last 80 px
    const ease = closed ? (s) => (wob(0) - wob(t.L)) * smooth(t.L - 80, t.L, s) : () => 0;
    let d = '';
    const recs = [];
    for (let i = 0; i < n; i++) {
      const first = i === 0, last = i === n - 1;
      const a = first ? cuts[i] : cuts[i] - 1.5, b = last ? cuts[i + 1] : cuts[i + 1] + 1.5, len = b - a;
      const st = {
        // pen down: fresh ink, unless the line comes in from off the card. It spreads just after the nib lands
        // (the widest point 1.5-2.5 px in) and runs out over 5-8 px.
        fresh: (first && offStart) ? 0 : 1.5 + rnd() * 0.7, freshLen: 5 + rnd() * 3, freshAt: 1.5 + rnd(),
        // pen up: 1.5-2 px where it lifts at a corner, a little where it runs dry at a joint; the ink pools 2.5-3.5 px
        // before the tip, so the end is a drop, not a ball
        lift: last ? (offEnd ? 0 : (lift != null ? lift : 1.5 + rnd() * 0.5)) : 0.2 + rnd() * 0.2, liftAt: 2.5 + rnd(),
        // the ink of a blot gathers on one side of the nib
        leanS: 0.2 + rnd() * 0.6, leanE: 0.2 + rnd() * 0.6,
        jog: first ? 0 : (rnd() < 0.5 ? -1 : 1) * (0.6 + rnd() * 0.3), jogLen: 40 + rnd() * 20,
        decay: 380 + rnd() * 120, ph1: rnd() * 6.28, ph2: rnd() * 6.28,
        r1: rnd() * 6.28, r2: rnd() * 6.28, r3: rnd() * 6.28, r4: rnd() * 6.28,
      };
      const pts = t.p.filter((q) => q.s >= a - 1e-6 && q.s <= b + 1e-6);
      if (pts.length < 2) continue;
      const rs = pts.map((q) => {
        const sl = q.s - a;
        let w = 3.35 + 0.8 * Math.exp(-sl / st.decay) + 0.2 * Math.sin(sl / 37 + st.ph1) * Math.sin(sl / 97 + st.ph2);
        for (const bl of swells) w += bl.amp * Math.exp(-(((q.s - bl.s) / bl.sig) ** 2));
        w = Math.max(3.32, w);
        const fr = st.fresh * (sl < st.freshAt ? 0.45 + 0.55 * smooth(0, st.freshAt, sl)
          : Math.exp(-(sl - st.freshAt) / (st.freshLen / 2.5)));
        const lf = st.lift * Math.exp(-(((len - sl - st.liftAt) / 2.5) ** 2));
        // the edges are not quite parallel: ink runs a little along the threads (at most 0.16 px each side, so the
        // line never falls under 3 px)
        const eL = 0.16 * (0.6 * Math.sin(q.s / 2.1 + st.r1) + 0.4 * Math.sin(q.s / 1.27 + st.r2));
        const eR = 0.16 * (0.6 * Math.sin(q.s / 1.9 + st.r3) + 0.4 * Math.sin(q.s / 1.33 + st.r4));
        const nx = -q.ty, ny = q.tx, [dx, dy] = hand(q.x, q.y);
        const jg = st.jog * 0.5 * (1 + Math.cos(Math.PI * Math.min(1, sl / st.jogLen)));
        const off = wob(q.s) + ease(q.s) + jg;
        return { s: q.s, bx: q.x, by: q.y, x: q.x + dx + nx * off, y: q.y + dy + ny * off, nx, ny, tx: q.tx, ty: q.ty,
          hl: w / 2 + fr * st.leanS + lf * st.leanE + eL, hr: w / 2 + fr * (1 - st.leanS) + lf * (1 - st.leanE) + eR };
      });
      d += outline(rs);
      const s0 = cuts[i], s1 = cuts[i + 1];
      for (const r of rs) if (r.s >= s0 - 1e-6 && (last ? r.s <= s1 + 1e-6 : r.s < s1 - 1e-6)) recs.push(r);
    }
    return { d, recs };
  }

  // ------------------------------------------------------------------ the rule round a frame
  // frame: {x0, x1, y0, y1} outer edges; y0 or y1 null where the frame runs off the card.
  function rule(frame, seed) {
    const g = K.G, rnd = C.rng(K.SEED * 1000 + seed);
    const o = g.outer, n = g.inner;
    const X0 = frame.x0, X1 = frame.x1, top = frame.y0, bot = frame.y1;
    const edgeTop = -18, edgeBot = K.H + 18;
    const closed = top != null && bot != null;
    const Y0 = top != null ? top : edgeTop, Y1 = bot != null ? bot : edgeBot;
    const mid = [(X0 + X1) / 2, (Y0 + Y1) / 2];
    const hand = drift(rnd, { x0: X0, x1: X1, y0: Y0, y1: Y1 });
    const over = () => g.over[0] + rnd() * (g.over[1] - g.over[0]);

    // The dye, flooded by hand: on each side two or three runs where it creeps 0.5-1.5 px past one of the two lines,
    // and one where it stops 1 px short of a line. A run lies along one line's nominal course (axis x: a horizontal
    // line at y = line; axis y: a vertical line at x = line), from..to along it.
    const runs = [];
    const sideRuns = (axis, lo, hi, lineO, lineI) => {
      // the side is cut into one slot per run, so runs never overlap; the kinds are shuffled among the slots
      const k = 2 + (rnd() < 0.5 ? 1 : 0), kinds = [...Array(k).fill('creep'), 'short'];
      for (let i = kinds.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [kinds[i], kinds[j]] = [kinds[j], kinds[i]]; }
      const slot = (hi - lo) / kinds.length;
      kinds.forEach((kind, i) => {
        const len = Math.min(20 + rnd() * 40, slot - 12), a = lo + i * slot + 6 + rnd() * (slot - 12 - len);
        const onOuter = kind === 'creep' ? rnd() < 0.65 : rnd() < 0.5;
        runs.push({ axis, line: onOuter ? lineO : lineI, from: a, to: a + len, kind,
          amp: kind === 'creep' ? 0.5 + rnd() * 1.0 : 1, shape: kind === 'creep' ? 0.6 : 0.35 });
      });
    };
    const vLo = Math.max(Y0, 0) + 20, vHi = Math.min(Y1, K.H) - 20;
    if (top != null) sideRuns('x', X0 + 20, X1 - 20, Y0 + o, Y0 + n);
    sideRuns('y', vLo, vHi, X1 - o, X1 - n);
    if (bot != null) sideRuns('x', X0 + 20, X1 - 20, Y1 - o, Y1 - n);
    sideRuns('y', vLo, vHi, X0 + o, X0 + n);

    // Where the channel's edge lies along one line: under the line's centre, except in a run, where it reaches past
    // the line's far edge (creep) or stops short of its near edge (short).
    const edge = (rs, isOuter) => rs.map((r) => {
      const inward = (r.nx * (mid[0] - r.bx) + r.ny * (mid[1] - r.by)) > 0 ? 1 : -1;   // +1: n points into the frame
      const tc = isOuter ? inward : -inward;                                            // +1: n points to the channel
      const hwT = tc > 0 ? r.hl : r.hr, hwA = tc > 0 ? r.hr : r.hl;
      let dd = 0;
      for (const u of runs) {
        const horiz = u.axis === 'x', across = horiz ? r.by : r.bx, along = horiz ? r.bx : r.by;
        if (Math.abs(across - u.line) > 0.5) continue;
        const gIn = smooth(u.from - 6, u.from, along) * (1 - smooth(u.to, u.to + 6, along));
        if (gIn <= 0) continue;
        const v = (along - u.from) / (u.to - u.from);
        const lens = v > 0 && v < 1 ? Math.pow(Math.sin(Math.PI * v), u.shape) : 0;
        if (u.kind === 'creep') dd -= 0.92 * hwA * gIn + u.amp * lens;
        else dd += 0.92 * hwT * gIn + u.amp * lens;
      }
      const k = dd * tc;
      return [r.x + r.nx * k, r.y + r.ny * k];
    });
    const pathOf = (pts) => pts.map(([x, y]) => f2(x) + ' ' + f2(y)).join('L');

    // The outer line, one side at a time: [from, to, from is a corner, to is a corner, reversed in the frame's loop].
    const TL = [X0 + o, Y0 + o], TR = [X1 - o, Y0 + o], BR = [X1 - o, Y1 - o], BL = [X0 + o, Y1 - o];
    const sides = closed ? [[TL, TR, 1, 1, 0], [TR, BR, 1, 1, 0], [BL, BR, 1, 1, 1], [TL, BL, 1, 1, 1]]
      : bot != null ? [[[X0 + o, edgeTop], BL, 0, 1, 0], [BL, BR, 1, 1, 0], [[X1 - o, edgeTop], BR, 0, 1, 1]]
        : [[TL, [X0 + o, edgeBot], 1, 0, 1], [TL, TR, 1, 1, 0], [TR, [X1 - o, edgeBot], 1, 0, 0]];
    let lines = '';
    const outerPts = [];
    for (const [p, q, pc, qc, rev] of sides) {
      const dir = unit(p, q), oa = pc ? over() : 0, ob = qc ? over() : 0;
      const t = new Track(1.5).move(p[0] - dir[0] * oa, p[1] - dir[1] * oa).line(q[0] + dir[0] * ob, q[1] + dir[1] * ob);
      const sA = oa, sB = t.L - ob;
      const js = sB - sA > 60 ? [sA + (sB - sA) * (0.3 + rnd() * 0.4)] : [];
      // where this line crosses the wet line of the next side, the ink pools
      const swells = [];
      if (pc) swells.push({ s: sA, amp: 0.5 + rnd() * 0.4, sig: 2.5 + rnd() * 0.5 });
      if (qc) swells.push({ s: sB, amp: 0.5 + rnd() * 0.4, sig: 2.5 + rnd() * 0.5 });
      const ln = pen(t, { joints: js, rnd, hand, wob: unsteady(rnd), swells, offStart: !pc, offEnd: !qc });
      lines += ln.d;
      const pts = edge(ln.recs.filter((r) => r.s >= sA - 1e-6 && r.s <= sB + 1e-6), true);
      outerPts.push(...(rev ? pts.reverse() : pts));
    }

    // The inner line: once round, turning each corner. A closed one starts on the top side at a seeded place and ends
    // 3 px past where it began.
    let innerPts;
    if (closed) {
      const si = X0 + n + (X1 - X0 - 2 * n) * (0.52 + rnd() * 0.2);
      innerPts = [[si, Y0 + n], [X1 - n, Y0 + n], [X1 - n, Y1 - n], [X0 + n, Y1 - n], [X0 + n, Y0 + n], [si + 3, Y0 + n]];
    } else if (bot != null) {
      innerPts = [[X0 + n, edgeTop], [X0 + n, Y1 - n], [X1 - n, Y1 - n], [X1 - n, edgeTop]];
    } else {
      innerPts = [[X0 + n, edgeBot], [X0 + n, Y0 + n], [X1 - n, Y0 + n], [X1 - n, edgeBot]];
    }
    const tI = turnTrack(innerPts, g.turn);
    const ends = [0, ...tI.marks.flatMap((m) => [m.sIn, m.sOut]), tI.L], jI = [];
    for (let i = 0; i < ends.length; i += 2) {
      if (closed && (i === 0 || i === ends.length - 2)) continue;   // the top side holds the closing joint
      const a = ends[i], b = ends[i + 1];
      if (b - a > 60) jI.push(a + (b - a) * (0.3 + rnd() * 0.4));
    }
    const swI = tI.marks.map((m) => ({ s: (m.sIn + m.sOut) / 2, amp: 0.35 + rnd() * 0.25, sig: 3.5 }));
    const lnI = pen(tI, { joints: jI, rnd, hand, wob: unsteady(rnd), swells: swI, offStart: !closed, offEnd: !closed,
      closed, lift: closed ? 0.3 + rnd() * 0.3 : null });
    lines += lnI.d;
    const recI = closed ? lnI.recs.filter((r) => r.s <= tI.L - 3) : lnI.recs;

    // the channel between the two lines (evenodd for a closed frame), and the area inside the inner line's centre
    const innerEdge = edge(recI, false);
    const channel = closed ? 'M' + pathOf(outerPts) + 'Z' + 'M' + pathOf(innerEdge) + 'Z'
      : 'M' + pathOf([...outerPts, ...innerEdge.reverse()]) + 'Z';
    const inside = 'M' + pathOf(recI.map((r) => [r.x, r.y])) + 'Z';
    // the middle of the channel at each corner, where the dye gathers
    const cs = closed ? [TL, TR, BR, BL] : bot != null ? [BL, BR] : [TL, TR];
    const k = (n - o) / 2;
    const corners = cs.map(([x, y]) => [x + k * Math.sign(mid[0] - x), y + k * Math.sign(mid[1] - y)]);
    return { lines, channel, inside, corners };
  }

  // The channel's dye and its pooling, then the two iron-black lines over them.
  function ruleSVG(p, R, { dye, seed }) {
    const pools = R.corners.map(([x, y], i) => {
      const rnd = C.rng(K.SEED * 7 + seed * 31 + i);
      const r = 5 + rnd() * 3, dx = (rnd() - 0.5) * 3, dy = (rnd() - 0.5) * 3;
      return `<circle cx="${f2(x + dx)}" cy="${f2(y + dy)}" r="${f2(r)}" fill="url(#${p}-pg)"/>`;
    }).join('');
    return `<g filter="url(#${p}-pool)">` +
      `<path d="${R.channel}" fill="${dye}" fill-opacity="0.85" fill-rule="evenodd"/>` +
      `<g clip-path="url(#${p}-chclip)">${pools}</g></g>` +
      `<g filter="url(#${p}-line)"><path d="${R.lines}" fill="${K.P.iron}" fill-rule="nonzero"/></g>`;
  }
  function ruleDefs(p, R, { poolTint, seed }) {
    return K.pool(`${p}-pool`, poolTint, K.SEED + seed, 0.16) +
      `<radialGradient id="${p}-pg"><stop offset="0" stop-color="${poolTint}" stop-opacity="0.22"/><stop offset="1" stop-color="${poolTint}" stop-opacity="0"/></radialGradient>` +
      `<clipPath id="${p}-chclip"><path d="${R.channel}" clip-rule="evenodd"/></clipPath>` +
      // the iron black sits in the cloth: the weft's light threads show faintly through it
      K.cloth(`${p}-line`, { fd: 0, fl: 0.08, mid: 0, coarse: 0, light: '#d9c39c' });
  }

  // ------------------------------------------------------------------ what the cards call
  // A text panel: the dye field fills the inner line (its edge under that line), the channel lies on the cotton.
  K.panel = (frame, { prefix: p, field, dye, poolTint, seed = 1, fieldCloth }) => {
    const R = rule(frame, seed);
    return `<defs>${ruleDefs(p, R, { poolTint, seed })}${K.cloth(`${p}-cloth`, fieldCloth)}</defs>` +
      `<path d="${R.inside}" fill="${field}" filter="url(#${p}-cloth)"/>` + ruleSVG(p, R, { dye, seed });
  };
  // A palampore crop: the photograph fills the inner line and runs off the card's edge; its edges lie under that line.
  K.crop = (frame, { prefix: p, href, img, dye, poolTint, seed = 2 }) => {
    const R = rule(frame, seed);
    return `<defs>${ruleDefs(p, R, { poolTint, seed })}<clipPath id="${p}-clip"><path d="${R.inside}"/></clipPath></defs>` +
      `<image href="${href}" x="${img.x}" y="${img.y}" width="${img.w}" height="${img.h}" preserveAspectRatio="none" clip-path="url(#${p}-clip)"/>` +
      ruleSVG(p, R, { dye, seed });
  };

  // window.ready waits for the palampore to load: an SVG <image> is not in document.images.
  K.loaded = (svg) => Promise.all([...svg.querySelectorAll('image')].map((im) => new Promise((res) => {
    let done = false;
    const fin = () => { if (!done) { done = true; res(); } };
    im.addEventListener('load', fin); im.addEventListener('error', fin);
    const pre = new Image();
    pre.onload = () => (pre.decode ? pre.decode() : Promise.resolve()).catch(() => 0).then(() => setTimeout(fin, 60));
    pre.onerror = fin;
    pre.src = im.getAttribute('href');
  })));

  // "with Phanindra" is two text elements (connector and groom) set as one line centred on the card: their left
  // edges follow the measured widths once the fonts are in, and a connective set smaller than the name is moved onto
  // the name's baseline.
  K.pair = (con, name, cx = K.W / 2) => Promise.all([
    document.fonts.load("110px 'IM Fell French Canon'"), document.fonts.load("italic 110px 'IM Fell French Canon'"),
  ]).then(() => document.fonts.ready).then(() => {
    const width = (el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect().width; };
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.font = "110px 'IM Fell French Canon'";
    const wc = width(con), wn = width(name), sp = ctx.measureText(' ').width;
    const x0 = cx - (wc + sp + wn) / 2;
    con.style.left = x0.toFixed(1) + 'px';
    name.style.left = (x0 + wc + sp).toFixed(1) + 'px';
    const baseline = (el) => {
      const m = document.createElement('span');
      m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      el.appendChild(m);
      const y = m.getBoundingClientRect().top;
      m.remove();
      return y;
    };
    const db = baseline(name) - baseline(con);
    if (Math.abs(db) > 0.01) con.style.top = (parseFloat(getComputedStyle(con).top) + db).toFixed(2) + 'px';
    return { x0, wc, sp, wn };
  });

  global.Kalam = K;
})(typeof window !== 'undefined' ? window : globalThis);

/* Goan Azulejo (D20): the shared hand of the pair.
 * A lime-washed Goan house wall, a course of laterite at its foot, and tin-glazed tiles painted in cobalt, all
 * drawn here once so the wedding card and the save-the-date are one hand. Needs studio/lib/craft.js first.
 * Every choice is seeded (Craft.rng): a card renders identically every time and in every film frame.
 *
 *   AZ.wall(p, seed)                 the lime-wash wall (layer content; ids prefixed with p)
 *   AZ.plinth(p, seed)               the plaster coping and the laterite course, y 1700-1920
 *   AZ.tileDefs(p, seed)             filters for a tile layer: glaze pools, cobalt wash, brush line, grout tooth
 *   AZ.panel(p, {x, y, cols, rows, seed, crackle:[col,row], clear:[[x0,y0,x1,y1]]})   a tile panel with its painted
 *                                    border (the wedding's 4 x 2 nameplate, the save-the-date's 3 x 3 date panel);
 *                                    crackle names the one tile whose glaze is crazed (AZ.crackle, over its whole face);
 *                                    clear lists the lettering's boxes (card px) that no glaze pool may reach
 *   AZ.crossTile(p, {x, y, seed})    one small tile with a plain Latin cross painted in the nameplate's two washes (no line)
 *   AZ.setBaselines(root)            places every .tx[data-base] so its first baseline sits at data-base px
 *   AZ.stackBaselines(el)            sets each block child's baseline at its own data-base (one element, mixed sizes)
 *   AZ.groutCut(el, xs, ys)          masks a live-text element so the grout joints (absolute px) cut through it
 *   AZ.checkDate()                   the date guard: checks the parts marked data-part (weekday, numeral, month) against
 *                                    #card[data-date="YYYY-MM-DD"] and logs a console error (a render problem) on a mismatch
 *
 * The tile module is a 180 px glazed face and 4 px of grout (pitch 184); every panel has grout on every edge.
 * The border, from a tile's outer edge inwards: an 8 px cobalt filete, 4 px of glaze, a 22 px vine band (centre
 * line 23 px in), a 3 px ruled inner line (34-37 px in). The vine unit is one tile long and mirror-symmetric:
 * a cobalt four-petal flower at the tile's centre, a stem leaving it each way in a cosine arch, one leaf at each
 * arch's crest pointing to its flower, and at each tile edge a pale four-petal flower centred in the grout, of
 * which each tile paints its half (it closes only when the tiles are set, which proves the repeat). Corner
 * tiles are one drawing set in four rotations: the filete and the rule turn a square corner, a rosette sits
 * where the two vine bands meet, and each arm then runs as a border tile's half.
 *
 * Two painting passes: washes (cobalt #2051a3, pale cobalt #7f9bcd) under the painter's line (#1b2d5a), set a
 * hair apart on each tile. The line swells from 3 px to about 6 px with a blob where the brush lands; only this
 * organic line takes the ink filter (on the vine); rules, filete, grout and tile edges stay undisplaced. The cross
 * is painted in the two washes alone: along its straight bars a dark line reads as shading, so it carries none.
 */
(function (g) {
  const C = g.Craft;
  const AZ = {};
  const f = (n) => +(+n).toFixed(2);
  AZ.W = 1080; AZ.H = 1920; AZ.cx = 540; AZ.SEED = 163;
  AZ.P = {
    wall: '#f1efe9', glaze: '#f4f3ee', grout: '#d5d1c8', edge: '#e2ded4',
    cobalt: '#2051a3', pale: '#7f9bcd', line: '#1b2d5a',
    laterite: '#a0533a', pore: '#5a2618', fleck: '#c88a62', mortar: '#cbbfab', coping: '#f4f2ed', copingEdge: '#d3ccbf',
    crackle: '#8a8376',
  };
  AZ.T = 180; AZ.G = 4; AZ.PITCH = 184;
  // border band, measured from the tile's outer edge inwards
  AZ.B = { filete: 8, vine0: 12, yc: 23, vine1: 34, rule0: 34, rule1: 37, A: 5 };

  const rgb01 = (hex) => [1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4));
  const noiseTo = (tint, k, off) => { const [r, gg, b] = rgb01(tint); return `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${f(k)} ${f(off)}`; };
  const circle = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`;

  // ------------------------------------------------------------------ wall and plinth
  // Lime wash: long horizontal trowel sweeps a shade darker and lighter (about 2%), and a fine tooth, clipped to
  // the sheet itself so a hidden wall exports nothing.
  AZ.wall = (p, seed) => `<defs><filter id="${p}lime" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.0016 0.0085" numOctaves="3" seed="${seed}" result="s1"/>
  <feColorMatrix in="s1" type="matrix" values="${noiseTo('#a89f8c', 0.2, -0.092)}" result="dark"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.0032 0.014" numOctaves="2" seed="${seed + 5}" result="s2"/>
  <feColorMatrix in="s2" type="matrix" values="${noiseTo('#ffffff', -0.3, 0.165)}" result="light"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seed + 9}" result="t"/>
  <feColorMatrix in="t" type="matrix" values="${noiseTo('#7d7462', 0.16, -0.075)}" result="tooth"/>
  <feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="dark"/><feMergeNode in="light"/><feMergeNode in="tooth"/></feMerge>
  <feComposite in="m" in2="SourceAlpha" operator="in"/>
</filter></defs>
<rect width="${AZ.W}" height="${AZ.H}" fill="${AZ.P.wall}" filter="url(#${p}lime)"/>`;

  // The plinth: a lime-plaster coping, then one course of cut laterite (cropped by the card's foot) with
  // lime-mortar joints at x 300 and 780, so the middle block sits under the axis. The stone is flat laterite with a
  // fine tooth and only a faint mottle; its vesicles, the pits laterite is known by, are small irregular polygons
  // (5-7 points, 2-8 px), iron-dark, a few holding ochre, gathered in three to five loose clusters per block, about
  // 40-60 to a whole block. No lit lips: a pit is dark, not embossed. Placed by Craft.rng(seed).
  AZ.plinth = (p, seed, { top = 1700 } = {}) => {
    const rnd = C.rng(seed);
    const y0 = top + 10;              // laterite face starts under the coping
    const joints = [300, 780], blocks = [[0, 300], [300, 780], [780, AZ.W]];
    let pores = '', ochre = '';
    const clear = (x) => joints.every((j) => Math.abs(x - j) > 8);
    const shape = (d) => {
      const n = 5 + Math.floor(rnd() * 3), a0 = rnd() * 6.283, sq = 0.55 + rnd() * 0.4, ax = rnd() * Math.PI, pts = [];
      for (let i = 0; i < n; i++) {
        const a = a0 + (6.283 * (i + (rnd() - 0.5) * 0.55)) / n, r = (d / 2) * (0.62 + rnd() * 0.45);
        const px = Math.cos(a) * r, py = Math.sin(a) * r * sq;
        pts.push([px * Math.cos(ax) - py * Math.sin(ax), px * Math.sin(ax) + py * Math.cos(ax)]);
      }
      return pts;
    };
    const path = (pts, cx, cy, s) => `M${pts.map((q) => `${f(cx + q[0] * s)} ${f(cy + q[1] * s)}`).join(' L')} Z`;
    for (const [b0, b1] of blocks) {
      const w = b1 - b0, n = Math.round((40 + rnd() * 20) * (w / 480));
      const nc = 3 + Math.floor(rnd() * 3);
      const cl = Array.from({ length: nc }, () => ({ x: b0 + 30 + rnd() * (w - 60), y: y0 + 30 + rnd() * (AZ.H - y0 - 56), sx: 30 + rnd() * 30, sy: 14 + rnd() * 14 }));
      for (let i = 0; i < n; i++) {
        let cx, cy;
        if (rnd() < 0.82) { const c = cl[Math.floor(rnd() * nc)]; cx = c.x + (rnd() + rnd() + rnd() - 1.5) * c.sx; cy = c.y + (rnd() + rnd() + rnd() - 1.5) * c.sy; }
        else { cx = b0 + 10 + rnd() * (w - 20); cy = y0 + 10 + rnd() * (AZ.H - y0 - 14); }
        const d = 2 + rnd() ** 1.3 * 6, pts = shape(d), op = f(0.8 + rnd() * 0.2);
        if (cy < y0 + 5 || cy > AZ.H - 2 || cx < b0 + 6 || cx > b1 - 6 || !clear(cx)) continue;
        // a few pits are filled with ochre clay: the ochre is the pit's fill, not a ring round a dark hole
        if (d > 4.2 && rnd() < 0.35) ochre += `<path d="${path(pts, cx, cy, 0.9)}"/>`;
        else pores += `<path d="${path(pts, cx, cy, 1)}" opacity="${op}"/>`;
      }
    }
    let mortar = '';
    for (const j of joints) {
      // a pointed joint, 6 px, its edges slightly irregular where the trowel struck it off
      let d = `M${j - 3} ${y0}`;
      for (let y = y0; y <= AZ.H; y += 12) d += ` L${f(j - 3 + (rnd() - 0.5) * 0.9)} ${y}`;
      d += ` L${j - 3} ${AZ.H} L${j + 3} ${AZ.H}`;
      for (let y = AZ.H; y >= y0; y -= 12) d += ` L${f(j + 3 + (rnd() - 0.5) * 0.9)} ${y}`;
      mortar += `<path d="${d} Z"/>`;
    }
    // the mottle at a third of its first strength: felt as stone, not seen as cloud
    return `<defs><filter id="${p}stone" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.011 0.02" numOctaves="3" seed="${seed}" result="a"/>
  <feColorMatrix in="a" type="matrix" values="${noiseTo('#6c2e22', 0.55 / 3, -0.27 / 3)}" result="iron"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${seed + 3}" result="b"/>
  <feColorMatrix in="b" type="matrix" values="${noiseTo('#c98c5c', -0.5 / 3, 0.25 / 3)}" result="ochre"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="${seed + 6}" result="c"/>
  <feColorMatrix in="c" type="matrix" values="${noiseTo('#3e170e', 0.3, -0.13)}" result="tooth"/>
  <feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="iron"/><feMergeNode in="ochre"/><feMergeNode in="tooth"/></feMerge>
  <feComposite in="m" in2="SourceAlpha" operator="in"/>
</filter>
<filter id="${p}mtooth" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="${seed + 8}" result="t"/>
  <feColorMatrix in="t" type="matrix" values="${noiseTo('#6f6555', 0.34, -0.15)}" result="tooth"/>
  <feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="tooth"/></feMerge>
  <feComposite in="m" in2="SourceAlpha" operator="in"/>
</filter></defs>
<rect x="0" y="${top}" width="${AZ.W}" height="${y0 - top}" fill="${AZ.P.coping}" filter="url(#${p}mtooth)"/>
<rect x="0" y="${y0 - 2}" width="${AZ.W}" height="2" fill="${AZ.P.copingEdge}"/>
<rect x="0" y="${y0}" width="${AZ.W}" height="${AZ.H - y0}" fill="${AZ.P.laterite}" filter="url(#${p}stone)"/>
<g fill="${AZ.P.pore}">${pores}</g><g fill="${AZ.P.fleck}" opacity="0.9">${ochre}</g>
<g fill="${AZ.P.mortar}" filter="url(#${p}mtooth)">${mortar}</g>`;
  };

  // ------------------------------------------------------------------ tile filters
  AZ.tileDefs = (p, seed) => C.defs({ prefix: p, ink: { seed: seed + 2, scale: 1.0, freq: 0.06 } }) +
  // a cobalt wash is never quite even: its density varies where the brush was loaded or ran thin
  // (density from about 86% to full, in broad brush-sized patches) and the print grain of the glaze over it.
  `<filter id="${p}wash" x="-4%" y="-4%" width="108%" height="108%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="${seed + 4}" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.32 1.1" result="a"/>
  <feComposite in="SourceGraphic" in2="a" operator="in" result="w"/>
  <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="${seed + 6}" result="g"/>
  <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.24 -0.1" result="speck"/>
  <feComposite in="w" in2="speck" operator="out"/>
</filter>
<filter id="${p}pool" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="11"/></filter>
<filter id="${p}gtooth" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="${seed + 7}" result="t"/>
  <feColorMatrix in="t" type="matrix" values="${noiseTo('#6f6a5e', 0.3, -0.14)}" result="tooth"/>
  <feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="tooth"/></feMerge>
  <feComposite in="m" in2="SourceAlpha" operator="in"/>
</filter>`;

  // ------------------------------------------------------------------ the brush
  // A stroke along fn(t) (t 0..1) with width w(t): a filled outline, so its swell is drawn, not stroked.
  AZ.stroke = (fn, w, n = 36) => {
    const P = [];
    for (let i = 0; i <= n; i++) P.push(fn(i / n));
    const L = [], R = [];
    for (let i = 0; i <= n; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
      const h = w(i / n) / 2;
      L.push([P[i][0] - dy * h, P[i][1] + dx * h]);
      R.push([P[i][0] + dy * h, P[i][1] - dx * h]);
    }
    const pts = L.concat(R.reverse());
    return `<path d="M${pts.map((q) => `${f(q[0])} ${f(q[1])}`).join(' L')} Z"/>`;
  };
  // a lens (leaf or petal) from a to b, max width wd
  const lens = (a, b, wd) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    return `<path d="M${f(a[0])} ${f(a[1])} Q${f(mx + nx * wd)} ${f(my + ny * wd)} ${f(b[0])} ${f(b[1])} Q${f(mx - nx * wd)} ${f(my - ny * wd)} ${f(a[0])} ${f(a[1])} Z"/>`;
  };
  // a rounded petal from the heart c along angle a: narrow at its base (r0 out), round at its tip (L out), about w across
  const petal = (c, a, r0, L, w) => {
    const dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
    const P = (s, t) => `${f(c[0] + dx * s + nx * t)} ${f(c[1] + dy * s + ny * t)}`;
    const s1 = r0 + (L - r0) * 0.35;
    return `<path d="M${P(r0, 0)} C${P(s1, w * 0.55)} ${P(L + 0.6, w * 0.62)} ${P(L, 0)} C${P(L + 0.6, -w * 0.62)} ${P(s1, -w * 0.55)} ${P(r0, 0)} Z"/>`;
  };
  const diag = [1, 3, 5, 7].map((k) => (k * Math.PI) / 4), axes = [0, 2, 4, 6].map((k) => (k * Math.PI) / 4);

  // One painted arm of the vine band, in band coordinates (u along the edge, v inwards from the outer edge).
  // nodes: [{u, kind}] in order. kind: 'corner' (a rosette where two bands meet), 'flower' (a cobalt four-petal
  // flower), 'joint' (a tile edge: a pale flower centred in the grout, each tile painting its half) or 'bud' (the
  // same pale flower whole, inside a large tile). swap draws the arm down the left edge instead of along the top.
  // Returns the three passes as markup: cobalt wash, pale wash and the painter's line.
  // lw scales the painter's line only (a larger tile drawn at a larger scale keeps a brush close to the nameplate's).
  function arm(nodes, rnd, swap, { rosetteAtStart = true, lw = 1 } = {}) {
    const { yc, A } = AZ.B;
    const pt = (u, v) => (swap ? [v, u] : [u, v]);
    let cobalt = '', pale = '', line = '';
    const j = () => 1 + (rnd() - 0.5) * 0.06;        // the brush: each stroke up to 3% fuller or leaner (a pounced design, painted by hand)
    // a stem starts in a flower's heart, at the tip of a rosette petal, or at the tips of a pale flower's petals
    const inset = (n) => (n.kind === 'flower' ? 0 : n.kind === 'corner' ? 10 : 7);
    for (let i = 0; i + 1 < nodes.length; i++) {
      const a = nodes[i], b = nodes[i + 1], span = b.u - a.u;
      const swell = 1.8 * j();                         // the stem swells from 3 px to 4.8 px mid-arch
      const u0 = a.u + inset(a), u1 = b.u - inset(b);
      line += AZ.stroke((t) => {
        const uu = u0 + (u1 - u0) * t, tt = (uu - a.u) / span;
        return pt(uu, yc + A * (1 - Math.cos(2 * Math.PI * tt)) / 2);
      }, (t) => (3 + swell * Math.sin(Math.PI * t)) * lw, 40);
      // the leaf at the arch's crest, pointing to its flower
      const s = b.kind === 'flower' ? 1 : a.kind === 'flower' ? -1 : 1;
      const um = a.u + span / 2, base = [um, yc + A];
      const th = (38 * Math.PI) / 180, Lf = 18 * j();
      const tip = [um + s * Lf * Math.cos(th), yc + A - Lf * Math.sin(th)];
      pale += lens(pt(...base), pt(...tip), 8.5);
      // the comma: landed with a blob at the base, pulled out thin toward the tip, along the leaf's lower edge
      const nb = [base[0] + s * 0.6, base[1] + 0.4], nt = [tip[0] - s * 3, tip[1] + 1.8];
      line += AZ.stroke((t) => pt(nb[0] + (nt[0] - nb[0]) * t, nb[1] + (nt[1] - nb[1]) * t + Math.sin(Math.PI * t) * 1.3),
        (t) => (5.8 * j() * (1 - t) + 0.9 * t) * lw, 18);
      line += circle(...pt(nb[0], nb[1]), 2.75 * j() * lw);
    }
    nodes.forEach((n, idx) => {
      if (n.kind === 'flower') {
        const c = pt(n.u, yc);
        for (const a of diag) cobalt += petal(c, a, 1.2, 12 * j(), 9.5);
        line += circle(...c, 2.8 * j() * lw);
      } else if (n.kind === 'joint' || n.kind === 'bud') {
        // centred in the grout at a tile edge (2 px outside the face), or on the band inside a large tile
        const uc = n.kind === 'bud' ? n.u : idx === 0 ? n.u - AZ.G / 2 : n.u + AZ.G / 2;
        const c = pt(uc, yc);
        for (const a of diag) pale += petal(c, a, 1.2, 11 * j(), 8.6);
        if (n.kind === 'bud') line += circle(...c, 2.3 * j() * lw);
      } else if (n.kind === 'corner' && rosetteAtStart && idx === 0) {
        const c = pt(n.u, yc);
        for (const a of axes) cobalt += petal(c, a, 1.5, 10.5, 9);
        for (const a of diag) pale += petal(c, a, 1.5, 9.5 * j(), 7);
        line += circle(...c, 2.6 * lw);
      }
    });
    return { cobalt, pale, line };
  }

  // The painting of one border tile in its own coordinates (0..S), oriented with the border along the top edge
  // (edge tile) or along the top and left edges (corner tile).
  function borderPainting(kind, S, rnd) {
    const B = AZ.B;
    let fil = '', rule = '';
    const out = { cobalt: '', pale: '', line: '' };
    const add = (o) => { out.cobalt += o.cobalt; out.pale += o.pale; out.line += o.line; };
    if (kind === 'edge') {
      fil = `<rect x="-3" y="-3" width="${S + 6}" height="${B.filete + 3}"/>`;
      rule = `<rect x="-3" y="${B.rule0}" width="${S + 6}" height="${B.rule1 - B.rule0}"/>`;
      add(arm([{ u: 0, kind: 'joint' }, { u: S / 2, kind: 'flower' }, { u: S, kind: 'joint' }], rnd, false));
    } else {
      fil = `<path d="M-3 -3 H${S + 3} V${B.filete} H${B.filete} V${S + 3} H-3 Z"/>`;
      rule = `<path d="M${B.rule0} ${B.rule0} H${S + 3} V${B.rule1} H${B.rule1} V${S + 3} H${B.rule0} Z"/>`;
      add(arm([{ u: B.yc, kind: 'corner' }, { u: S / 2, kind: 'flower' }, { u: S, kind: 'joint' }], rnd, false));
      add(arm([{ u: B.yc, kind: 'corner' }, { u: S / 2, kind: 'flower' }, { u: S, kind: 'joint' }], rnd, true, { rosetteAtStart: false }));
    }
    out.cobalt = fil + out.cobalt;
    out.rule = rule;
    return out;
  }

  // Glaze: the face, two pools of thicker glaze (about 2% lighter), and the roll-off at the edge. A panel that
  // carries lettering passes `clear` boxes ([x0, y0, x1, y1] in card px, the lettering's ink): a pool whose blurred
  // edge would reach into one is left out, so no pool sits behind a word (a light patch behind type reads as a glow).
  // The pool is still drawn from the generator either way, so everything seeded after it stays where it was.
  const POOL_REACH = 16;                               // how far past its ellipse a pool's blur (sd 11) still shows
  const poolHits = (cx, cy, rx, ry, rot, boxes) => {
    const t = (rot * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t);
    const hx = Math.hypot(rx * c, ry * s) + POOL_REACH, hy = Math.hypot(rx * s, ry * c) + POOL_REACH;
    return boxes.some(([x0, y0, x1, y1]) => cx + hx > x0 && cx - hx < x1 && cy + hy > y0 && cy - hy < y1);
  };
  function face(p, x, y, S, clip, rnd, { clear = null } = {}) {
    let pools = '';
    const n = S > 300 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const cx = x + S * (0.2 + rnd() * 0.6), cy = y + S * (0.2 + rnd() * 0.6);
      const rx = S * (0.16 + rnd() * 0.14), ry = S * (0.1 + rnd() * 0.1), rot = rnd() * 180;
      if (clear && poolHits(cx, cy, rx, ry, rot, clear)) continue;
      pools += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f(rot)} ${f(cx)} ${f(cy)})"/>`;
    }
    return `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="1.6" fill="${AZ.P.glaze}"/>` +
      `<g clip-path="url(#${clip})"><g fill="#ffffff" opacity="0.2" filter="url(#${p}pool)">${pools}</g></g>` +
      `<rect x="${x + 0.75}" y="${y + 0.75}" width="${S - 1.5}" height="${S - 1.5}" rx="1.2" fill="none" stroke="${AZ.P.edge}" stroke-width="1.5" opacity="0.75"/>`;
  }

  // A painting placed on a face: rotated into place, nudged a hair (tiles are painted one by one and set by hand),
  // the washes a hair off the line (two passes), clipped to the glazed face.
  function place(p, paint, x, y, S, rot, clip, rnd) {
    const ox = f((rnd() - 0.5) * 1.2), oy = f((rnd() - 0.5) * 1.2);
    const wx = f((rnd() - 0.5) * 1.6), wy = f((rnd() - 0.5) * 1.6);
    return `<g clip-path="url(#${clip})"><g transform="translate(${f(x + +ox)} ${f(y + +oy)}) rotate(${rot} ${S / 2} ${S / 2})">` +
      `<g transform="translate(${wx} ${wy})" filter="url(#${p}wash)"><g fill="${AZ.P.pale}">${paint.pale}</g><g fill="${AZ.P.cobalt}">${paint.cobalt}</g></g>` +
      `<g fill="${AZ.P.line}" filter="url(#${p}ink)">${paint.line}</g>` +
      `<g fill="${AZ.P.line}">${paint.rule || ''}</g>` +
      `</g></g>`;
  }

  // ------------------------------------------------------------------ crazing on one tile
  // Glaze crazes as a network that grows. A few primary cracks wander right across the face; then each later crack
  // leaves an earlier one at about 90 degrees and stops where it meets the next (T-joints, never the three-way joints
  // and even convex cells of a Voronoi diagram), so the cells come out of mixed size, about 6 to 30 px. Hairlines of
  // 0.5 px at 10-15% opacity over the whole face: old glaze, not a fracture.
  AZ.crackle = (x, y, S, rnd, { primaries = 6, secondaries = 190, step = 6 } = {}) => {
    const segs = [], cracks = [];                      // segs: [ax, ay, bx, by, crack]
    const x1 = x + S, y1 = y + S;
    // where a->b first meets a crack other than its own (beyond its own start), or null
    const meet = (ax, ay, bx, by, own) => {
      let best = null;
      const dx = bx - ax, dy = by - ay;
      for (const s of segs) {
        if (s[4] === own) continue;
        const ex = s[2] - s[0], ey = s[3] - s[1], den = dx * ey - dy * ex;
        if (Math.abs(den) < 1e-9) continue;
        const t = ((s[0] - ax) * ey - (s[1] - ay) * ex) / den, u = ((s[0] - ax) * dy - (s[1] - ay) * dx) / den;
        if (t > 0.04 && t <= 1 && u >= 0 && u <= 1 && (!best || t < best[2])) best = [ax + dx * t, ay + dy * t, t];
      }
      return best;
    };
    // one crack from (px, py) heading ang: it drifts slowly and wanders about 1 px either side every 6 px
    const grow = (px, py, ang, maxLen, minLen) => {
      const id = cracks.length, pts = [[px, py]], mine = [];
      let a = ang, len = 0;
      for (;;) {
        a += (rnd() - 0.5) * 0.12;
        const side = (rnd() - 0.5) * 1.6;
        const nx = px + Math.cos(a) * step - Math.sin(a) * side, ny = py + Math.sin(a) * step + Math.cos(a) * side;
        const m = meet(px, py, nx, ny, id);
        if (m) { pts.push([m[0], m[1]]); mine.push([px, py, m[0], m[1], id]); len += step * m[2]; break; }
        pts.push([nx, ny]); mine.push([px, py, nx, ny, id]);
        px = nx; py = ny; len += step;
        if (px < x - 2 || px > x1 + 2 || py < y - 2 || py > y1 + 2 || len >= maxLen) break;
      }
      if (len < minLen) return;                        // a crack that meets another at once would leave a sliver
      for (const s of mine) segs.push(s);
      cracks.push(pts);
    };
    for (let i = 0; i < primaries; i++) {
      const e = Math.floor(rnd() * 4), s = 0.1 + rnd() * 0.8;
      const [px, py, a] = e === 0 ? [x + S * s, y - 1, Math.PI / 2] : e === 1 ? [x1 + 1, y + S * s, Math.PI]
        : e === 2 ? [x + S * s, y1 + 1, -Math.PI / 2] : [x - 1, y + S * s, 0];
      grow(px, py, a + (rnd() - 0.5) * 1.1, S * 3, 0);
    }
    const nPrim = cracks.length;
    // how far a crack leaving (px, py) at angle a could run before it meets another crack or the face's edge
    const free = (px, py, a) => {
      const L = 70, dx = Math.cos(a), dy = Math.sin(a), m = meet(px, py, px + dx * L, py + dy * L, -1);
      const tx = dx > 1e-6 ? (x1 - px) / dx : dx < -1e-6 ? (x - px) / dx : L, ty = dy > 1e-6 ? (y1 - py) / dy : dy < -1e-6 ? (y - py) / dy : L;
      return Math.min(m ? m[2] * L : L, tx, ty);
    };
    // each later crack splits the most open cell it is offered (of four starts), so the cells end up of mixed size
    // between about 6 and 30 px instead of piling up where cracks already are
    for (let i = 0; i < secondaries; i++) {
      let best = null;
      for (let c = 0; c < 4; c++) {
        const s = segs[Math.floor(rnd() * segs.length)], u = 0.15 + rnd() * 0.7;
        const px = s[0] + (s[2] - s[0]) * u, py = s[1] + (s[3] - s[1]) * u;
        const a = Math.atan2(s[3] - s[1], s[2] - s[0]) + (rnd() < 0.5 ? 1 : -1) * (Math.PI / 2 + (rnd() - 0.5) * 0.5);
        const d = free(px, py, a);
        if (!best || d > best.d) best = { px, py, a, d };
      }
      if (best.d < 9) continue;
      grow(best.px, best.py, best.a, best.d + 12, 5);
    }
    const buckets = [[], [], []];
    cracks.forEach((pts, i) => buckets[i < nPrim ? 0 : rnd() < 0.5 ? 1 : 2].push(`M${pts.map((q) => `${f(q[0])} ${f(q[1])}`).join(' L')}`));
    return [0.15, 0.125, 0.1].map((o, i) => (buckets[i].length ? `<path d="${buckets[i].join(' ')}" fill="none" stroke="${AZ.P.crackle}" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>` : '')).join('');
  };

  // ------------------------------------------------------------------ panels
  AZ.panel = (p, { x, y, cols, rows, seed, crackle, clear = null }) => {
    const S = AZ.T, G = AZ.G, PI = AZ.PITCH, rnd = C.rng(seed);
    const w = cols * PI + G, h = rows * PI + G;
    let defs = '', faces = '', paint = '', crack = '';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const fx = x + G + c * PI, fy = y + G + r * PI, clip = `${p}f${r}-${c}`;
      defs += `<clipPath id="${clip}"><rect x="${fx}" y="${fy}" width="${S}" height="${S}" rx="1.6"/></clipPath>`;
      faces += face(p, fx, fy, S, clip, rnd, { clear });
      const top = r === 0, bot = r === rows - 1, left = c === 0, right = c === cols - 1;
      let kind = null, rot = 0;
      if (top && left) { kind = 'corner'; rot = 0; } else if (top && right) { kind = 'corner'; rot = 90; }
      else if (bot && right) { kind = 'corner'; rot = 180; } else if (bot && left) { kind = 'corner'; rot = 270; }
      else if (top) { kind = 'edge'; rot = 0; } else if (right) { kind = 'edge'; rot = 90; }
      else if (bot) { kind = 'edge'; rot = 180; } else if (left) { kind = 'edge'; rot = 270; }
      if (kind) paint += place(p, borderPainting(kind, S, rnd), fx, fy, S, rot, clip, rnd);
      if (crackle && crackle[0] === c && crackle[1] === r) crack = `<g clip-path="url(#${clip})">${AZ.crackle(fx, fy, S, C.rng(seed + 31))}</g>`;
    }
    return `<defs>${defs}</defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${AZ.P.grout}" filter="url(#${p}gtooth)"/>${faces}${paint}${crack}`;
  };

  // One small tile (a 112 px face in 4 px of grout) in the nameplate's hand: the 8 px cobalt filete round a glazed
  // field, and a plain Latin cross (bars 10 px, 60 px tall and 40 px across, the crossbar a third of the way down,
  // square ends) painted in the nameplate's two washes, as its cobalt flowers are: a pale wash a hair proud of the
  // cobalt and set a little off it, under cobalt bars that are brushed (their edges move by about half a pixel and
  // each swells about 1 px along its length). No painter's line: along a straight bar a dark line on some edges
  // reads as a cast shadow, a bevelled 3-D cross, and on every edge it reads as an outline, so the cross is the two
  // washes alone. No ruled frame and nothing else in the field: marks in its corners read as rays round the cross at
  // phone size, and the slate keeps the cross plain.
  AZ.crossTile = (p, { x, y, seed, size = 120 }) => {
    const rnd = C.rng(seed), G = AZ.G, S = size - 2 * G, fx = x + G, fy = y + G, clip = `${p}cross`, B = AZ.B;
    const c = S / 2, H = 60, Wd = 40, bar = 10, t0 = c - H / 2, yb = t0 + H / 3;   // tile-local px
    // a brushed bar from a to b, w0 wide, run ext past both ends
    const brushed = (a, b, w0, ext = 0) => {
      const p1 = rnd() * 6.283, p2 = rnd() * 6.283, p3 = rnd() * 6.283, sw = 0.8 + rnd() * 0.4;
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
      return AZ.stroke((t) => {
        const s = -ext + (len + 2 * ext) * t, o = 0.25 * Math.sin(6.283 * 1.1 * t + p1) + 0.15 * Math.sin(6.283 * 2.9 * t + p2);
        return [a[0] + ux * s - uy * o, a[1] + uy * s + ux * o];
      }, (t) => w0 + sw * Math.sin(Math.PI * t) + 0.3 * Math.sin(6.283 * 1.7 * t + p3), 28);
    };
    const up = [[c, t0], [c, t0 + H]], arms = [[c - Wd / 2, yb], [c + Wd / 2, yb]];
    const pr = 1 + rnd() * 0.5;                        // the pale wash 1-1.5 px proud of the cobalt ...
    const pox = f((rnd() - 0.5) * 1.4), poy = f((rnd() - 0.5) * 1.4);   // ... and set up to a pixel off it
    const paleX = brushed(...up, bar + 2 * pr, pr) + brushed(...arms, bar + 2 * pr, pr);
    const cobaltX = brushed(...up, bar) + brushed(...arms, bar);
    const wx = f((rnd() - 0.5) * 1.6), wy = f((rnd() - 0.5) * 1.6);   // the cross a hair off the tile's centre (painted by hand)
    const fil = `<path fill-rule="evenodd" d="M-3 -3 H${S + 3} V${S + 3} H-3 Z M${B.filete} ${B.filete} V${S - B.filete} H${S - B.filete} V${B.filete} Z"/>`;
    return `<defs><clipPath id="${clip}"><rect x="${fx}" y="${fy}" width="${S}" height="${S}" rx="1.6"/></clipPath></defs>` +
      `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${AZ.P.grout}" filter="url(#${p}gtooth)"/>` +
      face(p, fx, fy, S, clip, rnd) +
      `<g clip-path="url(#${clip})"><g transform="translate(${fx} ${fy})">` +
      `<g filter="url(#${p}wash)"><g fill="${AZ.P.cobalt}">${fil}</g><g transform="translate(${wx} ${wy})">` +
      `<g fill="${AZ.P.pale}" transform="translate(${pox} ${poy})">${paleX}</g><g fill="${AZ.P.cobalt}">${cobaltX}</g></g></g>` +
      `</g></g>`;
  };

  // ------------------------------------------------------------------ text helpers
  // Every .tx with data-base gets its top set so that its first line's baseline falls at data-base (px on the card).
  AZ.setBaselines = (root = document) => {
    for (const el of root.querySelectorAll('.tx[data-base]')) {
      el.style.top = '0px';
      const probe = document.createElement('span');
      probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      el.insertBefore(probe, el.firstChild);
      const off = probe.getBoundingClientRect().top - el.getBoundingClientRect().top;
      probe.remove();
      el.style.top = `${f(+el.dataset.base - off)}px`;
    }
  };
  // One text element set as a stack of lines of different sizes (the save-the-date's day, figure and month):
  // each block child with data-base gets a top margin that puts its baseline at data-base (card px), in order.
  AZ.stackBaselines = (el) => {
    const card = (el.closest('#card') || document.body).getBoundingClientRect();
    for (const ch of el.children) {
      if (!ch.dataset.base) continue;
      ch.style.marginTop = '0px';
      const probe = document.createElement('span');
      probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
      ch.insertBefore(probe, ch.firstChild);
      const y = probe.getBoundingClientRect().top - card.top;
      probe.remove();
      ch.style.marginTop = `${f(+ch.dataset.base - y)}px`;
    }
  };
  // Live text painted across tiles: the joints cut through it, as they cut through a painted house name.
  // xs and ys are [from, to] pairs in card px; the text stays live (only a CSS mask is added).
  AZ.groutCut = (el, xs = [], ys = []) => {
    const r = el.getBoundingClientRect();
    const grads = [];
    for (const [a, b] of xs) grads.push(`linear-gradient(to right, #000 ${f(a - r.left)}px, transparent ${f(a - r.left)}px, transparent ${f(b - r.left)}px, #000 ${f(b - r.left)}px)`);
    for (const [a, b] of ys) grads.push(`linear-gradient(to bottom, #000 ${f(a - r.top)}px, transparent ${f(a - r.top)}px, transparent ${f(b - r.top)}px, #000 ${f(b - r.top)}px)`);
    if (!grads.length) return;
    const v = grads.join(', ');
    el.style.webkitMaskImage = v; el.style.maskImage = v;
    el.style.webkitMaskComposite = grads.map(() => 'source-in').join(', ');
    el.style.maskComposite = grads.map(() => 'intersect').join(', ');
    el.style.webkitMaskRepeat = 'no-repeat'; el.style.maskRepeat = 'no-repeat';
  };

  // ------------------------------------------------------------------ the date guard
  // The save-the-date paints its date in three parts, each its own line on the panel. AZ.checkDate reads
  // #card[data-date="YYYY-MM-DD"] and checks every part marked data-part ("weekday", "numeral", "month": the month and
  // the year) against it; the weekday is computed arithmetically (Sakamoto's method, no Date object, so the card stays
  // deterministic). A mismatch is logged as a console error, which the renderer reports as a problem.
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  AZ.weekday = (y, m, d) => {   // 0 = Sunday
    const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], yy = m < 3 ? y - 1 : y;
    return (yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) + t[m - 1] + d) % 7;
  };
  AZ.checkDate = () => {
    const card = document.getElementById('card');
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((card && card.dataset.date) || '');
    if (!m) { console.error('AZ: #card needs data-date="YYYY-MM-DD"'); return false; }
    const y = +m[1], mo = +m[2], d = +m[3];
    const dim = [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1];
    if (!dim || d < 1 || d > dim) { console.error(`AZ: ${m[0]} is not a date`); return false; }
    const want = { weekday: DAYS[AZ.weekday(y, mo, d)], numeral: String(d), month: `${MONTHS[mo - 1]} ${y}` };
    const parts = card.querySelectorAll('[data-part]');
    if (!parts.length) { console.error('AZ: no date part is marked data-part'); return false; }
    let ok = true;
    for (const e of parts) {
      const part = e.dataset.part, got = e.textContent.replace(/\s+/g, ' ').trim();
      if (!(part in want)) { ok = false; console.error(`AZ: unknown date part "${part}"`); continue; }
      if (got !== want[part]) { ok = false; console.error(`AZ: the ${part} reads "${got}" but ${m[0]} needs "${want[part]}"`); }
    }
    return ok;
  };

  g.AZ = AZ;
})(typeof window !== 'undefined' ? window : globalThis);

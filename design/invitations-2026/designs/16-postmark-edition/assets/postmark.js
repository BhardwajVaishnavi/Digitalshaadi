/* Postmark Edition (D16): the shared hand of the pair.
 * One perforation, one postmark, one set of inks and one stroke family for the wedding card (a strip of four
 * event stamps) and the save-the-date (one large engraved stamp). Needs studio/lib/craft.js loaded first.
 * Everything random is seeded (Craft.rng): a card renders identically every time and in every film frame.
 *
 *   PE.paper(id, colour, {seed, tint, strength, w, h})   a sheet with tooth, fibre and mottle clipped to itself
 *   PE.toothFilter(id, {seed, tint, strength, mottle})   the same noise as a filter, for any filled shape
 *   PE.perforated({x, y, cols, rows, cw, ch})            stamp paper: torn outer edge + whole inner holes, as one
 *                                                        even-odd path, plus each stamp's intact box
 *   PE.stamp(perf, {...})                                gum shadow + paper + tooth for a perforated sheet
 *   PE.vignette.mehendi|sangeet|wedding|brunch()         the four small pictures, PE.VW x PE.VH (164 x 228) local
 *                                                        coords, in three flat tints of engraving blue
 *   PE.engraving(w, h, {clear})                          the save-the-date's dunes as variable-width line engraving;
 *                                                        `clear` boxes are left as paper (the cancel's words, bars)
 *   PE.postmark({cx, cy, clip})                          the double ring with starved ink, masked to the paper
 *   PE.killerBars({x, y, len})                           five wavy bars, waves in step (path d per bar)
 *
 * Stroke family: 4 px (outer ring, small frames), 3 px (inner ring, killer bars), 6 px (the large frame),
 * engraved lines 3-6 px on a 10 px pitch. Holes 14 px. Nothing finer than 3 px; nothing repeats finer than 10 px.
 * Geometry is never displaced (no ink filter): the printed feel comes from plate offset, grain and the torn teeth.
 */
(function (g) {
  const C = g.Craft;
  const PE = {};
  const f = (n) => +(+n).toFixed(2);
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  PE.SEED = 139;

  PE.col = {
    violet: '#2e2440', ink: '#f3ebdd', stampPaper: '#f8f4ea', stone: '#efe9dd',
    blue: '#23395b', blue55: '#838d9b', blue25: '#c3c5c6', vermilion: '#c2452d', postmark: '#3b2f4a',
  };
  PE.LW = { ring: 4, innerRing: 3, bar: 3, frame: 4, frameBig: 6 };
  PE.HOLE_R = 7;          // 14 px holes
  PE.PITCH = 22;          // target pitch; each side is cut into whole intervals so a hole lands on every corner

  // ---------------------------------------------------------------- paper and print filters
  const rgb01 = (hex) => [1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(5));
  PE.toothFilter = (id, { seed = 3, tint = '#4a3a26', strength = 0.08, mottle = true } = {}) => {
    const [r, gg, b] = rgb01(tint), q = (n) => +n.toFixed(5);
    const m = (a, k) => `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${q(strength * a)} ${q(-strength * k)}`;
    return `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="${m(1.6, 0.55)}" result="tooth"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="2" seed="${seed + 7}" result="fb"/>` +
      `<feColorMatrix in="fb" type="matrix" values="${m(6, 4.3)}" result="fibre"/>` +
      (mottle ? `<feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="${seed + 13}" result="mo"/>` +
        `<feColorMatrix in="mo" type="matrix" values="${m(0.8, 0.3)}" result="mottle"/>` : '') +
      `<feMerge result="sheet"><feMergeNode in="SourceGraphic"/>${mottle ? '<feMergeNode in="mottle"/>' : ''}` +
      `<feMergeNode in="fibre"/><feMergeNode in="tooth"/></feMerge>` +
      `<feComposite in="sheet" in2="SourceAlpha" operator="in"/></filter>`;
  };
  PE.paper = (id, colour, { seed = 21, tint = '#4a3a26', strength = 0.08, w = 1080, h = 1920 } = {}) =>
    `<defs>${PE.toothFilter(id, { seed, tint, strength, mottle: true })}</defs>` +
    `<rect width="${w}" height="${h}" fill="${colour}" filter="url(#${id})"/>`;
  // print grain: tiny speckle inside an ink shape's own alpha (Craft's grain filter)
  PE.grain = (id, seed, strength = 0.14) => C.defs({ grain: { id, seed, strength } });

  // ---------------------------------------------------------------- perforation
  // A sheet of cols x rows stamps between perforation lines (x, y = the top-left perforation line). The outer edge is
  // torn through its holes: half-hole notches, a quarter hole at each corner, and teeth whose torn ends wobble by
  // up to `tear` px. Inner perforation lines keep their whole holes. Holes are exact (punched); only the tear is not.
  PE.perforated = function ({ x, y, cols = 1, rows = 1, cw, ch, r = PE.HOLE_R, seed = PE.SEED, tear = 1 }) {
    const rnd = C.rng(seed);
    const W = cols * cw, H = rows * ch;
    const nx = Math.max(1, Math.round(cw / PE.PITCH)), ny = Math.max(1, Math.round(ch / PE.PITCH));
    const px = cw / nx, py = ch / ny;
    // hole positions measured along each side from its starting corner
    const along = (n, p) => Array.from({ length: n + 1 }, (_, k) => k * p);
    const sides = [
      { P0: [x, y], u: [1, 0], out: [0, -1], ts: along(cols * nx, px) },          // top, left to right
      { P0: [x + W, y], u: [0, 1], out: [1, 0], ts: along(rows * ny, py) },       // right, top to bottom
      { P0: [x + W, y + H], u: [-1, 0], out: [0, 1], ts: along(cols * nx, px) },  // bottom, right to left
      { P0: [x, y + H], u: [0, -1], out: [-1, 0], ts: along(rows * ny, py) },     // left, bottom to top
    ];
    const at = (s, t) => [s.P0[0] + s.u[0] * t, s.P0[1] + s.u[1] * t];
    // a torn bridge from the current point to b: two inner points wobble along the outward normal
    const tooth = (a, b, out) => {
      const j1 = (rnd() * 2 - 1) * tear, j2 = (rnd() * 2 - 1) * tear;
      const p1 = [a[0] + (b[0] - a[0]) / 3 + out[0] * j1, a[1] + (b[1] - a[1]) / 3 + out[1] * j1];
      const p2 = [a[0] + (2 * (b[0] - a[0])) / 3 + out[0] * j2, a[1] + (2 * (b[1] - a[1])) / 3 + out[1] * j2];
      return ` L${f(p1[0])} ${f(p1[1])} L${f(p2[0])} ${f(p2[1])} L${f(b[0])} ${f(b[1])}`;
    };
    let cur = at(sides[0], r);
    let d = `M${f(cur[0])} ${f(cur[1])}`;
    sides.forEach((s, si) => {
      const ts = s.ts, last = ts[ts.length - 1];
      for (let k = 1; k < ts.length - 1; k++) {          // interior holes of this side: tooth, then a half-hole notch
        const a = at(s, ts[k] - r), b = at(s, ts[k] + r);
        d += tooth(cur, a, s.out) + ` A${r} ${r} 0 0 0 ${f(b[0])} ${f(b[1])}`;
        cur = b;
      }
      const nextS = sides[(si + 1) % 4];
      const a = at(s, last - r), b = [nextS.P0[0] + nextS.u[0] * r, nextS.P0[1] + nextS.u[1] * r];
      d += tooth(cur, a, s.out) + ` A${r} ${r} 0 0 0 ${f(b[0])} ${f(b[1])}`;   // the corner's quarter hole
      cur = b;
    });
    d += ' Z';
    const holes = [];
    const hole = (cx, cy) => { holes.push([cx, cy]); return ` M${f(cx + r)} ${f(cy)} A${r} ${r} 0 1 0 ${f(cx - r)} ${f(cy)} A${r} ${r} 0 1 0 ${f(cx + r)} ${f(cy)} Z`; };
    for (let i = 1; i < cols; i++) for (let k = 1; k < rows * ny; k++) d += hole(x + i * cw, y + k * py);
    for (let j = 1; j < rows; j++) for (let k = 1; k < cols * nx; k++) if (k % nx) d += hole(x + k * px, y + j * ch);
    for (let i = 1; i < cols; i++) for (let j = 1; j < rows; j++) d += hole(x + i * cw, y + j * ch);
    const boxes = [];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++)
      boxes.push({ x: x + i * cw + r, y: y + j * ch + r, w: cw - 2 * r, h: ch - 2 * r, cx: x + i * cw + cw / 2, cy: y + j * ch + ch / 2 });
    return { d, boxes, holes, pitch: [f(px), f(py)], outer: { x, y, w: W, h: H } };
  };

  // the sheet itself: a gum shadow `off` px down and right (the paper lifts off the card), the paper with its tooth
  PE.stamp = (perf, { id, paper = PE.col.stampPaper, shadow, off = 1, seed = 61, tint = '#6b5d48', strength = 0.05 }) =>
    `<defs>${PE.toothFilter(id + '-tooth', { seed, tint, strength, mottle: false })}</defs>` +
    `<path d="${perf.d}" fill="${shadow}" fill-rule="evenodd" transform="translate(${off} ${off})"/>` +
    `<path d="${perf.d}" fill="${paper}" fill-rule="evenodd" filter="url(#${id}-tooth)"/>`;

  // ---------------------------------------------------------------- the four small vignettes
  // Local coordinates, 164 x 228 (each stamp's picture box). Three flat tints of engraving blue and the paper, no lines,
  // so they read at 60 px on a phone. Each returns SVG drawn from (0, 0); the card clips it to its box.
  PE.VW = 164; PE.VH = 228;
  const T = { p: PE.col.stampPaper, t25: PE.col.blue25, t55: PE.col.blue55, t100: PE.col.blue };
  const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const poly = (pts) => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L') + ' Z';
  // a foliage pad: the union of the tops of a few ellipses over one flat underside (a browse line)
  const pad = (bumps, base) => {
    const x0 = Math.min(...bumps.map((b) => b[0] - b[2])), x1 = Math.max(...bumps.map((b) => b[0] + b[2]));
    const top = [];
    for (let x = x0; x <= x1 + 0.001; x += 0.5) {
      let y = base;
      for (const [bx, by, rx, ry] of bumps) { const u = (x - bx) / rx; if (Math.abs(u) < 1) y = Math.min(y, by - ry * Math.sqrt(1 - u * u)); }
      top.push([x, Math.min(y, base)]);
    }
    return poly([...top, [x1, base], [x0, base]]);
  };
  // a limb: a ribbon along a quadratic curve, tapering from w0 to w1
  const limb = (a, c, b, w0, w1) => {
    const L = [], R = [], n = 16;
    for (let i = 0; i <= n; i++) {
      const t = i / n, mt = 1 - t;
      const x = mt * mt * a[0] + 2 * mt * t * c[0] + t * t * b[0], y = mt * mt * a[1] + 2 * mt * t * c[1] + t * t * b[1];
      let dx = 2 * mt * (c[0] - a[0]) + 2 * t * (b[0] - c[0]), dy = 2 * mt * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
      const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const hw = (w0 + (w1 - w0) * t) / 2;
      L.push([x - dy * hw, y + dx * hw]); R.push([x + dy * hw, y - dx * hw]);
    }
    return poly([...L, ...R.reverse()]);
  };
  PE.vignette = {};

  // Mehendi, Thursday afternoon: a khejri on the crest of a dune. A short, thick trunk leaning a little west, four limbs,
  // and a crown in flat pads with the level underside that browsing camels and goats leave on every khejri in the Thar;
  // its shadow falls east (right).
  PE.vignette.mehendi = () => {
    let s = '';
    s += path('M0 190 C 28 181 62 173 94 172 C 122 171 146 176 164 181 V228 H0 Z', T.t25);
    s += path('M0 209 C 38 201 90 199 126 204 C 142 206 154 208 164 211 V228 H0 Z', T.t55);
    s += path('M87 173.4 C 104 172.2 126 172.8 146 175.2 C 128 178.4 104 178.6 87 177.2 Z', T.t55);
    const tree = ['M69 175.6 C 73.5 173 75.8 168 75.8 162 C 75.8 156 74 150.5 73.6 145 C 73.3 141.5 73.8 138.5 75 135.5 ' +
      'L 87 135.5 C 86.6 140 86.3 145 86.7 150.5 C 87.1 157 87.6 163 87.7 167.5 C 87.9 171 89.2 173.8 92 175.6 Z'];
    tree.push(limb([76.5, 142], [64, 126], [46, 105], 10, 5));
    tree.push(limb([80.5, 138], [80, 120], [78, 97], 8.5, 4.5));
    tree.push(limb([85.5, 142], [98, 127], [117, 106], 9, 4.5));
    tree.push(pad([[60, 80, 13, 9], [77, 72, 16, 12], [96, 75, 14, 10], [111, 81, 10, 7]], 96));
    tree.push(pad([[24, 96, 10, 7], [39, 90, 14, 10], [55, 94, 11, 8]], 101));
    tree.push(pad([[104, 94, 10, 7], [120, 88, 13, 9.5], [137, 94, 11, 7.5]], 100));
    tree.push(pad([[34, 104.5, 9, 6], [51, 100.5, 13, 8.5], [72, 98, 15, 10], [94, 100, 14, 9], [115, 104, 11, 7]], 111));
    s += tree.map((d) => path(d, T.t100)).join('');
    return s;
  };

  // Sangeet, Friday night: one of Jaisalmer fort's round bastions, close, under the moon of 4 February 2028, a waxing
  // gibbous about 63 % lit with the lit limb on the right (toward the set sun, below the horizon). The moon stands to
  // the left, so the drum is lit on its left and dark on its right; the curtain wall runs off behind it in half-shade.
  // The drum reads as round
  // from its batter, the parapet's arc seen from below and merlons that narrow as they turn away.
  PE.vignette.sangeet = () => {
    const w = PE.VW, h = PE.VH;
    let s = path(`M0 0 H${w} V${h} H0 Z`, T.t100);
    const mx = 40, my = 46, mr = 16, k = 0.63, mb = mr * (2 * k - 1);
    s += path(`M${mx} ${my - mr} A${mr} ${mr} 0 0 1 ${mx} ${my + mr} A${f(mb)} ${mr} 0 0 1 ${mx} ${my - mr} Z`, T.p);
    const merlonsFlat = (x0, x1, y, mh, mw, gap) => {
      let d = '';
      for (let xx = x0; xx + mw <= x1 + 0.01; xx += mw + gap)
        d += `M${f(xx)} ${f(y)} V${f(y - mh + 2)} Q${f(xx)} ${f(y - mh)} ${f(xx + mw / 2)} ${f(y - mh)} Q${f(xx + mw)} ${f(y - mh)} ${f(xx + mw)} ${f(y - mh + 2)} V${f(y)} Z `;
      return d;
    };
    // the curtain wall behind, in half-shade, running off both ways; its merlons reach the drum's parapet, so the dark
    // side of the drum is set against the wall and never against the night sky
    s += path(`M0 124 H${w} V206 H0 Z ` + merlonsFlat(-3, w + 6, 124, 6, 6, 5), T.t55);
    // the drum
    const cx = 104, bw = 76, top = 110, base = 204, hw = bw / 2, bat = 7, sag = 5, ph = 8, pr = 3;
    const arc = (y0, ext, u0 = -1, u1 = 1) => {
      const pts = [];
      for (let i = 0; i <= 24; i++) { const u = u0 + ((u1 - u0) * i) / 24; pts.push([cx + u * (hw + ext), y0 + sag * (1 - Math.sqrt(Math.max(0, 1 - u * u)))]); }
      return pts;
    };
    const split = 0.28;                                                 // the terminator, right of centre
    s += path(poly([...arc(top + ph, 0), [cx + hw + bat, base], [cx - hw - bat, base]]), T.t100);
    s += path(poly([...arc(top + ph, 0, -1, split), [cx + split * (hw + bat), base], [cx - hw - bat, base]]), T.t25);
    // the parapet: a lit band on corbels, and merlons round the front half of the drum
    let par = poly([...arc(top, pr), ...arc(top + ph, pr).reverse()]);
    const n = 7;
    for (let i = 0; i < n; i++) {
      const th = (-0.86 + (1.72 * i) / (n - 1)) * (Math.PI / 2), c = Math.cos(th);
      const xm = cx + (hw + pr) * Math.sin(th), mw = Math.max(3, 9 * c), y0 = top + sag * (1 - c) + 0.6;
      par += ` M${f(xm - mw / 2)} ${f(y0)} V${f(y0 - 5)} Q${f(xm - mw / 2)} ${f(y0 - 9)} ${f(xm)} ${f(y0 - 9.5)} Q${f(xm + mw / 2)} ${f(y0 - 9)} ${f(xm + mw / 2)} ${f(y0 - 5)} V${f(y0)} Z`;
    }
    s += path(par, T.t25);
    // the shadow of the parapet's overhang on the drum
    s += path(poly([...arc(top + ph, pr - 1, -1, split), ...arc(top + ph + 4, 0, -1, split).reverse()]), T.t55);
    // the rock it stands on: a broken edge, a few faces catching the moon on the left
    s += path(`M0 201 L 14 198 L 26 201 L 40 199 L 58 203 L 72 201 L 90 205 L 108 203 L 124 206 L 140 202 L 152 203 L ${w} 200 V${h} H0 Z`, T.t100);
    s += path('M0 207 L 12 203 L 24 206 L 16 213 L 0 216 Z M30 205 L 44 202 L 54 206 L 46 211 L 34 212 Z M8 222 L 22 218 L 30 221 L 20 226 Z', T.t55);
    return s;
  };

  // Wedding, Saturday at sunset: Sam's dunes and the camp. A flat 25 % sky (the postmark's words sit on it), a low paper
  // sun half behind the far dune, the near dune against the light and four tents catching the last of it.
  PE.vignette.wedding = () => {
    const w = PE.VW, h = PE.VH;
    let s = path(`M0 0 H${w} V${h} H0 Z`, T.t25);
    s += `<circle cx="140" cy="196" r="13" fill="${T.p}"/>`;
    s += path(`M0 193 C 22 189 44 188 66 191 C 92 195 112 197 128 196 C 140 195 152 193 ${w} 192 V${h} H0 Z`, T.t55);
    const nearD = `M0 209 C 16 205 32 202 48 202 C 70 202 92 207 116 213 C 134 217 150 219 ${w} 220 V${h} H0 Z`;
    s += path(nearD, T.t100);
    // the near crest, sampled from the same curve, to stand the tents on it
    const crest = (x) => {   // cubic segments of nearD, solved for y at x by bisection
      const segs = [[[0, 209], [16, 205], [32, 202], [48, 202]], [[48, 202], [70, 202], [92, 207], [116, 213]], [[116, 213], [134, 217], [150, 219], [w, 220]]];
      for (const [p0, p1, p2, p3] of segs) {
        if (x < p0[0] || x > p3[0]) continue;
        let lo = 0, hi = 1;
        const bx = (t) => (1 - t) ** 3 * p0[0] + 3 * (1 - t) ** 2 * t * p1[0] + 3 * (1 - t) * t * t * p2[0] + t ** 3 * p3[0];
        for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (bx(m) < x) lo = m; else hi = m; }
        const t = (lo + hi) / 2;
        return (1 - t) ** 3 * p0[1] + 3 * (1 - t) ** 2 * t * p1[1] + 3 * (1 - t) * t * t * p2[1] + t ** 3 * p3[1];
      }
      return 220;
    };
    const tent = (x0) => {                       // a ridge tent seen end-on: canvas front, the side in shade, the door
      const tw = 16, th = 12, depth = 5, base = Math.max(crest(x0), crest(x0 + tw + depth)) + 1.4;
      const front = poly([[x0, base], [x0 + tw / 2, base - th], [x0 + tw, base]]);
      const side = poly([[x0 + tw, base], [x0 + tw / 2, base - th], [x0 + tw / 2 + depth, base - th + 1.2], [x0 + tw + depth, base - 0.4]]);
      const door = poly([[x0 + tw / 2 - 2.6, base], [x0 + tw / 2, base - 7.5], [x0 + tw / 2 + 2.6, base]]);
      return path(side, T.t55) + path(front, T.p) + path(door, T.t100);
    };
    for (const x0 of [8, 32, 56, 80]) s += tent(x0);
    return s;
  };

  // Brunch, Sunday morning: a dromedary couched on the sand, facing left, its folded saddle-cloth over the hump. The
  // forelegs fold under with the knee pad forward, the hind leg folds with the hock behind, the neck rises from a low
  // base in front of the hump, and the head is held level.
  PE.vignette.brunch = () => {
    let s = '';
    s += path('M0 160 C 36 152 84 150 120 156 C 140 159 154 160 164 158 V228 H0 Z', T.t25);
    s += path('M0 214 C 50 208 112 209 164 216 V228 H0 Z', T.t55);
    s += path('M38 201 C 70 205.5 126 206 162 201 C 150 208.5 80 209.5 38 205 Z', T.t55);
    const camel = 'M44 202 C 41 202 39 199 40 196 C 41 192 45 189 50 188 C 51 184 51 180 50 176 ' +
      'C 44 170 37 162 33 152 C 29 143 28 133 29 125 C 26 122 20 121 14 120 C 10 120 7 118 6 115 ' +
      'C 5 112 6 108 9 106 C 14 103 22 100 30 99 C 34 98 38 98 41 99 C 42 96 44 94 46 95 C 47 96 46 99 45 101 ' +
      'C 47 112 50 124 55 134 C 59 142 63 147 69 149 C 74 147 78 142 84 136 C 90 128 98 124 106 124 ' +
      'C 114 124 120 129 125 136 C 130 143 134 149 140 152 C 147 155 152 161 154 168 C 156 176 156 184 154 190 ' +
      'C 158 193 159 198 156 201 C 155 202 153 202 151 202 Z ' +
      'M149 157 C 156 161 159 170 158.5 184 L 155.5 184 C 155.5 172 153.5 165 147.5 160 Z';
    s += path(camel, T.t100);
    // the saddle-cloth thrown over the hump: it follows the hump 1.5 px proud of its line, hangs square on the flank,
    // and ends in a border band and a row of tassels
    s += path('M77 147 C 80 140 86 131 95 126 C 101 122.8 111 122.8 117 126 C 125 130.5 131 139 134.5 147.5 L 135 181 L 77 181 Z', T.t55);
    s += path('M77 174 H135 V180 H77 Z M80.5 147 C 83 141 88 133.5 96 129 C 101.5 126.2 110.5 126.2 116 129 C 123 133 128 140.5 131 147 L 131 150 C 127.5 143 122.5 136.5 115.5 132.5 C 110.5 129.8 101.5 129.8 96.5 132.5 C 89.5 136.5 84.5 143 80.5 150 Z', T.t25);
    let tassels = '';
    for (let x = 79; x <= 133; x += 6.75) tassels += `M${f(x - 1.7)} 180 L ${f(x)} 186.5 L ${f(x + 1.7)} 180 Z `;
    s += path(tassels, T.t25);
    return s;
  };

  // ---------------------------------------------------------------- line engraving (the save-the-date)
  // Variable-width lines: each centreline is sampled, each sample gets a width from the tone (0 = no ink), and every
  // run of ink becomes a ribbon whose ends taper as a burin's cut enters and leaves the plate (unless the run is cut
  // by the picture's edge). Lines sit on a 10 px pitch and are 3 px at the lightest, 6 px at the darkest.
  const W_OF = (tone) => (tone < 0.18 ? 0 : 3 + 3 * clamp01((tone - 0.18) / 0.82));
  PE.ribbons = function (pts, { taper = 10, edge = () => false } = {}) {
    let out = '', run = [];
    const flush = () => {
      if (run.length >= 2) {
        const L = [0];
        for (let i = 1; i < run.length; i++) L.push(L[i - 1] + Math.hypot(run[i].x - run[i - 1].x, run[i].y - run[i - 1].y));
        const tot = L[L.length - 1];
        if (tot >= 8) {
          const cutA = edge(run[0]), cutB = edge(run[run.length - 1]);
          const left = [], right = [];
          for (let i = 0; i < run.length; i++) {
            const a = run[Math.max(0, i - 1)], b = run[Math.min(run.length - 1, i + 1)], p = run[i];
            let tx = b.x - a.x, ty = b.y - a.y; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
            const ka = cutA ? 1 : clamp01(L[i] / taper), kb = cutB ? 1 : clamp01((tot - L[i]) / taper);
            const k = Math.min(ka, kb), hw = (p.w * (0.12 + 0.88 * Math.sqrt(k))) / 2;
            left.push(`${f(p.x - ty * hw)} ${f(p.y + tx * hw)}`); right.push(`${f(p.x + ty * hw)} ${f(p.y - tx * hw)}`);
          }
          out += `M${left.join(' L')} L${right.reverse().join(' L')} Z `;
        }
      }
      run = [];
    };
    for (const p of pts) { if (p.w > 0) run.push(p); else flush(); }
    flush();
    return out;
  };

  // The dunes at Sam, engraved (the save-the-date's picture, local coordinates w x h). A ruled sky darkening upward and a
  // low paper sun on the left (west); two ranges of dunes behind, their slopes turned away from the sun (falling to
  // the right) hatched along their contours with lines that swell into the shade, the steepest slip faces
  // given a crisp brink; in front, a broad sunlit slope left as paper but for its crest lines and a few wind ripples, which is
  // where the cancel and its bars fall. `clear` lists boxes that take no ink (under the postmark's words and bars).
  // Returns { lines, cross } as path data (cross is empty: at a 10 px pitch the slip faces read darker with swelling
  // lines alone, and cross-hatching cut along a soft edge looked like fir trees).
  PE.engraving = function (w = 510, h = 630, o = {}) {
    const sun = o.sun || { x: 116, y: 238, r: 30 };
    const clear = o.clear || [];
    const inClear = (x, y) => clear.some((z) => x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1);
    const step = 2;
    const dune = (x, c, hgt, wl, wr, p = 1.25) => hgt * Math.exp(-Math.pow(Math.abs(x - c) / (x < c ? wl : wr), p));
    const ridgeA = (x) => 266 - dune(x, 70, 10, 70, 44, 2) - dune(x, 330, 14, 120, 60, 2) - dune(x, 470, 9, 70, 46, 2);
    const ridgeB = (x) => 358 - dune(x, 232, 72, 200, 54, 1.3) - dune(x, 438, 20, 84, 38, 1.4);
    const ridgeC = (x) => 436 - dune(x, 150, 12, 170, 150, 1.6) - dune(x, 440, 8, 140, 90, 1.6);
    const slope = (fn, x) => (fn(x + 1.5) - fn(x - 1.5)) / 3;
    const edge = (p) => p.x <= step || p.x >= w - step || p.y <= step || p.y >= h - step;
    const xs = []; for (let x = 0; x <= w; x += step) xs.push(x);
    const ink = (x, y, tone) => (inClear(x, y) ? 0 : W_OF(tone));
    const ramp = (v, a, b) => clamp01((v - a) / (b - a));
    // shade: a slope falling to the right is turned from the sun. Each line under a crest swells where the crest above it
    // falls away, most at the crest and less with depth, so the shade hugs the lee side of every peak (the slip face)
    // and fades down the dune; the slope is averaged over 40 px so the shade has no hard vertical edge.
    const lee = (crest, x, k) => { let m = 0; for (let u = -20; u <= 20; u += 4) m += slope(crest, x + u); return clamp01(k * (m / 11) - 0.04); };
    const shadeOf = (crest, k, depth) => (x, y) => lee(crest, x, k) * Math.exp(-Math.max(0, y - crest(x)) / depth);
    const shadeA = shadeOf(ridgeA, 2.2, 40), shadeB = shadeOf(ridgeB, 1.9, 95);
    const edgeLand = edge;
    let lines = '', cross = '';

    // the sky: rules 5 px at the top thinning to 3 px at the horizon, stopping clear of the sun and the far crest
    for (let y = 6; y < 266; y += 10) {
      const pts = xs.map((x) => {
        const inSun = Math.hypot(x - sun.x, y - sun.y) < sun.r + 4.5;
        const above = y < ridgeA(x) - 5;
        const tone = 0.2 + 0.56 * Math.pow(Math.max(0, 1 - y / 250), 1.1);
        return { x, y, w: !inSun && above ? ink(x, y, tone) : 0 };
      });
      lines += PE.ribbons(pts, { edge });
    }
    // each range: contour lines under its crest every 10 px, hidden by the range in front; the crest and the next two
    // lines are thin form lines, and below them only the slip faces carry ink
    const band = (crest, front, dMax, shade) => {
      for (let d = 0; d < dMax; d += 10) {
        const pts = xs.map((x) => {
          const y = crest(x) + d;
          const hidden = (front && y > front(x) - 3.5) || y > h - 2;
          const form = Math.max(0, 0.27 - 0.035 * (d / 10));
          return { x, y, w: hidden ? 0 : ink(x, y, Math.max(form, shade(x, y))) };
        });
        lines += PE.ribbons(pts, { edge: edgeLand });
      }
    };
    band(ridgeA, ridgeB, 130, shadeA);
    band(ridgeB, ridgeC, 150, shadeB);
    // the sunlit slope in front: its crest and two form lines only
    for (let d = 0; d <= 20; d += 10) {
      const pts = xs.map((x) => { const y = ridgeC(x) + d; return { x, y, w: ink(x, y, 0.27 - 0.035 * (d / 10)) }; });
      lines += PE.ribbons(pts, { edge });
    }
    // wind ripples near the foot: three long, gently wavy rows 14 px apart, each broken twice where the wind scoured it
    const rnd = C.rng(PE.SEED + 3);
    [588, 602, 616].forEach((y0, i) => {
      const ph = rnd() * 6.28, g1 = 120 + rnd() * 80 + i * 26, g2 = 330 + rnd() * 70 - i * 18;
      const pts = xs.map((x) => {
        const y = y0 + 2.4 * Math.sin(x / 31 + ph) + 0.8 * Math.sin(x / 11 + ph * 1.7);
        const gap = Math.abs(x - g1) < 9 + 3 * i || Math.abs(x - g2) < 12;
        return { x, y, w: gap ? 0 : ink(x, y, 0.22) };
      });
      lines += PE.ribbons(pts, { edge, taper: 14 });
    });
    return { lines, cross, ridges: { A: ridgeA, B: ridgeB, C: ridgeC }, sun };
  };

  // ---------------------------------------------------------------- postmark and killer bars
  // Five wavy bars on an 11 px pitch, 3 px wide, waves in step: 6 px crest to trough on a 40 px wavelength.
  PE.killerBars = function ({ x, y, len, n = 5, pitch = 11, amp = 3, wl = 40, phase = 0, step = 2 }) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const yc = y + (i - (n - 1) / 2) * pitch;
      let d = '';
      for (let t = 0; t <= len + 0.01; t += step) d += `${t ? ' L' : 'M'}${f(x + t)} ${f(yc + amp * Math.sin((2 * Math.PI * t) / wl + phase))}`;
      out.push(d);
    }
    return out;
  };

  // The double ring in violet-black at 85 %: outer 260 px across (4 px), inner 236 px (3 px). Starved ink is a seeded
  // speckle of voids, heavier where the strike was lighter, plus a fixed second impression 1.2 px off (the die
  // rocked as it struck). Ink lands only on paper: `clip` is the stamp paper's path (its holes stay clean).
  PE.postmark = function ({ cx, cy, id = 'pm', clip, seed = PE.SEED, bars = null, light = -2.2 }) {
    const rnd = C.rng(seed + 7);
    const Ro = 130, Ri = 118;
    const ring = (r, wdt) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${r}" fill="none" stroke-width="${wdt}"/>`;
    let voids = '';
    const speck = (r, wdt, n) => {
      for (let i = 0; i < n; i++) {
        const a = rnd() * Math.PI * 2;
        const weak = 0.5 + 0.5 * Math.cos(a - light);           // 1 where the strike was lightest
        if (rnd() > 0.25 + 0.75 * weak) continue;
        const rr = r + (rnd() - 0.5) * wdt * 1.1, sz = 0.5 + rnd() * (0.5 + 0.9 * weak);
        voids += `<circle cx="${f(cx + rr * Math.cos(a))}" cy="${f(cy + rr * Math.sin(a))}" r="${f(sz)}"/>`;
      }
    };
    speck(Ro, PE.LW.ring, 230); speck(Ri, PE.LW.innerRing, 200);
    let barsSvg = '';
    if (bars) {
      for (const d of PE.killerBars(bars)) barsSvg += `<path d="${d}" fill="none" stroke-width="${PE.LW.bar}" stroke-linecap="butt"/>`;
      // the bars starve too, along their length
      for (let i = 0; i < 160; i++) {
        const t = rnd() * bars.len, k = Math.floor(rnd() * 5), yc = bars.y + (k - 2) * 11;
        const yy = yc + 3 * Math.sin((2 * Math.PI * t) / 40) + (rnd() - 0.5) * 3;
        voids += `<circle cx="${f(bars.x + t)}" cy="${f(yy)}" r="${f(0.6 + rnd() * 1.2)}"/>`;
      }
    }
    const strike = ring(Ro, PE.LW.ring) + ring(Ri, PE.LW.innerRing) + barsSvg;
    const defs = `<defs>` +
      (clip ? `<clipPath id="${id}-paper"><path d="${clip}" clip-rule="evenodd"/></clipPath>` : '') +
      `<mask id="${id}-starve" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920">` +
      `<rect width="1080" height="1920" fill="#fff"/><g fill="#000">${voids}</g></mask></defs>`;
    return defs + `<g ${clip ? `clip-path="url(#${id}-paper)"` : ''}><g mask="url(#${id}-starve)" stroke="${PE.col.postmark}">` +
      `<g opacity="0.85">${strike}</g>` +
      `<g opacity="0.16">${C.misregister(strike, 1.2, 0.8)}</g></g></g>`;
  };

  g.PE = PE;
})(typeof window !== 'undefined' ? window : globalThis);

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
  // the postmark die, one for both cards: the outer ring 272 px across, the inner 248 (6 px inside it, as the slate's
  // 260 / 236 die, grown so that on the strip the inner ring crosses the hole columns at an angle instead of riding them)
  PE.RING = { outer: 272, inner: 248 };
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
  // The dunes at Sam cut as a line engraver would, never finer than a 10 px pitch (a phone or the film would turn
  // anything finer to grey or shimmer). The sun is low on the left (west), so every dune is lit on its left:
  //   - the sky: machine-ruled lines, 3 px on a 14-16 px pitch, in the upper third only (the lower sky is paper), cut
  //     square on the sun's disc;
  //   - each dune a body with a drawn brink running down from its summit. Right of the brink, the slip face is in shade:
  //     straight diagonals at 45 deg on a 10 px pitch, clipped to the face so that every line starts on the brink,
  //     swelling from 3 px under the summit to 6 px at the foot of the face. Left of it, the lit windward side carries
  //     contour lines that wrap the body: each is a blend of the skyline and a level line at the dune's foot, so they
  //     bunch toward the flank and open over the crown;
  //   - the near slope, sunlit, where the cancel lands: two form lines under its skyline that fade out into the light,
  //     and short, staggered ripple marks (15-40 px), never long rows, so nothing reads as water.
  // `clear` boxes (picture coordinates) take no ink, for the cancel's words and bars; a ripple mark that would touch one
  // is left out whole rather than cut. Returns { svg }, drawn in picture coordinates (translate the group to the
  // picture's top left and fill it with the ink), plus the geometry. Laid out on 456 x 565 and scaled to w x h.
  const mono = (P) => {                       // monotone cubic through [x, y] points (x rising): no overshoot
    const n = P.length, xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
      const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
      if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
    }
    return (x) => {
      if (x <= xs[0]) return ys[0] + m[0] * (x - xs[0]);
      if (x >= xs[n - 1]) return ys[n - 1] + m[n - 1] * (x - xs[n - 1]);
      let i = 0; while (x > xs[i + 1]) i++;
      const hh = xs[i + 1] - xs[i], t = (x - xs[i]) / hh, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * hh * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * hh * m[i + 1];
    };
  };
  // a ribbon along a polyline of {x, y, w}: square ends, or tapered over tapA / tapB px where a burin enters or leaves
  const rib = (pts, { tapA = 0, tapB = 0 } = {}) => {
    if (pts.length < 2) return '';
    const L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    const tot = L[L.length - 1], left = [], right = [];
    if (tot < 4) return '';
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], p = pts[i];
      let tx = b.x - a.x, ty = b.y - a.y; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      let k = 1;
      if (tapA) k = Math.min(k, clamp01(L[i] / tapA));
      if (tapB) k = Math.min(k, clamp01((tot - L[i]) / tapB));
      const hw = (p.w * (0.2 + 0.8 * Math.sqrt(k))) / 2;
      left.push(`${f(p.x - ty * hw)} ${f(p.y + tx * hw)}`); right.push(`${f(p.x + ty * hw)} ${f(p.y - tx * hw)}`);
    }
    return `M${left.join(' L')} L${right.reverse().join(' L')} Z `;
  };
  const polyD = (pts) => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L') + ' Z';

  PE.engraving = function (w = 456, h = 565, o = {}) {
    const id = o.id || 'eng', kx = w / 456, ky = h / 565;
    const S = (pts) => pts.map(([x, y]) => [x * kx, y * ky]);
    const sun = o.sun || { x: 110 * kx, y: 120 * ky, r: 30 };
    const clear = o.clear || [];
    const touchesClear = (x0, y0, x1, y1, m) => clear.some((z) => x1 > z.x0 - m && x0 < z.x1 + m && y1 > z.y0 - m && y0 < z.y1 + m);
    const rnd = C.rng(o.seed || PE.SEED + 3);
    const BOT = h + 14, L0 = -14, R0 = w + 14;
    let defs = '', svg = '';
    const clip = (name, d) => { defs += `<clipPath id="${id}-${name}"><path d="${d}"/></clipPath>`; return `clip-path="url(#${id}-${name})"`; };
    const along = (fn, x0, x1, step = 2) => { const a = []; for (let x = x0; x < x1; x += step) a.push([x, fn(x)]); a.push([x1, fn(x1)]); return a; };

    // ---- the dunes, far to near. wind: the lit skyline up to the summit; lee: the shaded skyline down from it;
    // brink: the crest line from the summit down the body; foot: the level the contour lines flatten toward
    const D = (layer, wind, lee, brink, foot, contours) => {
      const W = S(wind), Lz = S(lee), B = S(brink);
      return { layer, W, Lz, B, wind: mono(W), lee: mono(Lz), brink: B, foot: foot * ky, contours, top: B[0] };
    };
    const dunes = [
      // the far range on the horizon: low dunes with small faces
      D(0, [[-30, 241], [20, 236], [52, 226], [76, 217]], [[76, 217], [92, 227], [110, 236], [140, 242]],
        [[76, 217], [83, 229], [90, 244]], 246, [0.45]),
      D(0, [[90, 244], [150, 237], [205, 225], [248, 209]], [[248, 209], [266, 221], [288, 234], [318, 243]],
        [[248, 209], [257, 224], [266, 246]], 248, [0.3, 0.62]),
      D(0, [[296, 245], [344, 237], [382, 226], [406, 219]], [[406, 219], [424, 229], [446, 238], [490, 245]],
        [[406, 219], [413, 232], [420, 248]], 249, [0.45]),
      // a second dune behind the main one, on the right
      D(1, [[236, 304], [292, 284], [346, 262], [386, 245]], [[386, 245], [410, 255], [438, 271], [490, 297]],
        [[386, 245], [393, 266], [401, 290], [409, 318]], 318, [0.2, 0.42, 0.66]),
      // the main dune
      D(2, [[-30, 334], [36, 321], [92, 302], [140, 278], [178, 255]], [[178, 255], [206, 267], [244, 291], [286, 322], [334, 350], [390, 368]],
        [[178, 255], [185, 281], [193, 309], [201, 338], [208, 372]], 376, [0.12, 0.26, 0.41, 0.57, 0.74]),
    ];
    // the near slope, rising to the right toward a brink beyond the picture
    const nearPts = S([[-30, 386], [70, 379], [170, 369], [270, 358], [370, 345], [490, 326]]);
    const near = mono(nearPts);
    const layerTop = (k) => (x) => {
      let y = BOT;
      for (const d of dunes) if (d.layer === k && x >= d.W[0][0] && x <= d.Lz[d.Lz.length - 1][0]) y = Math.min(y, x <= d.top[0] ? d.wind(x) : d.lee(x));
      return y;
    };
    const tops = [0, 1, 2].map(layerTop);
    const nearerTop = (k) => (x) => Math.min(near(x), ...[0, 1, 2].filter((j) => j > k).map((j) => tops[j](x)));
    const visD = (k) => { const t = nearerTop(k); return polyD([[L0, -20], [R0, -20], ...along(t, L0, R0, 3).reverse()]); };

    // ---- the sky: ruled lines in the upper third, cut square on the sun's disc
    const skyEnd = h / 3;
    let rules = '';
    for (let y = 6 * ky, i = 0; y <= skyEnd; i++) {
      rules += `M${L0} ${f(y - 1.5)} H${R0} V${f(y + 1.5)} H${L0} Z `;
      y += 14 + 2 * clamp01(y / skyEnd);
    }
    const sunD = `M${f(sun.x + sun.r)} ${f(sun.y)} A${sun.r} ${sun.r} 0 1 0 ${f(sun.x - sun.r)} ${f(sun.y)} A${sun.r} ${sun.r} 0 1 0 ${f(sun.x + sun.r)} ${f(sun.y)} Z`;
    defs += `<clipPath id="${id}-sky"><path clip-rule="evenodd" d="M${L0} -20 H${R0} V${f(skyEnd + 4)} H${L0} Z ${sunD}"/></clipPath>`;
    svg += `<path clip-path="url(#${id}-sky)" d="${rules}"/>`;

    // ---- each dune: wrapping contours on the lit side, clipped hatching on the face, then its skyline and brink
    const LW = { line: 3, brink: 3.5 };
    dunes.forEach((d, n) => {
      const vis = clip(`v${n}`, visD(d.layer));
      const sx0 = d.W[0][0], sx1 = d.Lz[d.Lz.length - 1][0], top = d.top, bEnd = d.B[d.B.length - 1];
      const bx = mono(d.B.map(([x, y]) => [y, x]));      // the brink as x(y)
      // the lit side: left of the brink, under the windward skyline
      const litPoly = [...along(d.wind, sx0, top[0]), ...d.B.slice(1), [bEnd[0], BOT], [sx0, BOT]];
      const facePoly = [[top[0], top[1]], ...along(d.lee, top[0], sx1).slice(1), [sx1, BOT], [bEnd[0], BOT], ...d.B.slice(1).reverse()];
      let lit = '';
      d.contours.forEach((t, i) => {
        const pts = [];
        for (let x = sx0; x <= top[0] + 30; x += 2) {
          const y = d.wind(Math.min(x, top[0])) + t * (d.foot - d.wind(Math.min(x, top[0])));
          // swell a little toward the brink, where the body turns from the light
          const near = clamp01(1 - (bx(y) - x) / 60);
          pts.push({ x, y, w: LW.line + 0.9 * near });
        }
        lit += rib(pts, { tapA: sx0 > -10 ? 16 : 0 });
      });
      // the face: "/" diagonals at 45 deg, 10 px apart, each swelling with its depth below the summit
      const depth = (y) => clamp01((y - top[1]) / Math.max(30, d.foot - top[1]));
      let face = '';
      const c = Math.SQRT1_2;
      const fx0 = Math.min(...facePoly.map((p) => p[0])), fx1 = Math.max(...facePoly.map((p) => p[0]));
      const fy0 = top[1], fy1 = Math.min(BOT, d.foot + 40);
      for (let s = fx0 + fy0 - 4; s <= fx1 + fy1 + 10; s += 10 * Math.SQRT2) {   // lines x + y = s
        const pts = [];
        for (let y = fy1; y >= fy0 - 2; y -= 2 * c) pts.push({ x: s - y, y, w: 3 + 3 * depth(y) });
        face += rib(pts);
      }
      svg += `<g ${vis}><g ${clip(`l${n}`, polyD(litPoly))}><path d="${lit}"/></g><g ${clip(`f${n}`, polyD(facePoly))}><path d="${face}"/></g>`;
      // skyline: the lit side tapers in from the left (unless the picture cuts it), the lee side runs on behind
      const skyW = along(d.wind, sx0, top[0]).map(([x, y]) => ({ x, y, w: LW.line }));
      const skyL = along(d.lee, top[0], sx1).map(([x, y]) => ({ x, y, w: LW.line }));
      const brinkPts = []; for (let y = top[1]; y <= bEnd[1]; y += 2) brinkPts.push({ x: bx(y), y, w: LW.brink });
      svg += `<path d="${rib(skyW, { tapA: sx0 > -10 ? 18 : 0 })}${rib(skyL)}${rib(brinkPts, { tapB: 26 })}"/></g>`;
    });

    // ---- the near slope: its skyline, two form lines fading out into the light, and the ripple marks
    let nearInk = '';
    nearInk += rib(along(near, L0, R0).map(([x, y]) => ({ x, y, w: LW.line })));
    [[10, 250], [21, 170]].forEach(([dy, xEnd]) => {
      const pts = along((x) => near(x) + dy * ky + 0.012 * x, L0, xEnd * kx).map(([x, y]) => ({ x, y, w: LW.line }));
      nearInk += rib(pts, { tapB: 60 });
    });
    // ripples: staggered rows following the slope, marks 15-40 px with 14-36 px gaps, sparser toward the light (right)
    let ripples = '';
    for (let row = 0, dy = 34 * ky; ; row++, dy += (13 + 3 * rnd()) * ky) {
      let x = L0 + (row % 2 ? 18 : 0) + rnd() * 20;
      let any = false;
      while (x < R0) {
        const len = 15 + rnd() * 25, gap = 14 + rnd() * 22;
        const y0 = near(x) + dy, y1 = near(x + len) + dy;
        if (y0 < BOT - 4) any = true;
        const light = clamp01((x - 120 * kx) / (320 * kx));            // fewer marks toward the sunlit right
        const keep = rnd() > 0.15 + 0.5 * light;
        if (keep && y0 < h - 4 && y1 < h - 4 && !touchesClear(x, Math.min(y0, y1) - 3, x + len, Math.max(y0, y1) + 3, 8)) {
          const sag = 2 + rnd() * 1.6, pts = [];
          for (let t = 0; t <= 1.0001; t += 0.125) {
            const xx = x + t * len;
            pts.push({ x: xx, y: near(xx) + dy - sag * 4 * t * (1 - t), w: LW.line });
          }
          ripples += rib(pts, { tapA: 6, tapB: 6 });
        }
        x += len + gap;
      }
      if (!any) break;
    }
    svg += `<path d="${nearInk}${ripples}"/>`;

    // the clear boxes: no ink under the cancel's words and bars
    if (clear.length) {
      defs += `<mask id="${id}-clear" maskUnits="userSpaceOnUse" x="${L0}" y="-20" width="${R0 - L0}" height="${BOT + 20}">` +
        `<rect x="${L0}" y="-20" width="${R0 - L0}" height="${BOT + 20}" fill="#fff"/>` +
        clear.map((z) => `<rect x="${f(z.x0)}" y="${f(z.y0)}" width="${f(z.x1 - z.x0)}" height="${f(z.y1 - z.y0)}" fill="#000"/>`).join('') + `</mask>`;
      svg = `<g mask="url(#${id}-clear)">${svg}</g>`;
    }
    return { svg: `<defs>${defs}</defs>${svg}`, sun, near, dunes };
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

  // The double ring in violet-black at 85 %: outer 272 px across (4 px), inner 248 px (3 px). Starved ink is a seeded
  // speckle of voids, heavier where the strike was lighter, plus a fixed second impression 1.2 px off (the die
  // rocked as it struck). Ink lands only on paper: `clip` is the stamp paper's path (its holes stay clean).
  PE.postmark = function ({ cx, cy, id = 'pm', clip, seed = PE.SEED, bars = null, light = -2.2 }) {
    const rnd = C.rng(seed + 7);
    const Ro = PE.RING.outer / 2, Ri = PE.RING.inner / 2;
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

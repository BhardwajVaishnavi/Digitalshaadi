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

  // a tuft of foliage: a rounded crown notched along its top, and an underside that hangs in a fringe of drooping
  // twig ends (rounded points 7-9 px apart, each 4-11 px long), smoothed as quadratic curves through the midpoints so no
  // point or notch is finer than 4 px
  const tuft = (cx, cy, rx, ry, rnd) => {
    const v = [];
    // the top, from the right round to the left, a notch every second vertex; the notches vary in depth and the inner
    // vertices shift by up to a third of a step, so no two tufts share one even scallop
    const nt = Math.max(6, 2 * Math.round((Math.PI * (rx + ry)) / 2 / 12));
    for (let i = 0; i <= nt; i++) {
      const j = i > 0 && i < nt ? (rnd() - 0.5) * (2 / 3) : 0;
      const a = -((i + j) / nt) * Math.PI, k = i % 2 ? 0.72 + 0.16 * rnd() : 0.94 + 0.16 * rnd();
      v.push([cx + rx * Math.cos(a) * k, cy + ry * Math.sin(a) * k]);
    }
    // the underside, from the left back to the right: drooping ends with notches between them
    const m = Math.max(3, Math.round((2 * rx) / 8.5));
    for (let i = 0; i < m; i++) {
      const u0 = -1 + (2 * (i + 0.5)) / m, xm = cx + rx * 0.92 * u0, yb = cy + ry * 0.45 * Math.sqrt(1 - u0 * u0 * 0.8);
      v.push([xm - (rx / m) * 0.5, yb]);
      v.push([xm + (rnd() - 0.5) * 2, yb + 4 + 5 * rnd() + 2 * (1 - Math.abs(u0))]);
    }
    const n = v.length, mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const m0 = mid(v[n - 1], v[0]);
    let d = `M${f(m0[0])} ${f(m0[1])}`;
    for (let i = 0; i < n; i++) { const mm = mid(v[i], v[(i + 1) % n]); d += ` Q${f(v[i][0])} ${f(v[i][1])} ${f(mm[0])} ${f(mm[1])}`; }
    return d + ' Z';
  };
  const knob = (cx, cy, rx, ry) => `M${f(cx + rx)} ${f(cy)} A${rx} ${ry} 0 1 0 ${f(cx - rx)} ${f(cy)} A${rx} ${ry} 0 1 0 ${f(cx + rx)} ${f(cy)} Z`;

  // Mehendi, Thursday afternoon: a lopped khejri on the crest of a dune, as the Thar's khejris stand after years of
  // lopping for fodder: a thick knotted trunk leaning a little west on a flared foot, three short limbs cut back to
  // knuckles, and from them an open, rounded crown of drooping tufts (seven lobes, notched all round, no browse line),
  // the back lobes in the middle tint. Its shadow falls east (right).
  PE.vignette.mehendi = () => {
    const rnd = C.rng(PE.SEED + 11);
    let s = '';
    s += path('M0 190 C 28 181 62 173 94 172 C 122 171 146 176 164 181 V228 H0 Z', T.t25);
    s += path('M0 209 C 38 201 90 199 126 204 C 142 206 154 208 164 211 V228 H0 Z', T.t55);
    s += path('M92 173.2 C 108 172.3 128 172.9 148 175.4 C 130 178.6 108 178.8 92 177.4 Z', T.t55);
    // the back of the crown
    s += path(tuft(50, 70, 20, 15, rnd) + ' ' + tuft(100, 54, 22, 15, rnd), T.t55);
    const tree = [];
    // the trunk: flared foot, a knot at mid height, leaning west
    tree.push('M63 177.5 C 67.5 175.5 70 171 70 165.5 C 70 160.5 66 157.5 66 153 C 66 149 68 146 68 142 ' +
      'C 68 139.5 67.6 137.5 67 135.5 L 86.5 134 C 86.8 138 87.6 142 88.6 146 C 90.2 149.4 91.2 152.6 90.2 156.4 ' +
      'C 89.2 160.4 89.6 166 91.6 170 C 93.2 173.2 95.8 175.6 99.5 177.5 Z');
    // three limbs lopped back to knuckles, and the new shoots rising from them into the crown
    tree.push(limb([71, 140], [62, 128], [55, 118], 12, 10), knob(53, 115, 7.5, 6.5));
    tree.push(limb([77.5, 138], [78.6, 124], [79, 112], 11, 9), knob(79, 109, 7, 6));
    tree.push(limb([83.5, 139], [93, 128], [101, 118], 11, 9), knob(102.5, 115.5, 7, 6));
    tree.push(limb([51, 110], [46, 102], [41, 94], 5, 4), limb([80, 104], [79, 96], [78, 86], 5, 4), limb([105, 111], [110, 104], [114, 96], 5, 4));
    // the front of the crown
    tree.push(tuft(42, 94, 16, 13, rnd), tuft(66, 70, 22, 17, rnd), tuft(84, 46, 18, 13, rnd), tuft(102, 78, 21, 16, rnd),
      tuft(117, 101, 15, 12, rnd));
    s += tree.map((d) => path(d, T.t100)).join('');
    return s;
  };

  // Sangeet, Friday night: Jaisalmer fort as it is known from below, three battered round bastions standing out from
  // the curtain wall along the crest of Trikuta hill (the near one 82 px across at its foot, the far one 40 px and
  // lower), each crowned with kangura merlons taller than wide, under the moon of 4 February 2028, a waxing gibbous about 63 % lit with the lit limb on
  // the right (toward the set sun, below the horizon). The moon stands to the left, so the bastions and the hill's
  // faces are lit on their left; the hill is one dark mass rising from bottom right to top left.
  PE.vignette.sangeet = () => {
    const w = PE.VW, h = PE.VH;
    let s = path(`M0 0 H${w} V${h} H0 Z`, T.t55);
    const mx = 40, my = 42, mr = 16, k = 0.63, mb = mr * (2 * k - 1);
    s += path(`M${mx} ${my - mr} A${mr} ${mr} 0 0 1 ${mx} ${my + mr} A${f(mb)} ${mr} 0 0 1 ${mx} ${my - mr} Z`, T.p);
    // a merlon: a post with a round head, taller than wide
    const merlon = (x, y0, mw, mh) => `M${f(x - mw / 2)} ${f(y0)} V${f(y0 - mh + mw / 2)} A${f(mw / 2)} ${f(mw / 2)} 0 0 1 ${f(x + mw / 2)} ${f(y0 - mh + mw / 2)} V${f(y0)} Z `;
    const bastion = ({ cx, base, top, wb, wt, sag, mw, mh, n }) => {
      const hb = wb / 2, ht = wt / 2, split = -0.25;
      const arc = (y0, hw, u0 = -1, u1 = 1) => {
        const pts = [];
        for (let i = 0; i <= 24; i++) { const u = u0 + ((u1 - u0) * i) / 24; pts.push([cx + u * hw, y0 + sag * (1 - Math.sqrt(Math.max(0, 1 - u * u)))]); }
        return pts;
      };
      let out = path(poly([...arc(top, ht), [cx + hb, base], [cx - hb, base]]), T.t100);
      out += path(poly([...arc(top, ht, -1, split), [cx + split * hb, base], [cx - hb, base]]), T.t25);
      // the shadow under the parapet's lip, across the lit part
      out += path(poly([...arc(top + 3, ht, -1, split), ...arc(top + 7, ht, -1, split).reverse()]), T.t55);
      // merlons round the front half, narrowing as they turn away; none narrower than 4 px
      let lit = '', dark = '';
      for (let i = 0; i < n; i++) {
        const th = (-0.82 + (1.64 * i) / (n - 1)) * (Math.PI / 2), c = Math.cos(th), u = Math.sin(th);
        const pw = mw * c;
        if (pw < 4) continue;
        const d = merlon(cx + ht * u, top + sag * (1 - c) + 0.6, pw, mh);
        if (u < split) lit += d; else dark += d;
      }
      return out + path(lit, T.t25) + path(dark, T.t100);
    };
    // the curtain wall along the crest, stepping down to the right with the hill, its merlons against the sky
    const wallTop = (x) => 122 + 0.2 * x;
    let wd = `M0 ${f(wallTop(0))} L${w} ${f(wallTop(w))} V190 H0 Z `;
    for (let x = 3; x <= w; x += 9) wd += merlon(x, wallTop(x) + 0.4, 5, 8);
    s += path(wd, T.t100);
    // the bastions, far to near, each standing out from the wall and rising above it
    s += bastion({ cx: 154, base: 188, top: 140, wb: 40, wt: 31, sag: 3, mw: 5, mh: 8, n: 5 });
    s += bastion({ cx: 118, base: 180, top: 122, wb: 56, wt: 44, sag: 4, mw: 6, mh: 9, n: 7 });
    s += bastion({ cx: 60, base: 172, top: 102, wb: 82, wt: 64, sag: 5, mw: 7, mh: 11, n: 9 });
    // Trikuta hill: one mass rising from bottom right to top left; the planes of its west flank catch the moon
    s += path('M0 150 L 22 152 L 58 155 L 92 160 L 116 166 L 138 172 L 152 176 L 164 179 V228 H0 Z', T.t100);
    s += path('M0 153 L 18 154 L 30 160 L 10 196 L 0 203 Z M24 178 L 40 164 L 47 167 L 26 214 L 15 222 Z', T.t55);
    return s;
  };

  // Wedding, Saturday at sunset: Sam's dunes and the camp. The sky is the stamp's paper with the sun low on the western
  // horizon, half behind the far dunes; the far dunes in the light tint rise to card y 207-221 and carry the postmark's
  // words; the near dune comes up from card y 334, its sunlit back in the middle tint and its face in the dark, and
  // three camp tents (ridge tents, 26 px tall) stand on its back catching the last of the light.
  PE.vignette.wedding = () => {
    const w = PE.VW, h = PE.VH;
    let s = '';
    s += `<circle cx="36" cy="64" r="13" fill="${T.t55}"/>`;
    s += path('M0 76 C 14 74 26 71 38 68 C 50 65 60 63 68 62 C 72 61.6 75 62 78 63.6 C 86 68 95 70.5 106 70.6 ' +
      `C 122 70.6 138 66.6 150 64.6 C 156 63.8 160 64 ${w} 64.6 V${h} H0 Z`, T.t25);
    // the near dune: its back runs up from the left to a sharp brink; its face falls away right
    const back = [[0, 203], [30, 199], [60, 195], [86, 191.5], [100, 189.6], [108, 189]];
    s += path(`M0 203 C 30 199 64 194 90 191 C 98 190 104 189.4 108 189 C 118 194 132 200.4 146 204.6 C 154 206.6 160 207.4 ${w} 208 V${h} H0 Z`, T.t55);
    s += path(`M108 189 C 118 194 132 200.4 146 204.6 C 154 206.6 160 207.4 ${w} 208 V${h} H100.5 C 103 218 106 202 108 189 Z`, T.t100);
    const backY = (x) => {               // the back's skyline at x (piecewise linear through `back`)
      for (let i = 0; i < back.length - 1; i++) {
        const [x0, y0] = back[i], [x1, y1] = back[i + 1];
        if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
      }
      return back[back.length - 1][1];
    };
    // a ridge tent seen end-on: its canvas front lit, the sides sagging a little between the pole and the pegs, the
    // long side in shade, the door's flaps tied back
    const tent = (x0) => {
      const tw = 26, th = 26, dp = 5, base = Math.max(backY(x0), backY(x0 + tw + dp)) + 1.6, ax = x0 + tw / 2, ay = base - th;
      const front = `M${f(x0)} ${f(base)} Q${f(x0 + tw * 0.3)} ${f(base - th * 0.42)} ${f(ax)} ${f(ay)} ` +
        `Q${f(x0 + tw * 0.7)} ${f(base - th * 0.42)} ${f(x0 + tw)} ${f(base)} Z`;
      const side = poly([[x0 + tw, base], [ax, ay], [ax + dp, ay + 1.2], [x0 + tw + dp, base - 0.4]]);
      const door = poly([[ax - 5, base], [ax, base - 14], [ax + 5, base]]);
      return path(side, T.t100) + path(front, T.p) + path(door, T.t100);
    };
    for (const x0 of [6, 39, 71]) s += tent(x0);
    return s;
  };

  // Brunch, Sunday morning: a dromedary couched on the sand, facing left, saddled. The forelegs fold under with the
  // knee pad forward, the hind leg folds with the hock behind, the neck rises from a low base in front of the hump, and
  // the head is held level. On the hump a wooden saddle frame, its seat with a short front and rear pommel, over a
  // square cloth that hangs on the flank, ending in a border band and a row of tassels.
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
    // the cloth, square, hanging from under the seat down the flank, a little wider at its foot, with its border band
    // and tassels
    s += path('M86 123 L 128 123 L 131 176 L 83 176 Z', T.t55);
    s += path('M83.4 169 L 130.6 169 L 131 176 L 83 176 Z', T.t25);
    let tassels = '';
    for (let x = 86.5; x <= 128; x += 6.9) tassels += `M${f(x - 2)} 176 L ${f(x)} 183 L ${f(x + 2)} 176 Z `;
    s += path(tassels, T.t25);
    // the wooden frame: a padded seat sagging a little between a front pommel leaning forward and a rear one leaning
    // back, 4 px uprights with round heads
    s += path('M81 116.5 C 96 120.5 116 120.5 133 116.5 L 133 123 C 116 127 96 127 81 123 Z ' +
      'M83.6 118 L 87.6 118 L 85.6 104.5 L 81.6 104.5 Z M126.6 118 L 130.6 118 L 133 106.5 L 129 106.5 Z ' +
      knob(83.6, 103.5, 3.6, 3.6) + ' ' + knob(131, 105.5, 3.6, 3.6), T.t25);
    return s;
  };

  // ---------------------------------------------------------------- line engraving (the save-the-date)
  // The dunes at Sam cut as a line engraver would, never finer than a 10 px pitch (a phone or the film would turn
  // anything finer to grey or shimmer). The sun is low on the left (west), so every dune is lit on its left:
  //   - the sky: machine-ruled lines, 3 px on a 14-16 px pitch, in the upper third only (the lower sky is paper), cut
  //     square on the sun's disc;
  //   - on the horizon a long low ridge with one sharp dune in it; then two dune bodies, each a long rounded back to
  //     the west that turns over at a sharp brink, the brink curving down toward the viewer in a slow S. Right of the
  //     brink the slip face is in shade: straight diagonals at 45 deg on a 10 px pitch, clipped to the face so that
  //     every line starts on the brink, swelling from 3 px under the summit to 6 px toward the foot. Left of it, the
  //     lit back carries lines that wrap the body along the brink's curve, bunched toward it (where the body turns from
  //     the sun) and opening and straightening into the light, the outer ones lifting out early;
  //   - the near slope, sunlit, rising to the right, where the cancel lands: short staggered ripple marks (15-40 px,
  //     each a low crest), spaced and lengthened toward the viewer and thinning toward the light, never long rows, so
  //     nothing reads as water.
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

    // ---- the dunes, far to near. wind: the lit skyline (x rising) up to the summit; lee: the shaded skyline down from
    // it, steep (the slip face stands at the angle of repose, the windward side is long and low); brink: the crest
    // from the summit down toward the viewer, a slow S (y rising); mer: how far left of the brink each of the lit
    // side's lines runs; closed: a far dune's face ends at its own foot instead of running down behind nearer ground
    const D = (layer, q) => {
      const W = S(q.wind), Lz = S(q.lee), B = q.soft ? [W[W.length - 1], [W[W.length - 1][0], W[W.length - 1][1] + 1]] : S(q.brink);
      const bx = mono(B.map(([x, y]) => [y, x]));
      return { layer, W, Lz, B, bx, wind: mono(W), lee: mono(Lz), top: B[0], bEnd: B[B.length - 1], foot: q.foot * ky,
        mer: (q.mer || []).map((v) => v * kx), closed: !!q.closed, soft: !!q.soft, enter: !!q.enter, lw: q.lw || 3 };
    };
    const dunes = [
      // the far range on the horizon: a long low ridge with one sharp dune in it (a small face closed at its foot) and
      // soft humps either side
      D(0, { soft: true, foot: 233, wind: [[-30, 229], [10, 227], [40, 225]], lee: [[40, 225], [80, 229], [118, 232]] }),
      D(0, { closed: true, foot: 233, wind: [[118, 232], [160, 226], [200, 217], [232, 210], [250, 207], [258, 206]],
        lee: [[258, 206], [262, 210], [268, 217], [274, 224], [280, 229], [290, 232], [304, 233]], brink: [[258, 206], [257, 214], [255, 223], [252, 232]] }),
      D(0, { soft: true, foot: 234, wind: [[304, 233], [340, 229], [372, 224], [394, 222]], lee: [[394, 222], [430, 225], [490, 231]] }),
      // the second dune, on the right: a rounded back to the west, its face running out of the picture
      D(1, { enter: true, foot: 338, wind: [[200, 318], [240, 302], [284, 284], [326, 268], [364, 255], [390, 248], [404, 246]],
        lee: [[404, 246], [411, 251], [421, 261], [433, 274], [446, 289], [462, 304], [490, 320]],
        brink: [[404, 246], [403, 262], [400, 278], [395, 294], [388, 310], [379, 326], [369, 342]],
        mer: [14, 31, 52, 78, 110, 150, 196] }),
      // the main dune, on the left: the long back rounds over into a sharp brink that curves down toward the viewer
      D(2, { foot: 380, wind: [[-30, 350], [20, 322], [70, 297], [110, 279], [140, 267], [160, 262]],
        lee: [[160, 262], [168, 268], [180, 280], [196, 298], [214, 318], [236, 338], [262, 354], [300, 368]],
        brink: [[160, 262], [159, 281], [155, 301], [148, 321], [139, 341], [128, 361], [115, 382]],
        mer: [14, 31, 52, 78, 110, 150, 196] }),
    ];
    // the near slope, rising to the right toward a brink beyond the picture: the ground the cancel lands on
    const nearPts = S([[-30, 400], [40, 394], [110, 385], [180, 374], [250, 361], [320, 347], [390, 332], [490, 312]]);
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
    for (let y = 6 * ky; y <= skyEnd;) {
      rules += `M${L0} ${f(y - 1.5)} H${R0} V${f(y + 1.5)} H${L0} Z `;
      y += 14 + 2 * clamp01(y / skyEnd);
    }
    const sunD = `M${f(sun.x + sun.r)} ${f(sun.y)} A${sun.r} ${sun.r} 0 1 0 ${f(sun.x - sun.r)} ${f(sun.y)} A${sun.r} ${sun.r} 0 1 0 ${f(sun.x + sun.r)} ${f(sun.y)} Z`;
    defs += `<clipPath id="${id}-sky"><path clip-rule="evenodd" d="M${L0} -20 H${R0} V${f(skyEnd + 4)} H${L0} Z ${sunD}"/></clipPath>`;
    svg += `<path clip-path="url(#${id}-sky)" d="${rules}"/>`;

    // ---- each dune: the lit side's lines, the face's hatching, then its skyline and brink
    const LW = { line: 3, brink: 3.5 };
    dunes.forEach((d, n) => {
      const vis = clip(`v${n}`, visD(d.layer));
      const sx0 = d.W[0][0], sx1 = d.Lz[d.Lz.length - 1][0], top = d.top, bEnd = d.bEnd;
      const brink = []; for (let y = top[1]; y < bEnd[1]; y += 2) brink.push([d.bx(y), y]); brink.push([bEnd[0], bEnd[1]]);
      const base = d.closed ? bEnd[1] : BOT;
      const litPoly = [...along(d.wind, sx0, top[0]), ...brink.slice(1), [bEnd[0], base], [sx0, base]];
      const facePoly = d.closed
        ? [...along(d.lee, top[0], sx1), ...brink.slice(1).reverse()]
        : [...along(d.lee, top[0], sx1), [sx1, BOT], [bEnd[0], BOT], ...brink.slice(1).reverse()];
      // the lit side: lines that follow the brink round the body, bunched toward it where the body turns from the sun,
      // opening and straightening into the light; each enters under the skyline and runs down behind the nearer ground,
      // the outer ones lifting out early
      let lit = '';
      const K = d.mer.length;
      d.mer.forEach((dk, k) => {
        const u = K > 1 ? k / (K - 1) : 0;
        const off = dk + (rnd() - 0.5) * 3, bend = 1 - 0.6 * u;
        const maxLen = u > 0.6 ? 50 + 70 * rnd() : 1e9;
        const chord = (y) => top[0] + ((bEnd[0] - top[0]) * (y - top[1])) / (bEnd[1] - top[1]);
        const pts = []; let len = 0, prev = null;
        for (let y = top[1]; y <= BOT && len < maxLen; y += 2) {
          const x = chord(y) - off + (d.bx(y) - chord(y)) * bend;
          if (!prev && y < d.wind(x) + 3) continue;
          if (prev) len += Math.hypot(x - prev[0], y - prev[1]);
          prev = [x, y];
          pts.push({ x, y, w: LW.line + 0.4 * (1 - u) * (1 - u) });
        }
        lit += rib(pts, { tapA: 12, tapB: maxLen < 1e9 ? 30 : 0 });
      });
      // the face: "/" diagonals at 45 deg, 10 px apart, each starting on the brink and swelling toward the foot
      const depth = (y) => clamp01((y - top[1]) / Math.max(24, 0.75 * (d.foot - top[1])));
      let face = '';
      const c = Math.SQRT1_2;
      const fx0 = Math.min(...facePoly.map((p) => p[0])), fx1 = Math.max(...facePoly.map((p) => p[0]));
      const fy0 = top[1], fy1 = Math.min(BOT, Math.max(...facePoly.map((p) => p[1])) + 4);
      for (let s = fx0 + fy0 - 4; s <= fx1 + fy1 + 10; s += 10 * Math.SQRT2) {   // lines x + y = s
        const pts = [];
        for (let y = fy1; y >= fy0 - 2; y -= 2 * c) pts.push({ x: s - y, y, w: (d.closed ? 3 : 3 + 3 * depth(y)) });
        face += rib(pts);
      }
      svg += `<g ${vis}>`;
      if (lit) svg += `<g ${clip(`l${n}`, polyD(litPoly))}><path d="${lit}"/></g>`;
      if (!d.soft) svg += `<g ${clip(`f${n}`, polyD(facePoly))}><path d="${face}"/></g>`;
      // skyline: a standalone body's lit side tapers in from the left; the far range runs on as one line
      const skyW = along(d.wind, sx0, top[0]).map(([x, y]) => ({ x, y, w: LW.line }));
      const skyL = along(d.lee, top[0], sx1).map(([x, y]) => ({ x, y, w: LW.line }));
      const brinkPts = brink.map(([x, y]) => ({ x, y, w: d.closed ? LW.line : LW.brink }));
      svg += `<path d="${rib(skyW, { tapA: d.enter ? 18 : 0 })}${rib(skyL)}${d.soft ? '' : rib(brinkPts, { tapB: d.closed ? 8 : 26 })}"/></g>`;
    });

    // ---- the near slope: its skyline and the ripple marks
    let nearInk = '';
    nearInk += rib(along(near, L0, R0).map(([x, y]) => ({ x, y, w: LW.line })));
    // ripples: staggered rows that follow the slope, spaced and lengthened toward the viewer (15-40 px marks), each a
    // low crest; fewer toward the sunlit right, where the cancel lands
    let ripples = '';
    for (let row = 0, dy = 14 * ky; ; row++) {
      const persp = clamp01((dy - 14 * ky) / (180 * ky));
      let x = L0 + (row % 2 ? 16 + 10 * persp : 0) + rnd() * 16;
      let any = false;
      while (x < R0) {
        const len = 15 + 10 * persp + rnd() * (13 + 2 * persp), gap = 14 + 10 * persp + rnd() * 16;
        const y0 = near(x) + dy, y1 = near(x + len) + dy;
        if (y0 < BOT - 4) any = true;
        const light = clamp01((x - 140 * kx) / (300 * kx));
        const keep = rnd() > 0.12 + 0.45 * light;
        if (keep && y0 < h - 4 && y1 < h - 4 && !touchesClear(x, Math.min(y0, y1) - 4, x + len, Math.max(y0, y1) + 3, 8)) {
          const lift = 1.4 + rnd() * 1.0, pts = [];
          for (let t = 0; t <= 1.0001; t += 0.125) {
            const xx = x + t * len;
            pts.push({ x: xx, y: near(xx) + dy - lift * 4 * t * (1 - t), w: LW.line });
          }
          ripples += rib(pts, { tapA: 6, tapB: 6 });
        }
        x += len + gap;
      }
      if (!any) break;
      dy += (11 + 8 * persp + rnd() * 3) * ky;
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

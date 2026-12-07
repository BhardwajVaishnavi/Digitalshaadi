/* Panetar & Gharchola (S07): the shared hand of the suite.
 * A Gharchola cloth (a zari grid with counted bandhani ties in every square) under a plain Panetar panel with a red,
 * trikunti-dotted border. All five cards draw it with these functions, so the set is one cloth dyed five ways.
 * Needs studio/lib/craft.js loaded first. Everything is seeded (Craft.rng): a card renders the same every time.
 *
 *   GH.CELL 120, GH.COLS 9, GH.ROWS 16     the grid module, counted from the card's top-left corner
 *   GH.PITCH 15                            the tie lattice: 7 x 7 points per cell at 15, 30 ... 105 px
 *   GH.PANEL {x, y, w, h, band}            the Panetar: 780 x 1400 at x 150-930, y 220-1620, 24 px border band
 *   GH.FIELD {x0, x1, axis}                the text field inside the panel: x 204-876, axis 540
 *   GH.LW                                  the stroke family (px)
 *   GH.TIES {ekdali, trikunti, chaubundi, satbundi}   each tie's lattice points [i, j] (0-6; centre 3,3; the
 *                                          satbundi's hexagon uses fractional points)
 *   GH.ORDER, GH.tieAt(c, r)               the fixed diagonal order: cell (c, r) takes ORDER[(c + r) % 4]
 *
 *   GH.cloth({ground, grain, seed})         the dyed ground: one flat plate with print grain (about 2 %)
 *   GH.ties({dot, centre, colourOf, mirror, pattern, seed})
 *        every cell's ties as <g data-cell="c-r" data-tie="..."> groups. A tie is a 7 px ring (r 3.5, +-12 %) with
 *        a 2.5 px tinted centre, nudged up to 0.8 px. colourOf(tie, c, r, n) -> {dot, centre} dyes some ties in a
 *        second colour (n = the dot's index in its tie). mirror {r, fill, rim, rimWidth} draws flat mirror discs
 *        with a zari rim instead of ties (no highlight, ever). pattern overrides GH.TIES for one card.
 *   GH.zari({colour, offset})              the zari grid: a pair of 3 px lines 4 px apart on every inner cell line,
 *                                          the whole plate offset by a fixed (1, 1) px (Craft.misregister)
 *   GH.panel({silk, band, bandDot, shadow, twill})   the Panetar: 1 px shadow, silk with a 1 % twill, the red band
 *                                          with white trikunti (4 px dots, 15 px pitch fitted per side) and a
 *                                          chaubundi in each corner square
 *   GH.build(P)                            fills #cloth, #ties, #zari and #panetar from one palette; returns a
 *                                          promise for window.ready. P: {ground, dot, centre, colourOf, mirror,
 *                                          pattern, zari, silk, band, bandDot, grain}
 * Straight lines are never displaced (the ink filter stair-steps them); the made-by-hand feel comes from the seeded
 * unevenness of the ties and the fixed misregistration of the zari plate.
 */
(function (g) {
  const C = g.Craft;
  const GH = {};
  const f = (n) => +(+n).toFixed(2);
  // defaults, overridden only by the keys a card actually gives (an undefined key keeps the default)
  const merge = (d, o) => { const r = { ...d }; for (const k of Object.keys(o || {})) if (o[k] !== undefined) r[k] = o[k]; return r; };
  GH.W = 1080; GH.H = 1920;
  GH.CELL = 120; GH.COLS = 9; GH.ROWS = 16; GH.PITCH = 15; GH.SEED = 52;
  GH.PANEL = { x: 150, y: 220, w: 780, h: 1400, band: 24 };
  GH.FIELD = { x0: 204, x1: 876, axis: 540 };
  // One stroke family for the suite.
  GH.LW = {
    zari: 3, zariGap: 4,                       // each zari line: two 3 px lines with a 4 px gap (10 px overall)
    tie: 7, tieCentre: 2.5, tieSize: 0.12, tieShift: 0.8,   // ring, tinted centre, +-12 % size, +-0.8 px position
    bandDot: 4, bandUnit: 6, bandPitch: 15,    // border trikunti: 4 px dots 6 px apart, one unit every ~15 px
    selvedge: 4,                               // plain silk outside the band: the panel's edge reads on the red cloth
    shadow: 1, twill: 1, twillPitch: 5,
  };

  // The four named ties, counted on the cell's 7 x 7 lattice (x = 15 * (i + 1); an index may be fractional, as in
  // the satbundi's hexagon). The trikunti, chaubundi and satbundi set four units in the core's corners (centred on
  // points 1 and 5), so a cell reads as four tied figures; the ekdali is a ground of single ties that runs on across
  // the zari at one 30 px pitch. Every spacing inside a figure is 15 px (the slate's 14 px moire floor).
  const HEX = Math.sqrt(3) / 2;   // a hexagon's half-height, in lattice steps (13 px)
  const rosette = (ci, cj) => [[ci, cj], [ci - 1, cj], [ci + 1, cj],
    [ci - 0.5, cj - HEX], [ci + 0.5, cj - HEX], [ci - 0.5, cj + HEX], [ci + 0.5, cj + HEX]];
  GH.TIES = {
    // one dot: single ties on the even lattice points, a 4 x 4 field on a 30 px pitch (15, 45, 75, 105 px)
    ekdali: [0, 2, 4, 6].flatMap((j) => [0, 2, 4, 6].map((i) => [i, j])),
    // three in a triangle: four tight right-angled triangles, each pointing out to its corner of the cell
    trikunti: [[1, 1], [2, 1], [1, 2], [5, 1], [4, 1], [5, 2], [1, 5], [2, 5], [1, 4], [5, 5], [4, 5], [5, 4]],
    // four in a square: four tight 2 x 2 squares in the core corners
    chaubundi: [[1, 1], [2, 1], [1, 2], [2, 2], [4, 1], [5, 1], [4, 2], [5, 2],
      [1, 4], [2, 4], [1, 5], [2, 5], [4, 4], [5, 4], [4, 5], [5, 5]],
    // six round a centre (seven in all), four times: a compact rosette in each core corner, centred at (30, 30),
    // (90, 30), (30, 90) and (90, 90) px, its six dots 15 px from the centre and from each other
    satbundi: [...rosette(1, 1), ...rosette(5, 1), ...rosette(1, 5), ...rosette(5, 5)],
  };
  GH.ORDER = ['ekdali', 'trikunti', 'chaubundi', 'satbundi'];
  GH.tieAt = (c, r) => GH.ORDER[(c + r) % GH.ORDER.length];

  // ------------------------------------------------------------------ the dyed ground
  GH.cloth = (o = {}) => {
    const p = merge({ ground: '#8a1418', grain: 0.06, seed: GH.SEED, prefix: 'cl-' }, o);
    return `<defs>${C.defs({ prefix: p.prefix, grain: { seed: p.seed, strength: p.grain } })}</defs>` +
      `<rect width="${GH.W}" height="${GH.H}" fill="${p.ground}" filter="url(#${p.prefix}grain)"/>`;
  };

  // ------------------------------------------------------------------ the ties
  GH.ties = (o = {}) => {
    const p = merge({ dot: '#f6f1e6', centre: '#c98a80', seed: GH.SEED, colourOf: null, mirror: null, pattern: null,
      clear: GH.PANEL, clearGap: 2 }, o);
    const T = p.pattern || GH.TIES;
    const L = GH.LW, rnd = C.rng(p.seed);
    // a dot the panel would only partly cover (centred on its edge, or within clearGap px of it) reads as a bump on
    // the panel's outline, so it is not drawn; dots wholly under the panel stay (the cloth is complete beneath it).
    // The test takes the dot's lattice point at its largest seeded size and shift, so it never depends on the seeded
    // jitter: every dot at one lattice point along an edge is drawn, or none is. (The satbundi's ring points 7.5 px
    // outside the panel's side edges keep their 7 px ties, about 4 px clear, and lose the 10 px mirror discs.)
    const K = p.clear, g = p.clearGap;
    const cut = (x, y, R) => {
      if (!K) return false;
      const X0 = K.x, Y0 = K.y, X1 = K.x + K.w, Y1 = K.y + K.h;
      const clearOf = x + R < X0 - g || x - R > X1 + g || y + R < Y0 - g || y - R > Y1 + g;
      const under = x - R >= X0 && x + R <= X1 && y - R >= Y0 && y + R <= Y1;
      return !clearOf && !under;
    };
    let s = '';
    for (let r = 0; r < GH.ROWS; r++) {
      for (let c = 0; c < GH.COLS; c++) {
        const tie = GH.tieAt(c, r);
        let cell = '';
        T[tie].forEach(([i, j], n) => {
          // three draws per dot, always, so every card of the suite gets the same hand whatever its colours
          const k = 1 + (rnd() - 0.5) * 2 * L.tieSize;
          const xn = c * GH.CELL + GH.PITCH * (i + 1), yn = r * GH.CELL + GH.PITCH * (j + 1);   // the lattice point
          const x = xn + (rnd() - 0.5) * 2 * L.tieShift;
          const y = yn + (rnd() - 0.5) * 2 * L.tieShift;
          const col = p.colourOf ? { dot: p.dot, centre: p.centre, ...(p.colourOf(tie, c, r, n) || {}) } : p;
          const m = p.mirror ? merge({ r: 6, fill: '#f3eee3', rim: '#c9a23f', rimWidth: 2 }, p.mirror) : null;
          if (cut(xn, yn, (m ? m.r : (L.tie / 2) * (1 + L.tieSize)) + L.tieShift)) return;
          if (m) {
            cell += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(m.r - m.rimWidth / 2)}" fill="${m.fill}" stroke="${m.rim}" stroke-width="${m.rimWidth}"/>`;
          } else {
            cell += `<circle cx="${f(x)}" cy="${f(y)}" r="${f((L.tie / 2) * k)}" fill="${col.dot}"/>` +
              `<circle cx="${f(x)}" cy="${f(y)}" r="${f((L.tieCentre / 2) * k)}" fill="${col.centre}"/>`;
          }
        });
        s += `<g data-cell="${c}-${r}" data-tie="${tie}">${cell}</g>`;
      }
    }
    return s;
  };

  // ------------------------------------------------------------------ the zari grid
  GH.zari = (o = {}) => {
    const p = merge({ colour: '#c9a23f', offset: [1, 1] }, o);
    const w = GH.LW.zari, half = GH.LW.zariGap / 2;
    let d = '';
    // filled rectangles on whole pixels, so the lines stay crisp; the card's edges are the cloth's cut edges
    for (let k = 1; k < GH.COLS; k++) {
      const x = k * GH.CELL;
      d += `M${x - half - w} 0H${x - half}V${GH.H}H${x - half - w}Z M${x + half} 0H${x + half + w}V${GH.H}H${x + half}Z `;
    }
    for (let k = 1; k < GH.ROWS; k++) {
      const y = k * GH.CELL;
      d += `M0 ${y - half - w}V${y - half}H${GH.W}V${y - half - w}Z M0 ${y + half}V${y + half + w}H${GH.W}V${y + half}Z `;
    }
    return C.misregister(`<path d="${d.trim()}" fill="${p.colour}"/>`, p.offset[0], p.offset[1]);
  };

  // ------------------------------------------------------------------ the Panetar
  // Border trikunti: three 4 px dots, an equilateral triangle of side 6 px, its apex pointing out to the cloth.
  const trikunti = (cx, cy, ang, r, rnd) => {
    const L = GH.LW, a = (ang * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
    const h = (L.bandUnit * Math.sqrt(3)) / 2;
    const pts = [[0, -h / 2], [-L.bandUnit / 2, h / 2], [L.bandUnit / 2, h / 2]];   // apex, then the base, before turning
    return pts.map(([u, v]) => {
      const k = 1 + (rnd() - 0.5) * 2 * GH.LW.tieSize;
      const jx = (rnd() - 0.5) * 0.8, jy = (rnd() - 0.5) * 0.8;
      return `<circle cx="${f(cx + u * ca - v * sa + jx)}" cy="${f(cy + u * sa + v * ca + jy)}" r="${f(r * k)}"/>`;
    }).join('');
  };
  GH.panel = (o = {}) => {
    const P = GH.PANEL, L = GH.LW;
    const p = merge({ silk: '#f3eee3', band: '#b21f1f', bandDot: '#f3eee3', shadow: '#3b0e0f', shadowAlpha: 0.18,
      twill: '#3b0e0f', twillAlpha: 0.01, selvedge: L.selvedge || 0, prefix: 'pn-', seed: GH.SEED + 1 }, o);
    // the panel's own edge (shadow, silk) stays at P; the border band is woven `selvedge` px inside it
    const e = p.selvedge, X0 = P.x, Y0 = P.y, X1 = P.x + P.w, Y1 = P.y + P.h;
    const x0 = X0 + e, y0 = Y0 + e, x1 = X1 - e, y1 = Y1 - e, b = P.band;
    const rnd = C.rng(p.seed), r = L.bandDot / 2;
    let s = `<defs><pattern id="${p.prefix}twill" width="${L.twillPitch}" height="${L.twillPitch}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">` +
      `<rect width="${L.twill}" height="${L.twillPitch}" fill="${p.twill}"/></pattern></defs>`;
    // one 1 px shadow: the panel lies on the cloth
    s += `<rect x="${X0 + L.shadow}" y="${Y0 + L.shadow}" width="${P.w}" height="${P.h}" fill="${p.shadow}" fill-opacity="${p.shadowAlpha}"/>`;
    s += `<rect x="${X0}" y="${Y0}" width="${P.w}" height="${P.h}" fill="${p.silk}"/>`;
    s += `<rect x="${x0 + b}" y="${y0 + b}" width="${x1 - x0 - 2 * b}" height="${y1 - y0 - 2 * b}" fill="url(#${p.prefix}twill)" fill-opacity="${p.twillAlpha}"/>`;
    s += `<path d="M${x0} ${y0}H${x1}V${y1}H${x0}Z M${x0 + b} ${y0 + b}V${y1 - b}H${x1 - b}V${y0 + b}Z" fill="${p.band}" fill-rule="evenodd"/>`;
    // the band's trikunti, counted to fit each side between the corner squares, and a chaubundi in each corner
    let dots = '';
    const run = (ax, ay, bx, by, ang) => {
      const len = Math.hypot(bx - ax, by - ay), n = Math.round(len / L.bandPitch);
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n;
        dots += trikunti(ax + (bx - ax) * t, ay + (by - ay) * t, ang, r, rnd);
      }
    };
    const m = b / 2;
    run(x0 + b, y0 + m, x1 - b, y0 + m, 0);        // top: apex up
    run(x1 - m, y0 + b, x1 - m, y1 - b, 90);       // right: apex out to the right
    run(x1 - b, y1 - m, x0 + b, y1 - m, 180);      // bottom: apex down
    run(x0 + m, y1 - b, x0 + m, y0 + b, 270);      // left: apex out to the left
    const q = L.bandUnit / 2;
    for (const [cx, cy] of [[x0 + m, y0 + m], [x1 - m, y0 + m], [x1 - m, y1 - m], [x0 + m, y1 - m]]) {
      for (const [u, v] of [[-q, -q], [q, -q], [-q, q], [q, q]]) dots += `<circle cx="${f(cx + u)}" cy="${f(cy + v)}" r="${r}"/>`;
    }
    return s + `<g fill="${p.bandDot}">${dots}</g>`;
  };

  // ------------------------------------------------------------------ one call per card
  GH.build = (P = {}) => {
    const set = (id, html) => { const e = document.getElementById(id); if (e) e.innerHTML = html; };
    set('cloth', GH.cloth({ ground: P.ground, grain: P.grain }));
    set('ties', GH.ties({ dot: P.dot, centre: P.centre, colourOf: P.colourOf, mirror: P.mirror, pattern: P.pattern, clear: P.clear }));
    set('zari', GH.zari({ colour: P.zari }));
    set('panetar', GH.panel({ silk: P.silk, band: P.band, bandDot: P.bandDot, selvedge: P.selvedge }));
    return Promise.resolve();
  };

  g.GH = GH;
})(window);

/* Marine Drive Deco (S10): the shared hand of the suite.
 * Every card is the same flat, measured elevation of a Bombay Deco front: a plaster wall that carries the text, a brass
 * ship-rail crowning it, speed-line grooves at the parapet and the plinth, and a terrazzo plinth with brass strips. Each
 * function repaints the wall for its hour and adds one flat detail (sun, frond shadows, portholes, sea line).
 * Orthographic only: no perspective, no shading, no light effects, no foil, no ink filter on the geometry.
 * Needs studio/lib/craft.js loaded first. Everything is seeded (Craft.rng): a card renders identically every time.
 *
 *   MD.W, MD.H, MD.M (module 90 px, 12 across), MD.CX (540)
 *   MD.LW                       the stroke family: tube 5, stanchion 5, rim 5; groove 3 (9 px clear), strip 3, sea 3
 *   MD.G                        the measured geometry (rail, grooves, terrazzo, text column); never move it per card;
 *                               MD.G.plate (630) is the baseline of the function cards' 140 px name plate on all four
 *   MD.palette(fn)              colours for 'wedding' | 'haldi' | 'mehendi' | 'sangeet' | 'reception' (the slate's table)
 *   MD.build(fn)                fills the card's standard layers (#wall, #facade, #plinth) and returns the palette;
 *                               also checks that assets/marine.css carries the same --wall, --ink and --brass
 *                               (console.error if not, which the render check reports as a problem)
 *   MD.shade(hex, k), MD.mix(a, b, t)   colour helpers (per-channel multiply; linear mix)
 *   MD.wall(P, {seed})          #wall content: flat plaster with a 3 % float texture (cloud + sand), clipped to the wall
 *   MD.rail(P)                  the ship-rail: three 5 px tubes 30 px apart with a darker lower edge, 9 stanchions every
 *                               120 px (x 60 ... 1020) with flanges; the straight run spans the whole façade and the top
 *                               tube's ends bend down one module round (outer radius 90) just past the card's edges, so
 *                               the card crops the bends and the rail reads as the roof parapet (finisher, C8)
 *   MD.grooves(P, y)            three 3 px speed-line grooves from y (MD.G.grooves.top = 180, .plinth = 1624), full width
 *   MD.facade(P)                rail + both groove sets, with defs (prefix 'fac-')
 *   MD.terrazzo(P, {seed})      #plinth content: cement band y 1660-1920, angular chips in three sieve sizes, dropped
 *                               largest first, each >= 3 px clear of every other chip and of the brass strips (exact
 *                               polygon test), brass strips on top and at x 360 / 720 (prefix 'pl-');
 *                               MD.chips({seed, sieve}) returns the stones alone, MD.SIEVE holds the three sizes
 *   Per-function details, for an '#hour' layer placed between #wall and #facade (each takes the palette first):
 *   MD.sun(P, {cx, cy, r})                  Haldi: a flat noon disc (default: d 480 on the axis, behind the rail, cropped by
 *                                           the top edge, its lowest point in the rail's last gap, its rim clear of the joints)
 *   MD.fronds(P, {x, y, fronds, seed})      Mehendi: palm-frond shadows, flat, 8 % darker than the wall (P.shadow); default:
 *                                           four fronds from a crown just off the left edge, clipped to the wall
 *                                           (MD.G.wall, y 207-1624), so the shadow never touches the rail or the sky
 *   MD.porthole(P, {cx, cy, d, rim, bars})  Sangeet: flat cream glass (P.glass), d 120, in a 5 px brass rim, glazed
 *                                           with one upright 3 px brass bar (bars 1; 0 = plain glass). There is no
 *                                           cross option: an equal-armed cross in a ring reads as a religious mark
 *   MD.seaLine(P, {y, x0, x1})              Reception: a 3 px dusk sea line across the wall (P.sea, dusty rose), set
 *                                           low in the free wall under the text (the card puts it at y 1530)
 *   MD.hourDefs()                           grain defs for the '#hour' layer (prefix 'hr-'); wrap detail in url(#hr-grain)
 */
(function (g) {
  const C = g.Craft;
  const MD = {};
  const f = (n) => +(+n).toFixed(2);
  MD.W = 1080; MD.H = 1920; MD.M = 90; MD.CX = 540;

  // ---------------------------------------------------------------- the system, measured once
  MD.LW = { tube: 5, tubeEdge: 2.5, stanchion: 5, groove: 3, grooveGap: 9, strip: 3, rim: 5, sea: 3 };
  MD.G = {
    column: { x0: 72, x1: 1008 },                          // every text line is centred on x 540 inside it
    rail: {
      top: 90, pitch: 30, deck: 180,                        // tube top edges at y 90, 120, 150; the deck one module down
      bendL: 60, bendR: 1020,                               // the straight run, eight 120 px bays across the façade; the
                                                            // ends bend down round (60|1020, 180), cropped by the card
      stanchions: [60, 180, 300, 420, 540, 660, 780, 900, 1020],   // every 120 px, centred on the axis
      flange: { w: 21, h: 4 },
    },
    grooves: { top: 180, plinth: 1624, pitch: 12 },        // 3 px lines, 9 px clear. The rail's feet stand on the first
                                                            // top line (the deck); at the plinth the brass strip at 1660
                                                            // is the fourth line of the same 12 px rhythm
    wall: { top: 207, bottom: 1624 },                       // the plaster that carries the text: from under the deck's
                                                            // third groove (204 + 3) to the plinth grooves; above the
                                                            // rail is sky (the Haldi's sun stands there)
    terrazzo: { top: 1660, bottom: 1920, strips: [360, 720] },
    plate: 630,                                             // the function cards' name plate (Limelight 140): its
                                                            // baseline, 7 modules down, the same on all four cards, so
                                                            // the plate holds still while the film fades the hour
  };
  // One grain for every printed plate (brass, chips, grooves, hour details); the plaster has its own float texture.
  MD.GRAIN = 0.12;
  // Fixed plate offsets (two-plate print logic): the brass plate and the chip plate each sit a pixel off the wall plate.
  MD.PLATE = { brass: [1.1, -0.8], chips: [-0.6, 0.5], hour: [0.7, 0.6] };

  // ---------------------------------------------------------------- colours (the slate's per-function table)
  const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const toHex = (a) => '#' + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  MD.shade = (h, k) => toHex(hex(h).map((v) => v * k));                    // k < 1 darker, per channel
  MD.mix = (a, b, t) => { const A = hex(a), B = hex(b); return toHex(A.map((v, i) => v + (B[i] - v) * t)); };
  const INK = '#1d1b1e', BRASS = '#8a5a26', BRASS_DARK = '#6a4419', CEMENT = '#e9e4dc', GREY = '#9c8f86', ROSE = '#b0736a';
  // [colour, share, largest radius allowed]: black is fine pepper only, 6 % of the smallest sieve (r <= 5, up to 10 px
  // across), never a large chip (it would read as a hole in the stone). Finisher, C3: at 18 % and up to 16 px the black
  // was the highest local contrast on the card and pulled the eye down to the plinth (plinth SD 42 at phone scale).
  const CHIPS = [[GREY, 0.55], [ROSE, 0.27], [INK, 0.06, 5]];
  // the cement's fine sand (a float texture of its own, see MD.terrazzo)
  const SAND = { dark: '#5d554c', light: '#ffffff', amount: 0.8 };
  const LIGHT = (wall, o = {}) => ({
    wall, ink: INK, brass: BRASS, brassDark: BRASS_DARK, cement: CEMENT, sand: SAND,
    groove: MD.shade(wall, 0.76),                           // an incised groove reads as a darker line of the same plaster
    shadow: MD.shade(wall, 0.92),                           // flat cast shadows: 8 % darker than the wall (slate)
    float: { dark: MD.shade(wall, 0.55), light: '#ffffff', amount: 1 },
    chips: CHIPS,                                           // grey-red terrazzo: grey, dusty rose, black on white cement
    ...o,
  });
  // The night re-times the plinth as well as the wall (finisher, C2): cement, chips and sand mixed halfway to the night
  // plaster (cement #838792, grey #5d5d67, rose #674f59, black #1d2333), so the lit portholes stay the card's only light;
  // the brass strips keep the night brass.
  const NIGHT = '#1d2a48', night = (c) => MD.mix(c, NIGHT, 0.5);
  const PAL = {
    wedding: LIGHT('#efd3cf'),
    haldi: LIGHT('#f2e2a0', { sun: '#e9b949' }),
    mehendi: LIGHT('#cfe2d2'),
    sangeet: {
      wall: NIGHT, ink: '#f1e9d8', brass: '#c9a25a', brassDark: '#9a7a3e', cement: night(CEMENT),
      sand: { dark: night(SAND.dark), light: night(SAND.light), amount: SAND.amount },
      groove: MD.mix(NIGHT, '#f1e9d8', 0.16),                 // on the night wall a groove reads lighter
      shadow: MD.shade(NIGHT, 0.92), glass: '#f1e9d8',
      float: { dark: '#0b1020', light: '#c9d3ea', amount: 0.4 },   // the eye reads a dark wall's float more strongly
      chips: CHIPS.map(([c, ...rest]) => [night(c), ...rest]),
    },
    // the dusk sea line is the suite's dusty rose, the colour of the sky at the horizon after sunset; in brass, low on the
    // wall, it read as one more brass rule (finisher, C1)
    reception: LIGHT('#c8d1da', { sea: ROSE, chips: [['#f7f4ee', 0.4], [GREY, 0.35], ['#c9c2b8', 0.15], [INK, 0.1, 8]] }),
  };
  MD.palette = (fn) => {
    const P = PAL[fn];
    if (!P) throw new Error(`marine: unknown function "${fn}" (wedding, haldi, mehendi, sangeet, reception)`);
    return { fn, ...P };
  };

  // ---------------------------------------------------------------- filters
  const grainDefs = (pre, seed) => C.defs({ grain: { id: pre + 'grain', seed, strength: MD.GRAIN } });
  MD.hourDefs = (seed = 61) => `<defs>${grainDefs('hr-', seed)}</defs>`;
  // Lime plaster, floated: soft cloud (low frequency) and fine sand (high frequency), each modulating the wall by a few
  // per cent towards a darker and a lighter tint of the same plaster, so the mean stays the wall colour. Clipped to the
  // shape's own alpha (feComposite in SourceAlpha): no noise outside the wall in the film's layer export.
  // Finisher, C9: the cloud is half its first strength (k 0.2 -> 0.1), which brings the wall's low-frequency float under
  // the slate's 3 % at phone scale (it measured 4-5 % and read as the smoke of a clouds filter); the sand is unchanged.
  const floatFilter = (id, seed, fl) => {
    const [dr, dg, db] = hex(fl.dark).map((v) => +(v / 255).toFixed(4));
    const [lr, lg, lb] = hex(fl.light).map((v) => +(v / 255).toFixed(4));
    const k = 0.1 * fl.amount, s = 0.16 * fl.amount;
    return `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.0042 0.0085" numOctaves="3" seed="${seed}" result="cl"/>` +
      `<feColorMatrix in="cl" type="matrix" values="0 0 0 0 ${dr} 0 0 0 0 ${dg} 0 0 0 0 ${db} ${k} 0 0 0 ${-k / 2}" result="cd"/>` +
      `<feColorMatrix in="cl" type="matrix" values="0 0 0 0 ${lr} 0 0 0 0 ${lg} 0 0 0 0 ${lb} ${-k} 0 0 0 ${k / 2}" result="cli"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${seed + 5}" result="sd"/>` +
      `<feColorMatrix in="sd" type="matrix" values="0 0 0 0 ${dr} 0 0 0 0 ${dg} 0 0 0 0 ${db} 0 ${s} 0 0 ${-s / 2}" result="sdd"/>` +
      `<feColorMatrix in="sd" type="matrix" values="0 0 0 0 ${lr} 0 0 0 0 ${lg} 0 0 0 0 ${lb} 0 ${-s} 0 0 ${s / 2}" result="sdl"/>` +
      `<feMerge result="all"><feMergeNode in="SourceGraphic"/><feMergeNode in="cd"/><feMergeNode in="cli"/><feMergeNode in="sdd"/><feMergeNode in="sdl"/></feMerge>` +
      `<feComposite in="all" in2="SourceAlpha" operator="in"/></filter>`;
  };

  // ---------------------------------------------------------------- the wall
  MD.wall = (P, o = {}) => {
    const seed = o.seed ?? 88;
    return `<defs>${floatFilter('wall-float', seed, P.float)}</defs>` +
      `<rect width="${MD.W}" height="${MD.H}" fill="${P.wall}" filter="url(#wall-float)"/>`;
  };

  // ---------------------------------------------------------------- the ship-rail
  // tubeBand(r0, r1): a bent tube between radii r0 < r1 round (bendL|bendR, deck): the straight run lies between
  // y = deck - r1 and deck - r0, and each end turns down through a quarter circle to the deck.
  const tubeBand = (r0, r1) => {
    const { bendL: a, bendR: b, deck: d } = MD.G.rail;
    return `M${f(a - r1)} ${d} A${r1} ${r1} 0 0 1 ${a} ${f(d - r1)} H${b} A${r1} ${r1} 0 0 1 ${f(b + r1)} ${d}` +
      ` H${f(b + r0)} A${r0} ${r0} 0 0 0 ${b} ${f(d - r0)} H${a} A${r0} ${r0} 0 0 0 ${f(a - r0)} ${d} Z`;
  };
  // The top tube is one bent pipe: a straight run from x 60 to 1020 (eight bays) whose ends turn down through a quarter
  // circle of one module (outer radius 90) to land on the deck as the end posts, as tubular railings are bent. The two
  // lower tubes run straight and die into the bend (they stop on its centre line, under the top tube). The bends and end
  // posts fall at the card's edges and beyond, so the card crops them: the rail is the building's parapet, not an object
  // standing on the wall.
  MD.railParts = () => {
    const R = MD.G.rail, t = MD.LW.tube, e = MD.LW.tubeEdge, rOut = R.deck - R.top;
    const top = { body: tubeBand(rOut - t, rOut), edge: tubeBand(rOut - t, rOut - t + e) };
    const lower = [1, 2].map((i) => {
      const y = R.top + i * R.pitch, yc = y + t / 2;
      const dx = Math.sqrt((rOut - t / 2) ** 2 - (R.deck - yc) ** 2);
      const xa = f(R.bendL - dx), xb = f(R.bendR + dx);
      return { body: `M${xa} ${y} H${xb} V${y + t} H${xa} Z`, edge: `M${xa} ${y + t - e} H${xb} V${y + t} H${xa} Z` };
    });
    const sw = MD.LW.stanchion, fl = R.flange;
    // stanchions run from the top tube's centre line to the deck; the top tube is drawn over them (a handrail on posts),
    // the lower two under them (tubes passing through the posts)
    const posts = R.stanchions.map((x) => `M${f(x - sw / 2)} ${R.top + t / 2} H${f(x + sw / 2)} V${R.deck} H${f(x - sw / 2)} Z`).join(' ');
    const feet = [R.bendL - rOut + t / 2, ...R.stanchions, R.bendR + rOut - t / 2]
      .map((x) => `M${f(x - fl.w / 2)} ${R.deck - fl.h} h${fl.w} v${fl.h} h${-fl.w} Z`).join(' ');
    return { top, lower, posts, feet };
  };
  MD.rail = (P) => {
    const p = MD.railParts();
    const tube = (tb) => `<path d="${tb.body}" fill="${P.brass}"/><path d="${tb.edge}" fill="${P.brassDark}"/>`;
    const art = p.lower.map(tube).join('') + `<path d="${p.posts}" fill="${P.brass}"/><path d="${p.feet}" fill="${P.brass}"/>` + tube(p.top);
    return `<g filter="url(#fac-grain)">${C.misregister(art, ...MD.PLATE.brass)}</g>`;
  };

  // ---------------------------------------------------------------- speed-line grooves
  MD.grooves = (P, y) => {
    const t = MD.LW.groove, p = MD.G.grooves.pitch;
    return `<path d="${[0, 1, 2].map((i) => `M0 ${y + i * p} H${MD.W} V${y + i * p + t} H0 Z`).join(' ')}" fill="${P.groove}"/>`;
  };
  MD.facade = (P, o = {}) => `<defs>${grainDefs('fac-', o.seed ?? 41)}</defs>` +
    `<g filter="url(#fac-grain)">${MD.grooves(P, MD.G.grooves.top)}${MD.grooves(P, MD.G.grooves.plinth)}</g>` + MD.rail(P);

  // ---------------------------------------------------------------- terrazzo
  // Crushed stone, dropped largest first (sieve sizes 22-30, 12-18 and 6-10 px across). A chip is an angular convex
  // polygon of 4-7 sides (irregular, flattened and turned, then hulled; no slivers). A candidate is kept only if it stays
  // at least 3 px clear of every chip already placed (exact distance between the two polygons) and of the brass strips,
  // so the small chips settle into the gaps between the large ones as they do in a poured floor. Craft.rng(seed) drives
  // everything. Chips may run off the card's left, right and bottom edges (the floor goes on), never over the top strip.
  const hull = (pts) => {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  };
  const area = (pts) => Math.abs(pts.reduce((a, q, i) => { const n = pts[(i + 1) % pts.length]; return a + q[0] * n[1] - n[0] * q[1]; }, 0)) / 2;
  const chipShape = (rnd, cx, cy, r) => {
    for (let tries = 0; ; tries++) {
      const n = 4 + Math.floor(rnd() * 4);                   // 4-7 corners
      const rot = rnd() * Math.PI * 2, flat = 0.55 + rnd() * 0.45;
      const pts = [];
      for (let i = 0; i < n; i++) {
        const a = (i + (rnd() - 0.5) * 0.9) * (Math.PI * 2 / n);
        const rr = r * (0.62 + rnd() * 0.38);
        const x = Math.cos(a) * rr, y = Math.sin(a) * rr * flat;
        pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]);
      }
      const h = hull(pts);
      if ((h.length >= 4 && area(h) >= 1.1 * r * r) || (tries >= 7 && h.length >= 3)) return h;   // no slivers, no triangles
    }
  };
  // exact clearance between two convex polygons: 0 if they overlap (separating-axis test), else the least
  // vertex-to-edge distance
  const segDist = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2)) : 0;
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  };
  const separated = (A, B) => {
    for (const P of [A, B]) for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], nx = b[1] - a[1], ny = a[0] - b[0];
      let minA = Infinity, maxA = -Infinity, minB = Infinity, maxB = -Infinity;
      for (const q of A) { const v = q[0] * nx + q[1] * ny; minA = Math.min(minA, v); maxA = Math.max(maxA, v); }
      for (const q of B) { const v = q[0] * nx + q[1] * ny; minB = Math.min(minB, v); maxB = Math.max(maxB, v); }
      if (maxA < minB || maxB < minA) return true;
    }
    return false;
  };
  const clearance = (A, B) => {
    if (!separated(A, B)) return 0;
    let d = Infinity;
    for (const [X, Y] of [[A, B], [B, A]]) for (const p of X) for (let i = 0; i < Y.length; i++) d = Math.min(d, segDist(p, Y[i], Y[(i + 1) % Y.length]));
    return d;
  };
  // Finisher, C3: a finer, calmer floor. The first mix (260 large, 497 medium, 520 small, 38 % cover) made the plinth the
  // loudest thing on the card at phone size (SD 42 against the text's 38-46); fewer large stones, the medium sieve given
  // room and the smallest thinned (165 / 500 / 300 stones) bring it to 29 % cover and SD 36 at phone scale, still packed
  // like a poured floor
  // (a plain thinning of all three read as scattered chips).
  MD.SIEVE = [                                              // radius ranges (half the sieve sizes) and how many to throw
    { r: [11, 15], tries: 5000, max: 165 },
    { r: [6, 9], tries: 30000, max: 500 },
    { r: [3, 5], tries: 40000, max: 300 },
  ];
  MD.chips = (o = {}) => {
    const T = MD.G.terrazzo, gap = 3, rnd = C.rng(o.seed ?? 88), sw = MD.LW.strip;
    const top = T.top + sw, placed = [], cell = 40, grid = new Map();
    const key = (i, j) => i * 4096 + j;
    const near = (x, y) => { const out = []; const i0 = Math.floor(x / cell), j0 = Math.floor(y / cell);
      for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) { const b = grid.get(key(i + 64, j)); if (b) out.push(...b); } return out; };
    for (const cls of o.sieve || MD.SIEVE) {
      let n = 0;
      for (let k = 0; k < cls.tries && n < cls.max; k++) {
        const r = cls.r[0] + rnd() * (cls.r[1] - cls.r[0]);
        const x = -r + rnd() * (MD.W + 2 * r), y = top + rnd() * (T.bottom + r - top);
        const pts = chipShape(rnd, x, y, r);
        if (pts.some((q) => q[1] < top + gap)) continue;     // keep clear of the top strip
        if (T.strips.some((sx) => { const side = pts.map((q) => q[0] - sx);
          return side.some((v) => Math.abs(v) < sw / 2 + gap) || (Math.min(...side) < 0 && Math.max(...side) > 0); })) continue;
        if (near(x, y).some((c) => Math.hypot(c.x - x, c.y - y) < c.r + r + gap && clearance(c.pts, pts) < gap)) continue;
        const c = { x, y, r, pts, u: rnd() };
        placed.push(c); n++;
        const b = key(Math.floor(x / cell) + 64, Math.floor(y / cell));
        if (!grid.has(b)) grid.set(b, []);
        grid.get(b).push(c);
      }
    }
    return placed;
  };
  MD.terrazzo = (P, o = {}) => {
    const T = MD.G.terrazzo, sw = MD.LW.strip;
    const chips = MD.chips(o);
    const shares = P.chips, bins = shares.map(() => []);
    for (const c of chips) {
      const ok = shares.map((s, i) => i).filter((i) => !shares[i][2] || c.r <= shares[i][2]);
      const total = ok.reduce((a, i) => a + shares[i][1], 0);
      let acc = 0, pick = ok[ok.length - 1];
      for (const i of ok) { acc += shares[i][1] / total; if (c.u < acc) { pick = i; break; } }
      bins[pick].push('M' + c.pts.map((q) => `${f(q[0])} ${f(q[1])}`).join(' L') + ' Z');
    }
    const strips = `M0 ${T.top} H${MD.W} V${T.top + sw} H0 Z ` +
      T.strips.map((x) => `M${f(x - sw / 2)} ${T.top} H${f(x + sw / 2)} V${T.bottom} H${f(x - sw / 2)} Z`).join(' ');
    return `<defs>${grainDefs('pl-', o.seed ?? 88)}${floatFilter('pl-sand', (o.seed ?? 88) + 3, P.sand || SAND)}</defs>` +
      `<rect x="0" y="${T.top}" width="${MD.W}" height="${T.bottom - T.top}" fill="${P.cement}" filter="url(#pl-sand)"/>` +
      `<g filter="url(#pl-grain)">${C.misregister(bins.map((d, i) => `<path d="${d.join(' ')}" fill="${shares[i][0]}"/>`).join(''), ...MD.PLATE.chips)}</g>` +
      `<g filter="url(#pl-grain)">${C.misregister(`<path d="${strips}" fill="${P.brass}"/>`, ...MD.PLATE.brass)}</g>`;
  };

  // ---------------------------------------------------------------- per-function details (for an '#hour' layer)
  const hourPlate = (art) => `<g filter="url(#hr-grain)">${C.misregister(art, ...MD.PLATE.hour)}</g>`;
  // Haldi: the noon sun stands overhead: a disc four rail bays across (d 480, the stanchion pitch x 4) on the axis, most
  // of it above the card so it reads as high, standing behind the ship-rail with its lowest point centred in the rail's
  // last gap (y 165.5) so it never meets the deck (a sun on the deck line reads as a sunset; one across it as a disc
  // painted on the plaster). At this size its rim crosses the top tube mid-bay (x 365 / 715) and the 420 / 660
  // stanchions midway between the second and third tubes (y 133), clear of every joint: the d 360 disc ran exactly
  // through the joints of the middle tube, which read as an accident at 1:1.
  MD.sun = (P, o = {}) => {
    const { cx = MD.CX, cy = -74.5, r = 240 } = o;
    return hourPlate(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.color || P.sun}"/>`);
  };
  // Sangeet: a porthole is flat cream glass (lit by being cream, never by a glow) in a 5 px brass rim, glazed with one
  // upright 3 px brass bar (bars: 0 for plain glass), which is what makes it read as a lit window rather than a disc.
  // Finisher, W1: the first drawing glazed it with an equal-armed cross, which three in a row read as a religious mark
  // (or a gun sight) on a suite made for every faith; the cross is gone from the script, not only from the card.
  MD.porthole = (P, o = {}) => {
    const { cx, cy, d = 120, rim = MD.LW.rim, bars = 1 } = o, r = d / 2, t = MD.LW.strip;
    const bar = bars ? `<path d="M${f(cx - t / 2)} ${f(cy - r)} H${f(cx + t / 2)} V${f(cy + r)} H${f(cx - t / 2)} Z" fill="${P.brass}"/>` : '';
    return hourPlate(`<circle cx="${cx}" cy="${cy}" r="${f(r)}" fill="${o.glass || P.glass || '#f1e9d8'}"/>` + bar +
      `<circle cx="${cx}" cy="${cy}" r="${f(r + rim / 2)}" fill="none" stroke="${P.brass}" stroke-width="${rim}"/>`);
  };
  // Reception: the sea line at dusk, a 3 px rule across the wall.
  MD.seaLine = (P, o = {}) => {
    const { y, x0 = 0, x1 = MD.W } = o, t = MD.LW.sea;
    return hourPlate(`<path d="M${x0} ${y} H${x1} V${y + t} H${x0} Z" fill="${o.color || P.sea || P.brass}"/>`);
  };
  // Mehendi: palm-frond shadows on the wall, flat and hard-edged (8 % darker than the wall, P.shadow). Each frond is a
  // curved rachis from a point off the card with paired, drooping leaflets that shorten towards the tip and the base.
  MD.frond = (rnd, o) => {
    const { x, y, angle, length, droop = 0.18, pairs = 30, leaf = 150, width = 9 } = o;
    const ca = Math.cos(angle), sa = Math.sin(angle);
    const P0 = [x, y], P2 = [x + ca * length, y + sa * length];
    const P1 = [x + ca * length * 0.5 - sa * length * droop, y + sa * length * 0.5 + ca * length * droop];
    const at = (t) => [(1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]];
    const tan = (t) => { const dx = 2 * (1 - t) * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]), dy = 2 * (1 - t) * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]); const l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
    const out = [];                                          // one closed shape per part, filled separately (a union)
    // rachis as a tapering strip
    const N = 40, L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, [px, py] = at(t), [tx, ty] = tan(t), w = (1 - t) * 5 + 1;
      L.push([px - ty * w, py + tx * w]); R.push([px + ty * w, py - tx * w]);
    }
    out.push('M' + L.map((q) => `${f(q[0])} ${f(q[1])}`).join(' L') + ' L' + R.reverse().map((q) => `${f(q[0])} ${f(q[1])}`).join(' L') + ' Z');
    for (let i = 0; i < pairs; i++) {
      const t = 0.1 + 0.88 * (i + 0.5) / pairs;
      const [px, py] = at(t), [tx, ty] = tan(t);
      const len = leaf * (0.3 + 0.7 * Math.sin(Math.PI * (0.08 + 0.84 * t))) * (0.9 + rnd() * 0.2);   // leafy to the tip
      for (const side of [1, -1]) {
        const sweep = (0.7 + rnd() * 0.12);                  // radians off the rachis, towards the tip
        const dirx = tx * Math.cos(sweep) - side * ty * Math.sin(sweep), diry = ty * Math.cos(sweep) + side * tx * Math.sin(sweep);
        const ex = px + dirx * len, ey = py + diry * len + len * 0.22;     // the leaflet droops
        const mx = px + dirx * len * 0.5, my = py + diry * len * 0.5 + len * 0.04;
        const w = width * (0.8 + rnd() * 0.3), nx = -diry, ny = dirx;
        out.push(`M${f(px + nx * w * 0.5)} ${f(py + ny * w * 0.5)} Q${f(mx + nx * w)} ${f(my + ny * w)} ${f(ex)} ${f(ey)}` +
          ` Q${f(mx - nx * w * 0.6)} ${f(my - ny * w * 0.6)} ${f(px - nx * w * 0.5)} ${f(py - ny * w * 0.5)} Z`);
      }
    }
    return out;
  };
  // The Mehendi's palm: its crown stands just off the card's left edge (-50, 110), level with the rail, and five fronds
  // fall from it: one long frond arching across the upper wall, three short ones into the top-left corner and one down
  // the left edge. The shadow is clipped to the wall (MD.G.wall): a cast shadow lies on the plaster only, never across the
  // rail or the sky above it (finisher, C4; the first crown stood at (-60, -140) and its shadow swept over the crown of
  // the building). Measured: every leaflet 51 px or more from every text box (the plate is the nearest), 118 000 px² of
  // shadow on the wall (the first palm put 73 000 there), and the fronds cross the groove line at an angle (235 px of cut
  // edge, not a comb of leaflets sliced along it). The suite's one asymmetry and its one crop by the card edge.
  MD.fronds = (P, o = {}) => {
    const rnd = C.rng(o.seed ?? 34);
    const cx = o.x ?? -50, cy = o.y ?? 110;
    const list = o.fronds || [
      { x: cx, y: cy, angle: 0.24, length: 800 },
      { x: cx, y: cy, angle: 0.54, length: 440 },
      { x: cx, y: cy, angle: 0.88, length: 330 },
      { x: cx, y: cy, angle: 1.20, length: 380 },
      { x: cx, y: cy, angle: 1.45, length: 640 },
    ];
    const parts = list.flatMap((fr) => MD.frond(rnd, fr));
    const Wl = MD.G.wall;
    return `<defs><clipPath id="hr-wall"><rect x="0" y="${Wl.top}" width="${MD.W}" height="${Wl.bottom - Wl.top}"/></clipPath></defs>` +
      `<g clip-path="url(#hr-wall)">${hourPlate(`<g fill="${o.color || P.shadow}">${parts.map((d) => `<path d="${d}"/>`).join('')}</g>`)}</g>`;
  };

  // ---------------------------------------------------------------- one call per card
  MD.build = (fn, o = {}) => {
    const P = MD.palette(fn);
    const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
    put('wall', MD.wall(P, o));
    put('facade', MD.facade(P, o));
    put('plinth', MD.terrazzo(P, o));
    // the type colours live in assets/marine.css (static, for every reader of the page); they must match the palette
    const cs = getComputedStyle(document.getElementById('card') || document.body);
    for (const [v, k] of [['--wall', 'wall'], ['--ink', 'ink'], ['--brass', 'brass']]) {
      const got = cs.getPropertyValue(v).trim().toLowerCase();
      if (got !== P[k]) console.error(`marine: ${v} is "${got}" in marine.css but ${P[k]} in MD.palette('${fn}')`);
    }
    return P;
  };

  g.MD = MD;
})(typeof window !== 'undefined' ? window : globalThis);

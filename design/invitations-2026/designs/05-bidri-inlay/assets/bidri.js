/* Bidri Inlay (S05): the shared hand of the suite.
 * Deccani Bidri, drawn as constructed vector: silver (or brass, copper) wire and sheet hammered into channels cut in
 * blackened gunmetal. One rosette, one cartouche, one vine and one stroke family for all five cards; each card changes
 * one variable (the metal, the ground or the technique). Needs studio/lib/craft.js first. Deterministic: every random
 * choice comes from Craft.rng (seed 47 by default), so a card renders identically every time and in every film frame.
 *
 *   BD.card(cfg)                  fills the card's layers (#bg, #construction, #frame, #star) and returns a promise:
 *        cfg = { fn: 'wedding' | 'haldi' | 'mehendi' | 'sangeet' | 'reception',   picks BD.FN[fn] (colours, technique)
 *                ground, ink, metal, display, technique,   override BD.FN[fn] (technique: 'wire' | 'sheet' | 'negative';
 *                                                          display: names, titles and Urdu lines, CSS var --display,
 *                                                          the ink unless set)
 *                star: {cx, cy, R},                 default BD.STAR_FORMAL (formal cards) or BD.STAR_POSTER
 *                frame: {top, foot},                default BD.FRAME_FORMAL or BD.FRAME_POSTER (x and chamfer fixed)
 *                breakAt: {wire, leg, t} }          the smith's 3 px wire break (default: seeded from fn)
 *   BD.rosetteGeom(cx, cy, Rc)    the construction points: P (tips), X (notches), V (inner points), the two wires
 *   BD.rosetteRc(R, technique)    the construction's tip radius for metal that reaches r = R (R 160 -> Rc 134.5)
 *   BD.rosette(o)                 star layer SVG: {cx, cy, R, metal, ground, technique, seed, prefix, breakAt}
 *   BD.construction(o)            film-only construction lines: {cx, cy, R, metal, technique, prefix}
 *   BD.cartouche(o)               frame layer SVG: {top, foot, metal, ground, seed, prefix}
 *   BD.divider(o)                 the formal cards' date-time divider (inline SVG for a .tx with data-role "divider"):
 *                                 {metal, ground, prefix}; BD.card fills every such element
 *   BD.ground(color, seed)        background layer SVG: gunmetal (or patina) with oxide grain and a polishing swirl
 *   BD.LW, BD.FN, BD.FRAME_*, BD.STAR_*   the fixed numbers of the system (below)
 *
 * Every metal piece is drawn as two groups, `<prefix>channels` (the incised channels, the darkened ground) and
 * `<prefix>metal` (the metal alone, grain included), so the metal can be lifted off as a foil plate (P24).
 *
 * Joins are true mitres from offset polygons, so every vertex of a band sits on the construction. Never the `ink`
 * filter (stair-steps on geometry): the metal takes grain and a 0.5 px plate offset against its channel.
 */
(function (g) {
  const C = g.Craft;
  const BD = {};
  const f = (n) => +(+n).toFixed(2);
  BD.W = 1080; BD.H = 1920; BD.cx = 540;
  BD.SEED = 47;

  // ---------------------------------------------------------------- the system's numbers
  // One stroke family: a 6 px sheet rule, a 3.2 px wire (±0.2 px per leg), a 1.5 px channel either side of every
  // piece of metal, 3 px clear where a band passes under another, 3 px construction lines (film only, 40%).
  // Each band of the rosette is a strap of two wires, `strap` px either side of its construction line. On the
  // negative (the Walima's silver sheet) the lines cut back to the ground are `cut` px wide, so they still read at
  // phone width (1.7 px there; the 3.2 px wire would be 1.15 px).
  BD.LW = { rule: 6, wire: 3.2, jitter: 0.2, channel: 1.5, gap: 3, construct: 3, tendril: 2, strap: 5, rim: 3, cut: 4.8 };
  BD.METALS = { silver: '#c9ccd1', brass: '#c9a45c', copper: '#b87333' };
  // Per function (slate S05): ground, ink (text), metal, technique, and display, the colour of the names, titles and
  // Urdu headlines: the ink, so the names are the brightest thing on the card and silver and copper stay the inlay
  // (finisher, review C6: silver names read dimmer than the ink beside them); only the Manjha sets its title in its
  // brass, the haldi's colour.
  BD.FN = {
    wedding: { ground: '#1e1d21', ink: '#ece8e0', metal: '#c9ccd1', technique: 'wire', formal: true },
    haldi: { ground: '#1e1d21', ink: '#f3e6bf', metal: '#c9a45c', display: '#c9a45c', technique: 'wire', formal: false },
    mehendi: { ground: '#173a2e', ink: '#ece8e0', metal: '#c9ccd1', technique: 'wire', formal: false },
    sangeet: { ground: '#231e1d', ink: '#f1e4d8', metal: '#b87333', technique: 'sheet', formal: false },
    reception: { ground: '#26242a', ink: '#f2eee6', metal: '#c9ccd1', technique: 'negative', formal: true },
  };
  // the smith's 3 px wire break, a different place on each card: {wire 0|1, leg 0-11, t along the leg from its start,
  // side +1|-1: which of the strap's two wires}
  BD.BREAK = { wedding: { wire: 1, leg: 6, t: 0.38, side: 1 }, haldi: { wire: 0, leg: 2, t: 0.42, side: -1 },
    mehendi: { wire: 1, leg: 10, t: 0.36, side: 1 }, sangeet: { wire: 0, leg: 8, t: 0.4, side: -1 },
    reception: { wire: 1, leg: 2, t: 0.4, side: 1 } };
  BD.PATINA = '#173a2e';   // the ready variant for families who keep black away from a wedding (slate: ink #ece8e0):
                          // wedding-patina.html and reception-patina.html, cfg.ground = BD.PATINA
  // The rosette: 320 px across (its outer silver tips on r 160) with its top at y 150 on the poster cards (no
  // Bismillah). On the formal cards it is the slate's 300 px star (r 150), centred at y 400 under the Bismillah (tips
  // y 250-550): the ten pixels it gives back let the names breathe and keep the Bismillah's harakat clear of its top
  // tip (finisher, review C2 and C5). The cartouche starts 24 px below its lowest tip.
  BD.STAR_FORMAL = { cx: 540, cy: 400, R: 150 };
  BD.STAR_POSTER = { cx: 540, cy: 310, R: 160 };
  // The cartouche: outer edge 72 px from the card's sides, chamfered 48 px; a 6 px rule, a 30 px vine band and a
  // 3.2 px wire rule (39.2 px in all). Text: 40 px inside the wire at the sides and foot, 16 px below it at the top.
  BD.FRAME = { x0: 72, x1: 1008, chamfer: 48, band: 30, module: 96 };
  // The foot is one line for the whole suite (y 1600). On the posters the block is centred in the box; on the formal
  // cards the text hangs from the top in one block (the date, a divider, the time and the venue together).
  BD.FRAME_FORMAL = { top: 574, foot: 1600 };
  BD.FRAME_POSTER = { top: 494, foot: 1600 };
  BD.frameDepth = () => BD.LW.rule + BD.FRAME.band + BD.LW.wire;            // 39.2
  BD.textTop = (top) => top + BD.frameDepth() + 16;                          // first line box of the cartouche
  BD.textColumn = () => ({ x0: BD.FRAME.x0 + BD.frameDepth() + 40, x1: BD.FRAME.x1 - BD.frameDepth() - 40 });

  // the channel cut for the metal: the ground darkened (an incised line reads darker than the ground)
  BD.shade = (hex, k = 0.58) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k)
    .toString(16).padStart(2, '0')).join('');

  // ---------------------------------------------------------------- 2-D helpers
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (a, s) => [a[0] * s, a[1] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const len = (a) => Math.hypot(a[0], a[1]);
  const unit = (a) => mul(a, 1 / len(a));
  const nrm = (d) => [-d[1], d[0]];
  const meet = (p, d, q, e) => {   // intersection of the lines p + t d and q + s e
    const den = d[0] * e[1] - d[1] * e[0];
    const t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den;
    return add(p, mul(d, t));
  };
  const area = (pts) => pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  // Offset a closed polygon: edge i (pts[i] -> pts[i+1]) moves along its normal by h[i] (a number or one per edge);
  // each vertex becomes the meeting point of its two offset edges (a true mitre). lim (px from the vertex) bevels a
  // mitre that runs further than that, so a channel can stop just past a sharp silver point.
  const offset = (pts, h, lim = Infinity) => {
    const n = pts.length, H = typeof h === 'number' ? Array(n).fill(h) : h;
    const L = pts.map((p, i) => { const d = unit(sub(pts[(i + 1) % n], p)); return { p: add(p, mul(nrm(d), H[i])), d }; });
    const out = [];
    L.forEach((b, i) => {
      const a = L[(i - 1 + n) % n], v = pts[i];
      const m = meet(a.p, a.d, b.p, b.d);
      if (len(sub(m, v)) <= lim) { out.push(m); return; }
      const bis = unit(sub(m, v)), c = add(v, mul(bis, lim)), cd = nrm(bis);
      out.push(meet(a.p, a.d, c, cd), meet(b.p, b.d, c, cd));
    });
    return out;
  };
  // inward offset by d whatever the polygon's winding
  const inset = (pts, d, lim) => offset(pts, area(pts) > 0 ? d : -d, lim);
  const poly = (pts) => 'M' + pts.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L') + ' Z';
  const ring = (pts, a, b, lim) => poly(inset(pts, a, lim)) + ' ' + poly(inset(pts, b, lim));   // evenodd band
  // a closed polyline drawn as a band of half-width h[i] per leg (two offset polygons, evenodd)
  const bandOf = (pts, h, lim) => poly(offset(pts, h, lim)) + ' ' + poly(offset(pts, h.map((x) => -x), lim));
  // a rectangle centred at c, long side along u
  const strip = (c, u, halfLen, halfWid) => {
    const v = nrm(u), a = mul(u, halfLen), b = mul(v, halfWid);
    return poly([add(add(c, a), b), add(sub(c, b), a), sub(sub(c, a), b), add(sub(c, a), b)]);
  };
  BD._geom = { add, sub, mul, dot, len, unit, nrm, meet, offset, inset, poly, ring, strip };

  // ---------------------------------------------------------------- filters
  // grain inside the metal (Craft's: specks that open the shape to the ground), lighter than on paper because a hole
  // in pale silver shows near-black; halved (0.07 -> 0.035) so a sheet reads as polished metal, not pewter, at 1:1
  BD.defs = (p, seed, strength = 0.035) => C.defs({ prefix: p, grain: { seed, strength } });

  // ---------------------------------------------------------------- ground
  // Gunmetal: one flat colour, a fine oxide grain and a faint mottle (clipped to the sheet, so the film's other layers
  // do not carry another copy), and a 2% polishing swirl: seeded arcs, as a cloth leaves them. The grain is felt, not
  // seen: both grain matrices are the first build's scaled by 0.35 with their thresholds kept, and the mottle by 0.4,
  // so the fine grain measures sd 1.7-1.9 grey levels (luminance minus a 12 px blur) on every ground, as polished
  // blackened alloy, not slate (review C4; the first build measured 4.6-5.0).
  BD.ground = (color, seed = BD.SEED) => {
    const rnd = C.rng(seed + 100);
    let arcs = '';
    for (let i = 0; i < 150; i++) {
      const cx = rnd() * BD.W, cy = rnd() * BD.H, r = 70 + rnd() * 230;
      const a0 = rnd() * Math.PI * 2, span = (0.5 + rnd() * 1.6);
      const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a0 + span), cy + r * Math.sin(a0 + span)];
      arcs += `M${f(p0[0])} ${f(p0[1])} A${f(r)} ${f(r)} 0 0 1 ${f(p1[0])} ${f(p1[1])} `;
    }
    return `<defs><filter id="bg-oxide" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.07 -0.02625" result="lite"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed + 3}" result="n2"/>` +
      `<feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.077 -0.02975" result="dark"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="3" seed="${seed + 7}" result="m"/>` +
      `<feColorMatrix in="m" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.02 -0.008" result="mottle"/>` +
      `<feMerge result="all"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="dark"/><feMergeNode in="lite"/></feMerge>` +
      `<feComposite in="all" in2="SourceAlpha" operator="in"/></filter></defs>` +
      `<rect width="${BD.W}" height="${BD.H}" fill="${color}" filter="url(#bg-oxide)"/>` +
      `<path d="${arcs}" fill="none" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1.4" stroke-linecap="round"/>`;
  };

  // ---------------------------------------------------------------- the rosette, constructed
  // Twelve tips P_k on r = R at -90° + 30k. The {12/5} chords P_k -> P_{k+5} cross at the notches X_k
  // (r = R cos75°/cos60°, at the tip angle + 15°) and meet at the inner points V_k (r = R cos75°/cos45°, under each tip).
  // A band runs tip -> notch -> inner point; the bands close into two wires (even tips, odd tips) that cross each
  // other at the twelve notches, over and under in turn.
  BD.rosetteGeom = (cx, cy, R) => {
    const rad = (d) => (d * Math.PI) / 180;
    const pt = (r, deg) => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];
    const RX = (R * Math.cos(rad(75))) / Math.cos(rad(60)), RV = (R * Math.cos(rad(75))) / Math.cos(rad(45));
    const th = (k) => -90 + 30 * k, m = (k) => ((k % 12) + 12) % 12;
    const P = [], X = [], V = [];
    for (let k = 0; k < 12; k++) { P.push(pt(R, th(k))); X.push(pt(RX, th(k) + 15)); V.push(pt(RV, th(k))); }
    const wires = [0, 1].map((w) => {
      const pts = [], legs = [];
      for (let j = 0; j < 6; j++) {
        const k = w + 2 * j;
        pts.push(P[m(k)], V[m(k + 1)]);
      }
      // leg i (pts[i] -> pts[i+1]) passes through the notch X_{w+i}; the wire is over there when i is even
      for (let i = 0; i < 12; i++) legs.push({ i, x: m(w + i), over: i % 2 === 0 });
      return { w, pts, legs };
    });
    // check the construction: every notch lies on the two legs that pass it (collinear to 0.01 px)
    for (const W of wires) for (const lg of W.legs) {
      const a = W.pts[lg.i], b = W.pts[(lg.i + 1) % 12], x = X[lg.x];
      const d = Math.abs((b[0] - a[0]) * (x[1] - a[1]) - (b[1] - a[1]) * (x[0] - a[0])) / len(sub(b, a));
      if (d > 0.01) throw new Error(`rosette: notch ${lg.x} is ${d.toFixed(3)} px off leg ${lg.i} of wire ${W.w}`);
    }
    // and at each notch exactly one wire is over
    for (let k = 0; k < 12; k++) {
      const at = wires.map((W) => W.legs.find((lg) => lg.x === k));
      if (at[0].over === at[1].over) throw new Error(`rosette: notch ${k} is over (or under) on both wires`);
    }
    const outline = [];
    for (let k = 0; k < 12; k++) outline.push(P[k], X[k]);
    return { cx, cy, R, RX, RV, P, X, V, wires, outline };
  };

  // The width of a rosette's lines: the wire, or on the negative the wider cut-back line.
  BD.lineW = (technique = 'wire') => (technique === 'negative' ? BD.LW.cut : BD.LW.wire);
  // The construction's tip radius (the bands' centre lines) for a rosette whose metal reaches r = R: on wire the outer
  // wire's silver point, on a sheet the sheet's point (a 3 px rim outside the outer line).
  BD.rosetteRc = (R, technique = 'wire') => {
    const { strap: s, rim } = BD.LW;
    return R - (s + BD.lineW(technique) / 2 + (technique === 'wire' ? 0 : rim)) / Math.sin(Math.PI / 12);
  };

  // The rosette as inlay. Every band is a strap of two wires, 5 px either side of its construction line, each wire in
  // its own 1.5 px channel. technique 'wire': silver wire on the ground (tarkashi). 'sheet': the rosette one sheet of
  // metal, its straps engraved as channels (the Dholki's copper). 'negative': one sheet with the straps cut back to the
  // ground (teh-nishan; the Walima's silver, a negative of the Nikah). No word is ever set on a sheet.
  BD.rosette = (o = {}) => {
    const { cx, cy, R } = { ...BD.STAR_FORMAL, ...o };
    const metal = o.metal || BD.METALS.silver, ground = o.ground || '#1e1d21', tech = o.technique || 'wire';
    const pre = o.prefix || 'st-', seed = o.seed ?? BD.SEED, chan = BD.shade(ground);
    const G = BD.rosetteGeom(cx, cy, BD.rosetteRc(R, tech)), rnd = C.rng(seed);
    const { channel: hc, gap, strap: s } = BD.LW;
    // one width per wire per leg: 3.2 ± 0.2 px (4.8 ± 0.2 px for the negative's cut lines); the two wires of a strap
    // are two pieces of wire
    const lw = BD.lineW(tech);
    const hw = G.wires.map(() => [0, 1].map(() => Array.from({ length: 12 }, () => (lw + (rnd() - 0.5) * 2 * BD.LW.jitter) / 2)));
    const lines = G.wires.map((W) => [offset(W.pts, s), offset(W.pts, -s)]);   // the two wires' centre lines, mitred
    const legDir = (W, i) => unit(sub(W.pts[(i + 1) % 12], W.pts[i]));
    const half = (w, i) => s + Math.max(hw[w][0][i], hw[w][1][i]);            // a strap's half-width (silver) on leg i
    // Where a strap passes under: both its wires and their channels stop 3 px clear of the over strap's channels. The
    // cut is a parallelogram along both straps, so it touches the under strap at that crossing and nothing else.
    const cuts = G.wires.map((W) => W.legs.filter((lg) => !lg.over).map((lg) => {
      const O = G.wires[1 - W.w], ol = O.legs.find((q) => q.x === lg.x);
      const u = legDir(O, ol.i), v = legDir(W, lg.i), sn = Math.abs(u[0] * v[1] - u[1] * v[0]);
      const A = mul(u, (half(W.w, lg.i) + hc + 1) / sn), B = mul(v, (half(O.w, ol.i) + hc + gap) / sn), X = G.X[lg.x];
      return poly([add(add(X, A), B), sub(add(X, A), B), sub(sub(X, A), B), add(sub(X, A), B)]);
    }).join(' '));
    // the smith's break: 3 px of one wire of one strap, where the wire ran out (its channel shows)
    const br = o.breakAt || BD.BREAK.wedding;
    const bW = G.wires[br.wire], bi = br.leg, bd = legDir(bW, bi);
    const bp = add(add(bW.pts[bi], mul(sub(bW.pts[(bi + 1) % 12], bW.pts[bi]), br.t)), mul(nrm(bd), (br.side || 1) * s));
    const breakCut = strip(bp, bd, gap / 2, s - 1);
    const full = `<rect width="${BD.W}" height="${BD.H}" fill="#fff"/>`;
    let defs = BD.defs(pre, seed + 1);
    G.wires.forEach((W, w) => {
      defs += `<mask id="${pre}m${w}" maskUnits="userSpaceOnUse" x="0" y="0" width="${BD.W}" height="${BD.H}">${full}<path d="${cuts[w]}" fill="#000"/></mask>`;
      defs += `<mask id="${pre}s${w}" maskUnits="userSpaceOnUse" x="0" y="0" width="${BD.W}" height="${BD.H}">${full}<path d="${cuts[w]}${w === br.wire ? ' ' + breakCut : ''}" fill="#000"/></mask>`;
    });
    const s15 = Math.sin(Math.PI / 12);
    const tipLim = (h) => h / s15 + hc;   // a channel stops 1.5 px past the silver point
    const wiresD = (w) => lines[w].map((L, k) => bandOf(L, hw[w][k], Infinity)).join(' ');
    const chansD = (w) => lines[w].map((L, k) => bandOf(L, hw[w][k].map((h) => h + hc), tipLim(1.6))).join(' ');
    const mis = (x) => `<g transform="translate(0.4 -0.3)">${x}</g>`;   // the metal plate, 0.5 px off its channels
    // Two plates, kept apart (P24): the channels (the incised lines, and a sheet's seat) in the darkened ground, and
    // over them the metal alone, so the metal group can be taken off as a foil plate. A sheet's lines are knocked out
    // of the metal (a mask), not painted over it.
    let chanG = '', metalG = '';
    if (tech === 'wire') {
      for (const W of G.wires) chanG += `<path d="${chansD(W.w)}" fill="${chan}" fill-rule="evenodd" mask="url(#${pre}m${W.w})"/>`;
      metalG = `<g fill="${metal}" filter="url(#${pre}grain)">` +
        G.wires.map((W) => `<path d="${wiresD(W.w)}" fill-rule="evenodd" mask="url(#${pre}s${W.w})"/>`).join('') + '</g>';
    } else {
      // the sheet: the rosette's outline out past the outer lines by a 3 px rim, seated in its own channel
      const out = area(G.outline) > 0 ? -1 : 1, d0 = s + lw / 2 + BD.LW.rim;
      const sheet = poly(offset(G.outline, out * d0));
      const seat = poly(offset(G.outline, out * (d0 + hc), d0 / s15 + hc));
      // the copper sheet's lines are engraved: the seat lies under the whole sheet and shows in them. The negative's
      // lines are cut back to the alloy: its seat is only a ring under the sheet's edge, so they show the ground.
      chanG = tech === 'negative' ? `<path d="${seat} ${poly(offset(G.outline, out * (d0 - hc)))}" fill="${chan}" fill-rule="evenodd"/>`
        : `<path d="${seat}" fill="${chan}"/>`;
      // the straps' lines knocked out of the sheet, each wire through its own mask, so its under-crossings and the
      // smith's break stay metal
      defs += `<mask id="${pre}ko" maskUnits="userSpaceOnUse" x="0" y="0" width="${BD.W}" height="${BD.H}">${full}` +
        G.wires.map((W) => `<path d="${wiresD(W.w)}" fill="#000" fill-rule="evenodd" mask="url(#${pre}s${W.w})"/>`).join('') + '</mask>';
      metalG = `<path d="${sheet}" fill="${metal}" filter="url(#${pre}grain)" mask="url(#${pre}ko)"/>`;
    }
    return `<defs>${defs}</defs><g id="${pre}channels">${chanG}</g><g id="${pre}metal">${mis(metalG)}</g>`;
  };

  // The compass-and-straightedge construction (shown by the film only): the circle, the six diameters, the twelve
  // {12/5} chords and the circles through the notches and the inner points; 3 px metal lines at 40%.
  BD.construction = (o = {}) => {
    const { cx, cy, R } = { ...BD.STAR_FORMAL, ...o };
    const G = BD.rosetteGeom(cx, cy, BD.rosetteRc(R, o.technique)), metal = o.metal || BD.METALS.silver;
    let d = '';
    for (let k = 0; k < 6; k++) d += `M${f(G.P[k][0])} ${f(G.P[k][1])} L${f(G.P[k + 6][0])} ${f(G.P[k + 6][1])} `;
    for (let k = 0; k < 12; k++) { const q = G.P[(k + 5) % 12]; d += `M${f(G.P[k][0])} ${f(G.P[k][1])} L${f(q[0])} ${f(q[1])} `; }
    const circ = (r) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/>`;
    return `<g opacity="0.4" fill="none" stroke="${metal}" stroke-width="${BD.LW.construct}" stroke-linecap="round">` +
      `${circ(G.R)}${circ(G.RX)}${circ(G.RV)}<path d="${d}"/></g>`;
  };

  // ---------------------------------------------------------------- the cartouche and its vine
  BD.frameOctagon = (top, foot, c = BD.FRAME.chamfer) => {
    const { x0, x1 } = BD.FRAME;
    return [[x0 + c, top], [x1 - c, top], [x1, top + c], [x1, foot - c], [x1 - c, foot], [x0 + c, foot], [x0, foot - c], [x0, top + c]];
  };
  // A leaf (sheet, pointing along +x from the origin) and its channel; a lozenge node; a tendril.
  const leafD = (L, Wd, grow = 0) => {
    const l = L + grow, w = Wd / 2 + grow * 0.45;
    return `M${f(-grow)} 0 C${f(l * 0.22)} ${f(-w * 1.25)} ${f(l * 0.62)} ${f(-w * 1.05)} ${f(l)} 0 C${f(l * 0.62)} ${f(w * 1.05)} ${f(l * 0.22)} ${f(w * 1.25)} ${f(-grow)} 0 Z`;
  };
  const lozD = (a, b, grow = 0) => `M${f(-a - grow * 1.4)} 0 L0 ${f(-b - grow * 1.4)} L${f(a + grow * 1.4)} 0 L0 ${f(b + grow * 1.4)} Z`;

  // One half-side of vine, in local coordinates: from x = 0 (the node it springs from) to x = Lrun along +x, the band's
  // outer side at -y. Whole 96 px modules; the remainder is straight stem, three tenths at the node (so the stem leaves
  // it with a short stalk) and the rest at the corner, where the stem straightens to turn into the chamfer. Returns
  // {stem, leaves:[transform], tendrils} with leaves and tendrils alternating sides, one leaf per half-module.
  const vineRun = (Lrun, M, amp) => {
    const n = Math.max(1, Math.floor(Lrun / M)), s = (Lrun - n * M) * 0.3;
    let d = `M0 0 L${f(s)} 0 `;
    const leaves = [], tendrils = [];
    for (let h = 0; h < 2 * n; h++) {
      const x0 = s + (h * M) / 2, x1 = x0 + M / 2, sg = h % 2 === 0 ? -1 : 1, a = amp * sg;
      // a half-wave: out to the crest and back to the axis (cubics with the crest at the half-wave's middle)
      d += `C${f(x0 + M * 0.12)} ${f(a * 1.33)} ${f(x1 - M * 0.12)} ${f(a * 1.33)} ${f(x1)} 0 `;
      // the leaf springs from the crest and lies in the bay on the far side of the axis, pointing on along the run
      leaves.push({ x: x0 + M * 0.26, y: a * 0.96, rot: -sg * 33 });
      if (h % 2 === 1) tendrils.push({ x: x0 + M * 0.06, y: a * 0.35, sg });
    }
    d += `L${f(Lrun)} 0`;
    return { stem: d, leaves, tendrils, n, s };
  };
  // A tendril: a short wire leaving the stem and curling one and a quarter turns, inside the band.
  const tendrilD = (sg) => {
    const k = -sg;   // curl toward the far side of the axis
    return `M0 0 C3 ${f(k * 2)} 7 ${f(k * 6.5)} 6 ${f(k * 9.5)} C5.3 ${f(k * 11.6)} 2.6 ${f(k * 12)} 1.7 ${f(k * 10.2)} C1.1 ${f(k * 8.9)} 2.3 ${f(k * 7.6)} 3.4 ${f(k * 8.4)}`;
  };

  BD.cartouche = (o = {}) => {
    const { top, foot } = { ...BD.FRAME_FORMAL, ...o };
    const metal = o.metal || BD.METALS.silver, ground = o.ground || '#1e1d21', chan = BD.shade(ground);
    const pre = o.prefix || 'fr-', seed = o.seed ?? BD.SEED + 2;
    const { rule, wire, channel: hc } = BD.LW, band = BD.FRAME.band, M = BD.FRAME.module;
    const oct = BD.frameOctagon(top, foot);
    const dIn = rule + band;                       // inner wire's outer edge
    const mid = rule + band / 2;                   // the vine's axis
    // rules: the 6 px sheet rule and the 3.2 px wire, each in its channel
    const chanD = ring(oct, -hc, rule + hc) + ' ' + ring(oct, dIn - hc, dIn + wire + hc);
    const metalD = ring(oct, 0, rule) + ' ' + ring(oct, dIn, dIn + wire);
    // the vine's axis polygon and its runs: each side has a node at its midpoint and nodes at the chamfers
    const ax = inset(oct, mid);
    const runs = [];   // {node: [x,y], dir: unit, L}
    const nodes = [];
    for (let i = 0; i < 8; i += 2) {
      const a = ax[i], b = ax[i + 1];             // a straight side of the axis (top, right, bottom, left)
      const u = unit(sub(b, a)), Ls = len(sub(b, a)), m = add(a, mul(u, Ls / 2));
      const c0 = add(ax[(i + 7) % 8], mul(sub(a, ax[(i + 7) % 8]), 0.5));   // chamfer midpoint before this side
      nodes.push({ p: m, u, kind: 'side' }, { p: c0, u: unit(sub(a, ax[(i + 7) % 8])), kind: 'corner' });
      runs.push({ from: m, u, L: Ls / 2 }, { from: m, u: mul(u, -1), L: Ls / 2 });
    }
    const NODE = { side: [10, 7.5], corner: [9, 7] };
    let stems = '', leafT = [], tend = '';
    const toWorld = (r, x, y) => add(add(r.from, mul(r.u, x)), mul(nrm(r.u), y));
    for (const r of runs) {
      // mirror the two halves of a side about its node: the run's outer side is always toward the frame's edge
      const outer = (() => { const p = toWorld(r, 10, 1), q = toWorld(r, 10, -1), c = [BD.cx, (top + foot) / 2]; return len(sub(p, c)) > len(sub(q, c)) ? 1 : -1; })();
      const start = NODE.side[0] + 1.5, Lrun = r.L - start;
      const V = vineRun(Lrun, M, 6);
      const T = (x, y) => toWorld(r, start + x, -outer * y);   // local -y is the outer side
      // stem: sample the local path to world coordinates by transforming its points
      const seg = V.stem.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (m0, x, y) => { const p = T(+x, +y); return `${f(p[0])} ${f(p[1])}`; });
      // the stem turns into the chamfer and stops at the corner node
      const end = T(Lrun, 0), cn = nodes.filter((n) => n.kind === 'corner').reduce((a, b) => (len(sub(a.p, end)) < len(sub(b.p, end)) ? a : b));
      const toC = sub(cn.p, end), stop = add(end, mul(unit(toC), len(toC) - NODE.corner[0] - 1.5));
      stems += seg + ` L${f(stop[0])} ${f(stop[1])} `;
      const ang = (Math.atan2(r.u[1], r.u[0]) * 180) / Math.PI;
      for (const lf of V.leaves) { const p = T(lf.x, lf.y); leafT.push(`translate(${f(p[0])} ${f(p[1])}) rotate(${f(ang - outer * lf.rot)})`); }
      for (const t of V.tendrils) { const p = T(t.x, t.y); tend += `<path transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(ang)}) scale(1 ${-outer})" d="${tendrilD(t.sg)}"/>`; }
    }
    const node = (n, grow) => { const [a, b] = NODE[n.kind]; const ang = (Math.atan2(n.u[1], n.u[0]) * 180) / Math.PI; return `<path transform="translate(${f(n.p[0])} ${f(n.p[1])}) rotate(${f(ang)})" d="${lozD(a, b, grow)}"/>`; };
    const LEAF = [15, 6.4];
    const leaves = (grow) => leafT.map((t) => `<path transform="${t}" d="${leafD(LEAF[0], LEAF[1], grow)}"/>`).join('');
    const defs = BD.defs(pre, seed + 1);
    const mis = (s) => `<g transform="translate(0.4 -0.3)">${s}</g>`;
    // two plates, as on the rosette (P24): the channels, then the metal alone (the foil plate if the card is foiled)
    return `<defs>${defs}</defs>` +
      // channels: rules, stems, tendrils, leaves, nodes
      `<g id="${pre}channels"><path d="${chanD}" fill="${chan}" fill-rule="evenodd"/>` +
      `<g fill="none" stroke="${chan}" stroke-linecap="round" stroke-linejoin="round"><path d="${stems}" stroke-width="${wire + 2 * hc}"/><g stroke-width="${BD.LW.tendril + 2 * hc}">${tend}</g></g>` +
      `<g fill="${chan}">${leaves(hc)}${nodes.map((n) => node(n, hc)).join('')}</g></g>` +
      `<g id="${pre}metal">` + mis(`<g filter="url(#${pre}grain)"><path d="${metalD}" fill="${metal}" fill-rule="evenodd"/>` +
        `<g fill="none" stroke="${metal}" stroke-linecap="round" stroke-linejoin="round"><path d="${stems}" stroke-width="${wire}"/><g stroke-width="${BD.LW.tendril}">${tend}</g></g>` +
        `<g fill="${metal}">${leaves(0)}${nodes.map((n) => node(n, 0)).join('')}</g></g>`) + '</g>';
  };

  // The divider between the date and the time on the formal cards: a 120 px wire rule with the frame's side-node
  // lozenge (20 x 15 px) at its centre, inlaid like the frame (metal over its 1.5 px channel, 0.5 px plate offset,
  // grain). It is a `.tx` line (data-role "divider"), so it stays out of the website's text-free art and the film
  // draws it outwards from its centre. Returns an inline SVG 132 x 24 px, centred on the card's axis.
  BD.divider = (o = {}) => {
    const metal = o.metal || BD.METALS.silver, chan = BD.shade(o.ground || '#1e1d21'), pre = o.prefix || 'dv-';
    const { wire, channel: hc } = BD.LW, [a, b] = [10, 7.5], half = 60;
    // two half-rules from 1.5 px off the lozenge's points to the rule's ends (round caps inside the 120 px)
    const x0 = a + 1.5 + wire / 2, x1 = half - wire / 2;
    const rule = `M${f(-x1)} 0 L${f(-x0)} 0 M${f(x0)} 0 L${f(x1)} 0`;
    const strokes = (w, col) => `<path d="${rule}" fill="none" stroke="${col}" stroke-width="${f(w)}" stroke-linecap="round"/>`;
    return `<svg width="132" height="24" viewBox="-66 -12 132 24" style="display:block;margin:0 auto" aria-hidden="true">` +
      `<defs>${BD.defs(pre, BD.SEED + 5)}</defs>` +
      `<g id="${pre}channels">${strokes(wire + 2 * hc, chan)}<path d="${lozD(a, b, hc)}" fill="${chan}"/></g>` +
      `<g id="${pre}metal"><g transform="translate(0.4 -0.3)"><g filter="url(#${pre}grain)">${strokes(wire, metal)}` +
      `<path d="${lozD(a, b, 0)}" fill="${metal}"/></g></g></g></svg>`;
  };

  // ---------------------------------------------------------------- one call per card
  BD.card = (cfg = {}) => {
    const fn = cfg.fn || 'wedding', base = BD.FN[fn] || BD.FN.wedding;
    const c = { ...base, ...cfg };
    const star = { ...(c.formal ? BD.STAR_FORMAL : BD.STAR_POSTER), ...(cfg.star || {}) };
    const frame = { ...(c.formal ? BD.FRAME_FORMAL : BD.FRAME_POSTER), ...(cfg.frame || {}) };
    const root = document.documentElement.style;
    root.setProperty('--ground', c.ground); root.setProperty('--ink', c.ink); root.setProperty('--metal', c.metal);
    root.setProperty('--display', c.display || c.ink);
    const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
    set('bg', BD.ground(c.ground, BD.SEED));
    set('construction', BD.construction({ ...star, metal: c.metal, technique: c.technique, prefix: 'cn-' }));
    set('frame', BD.cartouche({ ...frame, metal: c.metal, ground: c.ground, prefix: 'fr-' }));
    set('star', BD.rosette({ ...star, metal: c.metal, ground: c.ground, technique: c.technique, prefix: 'st-', breakAt: cfg.breakAt || BD.BREAK[fn] }));
    document.querySelectorAll('.tx[data-role="divider"]').forEach((el, i) => { el.innerHTML = BD.divider({ metal: c.metal, ground: c.ground, prefix: `dv${i}-` }); });
    return Promise.resolve({ star, frame, colors: c });
  };

  g.BD = BD;
})(window);

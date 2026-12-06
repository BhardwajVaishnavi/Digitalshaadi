/* Rajwada Dusk: the shared hand of the suite.
 * One jharokha geometry, one family of stroke weights and one motif vocabulary for all five cards,
 * so the set reads as a single print run in five colourways. Needs studio/lib/craft.js loaded first.
 * Everything is seeded (Craft.rng): a card renders identically every time and in every video frame.
 *
 *   RD.paper(color, seed, tint, strength)   background layer content (paper + tooth + fibre)
 *   RD.defs(prefix, seed, {grain, foil, tooth})  per-layer filter defs; ids are document-global, so every layer gets
 *                                           its own prefix. tooth: {seed, tint, strength} gives an ink field the
 *                                           paper's own tooth and fibre (same noise as RD.paper with the same seed)
 *   RD.jharokha(parts)                      {field, line, hair, arch, solid} path strings for the frame; each card inks them
 *   RD.archD(by, open, toSill)              the ogee arch (foil centre line when by = 0)
 *   RD.butiA/B, divider, toran, henna, hennaDrop, scallops, bulbs, lakePalace, water ...  motifs
 * Line work is never displaced (an feDisplacementMap at 1x turns straight rules into stair-steps);
 * the hand-printed feel comes from per-plate misregistration and the grain filter instead.
 */
(function (g) {
  const C = g.Craft;
  const RD = {};
  const f = (n) => +(+n).toFixed(2);
  RD.W = 1080; RD.H = 1920; RD.cx = 540;

  // One stroke family for the whole suite: a 2.4 px rule, a 1.15 px hairline, a 5.2 px foil rule; 3 px type rules.
  RD.LW = { rule: 2.4, hair: 1.15, foil: 5.2, gap: 7, typeRule: 3 };
  // One grain for every ink plate, a lighter one for the foil.
  RD.GRAIN = 0.16; RD.GRAIN_FOIL = 0.12;

  // The jharokha, measured once. Arch box is the foil rule's centre line.
  RD.G = {
    arch: { x: 166, y: 392, w: 748, h: 1264, spring: 420 },
    frame: { x: 124, y: 344, w: 832, h: 1312 },
    eave: { x0: 92, x1: 988, top: 312, bot: 344 },
    drum: { cx: 540, w: 232, top: 284, bot: 312 },
    dome: { cx: 540, w: 204, base: 284, h: 140 },
    sill: { x0: 100, x1: 980, top: 1656, bot: 1672 },
    parapet: { x0: 124, x1: 956, top: 1672, bot: 1740, panels: 3, post: 16 },
    ledge: { x0: 108, x1: 972, top: 1740, bot: 1754 },
    brackets: { top: 1754, h: 60, w: 54 },
  };

  // ---------------------------------------------------------------- filters
  // The paper's tooth and fibre (and, for the sheet itself, its mottle), tinted, as filter primitives.
  const tint01 = (tint) => [1, 3, 5].map((i) => +(parseInt(tint.slice(i, i + 2), 16) / 255).toFixed(5));
  const toothFX = (seed, tint, strength, mottle) => {
    const [r, g, b] = tint01(tint), q = (n) => +n.toFixed(5);
    const m = (a, k) => `0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${q(strength * a)} ${q(-strength * k)}`;
    return `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="${m(1.6, 0.55)}" result="tooth"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="2" seed="${seed + 7}" result="fb"/>` +
      `<feColorMatrix in="fb" type="matrix" values="${m(6, 4.3)}" result="fibre"/>` +
      (mottle ? `<feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="${seed + 13}" result="mo"/>` +
        `<feColorMatrix in="mo" type="matrix" values="${m(0.8, 0.3)}" result="mottle"/>` : '') +
      `<feMerge result="sheet"><feMergeNode in="SourceGraphic"/>${mottle ? '<feMergeNode in="mottle"/>' : ''}<feMergeNode in="fibre"/><feMergeNode in="tooth"/></feMerge>` +
      `<feComposite in="sheet" in2="SourceAlpha" operator="in"/>`;
  };
  // An ink field printed on this paper shows the paper's tooth too: the same noise (same seed as RD.paper), in a tint
  // darker than a light field or lighter than a dark one, clipped to the field's own alpha (its grain holes stay holes).
  RD.toothFilter = (id, { seed, tint, strength }) =>
    `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${toothFX(seed, tint, strength, false)}</filter>`;
  RD.defs = (p, seed, o = {}) => C.defs({
    grain: { id: p + '-grain', seed, strength: o.grain ?? RD.GRAIN },
    ...(o.foil ? { foil: { id: p + '-foil', colors: o.foil, angle: 35 } } : {}),
  }) + (o.tooth ? RD.toothFilter(p + '-tooth', o.tooth) : '');
  // Flat foil: a narrow metallic swing around the base colour, never a shine.
  RD.foilStops = ['#a37a3b', '#c29c58', '#b48a46', '#cba768', '#a9813f'];

  // Paper: the same tooth, fibre and mottle as Craft's paper filter, but clipped to the sheet itself
  // (feComposite in SourceAlpha). Craft's version paints its noise even when the sheet is hidden, so
  // every layer that tools/export-layers.cjs cuts for the film would carry another copy of the paper.
  RD.paper = (color, seed, tint = '#4a3a26', strength = 0.085) =>
    `<defs><filter id="bg-paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${toothFX(seed, tint, strength, true)}</filter></defs>` +
    `<rect width="${RD.W}" height="${RD.H}" fill="${color}" filter="url(#bg-paper)"/>`;

  // ---------------------------------------------------------------- arch geometry
  RD.archBox = (by = 0) => {
    const a = RD.G.arch;
    return by ? { x: a.x + by, y: a.y + by, w: a.w - 2 * by, h: a.h - 2 * by, spring: a.spring - by * 0.6 } : { ...a };
  };
  RD.archD = (by = 0, open = false, toSill = false) => {
    const b = RD.archBox(by);
    if (toSill) b.h = RD.G.arch.y + RD.G.arch.h - b.y;
    const d = C.arch('ogee', b);
    return open ? d.replace(/\s*Z\s*$/, '') : d;
  };
  // Half-width of an ogee arch box at height y (sampled from the same Bezier Craft draws).
  const bez = (p0, p1, p2, p3, t) => { const u = 1 - t; return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]; };
  RD.archHalf = (y, box = RD.G.arch) => {
    const { x, w, spring: r } = box, y0 = box.y, xc = x + w / 2;
    if (y >= y0 + r) return w / 2;
    if (y < y0) return -1;
    const L = (fx, fy) => [x + w * fx, y0 + r * fy];
    const segs = [[[x, y0 + r], L(0, 0.58), L(0.1, 0.36), L(0.3, 0.26)], [L(0.3, 0.26), L(0.43, 0.2), L(0.47, 0.1), [xc, y0]]];
    let best = -1;
    for (const s of segs) for (let i = 0; i <= 160; i++) {
      const p = bez(...s, i / 160);
      if (Math.abs(p[1] - y) < 2.2) best = Math.max(best, xc - p[0]);
    }
    return best;
  };
  // Dense samples of an absolute path made of M and C commands (and a closing Z): [{x, y, seg, L}].
  RD.cubicPoints = (d, step = 0.4) => {
    const n = d.match(/-?\d*\.?\d+(?:e-?\d+)?/g).map(Number);
    let i = 2, cur = [n[0], n[1]], seg = 0, L = 0;
    const pts = [{ x: cur[0], y: cur[1], seg: 0, L: 0 }];
    while (i + 5 < n.length) {
      const [x1, y1, x2, y2, x3, y3] = n.slice(i, i + 6); i += 6;
      const P = (t) => bez(cur, [x1, y1], [x2, y2], [x3, y3], t);
      let len = 0, pr = cur;
      for (let k = 1; k <= 50; k++) { const q = P(k / 50); len += Math.hypot(q[0] - pr[0], q[1] - pr[1]); pr = q; }
      const m = Math.max(4, Math.ceil(len / step));
      let prev = cur;
      for (let k = 1; k <= m; k++) { const q = P(k / m); L += Math.hypot(q[0] - prev[0], q[1] - prev[1]); pts.push({ x: q[0], y: q[1], seg, L }); prev = q; }
      cur = [x3, y3]; seg++;
    }
    return pts;
  };

  // ---------------------------------------------------------------- architecture parts (paths)
  RD.domeD = (cx, base, w, h) => {
    const a = w / 2;
    return `M${f(cx - a)} ${f(base)} C${f(cx - a * 1.17)} ${f(base - h * 0.34)} ${f(cx - a * 0.86)} ${f(base - h * 0.82)} ${f(cx)} ${f(base - h)}` +
      ` C${f(cx + a * 0.86)} ${f(base - h * 0.82)} ${f(cx + a * 1.17)} ${f(base - h * 0.34)} ${f(cx + a)} ${f(base)} Z`;
  };
  // Kalash finial: bowl, two beads and a spike, standing at (cx, y).
  RD.finial = (cx, y, s = 1) => {
    const r1 = 8.5 * s, r2 = 5.2 * s;
    return `<path d="M${f(cx - 11 * s)} ${f(y)} C${f(cx - 9 * s)} ${f(y - 6 * s)} ${f(cx + 9 * s)} ${f(y - 6 * s)} ${f(cx + 11 * s)} ${f(y)} Z"/>` +
      `<circle cx="${f(cx)}" cy="${f(y - 5 * s - r1)}" r="${f(r1)}"/>` +
      `<circle cx="${f(cx)}" cy="${f(y - 7 * s - 2 * r1 - r2)}" r="${f(r2)}"/>` +
      `<path d="M${f(cx - 1.6 * s)} ${f(y - 8 * s - 2 * r1 - 2 * r2)} L${f(cx)} ${f(y - 30 * s - 2 * r1 - 2 * r2)} L${f(cx + 1.6 * s)} ${f(y - 8 * s - 2 * r1 - 2 * r2)} Z"/>`;
  };
  // A row of small upturned lotus petals along a base line (padma band).
  RD.petalRow = (x0, x1, y, n, ph) => {
    const step = (x1 - x0) / n;
    let d = `M${f(x0)} ${f(y)}`;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * step, b = a + step, m = (a + b) / 2;
      d += ` C${f(a + step * 0.05)} ${f(y - ph * 0.9)} ${f(m - step * 0.12)} ${f(y - ph)} ${f(m)} ${f(y - ph * 1.08)}` +
        ` C${f(m + step * 0.12)} ${f(y - ph)} ${f(b - step * 0.05)} ${f(y - ph * 0.9)} ${f(b)} ${f(y)}`;
    }
    return d;
  };
  RD.eaveD = (e = RD.G.eave) =>
    `M${f(e.x0 + 22)} ${e.top} H${f(e.x1 - 22)} C${f(e.x1 - 6)} ${e.top} ${f(e.x1)} ${f(e.top + 10)} ${f(e.x1)} ${e.bot}` +
    ` H${f(e.x0)} C${f(e.x0)} ${f(e.top + 10)} ${f(e.x0 + 6)} ${e.top} ${f(e.x0 + 22)} ${e.top} Z`;
  // Corbel bracket under the balcony, hanging from (cx, top): a block, two receding steps, a lotus-bud pendant.
  RD.bracketD = (cx, top, w, h) => {
    const a = w / 2, a1 = a * 0.78, a2 = a * 0.58, b = a * 0.5;
    const y1 = top + h * 0.22, y2 = top + h * 0.38, y3 = top + h * 0.52;
    return `M${f(cx - a)} ${f(top)} H${f(cx + a)} V${f(y1)} H${f(cx + a1)} V${f(y2)} H${f(cx + a2)} V${f(y3)}` +
      ` C${f(cx + a2)} ${f(top + h * 0.58)} ${f(cx + b * 1.1)} ${f(top + h * 0.62)} ${f(cx + b * 1.1)} ${f(top + h * 0.75)}` +
      ` C${f(cx + b * 1.1)} ${f(top + h * 0.88)} ${f(cx + b * 0.4)} ${f(top + h * 0.93)} ${f(cx)} ${f(top + h)}` +
      ` C${f(cx - b * 0.4)} ${f(top + h * 0.93)} ${f(cx - b * 1.1)} ${f(top + h * 0.88)} ${f(cx - b * 1.1)} ${f(top + h * 0.75)}` +
      ` C${f(cx - b * 1.1)} ${f(top + h * 0.62)} ${f(cx - a2)} ${f(top + h * 0.58)} ${f(cx - a2)} ${f(y3)}` +
      ` V${f(y2)} H${f(cx - a1)} V${f(y1)} H${f(cx - a)} Z`;
  };
  // A small open pavilion (chhatri): plinth, two posts with an ogee opening, a slab and a dome.
  RD.chhatri = (cx, base, s = 1) => {
    const fill = [], line = [];
    const slabB = { x: cx - 50 * s, y: base - 9 * s, w: 100 * s, h: 9 * s };
    const postH = 42 * s, postW = 7 * s, span = 33 * s;
    const slabT = { x: cx - 54 * s, y: base - 9 * s - postH - 8 * s, w: 108 * s, h: 8 * s };
    const domeBase = slabT.y, domeW = 70 * s, domeH = 50 * s;
    const R = (r) => `<rect x="${f(r.x)}" y="${f(r.y)}" width="${f(r.w)}" height="${f(r.h)}"/>`;
    fill.push(R(slabB), R(slabT), `<path d="${RD.domeD(cx, domeBase, domeW, domeH)}"/>`);
    fill.push(R({ x: cx - span - postW / 2, y: slabB.y - postH, w: postW, h: postH }), R({ x: cx + span - postW / 2, y: slabB.y - postH, w: postW, h: postH }));
    const ob = { x: cx - span + postW / 2, y: slabB.y - postH + 4 * s, w: 2 * span - postW, h: postH - 4 * s, spring: 22 * s };
    // the opening is an arch cut from a solid panel between the posts (its spandrels are wall, not air)
    fill.push(`<path fill-rule="evenodd" d="M${f(ob.x)} ${f(slabB.y - postH)} H${f(ob.x + ob.w)} V${f(slabB.y)} H${f(ob.x)} Z ${C.arch('ogee', ob)}"/>`);
    line.push(`<path d="${RD.domeD(cx, domeBase, domeW, domeH)}"/>`, R(slabB), R(slabT));
    line.push(R({ x: cx - span - postW / 2, y: slabB.y - postH, w: postW, h: postH }), R({ x: cx + span - postW / 2, y: slabB.y - postH, w: postW, h: postH }));
    line.push(`<path d="${C.arch('ogee', ob).replace(/\s*Z\s*$/, '')}"/>`);
    const fin = RD.finial(cx, domeBase - domeH + 1, 0.55 * s);
    return { fill: fill.join(''), line: line.join(''), finial: fin, dome: { cx, base: domeBase, w: domeW, h: domeH } };
  };

  // ---------------------------------------------------------------- the jharokha
  // o.parts: {dome, eave, chhatris, frame, archLine, balcony, brackets}, all on by default.
  // RD.jharokhaTop / RD.jharokhaBody split it so things hung from under the chhajja (a toran) can sit between the two
  // in the layer stack: their cords then run up behind the eave.
  // `arch` is the hairline just inside the window: it lies on the paper, not on the wall, so a card that prints its
  // wall in reverse (light lines on a dark field) inks it apart from the rest.
  RD.jharokha = (o = {}) => {
    const G = RD.G, LW = RD.LW;
    const parts = { dome: true, eave: true, chhatris: true, frame: true, archLine: true, balcony: true, brackets: true, ...(o.parts || {}) };
    const field = [], line = [], hair = [], solid = [], arch = [];
    const R = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/>`;
    // dome + drum
    if (parts.dome) {
      const d = G.dome, dr = G.drum;
      field.push(`<path d="${RD.domeD(d.cx, d.base, d.w, d.h)}"/>`, R(dr.cx - dr.w / 2, dr.top, dr.w, dr.bot - dr.top));
      line.push(`<path d="${RD.domeD(d.cx, d.base, d.w, d.h)}"/>`, R(dr.cx - dr.w / 2, dr.top, dr.w, dr.bot - dr.top));
      // ribs and the lotus band at the dome's foot
      hair.push(`<path d="M${f(d.cx - d.w * 0.25)} ${d.base} C${f(d.cx - d.w * 0.3)} ${f(d.base - d.h * 0.5)} ${f(d.cx - d.w * 0.14)} ${f(d.base - d.h * 0.86)} ${d.cx} ${f(d.base - d.h)}"/>`);
      hair.push(`<path d="M${f(d.cx + d.w * 0.25)} ${d.base} C${f(d.cx + d.w * 0.3)} ${f(d.base - d.h * 0.5)} ${f(d.cx + d.w * 0.14)} ${f(d.base - d.h * 0.86)} ${d.cx} ${f(d.base - d.h)}"/>`);
      hair.push(`<path d="M${d.cx} ${d.base} V${f(d.base - d.h)}"/>`);
      hair.push(`<path d="${RD.petalRow(d.cx - d.w / 2 + 6, d.cx + d.w / 2 - 6, d.base, 9, 13)}"/>`);
      // drum: three small ogee niches
      for (const k of [-1, 0, 1]) {
        const nb = { x: dr.cx + k * 62 - 13, y: dr.top + 5, w: 26, h: dr.bot - dr.top - 9, spring: 11 };
        hair.push(`<path d="${C.arch('ogee', nb)}"/>`);
      }
      solid.push(RD.finial(d.cx, d.base - d.h + 2, 1));
    }
    // eave (chhajja)
    const e = G.eave;
    if (parts.eave) {
      field.push(`<path d="${RD.eaveD(e)}"/>`);
      line.push(`<path d="${RD.eaveD(e)}"/>`);
      hair.push(`<path d="M${e.x0 + 26} ${e.top + 9} H${e.x1 - 26}"/>`);
    }
    // corner chhatris on the eave
    if (parts.chhatris) {
      for (const cx of [e.x0 + 78, e.x1 - 78]) {
        const c = RD.chhatri(cx, e.top, 0.92);
        field.push(c.fill); line.push(c.line); solid.push(c.finial);
      }
    }
    // the wall with the arch cut out (field), its double rule and the arch's inner hairline
    const fr = G.frame;
    if (parts.frame) {
      field.push(`<path fill-rule="evenodd" d="M${fr.x} ${fr.y} H${fr.x + fr.w} V${fr.y + fr.h} H${fr.x} Z ${RD.archD(0)}"/>`);
      line.push(`<path d="M${fr.x} ${fr.y + fr.h} V${fr.y} H${fr.x + fr.w} V${fr.y + fr.h}"/>`);
      hair.push(`<path d="M${fr.x + LW.gap} ${fr.y + fr.h} V${fr.y + LW.gap} H${fr.x + fr.w - LW.gap} V${fr.y + fr.h}"/>`);
    }
    if (parts.archLine) arch.push(`<path d="${RD.archD(15, true, true)}"/>`);
    // balcony: sill, jaali parapet, ledge, brackets
    if (parts.balcony) {
      const s = G.sill, p = G.parapet, l = G.ledge;
      field.push(R(s.x0, s.top, s.x1 - s.x0, s.bot - s.top), R(p.x0, p.top, p.x1 - p.x0, p.bot - p.top), R(l.x0, l.top, l.x1 - l.x0, l.bot - l.top));
      line.push(R(s.x0, s.top, s.x1 - s.x0, s.bot - s.top), `<path d="M${p.x0} ${p.top} V${p.bot} M${p.x1} ${p.top} V${p.bot}"/>`, R(l.x0, l.top, l.x1 - l.x0, l.bot - l.top));
      const pw = (p.x1 - p.x0 - (p.panels + 1) * p.post) / p.panels;
      RD._panels = [];
      for (let i = 0; i <= p.panels; i++) {
        const x = p.x0 + i * (pw + p.post);
        line.push(R(x, p.top, p.post, p.bot - p.top));
        if (i < p.panels) {
          const px = x + p.post, box = { x: px + 6, y: p.top + 7, w: pw - 12, h: p.bot - p.top - 14 };
          RD._panels.push(box);
          hair.push(R(box.x, box.y, box.w, box.h));
        }
      }
      if (parts.brackets) {
        const b = G.brackets;
        for (let i = 0; i <= p.panels; i++) {
          const x = p.x0 + i * (pw + p.post) + p.post / 2;
          field.push(`<path d="${RD.bracketD(x, b.top, b.w, b.h)}"/>`);
          line.push(`<path d="${RD.bracketD(x, b.top, b.w, b.h)}"/>`);
        }
      }
    }
    return { field: field.join(''), line: line.join(''), hair: hair.join(''), arch: arch.join(''), solid: solid.join('') };
  };
  RD.jharokhaTop = () => RD.jharokha({ parts: { frame: false, archLine: false, balcony: false } });
  RD.jharokhaBody = () => RD.jharokha({ parts: { dome: false, eave: false, chhatris: false } });


  // Jaali: overlapping-circle lattice (four-petal tracery) clipped to a box. The grid is phased so that the box
  // cuts it the same way on opposite edges: every panel is symmetric about its own centre lines.
  RD.jaali = (box, r, id) => {
    const s = r * Math.SQRT2;
    const x0 = box.x - s + (box.w % s) / 2, y0 = box.y - s + (box.h % s) / 2;
    let c = '';
    for (let j = 0; y0 + j * s <= box.y + box.h + s; j++) {
      for (let i = 0; x0 + i * s <= box.x + box.w + s; i++) {
        c += `<circle cx="${f(x0 + i * s)}" cy="${f(y0 + j * s)}" r="${f(r)}"/>`;
      }
    }
    return `<clipPath id="${id}"><rect x="${f(box.x)}" y="${f(box.y)}" width="${f(box.w)}" height="${f(box.h)}"/></clipPath><g clip-path="url(#${id})">${c}</g>`;
  };

  // ---------------------------------------------------------------- motifs (drawn around 0,0)
  // Sanganeri-style buti: five-petal flower (impression A) over a stem and two leaves (impression B).
  RD.butiA = () => C.polar(5, 0, -7, '<path d="M0 -1 C -3.6 -2.6 -3.4 -8.8 0 -10.4 C 3.4 -8.8 3.6 -2.6 0 -1 Z"/>', { offset: 0 });
  RD.butiB = () => '<circle cx="0" cy="-7" r="1.9"/>' +
    '<path d="M-0.7 -1.5 C -0.4 3 0.6 7 -0.6 12.5 L0.7 12.5 C 1.8 7 0.8 3 0.7 -1.5 Z"/>' +
    '<path d="M0 6.5 C -3 3.4 -8.6 3.4 -11 6.4 C -8 8.6 -3.4 8.8 0 6.5 Z"/>' +
    '<path d="M0.4 3.2 C 3.2 0.6 8.2 0.9 10.2 3.8 C 7.4 5.8 3.2 5.6 0.4 3.2 Z"/>';

  // Side-view lotus, about 52 px wide at s=1: centre petal, two pairs of side petals, a seed-cup base.
  RD.lotusPetals = () =>
    '<path d="M0 0 C -8.5 -8 -7.5 -22 0 -31 C 7.5 -22 8.5 -8 0 0 Z"/>' +
    '<path d="M-1 0 C -7 -3 -15.5 -10 -16.5 -24 C -9 -20 -3.5 -11 -1 0 Z"/><path d="M1 0 C 7 -3 15.5 -10 16.5 -24 C 9 -20 3.5 -11 1 0 Z"/>' +
    '<path d="M-2 0.5 C -10 0.5 -22 -3 -26 -12 C -16 -13 -7 -7 -2 0.5 Z"/><path d="M2 0.5 C 10 0.5 22 -3 26 -12 C 16 -13 7 -7 2 0.5 Z"/>';
  RD.lotusLine = () =>
    '<path d="M-14 1.5 C -6 4.6 6 4.6 14 1.5"/><path d="M0 -4 V-24"/>';

  // A centred divider: a lotus between two 3 px rules (the film's minimum), each ending in a bead.
  RD.divider = (cy, o) => {
    const { ink, fill, len = 104, gap = 40, s = 0.8 } = o;
    const L = (x0, x1) => `<path d="M${f(x0)} ${f(cy)} H${f(x1)}"/>`;
    return `<g fill="none" stroke="${ink}" stroke-width="${RD.LW.typeRule}">${L(RD.cx - gap - len, RD.cx - gap)}${L(RD.cx + gap, RD.cx + gap + len)}</g>` +
      `<g fill="${ink}"><circle cx="${RD.cx - gap - len - 8}" cy="${cy}" r="2.6"/><circle cx="${RD.cx + gap + len + 8}" cy="${cy}" r="2.6"/></g>` +
      `<g transform="translate(${RD.cx} ${f(cy + 12 * s)}) scale(${s})"><g fill="${fill}">${RD.lotusPetals()}</g>` +
      `<g transform="translate(0.9 -0.7)" fill="none" stroke="${ink}" stroke-width="${f(RD.LW.hair / s)}">${RD.lotusLine()}</g></g>`;
  };

  // The divider belongs to the typography, so cards place it in a .tx element (data-role "divider"):
  // the website's text-free art then has no ornament in its text zone, and the film brings it in with
  // the details. A tight inline SVG (316 x 36), centred by the .tx's text-align.
  RD.dividerSVG = (o) => `<svg width="316" height="36" viewBox="382 0 316 36" style="display:block;margin:0 auto" aria-hidden="true">${RD.divider(18, o)}</svg>`;

  // A mango leaf hanging from (0,0) to its tip at (0,len); wd sets the width (the widest point is about 1.43 wd).
  RD.mangoLeaf = (len = 26, wd = 7) => `<path d="M0 0 C ${f(wd)} ${f(len * 0.25)} ${f(wd * 0.9)} ${f(len * 0.7)} 0 ${f(len)} C ${f(-wd * 0.9)} ${f(len * 0.7)} ${f(-wd)} ${f(len * 0.25)} 0 0 Z"/>`;

  // String lights drawn as objects, the way Udaipur's palaces are lit on a wedding night: flat bulbs, each on a small
  // cap, set along a path at a fixed pitch. side 1 sets them to the left of the path's direction (below a line drawn
  // left to right), -1 to the right (outside a dome drawn from its left foot). No glow, ever: they are printed ink.
  RD.bulbs = (d, o = {}) => {
    const { pitch = 22, r = 5, cap = 3, capW = 5.2, side = 1, from = 0, to = 1, skip = () => false } = o;
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d); svg.appendChild(p); document.body.appendChild(svg);
    const L = p.getTotalLength(), a = L * from, b = L * to, n = Math.floor((b - a) / pitch);
    const pad = ((b - a) - n * pitch) / 2;
    let caps = '', bulbs = '';
    for (let i = 0; i <= n; i++) {
      const l = a + pad + i * pitch, q = p.getPointAtLength(l), q0 = p.getPointAtLength(Math.max(0, l - 1)), q1 = p.getPointAtLength(Math.min(L, l + 1));
      let tx = q1.x - q0.x, ty = q1.y - q0.y; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const nx = -ty * side, ny = tx * side;
      if (skip(q.x, q.y)) continue;
      const P = (u, v) => `${f(q.x + nx * v + tx * u)} ${f(q.y + ny * v + ty * u)}`;
      caps += `M${P(-capW / 2, 0)} L${P(capW / 2, 0)} L${P(capW / 2, cap + 0.6)} L${P(-capW / 2, cap + 0.6)} Z `;
      bulbs += `<circle cx="${f(q.x + nx * (cap + r))}" cy="${f(q.y + ny * (cap + r))}" r="${r}"/>`;
    }
    svg.remove();
    return { caps: `<path d="${caps}"/>`, bulbs };
  };

  // Place butis on a half-drop grid inside the spandrels (frame minus arch), keeping clear of every edge.
  RD.spandrelSpots = (o = {}) => {
    const { dx = 68, dy = 60, margin = 24, top = RD.G.frame.y + 26, bottom = RD.G.arch.y + RD.G.arch.spring + 20, x0 = RD.G.frame.x + 30, x1 = RD.G.frame.x + RD.G.frame.w - 30 } = o;
    const spots = [];
    let row = 0;
    for (let y = top; y <= bottom; y += dy, row++) {
      const off = row % 2 ? dx / 2 : 0;
      // build symmetric pairs about the centre line
      for (let x = RD.cx + off; x <= x1; x += dx) {
        const half = Math.max(RD.archHalf(y - margin * 0.6), RD.archHalf(y), RD.archHalf(y + margin * 0.6));
        const clear = half < 0 ? true : Math.abs(x - RD.cx) > half + margin;
        const clearTop = y > RD.G.arch.y - 4 || Math.abs(x - RD.cx) > 30;
        if (clear && clearTop && x >= RD.cx) {
          spots.push([x, y]);
          if (x !== RD.cx) spots.push([2 * RD.cx - x, y]);
        }
      }
    }
    return spots;
  };

  // ---------------------------------------------------------------- function motifs
  // A ruffled ring: n rounded petal-bumps between radius r - depth (valleys) and about r (crests).
  RD.ruffleD = (r, n, depth, rot = 0) => {
    const P = (a, rr) => `${f(Math.cos(a) * rr)} ${f(Math.sin(a) * rr)}`;
    let d = '';
    for (let i = 0; i < n; i++) {
      const a0 = rot + (i / n) * Math.PI * 2, a1 = rot + ((i + 1) / n) * Math.PI * 2, da = a1 - a0;
      if (!i) d += `M${P(a0, r - depth)}`;
      d += ` C${P(a0 + da * 0.02, r + depth * 0.25)} ${P(a1 - da * 0.02, r + depth * 0.25)} ${P(a1, r - depth)}`;
    }
    return d + ' Z';
  };
  // A toran of marigolds and mango leaves (the haldi's bandhanwar): swags tied at the given points, short drops (latkan)
  // at each point, mango leaves hung from the swags between the drops. Every marigold is one orange, printed in two
  // impressions: the flower, then its inner ruffle as a line in the key ink with the eye as a dot.
  // pts: [[x,y],...]; returns {flower, ruffle, eye, leaf, vein} (svg strings, each inked by the card).
  RD.toran = (pts, o) => {
    const { sag = 90, r = 14, drops = [], seed = 5, leaves = 3, leafLen = 64, leafW = 24 } = o;
    const rnd = C.rng(seed);
    const out = { flower: '', ruffle: '', eye: '', leaf: '', vein: '' };
    const put = (x, y, rr) => {
      const R = rr * (1 + (rnd() - 0.5) * 0.08), rot = rnd() * 6, mx = 0.9 + (rnd() - 0.5) * 0.8, my = -0.7 + (rnd() - 0.5) * 0.8;
      out.flower += `<path transform="translate(${f(x)} ${f(y)})" d="${RD.ruffleD(R, 11, R * 0.26, rot)}"/>`;
      out.ruffle += `<path transform="translate(${f(x + mx)} ${f(y + my)})" d="${RD.ruffleD(R * 0.62, 8, R * 0.16, rot + 0.25)}"/>`;
      out.eye += `<circle cx="${f(x + mx)}" cy="${f(y + my)}" r="${f(R * 0.22)}"/>`;
    };
    const leafAt = (x, y, ang, len, wd = len * 0.24) => {
      out.leaf += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})">${RD.mangoLeaf(len, wd)}</g>`;
      out.vein += `<path d="M0 ${f(len * 0.08)} V${f(len * 0.84)}" transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})"/>`;
    };
    for (let k = 0; k + 1 < pts.length; k++) {
      const [x0, y0] = pts[k], [x1, y1] = pts[k + 1];
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag * 2;
      const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / (r * 1.62));
      // sample the quadratic swag at equal arc steps (approximate by fine sampling)
      const P = (t) => [(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1];
      const samples = []; let L = 0, prev = P(0);
      for (let i = 0; i <= 400; i++) { const p = P(i / 400); L += Math.hypot(p[0] - prev[0], p[1] - prev[1]); samples.push([L, p]); prev = p; }
      const at = (d) => { for (const [l, p] of samples) if (l >= d) return p; return samples[samples.length - 1][1]; };
      // mango leaves hang straight down from the string between the drops, drawn first so the flowers overlap them
      for (let j = 1; j <= leaves; j++) {
        const i = Math.round((n * j) / (leaves + 1)), p = at((L * i) / n);
        leafAt(p[0], p[1], ((rnd() - 0.5) * 6), leafLen * (1 + (rnd() - 0.5) * 0.06), leafW / 1.43);
      }
      for (let i = 1; i < n; i++) {
        const p = at((L * i) / n);
        if (i % 5 === 0) {
          // a pair of small leaves tucked under the string
          const q = at((L * i) / n + 2), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
          leafAt(p[0], p[1] + 2, ang + 90 + 42, 32); leafAt(p[0], p[1] + 2, ang + 90 - 42, 32);
        }
        put(p[0], p[1], r);
      }
    }
    pts.forEach(([x, y], k) => {
      const nd = drops[k] || 0;
      if (nd) leafAt(x, y + (nd - 1) * r * 1.72 + r * 0.7, 0, 34);
      for (let i = 0; i < nd; i++) put(x, y + i * r * 1.72, r * (i === 0 ? 1.12 : 1));
    });
    return out;
  };

  // Henna paisley (keri, boteh), upright: a full belly below, a neck rising to a tip that hooks over to the right.
  // Belly centre near (0, 36); about 230 px tall and 160 px wide at s=1.
  RD.keriD = (s = 1) => {
    const p = (x, y) => `${f(x * s)} ${f(y * s)}`;
    return `M${p(0, 104)} C${p(-58, 104)} ${p(-86, 62)} ${p(-82, 12)} C${p(-78, -44)} ${p(-42, -88)} ${p(2, -112)}` +
      ` C${p(24, -124)} ${p(48, -124)} ${p(54, -108)} C${p(59, -95)} ${p(49, -84)} ${p(36, -88)}` +
      ` C${p(30, -60)} ${p(66, -38)} ${p(74, 4)} C${p(82, 56)} ${p(54, 104)} ${p(0, 104)} Z`;
  };
  // A henna paisley drawn to henna's grammar: one line weight plus dots. The outline; an echo that is a true parallel
  // 10 px inside it, stopping short of the curl on both sides so it never meets the outline; a spine with leaf ticks
  // that climbs the neck into the curl and ends on the hook's dot; a ring with eight outlined petals round a dotted
  // centre, inside a ring of dots. Returns {lines, dots} (line work to stroke, dots to fill) drawn around 0,0.
  RD.henna = (s = 1, o = {}) => {
    const { echoBy = 10, gapRight = 12, gapLeft = 34 } = o;
    const outline = RD.keriD(s), pts = RD.cubicPoints(outline, 0.3), total = pts[pts.length - 1].L;
    const segL = (k) => pts.filter((p) => p.seg === k).map((p) => p.L);
    const hook0 = Math.min(...segL(2)), hook1 = Math.max(...segL(3));
    // the inward normal: the outline runs clockwise on screen, so the inside is to the right of its direction
    let A = 0; for (let k = 0; k < pts.length - 1; k++) A += pts[k].x * pts[k + 1].y - pts[k + 1].x * pts[k].y;
    const sg = A > 0 ? 1 : -1, a = hook1 + gapRight, b = hook0 - gapLeft;
    const echo = [];
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (!(p.L >= a || p.L <= b)) continue;
      const u = pts[Math.max(0, k - 3)], v = pts[Math.min(pts.length - 1, k + 3)];
      let tx = v.x - u.x, ty = v.y - u.y; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      echo.push({ x: p.x - ty * sg * echoBy, y: p.y + tx * sg * echoBy, o: p.L >= a ? p.L - a : p.L + total - a });
    }
    echo.sort((p, q) => p.o - q.o);
    const echoD = 'M' + echo.filter((p, i) => i % 3 === 0 || i === echo.length - 1).map((p) => `${f(p.x)} ${f(p.y)}`).join(' L');
    const S = (x, y) => `${f(x * s)} ${f(y * s)}`, dot = [43, -104];
    const spine = `M${S(-4, -1)} C${S(-6, -30)} ${S(6, -58)} ${S(14, -80)} C${S(19, -94)} ${S(28, -104)} ${S(dot[0], dot[1])}`;
    // leaf ticks along the spine, alternating sides, on its straight part
    const sp = RD.cubicPoints(spine, 0.3), spL = sp[sp.length - 1].L;
    let ticks = '';
    for (let k = 0; k < 5; k++) {
      const i = sp.findIndex((p) => p.L >= spL * (0.2 + k * 0.11)), p = sp[i];
      const q = sp[Math.min(sp.length - 1, i + 4)], r0 = sp[Math.max(0, i - 4)];
      let tx = q.x - r0.x, ty = q.y - r0.y; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const side = k % 2 ? 1 : -1, nx = -ty * side, ny = tx * side, len = (9 - k * 0.5) * s / 0.8;
      ticks += `M${f(p.x)} ${f(p.y)} Q${f(p.x + nx * len * 0.55)} ${f(p.y + ny * len * 0.55)} ${f(p.x + (nx * 0.78 + tx * 0.62) * len)} ${f(p.y + (ny * 0.78 + ty * 0.62) * len)} `;
    }
    // the belly flower: eight outlined petals in a ring, a dot at the centre, a ring of sixteen dots outside
    const c = [-3 * s, 42 * s];
    const r0 = 9.4 * s, r1 = 28 * s, w = 5.8 * s;
    const petal = `M0 ${f(-r0)} C${f(-w)} ${f(-(r0 + (r1 - r0) * 0.35))} ${f(-w * 0.8)} ${f(-(r0 + (r1 - r0) * 0.8))} 0 ${f(-r1)} C${f(w * 0.8)} ${f(-(r0 + (r1 - r0) * 0.8))} ${f(w)} ${f(-(r0 + (r1 - r0) * 0.35))} 0 ${f(-r0)} Z`;
    let petals = '';
    for (let k = 0; k < 8; k++) petals += `<path transform="translate(${f(c[0])} ${f(c[1])}) rotate(${k * 45})" d="${petal}"/>`;
    let dots = `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="3.4"/><circle cx="${f(dot[0] * s)}" cy="${f(dot[1] * s)}" r="3.2"/>`;
    for (let k = 0; k < 16; k++) { const t = (k / 16) * Math.PI * 2; dots += `<circle cx="${f(c[0] + Math.cos(t) * 42 * s)}" cy="${f(c[1] + Math.sin(t) * 42 * s)}" r="2.7"/>`; }
    const lines = `<path d="${outline}"/><path d="${echoD}"/><path d="${spine}"/><path d="${ticks}"/>` +
      `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(34 * s)}"/>${petals}`;
    return { lines, dots };
  };
  // A henna drop hung from a point (cx, top): three dots, a ring with eight outlined petals round a dotted centre inside
  // a ring of dots, and a teardrop pendant with a dot in it and one below. Same grammar as RD.henna.
  RD.hennaDrop = (cx, top) => {
    const cy = top + 53, petal = 'M0 -7 C -3.6 -10.7 -2.9 -15.4 0 -17.5 C 2.9 -15.4 3.6 -10.7 0 -7 Z';
    let lines = `<circle cx="${cx}" cy="${cy}" r="20.5"/>`;
    for (let k = 0; k < 8; k++) lines += `<path transform="translate(${cx} ${cy}) rotate(${k * 45})" d="${petal}"/>`;
    lines += `<path d="M${cx} ${cy + 31} C ${cx - 11} ${cy + 39} ${cx - 12} ${cy + 51} ${cx} ${cy + 58} C ${cx + 12} ${cy + 51} ${cx + 11} ${cy + 39} ${cx} ${cy + 31} Z"/>`;
    let dots = '';
    for (const dy of [0, 10, 20]) dots += `<circle cx="${cx}" cy="${top + dy}" r="2.6"/>`;
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2 - Math.PI / 2 + Math.PI / 14; dots += `<circle cx="${f(cx + Math.cos(a) * 28)}" cy="${f(cy + Math.sin(a) * 28)}" r="2.6"/>`; }
    dots += `<circle cx="${cx}" cy="${cy}" r="3.4"/><circle cx="${cx}" cy="${cy + 46}" r="3"/><circle cx="${cx}" cy="${cy + 66}" r="2.8"/>`;
    return { lines, dots, bottom: cy + 69 };
  };
  // Scalloped henna edging along a path: semicircular loops at a fixed pitch, each holding a dot clear of its line;
  // the loops open onto the path and rise to its left (outside an arch drawn from its left foot). Returns {loops, dots}.
  // `inset` (px) keeps the first and last loop clear of whatever the path ends on (e.g. the sill).
  RD.scallops = (d, o = {}) => {
    const { pitch = 22, size = 9, seed = 3, inset = 0, dotR = 2.5 } = o;
    const loop = `<path d="M${-size} 0 C${-size} ${f(-size * 1.33)} ${size} ${f(-size * 1.33)} ${size} 0"/>`;
    const dot = `<circle cx="0" cy="${f(-size * 0.38)}" r="${f(dotR)}"/>`;
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d); svg.appendChild(p); document.body.appendChild(svg);
    const L = p.getTotalLength(); svg.remove();
    const start = inset / L, end = 1 - start, n = Math.round((L - 2 * inset) / pitch) + 1;
    const opt = { seed, jitter: 0.02, start, end };
    return { loops: C.along(d, n, () => loop, opt), dots: C.along(d, n, () => dot, opt), n };
  };

  // Still water: horizontal strokes of seeded lengths, longest in the middle, thinning out downwards.
  RD.water = (cx, y0, rows, o = {}) => {
    const { w = 520, gap = 13, seed = 9 } = o;
    const rnd = C.rng(seed);
    let d = '';
    for (let i = 0; i < rows; i++) {
      const y = y0 + i * gap, span = w * (1 - i * 0.12) * (0.92 + rnd() * 0.08);
      const segs = 2 + Math.floor(rnd() * 2);
      let x = cx - span / 2;
      for (let k = 0; k < segs; k++) {
        const len = (span / segs) * (0.55 + rnd() * 0.35);
        d += `M${f(x)} ${f(y)} H${f(x + len)} `;
        x += span / segs;
      }
    }
    return d;
  };

  // Jag Niwas, the lake palace on Pichola, standing on the water line at (cx, base): a long, low mass of flat-roofed
  // terraces in three tiers over an arcade on the water, with shallow chhatri canopies (no onion bulge: the curve's
  // control points stay inside the base width) and kalash tops of a bead and a point.
  // Returns {body, holes, line, detail, finial, lit, litX}: the mass and its openings (fill evenodd), the outline (to
  // stroke as a rule) and the arcade (as a hairline), the kalash tops to fill in the line colour, the lit windows, and
  // their x for reflections.
  RD.lakePalace = (cx, base, s = 1) => {
    const X = (x) => f(cx + x * s), Y = (y) => f(base - y * s);
    const R = (x0, y0, x1, y1) => `M${X(x0)} ${Y(y0)} H${X(x1)} V${Y(y1)} H${X(x0)} Z `;
    const tiers = [[-242, 0, 242, 6], [-228, 6, 228, 40], [-234, 40, 234, 43], [-176, 43, 176, 64], [-181, 64, 181, 66], [-72, 66, 72, 80], [-76, 80, 76, 82]];
    let body = tiers.map((t) => R(...t)).join('');
    let line = `M${X(-242)} ${Y(0)} H${X(242)} ` + tiers.slice(1).map(([x0, y0, x1, y1]) => `M${X(x0)} ${Y(y0)} V${Y(y1)} H${X(x1)} V${Y(y0)} `).join('');
    let holes = '', finial = '', detail = '';
    // chhatris: a posted base with two openings, a slab, a shallow canopy and a kalash
    const canopy = (x, y, w, h) => `M${X(x - w / 2)} ${Y(y)} C${X(x - w / 2)} ${Y(y + h * 0.62)} ${X(x - w * 0.27)} ${Y(y + h)} ${X(x)} ${Y(y + h)}` +
      ` C${X(x + w * 0.27)} ${Y(y + h)} ${X(x + w / 2)} ${Y(y + h * 0.62)} ${X(x + w / 2)} ${Y(y)} Z `;
    const chhatri = (x, y, w, h) => {
      const ph = w * 0.3, sw = w * 1.12;
      body += R(x - w * 0.46, y, x + w * 0.46, y + ph) + R(x - sw / 2, y + ph, x + sw / 2, y + ph + 2) + canopy(x, y + ph + 2, w, h);
      const ow = w * 0.27;
      for (const k of [-1, 1]) holes += C.arch('ogee', { x: cx + (x + k * w * 0.2 - ow / 2) * s, y: base - (y + ph - 1.6) * s, w: ow * s, h: (ph - 1.6) * s, spring: ow * 0.5 * s }) + ' ';
      // kalash: a bead (2.2 px) and a point (1.8 px), 4 px in all over the canopy
      const top = y + ph + 2 + h, rb = 1.1 / s;
      finial += `M${X(x - rb)} ${Y(top + rb)} A${f(rb * s)} ${f(rb * s)} 0 1 1 ${X(x + rb)} ${Y(top + rb)} A${f(rb * s)} ${f(rb * s)} 0 1 1 ${X(x - rb)} ${Y(top + rb)} Z ` +
        `M${X(x - 0.7 / s)} ${Y(top + 2 * rb - 0.3 / s)} L${X(x)} ${Y(top + 2 * rb + 1.8 / s)} L${X(x + 0.7 / s)} ${Y(top + 2 * rb - 0.3 / s)} Z `;
      // outline: the posts' outer faces, the slab, the canopy
      line += `M${X(x - w * 0.46)} ${Y(y)} V${Y(y + ph)} M${X(x + w * 0.46)} ${Y(y)} V${Y(y + ph)} ` +
        `M${X(x - sw / 2)} ${Y(y + ph + 1)} H${X(x + sw / 2)} ` + canopy(x, y + ph + 2, w, h).replace(/ Z $/, ' ');
    };
    chhatri(0, 82, 40, 22);
    for (const k of [-1, 1]) { chhatri(k * 52, 82, 20, 11); chhatri(k * 160, 66, 24, 13); }
    // the arcade on the water: fifteen openings, outlined
    for (let i = -7; i <= 7; i++) {
      const a = C.arch('ogee', { x: cx + (i * 29 - 8) * s, y: base - 33 * s, w: 16 * s, h: 25 * s, spring: 8 * s }) + ' ';
      holes += a; detail += a;
    }
    // the first terrace: five lit windows between dark ones; the top storey: three dark ones
    const litX = [-112, -56, 0, 56, 112];
    let lit = '';
    for (const x of litX) lit += C.arch('ogee', { x: cx + (x - 5) * s, y: base - 61 * s, w: 10 * s, h: 14 * s, spring: 6 * s }) + ' ';
    for (const x of [-140, -84, -28, 28, 84, 140]) holes += C.arch('ogee', { x: cx + (x - 4.5) * s, y: base - 60 * s, w: 9 * s, h: 12 * s, spring: 5 * s }) + ' ';
    for (const x of [-40, 0, 40]) holes += C.arch('ogee', { x: cx + (x - 4) * s, y: base - 78 * s, w: 8 * s, h: 9 * s, spring: 4 * s }) + ' ';
    return { body, holes, line, detail, finial, lit, litX: litX.map((x) => cx + x * s) };
  };

  g.RD = RD;
})(window);

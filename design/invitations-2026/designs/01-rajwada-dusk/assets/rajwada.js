/* Rajwada Dusk: the shared hand of the suite.
 * One jharokha geometry, one family of stroke weights and one motif vocabulary for all five cards,
 * so the set reads as a single print run in five colourways. Needs studio/lib/craft.js loaded first.
 * Everything is seeded (Craft.rng): a card renders identically every time and in every video frame.
 *
 *   RD.paper(color, seed, tint, strength)   background layer content (paper + tooth + fibre)
 *   RD.defs(prefix, seed, {grain, foil})    per-layer filter defs; ids are document-global, so every layer gets its own prefix
 *   RD.jharokha(parts)                      {field, line, hair, solid} path strings for the frame; each card inks them
 *   RD.archD(by, open, toSill)              the ogee arch (foil centre line when by = 0)
 *   RD.butiA/B, divider, toran, henna, scallops, lantern, crescent, lakePalace, water ...  motifs
 * Line work is never displaced (an feDisplacementMap at 1x turns straight rules into stair-steps);
 * the hand-printed feel comes from per-plate misregistration and the grain filter instead.
 */
(function (g) {
  const C = g.Craft;
  const RD = {};
  const f = (n) => +(+n).toFixed(2);
  RD.W = 1080; RD.H = 1920; RD.cx = 540;

  // One stroke family for the whole suite: a 2.4 px rule, a 1.15 px hairline, a 4.6 px foil rule.
  RD.LW = { rule: 2.4, hair: 1.15, foil: 4.6, gap: 7 };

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
  RD.defs = (p, seed, o = {}) => C.defs({
    grain: { id: p + '-grain', seed, strength: o.grain ?? 0.15 },
    ...(o.foil ? { foil: { id: p + '-foil', colors: o.foil, angle: 35 } } : {}),
  });
  // Flat foil: a narrow metallic swing around the base colour, never a shine.
  RD.foilStops = ['#a37a3b', '#c29c58', '#b48a46', '#cba768', '#a9813f'];

  // Paper: the same tooth, fibre and mottle as Craft's paper filter, but clipped to the sheet itself
  // (feComposite in SourceAlpha). Craft's version paints its noise even when the sheet is hidden, so
  // every layer that tools/export-layers.cjs cuts for the film would carry another copy of the paper.
  RD.paper = (color, seed, tint = '#4a3a26', strength = 0.085) => {
    const q = (n) => +n.toFixed(5);
    const [r, g, b] = [1, 3, 5].map((i) => q(parseInt(tint.slice(i, i + 2), 16) / 255));
    const m = (a, k) => `0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${q(strength * a)} ${q(-strength * k)}`;
    return `<defs><filter id="bg-paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="${m(1.6, 0.55)}" result="tooth"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="2" seed="${seed + 7}" result="fb"/>` +
      `<feColorMatrix in="fb" type="matrix" values="${m(6, 4.3)}" result="fibre"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="${seed + 13}" result="mo"/>` +
      `<feColorMatrix in="mo" type="matrix" values="${m(0.8, 0.3)}" result="mottle"/>` +
      `<feMerge result="sheet"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="fibre"/><feMergeNode in="tooth"/></feMerge>` +
      `<feComposite in="sheet" in2="SourceAlpha" operator="in"/></filter></defs>` +
      `<rect width="${RD.W}" height="${RD.H}" fill="${color}" filter="url(#bg-paper)"/>`;
  };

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
    line.push(`<path d="${RD.domeD(cx, domeBase, domeW, domeH)}"/>`, R(slabB), R(slabT));
    line.push(R({ x: cx - span - postW / 2, y: slabB.y - postH, w: postW, h: postH }), R({ x: cx + span - postW / 2, y: slabB.y - postH, w: postW, h: postH }));
    line.push(`<path d="${C.arch('ogee', ob).replace(/\s*Z\s*$/, '')}"/>`);
    const fin = RD.finial(cx, domeBase - domeH + 1, 0.55 * s);
    return { fill: fill.join(''), line: line.join(''), finial: fin };
  };

  // ---------------------------------------------------------------- the jharokha
  // o.parts: {dome, eave, chhatris, frame, archLine, balcony, brackets}, all on by default.
  // RD.jharokhaTop / RD.jharokhaBody split it so things hung from under the chhajja (a toran, lanterns)
  // can sit between the two in the layer stack: their cords then run up behind the eave.
  RD.jharokha = (o = {}) => {
    const G = RD.G, LW = RD.LW;
    const parts = { dome: true, eave: true, chhatris: true, frame: true, archLine: true, balcony: true, brackets: true, ...(o.parts || {}) };
    const field = [], line = [], hair = [], solid = [];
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
    if (parts.archLine) hair.push(`<path d="${RD.archD(15, true, true)}"/>`);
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
    return { field: field.join(''), line: line.join(''), hair: hair.join(''), solid: solid.join('') };
  };
  RD.jharokhaTop = () => RD.jharokha({ parts: { frame: false, archLine: false, balcony: false } });
  RD.jharokhaBody = () => RD.jharokha({ parts: { dome: false, eave: false, chhatris: false } });


  // Jaali: overlapping-circle lattice (four-petal tracery) clipped to a box.
  RD.jaali = (box, r, id) => {
    const s = r * Math.SQRT2;
    let c = '';
    for (let y = box.y - s; y <= box.y + box.h + s; y += s) {
      for (let x = box.x - s; x <= box.x + box.w + s; x += s) {
        c += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"/>`;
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

  // A centred divider: lotus between two short double rules.
  RD.divider = (cy, o) => {
    const { ink, fill, len = 104, gap = 40, s = 0.8 } = o;
    const L = (x0, x1) => `<path d="M${f(x0)} ${f(cy - 3)} H${f(x1)} M${f(x0)} ${f(cy + 3)} H${f(x1)}"/>`;
    return `<g fill="none" stroke="${ink}" stroke-width="${RD.LW.hair}">${L(RD.cx - gap - len, RD.cx - gap)}${L(RD.cx + gap, RD.cx + gap + len)}</g>` +
      `<g fill="${ink}"><circle cx="${RD.cx - gap - len - 7}" cy="${cy}" r="2.2"/><circle cx="${RD.cx + gap + len + 7}" cy="${cy}" r="2.2"/></g>` +
      `<g transform="translate(${RD.cx} ${f(cy + 12 * s)}) scale(${s})"><g fill="${fill}">${RD.lotusPetals()}</g>` +
      `<g transform="translate(0.9 -0.7)" fill="none" stroke="${ink}" stroke-width="${f(RD.LW.hair / s)}">${RD.lotusLine()}</g></g>`;
  };

  // The divider belongs to the typography, so cards place it in a .tx element (data-role "divider"):
  // the website's text-free art then has no ornament in its text zone, and the film brings it in with
  // the details. A tight inline SVG (316 x 36), centred by the .tx's text-align.
  RD.dividerSVG = (o) => `<svg width="316" height="36" viewBox="382 0 316 36" style="display:block;margin:0 auto" aria-hidden="true">${RD.divider(18, o)}</svg>`;

  RD.mangoLeaf = (len = 26, wd = 7) => `<path d="M0 0 C ${f(wd)} ${f(len * 0.25)} ${f(wd * 0.9)} ${f(len * 0.7)} 0 ${f(len)} C ${f(-wd * 0.9)} ${f(len * 0.7)} ${f(-wd)} ${f(len * 0.25)} 0 0 Z"/>`;

  // Hanging lantern (kandil), hung from (0,0) by its ring: a small cap dome, a collar, an onion body with
  // a lit ogee window, a base band, a pendant and a three-strand tassel. ~150 px tall at s=1.
  RD.lantern = (s = 1) => {
    const p = (x, y) => `${f(x * s)} ${f(y * s)}`;
    const ring = `<circle cx="0" cy="${f(4 * s)}" r="${f(4 * s)}" fill="none" stroke-width="${f(1.6 * s)}"/>`;
    const cap = `M${p(-13, 26)} C${p(-14, 16)} ${p(-6, 12)} ${p(0, 8)} C${p(6, 12)} ${p(14, 16)} ${p(13, 26)} Z`;
    const X = (x) => f(x * s);
    const collar = `M${p(-17, 26)} H${X(17)} V${X(32)} H${X(-17)} Z`;
    const body = `M${p(-15, 32)} H${X(15)} C${p(34, 46)} ${p(38, 74)} ${p(28, 96)} C${p(22, 108)} ${p(12, 114)} ${p(9, 118)} H${X(-9)}` +
      ` C${p(-12, 114)} ${p(-22, 108)} ${p(-28, 96)} C${p(-38, 74)} ${p(-34, 46)} ${p(-15, 32)} Z`;
    const base = `M${p(-11, 118)} H${X(11)} V${X(124)} H${X(-11)} Z`;
    const drop = `M${p(-6, 124)} C${p(-6, 132)} ${p(-2, 138)} ${p(0, 144)} C${p(2, 138)} ${p(6, 132)} ${p(6, 124)} Z`;
    const tassel = `M${p(-3, 142)} L${p(-5, 158)} M${p(0, 143)} V${X(160)} M${p(3, 142)} L${p(5, 158)}`;
    const win = C.arch('ogee', { x: -12 * s, y: 46 * s, w: 24 * s, h: 58 * s, spring: 26 * s });
    const bands = `M${p(-30, 60)} Q${p(0, 66)} ${p(30, 60)} M${p(-27, 100)} Q${p(0, 106)} ${p(27, 100)}`;
    return { ring, cap, collar, body, base, drop, tassel, win, bands };
  };

  RD.crescent = (r, k = 0.78, dx = 0.36) => {
    // outer circle minus an offset inner circle, as one path (evenodd)
    const ri = r * k, ox = r * dx;
    return `M${f(r)} 0 A${f(r)} ${f(r)} 0 1 1 ${f(-r)} 0 A${f(r)} ${f(r)} 0 1 1 ${f(r)} 0 Z M${f(ox + ri)} ${f(-r * 0.12)} A${f(ri)} ${f(ri)} 0 1 0 ${f(ox - ri)} ${f(-r * 0.12)} A${f(ri)} ${f(ri)} 0 1 0 ${f(ox + ri)} ${f(-r * 0.12)} Z`;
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
  // One marigold seen from the front, two impressions: outer ruffle + eye (a), inner ruffle (b).
  RD.marigold = (x, y, r, a, b, rot, mis = [0.9, -0.7]) => ({
    a: `<path transform="translate(${f(x)} ${f(y)})" d="${RD.ruffleD(r, 11, r * 0.26, rot)}"/>`,
    b: `<path transform="translate(${f(x + mis[0])} ${f(y + mis[1])})" d="${RD.ruffleD(r * 0.66, 8, r * 0.2, rot + 0.25)} M${f(r * 0.24)} 0 A${f(r * 0.24)} ${f(r * 0.24)} 0 1 0 ${f(-r * 0.24)} 0 A${f(r * 0.24)} ${f(r * 0.24)} 0 1 0 ${f(r * 0.24)} 0 Z" fill-rule="evenodd"/>`,
  });
  // A toran of marigolds: swags between attachment points and short drops (latkan) at each point.
  // pts: [[x,y],...]; sag: px; drops: number of flowers in the drop at each point; returns {a, b, leaf, vein, knot}
  RD.toran = (pts, o) => {
    const { sag = 90, r = 14, drops = [], seed = 5, pal } = o;
    const rnd = C.rng(seed);
    const out = { orange: '', yellow: '', orangeEye: '', yellowEye: '', leaf: '', vein: '' };
    const put = (x, y, rr, i) => {
      const yellow = i % 4 === 3;
      const m = RD.marigold(x, y, rr * (1 + (rnd() - 0.5) * 0.08), 0, 0, rnd() * 6, [0.9 + (rnd() - 0.5) * 0.8, -0.7 + (rnd() - 0.5) * 0.8]);
      if (yellow) { out.yellow += m.a; out.yellowEye += m.b; } else { out.orange += m.a; out.orangeEye += m.b; }
    };
    const leafAt = (x, y, ang, len = 30) => {
      out.leaf += `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ang)})">${RD.mangoLeaf(len, len * 0.24)}</g>`;
      out.vein += `<path d="M0 2 V${f(len * 0.82)}" transform="translate(${f(x + 0.6)} ${f(y - 0.5)}) rotate(${f(ang)})"/>`;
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
      for (let i = 1; i < n; i++) {
        const p = at((L * i) / n);
        if (i % 5 === 0) {
          // a pair of mango leaves tucked under the string
          const q = at((L * i) / n + 2), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI;
          leafAt(p[0], p[1] + 2, ang + 90 + 42, 32); leafAt(p[0], p[1] + 2, ang + 90 - 42, 32);
        }
        put(p[0], p[1], r, i);
      }
    }
    pts.forEach(([x, y], k) => {
      const nd = drops[k] || 0;
      for (let i = 0; i < nd; i++) put(x, y + i * r * 1.72, r * (i === 0 ? 1.12 : 1), i === nd - 1 ? 3 : i);
      if (nd) leafAt(x, y + (nd - 1) * r * 1.72 + r * 0.7, 0, 34);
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
  // A henna paisley as line work: outline, inner echo, a bead ring round a flower in the belly, a dot at the hook,
  // and fine ribs climbing the neck. Returns {line, hair, dots, petals} drawn around 0,0.
  RD.henna = (s = 1) => {
    const echo = `<g transform="translate(${f(-1 * s)} ${f(10 * s)}) scale(0.78)"><path d="${RD.keriD(s)}"/></g>`;
    const ctr = [f(-3 * s), f(42 * s)];
    const petal = `<path d="M0 -4 C -6.5 -11 -6 -22 0 -28 C 6 -22 6.5 -11 0 -4 Z"/>`;
    const flower = `<g transform="translate(${ctr[0]} ${ctr[1]}) scale(${f(s)})">${C.polar(8, 0, 0, petal)}</g>`;
    const ring = `<circle cx="${ctr[0]}" cy="${ctr[1]}" r="${f(7 * s)}"/><circle cx="${ctr[0]}" cy="${ctr[1]}" r="${f(34 * s)}"/>`;
    let dots = `<circle cx="${f(43 * s)}" cy="${f(-104 * s)}" r="${f(3.4 * s)}"/>`;
    for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; dots += `<circle cx="${f(+ctr[0] + Math.cos(a) * 42 * s)}" cy="${f(+ctr[1] + Math.sin(a) * 42 * s)}" r="${f(2.2 * s)}"/>`; }
    // a spine with leaflets climbing from the bead ring into the hook
    const spine = `M${f(-4 * s)} ${f(-1 * s)} C${f(-9 * s)} ${f(-26 * s)} ${f(-2 * s)} ${f(-46 * s)} ${f(15 * s)} ${f(-58 * s)}`;
    const leafL = `<path d="M0 0 C -2.5 -4 -2.5 -9 0 -12 C 2.5 -9 2.5 -4 0 0 Z" transform="rotate(-58) scale(${f(s)})"/>`;
    const leafR = `<path d="M0 0 C -2.5 -4 -2.5 -9 0 -12 C 2.5 -9 2.5 -4 0 0 Z" transform="rotate(122) scale(${f(s)})"/>`;
    const ribs = `<path d="${spine}"/>`;
    RD._spine = spine;
    RD._leaflets = (n = 7) => C.along(spine, n, (i) => (i % 2 ? leafL : leafR), { seed: 4, jitter: 0, start: 0.16, end: 0.94 });
    return { line: `<path d="${RD.keriD(s)}"/>`, hair: echo + ring, ribs, dots, petals: flower };
  };
  // Scalloped henna edging along a path: small half-loops, each with a dot; returns {loops, dots}
  // `inset` (px) keeps the first and last loop clear of whatever the path ends on (e.g. the sill).
  RD.scallops = (d, n, size, seed = 3, inset = 0) => {
    const loop = `<path d="M${-size} 0 C${-size} ${-size * 1.25} ${size} ${-size * 1.25} ${size} 0"/>`;
    const dot = `<circle cx="0" cy="${f(-size * 0.42)}" r="${f(size * 0.2)}"/>`;
    let start = 0, end = 1;
    if (inset) {
      const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d); svg.appendChild(p); document.body.appendChild(svg);
      start = inset / p.getTotalLength(); end = 1 - start; svg.remove();
    }
    const o = { seed, jitter: 0.02, start, end };
    return { loops: C.along(d, n, () => loop, o), dots: C.along(d, n, () => dot, o) };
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

  // A Mewar lake palace in silhouette, standing on the water line at (cx, base): a plinth, a long two-storey
  // block with an arcade, a raised centre bay and a roofline of chhatris. Returns {body, holes, lit} paths.
  RD.lakePalace = (cx, base, s = 1) => {
    const X = (x) => f(cx + x * s), Y = (y) => f(base - y * s);
    const R = (x0, y0, x1, y1) => `M${X(x0)} ${Y(y0)} H${X(x1)} V${Y(y1)} H${X(x0)} Z`;
    let body = R(-230, 0, 230, 8);                          // plinth on the water
    body += R(-210, 8, 210, 50);                            // ground storey
    body += R(-218, 50, 218, 55);                           // string course
    body += R(-150, 55, 150, 82);                           // upper storey
    body += R(-60, 82, 60, 96);                             // raised centre bay
    // chhatris along the roof: dome on a little drum
    const dome = (x, y, w, h) => `M${X(x - w / 2)} ${Y(y)} C${X(x - w * 0.6)} ${Y(y + h * 0.35)} ${X(x - w * 0.42)} ${Y(y + h * 0.82)} ${X(x)} ${Y(y + h)} C${X(x + w * 0.42)} ${Y(y + h * 0.82)} ${X(x + w * 0.6)} ${Y(y + h * 0.35)} ${X(x + w / 2)} ${Y(y)} Z`;
    for (const [x, y, w, h] of [[0, 96, 40, 30], [-44, 96, 22, 17], [44, 96, 22, 17], [-120, 82, 28, 22], [120, 82, 28, 22], [-196, 55, 22, 18], [196, 55, 22, 18]]) {
      body += R(x - w * 0.46, y, x + w * 0.46, y + 5) + dome(x, y + 5, w, h);
      body += `M${X(x - 1.1)} ${Y(y + 5 + h)} L${X(x)} ${Y(y + 5 + h + 12)} L${X(x + 1.1)} ${Y(y + 5 + h)} Z`;
    }
    // arcade (holes through which the sky shows) and a few lit windows above
    let holes = '';
    for (let i = -6; i <= 6; i++) holes += C.arch('ogee', { x: cx + (i * 30 - 9) * s, y: base - 44 * s, w: 18 * s, h: 30 * s, spring: 10 * s }) + ' ';
    let lit = '';
    for (const i of [-4, -2, 0, 2, 4]) lit += C.arch('ogee', { x: cx + (i * 28 - 5) * s, y: base - 76 * s, w: 10 * s, h: 15 * s, spring: 6 * s }) + ' ';
    return { body, holes, lit };
  };

  g.RD = RD;
})(window);

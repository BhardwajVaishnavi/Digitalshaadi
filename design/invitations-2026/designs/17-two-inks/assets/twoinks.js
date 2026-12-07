/* Two Inks (D17): the shared hand of the pair.
 * A two-colour risograph on recycled off-white: each family is a flat disc in its own ink (the bride's vermilion, the
 * groom's indigo), and where the discs overlap a third spot ink, plum, is printed as its own flat shape (a print shop
 * mixes plum; overprinting vermilion on indigo would give a near-black, not plum). Both cards draw with this script,
 * so the paper, the inks, the grain and the plate offset are one hand. Needs studio/lib/craft.js loaded first.
 * Everything is seeded (Craft.rng and fixed feTurbulence seeds): the card renders identically every time.
 *
 *   TI.INK                     the four colours
 *   TI.REG                     the indigo plate's fixed misregistration {dx: 1, dy: 1}, the same on both cards
 *   TI.paper(seed)             background layer content: the sheet, its tooth and mottle clipped to the sheet itself,
 *                              and sparse seeded fibre flecks
 *   TI.riso(id, seed, shut, keep)   filter: ink density ±3% under a slow mottle, times a few irregular pinholes of
 *                              bare paper (2–5 px voids, about 0.1–0.2% of a solid), times a faint sand; clipped to
 *                              the shape's own alpha (no edge displacement: the shapes are exact circles, and an ink
 *                              wobble on geometry stair-steps).
 *                              keep: boxes [x, y, w, h] in card px where no pinhole opens: the ink box of each line of
 *                              type knocked out of this ink, padded 12 px above and below and 24 px at the line's
 *                              ends. A void is bare paper, the colour of that type, so beside a letter it reads as a
 *                              chip, and at a line's end as a full stop or a bullet: the voids a printer retouches on
 *                              the proof. Only the pinholes close there: the mottle and the tooth still run.
 *                              Re-measure the boxes from the type's ink rows if the type or the discs move.
 *   TI.SHUT                    how much less each ink opens (the dark inks a little less than vermilion)
 *   TI.discLayer(p, c, ink, seed, reg, keep)   one disc {cx, cy, r} on its own plate (reg: plate offset, or null;
 *                              keep: the pinhole keep-out boxes, as in TI.riso)
 *   TI.lensD(A, B)             the exact lens path where circles A and B overlap (two minor arcs)
 *   TI.lensLayer(p, A, B, ink, seed, keep)     the plum lens as its own flat spot-colour shape, printed into a
 *                              knock-out (its pinholes show paper, not the discs under it; keep as in TI.riso)
 *   TI.ruleSVG()               the 3 px two-colour rule (vermilion x 420–541, indigo x 540–660 on the indigo plate)
 */
(function (g) {
  const C = g.Craft;
  const TI = {};
  const f = (n) => +(+n).toFixed(2);
  TI.W = 1080; TI.H = 1920;
  TI.INK = { paper: '#f3f0e8', vermilion: '#e0452b', indigo: '#2b3a8c', plum: '#5b2a55', fleck: '#4b443a', fibre: '#6b6356' };
  TI.REG = { dx: 1, dy: 1 };

  // ---------------------------------------------------------------- paper
  // Recycled off-white: a fine tooth and a slow mottle (the same recipe as Craft's paper filter, but clipped to the
  // sheet with SourceAlpha, so every layer the film cuts out does not carry a copy of the paper), then sparse fibre
  // flecks: dark specks and short curled fibres, few enough to be found rather than seen.
  const tint01 = (hex) => [1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4));
  TI.paper = (seed = 17, o = {}) => {
    const s = o.strength ?? 0.07;
    const [r, gg, b] = tint01(o.tint || '#4d4538');
    const m = (a, k) => `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${f(s * a)} ${f(-s * k)}`;
    const rnd = C.rng(seed);
    let specks = '', fibres = '';
    for (let i = 0; i < (o.specks ?? 84); i++) {
      const x = rnd() * TI.W, y = rnd() * TI.H, rr = 0.45 + rnd() * 0.6, op = 0.16 + rnd() * 0.3;
      specks += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" opacity="${f(op)}"/>`;
    }
    for (let i = 0; i < (o.fibres ?? 38); i++) {
      const x = rnd() * TI.W, y = rnd() * TI.H, len = 3 + rnd() * 8, a = rnd() * Math.PI;
      const dx = Math.cos(a) * len / 2, dy = Math.sin(a) * len / 2, bend = (rnd() - 0.5) * len * 0.7;
      const qx = x - Math.sin(a) * bend, qy = y + Math.cos(a) * bend;
      fibres += `<path d="M${f(x - dx)} ${f(y - dy)} Q${f(qx)} ${f(qy)} ${f(x + dx)} ${f(y + dy)}" stroke-width="${f(0.5 + rnd() * 0.4)}" opacity="${f(0.14 + rnd() * 0.22)}"/>`;
    }
    return `<defs><filter id="bg-paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="${m(1.6, 0.55)}" result="tooth"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="${seed + 13}" result="mo"/>` +
      `<feColorMatrix in="mo" type="matrix" values="${m(0.8, 0.3)}" result="mottle"/>` +
      `<feMerge result="sheet"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="tooth"/></feMerge>` +
      `<feComposite in="sheet" in2="SourceAlpha" operator="in"/></filter></defs>` +
      `<rect width="${TI.W}" height="${TI.H}" fill="${TI.INK.paper}" filter="url(#bg-paper)"/>` +
      `<g fill="${TI.INK.fleck}">${specks}</g><g fill="none" stroke="${TI.INK.fibre}" stroke-linecap="round">${fibres}</g>`;
  };

  // ---------------------------------------------------------------- riso ink
  // One recipe for the three inks: three masks multiply into the ink's alpha, which then cuts the shape.
  //  - density: a slow mottle (baseFrequency 0.007, 2 octaves), alpha 0.87 + 0.2 R, about 0.94–1.0 (±3% around
  //    97%). Its clouds are about 140 px across, several to a disc, so no disc reads as lit in the middle or dark at
  //    the rim (measured: within 1 L* between the inner and outer thirds of every disc on both cards).
  //  - pinholes: a coarse noise (0.09, 2 octaves) through a step: solid up to 0.78, bare paper from 0.82, so only
  //    the noise's highest peaks open, as a few irregular voids of 2–5 px (median 3–5 px) with a one-pixel soft
  //    edge: about 0.1–0.2% of each solid bare and as much again half open. Few enough that at phone width they are
  //    a handful of specks on a solid, not a starfield (a void of 2 px or more is still resolved at 390 px wide).
  //    A void in a dark ink carries more contrast than one in vermilion, so the dark inks open a little less
  //    (TI.SHUT lowers the noise per ink). Where the density runs thin, more voids open (the noise is raised by
  //    0.8 × (0.97 − density)), as a starving drum does.
  //  - tooth: a fine noise (0.7, 2 octaves) thins the ink by up to 5% in a sand far too faint to read as specks.
  //  - keep-out: inside the keep boxes the pinhole mask is lifted to solid (pins = pins0 + box, clamped at 1), so no
  //    void sits against a knocked-out letter or at the end of its line; the density and the tooth are untouched, so
  //    the ink there mottles like the rest of the solid. With no boxes the filter is exactly the one without a keep-out.
  // The type is never filtered: it stays live and flat for Canva.
  TI.SHUT = { vermilion: 0.01, indigo: 0.02, plum: 0.02 };
  const step = (a, b) => Array.from({ length: 101 }, (_, i) => { const x = i / 100; return x <= a ? 1 : x >= b ? 0 : +((b - x) / (b - a)).toFixed(3); }).join(' ');
  TI.PINS = step(0.78, 0.82);
  TI.TOOTH = Array.from({ length: 21 }, (_, i) => { const x = i / 20; return x <= 0.45 ? 1 : +(1 - 0.05 * Math.min(1, (x - 0.45) / 0.3)).toFixed(4); }).join(' ');
  const keepOut = (keep) => !keep.length ? '' :
    keep.map(([x, y, w, h], i) => `<feFlood x="${x}" y="${y}" width="${w}" height="${h}" flood-color="#000" flood-opacity="1" result="k${i}"/>`).join('') +
    `<feMerge result="keep">${keep.map((_, i) => `<feMergeNode in="k${i}"/>`).join('')}</feMerge>` +
    `<feComposite in="pins0" in2="keep" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="pins"/>`;
  TI.riso = (id, seed, shut = 0, keep = []) =>
    `<filter id="${id}" x="0" y="0" width="${TI.W}" height="${TI.H}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.007" numOctaves="2" seed="${seed}" result="lo"/>` +
    `<feColorMatrix in="lo" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.2 0 0 0 0.87" result="dens"/>` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="${seed + 101}" result="hi"/>` +
    `<feColorMatrix in="hi" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="hiA"/>` +
    `<feComposite in="hiA" in2="dens" operator="arithmetic" k1="0" k2="1" k3="-0.8" k4="${+(0.776 - shut).toFixed(4)}" result="hiS"/>` +
    `<feComponentTransfer in="hiS" result="${keep.length ? 'pins0' : 'pins'}"><feFuncA type="table" tableValues="${TI.PINS}"/></feComponentTransfer>` +
    keepOut(keep) +
    `<feComposite in="dens" in2="pins" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="dp"/>` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="${seed + 202}" result="sd"/>` +
    `<feColorMatrix in="sd" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="sdA"/>` +
    `<feComponentTransfer in="sdA" result="tooth"><feFuncA type="table" tableValues="${TI.TOOTH}"/></feComponentTransfer>` +
    `<feComposite in="dp" in2="tooth" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="mask"/>` +
    `<feComposite in="SourceGraphic" in2="mask" operator="in"/></filter>`;
  const inkOf = (hex) => Object.keys(TI.INK).find((k) => TI.INK[k] === hex);

  // ---------------------------------------------------------------- discs and lens
  TI.discLayer = (p, c, ink, seed, reg, keep = []) => {
    const disc = `<circle cx="${f(c.cx)}" cy="${f(c.cy)}" r="${f(c.r)}" fill="${ink}"/>`;
    return `<defs>${TI.riso(p + '-riso', seed, TI.SHUT[inkOf(ink)] || 0, keep)}</defs><g filter="url(#${p}-riso)">${reg ? C.misregister(disc, reg.dx, reg.dy) : disc}</g>`;
  };
  // The overlap of two circles: from the upper intersection point down A's arc (the side that faces B), then back up
  // B's arc. Both are minor arcs here (each centre lies outside the other circle's arc), so large-arc is 0.
  TI.lensPoints = (A, B) => {
    const dx = B.cx - A.cx, dy = B.cy - A.cy, d = Math.hypot(dx, dy);
    const a = (d * d + A.r * A.r - B.r * B.r) / (2 * d), h = Math.sqrt(A.r * A.r - a * a);
    const mx = A.cx + (a * dx) / d, my = A.cy + (a * dy) / d, ux = -dy / d, uy = dx / d;
    const P = [[mx + h * ux, my + h * uy], [mx - h * ux, my - h * uy]].sort((u, v) => u[1] - v[1]);
    return { top: P[0], bottom: P[1], d, a, h };
  };
  TI.lensD = (A, B) => {
    const { top, bottom } = TI.lensPoints(A, B);
    return `M${f(top[0])} ${f(top[1])} A${f(A.r)} ${f(A.r)} 0 0 1 ${f(bottom[0])} ${f(bottom[1])}` +
      ` A${f(B.r)} ${f(B.r)} 0 0 1 ${f(top[0])} ${f(top[1])} Z`;
  };
  // The lens plate is registered to the key (vermilion) plate and the circles' true geometry, and trapped over both
  // discs, so the indigo plate's 1 px offset never opens a gap along its edges (it shows where the rule's halves
  // meet). It is printed into a knock-out: a sheet of paper 1.2 px inside its edge sits under the ink, so the
  // lens's pinholes and thin ink show paper, as the discs' do, and not the indigo and vermilion beneath (inset so
  // that the two shapes never share an anti-aliased edge, which would leave a pale fringe).
  TI.lensLayer = (p, A, B, ink, seed, keep = []) => {
    const k = 1.2, a = { cx: A.cx, cy: A.cy, r: A.r - k }, b = { cx: B.cx, cy: B.cy, r: B.r - k };
    return `<defs>${TI.riso(p + '-riso', seed, TI.SHUT[inkOf(ink)] || 0, keep)}</defs><path d="${TI.lensD(a, b)}" fill="${TI.INK.paper}"/>` +
      `<g filter="url(#${p}-riso)"><path d="${TI.lensD(A, B)}" fill="${ink}"/></g>`;
  };

  // ---------------------------------------------------------------- the rule
  // 3 px, 240 px, centred on x 540: vermilion x 420–541 (one pixel of trap under the join) and indigo x 540–660 on the
  // indigo plate, so the halves butt at x 541 with the plate's 1 px step. It sits in the text layer as a divider.
  TI.ruleSVG = () => `<svg width="243" height="6" viewBox="419 0 243 6" style="display:block;margin:0 auto" aria-hidden="true">` +
    `<rect x="420" y="1" width="121" height="3" fill="${TI.INK.vermilion}"/>` +
    C.misregister(`<rect x="540" y="1" width="120" height="3" fill="${TI.INK.indigo}"/>`, TI.REG.dx, TI.REG.dy) + `</svg>`;

  g.TI = TI;
})(window);

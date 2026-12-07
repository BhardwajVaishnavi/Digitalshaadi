/* Calendar Leaf: the shared hand of the pair (wedding and save-the-date).
 * One pad geometry, one palette and one set of print details for both cards, so the two read as the same leaf of the
 * same tear-off calendar. Needs studio/lib/craft.js loaded first. Deterministic: every random choice is
 * Craft.rng(seed) and every noise has a fixed seed, so a card renders identically every time and in every film frame.
 *
 *   Leaf.G, Leaf.P              geometry (px on the 1080 x 1920 card) and palette
 *   Leaf.board(prefix)          SVG content for the chipboard layer (#board)
 *   Leaf.pad(prefix)            SVG content for the pad layer (#pad): the sheets under today's leaf, today's leaf,
 *                               its perforation and the blue month band
 *   Leaf.stubs(prefix)          SVG content for the stub layer (#stubs): the torn stubs of the days already gone and
 *                               the two staples through them
 *   Leaf.slotXs()               the centres of the perforation's slots (today's leaf and every stub share them)
 *   Leaf.checkDate()            the date guard: checks the printed month band, numeral and weekday (English and
 *                               Devanagari) against #card[data-date="YYYY-MM-DD"] and logs a console error (a render
 *                               problem) on any mismatch. The weekday is computed arithmetically (no Date object)
 *   Leaf.draw()                 fills the three layers, runs the guard, returns a promise for window.ready
 *
 * Print logic: two flat inks (press black and holiday red) and a blue band on thin newsprint. Nothing is displaced
 * or blurred: torn edges are drawn torn, straight edges stay straight, and the only "imperfections" are those of
 * cheap print and handling (paper tooth, a slightly uneven stack, torn stubs, the blue plate printed 2 px off the
 * trim, the red plate 1 px out of register, which the cards set on their red type).
 *
 * The stubs follow the pad's own rule: a leaf torn off a perforated pad parts along its slot row, so each stub ends
 * on the perforation, its edge running along the tops of the slots (punched, clean) with a small torn tab at every
 * bridge between two slots. Only a hurried pull leaves that line: the oldest stub, in front, is one rip from under
 * the left staple down to the far edge, and one later stub left a tongue hanging down to the band. Each stub is a
 * flat tone (the oldest has aged the most), with a lighter fibre margin on its torn edges.
 */
(function (g) {
  const C = g.Craft;
  const L = {};
  const f = (n) => +(+n).toFixed(2);
  L.W = 1080; L.H = 1920;

  L.P = {
    paper: '#f3f1eb',   // newsprint
    ink: '#151515',     // press black
    red: '#c71f1c',     // holiday red
    blue: '#1f3f8a',    // the month band
    board: '#8a8985',   // chipboard, and the staples' metal
    shadow: '#5e5d5a',  // the staples' bite
    slot: '#c9c6bd',    // the perforation
  };

  L.G = {
    pad: { x: 90, y: 250, w: 900, h: 1550 },                       // the pad: x 90-990, y 250-1800
    perf: { y: 580, len: 6, across: 3, pitch: 12, inset: 6 },      // slots 6 px along the line, 3 px across, 12 px pitch
    // the month band, 40 px inside the leaf's edges as designed, but the blue plate prints 2 px right of the trim
    // (insets 42 / 38 px), fixed: the cards move the knockout JUNE 2027 with it
    band: { x: 132, y: 596, w: 820, h: 80 },
    // 36 px (about 4 mm) under the pad's top edge; a flat 3 px crown, and a darker mark under each end where the
    // leg bites into the stubs
    staples: { y: 286, len: 116, xs: [315, 765], metal: 3, leg: { w: 3, h: 5 } },
    stubs: { seed: 149 },
  };

  // ------------------------------------------------------------------ surfaces
  const rgb01 = (hex) => [1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4));
  const q = (n) => +n.toFixed(4);
  // Tinted noise as a semi-transparent layer: alpha = a * noise + b (noise ~ 0.5 +- 0.15).
  const tintFX = (inName, tint, a, b, out) => {
    const [r, gg, bb] = rgb01(tint);
    return `<feColorMatrix in="${inName}" type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${bb} 0 0 0 ${q(a)} ${q(b)}" result="${out}"/>`;
  };
  // A material: fine tooth, a slow mottle and sparse flecks (dark and light), each a tinted noise, merged over the
  // shape and clipped to the shape's own alpha, so a layer cut out for the film carries no stray noise.
  L.surface = (id, o) => {
    const s = o.seed;
    let fx = '', merge = '<feMergeNode in="SourceGraphic"/>';
    if (o.mottle) {
      fx += `<feTurbulence type="fractalNoise" baseFrequency="${o.mottleFreq || 0.008}" numOctaves="3" seed="${s + 13}" result="mn"/>`;
      fx += tintFX('mn', o.dark, o.mottle * 4, -o.mottle * 1.6, 'mottle');
      merge += '<feMergeNode in="mottle"/>';
    }
    if (o.fibre) {   // short fibres: anisotropic noise, thresholded hard so only the ridges show
      fx += `<feTurbulence type="turbulence" baseFrequency="${o.fibreFreq || '0.045 0.11'}" numOctaves="2" seed="${s + 21}" result="fn"/>`;
      fx += tintFX('fn', o.fibreTint || o.dark, o.fibre * 14, -o.fibre * 6.2, 'fibre');
      merge += '<feMergeNode in="fibre"/>';
    }
    if (o.flecks) {   // dark and light specks of the recycled furnish
      fx += `<feTurbulence type="fractalNoise" baseFrequency="${o.fleckFreq || 0.32}" numOctaves="2" seed="${s + 31}" result="kn"/>`;
      fx += tintFX('kn', o.dark, o.flecks * 26, -o.flecks * 16.6, 'fleckD');
      fx += `<feTurbulence type="fractalNoise" baseFrequency="${o.fleckFreq || 0.32}" numOctaves="2" seed="${s + 37}" result="ln"/>`;
      fx += tintFX('ln', o.light, o.flecks * 22, -o.flecks * 14.1, 'fleckL');
      merge += '<feMergeNode in="fleckD"/><feMergeNode in="fleckL"/>';
    }
    if (o.tooth) {
      fx += `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${s}" result="tn"/>`;
      fx += tintFX('tn', o.dark, o.tooth * 3.2, -o.tooth * 1.2, 'tooth');
      fx += `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${s + 3}" result="tl"/>`;
      fx += tintFX('tl', o.light, o.tooth * 2.6, -o.tooth * 1.05, 'toothL');
      merge += '<feMergeNode in="tooth"/><feMergeNode in="toothL"/>';
    }
    return `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${fx}` +
      `<feMerge result="all">${merge}</feMerge><feComposite in="all" in2="SourceAlpha" operator="in"/></filter>`;
  };
  // the three materials of the card, measured by eye to about 2% of luminance (felt, not seen)
  L.NEWSPRINT = { tooth: 0.022, mottle: 0.012, fibre: 0.010, dark: '#6d685c', light: '#ffffff', fibreTint: '#8e887a' };
  L.CHIPBOARD = { tooth: 0.05, mottle: 0.03, flecks: 0.05, fibre: 0.02, dark: '#55544f', light: '#b9b8b2', fibreTint: '#6c6b66', mottleFreq: 0.012 };
  L.BLUE_INK = { tooth: 0.03, mottle: 0.015, dark: '#14295c', light: '#3a5aa3', mottleFreq: 0.02 };

  // ------------------------------------------------------------------ the board
  L.board = (p = 'bd-') =>
    `<defs>${L.surface(p + 'chip', { seed: 41, ...L.CHIPBOARD })}</defs>` +
    `<rect width="${L.W}" height="${L.H}" fill="${L.P.board}" filter="url(#${p}chip)"/>`;

  // ------------------------------------------------------------------ the pad and today's leaf
  // the slot row is punched through the whole pad at once, symmetric about the leaf's centre line
  L.slotXs = () => {
    const { len, pitch, inset } = L.G.perf, { x, w } = L.G.pad, xs = [];
    for (let k = -40; k <= 40; k++) {
      const cx = L.W / 2 + k * pitch;
      if (cx - len / 2 < x + inset || cx + len / 2 > x + w - inset) continue;
      xs.push(cx);
    }
    return xs;
  };
  L.perforation = () => {
    const { y, len, across } = L.G.perf;
    const s = L.slotXs().map((cx) =>
      `<rect x="${f(cx - len / 2)}" y="${f(y - across / 2)}" width="${len}" height="${across}" rx="${across / 2}"/>`).join('');
    return `<g fill="${L.P.slot}">${s}</g>`;
  };
  L.pad = (p = 'pd-') => {
    const { x, y, w, h } = L.G.pad, b = L.G.band;
    // the leaves under today's leaf: a cheaply cut stack is never quite square, so two of them peep out by 1-4 px
    const under = [
      { dx: 1.6, dy: 2.4, fill: '#e4e1d8' },
      { dx: -1.2, dy: -1.6, fill: '#dbd8ce' },
    ];
    return `<defs>${L.surface(p + 'news', { seed: 61, ...L.NEWSPRINT })}${L.surface(p + 'blue', { seed: 71, ...L.BLUE_INK })}` +
      C.defs({ prefix: p, grain: { seed: 73, strength: 0.035 } }) + `</defs>` +
      under.reverse().map((u) => `<rect x="${f(x + u.dx)}" y="${f(y + u.dy)}" width="${w}" height="${h}" fill="${u.fill}"/>`).join('') +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${L.P.paper}" filter="url(#${p}news)"/>` +
      L.perforation() +
      `<g filter="url(#${p}grain)"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="${L.P.blue}" filter="url(#${p}blue)"/></g>`;
  };

  // ------------------------------------------------------------------ the stubs
  // Five stubs, front to back: the oldest torn leaf lies on top of the stack and yesterday's at the back, against
  // today's leaf. Each is a flat tone: the oldest has hung in the kitchen longest and aged the most, each later one is
  // a step fresher, and yesterday's is today's newsprint. Neighbouring tones are at least 1.05 : 1 apart and the front
  // stub 1.28 : 1 against today's leaf, so the stack reads as tones on a phone, not as drawn lines.
  //
  // A clean tear parts along the slot row: the stub's edge follows the top of each slot (a punched edge, clean) and
  // every bridge between two slots tears into a small tab (torn fibre). The leaves of a cheap pad sit a fraction of a
  // millimetre apart, so each stub's slot row is a few px above the one behind it, and yesterday's lies on today's.
  // Only a hurried pull leaves the line: the front stub is one rip in a few straight runs, from under the left staple
  // down to the far edge, and the second stub left a tongue hanging down to the band.
  L.STUBS = [
    { name: 'oldest', shade: '#dcd6c8', dx0: 0, dx1: 0, dy: 0,
      // the rip: from the left edge to the left staple's legs, then down in five straight runs to the far edge
      rip: [[90, 293.5], [151, 297.6], [213, 295.2], [262, 299.4], [331, 301.2], [447, 349.3], [566, 380.6], [691, 452.2],
        [833, 497.6], [990, 556.8]] },
    { name: 'tongue', shade: '#e4dfd4', dx0: -0.8, dx1: 1.1, dy: 0.4, yp: 569.5, sx: -0.7, tab: 2.2, tabJit: 0.5,
      // a tongue left hanging where the tear ran off the slot row and came back: one steep side, a ragged foot
      tongue: { a: 178, b: 250, pts: [[0, 0], [0.035, 11.5], [0.075, 24.4], [0.24, 26.1], [0.37, 24.9], [0.47, 26.4],
        [0.6, 25.3], [0.79, 13.2], [1, 0]] } },
    { name: 'third', shade: '#e9e5db', dx0: 0.9, dx1: -0.6, dy: -0.3, yp: 573.5, sx: 0.6, tab: 2.0, tabJit: 0.5 },
    { name: 'fourth', shade: '#eeebe3', dx0: -1.4, dx1: 0.5, dy: 0.6, yp: 577, sx: -0.4, tab: 1.9, tabJit: 0.45 },
    { name: 'yesterday', shade: '#f3f1eb', dx0: 0.6, dx1: -1.0, dy: -0.2, yp: 580, sx: 0, tab: 1.7, tabJit: 0.25 },
  ];
  // fibre white: the lighter margin of a torn edge is the mix of the stub's tone toward it
  L.FIBRE = '#fcfbf7';
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mixHex = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');

  // A hurried rip through a few turning points: each run is straight, with the fine roughness of torn fibre and an
  // occasional small step where a bundle of fibres let go. Returns points from the first vertex to the last.
  L.ripEdge = (verts, rnd) => {
    const pts = [];
    let st = 0;
    for (let i = 0; i < verts.length - 1; i++) {
      const [ax, ay] = verts[i], [bx, by] = verts[i + 1];
      const len = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(len / 1.8));
      const nx = -(by - ay) / len, ny = (bx - ax) / len;
      for (let k = i ? 1 : 0; k <= n; k++) {
        const t = k / n;
        st *= 0.9;
        if (rnd() < 0.05) st += (rnd() - 0.5) * 2.6;
        const end = (i === 0 && k === 0) || (i === verts.length - 2 && k === n);
        const j = end ? 0 : (rnd() - 0.5) * 1.0 + st;
        pts.push([ax + (bx - ax) * t + nx * j, ay + (by - ay) * t + ny * j]);
      }
    }
    return pts;
  };

  // A clean tear along a stub's own slot row (centre line yp, slots shifted sx px): points left to right from x0 to
  // x1, and the torn runs (the tabs at the bridges and the leaf's two margins), which carry the fibre tone.
  L.perfEdge = (x0, x1, yp, rnd, o = {}) => {
    const { len, across } = L.G.perf, r = across / 2, top = yp - r;
    const xs = L.slotXs().map((c) => c + (o.sx || 0));
    const pts = [], torn = [];
    // a torn run between xa and xb: the bridge tears t px below the slots' top line, its foot ragged
    const tear = (xa, xb) => {
      const t = (o.tab ?? 2) + (rnd() - 0.5) * 2 * (o.tabJit ?? 0.5);
      const n = Math.max(3, Math.round((xb - xa) / 1.5)), run = [];
      for (let k = 0; k <= n; k++) {
        const xx = xa + (xb - xa) * k / n;
        const ramp = Math.min(1, (xx - xa) / 0.9, (xb - xx) / 0.9);   // the tab's sides fall steeply from the slot ends
        const yy = (k === 0 || k === n) ? yp : yp + (top + t - yp) * ramp + (rnd() - 0.5) * 0.6 * ramp;
        run.push([xx, yy]);
      }
      return run;
    };
    // the leaf's left margin, from its edge to the first slot, tears like a long bridge
    const first = xs[0] - len / 2, last = xs[xs.length - 1] + len / 2;
    let run = tear(x0, first);
    run[0] = [x0, top + (o.tab ?? 2) + (rnd() - 0.5)];
    pts.push(...run); torn.push(run);
    xs.forEach((cx, i) => {
      // the slot's punched outline: up its rounded left end, along its top, down its rounded right end
      pts.push([cx - len / 2 + r * 0.29, yp - r * 0.71], [cx - len / 2 + r, top], [cx + len / 2 - r, top],
        [cx + len / 2 - r * 0.29, yp - r * 0.71]);
      if (i < xs.length - 1) { const b = tear(cx + len / 2, xs[i + 1] - len / 2); pts.push(...b); torn.push(b); }
    });
    run = tear(last, x1);
    run[run.length - 1] = [x1, top + (o.tab ?? 2) + (rnd() - 0.5)];
    pts.push(...run); torn.push(run);
    // a tongue: between a and b the tear left the slot row, ran down and came back
    if (o.tongue) {
      const { a, b, pts: prof } = o.tongue;
      const outline = prof.map(([u, d], i) => [a + (b - a) * (u + (i && i < prof.length - 1 ? (rnd() - 0.5) * 0.03 : 0)),
        top + d + (i && i < prof.length - 1 ? (rnd() - 0.5) * 1.4 : 0)]);
      const rough = L.ripEdge(outline, rnd);
      const keep = pts.filter(([xx]) => xx < a || xx > b);
      const at = keep.findIndex(([xx]) => xx > b);
      keep.splice(at, 0, ...rough);
      for (let i = torn.length - 1; i >= 0; i--) if (torn[i].some(([xx]) => xx >= a && xx <= b)) torn.splice(i, 1);
      torn.push(rough);
      return { pts: keep, torn };
    }
    return { pts, torn };
  };
  const polyline = (pts) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${f(a)} ${f(b)}`).join(' ');

  // The fibre margin of a torn run: a band inside the stub along its edge, 2.5-3 px wide on average and never even
  // (the fibres pull out unevenly), in two passes so it lightens toward the edge instead of reading as a stroke.
  const fibreBand = (run, rnd, width) => {
    if (run.length < 2) return '';
    const n = run.length;
    const wob = [];
    let w = 0;
    for (let i = 0; i < n; i++) { w = w * 0.82 + (rnd() - 0.5) * 0.55; wob.push(w); }
    const inner = (scale) => run.map(([x, y], i) => {
      const [ax, ay] = run[Math.max(0, i - 1)], [bx, by] = run[Math.min(n - 1, i + 1)];
      const len = Math.hypot(bx - ax, by - ay) || 1;
      // the left-hand normal of a left-to-right outline points into the stub (up, and inward on a tongue's sides)
      const nx = (by - ay) / len, ny = -(bx - ax) / len;
      const d = Math.max(0.4, (width + wob[i] * 2.2 + (rnd() - 0.5) * 0.5) * scale);
      return [x + nx * d, y + ny * d];
    });
    const band = (scale) => polyline(run) + ' ' + polyline(inner(scale).reverse()).replace(/^M/, 'L') + ' Z';
    return band(1) + ' ' + band(0.5);
  };

  L.stubs = (p = 'st-') => {
    const { x, y, w } = L.G.pad;
    const rnd = C.rng(L.G.stubs.seed);
    const built = L.STUBS.map((s) => {
      const x0 = x + s.dx0, x1 = x + w + s.dx1, ytop = y + s.dy;
      let edge, torn;
      if (s.rip) {
        edge = L.ripEdge(s.rip.map(([a, b], i, arr) => [i === 0 ? x0 : i === arr.length - 1 ? x1 : a, b]), rnd);
        torn = [edge];
      } else {
        ({ pts: edge, torn } = L.perfEdge(x0, x1, s.yp, rnd, s));
      }
      const d = `M${f(x0)} ${f(ytop)} L${f(x1)} ${f(ytop)} ` + polyline(edge.slice().reverse()).replace(/^M/, 'L') + ' Z';
      // a fibre margin on the long torn runs (the rip, the tongue, the leaf's margins); a bridge's tab keeps the
      // stub's own tone, so the slot row's teeth read against the lighter stub behind
      const fringe = torn.filter((run) => run.length > 12).map((run) => fibreBand(run, rnd, 2.75)).join(' ');
      // a few fibres standing out of the torn runs
      let hairs = '';
      for (const run of torn) {
        for (const [hx, hy] of run) {
          if (rnd() < (s.rip ? 0.06 : 0.03)) {
            const len = 1.2 + rnd() * 2.6, ang = (rnd() - 0.5) * 1.5;
            hairs += `M${f(hx)} ${f(hy - 0.3)} l${f(Math.sin(ang) * len)} ${f(Math.cos(ang) * len)} `;
          }
        }
      }
      return { ...s, d, edge: polyline(edge), fringe, hairs };
    });
    let out = `<defs>${L.surface(p + 'news', { seed: 83, ...L.NEWSPRINT })}</defs><g filter="url(#${p}news)">`;
    for (const s of built.slice().reverse()) {
      const fib = mixHex(s.shade, L.FIBRE, 0.55);
      out += `<path d="${s.d}" fill="${s.shade}"/>` +
        `<path d="${s.fringe}" fill="${fib}" fill-opacity="0.6"/>` +
        (s.hairs ? `<path d="${s.hairs}" fill="none" stroke="${fib}" stroke-width="0.5" stroke-linecap="round"/>` : '');
    }
    out += '</g>';
    // the staples: one flat metal tone, never a lighter top line; under each end of the crown a darker mark where
    // the leg bites into the stubs
    const st = L.G.staples;
    for (const cx of st.xs) {
      const x0 = cx - st.len / 2, x1 = cx + st.len / 2;
      out += `<rect x="${f(x0)}" y="${f(st.y + 1)}" width="${st.leg.w}" height="${st.leg.h}" rx="0.8" fill="${L.P.shadow}"/>` +
        `<rect x="${f(x1 - st.leg.w)}" y="${f(st.y + 1)}" width="${st.leg.w}" height="${st.leg.h}" rx="0.8" fill="${L.P.shadow}"/>` +
        `<rect x="${f(x0)}" y="${f(st.y)}" width="${st.len}" height="${st.metal}" rx="${st.metal / 2}" fill="${L.P.board}"/>`;
    }
    return out;
  };

  // ------------------------------------------------------------------ the date guard
  const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  const DAYS_EN = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  // the Hindi weekday names (Thursday is written either way), for checking only: the card prints the one it needs
  const DAYS_HI = [['रविवार'], ['सोमवार'], ['मंगलवार'], ['बुधवार'], ['गुरुवार', 'बृहस्पतिवार'], ['शुक्रवार'], ['शनिवार']];
  L.weekday = (y, m, d) => {   // Sakamoto's method, 0 = Sunday
    const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4], yy = m < 3 ? y - 1 : y;
    return (yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) + t[m - 1] + d) % 7;
  };
  L.checkDate = () => {
    const card = document.getElementById('card');
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((card && card.dataset.date) || '');
    if (!m) { console.error('Leaf: #card needs data-date="YYYY-MM-DD"'); return false; }
    const y = +m[1], mo = +m[2], d = +m[3];
    const dim = [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1];
    if (!dim || d < 1 || d > dim) { console.error(`Leaf: ${m[0]} is not a date`); return false; }
    const wd = L.weekday(y, mo, d);
    const text = (sel) => { const e = card.querySelector(sel); return e ? e.textContent.replace(/\s+/g, ' ').trim() : null; };
    const checks = [
      ['month band', text('[data-part="month"]'), [`${MONTHS[mo - 1]} ${y}`]],
      ['numeral', text('[data-part="numeral"]'), [String(d)]],
      ['weekday', text('[data-part="weekday-en"]'), [DAYS_EN[wd]]],
      ['weekday (Devanagari)', text('[data-part="weekday-hi"]'), DAYS_HI[wd]],
    ];
    let ok = true;
    for (const [what, got, want] of checks) {
      if (got === null) continue;   // a card may leave a part out
      if (!want.includes(got)) { ok = false; console.error(`Leaf: the ${what} reads "${got}" but ${m[0]} needs "${want[0]}"`); }
    }
    return ok;
  };

  L.draw = () => {
    const put = (id, html) => { const e = document.getElementById(id); if (e) e.innerHTML = html; };
    put('board', L.board('bd-'));
    put('pad', L.pad('pd-'));
    put('stubs', L.stubs('st-'));
    L.checkDate();
    return Promise.resolve();
  };

  g.Leaf = L;
})(typeof window !== 'undefined' ? window : globalThis);

/* Kinkhab Swatchbook: the shared hand of the suite (window.KS). Load after studio/lib/craft.js.
 * Every card is one page of a weaver's sample book: a flat board, one pinked swatch of museum brocade tipped on with
 * two linen hinge tapes and set just off square, and the text beneath it as the page's label. The brocade is the only
 * ornament; everything drawn here is paper logic, measured once for all five cards. Deterministic (Craft.rng).
 *
 *   KS.FN[fn]                 board, ink, accent, swatch box {x, y, size, angle}, src, mount {pad}, mountShadow, tape (fn:
 *                             wedding, haldi, mehendi, sangeet, reception; colours and angles from the slate; tape is a
 *                             per-card override merged over KS.TAPE, its dx and dy a number or a [left, right] pair)
 *   KS.page({fn, ...})        fills #bg, #swatch and the divider for a card, places the text, resolves when the cloth
 *                             has decoded:  window.ready = KS.page({ fn: 'wedding' })   (any FN field can be overridden)
 *   KS.board(color, o)        #bg content: the board as one flat colour with a 2 % pulp grain clipped to it
 *   KS.pinked(box, o)         path d of a square swatch cut with pinking shears (14 px pitch, 7 px deep, ±1 px; the
 *                             valley either side of a corner half as deep, so each corner is a real tooth)
 *   KS.swatch(o)              #swatch content: optional ivory mount (square to the board), the cloth's contact shadow,
 *                             the clipped brocade, two tapes on the cloth's top corners
 *   KS.tape(prefix, cx, cy, deg, seed)   one linen hinge tape (90 x 36 px, 4 % weave, 1 px contact shadow); the
 *                             two cross the swatch's top corners at +4 deg (left) and -4 deg (right)
 *   KS.rule(color)            the label rule, 120 x 3 px, as inline SVG for the divider text element
 *   KS.place()                .tx[data-base] -> top from the baseline; every line's ink on KS.AXIS (data-ox nudges it)
 *
 * Layers: #bg (data-depth 0) and #swatch (data-depth 1). The cloth, its shadow, its mount and its tapes are one
 * physical object, so they share one layer; nothing floats. The cloth alone is turned: the board and the mount lie
 * square, as a page and a card do.
 */
(function (g) {
  const C = g.Craft;
  const KS = {};
  const f = (n) => +(+n).toFixed(2);
  KS.W = 1080; KS.H = 1920;
  KS.AXIS = 144;                 // the page's one axis: the swatch's left edge, and the left edge of every line's ink
  KS.RIGHT = 1008;               // text may run to here (a 72 px right margin)
  KS.SEED = 79;
  // the drawn paper's one family of measures
  KS.PINK = { pitch: 14, depth: 7, jitter: 1, bite: [8, 11], corner: 0.5 };   // shears: teeth per bite 8–11; the
                                                                     // valleys next to a corner cut to half depth
  KS.SHADOW = { dy: 2, blur: 1.5, alpha: 0.2, color: '#2b1416' };   // a contact shadow: 2 px, 1.5 px std dev, 20 % of a
                                                                     // warm dark (never the text ink: the sangeet's is light)
  // tapes: centre dx px in from the swatch's side and dy px below its top edge, so each crosses its corner with about a
  // third of its length (33 px) on the board beside it and a quarter of its width (9 px) on the board above it; a card
  // may override dx and dy (KS.FN[fn].tape), each as one number or a [left, right] pair
  KS.TAPE = { w: 90, h: 36, color: '#e9e2d0', tilt: 4, weave: 0.04, dx: 12, dy: 9, shadow: 0.12 };
  KS.RULE = { w: 120, h: 3 };
  KS.MOUNT = { pad: 14, color: '#efe9dd' };   // the slate's mount: 14 px larger than the swatch on every side
  KS.GRAIN = 0.02;               // the boards' pulp grain
  const FNBOX = { x: 144, y: 150, size: 600 };
  KS.FN = {
    // the wedding's tapes have a 6 px lip above the cloth (dy 12, under the other cards' 9 px), so the invocation above
    // the swatch keeps its air (about 29 px to the left tape) and each 4 deg tape still covers the cloth's teeth at its
    // inner end, where it dips lowest
    wedding:   { board: '#e3e0d8', ink: '#2b1416', accent: '#8a1832', swatch: { x: 144, y: 220, size: 460, angle: 0.8 },
                 src: 'assets/brocade-cma-107863.jpg', seed: 79, tape: { dy: 12 } },
    haldi:     { board: '#dfe3c6', ink: '#2b1416', accent: '#a8234f', swatch: { ...FNBOX, angle: -1.0 },
                 src: 'assets/brocade-cma-108090.jpg', seed: 80 },
    mehendi:   { board: '#ecd6d0', ink: '#2b2224', accent: '#2f5a3b', swatch: { ...FNBOX, angle: 0.6 },
                 src: 'assets/brocade-met-698602.jpg', seed: 81 },
    // the sangeet's cloth is tipped onto an ivory mount that lies square to the charcoal board; its tapes hold the cloth
    // and stay on the mount: the cloth's 1.1 deg turn carries its top-left corner 5.7 px up and its top-right corner
    // 5.7 px right (8.3 px from the mount's edges there), so the left tape sits lower and the right one further in, each
    // ending about midway between the cloth's teeth and the mount's edge (left tape about 2.8 px under the mount's top,
    // dy 15 so it still covers the teeth at its inner end; right tape 3.8 px inside its right edge and about 4 px past
    // the cloth's teeth)
    sangeet:   { board: '#262629', ink: '#efe6d6', accent: '#6c9fbf', swatch: { ...FNBOX, angle: 1.1 },
                 src: 'assets/brocade-cma-108099.jpg', seed: 82, mount: { pad: 14 }, mountShadow: { color: '#0b0b0c', alpha: 0.45 },
                 tape: { dx: [34, 43], dy: [15, 9] } },
    reception: { board: '#efe9dd', ink: '#3a1420', accent: '#a0275e', swatch: { ...FNBOX, angle: -0.7 },
                 src: 'assets/brocade-cma-108171.jpg', seed: 83 },
  };

  const rgb01 = (hex) => [1, 3, 5].map((i) => +(parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4));
  const lum = (hex) => { const [r, gg, b] = rgb01(hex); return 0.2126 * r + 0.7152 * gg + 0.0722 * b; };
  // turn (px, py) about (cx, cy) by deg (SVG sense: positive is clockwise on screen)
  const turn = (px, py, cx, cy, deg) => {
    const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    return [cx + (px - cx) * c - (py - cy) * s, cy + (px - cx) * s + (py - cy) * c];
  };

  // ------------------------------------------------------------------ the board
  // One flat colour with the pulp's fine tooth and a long faint mottle, both in a tint darker than a light board (or
  // lighter than a dark one), clipped to the board's own alpha so no other layer carries a copy of the noise.
  KS.board = (color, { seed = KS.SEED, grain = KS.GRAIN, prefix = 'bg' } = {}) => {
    const light = lum(color) > 0.35;
    const [r, gg, b] = rgb01(light ? '#3a2c22' : '#f1e9dc');
    const q = (n) => +n.toFixed(4);
    const tooth = `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${q(grain * 5)} ${q(-grain * 2.1)}`;
    const mottle = `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${q(grain * 2.2)} ${q(-grain * 0.9)}`;
    return `<defs><filter id="${prefix}-pulp" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="${tooth}" result="tooth"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="2" seed="${seed + 5}" result="m"/>` +
      `<feColorMatrix in="m" type="matrix" values="${mottle}" result="mottle"/>` +
      `<feMerge result="all"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="tooth"/></feMerge>` +
      `<feComposite in="all" in2="SourceAlpha" operator="in"/></filter></defs>` +
      `<rect width="${KS.W}" height="${KS.H}" fill="${color}" filter="url(#${prefix}-pulp)"/>`;
  };

  // ------------------------------------------------------------------ the pinked edge
  // Pinking shears cut identical teeth; the hand moves the shears one bite at a time (8–11 teeth), and each new bite
  // lands up to ±jitter px in or out, with a quarter of that from tooth to tooth. Each corner is a tip: the tooth count
  // per side is rounded so the pitch divides the side (460 px: 33 teeth of 13.94 px; 600 px: 43 of 13.95 px). The
  // valley either side of a corner is cut to half depth (corner = 0.5, same jitter): at full depth the last valley of
  // one side and the first of the next fall on one point, and the corner tooth closes into a zero-width needle that
  // renders as a 1 px whisker; at half depth it is a real tooth, about 5 px across at its base.
  KS.pinked = ({ x, y, size }, { pitch = KS.PINK.pitch, depth = KS.PINK.depth, jitter = KS.PINK.jitter, corner = KS.PINK.corner, seed = KS.SEED } = {}) => {
    const rnd = C.rng(seed);
    const n = Math.round(size / pitch), p = size / n;
    const [b0, b1] = KS.PINK.bite;
    const pts = [];
    const side = (ax, ay, ux, uy, nx, ny) => {        // from corner (ax, ay), along (ux, uy), inward normal (nx, ny)
      let left = 0, off = 0;
      for (let i = 0; i < n; i++) {
        if (left <= 0) { left = b0 + Math.floor(rnd() * (b1 - b0 + 1)); off = (rnd() - 0.5) * 2 * jitter; }
        left--;
        const j = () => (rnd() - 0.5) * 0.5 * jitter;
        const tip = i === 0 ? 0 : off * 0.5 + j();
        const val = depth * (i === 0 || i === n - 1 ? corner : 1) + off + j();
        pts.push([ax + ux * i * p + nx * tip, ay + uy * i * p + ny * tip]);
        pts.push([ax + ux * (i + 0.5) * p + nx * val, ay + uy * (i + 0.5) * p + ny * val]);
      }
    };
    side(x, y, 1, 0, 0, 1);                       // top, left to right
    side(x + size, y, 0, 1, -1, 0);               // right, top to bottom
    side(x + size, y + size, -1, 0, 0, -1);       // bottom, right to left
    side(x, y + size, 0, -1, 1, 0);               // left, bottom to top
    return 'M' + pts.map(([a, b]) => `${f(a)} ${f(b)}`).join(' L') + ' Z';
  };

  // ------------------------------------------------------------------ the hinge tape
  // A strip of gummed linen tape: long edges straight from the roll, each end cut by scissors a little off square,
  // a 4 % weave (warp and weft as stretched noise, never a regular hatch that would beat against the pixel grid when
  // turned; each thread layer is mostly clear, with slubs up to about 5 %, so the tape reads as flat linen at arm's
  // length), and a 1 px contact shadow so it lifts off a board of nearly its own colour.
  KS.tapeDefs = (prefix) => {
    const T = KS.TAPE, k = T.weave;
    const [r, gg, b] = rgb01('#5a4a36');
    const thread = (fx, fy, seed, res) => `<feTurbulence type="fractalNoise" baseFrequency="${fx} ${fy}" numOctaves="2" seed="${seed}" result="${res}n"/>` +
      `<feColorMatrix in="${res}n" type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${b} 0 0 0 ${+(k * 4).toFixed(3)} ${+(-k * 1.8).toFixed(3)}" result="${res}"/>`;
    return `<filter id="${prefix}-weave" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      thread(0.9, 0.12, 7, 'w') + thread(0.12, 0.9, 9, 'f') +
      `<feMerge result="all"><feMergeNode in="SourceGraphic"/><feMergeNode in="w"/><feMergeNode in="f"/></feMerge>` +
      `<feComposite in="all" in2="SourceAlpha" operator="in"/></filter>` +
      `<filter id="${prefix}-tsoft" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="0.7"/></filter>`;
  };
  KS.tape = (prefix, cx, cy, deg, seed) => {
    const T = KS.TAPE, rnd = C.rng(seed);
    const w = T.w, h = T.h, e1 = (rnd() - 0.5) * 3, e2 = (rnd() - 0.5) * 3;   // ends cut ±1.5 px off square
    const pts = [[-w / 2 + e1, -h / 2], [w / 2 + e2, -h / 2], [w / 2 - e2, h / 2], [-w / 2 - e1, h / 2]];
    const d = 'M' + pts.map(([a, b]) => `${f(a)} ${f(b)}`).join(' L') + ' Z';
    return `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${deg})">` +
      `<path d="${d}" fill="${KS.SHADOW.color}" fill-opacity="${T.shadow}" transform="translate(0 1)" filter="url(#${prefix}-tsoft)"/>` +
      `<path d="${d}" fill="${T.color}" filter="url(#${prefix}-weave)"/></g>`;
  };

  // ------------------------------------------------------------------ the swatch
  // The cloth and its contact shadow are turned together about the swatch's centre; the tapes are laid across the
  // cloth's turned top corners (left at +tilt, right at -tilt), as a hand lays them. On the sangeet the cloth is tipped
  // onto an ivory mount and the mount onto the board: the mount (mount: {pad}) and its own shadow lie square to the
  // board, so only the cloth is off square and the ivory margin round it runs unevenly, as a hand leaves it; the tapes
  // still hold the cloth, never the mount, so the page never reads as a taped photo print.
  KS.swatch = ({ prefix = 'sw', src, x, y, size, angle, seed = KS.SEED, mount = null, mountShadow = null, tape = null }) => {
    const cx = x + size / 2, cy = y + size / 2, S = KS.SHADOW, T = { ...KS.TAPE, ...(tape || {}) };
    const pair = (v) => (Array.isArray(v) ? v : [v, v]);
    const [dxL, dxR] = pair(T.dx), [dyL, dyR] = pair(T.dy);
    const d = KS.pinked({ x, y, size }, { seed });
    let s = `<defs><clipPath id="${prefix}-clip"><path d="${d}"/></clipPath>` +
      `<filter id="${prefix}-soft" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${S.blur}"/></filter>` +
      KS.tapeDefs(prefix) + `</defs>`;
    if (mount) {
      // the mount's own contact shadow falls on the board; on a dark board a warm 30 % dark is the board's own value and
      // vanishes, so a card may give it a darker colour (mountShadow: {color, alpha}); same 2 px drop, same blur
      const m = (mount && mount.pad) || KS.MOUNT.pad, mb = { x: x - m, y: y - m, size: size + 2 * m };
      const MS = { color: S.color, alpha: S.alpha + 0.1, ...(mountShadow || {}) };
      s += `<rect x="${mb.x}" y="${mb.y}" width="${mb.size}" height="${mb.size}" fill="${MS.color}" fill-opacity="${MS.alpha}" transform="translate(0 ${S.dy})" filter="url(#${prefix}-soft)"/>` +
        `<rect x="${mb.x}" y="${mb.y}" width="${mb.size}" height="${mb.size}" fill="${KS.MOUNT.color}"/>`;
    }
    s += `<g transform="rotate(${angle} ${f(cx)} ${f(cy)})">` +
      `<path d="${d}" fill="${S.color}" fill-opacity="${S.alpha}" transform="translate(0 ${S.dy})" filter="url(#${prefix}-soft)"/>` +
      `<image href="${src}" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="none" clip-path="url(#${prefix}-clip)"/>` +
      `</g>`;
    const [lx, ly] = turn(x + dxL, y + dyL, cx, cy, angle);
    const [rx, ry] = turn(x + size - dxR, y + dyR, cx, cy, angle);
    // mirrored, outer ends raised ("\ /"): the inner ends stay low on the cloth, clear of a line set above the swatch
    s += KS.tape(prefix, lx, ly, T.tilt, seed + 101) + KS.tape(prefix, rx, ry, -T.tilt, seed + 202);
    return s;
  };

  // ------------------------------------------------------------------ the label rule
  KS.rule = (color) => `<svg width="${KS.RULE.w}" height="${KS.RULE.h}" viewBox="0 0 ${KS.RULE.w} ${KS.RULE.h}" style="display:block" aria-hidden="true">` +
    `<rect width="${KS.RULE.w}" height="${KS.RULE.h}" fill="${color}"/></svg>`;

  // ------------------------------------------------------------------ text placement
  // A line's data-base is its baseline (px from the top of the card); its top follows from the font's own ascent and
  // descent and the line-height (CSS half-leading). Its left puts the ink of its first line on KS.AXIS, measured from
  // the glyphs (the double danda carries 9 px of side bearing at 44 px, the श of शुभ overhangs 4 px at 80 px);
  // data-ox (px) nudges it further. The divider takes data-top (the rule's top edge) and sits on the axis.
  KS.place = () => {
    const cv = document.createElement('canvas').getContext('2d');
    for (const e of document.querySelectorAll('.tx')) {
      const ox = +(e.dataset.ox || 0);
      if (e.dataset.role === 'divider') {
        e.style.top = `${+(e.dataset.top || 0)}px`;
        e.style.left = `${KS.AXIS + ox}px`;
        continue;
      }
      if (e.dataset.base == null) continue;
      const cs = getComputedStyle(e);
      const size = parseFloat(cs.fontSize);
      cv.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const first = (e.innerText || e.textContent || '').split('\n')[0].trim();
      const m = cv.measureText(first || 'H');
      const A = m.fontBoundingBoxAscent, D = m.fontBoundingBoxDescent;
      const lh = cs.lineHeight.endsWith('px') ? parseFloat(cs.lineHeight) : parseFloat(cs.lineHeight) * size;
      e.style.top = `${f(+e.dataset.base - ((lh - (A + D)) / 2 + A))}px`;
      e.style.left = `${f(KS.AXIS + m.actualBoundingBoxLeft + ox)}px`;
    }
  };

  // ------------------------------------------------------------------ one call per card
  KS.page = async (o = {}) => {
    const P = { ...KS.FN[o.fn || 'wedding'], ...o };
    const sw = { ...KS.FN[o.fn || 'wedding'].swatch, ...(o.swatch || {}) };
    // every face the text uses, with the text itself, so the Devanagari subset loads before anything is measured
    const loads = [];
    for (const e of document.querySelectorAll('.tx, .tx *')) {
      const cs = getComputedStyle(e);
      loads.push(document.fonts.load(`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, e.textContent || 'x'));
    }
    await Promise.all(loads);
    await document.fonts.ready;
    const im = new Image();
    im.src = P.src;
    await im.decode();
    document.getElementById('bg').innerHTML = KS.board(P.board, { seed: P.seed });
    document.getElementById('swatch').innerHTML = KS.swatch({ src: P.src, ...sw, seed: P.seed, mount: P.mount, mountShadow: P.mountShadow, tape: P.tape });
    for (const d of document.querySelectorAll('.tx[data-role="divider"]')) d.innerHTML = KS.rule(P.accent);
    KS.place();
  };

  g.KS = KS;
})(typeof window !== 'undefined' ? window : globalThis);

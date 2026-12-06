/* craft.js: small, deterministic helpers for invitation art that should look made by hand, not generated.
 * Load in a design page with <script src="../../studio/lib/craft.js"></script>; everything hangs off window.Craft.
 * Every random choice takes a seed, so a design renders identically every time (and frame by frame in video).
 *
 *   Craft.rng(seed)                      -> () => number in [0,1)
 *   Craft.defs({...})                    -> string of <filter>/<linearGradient> defs to drop inside <svg><defs>
 *        prefix: 'wall-'                               prefixes every id (several layer SVGs share one document)
 *        paper:  {id, seed, strength, tint}            fine paper tooth + long fibres (apply to a filled rect)
 *        grain:  {id, seed, strength}                  print grain inside a shape's own alpha (flat ink stops looking vector)
 *        ink:    {id, seed, scale, freq}               slightly irregular edges for organic line art (scale <= 1.2;
 *                                                      never on straight rules or arches: at 1x they turn into stair-steps)
 *        foil:   {id, colors:[...], angle, box}       flat metallic gradient (use with grain, never with glows);
 *                                                      box {x,y,w,h} = user-space gradient (required for straight rules)
 *        wash:   {id, seed, color, strength}           soft watercolour-like wash with pigment pooling at the edges
 *   Craft.arch(type, {x, y, w, h, spring, lobes, open}) -> SVG path d for a door/window arch (open: no bottom chord)
 *        type: 'round' | 'pointed' | 'ogee' | 'cusped' | 'segmental' ; x,y = top-left of bounding box, h = full height,
 *        spring = height (from the top) where the curve meets the straight sides
 *   Craft.inset(type, box, by, {toSill, open}) -> same arch shrunk by `by` px (toSill keeps the bottom line)
 *   Craft.polar(n, cx, cy, svg, {offset}) -> n rotated copies of an SVG fragment drawn around 0,0
 *   Craft.along(d, n, svgFn, {seed, jitter, rotate}) -> copies placed along a path (needs the DOM: call after load)
 *   Craft.dots(box, gap, r, {seed, jitter}) -> a row/frame of beads around a rectangle
 *   Craft.misregister(svg, dx, dy)        -> a second impression offset by dx,dy (two-colour block print)
 */
(function (global) {
  const C = {};
  C.rng = function (seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const hexToRgb01 = (hex) => { const n = parseInt(hex.replace('#', ''), 16); return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };

  C.defs = function (o = {}) {
    let s = '';
    const pre = o.prefix || '';
    for (const k of ['paper', 'grain', 'ink', 'foil', 'wash']) if (o[k]) o = { ...o, [k]: { id: pre + k, ...o[k], ...(o[k].id ? { id: pre + o[k].id } : {}) } };
    if (o.paper) {
      const p = { id: 'paper', seed: 3, strength: 0.09, tint: '#4a3a26', ...o.paper };
      const [r, g, b] = hexToRgb01(p.tint);
      s += `<filter id="${p.id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="${p.seed}" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${p.strength * 1.6} ${-p.strength * 0.55}" result="tooth"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="2" seed="${p.seed + 7}" result="f"/>
  <feColorMatrix in="f" type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${p.strength * 6} ${-p.strength * 4.3}" result="fibre"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="${p.seed + 13}" result="m"/>
  <feColorMatrix in="m" type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${p.strength * 0.8} ${-p.strength * 0.3}" result="mottle"/>
  <feMerge result="all"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="fibre"/><feMergeNode in="tooth"/></feMerge>
  <feComposite in="all" in2="SourceAlpha" operator="in"/>
</filter>`;
    }
    if (o.grain) {
      const p = { id: 'grain', seed: 11, strength: 0.18, ...o.grain };
      s += `<filter id="${p.id}" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="${p.seed}" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${p.strength * 2.2} ${-p.strength * 0.9}" result="speck"/>
  <feComposite in="speck" in2="SourceAlpha" operator="in" result="speckIn"/>
  <feComposite in="SourceGraphic" in2="speckIn" operator="out" result="holes"/>
  <feMerge><feMergeNode in="holes"/></feMerge>
</filter>`;
    }
    if (o.ink) {
      const p = { id: 'ink', seed: 5, scale: 1.1, freq: 0.04, ...o.ink };   // organic line art only: on straight rules it stair-steps
      s += `<filter id="${p.id}" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="${p.freq}" numOctaves="2" seed="${p.seed}" result="w"/>
  <feDisplacementMap in="SourceGraphic" in2="w" scale="${p.scale}" xChannelSelector="R" yChannelSelector="G"/>
</filter>`;
    }
    if (o.foil) {
      const p = { id: 'foil', colors: ['#9a7636', '#d6bb7a', '#a8823f', '#e2cc92', '#9c7a3c'], angle: 35, ...o.foil };
      const rad = (p.angle * Math.PI) / 180;
      const x2 = (0.5 + Math.cos(rad) / 2).toFixed(3), y2 = (0.5 + Math.sin(rad) / 2).toFixed(3);
      const x1 = (1 - x2).toFixed(3), y1 = (1 - y2).toFixed(3);
      const stops = p.colors.map((c, i) => `<stop offset="${(i / (p.colors.length - 1)).toFixed(3)}" stop-color="${c}"/>`).join('');
      if (p.box) {   // {x, y, w, h} in user space: needed for straight rules, whose bounding box has no height or width
        const { x, y, w, h } = p.box;
        const cx = x + w / 2, cy = y + h / 2, L = Math.hypot(w, h) / 2;
        s += `<linearGradient id="${p.id}" gradientUnits="userSpaceOnUse" x1="${(cx - Math.cos(rad) * L).toFixed(1)}" y1="${(cy - Math.sin(rad) * L).toFixed(1)}" x2="${(cx + Math.cos(rad) * L).toFixed(1)}" y2="${(cy + Math.sin(rad) * L).toFixed(1)}">${stops}</linearGradient>`;
      } else {
        s += `<linearGradient id="${p.id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops}</linearGradient>`;
      }
    }
    if (o.wash) {
      const p = { id: 'wash', seed: 9, color: '#d9a441', strength: 0.55, ...o.wash };
      const [r, g, b] = hexToRgb01(p.color);
      s += `<filter id="${p.id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="${p.seed}" result="t"/>
  <feDisplacementMap in="SourceAlpha" in2="t" scale="60" xChannelSelector="R" yChannelSelector="G" result="shape"/>
  <feGaussianBlur in="shape" stdDeviation="6" result="soft"/>
  <feMorphology in="shape" operator="erode" radius="5" result="inner"/>
  <feGaussianBlur in="inner" stdDeviation="10" result="innerSoft"/>
  <feComposite in="soft" in2="innerSoft" operator="arithmetic" k2="1" k3="-0.55" result="pooled"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="${p.seed + 3}" result="g"/>
  <feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.9 1.15" result="gmask"/>
  <feComposite in="pooled" in2="gmask" operator="arithmetic" k1="1" result="pigment"/>
  <feColorMatrix in="pigment" type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${p.strength} 0"/>
</filter>`;
    }
    return s;
  };

  // Arches. Box = {x, y, w, h}; spring = distance from the top of the box to where the curve meets the sides.
  C.arch = function (type, o) {
    const d = arch0(type, o);
    return o.open ? d.replace(/ ?Z$/, '') : d;
  };
  function arch0(type, o) {
    const { x, y, w, h } = o;
    const spring = o.spring ?? Math.min(h, w * 0.75);
    const x0 = x, x1 = x + w, xc = x + w / 2, ys = y + spring, yb = y + h, rise = spring;
    const f = (n) => +n.toFixed(2);
    if (type === 'round' || type === 'segmental') {
      return `M${f(x0)} ${f(yb)} V${f(ys)} A${f(w / 2)} ${f(rise)} 0 0 1 ${f(x1)} ${f(ys)} V${f(yb)} Z`;
    }
    if (type === 'pointed') {
      const r = (w * w / 4 + rise * rise) / w;
      return `M${f(x0)} ${f(yb)} V${f(ys)} A${f(r)} ${f(r)} 0 0 1 ${f(xc)} ${f(y)} A${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(ys)} V${f(yb)} Z`;
    }
    if (type === 'ogee') {
      // Bulging lower curve, then a reverse curve into a fine point: the Rajasthani jharokha / onion profile.
      const L = (fx, fy) => `${f(x0 + w * fx)} ${f(y + rise * fy)}`;
      const R = (fx, fy) => `${f(x1 - w * fx)} ${f(y + rise * fy)}`;
      return `M${f(x0)} ${f(yb)} V${f(ys)} C${L(0, 0.58)} ${L(0.1, 0.36)} ${L(0.3, 0.26)} C${L(0.43, 0.2)} ${L(0.47, 0.1)} ${f(xc)} ${f(y)}`
        + ` C${R(0.47, 0.1)} ${R(0.43, 0.2)} ${R(0.3, 0.26)} C${R(0.1, 0.36)} ${R(0, 0.58)} ${f(x1)} ${f(ys)} V${f(yb)} Z`;
    }
    if (type === 'cusped') {
      // Multifoil (Mughal) arch: a pointed arch whose inner edge is a row of small lobes.
      const lobes = o.lobes ?? 5;
      const r = (w * w / 4 + rise * rise) / w;
      const pts = [];
      const left = { cx: x0 + r, cy: ys }, right = { cx: x1 - r, cy: ys };
      const a0 = Math.PI, aTop = Math.atan2(y - ys, xc - left.cx) + 2 * Math.PI;
      for (let i = 0; i <= lobes; i++) { const a = a0 + (aTop - a0) * (i / lobes); pts.push([left.cx + r * Math.cos(a), left.cy + r * Math.sin(a)]); }
      const b0 = Math.atan2(y - ys, xc - right.cx), b1 = 0;
      for (let i = 1; i <= lobes; i++) { const a = b0 + (b1 - b0) * (i / lobes); pts.push([right.cx + r * Math.cos(a), right.cy + r * Math.sin(a)]); }
      let d = `M${f(x0)} ${f(yb)} V${f(ys)}`;
      for (let i = 1; i < pts.length; i++) {
        const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
        const chord = Math.hypot(bx - ax, by - ay);
        d += ` A${f(chord * 0.56)} ${f(chord * 0.56)} 0 0 0 ${f(bx)} ${f(by)}`;
      }
      return d + ` V${f(yb)} Z`;
    }
    throw new Error('unknown arch type ' + type);
  }
  // toSill: keep the bottom on the same line as the outer arch (a door, not a window frame)
  C.inset = (type, o, by, opts = {}) => C.arch(type, { ...o, ...opts, x: o.x + by, y: o.y + by, w: o.w - 2 * by,
    h: o.h - (opts.toSill ? by : 2 * by), spring: (o.spring ?? Math.min(o.h, o.w * 0.75)) - by * 0.6 });

  C.polar = function (n, cx, cy, svg, { offset = 0 } = {}) {
    let s = '';
    for (let i = 0; i < n; i++) s += `<g transform="translate(${cx} ${cy}) rotate(${(offset + (360 * i) / n).toFixed(3)})">${svg}</g>`;
    return s;
  };

  // Place copies of svgFn(i, rnd) along a path, each turned to follow the path, with small seeded jitter.
  C.along = function (d, n, svgFn, { seed = 1, jitter = 0.06, rotate = true, start = 0, end = 1 } = {}) {
    const NS = 'http://www.w3.org/2000/svg';
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    const svg = document.createElementNS(NS, 'svg');
    svg.style.position = 'absolute'; svg.style.width = '0'; svg.style.height = '0';
    svg.appendChild(p); document.body.appendChild(svg);
    const L = p.getTotalLength(), rnd = C.rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const tt = start + (end - start) * (n === 1 ? 0.5 : i / (n - 1));
      const at = p.getPointAtLength(L * tt), ahead = p.getPointAtLength(Math.min(L, L * tt + 1));
      const ang = rotate ? (Math.atan2(ahead.y - at.y, ahead.x - at.x) * 180) / Math.PI : 0;
      const sc = 1 + (rnd() - 0.5) * 2 * jitter, rot = (rnd() - 0.5) * 2 * jitter * 40;
      s += `<g transform="translate(${at.x.toFixed(2)} ${at.y.toFixed(2)}) rotate(${(ang + rot).toFixed(2)}) scale(${sc.toFixed(3)})">${svgFn(i, rnd)}</g>`;
    }
    svg.remove();
    return s;
  };

  C.dots = function ({ x, y, w, h }, gap, r, { seed = 2, jitter = 0.12 } = {}) {
    const rnd = C.rng(seed);
    let s = '';
    const edge = (x0, y0, x1, y1) => {
      const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / gap));
      for (let i = 0; i < n; i++) {
        const t = i / n, rr = r * (1 + (rnd() - 0.5) * 2 * jitter);
        s += `<circle cx="${(x0 + (x1 - x0) * t).toFixed(2)}" cy="${(y0 + (y1 - y0) * t).toFixed(2)}" r="${rr.toFixed(2)}"/>`;
      }
    };
    edge(x, y, x + w, y); edge(x + w, y, x + w, y + h); edge(x + w, y + h, x, y + h); edge(x, y + h, x, y);
    return s;
  };

  C.misregister = (svg, dx = 1.6, dy = -1.1) => `<g transform="translate(${dx} ${dy})">${svg}</g>`;

  global.Craft = C;
})(typeof window !== 'undefined' ? window : globalThis);

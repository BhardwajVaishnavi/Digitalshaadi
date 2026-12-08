/* orn.js: ornament library for the v2 ("Canva-level") invitation cards.
 * Everything returns SVG markup strings and is deterministic (seeded), so a card renders the same every time.
 * Load with <script src="../lib/orn.js"></script>; everything hangs off window.Orn.
 */
(function (global) {
  const O = {};
  const f = (n) => Math.round(n * 100) / 100;

  // ---------- randomness ----------
  O.rng = function (seed) {
    let s = (seed >>> 0) || 1;
    return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; };
  };

  // ---------- defs: gradients and filters ----------
  O.palettes = {
    gold: ['#7a5418', '#b8862f', '#f3d27a', '#fff2c2', '#d9a944', '#8a6220', '#e6bd5c'],
    rosegold: ['#7d4a3a', '#b97a62', '#f2c1a8', '#fff0e6', '#d99c84', '#8f5644', '#e3ae95'],
    silver: ['#5d6066', '#9a9fa8', '#e4e7ec', '#ffffff', '#b9bec6', '#6d7179', '#cfd3da'],
  };

  // Metallic foil gradient in user space (box) so shapes across the card share one sheen.
  O.foil = function (id, pal, box, angle) {
    const p = O.palettes[pal] || pal;
    const a = ((angle == null ? 35 : angle) * Math.PI) / 180;
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2, L = Math.max(box.w, box.h) / 2;
    const x1 = cx - Math.cos(a) * L, y1 = cy - Math.sin(a) * L, x2 = cx + Math.cos(a) * L, y2 = cy + Math.sin(a) * L;
    const stops = [0, 0.18, 0.34, 0.42, 0.55, 0.72, 0.88, 1];
    const cols = [p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[1]];
    return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" spreadMethod="reflect">` +
      stops.map((s, i) => `<stop offset="${s}" stop-color="${cols[i]}"/>`).join('') + `</linearGradient>`;
  };

  // Foil texture: fine speckle + slight emboss shadow, so gold reads printed/stamped rather than flat vector.
  O.foilFilter = function (id, opts) {
    const o = Object.assign({ seed: 7, shadow: 0.45, dy: 2, blur: 1.2, speck: 0.22, light: true }, opts || {});
    return `<filter id="${id}" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${o.seed}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 0.85  0 0 0 ${o.speck} 0" result="sp"/>
      <feComposite in="sp" in2="SourceGraphic" operator="in" result="spk"/>
      <feBlend in="spk" in2="SourceGraphic" mode="screen" result="lit"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="${o.blur}" result="b"/>
      <feOffset in="b" dy="${o.dy}" dx="${o.dy * 0.4}" result="bo"/>
      <feFlood flood-color="#1a0806" flood-opacity="${o.shadow}"/>
      <feComposite in2="bo" operator="in" result="sh"/>
      <feMerge><feMergeNode in="sh"/><feMergeNode in="lit"/></feMerge>
    </filter>`;
  };

  // Velvet / silk ground: radial vignette + soft noise.
  O.velvet = function (id, c0, c1, seed, W, H) {
    W = W || 1080; H = H || 1920;
    return {
      defs: `<radialGradient id="${id}-g" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></radialGradient>
      <filter id="${id}-n" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.75 0.35" numOctaves="3" seed="${seed || 3}" result="t"/>
        <feColorMatrix type="saturate" values="0" in="t" result="g"/>
        <feComponentTransfer in="g" result="g2"><feFuncA type="table" tableValues="0 0.10"/></feComponentTransfer>
        <feComposite in="g2" in2="SourceGraphic" operator="in" result="gn"/>
        <feBlend in="gn" in2="SourceGraphic" mode="overlay"/>
      </filter>
      <filter id="${id}-dam" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.004" numOctaves="2" seed="${(seed || 3) + 5}" result="t"/>
        <feColorMatrix in="t" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 -0.22"/>
      </filter>`,
      body: `<rect width="${W}" height="${H}" fill="url(#${id}-g)" filter="url(#${id}-n)"/>
             <rect width="${W}" height="${H}" fill="#fff" filter="url(#${id}-dam)" opacity="0.10"/>`,
    };
  };

  // Paper ground with tooth and a gentle warm vignette.
  O.paper = function (id, c0, c1, seed, W, H) {
    W = W || 1080; H = H || 1920;
    return {
      defs: `<radialGradient id="${id}-g" cx="50%" cy="45%" r="80%"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></radialGradient>
      <filter id="${id}-t" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seed || 11}" result="t"/>
        <feColorMatrix type="matrix" in="t" values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.2  0 0 0 0.09 0" result="c"/>
        <feComposite in="c" in2="SourceGraphic" operator="in" result="ct"/>
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="ct"/></feMerge>
      </filter>
      <filter id="${id}-f" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="3" seed="${(seed || 11) + 2}" result="t"/>
        <feColorMatrix in="t" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0.5 -0.18"/>
      </filter>`,
      body: `<rect width="${W}" height="${H}" fill="url(#${id}-g)" filter="url(#${id}-t)"/>
             <rect width="${W}" height="${H}" fill="#000" filter="url(#${id}-f)" opacity="0.10"/>`,
    };
  };

  // Watercolour: organic edges + pigment pooling; apply to groups of painted flowers/leaves.
  O.watercolorFilter = function (id, seed, amt) {
    amt = amt || 7;
    return `<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="${seed}" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="${amt}" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="${seed + 9}" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.45 1.08" result="ga"/>
      <feComposite in="d" in2="ga" operator="in" result="dg"/>
      <feMorphology in="d" operator="erode" radius="1.2" result="er"/>
      <feComposite in="d" in2="er" operator="out" result="edge"/>
      <feColorMatrix in="edge" type="matrix" values="0.75 0 0 0 0  0 0.7 0 0 0  0 0 0.72 0 0  0 0 0 0.55 0" result="edark"/>
      <feMerge><feMergeNode in="dg"/><feMergeNode in="edark"/></feMerge>
    </filter>`;
  };

  O.glow = function (id, color, sd, op) {
    return `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="${sd || 8}" result="b"/>
      <feFlood flood-color="${color}" flood-opacity="${op == null ? 0.8 : op}"/><feComposite in2="b" operator="in" result="g"/>
      <feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  };

  // ---------- primitives ----------
  // Teardrop petal pointing up from (0,0), length h, half-width w.
  O.petal = (w, h, pinch) => {
    const p = pinch == null ? 0.35 : pinch;
    return `M0,0 C${f(w)},${f(-h * p)} ${f(w * 0.75)},${f(-h * 0.92)} 0,${f(-h)} C${f(-w * 0.75)},${f(-h * 0.92)} ${f(-w)},${f(-h * p)} 0,0Z`;
  };
  // Rounded lotus petal (broader shoulders).
  O.lotusPetal = (w, h) => `M0,0 C${f(w * 1.05)},${f(-h * 0.15)} ${f(w * 0.95)},${f(-h * 0.75)} 0,${f(-h)} C${f(-w * 0.95)},${f(-h * 0.75)} ${f(-w * 1.05)},${f(-h * 0.15)} 0,0Z`;
  // Leaf with a slight S.
  O.leaf = (w, h, bend) => {
    const b = bend || 0;
    return `M0,0 C${f(w + b)},${f(-h * 0.3)} ${f(w * 0.6 + b)},${f(-h * 0.85)} ${f(b * 0.6)},${f(-h)} C${f(-w * 0.6 + b)},${f(-h * 0.8)} ${f(-w + b)},${f(-h * 0.28)} 0,0Z`;
  };
  O.paisley = (s) => `M0,0 C${f(s * 0.62)},${f(-s * 0.05)} ${f(s * 0.66)},${f(-s * 0.72)} ${f(s * 0.12)},${f(-s * 0.95)} C${f(-s * 0.2)},${f(-s * 1.08)} ${f(-s * 0.1)},${f(-s * 1.38)} ${f(s * 0.2)},${f(-s * 1.5)} C${f(-s * 0.45)},${f(-s * 1.45)} ${f(-s * 0.7)},${f(-s * 0.9)} ${f(-s * 0.55)},${f(-s * 0.45)} C${f(-s * 0.45)},${f(-s * 0.12)} ${f(-s * 0.25)},${f(s * 0.02)} 0,0Z`;

  O.polar = (n, cx, cy, frag, off) => {
    let s = '';
    for (let i = 0; i < n; i++) s += `<g transform="translate(${f(cx)},${f(cy)}) rotate(${f((360 / n) * i + (off || 0))})">${frag}</g>`;
    return s;
  };
  O.ringDots = (n, cx, cy, r, dr, off) => {
    let s = '';
    for (let i = 0; i < n; i++) { const a = ((360 / n) * i + (off || 0)) * Math.PI / 180; s += `<circle cx="${f(cx + Math.cos(a) * r)}" cy="${f(cy + Math.sin(a) * r)}" r="${f(dr)}"/>`; }
    return s;
  };
  O.scallop = (cx, cy, r, n, depth) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a0 = (2 * Math.PI * i) / n, a1 = (2 * Math.PI * (i + 1)) / n, am = (a0 + a1) / 2;
      const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r], p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r];
      const c = [cx + Math.cos(am) * (r + depth), cy + Math.sin(am) * (r + depth)];
      d += (i === 0 ? `M${f(p0[0])},${f(p0[1])}` : '') + `Q${f(c[0])},${f(c[1])} ${f(p1[0])},${f(p1[1])}`;
    }
    return d + 'Z';
  };

  // ---------- mandala ----------
  // A rich layered mandala. fill/stroke are paint strings (e.g. 'url(#gold)').
  O.mandala = function (cx, cy, R, o) {
    o = Object.assign({ fill: '#d4a640', stroke: '#d4a640', sw: 1.6, detail: 1, accent: null, seed: 1 }, o || {});
    const S = o.stroke, F = o.fill, sw = o.sw;
    const A = o.accent || F;
    let s = `<g stroke-linejoin="round" stroke-linecap="round">`;
    // centre: bindu + 8 petal flower
    s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 0.05)}" fill="${F}"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 0.085)}" fill="none" stroke="${S}" stroke-width="${sw}"/>`;
    s += `<g fill="${F}">${O.polar(8, cx, cy, `<path d="${O.petal(R * 0.045, R * 0.2)}" transform="translate(0,${f(-R * 0.08)})"/>`)}</g>`;
    s += `<g fill="none" stroke="${S}" stroke-width="${sw}">${O.polar(8, cx, cy, `<path d="${O.petal(R * 0.07, R * 0.25)}" transform="translate(0,${f(-R * 0.07)})"/>`, 22.5)}</g>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 0.33)}" fill="none" stroke="${S}" stroke-width="${sw * 1.3}"/>`;
    s += `<g fill="${A}">${O.ringDots(32, cx, cy, R * 0.36, R * 0.011)}</g>`;
    // ring 2: 16 lotus petals, outlined with inner vein
    s += `<g>${O.polar(16, cx, cy, `<path d="${O.lotusPetal(R * 0.075, R * 0.24)}" transform="translate(0,${f(-R * 0.39)})" fill="${F}" fill-opacity="0.92"/>` +
      `<path d="${O.lotusPetal(R * 0.04, R * 0.15)}" transform="translate(0,${f(-R * 0.42)})" fill="none" stroke="${o.inner || '#00000055'}" stroke-width="${sw * 0.8}"/>`)}</g>`;
    s += `<g>${O.polar(16, cx, cy, `<path d="${O.petal(R * 0.03, R * 0.14)}" transform="translate(0,${f(-R * 0.43)})" fill="${A}"/>`, 11.25)}</g>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 0.66)}" fill="none" stroke="${S}" stroke-width="${sw}"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 0.69)}" fill="none" stroke="${S}" stroke-width="${sw * 0.7}" stroke-dasharray="${f(R * 0.01)} ${f(R * 0.018)}"/>`;
    // ring 3: 24 pointed arches with dots
    if (o.detail > 0) {
      s += `<g fill="none" stroke="${S}" stroke-width="${sw}">${O.polar(24, cx, cy, `<path d="M${f(-R * 0.085)},${f(-R * 0.7)} C${f(-R * 0.085)},${f(-R * 0.8)} ${f(-R * 0.02)},${f(-R * 0.84)} 0,${f(-R * 0.9)} C${f(R * 0.02)},${f(-R * 0.84)} ${f(R * 0.085)},${f(-R * 0.8)} ${f(R * 0.085)},${f(-R * 0.7)}"/>`)}</g>`;
      s += `<g fill="${F}">${O.polar(24, cx, cy, `<path d="${O.petal(R * 0.022, R * 0.12)}" transform="translate(0,${f(-R * 0.71)})"/>`)}</g>`;
      s += `<g fill="${A}">${O.ringDots(24, cx, cy, R * 0.93, R * 0.014, 7.5)}</g>`;
      // ring 4: scalloped border + outer leaves
      s += `<path d="${O.scallop(cx, cy, R * 0.9, 48, R * 0.035)}" fill="none" stroke="${S}" stroke-width="${sw * 0.8}"/>`;
      s += `<g fill="${F}">${O.polar(48, cx, cy, `<path d="${O.petal(R * 0.018, R * 0.075)}" transform="translate(0,${f(-R * 0.94)})"/>`, 3.75)}</g>`;
      s += `<circle cx="${cx}" cy="${cy}" r="${f(R * 1.02)}" fill="none" stroke="${S}" stroke-width="${sw * 0.9}"/>`;
    }
    return s + `</g>`;
  };

  // Lace mandala (outline only, very fine): for watermarks.
  O.laceMandala = function (cx, cy, R, stroke, sw) {
    let s = `<g fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round">`;
    for (let k = 0; k < 6; k++) {
      const r = R * (0.18 + k * 0.15), n = 8 + k * 8, h = R * (0.1 + 0.02 * k);
      s += O.polar(n, cx, cy, `<path d="${O.petal(h * 0.32, h)}" transform="translate(0,${f(-r)})"/>`, k % 2 ? 180 / n : 0);
      s += `<circle cx="${cx}" cy="${cy}" r="${f(r + h + 2)}"/>`;
    }
    return s + `</g>`;
  };

  // ---------- frames and dividers ----------
  // Ornamental corner: curling vine with paisley and leaves, drawn for the top-left corner at (x,y), size s.
  O.cornerFlourish = function (s, paint, sw) {
    const g = `<g fill="${paint}">` +
      `<path d="${O.paisley(s * 0.28)}" transform="translate(${f(s * 0.2)},${f(s * 0.2)}) rotate(135)"/>` +
      `<path d="${O.leaf(s * 0.05, s * 0.16, 2)}" transform="translate(${f(s * 0.36)},${f(s * 0.1)}) rotate(70)"/>` +
      `<path d="${O.leaf(s * 0.05, s * 0.16, -2)}" transform="translate(${f(s * 0.1)},${f(s * 0.36)}) rotate(200)"/>` +
      `<path d="${O.leaf(s * 0.04, s * 0.12, 2)}" transform="translate(${f(s * 0.56)},${f(s * 0.07)}) rotate(85)"/>` +
      `<path d="${O.leaf(s * 0.04, s * 0.12, -2)}" transform="translate(${f(s * 0.07)},${f(s * 0.56)}) rotate(185)"/>` +
      `<circle cx="${f(s * 0.72)}" cy="${f(s * 0.05)}" r="${f(s * 0.018)}"/><circle cx="${f(s * 0.05)}" cy="${f(s * 0.72)}" r="${f(s * 0.018)}"/>` +
      `<circle cx="${f(s * 0.25)}" cy="${f(s * 0.25)}" r="${f(s * 0.03)}" fill="none" stroke="${paint}" stroke-width="${sw}"/>` +
      `</g>` +
      `<g fill="none" stroke="${paint}" stroke-width="${sw}" stroke-linecap="round">` +
      `<path d="M${f(s * 0.02)},${f(s * 0.02)} C${f(s * 0.3)},${f(s * -0.02)} ${f(s * 0.55)},${f(s * 0.08)} ${f(s * 0.85)},${f(s * 0.02)}"/>` +
      `<path d="M${f(s * 0.02)},${f(s * 0.02)} C${f(-s * 0.02)},${f(s * 0.3)} ${f(s * 0.08)},${f(s * 0.55)} ${f(s * 0.02)},${f(s * 0.85)}"/>` +
      `<path d="M${f(s * 0.3)},${f(s * 0.06)} C${f(s * 0.42)},${f(s * 0.2)} ${f(s * 0.3)},${f(s * 0.3)} ${f(s * 0.22)},${f(s * 0.22)}"/>` +
      `</g>`;
    return g;
  };
  O.corners = function (x, y, w, h, s, paint, sw) {
    const c = O.cornerFlourish(s, paint, sw);
    return `<g transform="translate(${x},${y})">${c}</g>` +
      `<g transform="translate(${x + w},${y}) scale(-1,1)">${c}</g>` +
      `<g transform="translate(${x},${y + h}) scale(1,-1)">${c}</g>` +
      `<g transform="translate(${x + w},${y + h}) scale(-1,-1)">${c}</g>`;
  };
  // Double-rule frame with beads between the rules.
  O.frame = function (x, y, w, h, paint, o) {
    o = Object.assign({ gap: 14, sw: 3, sw2: 1.2, beads: true, r: 0 }, o || {});
    let s = `<g fill="none" stroke="${paint}">` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r}" stroke-width="${o.sw}"/>` +
      `<rect x="${x + o.gap}" y="${y + o.gap}" width="${w - 2 * o.gap}" height="${h - 2 * o.gap}" rx="${o.r}" stroke-width="${o.sw2}"/></g>`;
    if (o.beads) {
      const m = o.gap / 2; let b = '';
      const step = 18;
      for (let i = x + 40; i < x + w - 40; i += step) b += `<circle cx="${i}" cy="${y + m}" r="1.8"/><circle cx="${i}" cy="${y + h - m}" r="1.8"/>`;
      for (let j = y + 40; j < y + h - 40; j += step) b += `<circle cx="${x + m}" cy="${j}" r="1.8"/><circle cx="${x + w - m}" cy="${j}" r="1.8"/>`;
      s += `<g fill="${paint}">${b}</g>`;
    }
    return s;
  };
  // Ornamental divider centred at (cx,cy), width w.
  O.divider = function (cx, cy, w, paint, sw) {
    sw = sw || 1.6;
    const h = w / 2;
    return `<g fill="${paint}" stroke="none">` +
      `<path d="M${cx - h},${cy} C${cx - h * 0.6},${cy - 3} ${cx - h * 0.3},${cy - 3} ${cx - 26},${cy} C${cx - h * 0.3},${cy + 3} ${cx - h * 0.6},${cy + 3} ${cx - h},${cy}Z"/>` +
      `<path d="M${cx + h},${cy} C${cx + h * 0.6},${cy - 3} ${cx + h * 0.3},${cy - 3} ${cx + 26},${cy} C${cx + h * 0.3},${cy + 3} ${cx + h * 0.6},${cy + 3} ${cx + h},${cy}Z"/>` +
      `<path d="M${cx},${cy - 14} L${cx + 10},${cy} L${cx},${cy + 14} L${cx - 10},${cy}Z"/>` +
      `<circle cx="${cx - 18}" cy="${cy}" r="3"/><circle cx="${cx + 18}" cy="${cy}" r="3"/>` +
      `<path d="${O.leaf(5, 16)}" transform="translate(${cx - 30},${cy}) rotate(-60)"/><path d="${O.leaf(5, 16)}" transform="translate(${cx + 30},${cy}) rotate(60)"/>` +
      `<path d="${O.leaf(5, 16)}" transform="translate(${cx - 30},${cy}) rotate(-120)"/><path d="${O.leaf(5, 16)}" transform="translate(${cx + 30},${cy}) rotate(120)"/>` +
      `</g>`;
  };

  // ---------- marigold, garlands, toran ----------
  O.marigoldDefs = function (p) {
    return `<radialGradient id="${p}-mo"><stop offset="0" stop-color="#ffd25a"/><stop offset="0.55" stop-color="#ff9f1a"/><stop offset="1" stop-color="#d9620b"/></radialGradient>
    <radialGradient id="${p}-my"><stop offset="0" stop-color="#fff1a0"/><stop offset="0.55" stop-color="#ffcc2a"/><stop offset="1" stop-color="#e0a000"/></radialGradient>
    <radialGradient id="${p}-ml"><stop offset="0" stop-color="#8fbf4a"/><stop offset="1" stop-color="#3f6e1e"/></radialGradient>
    <filter id="${p}-msh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="1.5" dy="3" stdDeviation="2.2" flood-color="#3a1200" flood-opacity="0.45"/></filter>`;
  };
  // A ruffled marigold head (front view) at (cx,cy) radius r.
  O.marigold = function (cx, cy, r, p, yellow, seed) {
    const R = O.rng(seed || 1);
    const grad = `url(#${p}-${yellow ? 'my' : 'mo'})`;
    const dark = yellow ? '#c98a00' : '#b4470a';
    let s = `<g><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${grad}"/>`;
    for (let ring = 0; ring < 3; ring++) {
      const rr = r * (1 - ring * 0.28), n = 14 - ring * 3;
      for (let i = 0; i < n; i++) {
        const a = (360 / n) * i + R() * 14 + ring * 9;
        const w = rr * 0.22, h = rr * 0.42;
        s += `<path d="M0,0 C${f(w)},${f(-h * 0.2)} ${f(w * 1.1)},${f(-h * 0.8)} ${f(w * 0.4)},${f(-h)} Q0,${f(-h * 0.85)} ${f(-w * 0.4)},${f(-h)} C${f(-w * 1.1)},${f(-h * 0.8)} ${f(-w)},${f(-h * 0.2)} 0,0Z" ` +
          `transform="translate(${f(cx)},${f(cy)}) rotate(${f(a)}) translate(0,${f(-rr * 0.55)})" fill="${grad}" stroke="${dark}" stroke-width="0.6" stroke-opacity="0.55"/>`;
      }
    }
    s += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.16)}" fill="${dark}" opacity="0.7"/></g>`;
    return s;
  };
  // A garland strand hanging along a catenary from (x1,y1) to (x2,y2) with sag.
  O.garland = function (x1, y1, x2, y2, sag, r, p, seed, o) {
    o = Object.assign({ yellowEvery: 3, leaves: true }, o || {});
    const R = O.rng(seed || 5);
    const pts = [];
    const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.floor(L / (r * 1.45)));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + sag * 4 * t * (1 - t);
      pts.push([x, y]);
    }
    let s = `<g filter="url(#${p}-msh)">`;
    pts.forEach((q, i) => {
      if (o.leaves && i % 4 === 2) s += `<path d="${O.leaf(r * 0.35, r * 1.3, 3)}" transform="translate(${f(q[0])},${f(q[1])}) rotate(${f(150 + R() * 60)})" fill="url(#${p}-ml)"/>`;
      s += O.marigold(q[0], q[1], r * (0.92 + R() * 0.16), p, i % o.yellowEvery === 1, (seed || 5) * 31 + i);
    });
    return s + `</g>`;
  };
  // A vertical hanging string of marigolds ending in a tassel/bell.
  O.hangingString = function (x, y, len, r, p, seed, end) {
    const R = O.rng(seed || 9);
    let s = `<g filter="url(#${p}-msh)"><line x1="${x}" y1="${y}" x2="${x}" y2="${y + len}" stroke="#7a4a12" stroke-width="1.5"/>`;
    const n = Math.floor(len / (r * 1.6));
    for (let i = 0; i < n; i++) {
      const yy = y + r + i * r * 1.6;
      s += O.marigold(x + (R() - 0.5) * 2, yy, r * (0.9 + R() * 0.15), p, i % 2 === 1, (seed || 9) * 17 + i);
    }
    if (end === 'bell') s += O.bell(x, y + len + 4, r * 0.9);
    return s + `</g>`;
  };
  O.bell = function (x, y, s, paint) {
    paint = paint || '#d7a640';
    return `<g fill="${paint}" stroke="#6b4512" stroke-width="0.8">` +
      `<path d="M${f(x - s * 0.15)},${f(y)} h${f(s * 0.3)} v${f(s * 0.25)} h${f(-s * 0.3)}Z"/>` +
      `<path d="M${f(x)},${f(y + s * 0.2)} C${f(x + s * 0.55)},${f(y + s * 0.25)} ${f(x + s * 0.45)},${f(y + s * 0.9)} ${f(x + s * 0.7)},${f(y + s * 1.15)} L${f(x - s * 0.7)},${f(y + s * 1.15)} C${f(x - s * 0.45)},${f(y + s * 0.9)} ${f(x - s * 0.55)},${f(y + s * 0.25)} ${f(x)},${f(y + s * 0.2)}Z"/>` +
      `<circle cx="${f(x)}" cy="${f(y + s * 1.25)}" r="${f(s * 0.14)}"/></g>`;
  };

  // Mango-leaf toran: a row of hanging leaves across a top edge.
  O.mangoToran = function (x1, x2, y, n, p) {
    let s = `<g filter="url(#${p}-msh)"><path d="M${x1},${y} Q${(x1 + x2) / 2},${y + 18} ${x2},${y}" fill="none" stroke="#6b4a1a" stroke-width="3"/>`;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x1 + (x2 - x1) * t, yy = y + 18 * 4 * t * (1 - t) / 2;
      s += `<path d="${O.leaf(15, 78, i % 2 ? 4 : -4)}" transform="translate(${f(x)},${f(yy)}) rotate(180)" fill="url(#${p}-ml)" stroke="#2f5414" stroke-width="0.8"/>`;
      s += `<path d="M0,0 L0,70" transform="translate(${f(x)},${f(yy)})" stroke="#2f5414" stroke-width="0.8" opacity="0.6"/>`;
    }
    return s + `</g>`;
  };

  // ---------- painted flowers ----------
  O.flowerDefs = function (p, scheme) {
    const sc = Object.assign({
      rose: ['#fff0ef', '#f4b1bb', '#dc6f84', '#9c2f49'],
      peony: ['#fff7f4', '#f8c9cd', '#e8899a', '#b9506a'],
      leaf: ['#a9c48c', '#6b9152', '#36592c'],
      bud: ['#f6d8c2', '#e7a98a'],
    }, scheme || {});
    const rg = (id, c, fx) => `<radialGradient id="${p}-${id}" cx="50%" cy="85%" r="95%" fx="50%" fy="${fx || 95}%"><stop offset="0" stop-color="${c[0]}"/><stop offset="0.45" stop-color="${c[1]}"/><stop offset="0.8" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3] || c[2]}"/></radialGradient>`;
    return rg('rose', sc.rose) + rg('peony', sc.peony) +
      `<linearGradient id="${p}-leaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sc.leaf[0]}"/><stop offset="0.5" stop-color="${sc.leaf[1]}"/><stop offset="1" stop-color="${sc.leaf[2]}"/></linearGradient>` +
      `<radialGradient id="${p}-bud"><stop offset="0" stop-color="${sc.bud[0]}"/><stop offset="1" stop-color="${sc.bud[1]}"/></radialGradient>` +
      `<radialGradient id="${p}-ctr"><stop offset="0" stop-color="#fff3b0"/><stop offset="0.6" stop-color="#e8b84a"/><stop offset="1" stop-color="#b07a20"/></radialGradient>`;
  };
  // Open rose seen from above: spiral of petals.
  O.rose = function (cx, cy, r, p, seed, kind) {
    const R = O.rng(seed || 3);
    const grad = `url(#${p}-${kind || 'rose'})`;
    let s = `<g>`;
    const rings = [[7, 1.0], [6, 0.78], [5, 0.58], [4, 0.4], [3, 0.24]];
    rings.forEach(([n, k], ri) => {
      const off = R() * 60;
      for (let i = 0; i < n; i++) {
        const a = off + (360 / n) * i + (R() - 0.5) * 12;
        const w = r * k * 0.62, h = r * k * (1.0 + R() * 0.08);
        s += `<path d="M0,0 C${f(w * 1.1)},${f(-h * 0.15)} ${f(w * 1.05)},${f(-h * 0.95)} ${f(w * 0.2)},${f(-h * 1.0)} C${f(0)},${f(-h * 1.06)} ${f(-w * 0.2)},${f(-h * 0.97)} ${f(-w * 0.3)},${f(-h * 0.99)} C${f(-w * 1.05)},${f(-h * 0.92)} ${f(-w * 1.1)},${f(-h * 0.15)} 0,0Z" ` +
          `transform="translate(${f(cx)},${f(cy)}) rotate(${f(a)})" fill="${grad}" stroke="#8c2a40" stroke-width="0.9" stroke-opacity="${0.45 + ri * 0.08}"/>`;
      }
    });
    // tight centre swirl
    s += `<path d="M${f(cx - r * 0.12)},${f(cy)} C${f(cx - r * 0.12)},${f(cy - r * 0.14)} ${f(cx + r * 0.14)},${f(cy - r * 0.14)} ${f(cx + r * 0.12)},${f(cy + r * 0.02)} C${f(cx + r * 0.1)},${f(cy + r * 0.12)} ${f(cx - r * 0.04)},${f(cy + r * 0.12)} ${f(cx - r * 0.03)},${f(cy + r * 0.02)}" fill="none" stroke="#9e3f52" stroke-width="1.4" stroke-opacity="0.6"/>`;
    return s + `</g>`;
  };
  // Peony: big ruffled cup with many petals and a gold centre peeking.
  O.peony = function (cx, cy, r, p, seed) {
    const R = O.rng(seed || 4);
    const grad = `url(#${p}-peony)`;
    let s = `<g>`;
    for (let ring = 0; ring < 4; ring++) {
      const n = 9 - ring, k = 1 - ring * 0.2;
      for (let i = 0; i < n; i++) {
        const a = (360 / n) * i + R() * 30 + ring * 17;
        const w = r * k * 0.55, h = r * k;
        // ruffled top edge via 3 bumps
        const d = `M0,0 C${f(w * 1.2)},${f(-h * 0.2)} ${f(w * 1.1)},${f(-h * 0.8)} ${f(w * 0.6)},${f(-h * 0.95)} Q${f(w * 0.35)},${f(-h * 0.88)} ${f(w * 0.2)},${f(-h * 1.02)} Q0,${f(-h * 0.92)} ${f(-w * 0.2)},${f(-h * 1.0)} Q${f(-w * 0.4)},${f(-h * 0.9)} ${f(-w * 0.6)},${f(-h * 0.96)} C${f(-w * 1.1)},${f(-h * 0.8)} ${f(-w * 1.2)},${f(-h * 0.2)} 0,0Z`;
        s += `<path d="${d}" transform="translate(${f(cx)},${f(cy)}) rotate(${f(a)})" fill="${grad}" stroke="#9c3a52" stroke-width="0.8" stroke-opacity="0.5"/>`;
      }
    }
    for (let i = 0; i < 18; i++) { const a = R() * Math.PI * 2, d = R() * r * 0.14; s += `<circle cx="${f(cx + Math.cos(a) * d)}" cy="${f(cy + Math.sin(a) * d)}" r="${f(r * 0.03)}" fill="url(#${p}-ctr)"/>`; }
    return s + `</g>`;
  };
  // Leaf spray: n leaves along a curved stem from (x,y) at angle ang (deg), length L.
  O.leafSpray = function (x, y, ang, L, n, size, p, seed) {
    const R = O.rng(seed || 8);
    let s = `<g transform="translate(${x},${y}) rotate(${ang})">` +
      `<path d="M0,0 Q${f(L * 0.1)},${f(-L * 0.5)} 0,${f(-L)}" fill="none" stroke="#5d7d47" stroke-width="2"/>`;
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 0.5), yy = -L * t, side = i % 2 ? 1 : -1, sz = size * (1 - t * 0.45);
      s += `<path d="${O.leaf(sz * 0.36, sz, side * 3)}" transform="translate(${f(L * 0.06 * Math.sin(t * 3))},${f(yy)}) rotate(${f(side * (48 + R() * 14))})" fill="url(#${p}-leaf)" stroke="#3f6236" stroke-width="0.6" stroke-opacity="0.5"/>`;
      s += `<path d="M0,0 L0,${f(-sz * 0.9)}" transform="translate(${f(L * 0.06 * Math.sin(t * 3))},${f(yy)}) rotate(${f(side * (48 + R() * 14))})" stroke="#e8f0d8" stroke-width="0.8" opacity="0.6"/>`;
    }
    s += `<path d="${O.leaf(size * 0.3, size * 0.8)}" transform="translate(0,${f(-L)})" fill="url(#${p}-leaf)"/>`;
    return s + `</g>`;
  };
  O.bud = function (x, y, s, ang, p) {
    return `<g transform="translate(${x},${y}) rotate(${ang})"><path d="${O.petal(s * 0.42, s * 1.1, 0.5)}" fill="url(#${p}-bud)" stroke="#b06a55" stroke-width="0.6" stroke-opacity="0.4"/>` +
      `<path d="${O.leaf(s * 0.18, s * 0.6, 2)}" transform="rotate(-25)" fill="url(#${p}-leaf)"/><path d="${O.leaf(s * 0.18, s * 0.6, -2)}" transform="rotate(25)" fill="url(#${p}-leaf)"/></g>`;
  };
  // Small five-petal filler blossom.
  O.blossom = function (x, y, r, fill, ctr) {
    return `<g>${O.polar(5, x, y, `<ellipse cx="0" cy="${f(-r * 0.55)}" rx="${f(r * 0.38)}" ry="${f(r * 0.55)}" fill="${fill}"/>`)}<circle cx="${x}" cy="${y}" r="${f(r * 0.22)}" fill="${ctr || '#e2b24a'}"/></g>`;
  };

  // A full floral cluster (corner bouquet). Returns markup for a cluster anchored at (x,y), scale k, rotation rot.
  O.bouquet = function (x, y, k, rot, p, seed) {
    const R = O.rng(seed || 21);
    let s = `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})">`;
    // leaves behind
    for (let i = 0; i < 7; i++) s += O.leafSpray(-40 + R() * 80, 10 + R() * 30, -80 + i * 27 + R() * 10, 190 + R() * 90, 5, 58 + R() * 18, p, seed * 7 + i);
    // buds & fillers
    for (let i = 0; i < 4; i++) s += O.bud(-150 + R() * 300, -120 + R() * 120, 26 + R() * 10, -60 + R() * 120, p);
    for (let i = 0; i < 10; i++) s += O.blossom(-170 + R() * 340, -150 + R() * 230, 9 + R() * 6, '#fbe9e4', '#d9a640');
    // main flowers
    s += O.peony(-70, -10, 120, p, seed + 1);
    s += O.rose(85, 30, 88, p, seed + 2);
    s += O.rose(-10, 110, 64, p, seed + 3, 'peony');
    s += O.rose(150, -90, 52, p, seed + 4);
    return s + `</g>`;
  };

  // ---------- architecture ----------
  // Mughal cusped arch path (multifoil) for a box; returns closed path including the rectangle body.
  O.cuspedArch = function (x, y, w, h, spring, lobes) {
    lobes = lobes || 7;
    const cx = x + w / 2, top = y, sy = y + spring;
    // arch outline: polyline of cusps along an ogee-ish pointed curve
    const pts = [];
    const N = 120;
    for (let i = 0; i <= N; i++) {
      const t = i / N; // 0..1 from left spring to right spring
      const ang = Math.PI * (1 - t);
      // pointed arch: two arcs meeting at apex
      const xx = cx + Math.cos(ang) * (w / 2);
      const k = Math.sin(ang);
      let yy = sy - Math.pow(k, 0.85) * spring;
      // point the apex
      yy -= (1 - Math.abs(t - 0.5) * 2) ** 6 * spring * 0.12;
      // cusps
      const cusp = Math.abs(Math.sin(t * Math.PI * lobes)) * spring * 0.055;
      pts.push([xx, yy + cusp]);
    }
    let d = `M${x},${y + h} L${x},${sy} `;
    pts.forEach((q) => { d += `L${f(q[0])},${f(q[1])} `; });
    d += `L${x + w},${y + h} Z`;
    return d;
  };
  // Hanging Moroccan/Mughal lantern at (x,y) top, size s, with glow.
  O.lantern = function (x, y, s, paint, glowId, chain) {
    const c = chain || 0;
    let g = `<g>`;
    if (c) g += `<line x1="${x}" y1="${y - c}" x2="${x}" y2="${y}" stroke="${paint}" stroke-width="2" stroke-dasharray="5 3"/>`;
    g += `<g ${glowId ? `filter="url(#${glowId})"` : ''}><ellipse cx="${x}" cy="${y + s * 0.78}" rx="${s * 0.26}" ry="${s * 0.34}" fill="#ffd98a" opacity="0.95"/></g>`;
    g += `<g fill="none" stroke="${paint}" stroke-width="2.2" stroke-linejoin="round">` +
      `<path d="M${x},${y} L${x},${y + s * 0.12}"/>` +
      `<path d="M${x - s * 0.12},${y + s * 0.28} Q${x},${y + s * 0.06} ${x + s * 0.12},${y + s * 0.28}"/>` +
      `<path d="M${x - s * 0.3},${y + s * 0.42} L${x - s * 0.12},${y + s * 0.28} L${x + s * 0.12},${y + s * 0.28} L${x + s * 0.3},${y + s * 0.42}"/>` +
      `<path d="M${x - s * 0.3},${y + s * 0.42} C${x - s * 0.42},${y + s * 0.7} ${x - s * 0.36},${y + s * 1.0} ${x - s * 0.18},${y + s * 1.18} L${x + s * 0.18},${y + s * 1.18} C${x + s * 0.36},${y + s * 1.0} ${x + s * 0.42},${y + s * 0.7} ${x + s * 0.3},${y + s * 0.42} Z"/>` +
      `<path d="M${x},${y + s * 0.42} L${x},${y + s * 1.18} M${x - s * 0.18},${y + s * 0.45} C${x - s * 0.22},${y + s * 0.8} ${x - s * 0.2},${y + s * 1.0} ${x - s * 0.1},${y + s * 1.18} M${x + s * 0.18},${y + s * 0.45} C${x + s * 0.22},${y + s * 0.8} ${x + s * 0.2},${y + s * 1.0} ${x + s * 0.1},${y + s * 1.18}"/>` +
      `<path d="M${x - s * 0.35},${y + s * 0.78} L${x + s * 0.35},${y + s * 0.78}" stroke-width="1.2"/>` +
      `<path d="M${x - s * 0.18},${y + s * 1.18} L${x - s * 0.08},${y + s * 1.32} L${x + s * 0.08},${y + s * 1.32} L${x + s * 0.18},${y + s * 1.18}"/>` +
      `</g><g fill="${paint}"><path d="M${x},${y + s * 1.32} L${x + s * 0.05},${y + s * 1.5} L${x},${y + s * 1.62} L${x - s * 0.05},${y + s * 1.5}Z"/><circle cx="${x}" cy="${y + s * 0.12}" r="${s * 0.04}"/></g>`;
    return g + `</g>`;
  };
  // Jali lattice pattern definition (8-point star grid).
  O.jaliPattern = function (id, size, paint, sw) {
    const s = size, h = s / 2;
    return `<pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse">` +
      `<g fill="none" stroke="${paint}" stroke-width="${sw}">` +
      `<path d="M${h},0 L${s},${h} L${h},${s} L0,${h}Z"/><rect x="${s * 0.3}" y="${s * 0.3}" width="${s * 0.4}" height="${s * 0.4}" transform="rotate(45 ${h} ${h})"/>` +
      `<circle cx="${h}" cy="${h}" r="${s * 0.08}"/><circle cx="0" cy="0" r="${s * 0.12}"/><circle cx="${s}" cy="0" r="${s * 0.12}"/><circle cx="0" cy="${s}" r="${s * 0.12}"/><circle cx="${s}" cy="${s}" r="${s * 0.12}"/>` +
      `</g></pattern>`;
  };
  // Chhatri / palace dome silhouette skyline for a band from x0..x1 at baseline y.
  O.palaceSkyline = function (x0, x1, y, scale, fill) {
    const k = scale || 1;
    const dome = (cx, w, h) => `M${cx - w / 2},${y - h * 0.45} C${cx - w / 2},${y - h * 0.95} ${cx - w * 0.1},${y - h * 1.0} ${cx},${y - h * 1.22} C${cx + w * 0.1},${y - h * 1.0} ${cx + w / 2},${y - h * 0.95} ${cx + w / 2},${y - h * 0.45}Z` +
      `M${cx - 1.2},${y - h * 1.22} L${cx},${y - h * 1.36} L${cx + 1.2},${y - h * 1.22}Z`;
    const cx = (x0 + x1) / 2;
    let d = `M${x0},${y} L${x0},${y - 150 * k} L${x0 + 60 * k},${y - 150 * k} L${x0 + 60 * k},${y - 230 * k} L${x0 + 170 * k},${y - 230 * k} L${x0 + 170 * k},${y - 180 * k} ` +
      `L${cx - 150 * k},${y - 180 * k} L${cx - 150 * k},${y - 300 * k} L${cx + 150 * k},${y - 300 * k} L${cx + 150 * k},${y - 180 * k} ` +
      `L${x1 - 170 * k},${y - 180 * k} L${x1 - 170 * k},${y - 230 * k} L${x1 - 60 * k},${y - 230 * k} L${x1 - 60 * k},${y - 150 * k} L${x1},${y - 150 * k} L${x1},${y} Z`;
    d += dome(cx, 210 * k, 260 * k).replace(/\$y/g, '');
    // shift big dome up to sit on the central block
    const big = dome(cx, 230 * k, 250 * k);
    const sm = [x0 + 115 * k, x1 - 115 * k].map((c) => dome(c, 100 * k, 120 * k));
    const tiny = [x0 + 30 * k, x1 - 30 * k, cx - 120 * k, cx + 120 * k].map((c) => dome(c, 46 * k, 60 * k));
    return `<g fill="${fill}"><path d="${d}"/><g transform="translate(0,${-300 * k + 125 * k})"><path d="${big}"/></g>` +
      sm.map((q) => `<g transform="translate(0,${-230 * k + 55 * k})"><path d="${q}"/></g>`).join('') +
      tiny.map((q, i) => `<g transform="translate(0,${(i < 2 ? -150 * k : -300 * k) + 28 * k})"><path d="${q}"/></g>`).join('') + `</g>`;
  };

  // ---------- auspicious objects ----------
  O.kalash = function (cx, by, s, gold, p) {
    // pot body with neck, mango leaves and coconut
    let g = `<g>`;
    for (let i = -2; i <= 2; i++) g += `<path d="${O.leaf(s * 0.07, s * 0.36, i * 2)}" transform="translate(${cx + i * s * 0.05},${by - s * 0.66}) rotate(${i * 26})" fill="url(#${p}-ml)" stroke="#2f5414" stroke-width="0.6"/>`;
    g += `<ellipse cx="${cx}" cy="${by - s * 0.78}" rx="${s * 0.13}" ry="${s * 0.15}" fill="#8a5a2b"/>` +
      `<path d="M${cx - s * 0.1},${by - s * 0.88} Q${cx},${by - s * 0.98} ${cx + s * 0.1},${by - s * 0.88}" stroke="#5b3a18" stroke-width="2" fill="none"/>`;
    g += `<g fill="${gold}"><path d="M${cx - s * 0.17},${by - s * 0.64} h${s * 0.34} v${s * 0.07} h${-s * 0.34}Z"/>` +
      `<path d="M${cx - s * 0.12},${by - s * 0.57} C${cx - s * 0.12},${by - s * 0.5} ${cx - s * 0.36},${by - s * 0.46} ${cx - s * 0.36},${by - s * 0.26} C${cx - s * 0.36},${by - s * 0.06} ${cx - s * 0.18},${by - s * 0.02} ${cx - s * 0.14},${by} L${cx + s * 0.14},${by} C${cx + s * 0.18},${by - s * 0.02} ${cx + s * 0.36},${by - s * 0.06} ${cx + s * 0.36},${by - s * 0.26} C${cx + s * 0.36},${by - s * 0.46} ${cx + s * 0.12},${by - s * 0.5} ${cx + s * 0.12},${by - s * 0.57}Z"/>` +
      `<path d="M${cx - s * 0.2},${by} h${s * 0.4} v${s * 0.05} h${-s * 0.4}Z"/></g>`;
    // swastika-free decoration: a red band with dots and an Om-free mark (just a tilak dot)
    g += `<path d="M${cx - s * 0.33},${by - s * 0.32} Q${cx},${by - s * 0.24} ${cx + s * 0.33},${by - s * 0.32}" stroke="#a3121c" stroke-width="${s * 0.03}" fill="none"/>`;
    g += `<g fill="#a3121c">${[-0.2, -0.1, 0, 0.1, 0.2].map((t) => `<circle cx="${cx + t * s}" cy="${by - s * 0.2}" r="${s * 0.012}"/>`).join('')}</g>`;
    g += `<circle cx="${cx}" cy="${by - s * 0.42}" r="${s * 0.035}" fill="#a3121c"/>`;
    return g + `</g>`;
  };
  // Lotus (side view) at (cx,by), size s.
  O.lotus = function (cx, by, s, light, dark, line) {
    const pet = (ang, w, h, col) => `<path d="${O.lotusPetal(w, h)}" transform="translate(${cx},${by}) rotate(${ang})" fill="${col}" stroke="${line || 'none'}" stroke-width="1"/>`;
    return `<g>` + pet(-62, s * 0.13, s * 0.5, dark) + pet(62, s * 0.13, s * 0.5, dark) +
      pet(-38, s * 0.15, s * 0.62, light) + pet(38, s * 0.15, s * 0.62, light) +
      pet(-16, s * 0.16, s * 0.74, dark) + pet(16, s * 0.16, s * 0.74, dark) + pet(0, s * 0.17, s * 0.82, light) + `</g>`;
  };
  O.lotusPad = function (cx, cy, rx, fill, vein) {
    let s = `<path d="M${cx},${cy} L${cx + rx * 0.95},${cy - rx * 0.12} A${rx},${rx * 0.34} 0 1 1 ${cx + rx * 0.95},${cy + rx * 0.02} Z" fill="${fill}"/>`;
    for (let i = 0; i < 9; i++) { const a = Math.PI * 2 * i / 9 + 0.3; s += `<line x1="${cx}" y1="${cy}" x2="${f(cx + Math.cos(a) * rx * 0.9)}" y2="${f(cy + Math.sin(a) * rx * 0.3)}" stroke="${vein}" stroke-width="1"/>`; }
    return s;
  };
  // Crescent moon + star scatter.
  O.stars = function (box, n, paint, seed, rmax) {
    const R = O.rng(seed || 2);
    let s = `<g fill="${paint}">`;
    for (let i = 0; i < n; i++) {
      const x = box.x + R() * box.w, y = box.y + R() * box.h, r = (0.4 + R()) * (rmax || 3);
      if (R() < 0.25) s += `<path d="M${f(x)},${f(y - r * 2.4)} Q${f(x)},${f(y)} ${f(x + r * 2.4)},${f(y)} Q${f(x)},${f(y)} ${f(x)},${f(y + r * 2.4)} Q${f(x)},${f(y)} ${f(x - r * 2.4)},${f(y)} Q${f(x)},${f(y)} ${f(x)},${f(y - r * 2.4)}Z"/>`;
      else s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.5)}" opacity="${f(0.4 + R() * 0.6)}"/>`;
    }
    return s + `</g>`;
  };
  O.paisleyBorder = function (x0, x1, y, size, paint, flip) {
    let s = `<g fill="${paint}">`;
    const n = Math.floor((x1 - x0) / (size * 1.25));
    const step = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + step * (i + 0.5);
      s += `<path d="${O.paisley(size * 0.55)}" transform="translate(${f(x)},${y}) rotate(${flip ? 180 : 0}) rotate(${i % 2 ? 20 : -20})"/>`;
      s += `<circle cx="${f(x + step / 2)}" cy="${y + (flip ? 10 : -10)}" r="2.6"/>`;
    }
    return s + `</g>`;
  };

  global.Orn = O;
})(window);

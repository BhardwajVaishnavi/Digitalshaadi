/* kasavu.js: the one hand behind D12 Kasavu & Cross, loaded by wedding.html and engagement.html (window.KC).
 * The bride's kasavu (a handloom cloth with a plain flat zari kara) and the Nasrani cross on a lotus, each drawn once
 * and placed by translation only. Deterministic: every random choice is Craft.rng(seed), and every layer passes its own
 * id prefix (several layer SVGs share one document).
 *
 *   KC.paper(seed, strength)            the sheet for #bg: #f4efe2 with a cotton-paper tooth, clipped to the sheet
 *   KC.kasavu(p, {ty, from, to, edge, seed, body})
 *                                       the cloth in its own coordinates (0 = top of the kara band: upper zari line
 *                                       -11..-8, band 0..44, lower line 52..55), moved down by ty and cut to cloth y
 *                                       from..to; `edge` ('top' | 'bottom') is the finished edge lying on the card, drawn
 *                                       as cloth: a 1.25 px edge line, a 5 px turned hem and its fold line; `body` is
 *                                       the cloth's colour (default KC.C.woven; the Manasammatham's is sandal)
 *   KC.emblem(p, {x, y, seed})          the Nasrani cross on its lotus: one 4 px zari line, 110 px tall, its top at (x, y)
 *   KC.divider(p, seed)                 inline SVG for the divider element: a 3 x 120 px zari rule with grain
 *
 * The emblem was constructed, then frozen as path data (finisher, round 1). The cross is drawn as a pen draws it: the
 * shaft and the arms are single strokes, and each of the three ends is one three-lobed loop (lobes of 4.6 px radius on
 * the line's centre, so every bud keeps a counter of about 5 px at 1x). It stands in an open five-petal lotus, petals
 * laid back to front with their hidden lines removed: the outer pair low and turning up at the tips, the inner pair
 * rising at about 31 degrees on either side of the cross's foot, and a drop-shaped front petal that stops below the
 * foot and hides the other petals' bases. The front petal is drawn last as one loop from the lotus foot, and the pen
 * runs 2 px on past its start there. Coordinates: x from -33 to 33 around the axis, y 0 (head of the cross) to 110.
 */
(function (g) {
  const C = g.Craft;
  const KC = { W: 1080, H: 1920, cx: 540 };
  const hex2 = (n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, '0');
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => hex2(v + (B[i] - v) * t)).join(''); };
  KC.mix = mix;
  KC.C = { paper: '#f4efe2', ink: '#3b3326', zari: '#b8913a', cloth: '#efe8d8', shade: '#e6decb', sandal: '#e9d5c3', deep: '#8e6a2e' };
  // The cloth as it is woven: the slate's cloth #efe8d8 and its shade side #e6decb, one thread to two, which the eye
  // (and a phone) reads as one tone: #e9e1cf, about 4 L* under the printed paper, so the strip reads as a second
  // material laid on the card and not as a tint of it.
  KC.C.woven = mix(KC.C.cloth, KC.C.shade, 2 / 3);
  // one grain for every piece of zari (the kara and its lines, the cross, the divider): 4%
  KC.GRAIN = 0.04;
  const f = (n) => +(+n).toFixed(2);
  const rgb01 = (hex) => rgb(hex).map((v) => +(v / 255).toFixed(5));
  const q = (n) => +(+n).toFixed(5);
  // a tinted alpha ramp for a noise channel: alpha = a * noise - b
  const ramp = (hex, a, b) => { const [r, gg, bb] = rgb01(hex); return `0 0 0 0 ${r} 0 0 0 0 ${gg} 0 0 0 0 ${bb} 0 0 0 ${q(a)} ${q(-b)}`; };

  // ------------------------------------------------------------------ paper
  // Cotton-paper tooth, fibre and a faint mottle, tinted, merged over the sheet and clipped to it
  // (feComposite in SourceAlpha), so tools/export-layers.cjs never finds paper noise in another layer.
  const toothFX = (seed, tint, s, mottle) =>
    `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="${seed}" result="n"/>` +
    `<feColorMatrix in="n" type="matrix" values="${ramp(tint, s * 1.6, s * 0.55)}" result="tooth"/>` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="2" seed="${seed + 7}" result="fb"/>` +
    `<feColorMatrix in="fb" type="matrix" values="${ramp(tint, s * 6, s * 4.3)}" result="fibre"/>` +
    (mottle ? `<feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="3" seed="${seed + 13}" result="mo"/>` +
      `<feColorMatrix in="mo" type="matrix" values="${ramp(tint, s * 0.8, s * 0.3)}" result="mottle"/>` : '') +
    `<feMerge result="sheet"><feMergeNode in="SourceGraphic"/>${mottle ? '<feMergeNode in="mottle"/>' : ''}` +
    `<feMergeNode in="fibre"/><feMergeNode in="tooth"/></feMerge>` +
    `<feComposite in="sheet" in2="SourceAlpha" operator="in"/>`;
  KC.PAPER_SEED = 31; KC.PAPER_TINT = '#4a3a26'; KC.PAPER_TOOTH = 0.04;
  KC.paper = (seed = KC.PAPER_SEED, strength = KC.PAPER_TOOTH) =>
    `<defs><filter id="bg-paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
    `${toothFX(seed, KC.PAPER_TINT, strength, true)}</filter></defs>` +
    `<rect width="${KC.W}" height="${KC.H}" fill="${KC.C.paper}" filter="url(#bg-paper)"/>`;

  // ------------------------------------------------------------------ the kasavu
  // The weave: the weft (horizontal) and warp (vertical) threads as long, thin, anisotropic noise, so the cloth's
  // surface varies along each thread as handloom cotton does: each thread a little darker or a little lighter than the
  // cloth (the cloth keeps its own colour on average), about 2.5% on average, at the slate's 3% ceiling, and never a
  // grid; the cloth carries more texture than the paper. The kara takes the same weft noise (same seed, same user
  // space) at its own, quieter strength, so its threads run on across the zari without becoming a sheen.
  KC.WEAVE = { weft: '0.0045 0.42', warp: '0.42 0.006', k: 0.05, kara: 0.0264 };
  // from one noise channel: a dark thread where the noise is high, a light one where it is low
  const threadFX = (freq, seed, dark, light, k, res) =>
    `<feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seed}" result="${res}n"/>` +
    `<feColorMatrix in="${res}n" type="matrix" values="${ramp(dark, k * 2.6, k * 1.3)}" result="${res}d"/>` +
    (light ? `<feColorMatrix in="${res}n" type="matrix" values="${ramp(light, -k * 2.6, -k * 1.3)}" result="${res}l"/>` : '');
  const threadNodes = (res, light) => `<feMergeNode in="${res}d"/>` + (light ? `<feMergeNode in="${res}l"/>` : '');

  KC.kasavu = (p, { ty = 0, from, to, edge = 'top', seed = 127, body = KC.C.woven } = {}) => {
    const rnd = C.rng(seed);
    const W = KC.W, k = KC.WEAVE.k;
    const clothF = `<filter id="${p}cloth" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      threadFX(KC.WEAVE.weft, seed, KC.C.ink, '#fdfaf2', k, 'wf') + threadFX(KC.WEAVE.warp, seed + 3, KC.C.ink, '#fdfaf2', k * 0.6, 'wp') +
      `<feMerge result="m"><feMergeNode in="SourceGraphic"/>${threadNodes('wp', true)}${threadNodes('wf', true)}</feMerge>` +
      `<feComposite in="m" in2="SourceAlpha" operator="in"/></filter>`;
    // the kara: the same weft over the zari in a darker gold, then 4% grain knocked out of it
    const gs = KC.GRAIN, kk = KC.WEAVE.kara;
    const karaF = `<filter id="${p}kara" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      threadFX(KC.WEAVE.weft, seed, '#6e5220', '#d9bd7c', kk, 'wf') +
      `<feMerge result="m"><feMergeNode in="SourceGraphic"/>${threadNodes('wf', true)}</feMerge>` +
      `<feComposite in="m" in2="SourceAlpha" operator="in" result="woven"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="${seed + 11}" result="gn"/>` +
      `<feColorMatrix in="gn" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${q(gs * 2.2)} ${q(-gs * 0.9)}" result="speck"/>` +
      `<feComposite in="speck" in2="SourceAlpha" operator="in" result="speckIn"/>` +
      `<feComposite in="woven" in2="speckIn" operator="out"/></filter>`;
    const clip = `<clipPath id="${p}clip"><rect x="0" y="${f(from)}" width="${W}" height="${f(to - from)}"/></clipPath>`;
    // slubs: a few thicker lengths in the weft, each a long thin lens, 3-4.5% darker than the cloth
    // (always the whole cloth's set, in cloth coordinates, then cut by the clip: the head slice is the same cloth)
    let slubs = '';
    for (let i = 0; i < 24; i++) {
      const y = -179 + rnd() * 261, x0 = rnd() * (W + 200) - 200, len = 70 + rnd() * 300, w = 0.55 + rnd() * 0.45, a = 0.03 + rnd() * 0.016;
      const xm = x0 + len / 2, x1 = x0 + len;
      slubs += `<path d="M${f(x0)} ${f(y)}Q${f(xm)} ${f(y - w * 2)} ${f(x1)} ${f(y)}Q${f(xm)} ${f(y + w * 2)} ${f(x0)} ${f(y)}Z" fill="${KC.C.ink}" fill-opacity="${f(a)}"/>`;
    }
    const kara = `<rect x="0" y="-11" width="${W}" height="3" fill="${KC.C.zari}"/>` +
      `<rect x="0" y="0" width="${W}" height="44" fill="${KC.C.zari}"/>` +
      `<rect x="0" y="52" width="${W}" height="3" fill="${KC.C.zari}"/>`;
    // the finished edge lying on the card, drawn as cloth: the edge itself (1.25 px, the cloth's own shade), the turned
    // hem (5 px, a double layer, lighter, its weave quieter) and the hem's fold line (1 px) where the cloth goes single
    const edgeTone = mix(body, KC.C.ink, 0.075), hemTone = mix(body, '#fbf8f0', 0.6);
    const at = (d, h) => (edge === 'top' ? from + d : to - d - h);
    const hem = `<rect x="0" y="${f(at(0, 1.25))}" width="${W}" height="1.25" fill="${edgeTone}"/>` +
      `<rect x="0" y="${f(at(1.25, 5))}" width="${W}" height="5" fill="${hemTone}" fill-opacity="0.55"/>` +
      `<rect x="0" y="${f(at(6.25, 1))}" width="${W}" height="1" fill="${edgeTone}" fill-opacity="0.45"/>`;
    return `<defs>${clothF}${karaF}${clip}</defs><g transform="translate(0 ${f(ty)})">` +
      `<g clip-path="url(#${p}clip)"><rect x="0" y="${f(from)}" width="${W}" height="${f(to - from)}" fill="${body}" filter="url(#${p}cloth)"/>` +
      `${slubs}${hem}<g filter="url(#${p}kara)">${kara}</g></g></g>`;
  };

  // ------------------------------------------------------------------ the cross on the lotus
  const EMBLEM_D = 'M0 15.7L0 74M-16 34L16 34M0 15.7L0.5 16.3L1.1 16.8L2.2 17.3L3.4 17.6L4.2 17.6L4.9 17.4L6 16.9L6.7 16.5L7.2 15.9L7.7 15.3L8 14.6L8.2 13.8L8.3 13L8.2 12.2L8 11.5L7.7 10.7L7.3 10.1L6.7 9.5L6.1 9.1L5.4 8.7L4.2 8.4L4.6 7.3L4.6 6.1L4.3 4.9L3.7 3.9L2.9 3L2.3 2.6L1.2 2.2L0 2L-0.8 2.1L-1.9 2.4L-2.9 3L-3.7 3.9L-4.3 4.9L-4.6 6.1L-4.6 7.3L-4.2 8.4L-5 8.6L-5.7 8.9L-6.4 9.3L-7 9.8L-7.5 10.4L-7.9 11.1L-8.2 12.2L-8.3 13L-8.1 14.2L-7.8 14.9L-7.5 15.6L-6.7 16.5L-6 16.9L-5.3 17.3L-4.5 17.5L-3.8 17.6L-2.6 17.4L-1.8 17.2L-1.1 16.8L-0.5 16.3L0 15.7M-16 34L-15.2 33.2L-14.7 32.5L-14.4 31.8L-14.2 30.6L-14.2 29.8L-14.3 29.1L-14.8 28L-15.3 27.3L-15.8 26.8L-16.5 26.3L-17.2 26L-17.9 25.8L-18.7 25.7L-19.5 25.8L-20.3 26L-21 26.3L-21.6 26.7L-22.2 27.3L-22.7 27.9L-23 28.6L-23.3 29.8L-24.5 29.4L-25.6 29.4L-26.8 29.7L-27.8 30.3L-28.4 30.8L-29.1 31.7L-29.6 32.8L-29.7 34L-29.7 34.8L-29.3 35.9L-28.7 36.9L-27.8 37.7L-26.8 38.3L-25.6 38.6L-24.5 38.6L-23.3 38.2L-23.2 39L-22.9 39.7L-22.5 40.4L-21.9 41L-21.3 41.5L-20.6 41.9L-19.9 42.1L-18.7 42.3L-17.6 42.1L-16.8 41.8L-16.1 41.5L-15.3 40.7L-14.8 40L-14.5 39.3L-14.2 38.5L-14.2 37.8L-14.2 37L-14.4 36.2L-14.9 35.1L-15.4 34.5L-16 34M16 34L15.2 34.8L14.7 35.5L14.4 36.2L14.2 37.4L14.2 38.2L14.3 38.9L14.8 40L15.3 40.7L15.8 41.2L16.5 41.7L17.2 42L17.9 42.2L18.7 42.3L19.5 42.2L20.3 42L21 41.7L21.6 41.3L22.2 40.7L22.7 40.1L23 39.4L23.3 38.2L24.5 38.6L25.6 38.6L26.8 38.3L27.8 37.7L28.4 37.2L29.1 36.3L29.6 35.2L29.7 34L29.7 33.2L29.3 32.1L28.7 31.1L27.8 30.3L26.8 29.7L25.6 29.4L24.5 29.4L23.3 29.8L23.2 29L22.9 28.3L22.5 27.6L21.9 27L21.3 26.5L20.6 26.1L19.9 25.9L18.7 25.7L17.6 25.9L16.8 26.2L16.1 26.5L15.5 27.1L15 27.7L14.6 28.3L14.3 29.1L14.2 30.2L14.2 31L14.4 31.8L14.9 32.9L15.4 33.5L16 34M-6 103L-9.9 101.1L-13.5 99.2L-17.1 97.1L-20.7 94.8L-24.2 92.4L-27.5 89.9L-30.6 87.3L-33 85L-32.5 87.7L-31.6 91L-30.7 93.3L-29.4 95.9L-28.3 97.7L-26.6 99.8L-24.8 101.6L-22.9 103.1L-20.9 104.2L-18.8 105L-16.7 105.5L-15.7 105.7L-14.2 105.8L-12.2 105.6L-10.7 105.4L-9.8 105.1L-8.4 104.5L-7.6 104.1L-6 103M6 103L7.6 104.1L8.4 104.5L9.8 105.1L10.7 105.4L12.2 105.6L14.2 105.8L15.7 105.7L16.7 105.5L18.8 105L20.9 104.2L22.9 103.1L24.8 101.6L26.6 99.8L28.3 97.7L29.4 95.9L30.7 93.3L31.6 91L32.5 87.7L33 85L30.6 87.3L27.5 89.9L24.2 92.4L20.7 94.8L17.1 97.1L13.5 99.2L9.9 101.1L6 103M-5.6 100.6L-7.1 99.4L-9.1 97.6L-10.5 96.2L-12.2 94.3L-13.5 92.7L-15.1 90.6L-16.6 88.3L-18 86L-20.1 81.9L-21.1 79.4L-22.1 77L-22.9 74.6L-23.6 72.2L-24.1 69.8L-24.5 67.5L-23.1 68.5L-21.1 70L-18.3 72.5L-15.6 75.3L-13.1 78.4L-10.8 81.6L-8.7 85.1L-6.9 88.7L-5.6 91.8M5.6 91.8L6.9 88.7L8.7 85.1L10.8 81.6L13.1 78.4L15.6 75.3L18.3 72.5L21.1 70L23.1 68.5L24.5 67.5L24.1 69.8L23.6 72.2L22.9 74.6L22.1 77L21.1 79.4L20.1 81.9L18 86L16.6 88.3L15.1 90.6L13.5 92.7L12.2 94.3L10.5 96.2L9.1 97.6L7.1 99.4L5.6 100.6M0 108.5L-1.2 107.4L-2.6 105.9L-3.7 104.4L-4.6 102.8L-5.2 101.5L-5.7 99.8L-6 98.1L-6.1 96.3L-6 94.6L-5.7 92.8L-5.3 91L-4.5 88.9L-3.7 87.2L-2.7 85.5L-1.6 83.9L0 82L1.6 83.9L2.7 85.5L3.9 87.6L4.7 89.3L5.4 91.5L5.8 93.2L6.1 95.4L6.1 97.2L5.9 99L5.4 100.7L4.8 102.3L4 104L2.9 105.6L1.9 106.7L0.8 107.8L-1.5 109.8';
  KC.emblem = (p, { x = KC.cx, y = 150, seed = 12 } = {}) =>
    `<defs>${C.defs({ prefix: p, ink: { seed, scale: 0.7, freq: 0.03 }, grain: { seed: seed + 1, strength: KC.GRAIN } })}</defs>` +
    `<g transform="translate(${f(x)} ${f(y)})" filter="url(#${p}grain)"><path d="${EMBLEM_D}" fill="none" stroke="${KC.C.zari}" ` +
    `stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#${p}ink)"/></g>`;

  // ------------------------------------------------------------------ the divider
  KC.divider = (p, seed = 41) =>
    `<svg width="120" height="3" viewBox="0 0 120 3" style="display:block;margin:0 auto" aria-hidden="true">` +
    `<defs>${C.defs({ prefix: p, grain: { seed, strength: KC.GRAIN } })}</defs>` +
    `<rect width="120" height="3" fill="${KC.C.zari}" filter="url(#${p}grain)"/></svg>`;

  g.KC = KC;
})(window);

/* godhuli.js: the shared hand of D18 Godhuli Bela (wedding.html and save-the-date.html).
 *
 * Nothing of the painting is drawn here. The cows, the star-flowers, the rosette row and the vine border are the
 * painter's own, from the Met's "Pichhwai for the Festival of Cows" (India, Deccan, Aurangabad (?), late 18th
 * century; 2003.177, Open Access CC0), prepared as two crops in assets/ with one levels move and nothing else.
 * What this script draws is the card's own: the pichhwai-indigo ground with its grain, and the one gold rule.
 * Deterministic: no Math.random, no clock. The grain is a seeded feTurbulence.
 *
 *   GB.P                                  the palette (ground, creams, gold, ochre, the painting's silver)
 *   GB.ground(svg, {seed, strength})      fills the #bg layer: #1f2a44 with a fine grain, matched at card scale to
 *                                         the painting's own ground (high-pass std about 2 levels), so the herd's
 *                                         ground and the card's ground meet without an edge
 *   GB.plate(layer, {src, top, alt})      a museum crop as an <img> across the card's full width, its top at `top`
 *                                         px (its height follows from its own aspect ratio; never enlarged beyond
 *                                         the source: the herd is 1840 px of source shown at 1080)
 *   GB.rule(el)                           the one rule: 360 x 3 px of flat gold #c99b4f, centred in its .tx divider
 *   GB.ready()                            resolves when the fonts are in and every plate has decoded
 */
(function (global) {
  const GB = {};
  GB.P = { ground: '#1f2a44', cream: '#f0e4c7', soft: '#e8e1d0', gold: '#c99b4f', ochre: '#b58a55', silver: '#8e9095' };
  const W = 1080, H = 1920;
  const plates = [];

  // Grain: grey fractal noise added around the ground colour (arithmetic composite: ground + k * (noise - 0.5)).
  // Luminance only, like the cloth's own speckle; fine enough (base frequency 0.9 per px) to be felt, not seen.
  GB.ground = function (svg, o = {}) {
    const seed = o.seed == null ? 131 : o.seed;
    const k = o.strength == null ? 0.12 : o.strength;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML =
      `<defs><filter id="bg-grain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="0.333 0.333 0.333 0 0  0.333 0.333 0.333 0 0  0.333 0.333 0.333 0 0  0 0 0 0 1" result="g"/>` +
      `<feComposite in="SourceGraphic" in2="g" operator="arithmetic" k1="0" k2="1" k3="${k}" k4="${(-k / 2).toFixed(4)}" result="s"/>` +
      // keep the grain inside the ground's own alpha: the arithmetic step adds k/2 to alpha too, so without this a
      // hidden ground (the film's layer export hides it while it shoots each text line) would still paint a 6% veil
      `<feComposite in="s" in2="SourceGraphic" operator="in"/>` +
      `</filter></defs>` +
      `<rect width="${W}" height="${H}" fill="${GB.P.ground}" filter="url(#bg-grain)"/>`;
  };

  GB.plate = function (layer, o) {
    const img = new Image();
    img.decoding = 'sync';
    img.alt = o.alt || '';
    img.src = o.src;
    img.style.cssText = `position:absolute;left:0;top:${o.top}px;width:${W}px;height:auto;display:block`;
    layer.appendChild(img);
    plates.push(img);
    return img;
  };

  GB.rule = function (el, o = {}) {
    const w = o.width || 360, t = o.thickness || 3;
    el.style.left = `${(W - w) / 2}px`;
    el.style.right = `${(W - w) / 2}px`;
    el.style.height = `${t}px`;
    el.style.background = o.color || GB.P.gold;
    el.setAttribute('aria-hidden', 'true');
  };

  GB.ready = function () {
    const decoded = plates.map((img) => (img.decode ? img.decode().catch(() => null) : null));
    return Promise.all([document.fonts.ready, ...decoded]).then(() => true);
  };

  global.GB = GB;
})(window);

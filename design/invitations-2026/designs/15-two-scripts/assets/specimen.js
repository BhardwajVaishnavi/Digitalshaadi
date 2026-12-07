/* Two Scripts: the shared hand of the pair (wedding and engagement).
 * A two-plate type-specimen proof on uncoated white stock: pine ink is the text plate, terracotta the second plate
 * (the ruled bands and the registration targets). Needs studio/lib/craft.js loaded first. Nothing here is random:
 * every card renders identically every time and in every frame of the film.
 *
 *   TS.paper(color, seed)            #bg content: the sheet, with a 1% tooth clipped to the sheet itself
 *   TS.plate({bands, rules})         #plate content: the terracotta rules and the four registration targets, the whole
 *                                    plate misregistered by TS.MISREG (Craft.misregister); each target is also printed
 *                                    by the pine plate, 1 px up and left of the terracotta one, as a real
 *                                    registration mark is printed by every plate
 *        bands: [[y0, y1], ...]      a rule every 48 px from y0 to y1 (inclusive), across the measure
 *        rules: [y, ...]             single rules on y = 48k: a specimen word's baseline and its top line 96 px above
 *                                    (the line its tallest marks reach), a band's edges, the wedding's closing rule
 *   TS.set(card)                     puts every .tx on its baseline (data-base), aligns the ink of each data-ink line on
 *                                    x 90, and sets a data-follows line after the element it names; returns a promise
 *
 * The grid: twelve 31 px columns with 48 px gutters inside 90 px margins (measure x 90–990), an 8 px baseline unit,
 * and a rule on every sixth baseline (y = 48k). One stroke weight for everything drawn: 3 px.
 */
(function (g) {
  const C = g.Craft;
  const TS = {};
  TS.W = 1080; TS.H = 1920;
  TS.INK = { pine: '#1b4a3c', terracotta: '#c4572a' };
  TS.LW = 3;                                  // the one stroke weight: rules, circles and crosses
  TS.PITCH = 48;                              // a rule on every sixth 8 px baseline
  TS.X0 = 90; TS.X1 = 990;                    // the measure (900 px): the Malayalam word, the longest, fills it
  TS.TARGETS = [[54, 96], [1026, 96], [54, 1824], [1026, 1824]];   // 36 px outside the corners of the 900 × 1656 type area
  // The terracotta plate lands half a pixel right of and below the pine plate. Half a pixel keeps every rule and cross
  // on whole pixels (crisp 3 px lines), and puts each rule one pixel under the feet of the letters standing on it,
  // where the two inks overprint.
  TS.MISREG = { dx: 0.5, dy: 0.5 };

  const f = (n) => +(+n).toFixed(2);

  // The sheet: the paper colour with a faint tooth (about 1%), clipped to the sheet's own alpha so that a layer cut for
  // the film carries the paper once.
  TS.paper = (color, seed = 15) => {
    const t = [0x3a, 0x48, 0x42].map((v) => +(v / 255).toFixed(4));   // a cool grey-green tooth for a cool white stock
    const m = (a, k, s) => `0 0 0 0 ${t[0]} 0 0 0 0 ${t[1]} 0 0 0 0 ${t[2]} 0 0 0 ${f(s * a)} ${f(-s * k)}`;
    const s = 0.035;
    return `<defs><filter id="bg-paper" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="${seed}" result="n"/>` +
      `<feColorMatrix in="n" type="matrix" values="${m(1.6, 0.55, s)}" result="tooth"/>` +
      `<feTurbulence type="fractalNoise" baseFrequency="0.007" numOctaves="3" seed="${seed + 13}" result="mo"/>` +
      `<feColorMatrix in="mo" type="matrix" values="${m(0.8, 0.3, s)}" result="mottle"/>` +
      `<feMerge result="sheet"><feMergeNode in="SourceGraphic"/><feMergeNode in="mottle"/><feMergeNode in="tooth"/></feMerge>` +
      `<feComposite in="sheet" in2="SourceAlpha" operator="in"/></filter></defs>` +
      `<rect width="${TS.W}" height="${TS.H}" fill="${color}" filter="url(#bg-paper)"/>`;
  };

  // One rule: a 3 px bar centred on y across the measure (a rect, so its ends are square and its edges exact).
  TS.rule = (y, x0 = TS.X0, x1 = TS.X1) => `<rect x="${f(x0)}" y="${f(y - TS.LW / 2)}" width="${f(x1 - x0)}" height="${TS.LW}"/>`;
  TS.ruleYs = (bands = [], rules = []) => {
    const ys = new Set(rules);
    for (const [a, b] of bands) for (let y = a; y <= b; y += TS.PITCH) ys.add(y);
    return [...ys].sort((p, q) => p - q);
  };
  // A registration target: a 32 px circle crossed by two 48 px lines, all 3 px.
  TS.target = (cx, cy) => {
    const h = TS.LW / 2;
    return `<circle cx="${cx}" cy="${cy}" r="16" fill="none" stroke="currentColor" stroke-width="${TS.LW}"/>` +
      `<rect x="${cx - 24}" y="${f(cy - h)}" width="48" height="${TS.LW}"/>` +
      `<rect x="${f(cx - h)}" y="${cy - 24}" width="${TS.LW}" height="48"/>`;
  };
  // The pine plate's copy of each target sits 1 px left of and 1 px above the terracotta copy (so -0.5 / -0.5 px from the
  // nominal centre), which keeps both copies' 3 px arms on whole pixels; it overprints (multiply) as the type does, so
  // each corner shows the two plates nearly in register: a dark core with a 1 px edge of each ink.
  TS.PINE_TARGET = { dx: TS.MISREG.dx - 1, dy: TS.MISREG.dy - 1 };
  TS.plate = ({ bands = [], rules = [] } = {}) => {
    const targets = TS.TARGETS.map(([x, y]) => TS.target(x, y)).join('');
    const body = TS.ruleYs(bands, rules).map((y) => TS.rule(y)).join('') + targets;
    return `<g fill="${TS.INK.terracotta}" color="${TS.INK.terracotta}">${C.misregister(body, TS.MISREG.dx, TS.MISREG.dy)}</g>` +
      `<g fill="${TS.INK.pine}" color="${TS.INK.pine}" style="mix-blend-mode:multiply">` +
      `${C.misregister(targets, TS.PINE_TARGET.dx, TS.PINE_TARGET.dy)}</g>`;
  };

  // ---------------------------------------------------------------- setting the type on the grid
  const fontOf = (el) => {
    const cs = getComputedStyle(el);
    return `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  };
  // The distance from an element's top edge to its first baseline: an empty inline-block's bottom sits on the baseline.
  const baselineOffset = (el) => {
    const probe = document.createElement('span');
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    el.insertBefore(probe, el.firstChild);
    const off = probe.getBoundingClientRect().bottom - el.getBoundingClientRect().top;
    probe.remove();
    return off;
  };
  let ctx = null;
  const measure = (el, text) => {
    ctx = ctx || document.createElement('canvas').getContext('2d');
    ctx.font = fontOf(el);
    return ctx.measureText(text);
  };
  TS.set = async (card) => {
    const els = [...card.querySelectorAll('.tx')];
    await Promise.all(els.map((el) => document.fonts.load(fontOf(el), el.textContent.trim() || 'a')));
    await document.fonts.ready;
    for (const el of els) {
      if (el.dataset.base == null) continue;
      el.style.top = '0px';
      el.style.top = `${f(+el.dataset.base - baselineOffset(el))}px`;
    }
    // Optical left edge: pull a line left by its side bearing, so its first stroke stands on the column edge. A block of
    // several lines (the colophon) is pulled by its smallest bearing, so no line's ink crosses the column edge.
    for (const el of els.filter((e) => e.hasAttribute('data-ink'))) {
      const x = parseFloat(getComputedStyle(el).left);
      const lines = el.innerText.split('\n').map((t) => t.trim()).filter(Boolean);
      const bearing = Math.min(...lines.map((t) => -measure(el, t).actualBoundingBoxLeft));   // > 0: ink starts right of the origin
      el.style.left = `${f(x - bearing)}px`;
    }
    // A line that continues another on the same baseline ("and" + "Nikhil"): one word space after it.
    for (const el of els.filter((e) => e.dataset.follows)) {
      const prev = card.querySelector('#' + el.dataset.follows);
      const range = document.createRange();
      range.selectNodeContents(prev);
      const end = range.getBoundingClientRect().right - card.getBoundingClientRect().left;
      el.style.left = `${f(end + measure(el, ' ').width)}px`;
    }
  };

  g.TS = TS;
})(typeof window !== 'undefined' ? window : globalThis);

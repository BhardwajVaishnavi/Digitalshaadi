/* Kanchi Korvai: the shared hand of the suite.
 * Every card is a piece of Kanchipuram silk laid flat: a flat silk body, a contrast border down the left edge (a field
 * 190 px wide and its temple teeth to x 252: about 21% of the card measured to the middle of the teeth), joined to the
 * body by korvai temple teeth, its zari as two 3 px lines with irregular pick breaks, and one faint sheen of light
 * across the cloth. Each function changes only the colour pair (KK.PAL).
 * Needs studio/lib/craft.js first. Deterministic: every irregularity comes from Craft.rng with a fixed seed (KK.SEED for
 * the wedding; each function card has its own, KK.PAL[colourway].seed).
 *
 *   KK.G                      geometry shared by the five cards (border, zari, korvai gap, teeth, text column)
 *   KK.LW                     the stroke family: zari 3, zariGap 4, korvaiGap 2, pick 6 (px)
 *   KK.PAL[colourway]         {body, border, ink, zari, rule, title, sheen, zariShift?, foil?, seed?} for wedding, haldi,
 *                             mehendi, sangeet, reception (title: the colour of a function card's hero, flat, the card's
 *                             accent; sheen: the peak of the band of light, set per colourway so every silk lifts by about
 *                             the same lightness, dL* 1.2 (the mustard by about 0.9); zariShift: moves the zari pair left
 *                             where its inner line would merge with the korvai gap; seed: the card's own pick-break seed,
 *                             so no two silks break alike; the wedding keeps KK.SEED)
 *   KK.silk(c)                SVG for the body layer: the flat silk colour
 *   KK.korvai(c, {seed})      SVG for the border layer: field, zari pair with pick breaks, 2 px gap, stepped teeth
 *   KK.teethPath()            the row of 24 stepped teeth as one SVG path (used by KK.korvai)
 *   KK.sheen(c, {peak})       SVG for the top art layer: one faint band of light across the whole cloth
 *   KK.rule(c, {w})           inline SVG for a horizontal zari pair, unbroken (put it in a .tx[data-role=divider])
 *   KK.dress(colourway)       fills #silk, #korvai, #sheen and every divider, sets the CSS colours; returns a promise
 * Nothing here uses the ink filter or misregistration: this is woven cloth, not print. The teeth are stepped, as a
 * woven interlock is (the join moves across the warp by counted picks): four tiers 15 px deep, 70/50/30/10 px tall on an
 * 80 px pitch, so each border tooth and each body tooth between them is the same stepped temple (70 + 10 = 50 + 30 = 80).
 * At this size the steps survive the phone (a tooth 22 px deep on a 29 px pitch, steps of about 5 x 4 px); at a 48 px
 * pitch they closed up into a zigzag (slate risk 1). The teeth are an exact repeat, 24 x 80 = 1920 (a woven repeat never
 * drifts, brief A5); the hand shows only in the zari's pick breaks on the border, which fall irregularly.
 */
(function (g) {
  const C = g.Craft;
  const KK = {};
  const f = (n) => +(+n).toFixed(2);
  KK.W = 1080; KK.H = 1920;

  KK.LW = { zari: 3, zariGap: 4, korvaiGap: 2, pick: 6, pickMin: 120, pickMax: 180 };
  KK.G = {
    border: 190,                                   // the border field, x 0..190
    zari: [180, 187],                              // left edges of the two 3 px zari lines (4 px apart), at the field's edge
    gap: { x: 190, w: 2 },                         // the korvai gap: 2 px of body colour between the field and its teeth
    // 24 teeth over 1920 px, each 60 px deep: four tiers (70, 50, 30 and 10 px tall) of 15 px each, an exact repeat.
    // The band reads to the middle of the teeth, x 222 (21% of 1080); the tips stop at x 252, 48 px short of the text
    // column, so the type has air beside the teeth.
    teeth: { x: 192, depth: 60, pitch: 80, tiers: [70, 50, 30, 10], run: 15, phase: 0 },
    column: { x: 300, w: 700 },                    // every line starts at x 300 and ends by x 1000 (80 px from the edge)
  };
  KK.SEED = { pick: 31 };

  // The colour pairs, as Kanchi weavers pair them (slate S06). `zari` is the colour of the border's paired lines,
  // `rule` the colour of the zari rules on the body (dividers). Gold is never laid where it cannot be seen:
  // the Varaverpu's mambazham border is itself zari-coloured (1.01:1), so its pair is woven in the body colour;
  // the Mangala Snanam's mustard body takes its rules in arakku.
  // `title` is the hero of a function card, flat (never foil): the card's accent from the slate (arakku on the mustard,
  // kumkum on turmeric; the zari on the peacock; mambazham on the vadamalli). The Mehendi's accent, rani, is a border
  // colour only (1.5:1 on bottle green), so its title takes the zari (4.05:1 at 130 px). The rule of the suite: the hero
  // is in the cloth's metal, everything else in its ink; only the wedding's names are foil.
  // `sheen`: the peak opacity of the band of light. One 3% peak lifted the night silks two to three times as much as the
  // mustard (dL* 0.9 to 2.5) and showed on them as a streak; these peaks land each silk near dL* 1.2.
  // `zariShift`: on the mustard and the vadamalli the inner zari line has the colour of the korvai gap beside it (gold
  // on mustard, purple on purple), so the pair moves 2 px left and a 2 px strip of border colour keeps it two lines.
  // `seed` (function cards only): each silk is its own weave, so its zari breaks at its own picks; the same breaks on
  // five cards would read as one artwork recoloured. The wedding keeps KK.SEED (31).
  KK.PAL = {
    wedding:   { name: 'Muhurtham', body: '#7a1b25', border: '#3f8f4a', ink: '#f6ebd5', zari: '#d1aa55', rule: '#d1aa55',
                 title: '#d1aa55', sheen: 0.019, foil: ['#c39a49', '#d7b261', '#caa252', '#dcba6a', '#c49c4b'] },
    haldi:     { name: 'Mangala Snanam', body: '#dca52b', border: '#7a1b25', ink: '#3e0c12', zari: '#d1aa55', rule: '#7a1b25',
                 title: '#7a1b25', sheen: 0.03, zariShift: -2, seed: { pick: 32 } },
    mehendi:   { name: 'Mehendi', body: '#225428', border: '#c2185b', ink: '#f4ead3', zari: '#d1aa55', rule: '#d1aa55',
                 title: '#d1aa55', sheen: 0.016, seed: { pick: 33 } },
    sangeet:   { name: 'Kutcheri', body: '#0f4c52', border: '#5a2350', ink: '#f1e8d4', zari: '#d1aa55', rule: '#d1aa55',
                 title: '#d1aa55', sheen: 0.017, seed: { pick: 34 } },
    reception: { name: 'Varaverpu', body: '#5a2350', border: '#d6a73c', ink: '#f5ead6', zari: '#5a2350', rule: '#d6a73c',
                 title: '#d6a73c', sheen: 0.014, zariShift: -2, seed: { pick: 35 } },
  };

  // Break positions along a zari line of length L: a 6 px break every 120-180 px, from the given rng.
  // `avoid` holds breaks of the neighbouring line, so the two lines of a pair never break side by side.
  function picks(L, rnd, avoid = []) {
    const out = [];
    let y = KK.LW.pickMin * 0.35 + rnd() * (KK.LW.pickMax - KK.LW.pickMin);
    while (y < L - 12) {
      let b = y;
      if (avoid.some((a) => Math.abs(a - b) < 30)) b += 42;
      if (b < L - 12) out.push(Math.round(b));
      y = b + KK.LW.pickMin + rnd() * (KK.LW.pickMax - KK.LW.pickMin);
    }
    return out;
  }
  // A straight zari line from `a` to `b` along one axis, as rects between its pick breaks.
  function zariRun(axis, at, a, b, w, breaks) {
    let s = '', p = a;
    const seg = (q0, q1) => (q1 - q0 < 1 ? '' : axis === 'y'
      ? `<rect x="${f(at)}" y="${f(q0)}" width="${w}" height="${f(q1 - q0)}"/>`
      : `<rect x="${f(q0)}" y="${f(at)}" width="${f(q1 - q0)}" height="${w}"/>`);
    for (const k of breaks) { s += seg(p, a + k); p = a + k + KK.LW.pick; }
    return s + seg(p, b);
  }

  // The row of border teeth as one SVG path: tier k of a tooth spans x 192+15k .. 192+15(k+1) and is tiers[k] px tall,
  // centred on the tooth; the gaps between the tiers of neighbouring teeth are the body's own (identical) teeth. The
  // first tooth is centred on y 40 and the last on y 1880, so the row closes on half a body tooth at both edges.
  KK.teethPath = () => {
    const T = KK.G.teeth, n = T.tiers.length;
    let d = '';
    for (let y0 = T.phase; y0 < KK.H; y0 += T.pitch) {
      const cy = y0 + T.pitch / 2, up = [];
      for (let k = 0; k < n; k++) {
        const xa = T.x + k * T.run, xb = xa + T.run, h = T.tiers[k] / 2;
        up.push([xa, cy - h], [xb, cy - h]);
      }
      const pts = up.concat(up.slice().reverse().map(([x, y]) => [x, 2 * cy - y]));
      d += 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(' L') + ' Z ';
    }
    return d.trim();
  };

  KK.silk = (c) => `<rect width="${KK.W}" height="${KK.H}" fill="${c.body}"/>`;

  KK.korvai = (c, { seed = KK.SEED.pick } = {}) => {
    const G = KK.G, H = KK.H;
    // the field
    let s = `<rect x="0" y="0" width="${G.border}" height="${H}" fill="${c.border}"/>`;
    // the korvai gap, drawn in the body colour so this layer is whole on its own
    s += `<rect x="${G.gap.x}" y="0" width="${G.gap.w}" height="${H}" fill="${c.body}"/>`;
    // the teeth: stepped temples, four tiers each
    s += `<path d="${KK.teethPath()}" fill="${c.border}"/>`;
    // the zari pair, the full height, each line with its own pick breaks (moved by zariShift where the inner line
    // would otherwise run into the gap's colour)
    const rp = C.rng(seed);
    const b0 = picks(H, rp), b1 = picks(H, rp, b0);
    const zx = G.zari.map((x) => x + (c.zariShift || 0));
    s += `<g fill="${c.zari}">${zariRun('y', zx[0], 0, H, KK.LW.zari, b0)}${zariRun('y', zx[1], 0, H, KK.LW.zari, b1)}</g>`;
    return s;
  };

  // One soft diagonal band of light across the cloth, `peak` at its centre (KK.PAL[colourway].sheen, 1.4-3%: the
  // silk's sheen; no warp grid, which moirés at phone size and boils in the film). A cosine profile, so it has no ridge.
  KK.sheen = (c, { peak = 0.03, x0 = 860, x1 = 220, half = 300, tint = '#fff6e6' } = {}) => {
    const H = KK.H, dx = x1 - x0, len = Math.hypot(dx, H);
    const nx = H / len, ny = -dx / len;                       // unit normal to the band
    const cx = (x0 + x1) / 2, cy = H / 2;
    const stops = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, a = peak * (0.5 - 0.5 * Math.cos(2 * Math.PI * t));
      stops.push(`<stop offset="${t.toFixed(4)}" stop-color="${tint}" stop-opacity="${a.toFixed(4)}"/>`);
    }
    return `<defs><linearGradient id="kk-sheen" gradientUnits="userSpaceOnUse" x1="${f(cx - nx * half)}" y1="${f(cy - ny * half)}" x2="${f(cx + nx * half)}" y2="${f(cy + ny * half)}">${stops.join('')}</linearGradient></defs>` +
      `<rect width="${KK.W}" height="${H}" fill="url(#kk-sheen)"/>`;
  };

  // A horizontal zari pair the width of the column, for a divider (the muhurtham block, a programme block). Unbroken:
  // on the body a pick break reads as a damaged or dashed rule under the date, and the two rules that frame a block
  // must match. The pick breaks belong to the long warp-wise zari of the border only.
  KK.rule = (c, { w = KK.G.column.w } = {}) => {
    const z = KK.LW.zari, h = 2 * z + KK.LW.zariGap;
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block" aria-hidden="true"><g fill="${c.rule}">` +
      zariRun('x', 0, 0, w, z, []) + zariRun('x', z + KK.LW.zariGap, 0, w, z, []) + `</g></svg>`;
  };

  KK.dress = (colourway) => {
    const c = KK.PAL[colourway];
    if (!c) throw new Error('unknown colourway ' + colourway);
    const root = document.documentElement.style;
    for (const k of ['body', 'border', 'ink', 'zari', 'rule', 'title']) root.setProperty('--' + k, c[k] || c.ink);
    if (c.foil) c.foil.forEach((v, i) => root.setProperty(`--foil${i}`, v));
    const put = (id, svg) => { const el = document.getElementById(id); if (el) el.innerHTML = svg; };
    put('silk', KK.silk(c));
    const sd = c.seed || KK.SEED;
    put('korvai', KK.korvai(c, { seed: sd.pick }));
    put('sheen', KK.sheen(c, { peak: c.sheen ?? 0.03 }));
    document.querySelectorAll('.tx[data-role="divider"]').forEach((el) => {
      el.innerHTML = KK.rule(c, { w: +(el.dataset.w || KK.G.column.w) });
    });
    return document.fonts.ready.then(() => true);
  };

  g.KK = KK;
})(typeof window !== 'undefined' ? window : globalThis);

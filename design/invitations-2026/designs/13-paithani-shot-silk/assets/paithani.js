/* Paithani Shot Silk: the loom shared by both cards (wedding and Sakharpuda).
 * Needs studio/lib/craft.js loaded first. Everything is seeded (Craft.rng), so a card renders identically every time
 * and in every film frame. Pure string building: no DOM, so the same code runs in the page and in a Node check.
 *
 * The card is a length of Paithani photographed flat: a plain shot-silk body (warp one colour, weft another) and a
 * pallu woven on a pick grid. Nothing is illustrated: the pallu is a weaver's naksha (graph-paper pattern) typed below
 * as rows of cells, composed into one grid, then woven: every run of one colour in one pick is one bar.
 *
 *   PS.CELL                         6 px: one pick tall, one warp cell wide. 180 cells across the card.
 *   PS.silk({warp, weft, y0, y1, seed})   the shot-silk body: a 3 px weft stripe on a 12 px period, each stripe a
 *                                   little stronger or weaker than the next (silk slubs), never a gradient
 *   PS.zariLine(cx, y)              the one zari line: 120 x 3 px, part of the cloth (not a text divider)
 *   PS.narali(yBase)                the narali edge: zari teeth on a 32 px module, 4 picks tall, standing on yBase
 *   PS.pallu({y0, bands, warp, seed})   the pallu from y0 to the foot of the card; bands from the top:
 *        {pick: 'rani' | 'blue' | 'zari'}   one pick of one colour across the cloth
 *        {mor: true}                         the bangdi mor row (34 picks): bangles with the creeper between
 *        {asawali: true}                     the asawali creeper on its own (21 picks)
 *      `warp` is the card's own body silk: the creeper, the peacock's wing and its train are woven in it, so the body
 *      runs into the pallu (and each card keeps five colours: ground, cream, zari, rani, peacock blue).
 *   PS.COL                          the zari, rani and peacock-blue threads
 *
 * The repeat is exact, as a loom's is: the three peacocks are one naksha woven three times, the creeper repeats on the
 * bangles' 60-cell pitch (and on its own 30-cell wave in the asawali band), and the narali is one 32 px tooth. The hand
 * shows only in what varies by pick across the whole width (the zari's strength, the weft's slubs), so every unit in a
 * row stays identical.
 */
(function (g) {
  const Craft = g.Craft;
  const PS = {};
  const W = 1080, H = 1920, CELL = 6, COLS = W / CELL;
  PS.W = W; PS.H = H; PS.CELL = CELL; PS.COLS = COLS;
  PS.COL = { zari: '#e0b04c', rani: '#b0245e', blue: '#1d5a8a' };
  const RX = 0.7;   // a run's end shows only a hint of the weft turning (the narali teeth take the same corner)

  // ------------------------------------------------------------------ nakshas
  // Thread codes: . ground (zari), r rani, b peacock blue, w the card's warp silk, z zari inside a motif (an eye).
  const THREAD = { r: 'rani', b: 'blue', w: 'warp', z: 'zari' };
  // Bangdi mor: the peacock in a bangle, facing right in every repeat (one naksha, never mirrored). 34 x 34 cells; the
  // bangle ring (two cells, rani) is computed on cell centres between radius 15 and 17, so it is a true woven circle.
  // Crest of three stalks; a 4 x 4 head with a zari eye and a rani beak; a neck of six picks that steps one cell
  // forward and back; a blue teardrop body with its wing as its own leaf of warp silk edged in rani; two-pick legs whose
  // feet stand on the bangle; and a train five cells deep that falls from the back along the bangle's inner edge from
  // nine o'clock to past six, carrying four eyes (a blue heart in a zari ring) at equal steps.
  PS.MOR = [
    '..................................',
    '..................................',
    '..................................',
    '..................................',
    '................r.r.r.............',
    '................b.b.b.............',
    '.................bbb..............',
    '.................bbbb.............',
    '.................bbzbrr...........',
    '.................bbbbr............',
    '.................bbb..............',
    '.................bbb..............',
    '..................bbb.............',
    '....www...........bbb.............',
    '...wwzww..........bbb.............',
    '...wzbzw.........bbbb.............',
    '...wwzww.........bbbbb............',
    '...wwwww........bbbbbbbb..........',
    '...wwwww.......bbrrrrbbbb.........',
    '...wwwzwwwwwwwbbrwwwwrbbbb........',
    '....wzbzwwwwwbbrwwwwwrbbbbb.......',
    '....wwzwwwwwbbrwwwwwrbbbbbb.......',
    '....wwwwwwwbbbrwwwrbbbbbbbb.......',
    '.....wwwzwwbbbbrrrbbbbbbbbb.......',
    '.....wwzbzwwbbbbbbbbbbbbbb........',
    '......wwzwwwwbbbbbbbbbbbbb........',
    '.......wwwwwzwwbbbbbbbbbb.........',
    '........wwwzbzw..bbbbbbb..........',
    '.........wwwzww...r..r............',
    '...........www....r..r............',
    '..................r..rrr..........',
    '..................rr..............',
    '..................................',
    '..................................',
  ];
  // Asawali flower: a rosette of four rani petals round a peacock-blue heart; leaves of warp silk, four picks.
  PS.FLOWER = ['..rr..', '.rrrr.', 'rrbbrr', 'rrbbrr', '.rrrr.', '..rr..'];
  PS.LEAF_UP = ['..ww', '.www', 'www.', 'ww..'];   // a leaf rising to the right of the stem
  PS.LEAF_DN = ['ww..', 'www.', '.www', '..ww'];   // a leaf falling to the right of the stem

  // ------------------------------------------------------------------ the cell grid
  const ZARI = 0;
  const CODE = { zari: 0, rani: 1, blue: 2, warp: 3 };
  const NAME = ['zari', 'rani', 'blue', 'warp'];
  function grid(rows) { return { cols: COLS, rows, c: new Uint8Array(COLS * rows), lock: new Uint8Array(COLS * rows) }; }
  const put = (G, x, y, thread, lock) => {
    if (x < 0 || x >= G.cols || y < 0 || y >= G.rows) return;
    G.c[y * G.cols + x] = CODE[thread];
    if (lock) G.lock[y * G.cols + x] = 1;
  };
  // stamp a naksha with its top-left cell at (x, y); '.' leaves the ground
  function stamp(G, rows, x, y, lock) {
    rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') put(G, x + i, y + j, THREAD[ch], lock); }));
  }
  function bangle(G, x, y) {   // the ring of a 34-cell bangdi mor whose box starts at (x, y)
    for (let j = 0; j < 34; j++) for (let i = 0; i < 34; i++) {
      const r = Math.hypot(i + 0.5 - 17, j + 0.5 - 17);
      if (r >= 15 && r < 17) put(G, x + i, y + j, 'rani', true);
    }
  }
  // The asawali creeper: a one-cell stem on a stepped wave, kept connected (a weft never skips a pick), with leaves
  // and flowers placed by cell. `clear(x, y)` says where the stem must not run (inside a bangle).
  function creeper(G, { x0, x1, mid, amp, wave, phase, clear, flowers, leaves }) {
    let prev = null;
    // the wave is read from the phase within its own period, so every repeat sees the same number and rounds the same
    // way (a plain sin(x) differs in its last bits from one period to the next and turns a half-cell step the other way)
    const turn = (x) => (2 * Math.PI * ((((x + phase) % wave) + wave) % wave)) / wave;
    const stemY = (x) => mid + Math.round(amp * Math.sin(turn(x)));
    for (let x = x0; x <= x1; x++) {
      const y = stemY(x);
      if (clear && clear(x, y)) { prev = null; continue; }
      put(G, x, y, 'warp');
      if (prev != null && Math.abs(y - prev) > 1) {   // fill the riser so the stem stays one woven line
        const s = Math.sign(y - prev);
        for (let k = prev + s; k !== y; k += s) put(G, x, k, 'warp');
      }
      prev = y;
    }
    for (const fx of flowers || []) {
      const y = stemY(fx);
      if (clear && clear(fx, y)) continue;
      // a flower stands on a crest (above the stem) or hangs from a trough (below it), on a one-pick stalk
      const up = Math.sin(turn(fx)) < 0;
      put(G, fx, up ? y - 1 : y + 1, 'warp');
      stamp(G, PS.FLOWER, fx - 2, up ? y - 7 : y + 2, true);
    }
    for (const lx of leaves || []) {
      const y = stemY(lx);
      if (clear && clear(lx, y)) continue;
      const rising = Math.cos(turn(lx)) < 0;   // stem climbing (screen y falling)
      stamp(G, rising ? PS.LEAF_UP : PS.LEAF_DN, lx + 1, rising ? y - 4 : y + 1);
    }
  }

  // ------------------------------------------------------------------ bands
  const BAND_ROWS = { pick: 1, mor: 34, asawali: 21 };
  PS.MOR_CENTRES = [30, 90, 150];   // three bangles on a 60-cell pitch, the middle one on the card's axis
  function composePallu(bands, rows) {
    const G = grid(rows);
    let y = 0;
    G.bands = [];   // where each motif band landed, for checking
    for (const b of bands) {
      if (y >= rows) break;
      if (b.pick) { if (b.pick !== 'zari') for (let x = 0; x < COLS; x++) put(G, x, y, b.pick); y += 1; continue; }
      if (b.mor) {
        // the creeper runs between the bangles and off both edges of the cloth, and passes behind each bangle (it
        // stops at the ring); its flowers and leaves repeat on the bangles' 60-cell pitch
        const centres = PS.MOR_CENTRES;
        const inBangle = (x, yy) => centres.some((cx) => Math.hypot(x + 0.5 - cx, yy - y + 0.5 - 17) < 17.6);
        creeper(G, { x0: 0, x1: COLS - 1, mid: y + 17, amp: 3, wave: 30, phase: 22.5, clear: inBangle,
          flowers: [60, 120], leaves: [6, 49, 66, 109, 126, 169] });
        // the bird is locked whole: the three peacocks are one naksha woven three times, cell for cell
        for (const cx of centres) { bangle(G, cx - 17, y); stamp(G, PS.MOR, cx - 17, y, true); }
        G.bands.push({ kind: 'mor', y0: y, y1: y + 33 });
        y += BAND_ROWS.mor;
        continue;
      }
      if (b.asawali) {
        // the stem crests on the card's axis (x 90) and every 30 cells from it; flowers stand on the crests and hang
        // from the troughs, leaves sit where the stem climbs or falls
        creeper(G, { x0: 0, x1: COLS - 1, mid: y + 10, amp: 3, wave: 30, phase: 22.5,
          flowers: [0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180].filter((x) => x > 2 && x < COLS - 3),
          leaves: [7, 22, 37, 52, 67, 82, 97, 112, 127, 142, 157, 172] });
        G.bands.push({ kind: 'asawali', y0: y, y1: y + 20 });
        y += BAND_ROWS.asawali;
        continue;
      }
      y += 1;
    }
    return G;
  }

  // ------------------------------------------------------------------ weaving the grid into SVG
  // Each run of one thread in one pick is one bar, its ends rounded by 0.7 px, so a vertical edge shows only a hint of
  // the weft's turn. A 1 px rib at the foot of every pick (darker, very faint) makes the picks visible at 1:1 and
  // vanishes at phone size.
  function weave(G, oy, colours) {
    const runs = { rani: '', blue: '', warp: '' };
    for (let y = 0; y < G.rows; y++) {
      let x = 0;
      while (x < G.cols) {
        const c = G.c[y * G.cols + x];
        let e = x;
        while (e + 1 < G.cols && G.c[y * G.cols + e + 1] === c) e++;
        if (c !== ZARI) {
          const x0 = x * CELL, w = (e - x + 1) * CELL;
          const l = x === 0 ? -2 : 0, r = e === G.cols - 1 ? 2 : 0;   // runs that leave the card keep square ends
          runs[NAME[c]] += `<rect x="${x0 + l}" y="${oy + y * CELL}" width="${w - l + r}" height="${CELL}" rx="${RX}"/>`;
        }
        x = e + 1;
      }
    }
    let s = '';
    for (const k of ['warp', 'blue', 'rani']) if (runs[k]) s += `<g fill="${colours[k]}">${runs[k]}</g>`;
    return s;
  }
  const RIB = { stroke: '#3a2208', alpha: 0.07 };
  function ribs(oy, rows, alpha) {
    let d = '';
    for (let y = 1; y <= rows; y++) d += `M0 ${oy + y * CELL - 0.5}H${W}`;
    return `<path d="${d}" stroke="${RIB.stroke}" stroke-opacity="${alpha}" stroke-width="1" fill="none"/>`;
  }

  // ------------------------------------------------------------------ public drawing functions
  PS.silk = ({ warp, weft, y0 = 0, y1 = H, seed = 91 }) => {
    const rnd = Craft.rng(seed);
    let s = `<rect x="0" y="${y0}" width="${W}" height="${y1 - y0}" fill="${warp}"/>`;
    let stripes = '';
    for (let y = y0 + 4; y < y1; y += 12) {
      const k = 0.78 + rnd() * 0.22;           // slub: each weft stripe a little stronger or weaker
      stripes += `<rect x="0" y="${y}" width="${W}" height="3" fill-opacity="${k.toFixed(3)}"/>`;
    }
    return s + `<g fill="${weft}">${stripes}</g>`;
  };
  PS.zariLine = (cx, y) => `<rect x="${cx - 60}" y="${y}" width="120" height="3" fill="${PS.COL.zari}"/>`;
  // The narali: zari teeth on a 32 px module, 4 picks tall; each pick narrows 4 px (two 2 px warps) a side, so every
  // tooth is the same counted tooth. Each pick is a bar with the pallu's run ends and pick rib (one hand), and a tooth
  // sits on the card's axis, under the zari line.
  PS.narali = (yBase, { module = 32, picks = 4, base = 28 } = {}) => {
    const start = W / 2 - module / 2 - Math.ceil((W / 2) / module) * module;   // a tooth sits on the axis
    let bars = '', rib = '';
    for (let x = start; x < W + module; x += module) {
      const cx = x + module / 2;
      for (let p = 0; p < picks; p++) {
        const w = base - p * 8;
        if (w <= 0) break;
        const sx = cx - w / 2, y = yBase - (p + 1) * CELL;
        bars += `<rect x="${sx}" y="${y}" width="${w}" height="${CELL}" rx="${RX}"/>`;
        rib += `M${sx + RX} ${y + CELL - 0.5}h${w - 2 * RX}`;
      }
    }
    return `<g fill="${PS.COL.zari}">${bars}</g>` +
      `<path d="${rib}" stroke="${RIB.stroke}" stroke-opacity="${RIB.alpha}" stroke-width="1" fill="none"/>`;
  };
  // The zari ground is woven too: each pick of gold thread lies a little brighter or duller than the next, over a deeper
  // zari, so the field reads as thread in daylight rather than as a printed yellow. The strength belongs to the pick's
  // place on the card (seeded once for all 320 picks), so the two cards, whose pallus share their lower picks, are the
  // same cloth there.
  PS.ZARI_DEEP = '#cf9f45';
  PS.pallu = ({ y0, bands, warp, seed = 91, rib = RIB.alpha }) => {
    if (y0 % CELL) throw new Error('the pallu must start on a pick line (a multiple of 6 px)');
    const rows = Math.ceil((H - y0) / CELL);
    const G = composePallu(bands, rows);
    PS._last = G;
    const rnd = Craft.rng(seed + 7);
    const strength = Array.from({ length: H / CELL }, () => 0.55 + rnd() * 0.45);
    let picks = '';
    for (let j = 0; j < rows; j++)
      picks += `<rect x="0" y="${y0 + j * CELL}" width="${W}" height="${CELL}" fill-opacity="${strength[y0 / CELL + j].toFixed(3)}"/>`;
    return `<rect x="0" y="${y0}" width="${W}" height="${H - y0}" fill="${PS.ZARI_DEEP}"/><g fill="${PS.COL.zari}">${picks}</g>` +
      weave(G, y0, { ...PS.COL, warp }) + ribs(y0, rows, rib);
  };
  PS.naksha = (G) => {   // the woven grid as text, for checking
    let s = '';
    for (let y = 0; y < G.rows; y++) { for (let x = 0; x < G.cols; x++) s += '.rbw'[G.c[y * G.cols + x]]; s += '\n'; }
    return s;
  };

  g.PS = PS;
})(typeof window !== 'undefined' ? window : globalThis);

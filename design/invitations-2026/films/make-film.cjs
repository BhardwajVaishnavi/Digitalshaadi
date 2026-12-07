// One command from a finished suite to its e-invitation film:
//   node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/<NN-slug> [--contact-only] [--no-render]
//   node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/<NN-slug> --cut save-the-date [--contact-only]
//       a one-card film of that card alone (written to films/<NN-slug>-<card>/): the poster at frame 0, every other
//       line arriving in reading order, then the card held, still, through the close while the music cadences. A
//       save-the-date goes out months before the invitation, so it is never a scene of the main film; it has this cut
//       instead (research brief 6.3).
//
// 1. splits each card into art layers and text images (export-layers.cjs, from TOOLS: a staged copy in tools/ beside
//    this script while there is one, else design/invitations-2026/tools/) -> films/<NN-slug>/cards/<fn>/, then reads
//    each card in a browser for its `data-poster` lines (marked "poster": true in its layers.json) and its own ground
// 2. checks the exported images (below), times every scene from its text with the engine's own text plan
//    (planScenes in _engine/invite.js), and writes films/<NN-slug>/film.json + index.html
// 3. composes and synthesises the score (_music/score.py, run with uv) -> audio/music.wav + beats.json
// 4. renders a contact sheet, then the film (render.cjs) -> films/<NN-slug>/out/
//
// design.json "film" block (all optional):
//   { "preset": "yaman-sitar", "tonic": "D", "seed": 1, "bpm": 84,
//     "order": ["haldi", "mehendi", "sangeet", "wedding", "reception"],  functions in the film, in order (default: the
//         cards in the order of the ceremonies, without the save-the-date). A name the design has no card for is
//         warned about and skipped. A single, the main card alone, is written [] or ["wedding"]: the two mean the same,
//         and the film shows the card once (below). A list of other cards without the main card gives the main card no
//         scene of its own, and the open is then the whole card.
//     "open_card": "wedding", "close_card": "wedding",   the main card (the poster that opens the film) and the card
//         the close shows
//     "close_full": true,   the close shows the whole card, held to the end, not only the couple, the date and the
//         hashtag; after a scene on the same card nothing then fades or arrives (a single and a cut always have it)
//     "bars": { "open": 2, "card": 3, "close": 2, "wedding": 4 },   optional overrides; by default each scene is
//         timed from its text (below), so leave this out unless a scene needs a different length. A scene set here is
//         never shortened to fit the film's length, and is warned about when it leaves less than its hold. A single
//         uses only "open" and "close" (any other key is reported and not used).
//     "name_reveal": "main" | "close" | "none",   where the film's one special name treatment (brief 6.5.7), the ink
//         reveal on the couple's names, runs: "main" (the default) in the main card's own scene, "close" in the
//         close, "none" nowhere. It runs only on names in Latin script (names in any other script fade in, brief A25),
//         and only where the names arrive: a cut and a single have none (their names are on the poster), nor has a
//         close_full close or a close that continues a scene showing the names. Every other line, function cards'
//         names and titles included, fades up.
//     "transition": "arch" | "doors" | "fade" | "mandala",  "arch": "pointed" | "ogee" | "cusped" | "round" | null
//         (written to film.json as given; null, for a film without an arch, draws "pointed" if an arch is asked for)
//     "particles": { "haldi": "marigold", "open": "none" },  marigold | rose | leaf | jasmine | flakes | dust | none
//         (default: none everywhere. The research brief, 6.5: on at most two scenes, each with a cause drawn on the card,
//         such as petals from a drawn toran or plant; never floating gold (flakes, dust); a Muslim design leaves only)
//     "paper": "#f4ecdc",   the film's ground: the engine paints it under every card's art, as export-layers leaves a
//         card's own ground out. Without it the palette's paper is used (set it: make-film warns when it is missing
//         and the palette's paper differs from the main card's own ground)
//     "gold": "#c9a45c", "vignette": 0, "grain": 0.035,   (vignette: keep 0, paper has no lens)
//     "shimmer": 0,          one pass of light over the couple's names after their ink reveal (0.3 suits foil names;
//         off by default); it has nothing to follow when the film has no ink reveal
//     "text_blur": 0, "particle_size": 1, "particle_alpha": 0.9,
//     "beds": ["daf", "ambient"] }   music-free versions of the film (render.cjs): a Muslim design gets both by default
//         (research brief 6.7: offer the family a film without melody); [] turns them off
//   "parallax" is no longer used: the camera never moves, and every layer stays locked to the card (a design.json
//   that still sets it loads as before).
// In a card, `data-poster` on a `.tx` line puts that line on the poster (frame 0 of the open) whatever its role; a line
// that reads "Save the date" is always on it.
//
// Timing follows the reading research (research/notes/video.md, section 3.3) and brief 6.3 and 6.5. Every scene is
// timed with the engine's own plan, and two scenes in a row on the same card are that card staying on screen (E12): no
// transition, the lines both scenes show stay still, the later scene's own lines arrive, and the earlier scene's other
// lines fade out where the transition would have been.
//   - the open is the main card as the poster, complete at frame 0 and held still: the invocation and blessing, the
//     couple, the date and the venue line, and any `data-poster` or "Save the date" line. Nothing arrives in it (the
//     rest arrives in the main card's own scene). 4.5 s: 2 bars at most tempi. When the main card has no scene of its
//     own, the open is the whole card instead (film.json "open_full"): the poster, the other lines arriving from 0.6 s
//     as in a cut, then held for the main card's hold, in the fewest whole bars that give it (or the open's bars in
//     design.json).
//   - a single (VQ8) shows its card once: that whole-card open, then the close holding the whole card, still, to the
//     end (film.json "close_full"), with no scene between them. The close counts toward the card's hold, so the open
//     needs only what the hold still asks after the close and its ring-out; while the single is under brief 6.3's
//     20 s, the open gets more bars (reported as a note), unless design.json sets them.
//   - a card scene's lines arrive from 0.2 s, in reading order, timed in seconds by the engine's text plan (PACE in
//     _engine/invite.js: a line or a title 0.7 s, a names line 0.9 s, the ink reveal 1.2 s, a divider 0.7 s, 0.12 s
//     between lines in a group, 0.35 s between groups). This script writes PACE into film.json (style.pace), so the
//     bars and the arrivals cannot drift apart. Once its last line has fully arrived, a card holds still for
//     max(4 s, detail characters / 17 + 0.5 s), at most 6 s (8 s for the main card), then a transition of 0.5–0.9 s:
//     the fewest whole bars that give that hold (less 0.08 of a bar). Before a scene that continues it and keeps all
//     its text (a main card before a close_full close), that scene's still counts toward the hold instead.
//   - the film's length (its bars and the 3 s ring-out after them) is kept inside brief 6.3's range for its kind:
//     20–30 s for one card, 25–35 s for two (a single with an engagement card), 45–65 s for a suite (three cards or
//     more). While the film runs over, a function card gives up a bar, the card with the most still beyond its own hold
//     first, as long as it keeps at least 4.5 s of still, complete text (VP2: below its 6 s rule, reported as a note).
//     The main card and any scene whose bars design.json sets keep theirs.
//   - the close brings the couple and the date back from 0.3 s, holds them at least 2.5 s, and ends on a held frame
//     while the score rings out for 3 s; with that ring-out it lasts at least 5 s (2 bars at every preset's tempo).
//     After a scene on the same card (an order that ends on the main card) the couple and the date are on screen
//     already and stay, while the card's other lines fade out before it; with "close_full" the whole card stays.
//   - a one-card cut (VP9): the poster, the other lines arriving from 0.6 s, then the card held, still, through the
//     close while the music cadences. The open lasts the arrivals and 1 s, in 1 bar when they fit; the close adds what
//     the card's hold still needs after the open's still and the ring-out, at least 1 bar; 3 bars in all at least
//     (CUT_MIN), and more close bars while the cut is under 10 s. Brief 6.3 asks 10–15 s.
//   Scenes are whole bars of the preset's tempo, so the music lands on them. A card's still, complete text runs from
//   its last arrival to the next scene's transition (or to the fade of the lines a continuing scene does not show), and
//   on through a continuing scene that shows all of it (a single's open through its close). make-film warns when that
//   is more than 0.5 s shorter than the card's hold; within 0.5 s (beyond the 0.08 of a bar that whole bars round to)
//   it is a note (P-Q1). It also warns when the open holds the poster longer than it needs and when the film is
//   outside its range; a card shortened for the length is reported as a note.
//
// Checks (warnings), besides the brief's motion rules: an "order" name with no card (skipped, E4); a text image that is
// not transparent at its four corners, or a rest.png that is not empty (E38); ink touching a text image's edge (E30);
// no "paper" in the film block while the paper the film would use differs from the main card's own ground, and a card
// whose own ground differs from the film's paper where its art leaves part of the frame open (E26).
//
// The film is written to films/<NN-slug>/ (the render server is rooted at design/invitations-2026, and
// films/*/cards, out, audio are gitignored), not inside the design folder.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const sharp = require(path.resolve(__dirname, '../../../node_modules/sharp'));

const HERE = __dirname;
const ROOT = path.resolve(HERE, '..');
// the card tools: the staged copy beside this script (films-next/tools/) while there is one, else the live tools/
const TOOLS = fs.existsSync(path.join(HERE, 'tools', 'export-layers.cjs')) ? path.join(HERE, 'tools') : path.join(ROOT, 'tools');
const CHRONO = ['save-the-date', 'roka', 'engagement', 'haldi', 'mehendi', 'sangeet', 'cocktail', 'wedding', 'reception'];
const PRESET_BPM = { 'yaman-sitar': 84, 'bhupali-santoor': 80, 'khamaj-bansuri': 72, 'kafi-dholak': 104, 'hijaz-qanun': 84,
  'mohanam-veena': 88, 'hamsadhwani-veena': 92, 'pahadi-bansuri': 76, 'charukeshi-santoor': 78, 'bilawal-chimes': 72 };   // as in _music/score.py
const FPS = 30;
const TAIL = 3.0;          // s the final note rings out after the last bar, on the close's held frame (_music/score.py TAIL)
const FLOOR = 4.5;         // s of still, complete text a function card keeps when the film is shortened to its range
const CLOSE_MIN = 5;       // s the close lasts at least, its ring-out included
const POSTER_S = 4.5;      // s the open holds the poster (2 bars at most tempi)
const NEAR = 0.5;          // s: a hold short of its rule by no more than this is a note, not a warning (P-Q1)
// A one-card cut's fewest bars (VP9): 3 in all, the open 1 when its arrivals and 1 s fit in it, the close at least 1.
// (score.py cadences into Sa in a 1-bar close; were it not to, this would be { open: 2, close: 2, total: 4 }.)
const CUT_MIN = { open: 1, close: 1, total: 3 };
const DETAIL_SKIP = new Set(['names', 'bride', 'groom', 'connector', 'title', 'divider', 'invocation', 'blessing']);
const REVEALS = ['main', 'close', 'none'];
// brief 6.3 (and 6.2 for a cut): [shortest, longest, what kind of film]
// (one card: a single, which may also have a save-the-date; two cards: a single with an engagement card)
const RANGES = { cut: [10, 15, 'a one-card cut'], 1: [20, 30, 'a one-card film'], 2: [25, 35, 'a two-card film'],
  suite: [45, 65, 'a suite'] };

// The engine's text plan (PACE, reading order, planScenes), so the scenes are timed with exactly what the engine
// draws. It is read from _engine/invite.js as a data: URL, so Node loads it as a module whatever the repository's
// package.json says; only the plan runs here (the drawing code needs a browser).
const loadEngine = () => import(`data:text/javascript;base64,${fs.readFileSync(path.join(HERE, '_engine', 'invite.js')).toString('base64')}`);

const alphaOf = (file) => sharp(file).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });

// a card's lines in reading order, with the box of each line's ink (as the engine finds it when the image loads)
async function readCard(engine, dir) {
  const L = JSON.parse(fs.readFileSync(path.join(dir, 'layers.json'), 'utf8'));
  const text = await Promise.all(L.text.map(async (t, i) => {
    const { data, info } = await alphaOf(path.join(dir, t.file));
    return { ...t, i, group: engine.groupOf(t), ink: engine.inkBox((k) => data[k], info.width, info.height, t) };
  }));
  return engine.readingOrder(text);
}

// The film's timeline in bars, from the cards' text (texts: card -> lines in reading order). Pure: no files.
// Returns { bpm, bar, trans, single, openFull, closeFull, reveal, revealScene, timeline, timing, length, range,
// warnings, notes }.
function planFilm({ engine, F = {}, order = [], openCard, closeCard, cut = null, texts }) {
  const preset = F.preset || 'yaman-sitar';
  const BPM = F.bpm || PRESET_BPM[preset] || 84;
  const BAR = (4 * 60) / BPM;
  const TRANS = Math.min(0.9, Math.max(0.5, 1.25 * (60 / BPM)));
  const barsFor = (seconds, min) => Math.max(min, Math.ceil(seconds / BAR - 0.08));
  const lengthOf = (bars) => Math.ceil((bars * BAR + TAIL) * FPS - 1e-6) / FPS;    // as score.py: whole frames
  const r2 = (x) => +x.toFixed(2);
  const B = F.bars || {};
  const timing = {}, warnings = [], notes = [];
  // A single (VQ8): the main card alone ("order" [] or ["wedding"], the same film) shows its card once, in two scenes:
  // the open, the whole card (the poster, then its other lines arriving), and the close, holding it whole to the end.
  // This is where a single's scenes are decided: a committed move that needs the main card's own scene (D17's discs)
  // is to come in as a film-block key that keeps `scenesOf` = order here.
  const single = !cut && order.every((fn) => fn === openCard);
  const scenesOf = single ? [] : order;               // the cards with a scene of their own, in order
  const openFull = !!cut || !scenesOf.includes(openCard);
  const closeFull = !!cut || single || !!F.close_full;
  const nameReveal = F.name_reveal == null || F.name_reveal === openCard ? 'main' : F.name_reveal;
  const asked = REVEALS.includes(nameReveal) ? nameReveal : 'main';
  // the reveal runs where the names arrive: not in a cut or a single (names on the poster), nor in a whole-card close
  const reveal = cut || single || (asked === 'main' && openFull) || (asked === 'close' && closeFull) ? 'none' : asked;
  const shimmer = F.shimmer || 0;
  const detailChars = (text) => text.filter((t) => !DETAIL_SKIP.has(t.role)).reduce((n, t) => n + (t.text || '').replace(/\s+/g, ' ').length, 0);
  // the main card may hold up to 8 s; function cards up to 6 s, which keeps a five-function film near one minute
  const holdOf = (fn, chars) => Math.min(fn === openCard ? 8 : 6, Math.max(4, chars / 17 + 0.5));

  // the scenes and their plans, exactly as the engine draws them (a scene on the same card as the one before continues it)
  const seq = [{ scene: 'open', card: cut || openCard }, ...scenesOf.map((fn) => ({ scene: 'card', card: fn })), { scene: 'close', card: cut || closeCard }];
  const last = seq.length - 1;
  const revealAt = reveal === 'main' ? 1 + scenesOf.indexOf(openCard) : reveal === 'close' ? last : -1;
  const plans = engine.planScenes(seq, texts, { openFull, closeFull, revealAt, shimmer, pace: engine.PACE });
  const tin = (i) => plans[i].plan.settled;        // s from the scene's start until its last line has fully arrived
  const inkAt = plans.findIndex((p) => p.plan.lines.some((l) => l.how === 'ink'));
  const revealScene = inkAt < 0 ? null : seq[inkAt].scene === 'card' ? seq[inkAt].card : seq[inkAt].scene;
  if (reveal !== 'none' && inkAt < 0) {
    const names = texts[seq[revealAt].card].filter((x) => engine.NAME_ROLES.has(x.role));
    const why = !names.length ? 'that scene\'s card has no names line'
      : !names.some((x) => engine.latinOnly(x.text)) ? 'the names are not in Latin script, so they fade in (E27, brief A25)'
        : 'the names are on screen already from the scene before, and stay still (E12)';
    notes.push(`name_reveal "${reveal}": the film has no ink reveal: ${why}`);
  }
  // The seconds of still, complete text scene i gives once its last line has arrived (bars: every scene's bars): to the
  // start of the next scene's transition, or of the fade of the lines a continuing scene does not show; when the next
  // scene continues it with nothing leaving, on into that scene, to its first arrival or through it (the close: to the
  // end of the ring-out).
  const stillOf = (i, bars) => {
    let s = bars[i] * BAR - tin(i);
    for (let j = i; ; j++) {
      const nx = plans[j + 1];
      if (!nx) return s + TAIL;
      if (nx.from !== j || plans[j].leaving.length) return s - TRANS;
      const first = Math.min(...nx.plan.lines.filter((l) => l.how !== 'still').map((l) => l.at));
      if (first < Infinity) return s + first;
      s += bars[j + 1] * BAR;
    }
  };
  // what of that still comes after scene i's own end: on through a continuing scene that keeps all its text (positive),
  // or the transition's slot taken off (negative). It depends only on the bars of the scenes after i.
  const after = (i, bars) => stillOf(i, bars) - (bars[i] * BAR - tin(i));
  let timeline, range;
  // A still shorter than its hold by more than the 0.08 of a bar that whole bars round to: a note within NEAR s (P-Q1)
  // or for a function card that gave up a bar to fit the film's range (VP2, never under FLOOR); else a warning.
  const short = (label, still, hold, { set = false, shortened = 0 } = {}) => {
    const miss = hold - still;
    if (miss <= 0.08 * BAR) return;
    const msg = `${label} ${r2(still)} s of still, complete text, ${r2(miss)} s short of its ${hold.toFixed(1)} s hold`;
    if (shortened) notes.push(`${msg}: one bar fewer${shortened > 1 ? ` (${shortened})` : ''} keeps the film near the ${range[1]} s brief 6.3 allows ${range[2]} (VP2: a function card may hold down to ${FLOOR} s)`);
    else if (miss <= NEAR) notes.push(`${msg}: within ${NEAR} s of it (P-Q1)${set ? ' (bars set in design.json)' : ''}`);
    else warnings.push(`${msg}${set ? ' (bars set in design.json)' : ''}`);
  };

  if (cut) {
    // The poster, then every other line arriving in reading order (from 0.6 s); the card then holds, still, through the
    // close while the music cadences. The open's still runs straight on into the close, and the 3 s ring-out holds the
    // same frame, so the close adds only what the hold still needs after them. (design.json "bars" are the main
    // film's, so a cut ignores them.)
    range = RANGES.cut;
    const text = texts[cut];
    const chars = detailChars(text);
    const hold = holdOf(cut, chars);
    const open = barsFor(tin(0) + 1, CUT_MIN.open);
    let close = Math.max(barsFor(Math.max(0, hold - (open * BAR - tin(0)) - TAIL), CUT_MIN.close), CUT_MIN.total - open);
    while (lengthOf(open + close) < range[0]) close += 1;
    timeline = [{ scene: 'open', bars: open }, { scene: 'close', bars: close }];
    const still = stillOf(0, [open, close]);
    timing[cut] = { chars, text_in_s: r2(tin(0)), hold: +hold.toFixed(1), still_s: r2(still) };
    short(`${cut}: the cut leaves`, still, hold);
  } else if (single) {
    // The open: the poster, the card's other lines arriving, then the card held; the close holds it on, whole and still,
    // while the music cadences, so the open needs only what the card's hold still asks after the close and its ring-out.
    range = RANGES[1];
    const text = texts[openCard];
    const chars = detailChars(text);
    const hold = holdOf(openCard, chars);
    const close = B.close || barsFor(Math.max(CLOSE_MIN, tin(last) + 2.5) - TAIL, 2);
    let open = B.open || barsFor(tin(0) + hold - after(0, [0, close]), 2);
    let added = 0;
    if (!B.open) while (lengthOf(open + close) < range[0]) { open += 1; added += 1; }
    timeline = [{ scene: 'open', bars: open }, { scene: 'close', bars: close }];
    const still = stillOf(0, [open, close]);
    timing.open = { card: openCard, chars, text_in_s: r2(tin(0)), hold: +hold.toFixed(1), still_s: r2(still) };
    timing.close = { still_s: r2(close * BAR + TAIL) };
    short(`open: ${open} bars and the close leave`, still, hold, { set: !!B.open });
    if (added) notes.push(`open: ${added} bar${added > 1 ? 's' : ''} more than the card's hold needs bring the single to the ${range[0]} s brief 6.3 asks for ${range[2]}`);
    const unused = Object.keys(B).filter((k) => k !== 'open' && k !== 'close');
    if (unused.length) notes.push(`bars ${unused.map((k) => `"${k}"`).join(', ')}: not used, as a single shows its card once, in the open (VQ8)`);
  } else {
    range = scenesOf.length >= 3 ? RANGES.suite : RANGES[Math.max(1, scenesOf.length)];
    const closeTin = tin(last);
    const closeNeeds = Math.max(CLOSE_MIN, closeTin + 2.5);
    const closeBars = B.close || barsFor(closeNeeds - TAIL, 2);
    // Each card scene: the fewest bars that give its hold after its last arrival, counting what follows its end (the
    // transition's slot taken off; or, before a scene that continues it with all its text, that scene's still: a main
    // card before a close_full close). Timed from the last card back, as each counts the scenes after it.
    const cards = scenesOf.map((fn, k) => {
      const chars = detailChars(texts[fn]);
      const set = B[fn] || B.card;
      return { fn, k, i: k + 1, main: fn === openCard, chars, hold: holdOf(fn, chars), tin: tin(k + 1), set: !!set, bars: set || 2, shortened: 0 };
    });
    let openBars = B.open || barsFor(POSTER_S, 2);
    const barsNow = () => [openBars, ...cards.map((c) => c.bars), closeBars];
    for (const c of [...cards].reverse()) if (!c.set) c.bars = barsFor(c.tin + c.hold - after(c.i, barsNow()), 2);
    // the open: the poster alone, or (when the main card has no scene of its own) the whole card, timed as a card is
    const full = openFull && (() => {
      const chars = detailChars(texts[openCard]), hold = holdOf(openCard, chars);
      return { chars, hold, bars: B.open || barsFor(tin(0) + hold - after(0, barsNow()), 2) };
    })();
    if (full) openBars = full.bars;
    const still = (c, n = c.bars) => { const b = barsNow(); b[c.i] = n; return stillOf(c.i, b); };
    const total = () => barsNow().reduce((n, b) => n + b, 0);
    // brief 6.3: while the film runs over its range, a function card that make-film timed gives up a bar, the one with
    // the most still beyond its own hold first, as long as it keeps FLOOR s of still, complete text
    while (lengthOf(total()) > range[1]) {
      const c = cards.filter((x) => !x.main && !x.set && x.bars > 2 && still(x, x.bars - 1) >= FLOOR)
        .sort((a, b) => (still(b) - b.hold) - (still(a) - a.hold) || a.chars - b.chars || b.k - a.k)[0];
      if (!c) break;
      c.bars -= 1;
      c.shortened += 1;
    }
    const bars = barsNow();
    timeline = [{ scene: 'open', bars: openBars }];
    timing.open = full ? { card: openCard, chars: full.chars, text_in_s: r2(tin(0)), hold: +full.hold.toFixed(1), still_s: r2(stillOf(0, bars)) }
      : { poster_s: r2(stillOf(0, bars)) };
    if (full) short(`open: ${openBars} bars leave`, stillOf(0, bars), full.hold, { set: !!B.open });
    for (const c of cards) {
      timeline.push({ scene: 'card', card: c.fn, bars: c.bars });
      const s = stillOf(c.i, bars);
      timing[c.fn] = { chars: c.chars, text_in_s: r2(c.tin), hold: +c.hold.toFixed(1), still_s: r2(s), ...(c.shortened ? { shortened_by: c.shortened } : {}) };
      short(`${c.fn}: ${c.bars} bars leave`, s, c.hold, c);
    }
    timeline.push({ scene: 'close', bars: closeBars });
    timing.close = { text_in_s: r2(closeTin), still_s: r2(closeBars * BAR - closeTin + TAIL), ...(plans[last].from >= 0 ? { continues: seq[last - 1].card } : {}) };
    const poster = barsFor(POSTER_S, 2);
    if (!full && openBars > poster) warnings.push(`open: ${openBars} bars hold the still poster ${timing.open.poster_s} s; ${poster} bars (${r2(poster * BAR - TRANS)} s) are enough, now that nothing arrives in it`);
    if (closeBars * BAR + TAIL < closeNeeds - 0.08 * BAR) warnings.push(`close: ${closeBars} bars and the ring-out last ${r2(closeBars * BAR + TAIL)} s: it needs ${r2(closeNeeds)} s`);
    if (scenesOf.length >= 7) warnings.push(`${scenesOf.length} functions: brief 6.3 splits seven or more into a pre-wedding film and a main film`);
  }
  const length = lengthOf(timeline.reduce((n, s) => n + s.bars, 0));
  if (length > range[1]) warnings.push(`the film runs ${length.toFixed(1)} s, over the ${range[0]}–${range[1]} s brief 6.3 asks for ${range[2]}${cut || single ? '' : `, and no function card can give up a bar without going under ${FLOOR} s: a faster bpm, or fewer bars where design.json sets them, would bring it in`}`);
  if (length < range[0]) warnings.push(`the film runs ${length.toFixed(1)} s, under the ${range[0]}–${range[1]} s brief 6.3 asks for ${range[2]}`);
  return { bpm: BPM, bar: BAR, trans: TRANS, single, openFull, closeFull, reveal, revealScene, timeline, timing, length, range, warnings, notes };
}

// Each card in a browser, once: its own ground (the first background colour among #card, body and html, and whether
// #card has a background image) and its `data-poster` lines, indexed as export-layers indexes text (the card's
// top-level .tx lines in document order).
async function readDom(files) {
  const { chromium } = require('playwright');
  const release = await require(path.join(ROOT, 'tools', 'slot.cjs')).acquire();   // the machine's shared render slots
  const browser = await chromium.launch();
  const out = {};
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    for (const [fn, file] of Object.entries(files)) {
      await page.goto('file://' + file, { waitUntil: 'networkidle', timeout: 90000 });
      out[fn] = await page.evaluate(async () => {
        await document.fonts.ready;
        if (window.ready && typeof window.ready.then === 'function') await window.ready;
        const hex = (c) => {
          const m = /rgba?\(([^)]+)\)/.exec(c || '');
          if (!m) return null;
          const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
          return a > 0 ? { hex: '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join(''), alpha: a } : null;
        };
        const els = [document.getElementById('card'), document.body, document.documentElement].filter(Boolean);
        const ground = els.map((e) => hex(getComputedStyle(e).backgroundColor)).find(Boolean) || null;
        const card = document.getElementById('card');
        const image = card ? getComputedStyle(card).backgroundImage : 'none';
        const texts = [...document.querySelectorAll('.tx')].filter((e) => !e.parentElement.closest('.tx'));
        return {
          ground, image: image && image !== 'none' ? image.slice(0, 80) : null,
          poster: texts.map((e, i) => (e.hasAttribute('data-poster') ? { i, role: e.dataset.role || 'text', text: (e.innerText || '').trim().slice(0, 120) } : null)).filter(Boolean),
        };
      });
    }
  } finally {
    await browser.close();
    release();
  }
  return out;
}

// Mark a card's `data-poster` lines in its layers.json ("poster": true, E2). export-layers names a line's image
// T<i>-<role>.png, i being its place among the card's top-level .tx lines; a line whose role or text does not match
// there is looked for by role and text. Returns the marked lines' text.
function markPoster(L, poster, warn) {
  const marked = [];
  for (const p of poster) {
    const at = L.text.find((t) => Number((/^T(\d+)-/.exec(t.file) || [])[1]) === p.i);
    const t = at && at.role === p.role && (at.text || '') === p.text ? at : L.text.find((x) => x.role === p.role && (x.text || '') === p.text);
    if (!t) { warn(`the data-poster line "${p.text}" (${p.role}) has no text image in the export, so it is not on the poster`); continue; }
    t.poster = true;
    marked.push(t.text);
  }
  return marked;
}

// The exported images, checked: a text image must be transparent at its four corners (else a veil, a background or a
// filter painted its box, and the film would show that box arriving: E38); rest.png must not exist (part of the card
// that is neither a layer nor a line, which the film draws under every line from frame 0: E38); and no ink (alpha
// `ink` or more) may touch a text image's edge (the export's padding cut the line: E30).
async function checkLayers(dir, ink = 26) {
  const L = JSON.parse(fs.readFileSync(path.join(dir, 'layers.json'), 'utf8'));
  const out = [];
  if (L.rest) out.push(`${L.rest} is not empty: part of the card is neither a layer nor a text line, so the film draws it from frame 0 in every scene (E38)`);
  for (const t of L.text) {
    const { data, info } = await alphaOf(path.join(dir, t.file));
    const w = info.width, h = info.height, a = (x, y) => data[y * w + x];
    const corners = [a(0, 0), a(w - 1, 0), a(0, h - 1), a(w - 1, h - 1)];
    if (Math.max(...corners) > 0) { out.push(`${t.file} ("${t.text}") is not transparent at its corners (alpha ${corners.join(', ')} of 255): a veil or a background painted its box (E38)`); continue; }
    const sides = { top: 0, bottom: 0, left: 0, right: 0 };
    for (let x = 0; x < w; x++) { if (a(x, 0) >= ink) sides.top++; if (a(x, h - 1) >= ink) sides.bottom++; }
    for (let y = 0; y < h; y++) { if (a(0, y) >= ink) sides.left++; if (a(w - 1, y) >= ink) sides.right++; }
    const touched = Object.entries(sides).filter(([, n]) => n);
    if (touched.length) out.push(`${t.file} ("${t.text}"): ink touches the image's ${touched.map(([s, n]) => `${s} edge (${n} px)`).join(', ')}: the export's padding cut the line (E30)`);
  }
  return out;
}

// How much of the frame a card's art (its layers and rest.png) leaves open: pixels under 250 of 255 alpha, all layers
// together. The film's paper shows there.
async function openArea(dir) {
  const L = JSON.parse(fs.readFileSync(path.join(dir, 'layers.json'), 'utf8'));
  let cover = null;
  for (const f of [...L.layers.map((l) => l.file), ...(L.rest ? [L.rest] : [])]) {
    const { data } = await alphaOf(path.join(dir, f));
    if (!cover) cover = new Float32Array(data.length);
    for (let k = 0; k < data.length; k++) cover[k] += (1 - cover[k]) * (data[k] / 255);
  }
  if (!cover) return { px: 1080 * 1920, share: 100 };
  let px = 0;
  for (let k = 0; k < cover.length; k++) if (cover[k] < 250 / 255) px++;
  return { px, share: +((100 * px) / cover.length).toFixed(2) };
}
const rgbOf = (hex) => { const h = String(hex).replace('#', ''); const f = h.length === 3 ? h.split('').map((c) => c + c).join('') : h; return [0, 2, 4].map((k) => parseInt(f.slice(k, k + 2), 16)); };
const differs = (a, b) => { const x = rgbOf(a), y = rgbOf(b); return x.some((v, k) => Math.abs(v - y[k]) > 2); };

async function main() {
  const args = process.argv.slice(2);
  const DESIGN = path.resolve(args[0] || '');
  if (!args[0] || !fs.existsSync(path.join(DESIGN, 'design.json'))) { console.error('usage: make-film.cjs <design-dir> [--cut <card>] [--contact-only] [--no-render]'); process.exit(1); }
  const meta = JSON.parse(fs.readFileSync(path.join(DESIGN, 'design.json'), 'utf8'));
  const F = meta.film || {};
  const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : null; };
  const CUT = opt('cut');
  const slug = path.basename(DESIGN) + (CUT ? `-${CUT}` : '');
  const FILM = path.join(HERE, slug);
  fs.mkdirSync(FILM, { recursive: true });
  const warnings = [];

  const fileOf = (fn) => {
    const c = (meta.cards || []).find((x) => (x.function || '').toLowerCase() === fn || path.basename(x.file || '', '.html') === fn);
    return path.join(DESIGN, c ? c.file : `${fn}.html`);
  };
  const have = CHRONO.filter((fn) => fs.existsSync(fileOf(fn)));
  if (CUT && !have.includes(CUT)) { console.error(`this design has no ${CUT} card`); process.exit(1); }
  // "order": a name the design has no card for is warned about and skipped (E4)
  let order = CUT ? [] : F.order || have.filter((fn) => fn !== 'save-the-date' || have.length === 1);
  if (!CUT && F.order) {
    for (const fn of F.order) if (!fs.existsSync(fileOf(fn))) warnings.push(`order names "${fn}", but the design has no ${fn} card (${path.relative(DESIGN, fileOf(fn))}): skipped`);
    order = F.order.filter((fn) => fs.existsSync(fileOf(fn)));
  }
  const openCard = CUT || F.open_card || (have.includes('wedding') ? 'wedding' : order[0]);
  const closeCard = CUT || F.close_card || openCard;
  for (const [fn, what] of [[openCard, 'open'], [closeCard, 'close']]) {
    if (!fn || !fs.existsSync(fileOf(fn))) { console.error(`this design has no ${fn || 'main'} card for the film's ${what}`); process.exit(1); }
  }

  const run = (cmd, argv, opts = {}) => {
    const r = spawnSync(cmd, argv, { stdio: 'inherit', ...opts });
    if (r.status !== 0) { console.error(`failed: ${cmd} ${argv.join(' ')}`); process.exit(1); }
  };
  const engine = await loadEngine();

  // 1. layers, then each card's poster lines and own ground from the browser
  const cardsUsed = [...new Set([openCard, closeCard, ...order])];
  const files = Object.fromEntries(cardsUsed.map((fn) => [fn, fileOf(fn)]));
  for (const fn of cardsUsed) {
    const out = path.join(FILM, 'cards', fn);
    fs.rmSync(out, { recursive: true, force: true });
    run('node', [path.join(TOOLS, 'export-layers.cjs'), files[fn], out]);
  }
  const dom = await readDom(files);
  const poster = {};
  for (const fn of cardsUsed) {
    const f = path.join(FILM, 'cards', fn, 'layers.json');
    const L = JSON.parse(fs.readFileSync(f, 'utf8'));
    const marked = markPoster(L, dom[fn].poster, (w) => warnings.push(`${fn}: ${w}`));
    if (marked.length) { poster[fn] = marked; fs.writeFileSync(f, JSON.stringify(L, null, 1)); }
  }

  // 2. checks, timing and film.json
  const texts = {};
  for (const fn of cardsUsed) texts[fn] = await readCard(engine, path.join(FILM, 'cards', fn));
  for (const fn of cardsUsed) warnings.push(...(await checkLayers(path.join(FILM, 'cards', fn), engine.INK_ALPHA)).map((w) => `${fn}: ${w}`));
  // the film's ground (E26): the engine paints film.paper under every card's art, export-layers having left each card's
  // own ground out
  const paper = F.paper || meta.palette?.paper || '#f4ecdc';
  const g0 = dom[openCard].ground;
  if (!F.paper && g0 && differs(g0.hex, paper)) warnings.push(`the film block sets no "paper", so the film paints ${meta.palette?.paper ? 'the palette\'s paper' : 'the default'} ${paper} under the art, but the ${openCard} card's own ground is ${g0.hex}: set "paper" (E26)`);
  for (const fn of cardsUsed) {
    const { ground, image } = dom[fn];
    if (!image && (!ground || !differs(ground.hex, paper))) continue;
    const open = await openArea(path.join(FILM, 'cards', fn));
    if (open.px) warnings.push(`${fn}: its own ground is ${image ? `a background image (${image})` : ground.hex}, not the film's paper ${paper}, and its art leaves ${open.px} px (${open.share}%) of the frame open, where the film shows ${paper} (E26)`);
  }
  const plan = planFilm({ engine, F, order, openCard, closeCard, cut: CUT, texts });
  const { timeline, timing } = plan;
  const preset = F.preset || 'yaman-sitar';
  const muslim = (Array.isArray(meta.traditions) ? meta.traditions : []).includes('MUSLIM');
  const beds = F.beds ?? (muslim ? ['daf', 'ambient'] : []);
  const film = {
    title: `${meta.title || slug}: ${CUT ? CUT.replace(/-/g, ' ') : 'e-invitation'}`,
    slug,
    formats: ['9x16'],
    open_card: openCard,
    close_card: closeCard,
    ...(plan.openFull ? { open_full: true } : {}), ...(plan.closeFull ? { close_full: true } : {}),
    music: { preset, tonic: F.tonic || 'D', seed: F.seed ?? 1, ...(F.bpm ? { bpm: F.bpm } : {}) },
    style: {
      // "arch" as design.json gives it (E35): null stays null (the engine draws "pointed" if an arch is asked for)
      transition: F.transition || 'arch', arch: F.arch === undefined ? 'pointed' : F.arch, particles: F.particles || {},
      paper, gold: F.gold || meta.palette?.accent || '#c9a45c',
      transition_s: +plan.trans.toFixed(3),
      name_reveal: plan.reveal,
      pace: engine.PACE,
      ...(F.vignette != null ? { vignette: F.vignette } : {}), ...(F.grain != null ? { grain: F.grain } : {}),
      ...Object.fromEntries(['particle_size', 'particle_alpha', 'shimmer', 'text_blur']
        .filter((k) => F[k] != null).map((k) => [k, F[k]])),
    },
    ...(beds.length ? { beds } : {}),
    timeline,
  };
  fs.writeFileSync(path.join(FILM, 'film.json'), JSON.stringify(film, null, 1));

  // the research brief's motion rules (6.5), as warnings: the engine follows the design, so the design must ask rightly
  const sceneKey = (s) => (s.scene === 'card' ? s.card : s.scene);
  const P = F.particles || {};
  const moving = timeline.map(sceneKey).filter((k, i, a) => a.indexOf(k) === i && P[k] && P[k] !== 'none');
  if (moving.length > 2) warnings.push(`particles on ${moving.length} scenes (${moving.join(', ')}): the brief allows two at most`);
  for (const k of moving) if (['flakes', 'dust', 'sparkle'].includes(P[k])) warnings.push(`${k}: "${P[k]}" reads as floating gold or dust (brief 6.8): use none, or petals and leaves with a drawn cause`);
  if (muslim) for (const k of moving) if (P[k] !== 'leaf') warnings.push(`${k}: "${P[k]}" on a Muslim design (brief 6.5: leaves only, or none)`);
  for (const k of ['open', 'close']) if (moving.includes(k)) warnings.push(`${k}: particles keep the ${k === 'open' ? 'poster' : 'last frame'} from holding still: use none`);
  if (F.transition === 'doors') warnings.push('transition "doors" is a banned opener (brief 6.8)');
  if ((F.vignette || 0) > 0) warnings.push(`vignette ${F.vignette}: paper has no lens; use 0 (brief A2)`);
  if ((F.shimmer || 0) > 0.3) warnings.push(`shimmer ${F.shimmer}: 0.3 at most, and only on foil names`);
  const nameReveal = F.name_reveal == null || F.name_reveal === openCard ? 'main' : F.name_reveal;
  if (!CUT && !REVEALS.includes(nameReveal)) warnings.push(`name_reveal "${F.name_reveal}": use "main", "close" or "none" (the film uses "main")`);
  if ((F.shimmer || 0) > 0 && !plan.revealScene) warnings.push(`shimmer ${F.shimmer}: it follows the ink reveal on the couple's names, and this film has none`);
  // the timing: holds shorter than their rule, the poster held too long, the film's length against brief 6.3
  warnings.push(...plan.warnings);
  for (const n of plan.notes) console.error(`note: ${n}`);
  for (const w of warnings) console.error(`warning: ${w}`);
  fs.copyFileSync(path.join(HERE, '_engine', 'index.html'), path.join(FILM, 'index.html'));
  console.log(JSON.stringify({ bpm: plan.bpm, bar_s: +plan.bar.toFixed(2), transition_s: +plan.trans.toFixed(2), name_reveal: plan.revealScene || 'none',
    ...(plan.single ? { single: true } : {}), ...(plan.closeFull ? { close_full: true } : {}), ...(Object.keys(poster).length ? { poster } : {}),
    timeline: timeline.map((t) => `${t.card || t.scene}:${t.bars}`), length_s: +plan.length.toFixed(2), timing }));

  // 3. score
  run('uv', ['run', '--quiet', path.join(HERE, '_music', 'score.py'), FILM]);
  // 4. render
  run('node', [path.join(HERE, 'render.cjs'), FILM, '--contact', '--every', '1']);
  if (!args.includes('--contact-only') && !args.includes('--no-render')) run('node', [path.join(HERE, 'render.cjs'), FILM]);
  console.log(JSON.stringify({ film: FILM, timeline: timeline.map((s) => s.card || s.scene), warnings }));
}

module.exports = { planFilm, readCard, checkLayers, openArea, markPoster, loadEngine, PRESET_BPM, CHRONO, RANGES, TAIL, FLOOR, NEAR, CUT_MIN, TOOLS };
if (require.main === module) main().catch((e) => { console.error(e.stack || e.message); process.exit(1); });

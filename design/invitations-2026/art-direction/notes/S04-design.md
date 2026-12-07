# S04 Nani’s Phulkari: designer’s notes (stage 1: the system and the Anand Karaj card)

## 1. Plan (written before building)

Brief: `slate.json` S04 and `SLATE.md` §S04. One idea: the family’s own nineteenth-century phulkari (Cleveland, CC0),
photographed, cut to a straight panel and tacked onto plain card stock with a kesri running stitch along its inner
edges only. The cloth is the ornament; the only drawn things are the stitch, one bagh diamond (wedding) and one gaagar
(Jaggo). Everything below is in CSS px on the 1080 × 1920 card.

Facts checked before building: every weekday matches its date (Sun 21, Thu 18, Fri 19, Sat 20, Mon 22 November 2027);
21 Nov 2027 is on `calendar-2027.md`’s Sikh list (“Sunday-morning Anand Karaj”); ੴ is U+0A74, one code point, and is in
Tiro Gurmukhi’s cmap (U+0A01–0A76).

### 1.1 Grid and margins

- One centred column. Outer margins 72 px (column x 72–1008, the slate’s grid); no line comes near them: the widest line
  is the groom’s name at 672 px (measured), so the type sits inside x 204–876 on the wedding card.
- Function cards with a left panel move the column right of it: Maiyan centred in x 384–1008 (panel x 0–336, 48 px
  gutter), Jaggo centred in x 176–1008 (strip x 0–120, 56 px gutter). Text never sits on the textile.
- Wedding, top to bottom (line boxes, measured with the real fonts in Chromium):
  - band 0–340 (the cloth, off the top and both side edges); its tacking stitch 10–14 px inside the lower edge (y 326–330);
  - ੴ line box 356–443 (16 px under the band, lh 1.55; its ink measures 359–414);
  - +16 → hosts 459–555 (2 lines) · +8 → invitation 563–659 (2 lines): one sentence, so one 8 px step;
  - +96 (a name-height of air) → Gurleen Kaur 755–851 · “and” 851–899 · Harkirat Singh 899–995;
  - +96 → parents 1091–1187 (2 lines);
  - +32 (the one larger pause: the families end, the facts begin) → date 1219–1267;
  - +8 each → time 1275–1323 · venue 1331–1379 · “Ludhiana · Langar to follow” 1387–1435;
  - the bagh diamond (96 px) at the foot, its centre between y 1590 and 1650: placed by eye in round 1 so the band and
    the diamond hold the column between them without the foot reading as empty.
- Film-poster safety: names 755–995 and the date ending at 1267 sit inside y 600–1300 (33 px to spare); every text
  line inside x 72–1008, y 144–1700.

### 1.2 Stroke family

One family for the whole suite: a 3 px thread and a 1 px hairline.
- 3 px: each dash of the tacking stitch; each darn float of the bagh diamond; any rule a function card might need
  (none on the wedding: the slate has no divider); the gaagar’s engraved bands.
- 1 px: the twist line on every dash, the thread’s shadow, the panel’s contact shadow.
Geometry (the diamond, the gaagar’s bands) takes the card grain, never the `ink` edge filter.

### 1.3 Motif vocabulary and the shared script

Four things only: the textile panel, the tacking stitch, the bagh diamond, the gaagar.

`assets/phulkari.js` (namespace `NP`, needs `studio/lib/craft.js`), deterministic with `Craft.rng`:
- `NP.C`, `NP.FN[fn]` (ground, ink, accent per function, from the slate), `NP.LW` (`thread: 3, hair: 1`),
  `NP.PANELS[fn]` (the five museum panels: file, x, y, w, h, tacked edges, all from the slate).
- `NP.ground(svg, fn)`: the card stock in `#bg`: the function’s ground with a 3% tooth and fibre, clipped to the sheet.
- `NP.panel(layer, fn)`: fills a `.layer` div with the crop (`<img>`, its own tones), a 1 px 20% contact shadow on every
  on-card edge, and the running stitch along the tacked edges in the function’s thread colour.
- `NP.stitch(x0, y0, x1, y1, {rnd, color, inset})`: one run of running stitch, inset 10–14 px (wandering slowly),
  dashes 9–12 px and gaps 7–9 px from `Craft.rng(37)`; each dash a 3 px thread with a 1 px darker twist line and a 1 px
  shadow; nothing at the gaps (the thread is under the cloth).
- `NP.bagh(cx, cy, {size: 96})`: the bagh diamond as an SVG string: `#bagh-ground` (one solid #E3A73A diamond path) and
  nine darn rows, 3 px #F2C46B floats on a 10 px pitch, each row its own `<path data-step="1…9">` in stitching order
  (top to bottom, the needle running left-right then right-left). (As built after the finisher’s rounds, the bagh and
  its hook are described in §3.)
- `NP.gaagar(cx, base, {h: 220})`: the brass Jaggo gaagar with five diyas, flat teardrop flames, no glow.
- `assets/phulkari.css`: the type system as classes (below), shared by all five cards.

Museum art, copied into `assets/` at native resolution, cropped exactly as the slate gives it, levels only. The cloth
already measures black point 0–14 and white point 255 (0.05% / 99.95% of the crop), so levels from the cloth come out at
identity: the crops keep the museum’s own tones (sRGB IEC61966-2.1, as embedded), no sharpening, no retouching.
- `assets/ak-band.jpg` 2160 × 680 from cleveland:119762 (392,420)–(2552,1100), shown at 0.5× (1080 × 340): wedding.
- `assets/maiyan-panel.jpg` 336 × 800 from 119762 (52,450)–(388,1250), shown at 1.0×: haldi.
- `assets/jaggo-strip.jpg` 120 × 1865 from 119762 (392,40)–(512,1905), shown at 1.0×: sangeet.
- `assets/mehndi-panel.jpg` 1000 × 600 from cleveland:107844 (1000,900)–(2000,1500), shown at 0.86× (860 × 516): mehendi.
- `assets/reception-band.jpg` from 107844 (600,1350)–(2800,1800), stored at 2160 × 442 (the 2160 px asset limit), shown
  at 1080 × 221: reception.

### 1.4 Type scale (one ladder: 120 / 96 / 56 / 40)

Two families (Alegreya with its SC cut, Tiro Gurmukhi). Latin lh 1.2, names lh 1.0, Gurmukhi lh 1.55, never tracked.
| role | family, weight | size | lh | tracking | colour |
|---|---|---|---|---|---|
| ੴ (wedding only) | Tiro Gurmukhi 400, `lang="pa"` | 56 | 1.55 | 0 | ink |
| Gurmukhi headline (function cards) | Tiro Gurmukhi 400, `lang="pa"` | 120 | 1.55 | 0 | ink |
| names (wedding) / Latin headline (Reception) | Alegreya SC 500, mixed case | 96 | 1.0 | 0.01em | ink |
| “and” between the names | Alegreya italic 400 | 40 | 1.2 | 0 | kesri accent |
| hosts, invitation, parents, guest line | Alegreya italic 400 | 40 | 1.2 | 0 | ink |
| date | Alegreya 500, `lnum` | 40 | 1.2 | 0 | ink |
| time, venue, city, note | Alegreya 400, `lnum` | 40 | 1.2 | 0 | ink |
| labels inside a detail line (Milni, Anand Karaj) | Alegreya SC 500 | 40 | 1.2 | 0.06em | ink |
Three sizes on the wedding card (96, 56, 40); a function card uses 120 (or 96 on the Reception) and 40, plus 56 for one
line if it needs it.

### 1.5 Colour use per function (slate)

| card | ground | ink (ratio) | accent: what it does |
|---|---|---|---|
| Anand Karaj | surmai #29324a | cream #f3ead7 (10.7:1) | kesri #e4a03c (5.7:1): the thread, “and”; bagh #e3a73a / #f2c46b |
| Maiyan | khaddar #ebe2cc | surmai #29324a (9.9:1) | #c98a1f: thread only, never text |
| Mehndi | #2d4630 | #f2e9d6 (8.6:1) | kesri: thread, one small display word |
| Jaggo | #1b1e2b | #efe5d1 (13.3:1) | kesri: thread, the diya flames |
| Reception | #6b1b1a | #f6ecda (10.0:1) | kesri: thread; ivory lattice band at full strength |
The textile is never recoloured; madder #b5432a and khaddar #ebe2cc are the family colours.

### 1.6 How the four function cards vary the system

Each changes the ground, the panel and its edge (one variable set from the slate), and leads in poster order: Gurmukhi
headline at 120 → the guest’s line naming Gurleen (which also names the function in English) → date → time → place →
note. Maiyan: khaddar, the gold end panel off the left edge, surmai type. Mehndi: deep green, the golden-floss
diamonds off the top edge. Jaggo: night, the triangle-border strip off the left edge, the gaagar of five diyas.
Reception: madder, the wide lattice band across the foot, formal register in the Bajwa family’s voice, “Reception” in
Alegreya SC at 96 (no Gurmukhi). Same grid, same stitch, same type classes; only `NP.FN[fn]` and `NP.PANELS[fn]` change.

### 1.7 Film block (slate)

`preset` pahadi-bansuri, `tonic` D, `seed` 37, `transition` arch, `arch` cusped, `particles` none on every scene (open,
wedding, haldi, mehendi, sangeet, reception, close), `parallax` 0 (a textile), `vignette` 0, `shimmer` 0, `grain` 0.03,
`gold` #e4a03c (the arch is ruled in the thread colour), `paper` #29324a. No `order`: the Sikh sequence Maiyan → Mehndi
→ Jaggo → Anand Karaj → Reception is the engine’s chronological default. Engine hook (committed, built centrally): the
layer `#bagh-diamond` (an inline `<svg>` in its own `.layer`) holds `#bagh-ground` and the nine rows `data-step` 1–9.
`data-group`: ੴ 1, hosts and invitation 2, names, “and” and parents 3, details 4.

### 1.8 Risks I will watch

1. The textile looking printed (recoloured, sharpened, upscaled): native crops at their own tones, compared 1:1.
2. The stitch reading as a dashed vector line: irregular dashes, a slow wander in the inset, a twist line and a shadow,
   no grid alignment; judged at 2:1.
3. The vertical budget: the date must end above y 1300 (planned 1267); measured from `wedding.qa.json`.
4. ੴ: one glyph, upright, in Tiro Gurmukhi, alone and once; checked at 3:1.
5. An empty foot under a compact text block: the diamond’s place decided by eye on the full card and the phone render.
6. The bright band crowding ੴ 16 px below it; contrast is measured on surmai only.
7. Sikh rules: no Gurbani, no Khanda pattern, no Golden Temple, no Guru; Kaur and Singh in every name; one honorific
   system (Sardarni / Sardar).
8. S09’s look (a swatch floating on a board): the band runs off three edges and is tacked on its inner edge only.
9. Film: names and date on frame 0, the band never moving, text images not catching the cloth.

## 2. Build and render rounds

Built as planned, with these differences from §1 (all deliberate): the stitch function is `NP.stitchRun(a, b, n, opts)`,
called by `NP.panel` (not `NP.stitch(x0, y0, x1, y1)`); the column uses the slate’s gaps except 16 px under ੴ and
32 px before the date (§1.1), so the names sit at y 755–995 and the date ends at y 1270 (slate: 747–987 and 1235;
limit 1300); the bagh diamond’s centre is y 1640; the labels use Alegreya SC 400, not 500.
Every round: `render-design.cjs --only wedding`, the full card once, the phone render once, then crops through
Chromium at 2× or 3× (stitch both ends, bagh, ੴ, names, every small line), scratch files only.

- **Round 1** (0 problems, 0 warnings). Found and fixed: (1) the bagh diamond read as a striped vector icon, its picks
  on a brick grid; now the picks are counted on nested diamonds 16 px apart round a centre pick (the same nested
  diamond the cloth’s own bagh motifs show), exactly symmetric, the floats softened at their ends with fine fibre
  streaks along the floss and a faint 1 px shadow, and the card’s tooth inside the gold ground; (2) the italic f of
  “of” touched the next word in “of your”, “of their” and “of Sardarni”: `.np-f` adds .08em; (3) the SC labels at
  500 were heavier than the roman around them: SC 400; (4) ੴ’s ink centroid sat 8 px right of the column (its arc
  overhangs the advance by 19 px): centred on the ink; (5) the stitch dashes were too level: ends now ±0.6 px;
  (6) the foot: mocked the diamond at y 1582, 1650 and 1740 at phone size; 1582 left an empty foot under a tailpiece
  stuck to the text, 1740 read as a footer emblem; centre y 1640 (154 px under the last line, 232 px above the trim).
- **Round 2** (0/0). A lit top edge on the floss read as a bevel (A3, A22): removed; the first fibre streaks were
  glassy at 3:1: toned down (≤15%). Ground at 1:1: tooth s.d. 1.1 levels, felt not seen. Greyscale copy reads;
  `wedding.art.png` is a calm band, field and diamond. k-means (6 on 64×64): #2d354c 61.5%, #4e5161 12.3%, #263049
  5.9% (ground and text edges), #b58b74 9.6%, #d2b293 6.3%, #806862 4.5% (the cloth): no one-hue ramp. Ground 78%.
  Shared pieces tested in scratch pages: the Jaggo strip tacked on three edges (corners meet on the hole); the gaagar
  (fibre streaks read as wood on brass, so `NP.tooth` takes `streak: 0` there; a narrower ring foot; the back diyas
  seated on the lid); ਮਾਈਆਂ, ਮਹਿੰਦੀ, ਜਾਗੋ at 120 px and “Reception” at 96 px: the bindi on ਆਂ, the sihari before ਹ
  and the tippi, and the hora on ਜਾਗੋ all shape correctly in Tiro Gurmukhi.
- **Round 3** (0/0, with the PDF). Full, phone, stitch at 2:1, ੴ at 3:1, bagh at 2:1: nothing more to change.
- **Film round.** The contact sheet showed ੴ’s arc clipped by 1–2 px in its film text image (export-layers pads a
  56 px line by 20 px, the arc needs 19 px plus antialiasing). ੴ is now `<span class="np-om">` (inline-block,
  padding-right 16 px), which centres its ink (x 502–583, centroid 539.6) and leaves 25 px round the arc in the text
  image. Re-rendered (0/0, PDF included) and re-made the contact sheet: every text image now has 18 px or more of
  clear margin round its ink.

## 3. Film (contact sheet)

`make-film.cjs … --contact-only` → `films/04-nanis-phulkari/out/contact.png`; make-film warnings: none. Timeline open 3
bars → wedding 4 → close 2, 31.4 s at 76 bpm (pahadi-bansuri in D, seed 37); film.json carries the slate’s block (arch
cusped, particles none everywhere, parallax 0, vignette 0, shimmer 0, grain 0.03, gold #e4a03c, paper #29324a).
- Frame 0 is the finished poster: band, names, “and”, date, diamond. Then by data-group: ੴ (1 s, whole), hosts and
  invitation (2 s), parents (3 s), details (4–5 s). At 9 s a cusped arch ruled in kesri opens the wedding scene; the
  band and the diamond never move; the names ink in left to right; the close re-inks the names, fades up the date and
  holds to the last frame. One transition type, nothing doubled or cut off.
- Layers: L0 `bg`, L1 `cloth` (crop, contact shadow and stitch as one layer, so the thread never parts from the
  cloth), L2 `bagh-diamond`; eleven text images.
- **Engine hook (central work, committed in the slate; as built after the finisher’s rounds 1 and 2, which supersede
  the plan in §1.3):** the layer `#bagh-diamond` (an inline `<svg class="layer" data-depth="1">`) holds
  `path#bagh-ground` (the solid #E3A73A diamond, 96 px, centre 540, 1550) and `g#bagh-rows` (one filter for the floss)
  with nine passes in stitching order, each a plain `g.pass`. Pass m holds the m-th row of the top or bottom lozenge
  (`path.h`, #F2C46B) and the m-th column of the left or right one (`path.v`, #E6B254), floats 7.5 px thick on a 10 px
  pitch. Both paths of a pass carry `data-step="m"`, 1–9; pass 5 is a single `path.h`, the square float at the centre.
  That is 17 `path[data-step]` and no `g[data-step]`: the handbook’s form (each row its own `<path data-step>`, the
  paths of one row sharing a number), so the engine stitches it pass by pass from `path[data-step]` alone. The current
  engine shows the diamond complete; the stitching is for the central build.

## 4. Self-review: A1–A25 (any “yes” is a must-fix)

- A1 one-hue ramp: no. A flat surmai field plus the cloth’s madder and ivory and the cream type (k-means in §2).
- A2 light paper cannot have: no. No glow, halo, vignette or sparkle; the floss has only a 1 px shadow.
- A3 gradient metal: no. No metal on the card; the bagh is silk floss in two flat golds with fibre streaks (a bevel
  tried in round 2 was removed).
- A4 known AI palettes: no. Surmai with cream and kesri; not the haldi wash, the flatlay set or the champagne ramp.
- A5 near-repeats: no. The stitch is a hand run varying inside its ranges; the bagh is counted and exactly symmetric;
  the cloth’s own variation is the photograph’s.
- A6 broken geometry: no. The diamond closes; every float ends 2.5 px inside it; the picks fall on the nested diamonds.
- A7 mush at zoom: no. The crop is native (2160 px shown at 0.5×) and the floss reads at 2:1; the bagh reads at 3:1.
- A8 inconsistent hand: no. One family, 3 px thread and 1 px hair; no `ink` filter anywhere.
- A9 structural nonsense: no. The stitch holds the cloth along its one card edge; nothing hangs.
- A10 motif soup: no. Three things: the cloth, its stitch, the bagh diamond; nothing in the text zone.
- A11 figures and faces: no. Bagh shawls with no figures; no Guru, no Khanda, no Golden Temple.
- A12 cultural mash-up: no. Punjabi phulkari, a Ludhiana gurdwara, Sikh wording only.
- A13 Western stand-ins: no.
- A14 pseudo-text in the art: no. The cloth has no inscription; ੴ is live text, once, at the head.
- A15 background blank: no. No arch frame; the cloth runs off three edges.
- A16 wrong facts: no. Sunday 21 November 2027 is a Sunday; times “8:30 am”, “9:30 am”; no numeric date.
- A17 boilerplate: no. The slate’s formal Sikh wording only; no exclamation, no emoji.
- A18 template furniture: no.
- A19 type effects: no. No shadow or outline on type; real SC from Alegreya SC; no faux styles (QA: no faux caps).
- A20 type sprawl: no. Two families (Alegreya with its SC cut, Tiro Gurmukhi), three sizes (96, 56, 40), no script.
- A21 upscale artefacts: no. Every crop at native size or smaller (0.5×, 1.0×, 0.86×, 0.98×), levels at identity,
  no sharpening; JPEG q86 4:4:4 shows no ringing at 2:1.
- A22 material that is not material: no. One card tooth (NP.ground); the bagh and gaagar carry the same 0.85 tooth,
  which shows a little more on gold than on surmai; no emboss.
- A23 flatlay mock-up: no.
- A24 one image, many functions: not yet testable (one card); the system changes ground and panel per function, and
  the Jaggo adds the gaagar.
- A25 film tells: no. Frame 0 is the poster; the band never moves; ੴ fades up whole; names ink in; one transition
  type; the film ends on a held frame (contact sheet; the music was not rendered at this stage).

## 5. Self-review: P1–P25 (any “no” is a should-fix; (must) items must pass)

- P1 one idea: yes. A family phulkari tacked onto the card; the band leads, nothing competes.
- P2 empty paper: yes. 78% calm ground; text zone 76% W × 59% H (design.json `textZone` 12, 19, 76, 59).
- P3 flat-ink economy: yes, with a note. One ground (78%, a little over 77% because this is a type-led card) plus
  cream, kesri and the bagh golds; kesri’s one job is the thread (and the “and” it tacks between the names).
- P4 honest grounds: yes. Surmai #29324a, a tinted dark.
- P5 construction logic: yes. Panel placed and tacked exactly as the slate gives it; the bagh exactly symmetric.
- P6 one hand: yes. 3 px thread, 1 px hair, suite-wide (NP.LW).
- P7 deliberate imperfection: yes. Stitch from Craft.rng(37): dashes 9–12, gaps 7–9, ends ±0.6 px, a slow wander.
- P8 named tradition: yes. Punjabi phulkari and bagh: counted darning picks on nested diamonds; a tacking stitch.
- P9 museum art (must): yes. cleveland 1940.595 and 1925.475, CC0, native or smaller, levels only, all five crops
  credited in design.json; one museum.
- P10 restrained metal: yes. No foil.
- P11 hierarchy from size and space: **no, by the ratio**. 96 : 40 = 2.4 : 1 (P11 asks 3 : 1); the hierarchy comes
  from size, real small caps and 96 px of air. The slate fixes names at 96 and text at 40; larger names break the
  y 1300 date limit or P16. Reported as a slate issue, not changed.
- P12 typographic detail: yes. Alegreya SC, lining figures (`lnum`) in the date and times, Alegreya’s italic
  ampersand, italic “and” and “of”; no ranges or quotes on this card.
- P13 the date as one unit: yes. “Sunday, 21 November 2027” in Alegreya Medium.
- P14 scripts set properly (must): yes. ੴ (U+0A74) in Tiro Gurmukhi, `lang="pa"`, lh 1.55, untracked, upright, one
  glyph, checked at 3:1; the three function headlines checked too (§2).
- P15 bilingual balance: yes. ੴ is the only Gurmukhi, at 56 px in its own face.
- P16 air around the names: yes. 96 px of line-box air above and below (115 and 118 px ink to ink); the widest line
  leaves 195 px each side; nothing within 80 px of an edge but the cloth.
- P17 cultural precision (must): yes. ੴ once, top centre, Tiro Gurmukhi; Sardarni/Sardar only; Kaur and Singh in all
  six names; “Anand Karaj”, “Milni”, “Langar” as the community writes them; no Gurbani.
- P18 specificity: yes. A Punjabi bagh, Gurdwara Sri Guru Har Rai Sahib, Ludhiana, langar.
- P19 practical completeness: **partly**. Date with weekday, venue, city and “Langar to follow” are there; the times
  are labelled (“Milni 8:30 am · Anand Karaj 9:30 am”) without “at”; the card has 14 lines (12 asked). Both are the
  slate’s verbatim copy: reported, not changed.
- P20 suite logic: yes. One grid, type system, stitch and grain in `assets/`; each function changes ground and panel.
- P21 phone legibility (must): yes. Every line 40 px or more (SC labels 40, the lone “and” 40); contrast 10.0–10.3:1,
  “and” 5.5:1; the phone render and greyscale copy read.
- P22 text-free art: yes. `wedding.art.png` is the band, the field and the diamond, with the text area clear.
- P23 Canva-safe: yes. Every word live text with a data-role; two families; tracking .06em at most.
- P24 print-ready: yes. Stitch and bagh in SVG; the band is native at the PDF’s 2× (2160 px); no foil.
- P25 first and last frame: yes (contact sheet). Frame 0 finished; held end; one transition type; every motion is
  ink or the arch. The music’s cadence was not heard (no audio at contact stage).

## 6. Handover (stage 2: Maiyan, Mehndi, Jaggo, Reception)

- Files: copy the pattern of `wedding.html`; `assets/phulkari.js` (NP; load after `../../studio/lib/craft.js`) and
  `assets/phulkari.css`; the four function crops are in `assets/` and already credited; add one `cards[]` entry (with
  its `site` block) per card to `design.json`; the film block needs nothing.
- Each card: `data-function` HALDI / MEHENDI / SANGEET / RECEPTION; `--np-ground/--np-ink/--np-accent` from
  `NP.FN[fn]`; `NP.ground(#bg, fn)`; `window.ready = NP.panel(#cloth, fn)` (place, size and tacked edges come from
  `NP.PANELS[fn]`: never move them); the Jaggo adds `NP.gaagar(cx, base, {h: 220})` in its own `.layer` svg (a
  starting drawing: judge it at 3:1).
- Type: the wedding’s Google Fonts link; headline `tx np-pa np-120` with `lang="pa"` (ਮਾਈਆਂ, ਮਹਿੰਦੀ, ਜਾਗੋ) or
  `tx np-hero` (“Reception”), role `title`; everything else 40 px: guest line `.np-it` (role `subtitle`), date
  `.np-date`, time / venue / address / note plain, labels `.np-lab`, italic “of” before a space in `.np-f`.
- Layout: `.np-col` with 72 px margins (Maiyan `left: 384px`, Jaggo `left: 176px`; text never on the cloth);
  headline, +16 guest line, +32 date, +8 time, +8 place, +8 note (`.np-g16/.np-g32/.np-g8`).
- Colours: Maiyan #ebe2cc / #29324a ink / #c98a1f thread only (never text); Mehndi #2d4630 / #f2e9d6; Jaggo #1b1e2b /
  #efe5d1; Reception #6b1b1a / #f6ecda; kesri #e4a03c thread elsewhere; the cloth never recoloured.
- Same on every card: the stitch (3 px thread, 1 px twist and shadow, seed 37), the grain, the 120/96/56/40 ladder,
  one panel off the trim tacked on its card edges only, no other ornament, no divider, no Gurbani.
- May change: ground, panel, headline and slate copy, the column’s left edge, and the gaagar’s place on the Jaggo.

---

# Stage 2: the Maiyan, Mehndi, Jaggo and Reception cards

## 7. Plan for the four function cards (written before building)

Read for this stage: PRODUCTION.md and STUDIO.md in full; slate.json S04 and SLATE.md §S04; brief §2 (A1–A25, P1–P25),
§3.0, §3.4–3.6, §3.9, §3.12, §4, §6.3–6.5; culture-type.md §2.4, §3.1, §3.4–3.6, §3.9, §5.3–5.4; copy-deck.json
(HALDI/MEHENDI/SANGEET/RECEPTION/ANAND_KARAJ, en and pa); craft.js header; the pilot (sheet, wedding.html, rajwada.js);
the other nineteen slate entries (nothing borrowed: S06’s korvai and D13’s pallu are drawn bands, S09 floats a pinked
swatch; ours is a photographed cloth tacked off the trim); pin-haldi-mehendi.md and pin-other-functions.md with their
reference sheets (principles only: one idea, much paper, a quiet italic for the dress code, a serif title with an italic
line under it, correct plain data). Stage 1’s §1–§6 above stay as they are.

### 7.1 What every function card keeps (one hand)

- The stock (`NP.ground`), the panel (`NP.panel`, place and tacked edges from `NP.PANELS`, never moved), the stitch
  (3 px thread, 1 px twist and shadow, `Craft.rng(37)`), no other ornament, no divider, no Gurbani, no hashtag on the
  three poster cards.
- Two families, the wedding card’s Google Fonts link and `assets/phulkari.css` classes; the ladder 120 / 96 / 56 / 40.
- Poster order (§3.0, poster register) on the Maiyan, Mehndi and Jaggo, in one column:
  headline (Tiro Gurmukhi 120, `lang="pa"`, lh 1.55, untracked) → +16 the guest’s line (Alegreya italic 40, one
  invitation sentence naming Gurleen and the function in English) → +32 the date (Alegreya Medium 40) → +8 the time →
  +8 the venue → +8 the city → +32 one optional line (Alegreya italic 40).
- Data groups in reading order: the headline 1 (it heads the card, so it arrives first and inks in left to right), the
  guest’s line and the hosts 2, names 3, details 4.
- Facts verbatim from the slate (date_line, time_line, venue, address); the note line is written from the slate’s
  `notes`, which on these cards are guidance (the Jaggo’s is a sentence of 86 characters).

### 7.2 Maiyan (HALDI)

- Mood and palette shift: daylight on undyed khaddar #ebe2cc, surmai ink #29324a (9.9:1), the thread in #c98a1f (thread
  only, never text). Warmth comes from the cloth’s own gold floss, not from a turmeric wash (A4): the card stays about
  70% khaddar.
- In and around the system: the gold end panel (336 × 800, x 0–336, y 320–1120) tacked on its three card edges; the
  column moves right of it, centred in x 384–1008 (48 px gutter). Nothing drawn.
- Hierarchy: ਮਾਈਆਂ (321 px wide) → “Join us for Gurleen’s Maiyan” → Thursday, 18 November 2027 → At 11 in the morning
  → The Dhillon home → Model Town, Ludhiana → *Wear yellow*. The block (about 580 px) is tried hung from the panel’s
  top edge (the headline’s ink at y 320) and centred on the panel (y 720); chosen by eye.
- Optional line: “Wear yellow” (role `dress`), the Maiyan’s dress code, as a quiet italic.

### 7.3 Mehndi (MEHENDI)

- Mood and palette shift: an afternoon on the lawn: deep henna-leaf green #2d4630 with cream #f2e9d6 (8.6:1) and the
  kesri thread; the golden-orange floss band in the cloth is the warm note (the rani-and-parrot-green of a Punjabi
  mehndi without adding a colour).
- In and around the system: the floss-diamond panel (860 × 516, x 110–970, y 0–516) hangs off the top edge, tacked on
  its left, right and lower edges; the column is centred under it (x 72–1008). Nothing drawn.
- Hierarchy: ਮਹਿੰਦੀ → “Join us for Gurleen’s Mehndi” → Friday, 19 November 2027 → From 4 in the afternoon → The Dhillon
  home, the lawn → Model Town, Ludhiana → *Henna, boliyan and giddha*. Placed in the middle third (headline near
  y 620), so the cloth, the text and the calm foot read as three bands; the gap under the cloth is chosen by eye.
- Optional line: “Henna, boliyan and giddha” (role `note`), from the slate’s note “On the lawn: henna, boliyan and
  giddha”; its “On the lawn:” is left out because the venue line already reads “The Dhillon home, the lawn” (reported).

### 7.4 Jaggo (SANGEET)

- Mood and palette shift: night: #1b1e2b with #efe5d1 (13.3:1) and the kesri thread; the warm light is the five diya
  flames, flat kesri teardrops with a pale core, no glow (A2).
- In and around the system: the triangle-border strip (120 × 1865, x 0–120, y 27–1892) tacked along its right edge and
  both ends; the column centred in x 176–1008 (56 px gutter); the gaagar (`NP.gaagar`, 220 px pot, five diyas) in its
  own `.layer` svg (`#gaagar`, depth 1), on the column’s axis. First choice: at the head, above ਜਾਗੋ (the lit pot leads
  the procession, and the headline reads under its lamps), with the whole stack centred on the card; the foot is
  tried too. The drawing is judged at 3:1 and refined until it reads as a brass Punjabi gaagar, not a vase.
- Hierarchy: [gaagar] → ਜਾਗੋ → “Come out for Gurleen’s Jaggo” → Saturday, 20 November 2027 → From 9 at night → The
  Dhillon home → Model Town, Ludhiana → *With the gaagar through the lanes*.
- Optional line: “With the gaagar through the lanes” (role `note`, 33 characters), from the slate’s note “The Jaggo sets
  out from the house with the decorated gaagar and goes through the lanes”.

### 7.5 Reception (RECEPTION)

- Mood and palette shift: evening, formal, in the Bajwa family’s voice: madder #6b1b1a with cream #f6ecda (10.0:1) at
  full strength and the kesri thread; never a parchment colour (the flatlay set, A4).
- In and around the system: the wide lattice band (1080 × 221, y 1699–1920) across the foot, its saw-tooth end and
  mends on the trim, tacked along its top edge. Nothing drawn.
- Hierarchy (formal register, §3.9): “Reception” as the card’s head, a small display word in kesri, Alegreya SC 56
  (where the Anand Karaj card has ੴ at 56, so the formal pair shares one head size) → Sardarni Paramjit Kaur & / Sardar
  Kulwinder Singh Bajwa → request the pleasure of your company / at the reception of their son → (96 px of air)
  Harkirat Singh / *and* (kesri italic 40) / Gurleen Kaur in Alegreya SC 96, groom first on his family’s card → (96 px)
  Monday, 22 November 2027 → From 7:30 in the evening → Bagh-e-Punjab Banquet Lawns → GT Road, Jalandhar. Twelve lines;
  the block sits in the upper part of the field above the band, placed by eye.
- Optional line: none. The card already has twelve lines; the hashtag (#GurleenDaHarkirat) stays in the WhatsApp
  message, as on the Anand Karaj card. To be checked against a head-less variant (names alone, invite naming the
  function) in round 1.

### 7.6 Suite logic and risks for this stage

- One deliberate variable per card: ground and panel (and the panel’s edge: top band, left panel, hanging panel, left
  strip, foot band); the column moves with the panel; the poster three share one text architecture, the formal two
  another.
- Risks: (1) three cards with ivory diamonds on madder (wedding band, Mehndi, Reception): kept apart by scale, edge and
  ground, judged on the sheet; (2) the Maiyan thread #c98a1f on gold floss may vanish: judged at 2:1; (3) empty feet on
  the Maiyan and the Mehndi: the block’s height decided on the full card and the phone render; (4) the gaagar as clip
  art: judged at 3:1; (5) Gurmukhi shaping: ਮਾਈਆਂ (bindi on ਆਂ, no addak), ਮਹਿੰਦੀ (sihari before ਹ, tippi), ਜਾਗੋ
  (hora) at 3:1; (6) the film: headlines in group 1 so the text arrives top to bottom; every text image clear of its ink.

## 8. Build and render rounds (stage 2)

Built as planned in §7, with these differences (all deliberate, all seen on renders):
- **The Maiyan’s thread is madder #b5432a, not the slate’s #c98a1f.** The tacking stitch sits 10–14 px inside the
  panel’s edge, on the gold cloth, where #c98a1f is about 1.3 : 1 against the cloth’s mean (#a66b36) and vanished at
  2:1. Five threads compared on the panel corner at 2:1: #c98a1f and kesri faint; surmai read as a printed dashed line
  (its twist line disappears); cream read as a sewing pattern; madder, the slate’s Maiyan family colour and the colour
  of the khaddar ground between the panel’s floss, reads as thread. `NP.FN.haldi.thread` carries it; the accent stays
  #c98a1f and is never text. Reported as a slate issue.
- **The gaagar was redrawn** (`NP.gaagar`, same call). The stage-1 drawing read as a striped vase: a tall ovoid with its
  belly low, a long neck, three full-width stripes, a lens lid and 25 px pinhead flames. Now a Punjabi brass gaagar seen
  from a little above (horizontal circles as ellipses, ry 0.14 rx): low ring foot, round squat belly 208 px wide, a
  shoulder, a short neck, a flared and rolled lip whose top face is lit; lathe engraving in the suite’s stroke family
  (3 px line plus 1 px hairline at the shoulder and the lower belly, one hairline at the neck), clipped to the pot;
  five dough diyas (#e0c38f, oil #b8955c) round the mouth, two behind, two at the sides, one in front; flat almond
  flames in kesri with a pale core (#fbe3a4), 38 px (33 px behind), each leaning ±2 px from `Craft.rng(37 + 41)`.
  Brass #b0843a (olive-ochre, A3), engraving #5f3f13, the card’s tooth inside, no glow, no shading.
- **The poster cards share one headline line.** Instead of the planned positions (Maiyan hung from the panel’s top or
  centred on it, Mehndi near y 620, Jaggo stack centred), the Maiyan, Mehndi and Jaggo columns all start at y 787, so the
  three Gurmukhi headlines stand at the same height across the suite. On the Maiyan that puts the headline’s top bar
  (y 837–845) on the cloth’s madder seam (y 836–847) and the date’s baseline (y 1106) on the lower tacking run
  (y ≈ 1108): the type steps down from the cloth. Mehndi: 288 px from the cloth to the headline’s ink, a calm foot of
  555 px. Jaggo: the gaagar’s foot at y 739, 48 px above the headline’s line.
- The Jaggo’s `#gaagar` layer is depth 2 (above the cloth; §7.4 said 1; parallax is 0, so nothing moves).
- The Reception keeps its head (“Reception”, Alegreya SC 500 56 px, kesri, `.np-head .np-kesri`, new in
  `phulkari.css`) after the planned comparison with a head-less variant in round 3: the head-less card is quieter but
  leaves the function to a 40 px italic; with the head the card names its function at thumbnail size like the three
  poster cards, and the formal pair shares one head size (ੴ at 56 on the Anand Karaj card).
- `design.json`: four `cards[]` entries (file, function, headline, site block with lettering serif, emphasis event or
  names, align center, backdrop none, palette, and an explicit `textZone` that keeps the website clear of the cloth and
  the gaagar: Maiyan 36, 40, 57, 34; Mehndi 10, 40, 80, 34; Jaggo 17, 41, 76, 33; Reception 10, 18, 80, 54).
  `film.particles` lists open, haldi, mehendi, sangeet, wedding, reception, close (all none). No `order` key: the
  engine’s chronological default is already the Sikh order. The wedding card’s look is unchanged.

Every round: `render-design.cjs` (all five), `out/sheet.png` and `out/sheet-phone.png` once, then the changed cards and
crops through sharp or Chromium (scratch only).
- **Round 1** (0 problems, 0 warnings). Sheet, phone sheet, full Maiyan and Mehndi, gaagar at 3:1, the Maiyan stitch at
  3:1. Found: (1) the Maiyan block hung from the panel’s top left the card top-heavy with about 800 px of bare khaddar
  under it; mocked tops 303, 431, 560, 671, 900 and then 720, 800, 880 at phone size; (2) the Mehndi text hung under the
  cloth like a caption over a 720 px empty foot; mocked 620, 740, 860; (3) the gaagar read as clip art (above); (4) the
  Maiyan thread vanished on the gold (above).
- **Round 2** (0/0). The three columns on one line (then y 801; the Maiyan’s date baseline on the cloth’s lower edge);
  the gaagar redrawn and lifted; the madder thread; textZones. Sheet and phone sheet; ਮਾਈਆਂ, ਮਹਿੰਦੀ, ਜਾਗੋ at 3:1 (the
  bindi after the kanna of ਆਂ, ਈ as ੲ with its bihari; the sihari standing before ਹ with its hook over it, the tippi,
  the bihari after ਦ; the kanna and the hora on ਗ: all correct in Tiro Gurmukhi, `lang="pa"`, untracked); the gaagar
  at 3:1 in place; every panel’s stitch corners at 2:1 (Maiyan top and bottom, Mehndi, Reception: the runs meet on the
  corner holes); every small line at 1:1–1.6:1 (italic f spacing, the italic ampersand, curly apostrophes, lining
  figures, the Th ligature); full Maiyan, Jaggo and Reception at half size; the film contact sheet.
- **Round 3** (0/0, PDFs). The four `art.png` (P22), 1:1 crops (the Maiyan date against the cloth, the gaagar over
  ਜਾਗੋ), the phone render of the gaagar at 3:1 (the five flames read at 390 px), the Reception head against the
  head-less variant (kept). Found: the Maiyan headline’s top bar (y 851–859) sat 14 px under the cloth’s seam (y
  836–847), a near miss.
- **Round 4** (0/0, PDFs). All three columns moved to y 787 (the seam and the stitch alignments above). Sheet, phone
  sheet, 1:1 crop of the seam, the contact sheet re-made: nothing more to change.
- Measures (final). k-means, 6 clusters on 64×64: Maiyan #e8dfc9 81.2%, #9f683d 6.4%, #cac0ae 5.2%, #bb7a2e 4.4%,
  #8d5233 1.9%; Mehndi #304832 71.5%, #54634d 7.0%, #bd8e69 6.4%, #d1ad8d 6.3%, #a2654f 5.2%, #87362f 3.6%; Jaggo
  #1e212d 81.4%, #424045 6.2%, #8a5736 5.8%, #ac7437 5.1%; Reception #6d1e1d 75.8%, #823b33 9.8%, #955548 5.5%,
  #ab7460 3.8%, #be9078 2.8%, #d4b190 2.2%: each a flat ground plus the cloth and the type, no one-hue ramp. Worst text
  contrast (QA): Maiyan 9.4, Mehndi 8.1, Jaggo 12.5, Reception 9.5 (kesri head and “and” 5.0). Lines: 7, 7, 7, 12.

## 9. Film (stage 2 contact sheet)

`make-film.cjs … --contact-only` → `films/04-nanis-phulkari/out/contact.png`; make-film warnings: none. Timeline open 3
bars → Maiyan 3 → Mehndi 3 → Jaggo 3 → Anand Karaj 4 → Reception 3 → close 2, 69.3 s at 76 bpm (pahadi-bansuri in D,
seed 37), the community’s order.
- Frame 0 is the finished Anand Karaj poster (band, names, “and”, date, diamond). Each function scene opens on its
  card’s art (ground, cloth with its stitch, and on the Jaggo the gaagar), then the text arrives by data group: the
  Gurmukhi headline or “Reception” (1), the guest’s line or the hosts and invitation (2), the names (3), the details
  (4). Cusped arches are the only transition; nothing is cut off or doubled; the film ends on the held close frame.
- Layers: Maiyan, Mehndi, Reception L0 `bg` and L1 `cloth`; Jaggo adds L2 `gaagar` (ink x 488–695, y 484–738, nothing
  else in it). Every text image keeps 17 px or more of clear margin round its ink.
- **Engine hook (central decision, not built here):** in the Jaggo’s `#gaagar` layer, `g.gaagar` holds
  `path.gaagar-body`, the engraving and five `g.diya[data-diya="1…5"]` (back to front), each with its own `path.flame`
  and `path.core`, so a flicker can move the flames alone. The bagh hook on the Anand Karaj card is unchanged (§3).

## 10. Self-review A1–A25: the four function cards (any “yes” is a must-fix)

- A1 one-hue ramp: no. Each card is a flat ground at 71–81% with the cloth’s own madder, ivory and gold and the type
  (k-means in §8).
- A2 light paper cannot have: no. The diya flames are flat shapes, no glow, halo or sparkle; no vignette.
- A3 gradient metal: no. The gaagar is flat olive-ochre brass (#b0843a) with the card’s tooth; the lit rim is a flat
  plane; no sheen, no bevel.
- A4 known AI palettes: no. The Maiyan is about 81% undyed khaddar with surmai type and one gold cloth, not the haldi
  wash; the Reception’s madder keeps cream type at full strength and no parchment or gold flatlay colours.
- A5 near-repeats: no. The stitch varies inside its ranges as a hand does; the gaagar is turned, so exactly symmetric
  (its flames lean a little, as flames do); the cloth’s variation is the photograph’s.
- A6 broken geometry: no. The gaagar’s silhouette closes, the engraving is clipped to it, the diyas sit on one ring;
  every tacked run meets its neighbour on the corner hole.
- A7 mush at zoom: no. The crops are native or smaller; the gaagar, the stitch and the headlines read at 3:1.
- A8 inconsistent hand: no. One stroke family (3 px thread, 1 px hair) in the stitch and the gaagar’s engraving; no
  `ink` filter.
- A9 structural nonsense: no. The diyas stand on the gaagar’s rim; every cloth is held by stitches along its card
  edges; nothing hangs from nothing.
- A10 motif soup: no. One cloth per card, its stitch, and on the Jaggo one object (the gaagar with its lamps); nothing in
  the text zone.
- A11 figures and faces: no. No figures, hands, Gurus or Golden Temple.
- A12 cultural mash-up: no. Punjabi phulkari, a Punjabi Jaggo gaagar, Ludhiana and Jalandhar.
- A13 Western stand-ins: no.
- A14 pseudo-text in the art: no. Every word is live text; the cloth carries no inscription; no Gurbani.
- A15 background blank: no. No arch frame; each card is a cloth off the trim and a column of type.
- A16 wrong facts: no. Thursday 18, Friday 19, Saturday 20, Monday 22 November 2027 (computed); dates, times, venues and
  cities verbatim from the slate; “At” for the Maiyan ceremony, “From” for the gatherings.
- A17 boilerplate: no. “Join us for Gurleen’s Maiyan”, “Come out for Gurleen’s Jaggo”, the slate’s formal Bajwa
  wording; no exclamation, no emoji.
- A18 template furniture: no.
- A19 type effects: no. Real small caps (Alegreya SC), no shadow, outline or faux style.
- A20 type sprawl: no. Two families per card; the poster cards use two sizes (120, 40), the Reception three (96, 56,
  40); no script face.
- A21 upscale artefacts: no. Maiyan 1.0×, Mehndi 0.86×, Jaggo 1.0×, Reception 0.49×; levels only.
- A22 material that is not material: no. One card tooth per card; the gaagar carries the same tooth without fibre.
- A23 flatlay mock-up: no.
- A24 one image, many functions: no. Each function changes ground, cloth, the cloth’s edge and place, and the column;
  the Jaggo adds the gaagar; the Reception changes register (hosts, names, head).
- A25 film tells: no (contact sheet). Static art layers, no doors or petals; text arrives by group and ink, the
  Gurmukhi headlines whole, never letter by letter; one transition type; a held last frame. Music not heard at this
  stage.

## 11. Self-review P1–P25: the four function cards (any “no” is a should-fix; (must) items must pass)

- P1 one idea: yes. Each card is a piece of the family’s phulkari tacked onto plain card; the Jaggo adds its lamp.
- P2 empty paper: yes. Calm ground 71–81% of each card (of the text-free art: Mehndi 79%, Maiyan 87%, Jaggo 88%,
  Reception 90%); the site textZones keep 57–80% W × 33–54% H clear.
- P3 flat-ink economy: yes, with a note. One ground plus one ink and one thread colour per card (kesri also sets the
  Reception’s head and “and”); the Maiyan and Jaggo grounds are a little over 77% because they are type-led.
- P4 honest grounds: yes. Khaddar #ebe2cc; green #2d4630, night #1b1e2b and madder #6b1b1a, all tinted.
- P5 construction logic: yes. Panels exactly where the slate places them, tacked on their card edges only; the gaagar
  exactly symmetric; one asymmetry per card (the cloth off the trim).
- P6 one hand: yes. NP.LW across the suite: the stitch and the gaagar’s engraving.
- P7 deliberate imperfection: yes. Stitch from `Craft.rng(37)`, flame lean from `Craft.rng(78)`; renders identical
  (the determinism check passes).
- P8 named tradition: yes. Phulkari and bagh from Punjab; the Jaggo gaagar with dough diyas.
- P9 museum art (must): yes. Cleveland Museum of Art, CC0, at native size or smaller, levels only, credited in
  design.json (stage 1).
- P10 restrained metal: yes. No foil; the brass is a drawn object in flat colour.
- P11 hierarchy from size and space: yes on the poster cards (120 : 40 = 3 : 1, the headline and space carry the
  hierarchy); **no by the ratio on the Reception** (96 : 40 = 2.4 : 1), the same as the Anand Karaj card under the
  slate’s ladder: kept for the formal pair, reported.
- P12 typographic detail: yes. Real SC, lining figures, curly apostrophes (Gurleen’s), the italic ampersand, italic
  “and” and “of” with the f spaced.
- P13 the date as one unit: yes. Weekday, day, month and year in Alegreya Medium on every card.
- P14 scripts set properly (must): yes. ਮਾਈਆਂ, ਮਹਿੰਦੀ, ਜਾਗੋ in Tiro Gurmukhi, `lang="pa"`, lh 1.55, untracked; code
  points as the slate; bindi, sihari, tippi, bihari, kanna and hora checked at 3:1.
- P15 bilingual balance: yes. The Gurmukhi headline is each poster card’s hero, set at 120 in a face made for it.
- P16 air around the names: yes (Reception). 96 px of line-box air above and below the names; the widest name leaves
  195 px each side; nothing within 80 px of an edge but the cloth.
- P17 cultural precision (must): yes. Maiyan, Mehndi and Jaggo as Punjabi families write them; Sardarni and Sardar
  only; every full name has Kaur or Singh (the guests’ lines name the bride by her first name in the possessive, as
  the slate asks: “the guest’s line naming Gurleen”); ੴ stays on the Anand Karaj card only; no Gurbani.
- P18 specificity: yes. The Jaggo’s own object (a brass gaagar with dough diyas), phulkari, boliyan and giddha, the
  Dhillon home in Model Town, Ludhiana, and GT Road, Jalandhar.
- P19 practical completeness: yes, with a note. Date with weekday, time, venue and city on every card; the Maiyan’s dress
  code (“Wear yellow”); lines at most 33 characters on the poster cards; the Reception has 12 lines, but its slate
  wording “request the pleasure of your company” is 36 characters (about 34 asked): kept.
- P20 suite logic: yes. One grid, type system, date block, stitch and grain; each function changes one variable set
  (ground and cloth), and each card works alone.
- P21 phone legibility (must): yes. Everything 40 px or more; worst contrast 8.1 : 1 (kesri 5.0 : 1 on 56 px and the
  lone “and”); the phone renders and greyscale read.
- P22 text-free art: yes. Each `art.png` is a calm card with its cloth (and the gaagar), the text area clear.
- P23 Canva-safe: yes. Every word live text with a data-role; two families; tracking .08em at most.
- P24 print-ready: yes, with a limit (corrected in finisher round 1, review C11: this line said the crops were native
  at the PDF’s 2×, which holds only for the Reception band at 0.49×). Stitch and gaagar in SVG; no foil. The Maiyan,
  Mehndi and Jaggo crops are shown at 1.0×, 0.86× and 1.0× of the museum images, so those three cards are sharp to
  about 1080 px wide (3.6 in at 300 dpi); the limit is recorded in design.json (`print_limit`).
- P25 first and last frame: yes (contact sheet). The music’s cadence not heard at this stage.

## 12. The suite as a whole

- **One hand.** Five cards, one idea: a real phulkari cut straight, run off the trim and tacked with a running stitch;
  one type system (Alegreya with its SC cut, Tiro Gurmukhi; 120 / 96 / 56 / 40), one stroke family, one grain. Only
  two things are drawn, the bagh diamond and the gaagar, both at the stitch’s weights.
- **Rhythm.** The formal pair (Anand Karaj, Reception) hang their text from the top with the names at 96; the three
  poster cards share one headline line (y 787) with the same 16 / 32 / 8 spacing, so the suite reads as one system on
  the sheet. The cloth moves round the card in Sikh order: top band, left panel, hanging panel, left strip, foot band.
- **Each function’s mood.** Maiyan: daylight, undyed khaddar, one gold cloth, “Wear yellow”. Mehndi: henna green under a
  hanging canopy of floss diamonds. Jaggo: night, the procession border down the edge and the lit gaagar. Anand Karaj:
  surmai, ੴ, the bagh. Reception: madder, the Bajwa family’s formal voice, the lattice at the foot.
- **Nothing repeated as a template.** No two cards share a cloth crop, a cloth edge or a ground; the three ivory-on-
  madder cloths (wedding band, Mehndi, Reception) differ in scale (0.5×, 0.86×, 0.49×), edge and ground. The poster
  cards share their text architecture on purpose, as a suite would, and differ in everything around it.
- Risk left (judgement): the Maiyan and Mehndi are spare; the spareness is the point (P2), and the cloth carries the
  colour.

## 13. Handover (stage 2 finished)

The suite is complete: `wedding.html` (unchanged), `haldi.html` (Maiyan), `mehendi.html` (Mehndi), `sangeet.html`
(Jaggo), `reception.html`, on `assets/phulkari.js` (NP; the gaagar redrawn, the Maiyan thread madder) and
`assets/phulkari.css` (`.np-head`, `.np-kesri` added); `design.json` has all five cards with site blocks and the film
block in the community’s order. Final render 0 problems, 0 warnings, PDFs included; contact sheet with no warnings.
Open for central work: the diya flicker (hook in §9), the bagh stitching (§3), the music’s cadence, and a native
Punjabi proof of the three headlines and of “boliyan”, “giddha” and “gaagar” as romanised here.

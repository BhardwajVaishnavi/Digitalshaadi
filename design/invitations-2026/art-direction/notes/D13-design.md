# D13 Paithani Shot Silk: designer's notes

Designer: D13 designer. 6 December 2026. Brief: `slate.json` id D13 and `SLATE.md` § D13. A single: `wedding.html`
(Shubhvivah) and `engagement.html` (Sakharpuda), Marathi Hindu, Pune.

## 1. Plan (written before building)

### 1.1 The idea in one sentence

Each card is a length of Paithani photographed flat in daylight: a plain shot-silk body that carries the type, and a
pallu across the foot woven cell by cell on a 6 px pick grid (bangdi mor peacocks in their bangles, all facing right,
with the asawali creeper running between them), joined to the body by a narali edge of counted zari teeth. Nothing is
illustrated: every motif is a weaver's naksha (graph-paper pattern) typed into the motif script as rows of cells.

### 1.2 Grid and margins (px on the 1080 × 1920 card)

- **Axis and column.** One centred column on x = 540. Outer margin 72 px (slate), so the column is x 72–1008
  (936 px); in practice the widest line is the names (818 px, x 131–949) and every detail line is 400–630 px wide.
  Nothing essential within 80 px of an edge.
- **The pick grid.** 6 px cells aligned to x = 0 (180 columns across the card) and to the pallu's top line. Every
  pallu motif, stripe and bangle sits on whole cells; nothing in the pallu is finer than a cell, except the narali
  teeth, whose sides step 4 px (one warp group) per 6 px pick.
- **Wedding (pallu 30 %).** Text y 235–1202, measured from the fonts (Yeseva One cap height 73 px at 104 px; Tiro
  Latin cap 29 px at 40 px, x-height 20 px; शुभविवाह ink 71 px above and 23 px below its baseline at 80 px). Baselines:
  invocation 280; शुभविवाह 389; hosts 511; invitation 563 / 615; names 790 (cap top 717: 92 px of air above, 83 px below
  to the parents' cap line, so more than one name-height each side, P16); parents 902 / 954; date 1072; muhurt 1129;
  venue 1186. Names and date sit inside y 600–1300 (film poster crops). The zari line is y 1285–1288; the narali teeth
  rise from y 1344 to 1320; the pallu fills y 1344–1920.
- **Engagement (pallu about 22 %).** Fewer lines, more air, the block centred optically in the silk above the pallu:
  invocation, the two families' line and the invitation, the honorifics, the names, then date, time, venue and
  address. Pallu top line y 1494, teeth 1470–1494, zari line 32 px above the teeth.

### 1.3 Stroke family

There are no drawn strokes. The "hand" is the loom: a 6 px pick (row of cells), a 6 px warp cell, a 4 px warp group in
the narali teeth, a 1 px pick rib (the shadow between two picks inside a woven area), and the one 3 px × 120 px zari
line. No `ink` filter anywhere (the grid is exact geometry), no grain filter on the art (the texture is the weave;
the film adds grain 0.02), no paper filter.

### 1.4 Motif vocabulary and how it is drawn (`assets/paithani.js`, shared by both cards)

`PS` (Paithani Shot) is loaded after `craft.js` and draws everything from seeded data (`Craft.rng(91)`):

- `PS.silk({warp, weft, y0, y1, seed})`: the shot-silk body. The warp colour fills the card; the weft is a lighter
  shot colour laid as a 3 px stripe on a 12 px period (horizontal, because the weft runs across the cloth and the
  pallu sits at the end of the warp) at about 8 % contrast. Each stripe varies a little in strength (seeded, as silk
  slubs do) so the body is cloth, not a ruled pattern.
- `PS.narali(y, {module: 32, picks: 4})`: one row of zari teeth on a 32 px module, each 4 picks tall, stepping 4 px a
  side per pick, standing on a one-pick rani line. A few teeth are a warp group off (seeded): a slightly uneven edge.
  The teeth appear nowhere else (risk 7: no triangle divider).
- `PS.pallu({y0, rows, bands})`: composes a cell grid (180 columns × rows) from bands: weft stripes (single picks of
  rani, peacock blue or parrot green on zari), the bangdi mor row and the asawali band. Then it run-length encodes each
  pick: every run of one colour in one pick is drawn as one bar 6 px tall with 1.5 px rounded ends, so vertical edges
  show the small notches of interlocked weft (the woven tell), and a 1 px rib at the foot of each pick inside coloured
  runs gives the picks. The zari ground is one flat field with the same ribs at lower strength.
- Nakshas (cell patterns typed as text rows): the bangdi mor peacock (about 26 × 26 cells, facing right: crest of
  three, head with a zari eye and a rani beak, blue neck and breast, parrot-green wing with a rani covert band, a long
  parrot-green train with three eyes curving down the bangle's inner edge, rani legs on the bangle) inside a rani
  bangle two cells thick (a circle rasterised on cell centres, 34 cells across). The asawali creeper is a one-cell
  parrot-green stem on a stepped wave with leaves and five-cell rani flowers with zari hearts, running between the
  bangles and off both edges of the card.
- **Faults.** After the grid is composed, `Craft.rng(91)` moves two or three picks per motif row by one cell (a run
  that overshoots or stops short), never on an eye, beak or crest, so the peacocks are the same naksha woven with a
  weaver's errors, not drifting drawings (A5). The narali has its own seeded unevenness.
- `PS.zariLine(cx, y)`: the one zari line, 3 × 120 px, in the body layer (part of the cloth, not a text divider).

Layers: `#bg` (the body and the zari line, depth 0) and `#pallu` (narali and pallu, depth 0: one cloth). Everything
is still in the film.

### 1.5 Type scale (two families: Yeseva One, Tiro Devanagari Marathi)

| Role | Family | Size / line-height | Tracking | Colour |
|---|---|---|---|---|
| Names (both cards) | Yeseva One 400 | 104 px / 1.1 | 0 | ink |
| शुभविवाह (title, wedding) | Tiro Devanagari Marathi, `lang="mr"` | 80 px / 1.55 | 0 (never) | zari |
| Invocation (both) | Tiro Devanagari Marathi, `lang="mr"` | 44 px / 1.55 | 0 | ink |
| चि. सौ. कां. and चि. (engagement) | Tiro Devanagari Marathi, `lang="mr"` | 44 px / 1.55 | 0 | ink, centred over each name |
| Hosts, invitation, parents | Tiro Devanagari Marathi italic (its Latin) | 40 px / 1.3 | 0 | ink |
| Date (both) and the muhurt (wedding) | Tiro Devanagari Marathi roman, `lnum` | 44 px / 1.3 | 0 | ink |
| Engagement time, venue, address | Tiro Devanagari Marathi roman, `lnum` | 40 px / 1.3 | 0 | ink |

Four sizes a card (104 / 80 / 44 / 40 on the wedding; 104 / 44 / 40 on the engagement). Lining figures on every date
and time (Tiro's Latin figures are old-style by default). Sau. and Shri. keep their full stops; real ’ and “ ”; the
italic ampersand of Tiro in the hosts and parents, Yeseva's own ampersand in the names (to be judged at 300 %).
Hero-to-body ratio is 104 : 40 = 2.6 : 1 by size (P11 asks 3 : 1); Yeseva's weight carries more presence than its
size, and the ladder is the slate's. I will judge it on the render and record it in the self-review.

### 1.6 Colour

- **Wedding.** Hirva body: warp #24502f, weft a yellower, lighter green (shot) at about 8 % contrast. Ink #f6ead1
  (7.8 : 1). Zari #e0b04c (4.6 : 1) has one job in the type: the event word शुभविवाह at 80 px; in the cloth it is the
  narali, the zari line and the pallu ground. Rani #b0245e, peacock blue #1d5a8a and parrot green #4c9a3c are pallu
  thread colours only, never text.
- **Engagement.** Purple body #5c1f45 shot with a rani weft; ink #f6e8d0 (10.0 : 1); zari (6.0 : 1) for the event word
  "Sakharpuda" inside the invitation line, so zari keeps the same one job on both cards; the same pallu threads.

### 1.7 How the engagement varies the wedding

Same loom, same naksha, same type system. It changes two deliberate variables (A24): the colourway (purple shot with
rani, "the first sari") and the pallu (about 22 % instead of 30 %, with only the bangdi mor row between stripe sets;
the wedding adds an asawali band below it). It carries fewer lines (no Marathi title, no parentage), so it reads in a
glance and stands on its own months before the wedding card: invocation, "The Joshi and Patwardhan families / invite
you to the Sakharpuda of", चि. सौ. कां. over Ketaki and चि. over Omkar, the date, "At 11 am · Lunch to follow", and the
venue with Karve Road, Pune on its own line (the venue fact and the address fact, so the city is on a card that stands
alone; one 36-character line would break the 34-character rule).

### 1.8 Film block

From the slate: `preset` charukeshi-santoor, `tonic` E, `seed` 91, `transition` fade, `arch` null, `particles` none on
open, engagement, wedding and close, `parallax` 0 (a textile), `vignette` 0, `shimmer` 0, `grain` 0.02; `paper`
#24502f and `gold` #e0b04c. Single with an engagement card: open → engagement → wedding → close (the engine's default
order). `data-group`: wedding invocation and शुभविवाह 1 (the heading arrives top-down), hosts and invitation 2, names
and parents 3, date and venue 4, the muhurt 5 so it is the last line to arrive (slate); engagement invocation 1,
families and invitation 2, honorifics and names 3, details 4. Engine work (the silk turning, the bangdi mor weaving
up) is a central decision: nothing from me, but the body and the pallu are separate layers so it can be added.

### 1.9 Risks I will watch

1. Pixel art instead of weaving: square pixels read as a video game. Counter: weft runs with rounded ends, pick ribs,
   motifs designed as nakshas with weaving logic, not as drawings snapped to a grid.
2. Moiré: the 12 px body stripe and the 6 px pick ribs at 0.36 scale (phone) and in the film. Test at 390 px and on the
   contact sheet; keep the ribs faint.
3. Mirrored peacocks: every peacock faces right, on both cards.
4. Marathi shaping: श्री, गणेश, प्रसन्न, शुभविवाह, चि. सौ. कां. at 300 %, `lang="mr"`, never tracked, dandas U+0965.
5. Twelve-line wedding card: the brief's rhythm (one name-height of air round the names) against a pallu that takes
   30 %: baselines above; text ends at y 1202.
6. No kuldevata line (risk 6), no Ganesha figure, no lotus, no florals in the body.
7. Colour count: six colours on each card (ground, ink, zari and three threads) against P3's 3–5. The three threads
   live only in the pallu and must stay small; judge in the k-means and greyscale checks.
8. A5 against the slate's weaving faults: two or three single-pick faults per motif row, never on the face of a
   peacock, so they read as a loom's errors and not as drift.
9. Distance from D12 (a plain gold kasavu kara at the foot of an off-white cloth) and S06 (korvai teeth on a border
   down the left): this is a dark shot-silk body with a coloured tapestry pallu and narali teeth only on its edge.

## 2. What changed while building (7 December 2026)

- **The pallu bands.** The plan's wedding pallu (bangdi mor, then asawali) looked sparse in the first cloth preview, and a
  lone asawali at the foot read as a hanging garland. Built: wedding (96 picks from y 1344) = rani pick, zari–blue–zari,
  asawali, stripe set, bangdi mor, stripe set, asawali, stripe set cropped by the foot; Sakharpuda (71 picks from
  y 1494) = rani pick, zari–blue–zari, bangdi mor, stripe set, asawali, stripe set. A stripe set is zari, rani, zari,
  blue, zari, one pick each.
- **The nakshas.** The bangdi mor is a 34 × 34-cell naksha (bird and bangle in one box) rather than 26 × 26. The asawali
  flower is a six-cell rosette (rani petals, peacock-blue heart) on a one-pick stalk, standing on the creeper's crests and
  hanging from its troughs; leaves are 4 × 4 cells where the stem climbs or falls. The asawali band is 21 picks.
- **Faults (A5).** The first build kept faults off the peacocks' faces only. After the A5 check the whole bird, the
  bangle and the flowers are locked, so the three peacocks on each card are cell-for-cell identical (checked in a
  script); the slate's two or three faults per motif row fall on the creeper's stem and leaves only.
- **Zari ground.** Each 6 px pick of the zari ground lies at a seeded 55–100 % strength over a deeper zari #cf9f45, so
  the pallu reads as gold thread in daylight instead of a printed yellow. No gradient anywhere.
- **Narali.** A seeded short tooth had landed on the axis, right under the zari line; the teeth within 80 px of the
  axis are now always whole. Two teeth on the wedding edge keep their top picks one 2 px warp off.
- **Type.** Hosts in Tiro's italic (the slate's fonts note), with the invitation and the parentage. On the Sakharpuda the
  event word "Sakharpuda" is roman zari inside the italic line (zari keeps its one job: the event word on both cards);
  चि. सौ. कां. and चि. are centred over the measured "Ketaki" and "Omkar" (centres x 299 and 773, चि. 2 px right for
  its full stop); the block moved down so the air above the invocation (351 px) matches the air below the address to the
  zari line (357 px), and the names unit has 80 px above it. The closing danda of the invocation is pulled in by 0.16 em
  (a margin on प्रसन्न, not tracking) because न्न carries a wider side-bearing than श्री.

Final layout (baselines, px): wedding invocation 280, शुभविवाह 389, hosts 511, invitation 563 / 615, names 790,
parents 902 / 954, date 1071, muhurt 1128, venue 1186, zari line 1285–1288, narali 1320–1344; Sakharpuda invocation
392, families 496, invitation 548, honorifics 682, names 788, date 906, time 962, venue 1018, address 1070, zari line
1435–1438, narali 1470–1494.

## 3. Render rounds

1. **First build.** `render-design.cjs`: 0 problems, 0 warnings. Looked at the sheet, the phone sheet, 300 % crops of
   every Devanagari line, the names, the small italic lines and the pallu at 1 : 1 and 2 ×. Found: the closing danda
   sat further from प्रसन्न than the opening one from श्री; the Sakharpuda block sat high with 385 px below it and
   331 px above; a fault had landed on the centre peacock (A5); the zari ground read as flat yellow.
2. **Fixes.** Danda pulled in, block lowered 20 px, peacocks locked whole, zari woven per pick. 0 / 0. Looked at the
   sheet, a 2 × pallu crop, both `.art.png` and greyscale copies (all read), the honorifics over the names, the event
   word and the narali at 3 ×, and the phone renders at 2 × (no moiré in the body stripes or the pallu).
3. **Fixes.** The axis tooth made whole. 0 / 0 (with PDFs). Looked at the phone sheet and a 3 × crop of the narali.
   Measured the names' air: the Sakharpuda had 70 px above its honorifics (less than the 77 px name height).
4. **Final.** Honorifics, names and details moved down 10 px (80 px above, 82 px below). `render-design.cjs`:
   **0 problems, 0 warnings**, text zones wedding 10 / 11 / 80 / 53 and Sakharpuda 10 / 17 / 80 / 42.

Film: `make-film.cjs --contact-only`: no warnings; timeline open → engagement → wedding → close, 39.9 s, 78 bpm.
Contact sheet: frame 0 is the wedding with the names and the date over the finished cloth; the cloth is drawn as two
still layers and never moves; text arrives by group (invocation and शुभविवाह, then hosts and invitation, parentage,
venue, and the muhurt last); the Sakharpuda's honorifics arrive just before the names; the close holds the names and
the date on a still frame; nothing is cut or doubled; one transition type (fade, cross-dissolve, never to black).

Colour, measured on the final renders. Nearest-ink share at full size: wedding ground 65.7 %, zari 24.4 %, rani 3.2 %,
ink 2.6 %, parrot 2.3 %, blue 1.9 %; Sakharpuda ground 74.4 %, zari 17.6 %, rani 3.0 %, ink 2.2 %, blue 1.5 %, parrot
1.3 %. k-means (6 clusters, 64 × 64): wedding #25512f 66.7 %, #d3a549 11.0 %, #4b6c48 8.5 %, #6b8563 7.7 %,
#a07256 4.2 %, #adb599 1.8 %; Sakharpuda #5f1f46 83.7 %, #7a4155 6.4 %, #8c5b6f 5.6 %, #a9828a 1.8 %, #be7550 1.6 %,
#d0b6ad 0.9 %.

## 4. Self-review against brief §2 (both cards)

W = wedding (Shubhvivah), S = Sakharpuda. A-items: "no" means the tell is absent (pass). P-items: "yes" means met.

### A1–A25: does it look AI-made?

- **A1 One-hue ramp. No (both).** Each card is one flat field (green 65.7 %, purple 74.4 % at full size) plus zari and
  three thread inks of unrelated hue. Honest note: at 64 px the Sakharpuda's clusters fall mostly on one purple line,
  because the cream text and the weft stripes blend into the ground at that size; the field itself is flat and the
  pallu's zari cluster (#be7550) is off that line.
- **A2 Light paper cannot have. No (both).** No glow, halo, bokeh, sparkle or vignette; film vignette 0, shimmer 0.
- **A3 Gradient metal. No (both).** Zari is flat #e0b04c (an ochre at 41°, not a #FFD700 yellow) laid pick by pick over a
  deeper zari; no gradient, bevel or sheen.
- **A4 Known AI palettes. No (both).** Tinted green and purple grounds; no haldi wash, flatlay set, champagne ramp,
  white or black.
- **A5 Near-repeats. No, with the slate's faults declared (both).** The three bangdi mor are one naksha stamped cell for
  cell (identical inside the ring, checked in a script), the bangles one formula, the creeper one 30-cell wave with a
  crest on the axis, the narali one 32 px module. The slate's weaving faults are kept small and away from any unit a
  reviewer would overlay: W has 7 single-cell faults in three motif bands, S has 5 in two, all on the creeper's stem
  and leaves; two narali teeth on W and S have their top picks one 2 px warp off. A strict reading of A5 could still
  call the creeper faults drift; they are the slate's "two or three misplaced picks per motif row", fixed by
  Craft.rng(91).
- **A6 Broken geometry. No (both).** Bangles are true circles on cell centres; the creeper is one continuous woven line
  (risers filled so the weft never skips); the narali steps 4 px a side per 6 px pick.
- **A7 Mush at zoom. No (both).** At 300 % every run is a crisp bar with rounded, interlocked ends and a faint pick rib.
- **A8 Inconsistent hand. No (both).** One loom: 6 px cell and pick, 1 px rib, 2 px warps in the narali, the 3 px zari
  line; no ink filter, no drawn strokes.
- **A9 Structural nonsense. No (both).** The creeper stops at each bangle and continues beyond it, never in front of
  one; flowers stand on stalks joined to the stem; the peacocks stand on their bangles.
- **A10 Motif soup. No (both).** Three motif types (bangdi mor, asawali, narali) plus weft stripes; one listed prop
  (peacock); the bangdi mor row is the focal point; nothing in the text zone.
- **A11 Figures and faces. No (both).** Woven birds only; no figure, hand or deity; Ganesha is invoked in text only.
- **A12 Cultural mash-up. No (both).** All Paithani and Marathi.
- **A13 Western stand-ins. No (both).**
- **A14 Pseudo-text. No (both).** The art has no letter-like marks; every word is live text.
- **A15 Background blank. No (both).** No arch or four-sided frame: a plain body over a woven pallu.
- **A16 Wrong facts. No (both).** 22 May 2027 is a Saturday and 14 March 2027 a Sunday (computed); dates spelled out;
  "at" on both times, no "onwards".
- **A17 Boilerplate. No (both).**
- **A18 Template furniture. No (both).**
- **A19 Type effects. No (both).** Tiro's real italic is loaded (ital 0 and 1); no faux styles, small caps, shadow or
  outline.
- **A20 Type sprawl. No (both).** Two families; W four sizes (104 / 80 / 44 / 40), S three (104 / 44 / 40); no script.
- **A21 Upscale and fill artefacts. No (both).** All vector.
- **A22 Material that is not material. No (both).** One material, the weave (weft stripes in the body, picks and ribs
  in the pallu); no noise layer.
- **A23 Flatlay mock-up. No (both).**
- **A24 One image, many functions. No.** S changes the colourway (purple shot with rani), the pallu (71 picks, bangdi
  mor first and one asawali) and the text (no title or parentage; the families' line; honorifics; the event word inline).
- **A25 Film tells. No (contact sheet).** Still cloth (parallax 0), text inks in by line and group, Devanagari by line,
  one transition type, no fade to black, held end frame, no particles. The music is central.

### P1–P25: premium craft

- **P1 One idea. Yes (both).** A Paithani photographed flat: the plain shot body carries the type, the pallu is the one
  hero of the art.
- **P2 Empty paper. Yes (both).** Calm silk 65.7 % (W) and 74.4 % (S); measured text zones 80 × 53 % (W) and 80 × 42 %
  (S); the importer's 55 × 45 % floor falls on calm silk on both.
- **P3 Flat-ink economy. No (both, declared).** One ground in range, cream ink, zari with one job in the type (the
  event word), rani 3.2 % / 3.0 %; but six inks in all against 3–5: peacock blue (1.9 / 1.5 %) and parrot green
  (2.3 / 1.3 %) are the slate's Paithani thread colours and live only in the pallu. Not fixed: dropping either loses the
  peacock or the creeper.
- **P4 Honest grounds. Yes (both).** #24502f and #5c1f45 with cream #f6ead1 / #f6e8d0.
- **P5 Construction logic. Yes (both).** 6 px grid from x 0 and from the pallu's top line; bangles on a 360 px pitch
  centred on the axis (x 180, 540, 900); asawali crest on the axis; narali module 32 px with a tooth on the axis; the
  pallu runs off the foot and both sides on purpose, its last stripe set cropped once at the wedding's foot.
- **P6 One hand. Yes (both).** One loom script and one type system for the pair.
- **P7 Deliberate, consistent imperfection. Yes (both).** Seeded faults, slub-varied weft stripes and zari picks, two
  uneven narali teeth; no Math.random; identical on every render.
- **P8 Named tradition. Yes (both).** Paithani (Paithan and Yeola): bangdi mor, asawali, narali and a zari pallu on a
  shot body, built as picks and counted warps, every peacock facing right.
- **P9 Museum art. Not applicable** (no museum art).
- **P10 Restrained metal. Yes (both).** No foil; zari is a flat woven colour; the 3 px zari line is cloth.
- **P11 Hierarchy from size and space. Partly: no on the ratio (both).** Three or four sizes, hierarchy from size and
  space, one display face and one Indian-script face; but hero-to-body is 104 : 40 = 2.6 : 1, under 3 : 1. The slate
  fixes the ladder, and 104 px is the most "Ketaki & Omkar" can take on one line inside the 936 px column (120 px would
  be 944 px); Yeseva's weight gives the names more presence than the ratio says. Fixing it means names on two lines,
  which the slate rules out.
- **P12 Real typographic detail. Yes (both).** Lining figures everywhere (`lnum`: Tiro's are old-style by default),
  real italic, Tiro's italic ampersand in hosts and parentage and Yeseva's in the names, a middle dot in "At 11 am ·
  Lunch to follow", Sau. and Shri. with full stops. No small caps are used, so no SC cut is needed.
- **P13 The date as one unit. Yes (both).**
- **P14 Scripts set properly (must). Yes (both).** Tiro Devanagari Marathi with `lang="mr"` on every Devanagari run
  (the Marathi श in गणेश and शुभविवाह), no letter-spacing, line-height 1.55; shaping checked at 300 %: श्री, गणेश,
  प्रसन्न (प्र and the न्न conjunct), शुभविवाह (ु under श), चि. सौ. कां. (au-matra, anusvara); dandas are U+0965
  (checked by code point).
- **P15 Bilingual balance. Yes.** W: शुभविवाह at 80 px in zari is the display word of the card, in a true Devanagari
  face; the invocation (both) and S's honorifics at 44 px against 40 px Latin.
- **P16 Air around the names. Yes (both).** W: 89 px above, 79 px below the 77 px names; S: 80 px above the honorifics
  and names, 82 px below; names 131 px from each side; no text within 80 px of an edge.
- **P17 Cultural precision (must). Yes (both).** ॥ श्री गणेश प्रसन्न ॥ once, top centre, in its own face; no kuldevata
  line; W uses Sau. and Shri. only; S uses चि. सौ. कां. and चि. with "The Joshi and Patwardhan families"; Shubhvivah and
  Sakharpuda; the muhurt to the minute.
- **P18 Specificity. Yes (both).** A Paithani and a Pune mangal karyalaya.
- **P19 Practical completeness. Yes, with one long line (both).** Date with weekday, "Shubhmuhurt at 11:35 am", "At 11 am
  · Lunch to follow", venue and city on each card; Erandwane and the wedding lunch go in the WhatsApp message (slate).
  W has 11 lines, S 9. W's "request the honour of your presence" is 35 characters (the slate's words, kept); S's venue
  and address are two lines (the one-line form would be 36).
- **P20 Suite logic. Yes.** Same grid, loom, nakshas and type; S changes colourway and pallu; each card stands alone.
- **P21 Phone legibility (must). Yes (both).** Smallest text 40 px Latin and 44 px Devanagari; cream 7.8 : 1 (W) and
  10.0 : 1 (S); zari 4.6 : 1 at 80 px (W) and 6.0 : 1 at 40 px (S); phone renders and greyscale copies read.
- **P22 The text-free art is still art. Yes (both).** The `.art.png` files are the plain silk, zari line, narali and
  pallu, with the text zone calm.
- **P23 Canva-safe. Yes (both).** Every word is live text with a `data-role` (S's honorifics carry the slate's roles
  bride and groom); two families; no tracking; no faint small lines. Yeseva One must be confirmed in Canva (slate note;
  fallback Bodoni Moda Black at 60 px and up).
- **P24 Print-ready. Yes (both).** All vector; no raster, no foil, no Canva Pro element.
- **P25 First and last frame. Yes.** Frame 0 is the finished wedding poster (names and date on the complete cloth); the
  film ends on a held frame; one transition type; every motion is ink arriving on still cloth.

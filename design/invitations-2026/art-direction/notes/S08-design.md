# S08 Sanjhi Cutwork: designer's notes (stage 1: the system and the wedding card)

Designer, stage 1 of 2. 6 December 2026. The brief is S08 in `slate.json` and `SLATE.md`. A second
designer builds the haldi, mehendi, sangeet and reception cards on this system afterwards.

## 1. Plan (written before building)

### The idea in one sentence

One white sheet, cut with scissors in the Sanjhi way of Mathura and Vrindavan, lies a paper's thickness
above a flat sindoor underlay that shows only through the cuts: a kadamb tree on the Yamuna bank rising
from the bottom-left corner, a creeper hanging down the right edge, and the wedding's own cut object,
a lotus pond, between them; the text sits on the uncut field.

### Grid and margins (px at 1080 × 1920)

- **The sheet is the whole card**: one SVG path, the card rectangle minus every hole, `fill-rule:
  evenodd`. No hole comes within **44 px** of the trim (a stencil keeps an uncut margin to hold it).
- **Text axis x 540.** Uncut text field **x 160–920** (760 px). Measured in the slate fonts, the widest
  wedding line ("request the honour of your presence", 40 px italic) is 626 px, x 227–853, so every
  line clears the field's sides by at least 67 px. No cut enters the field above y 1374.
- **Wedding baselines** (ink box in brackets, from measured ascents and descents):

  | Line | Baseline | Ink y |
  |---|---|---|
  | ॥ श्री गणेशाय नमः ॥ | 200 | 159–201 |
  | शुभ विवाह | 346 | 266–368 |
  | Smt. Rashmi & Shri Manoj Goyal | 468 | 437–479 |
  | request the honour of your presence | 524 | 493–535 |
  | at the wedding of their daughter | 580 | 549–591 |
  | Vrinda | 754 | 653–757 |
  | with | 824 | 790–825 |
  | Keshav | 960 | 859–962 |
  | son of Smt. Seema & | 1052 | 1021–1063 |
  | Shri Vinod Bansal | 1108 | 1077–1109 |
  | Friday, 23 April 2027 | 1208 | 1176–1219 |
  | Baraat at 9 pm · Pheras at 4:30 am | 1270 | 1239–1280 |
  | Yamuna Pulin Lawns, Vrindavan | 1326 | 1295–1334 |

  Group gaps 62–69 px; 62 px of air above "Vrinda" and 59 px below "Keshav" (P16 floor 40 px), 33–34 px
  either side of "with". Names and date inside y 600–1300; every line inside x 72–1008, y 144–1700.
- **Zones for the cut art.** Grove foot y 1374–1876 across the card; the kadamb x 44–600 (one branch
  climbs the left margin, x 44–150, to about y 1060); the creeper x 924–1036 from y 48 to the pond,
  curling left along the top edge only above y 119 (40 px over the invocation); the card's object slot
  x 560–1036, y 1540–1876 (the wedding's lotus pond). The top-left quadrant stays uncut paper.

### The cut family (one hand for the suite)

| Measure | Value | Use |
|---|---|---|
| bridge | 5 px | paper left between two cells of one motif (veins, midribs, bark, petal partitions) |
| gap | ≥ 8 px | paper between two motifs, or between a stem and what grows from it |
| slit | 4 px | a narrow cut: stems, petioles, tendrils, water lines |
| margin | 44 px | uncut border at the trim |
| clearance | 40 px | from any cut to any line of text |
| scissor run | 8–14 px | every curved edge is a polygon of nearly straight runs, lengths seeded |
| nick | 1–2 px | an over-cut at sharp convex corners of a hole (turn > 70°), about half of them, seeded |
| near-circle | 11–22 sides, ±1–1.5 px | no true circle anywhere (the sangeet moon: 22 sides, ±1.5 px) |
| shadow | offset 1.5, 1.5; blur 2 px (σ 1); underlay's darkest tone at 22% | its own layer `#shadow` |

There are no strokes: every edge in the art is the boundary of the one sheet path, so the line weight
is the bridge width and nothing else (A8). No `ink` filter (the irregularity is drawn: the runs and
nicks). Nothing is mirrored: each leaf's two halves differ in width (about 0.86–1.0) and its veins
alternate rather than oppose; the composition is asymmetric. Every random choice is `Craft.rng(61 + n)`.

**Planes and materials.** The underlay is a flat colour with 2.5% grain. The sheet is `#f3f1ea` with a
1% laid texture (laid lines every 8 px, chain lines every 212 px) and a faint tooth. The shadow is a copy
of the sheet path, offset and blurred, in the underlay's darkest tone at 22%, drawn between the two.

**Validation, in the page, on every render** (so no card can ship with an island): (1) a flood fill on
a 2 px raster from the margin reaches every paper pixel, so the sheet is one piece; (2) the smallest
distance between any two holes, and from any hole to the trim, is at least 4 px, so every bridge is at
least 4 px wide; (3) no hole enters the text field's keep-out. A failure is a `console.error`, which
`render-card` reports as a problem. The numbers are also kept in `window.SJ_CHECK`.

### Motif vocabulary (three motif types a card)

1. **Kadamb** (Neolamarckia cadamba), the tree of the Yamuna banks in Braj. Trunk and branches are
   tapered bands split by 5 px bark bridges; leaves are large ovate kadamb leaves in opposite pairs, each
   a midrib and three alternate veins as bridges (six to eight cells); the flowers are its round
   heads, each a near-circle centre ringed by 11–13 teardrop rays (a sunburst).
2. **Creeper** (lata) down the right edge: one slit stem broken at each node, alternate ovate leaves on
   slit petioles (a midrib and two veins), small five-petal flowers, two curled tendrils.
3. **The card's object.** Wedding: the lotus pond, four staggered rows of water slits, two floating
   pads and one raised pad (near-ellipses with a notch and radial vein bridges), one open lotus of seven
   petal cells and one bud, on slit stems.

### The shared script: `assets/sanjhi.js` (namespace `SJ`, needs `craft.js`)

- Constants: `SJ.CUT` (the table above), `SJ.FIELD` (text field), `SJ.SLOT` (object slot),
  `SJ.SHADOW`, `SJ.TONES[fn]` (underlay, deep, ink, accent per function).
- Primitives, each returning hole polygons (arrays of points): `SJ.leaf(o)`, `SJ.sunburst(o)`,
  `SJ.slit(points, o)`, `SJ.nearCircle(o)`, `SJ.petalFan(o)`, `SJ.pad(o)`, and `SJ.cut(poly, o)` (the
  scissor runs and nicks every hole goes through).
- Compositions: `SJ.grove()` (kadamb and creeper, identical on every card) and `SJ.lotusPond()`.
- `SJ.validate(holes)` and `SJ.render({fn, object})`, which builds the three layers (`#underlay`,
  `#shadow`, `#sheet`), validates, and resolves `window.ready`.

### Type scale (one ladder: 140 / 96 / 44 / 40)

| Role | Family | Size | Line-height | Tracking | Colour |
|---|---|---|---|---|---|
| names (`bride`, `groom`) | Libre Caslon Display | 140 | 1.0 | 0 | ink |
| title शुभ विवाह (`lang="hi"`) | Rozha One | 96 | 1.55 | never | ink |
| invocation (`lang="sa"`) | Tiro Devanagari Sanskrit | 44 | 1.55 | never | sindoor |
| connector "with" | Tiro Devanagari Sanskrit italic | 44 | 1.2 | 0 | ink |
| date | Libre Caslon Display | 44 | 1.2 | 0 | ink |
| hosts, request, parents | Tiro Devanagari Sanskrit italic | 40 | 1.4 | 0 | ink |
| time, venue | Tiro Devanagari Sanskrit (Latin), `lining-nums` | 40 | 1.4 | 0 | ink |

Three families. Lining figures everywhere a figure appears (Tiro's Latin defaults to old-style;
Libre Caslon Display is lining). Real ampersands and the middle dot as the slate writes them. No small
caps and no tracked lines (nothing for Canva to split). Function cards: the Devanagari title in Rozha
One 140 over its Latin name in Libre Caslon Display 44, "Vrinda & Keshav" at 96, details at 40.

### Colour per function (from the slate; derived shadow tones mine)

| Card | Underlay (seen through the cuts) | Shadow tone (22%) | Text ink | Notes |
|---|---|---|---|---|
| wedding | sindoor `#b5281f` | `#4e0f0b` | kattha `#3a120e` (14.60:1) | invocation in sindoor (5.65:1) |
| haldi | turmeric `#e0a526` | `#62470c` | `#3a1d0a` (13.66:1) | the underlay is never text (1.94:1) |
| mehendi | henna `#5d6b2f` | `#272e13` | `#2c3317` (11.66:1) | |
| sangeet | night indigo `#1f2a44` | `#0d111d` | `#1f2a44` (12.62:1) | |
| reception | aubergine `#4a2340` | `#1f0e1b` | `#4a2340` (11.57:1) | |

The sheet is `#f3f1ea` on every card (P20: the sheet stays white, the underlay changes). Text is always
ink on the uncut sheet.

### How the four function cards vary the system

Same sheet, same grove (the identical `SJ.grove()` holes), same margins, field and type ladder. Each
card changes two things only: the underlay colour (with its ink) and the one cut object in the slot,
bridged into the grove: haldi marigold bushes, mehendi two small parrots (not mirrored), sangeet the full
moon (22-sided near-circle, ±1.5 px), Pritibhoj a row of diyas. The text block: Devanagari title (140),
its Latin name (44), one invitation line (40 italic), "Vrinda & Keshav" (96), date (44 Caslon), time and
place (40), names and date inside y 600–1300, last line above y 1334 so the grove stays 40 px clear.

### Film block

From the slate: `bhupali-santoor` in F, seed 61, `transition: "fade"`, `arch: null`, particles `none`
in all seven scenes (the flowers are cut paper; nothing falls), `order: ["mehendi", "haldi", "sangeet",
"wedding", "reception"]` (the mehendi is on Wednesday 21 April, before Thursday's haldi), parallax 0.2
(the sheet at depth 1, the underlay and the shadow at depth 0), vignette 0, shimmer 0, grain 0.025.
Engine hook: the top-level layer `#shadow` (the sheet's cast shadow, finished state on the still card)
for the central raking light. Text groups: 1 invocation and शुभ विवाह (the heading arrives with the
blessing, top to bottom), 2 hosts and request, 3 names, connector and parents, 4 date, time and venue.

### Risks I will watch

1. Code-drawn silhouettes reading as clip art: the lace logic (one bridge width, cells, never strokes),
   the scissor runs, the nicks and the honest shadow have to be visible at 300%.
2. Islands and thin bridges: the in-page validation must pass on every render.
3. Colour weight: the cut area should stay near a tenth of the card, with a clear focal cluster
   (P3, A10), and nothing inside the text field (A10 "props inside the text zone").
4. Libre Caslon Display's hairlines in the 44 px date on a phone; Rozha One's matras at 96 px; श्री,
   the visarga and the danda spacing in Tiro Devanagari Sanskrit at 44 px.
5. Sanjhi's devotional context: grammar and garden only, no figure, no cow, no peacock.
6. The 4:30 am pheras printed under Friday's date (the Hindu day): used as the slate gives it.
7. `make-film` stops when `order` names a card that does not exist yet: at stage 1 only the wedding
   card exists.

## 2. Look rounds

**Round 1** (first build; full card, phone render, crops at 100–300%). `check.json`: 0 problems, 0 warnings. The tree
read as a cut-paper kadamb and its heads as kadamb balls; the cast shadow measured as a 2 px band about 18 levels darker
on the top-left edge of every cut; the laid lines are felt at 300% and not seen at 100%; श्री, the visarga and the
dandas shaped correctly; Tiro's lining figures checked. Wrong: the creeper's leaves read as chevrons; the climbing limb
was spindly; the raised lotus pad read as a pinwheel; the lotus was small; the main limb's tip was bare; the visarga's
side bearing left 29 px before the closing danda against 17 px after the opening one.

**Round 2.** The creeper rebuilt as a bel: a waved stem broken at every node, each crest holding a leaf, a five-petal
flower or a tendril in its pocket. Its waves then looked machine-regular, so each half-wave now has its own seeded
length (94–120 px) and a depth of a fifth of that. The lotus enlarged (seven petals, 60–108 px), a second bud in place
of the raised pad, three floating pads. The climbing limb is S-curved; its leaves first crowded into feathers, then
vanished, and now sit in pairs every 88 px, each side sized to its room (52 px toward the trim, 38 px toward the text).
Two stalked heads that could never fit were removed, and a missed placement now names the motif in its way. A
−0.27 em span on नमः evens the dandas.

**Round 3** (2× and 3× crops of the crown). Some leaves had lost a tip cell or were cut as two slivers, because cells
too small to cut were silently dropped. Now a leaf is never cut with a cell missing from its body: it is cut again with
one vein fewer a side (only the little base cell of a half with two or more veins may stay paper), the veins stop at
0.66 of the length, and leaves of 42 px or less are cut whole. The validator then caught a 3.90 px bridge inside a leaf:
the bend was a shear, and chords between sparse vertices narrowed the bridges. Cells are now densified and carried
along the bent midrib's normal (raw bridges 4.84 px or more before the scissors). It also caught one self-crossing
nick on a needle-sharp pad corner; corners that turn more than 150° are no longer nicked. 0 problems, 0 warnings.

**Round 4** (P16). The names had 62 and 59 px of air, about 0.6 of a name-height. The block is re-spaced: 101 px above
"Vrinda" and below "Keshav" (their cap height is 101 px), group gaps of 58–59 px (3% of the height) with 50 px between
the blessing and शुभ विवाह (one group), and the invocation at 40 px instead of 44 (the brief's range for one line is 28–36; 40 keeps four sizes). The parents on one line was
tried and failed the validator (the line is 690 px wide and came 34.7 px from a creeper leaf), so it stays on two.
Final `check.json`: 0 problems, 0 warnings. `SJ_CHECK`: 444 holes, cut share 4.66%, smallest bridge 4.23 px, margin
44.4 px, nearest cut to text 53.1 px (the venue and a kadamb head), no self-crossings, overlaps or islands.

Final baselines (ink in brackets): invocation 157 (120–158); शुभ विवाह 288 (208–310); hosts 399, request 455, daughter
511 (368–522); Vrinda 724 (623–727); with 794; Keshav 930 (829–932); parents 1064 and 1120 (1033–1121); date 1212
(1180–1223); time 1270; venue 1326 (to 1334).

Changes from the plan: invocation 40 px; the baselines above; the pond has two buds and three floating pads (no raised
pad); the creeper is a waved bel with three flowers and two tendrils; leaf veins follow the cut length (three a side
over 78 px, two over 58, one over 42, whole below).

## 3. Film contact sheet

`make-film.cjs` stops when `film.order` names a card that does not exist, and stage 1 has only the wedding, so the
sheet was made from a scratch copy of this folder (same name and files, `order: ["wedding"]`); the output is the real
`films/08-sanjhi-cutwork/`. 30 s at 80 bpm: open 3 bars, wedding 4, close 2. Frame 0 is the whole cut sheet with
"Vrinda with Keshav" and the date. The blessing and शुभ विवाह (group 1) arrive at about 1 s, hosts and request (2) at
2 s, the parents (3) at 3 s, time and venue (4) at 4 s; the card scene and the close start from the art alone and ink
the text in by group; the film ends on a held frame of names and date. Layers: underlay and shadow at depth 0, sheet at
depth 1, 12 text images, no rest layer. The sheet layer's darkest channel under every text line is 219–220 (paper
only), so no text is baked into the art, and nothing is cut off or doubled. No make-film warnings.
`films/08-sanjhi-cutwork/film.json` is therefore the one-card stage-1 film: re-run make-film on the real folder once the
four function cards exist (order mehendi, haldi, sangeet, wedding, reception). The raking light on `#shadow` is engine
work committed in `design.json`, not yet built; until then the shadow is still.

## 4. Self-review against brief §2

Looked at: the full render at 100%, the phone render, 300% crops of the crown, a head, the lotus, the bel, the names,
every small line and both Devanagari lines, `wedding.art.png`, a greyscale copy, and the film contact sheet.

### A1–A25 (any yes is a must-fix): no item fails

- **A1** Pass. Flat colours at full size: paper 91.4%, sindoor 5.0%, kattha 1.7%, edges 1.9%. The 64×64 k-means has a
  flat field (#f1eee7 65.7% and #f3f2eb 7.1%); its pinks are lace averaged by the downsample, not a painted ramp.
- **A2** Pass. No glow, bokeh, sparkle or vignette; the only shading is the sheet's 1.5 px cast shadow inside the cuts.
- **A3** Pass. No metal.
- **A4** Pass. Sheet #f3f1ea, sindoor #b5281f, kattha #3a120e: none of the listed palettes, no pure white or black.
- **A5** Pass. No repeated units; each leaf, ray and petal is cut on its own and nothing is mirrored (Sanjhi is cut
  freehand).
- **A6** Pass. The flood fill finds no island; smallest bridge 4.23 px; no self-crossing or overlapping cut; checked on
  every render.
- **A7** Pass. At 300% cells, bridges, scissor runs and nicks are crisp vector.
- **A8** Pass. No strokes: one bridge width (5 px), one slit width (4 px), one run length (8–14 px), no ink filter.
- **A9** Pass, with one note. Every leaf hangs on a petiole from a limb, every head sits at a tip or on a stalk, lotus
  and buds stand on stems from the water, the pads float. The bel runs down the margin unrooted, its top end curled and
  its tip tapering, as border bels do; a strict reviewer may want it rooted.
- **A10** Pass. Three motif types (kadamb, bel, lotus pond); of the listed set only the lotus; the focus is the kadamb
  crown with its heads; nothing is cut inside the text field.
- **A11** Pass. No figure, face, hand or deity; no cow or peacock either.
- **A12** Pass. All Braj: Sanjhi of Mathura–Vrindavan, the kadamb of the Yamuna bank and a lotus pond, for a wedding at
  Yamuna Pulin Lawns, Vrindavan.
- **A13** Pass.
- **A14** Pass. No letter-like marks in the art; the invocation is live text, once, top centre.
- **A15** Pass. No arch and no four-sided frame.
- **A16** Pass. 23 April 2027 is a Friday (computed). The 4:30 am pheras fall before dawn on Saturday; under the Hindu
  day they belong to Friday night, as the slate gives them (flagged, not changed).
- **A17** Pass. Formal request wording only; no listed phrase, no exclamation mark.
- **A18** Pass.
- **A19** Pass. Flat live type; the cast shadow belongs to the cut sheet, never to the type.
- **A20** Pass. Three families, four sizes (140, 96, 44, 40), no script face.
- **A21** Pass. Everything is vector.
- **A22** Pass. Two real papers, each with one grain (the underlay 2.5% grain; the sheet 1% laid lines and 3% tooth),
  felt at 100%, not seen.
- **A23** Pass.
- **A24** Pass by construction: each function changes the underlay colour and the cut object in the slot; the grove
  stays the same on purpose (suite logic).
- **A25** Pass on the contact sheet: nothing boils (the sheet is one still vector path), parallax 0.2 moves the sheet
  under half a pixel and the raking light gives it a cause, no petals, one transition (fade), whole lines fade in by
  group (Devanagari never letter by letter), the film ends on a held frame.

### P1–P25 (any no is a should-fix; must items marked)

- **P1** Yes. One cut sheet over a coloured underlay; the kadamb crown leads, the pond follows, the bel stays quiet.
- **P2** Yes. Calm text zone 62% W × 67% H (render-card; floor 55×45); uncut paper about 91% of the card.
- **P3** Partly, not changed. Three flat colours and the shadow tone, but the ground (91.4%) is above the 50–77% band,
  because lace is cut thin (the art spans about a third of the card but cuts 4.7% of it), and sindoor does two jobs:
  the underlay and the event word with its blessing. Kept: the underlay is the art itself, and the sindoor headline
  ties the type to the cut. Sindoor share 5.0%, at the limit.
- **P4** Yes. Off-white sheet #f3f1ea, tinted darks #3a120e and #4e0f0b.
- **P5** Yes. No repeats; the asymmetry (tree left, bel right, pond right) is deliberate and happens once; the trim crops
  nothing (44 px margin).
- **P6** Yes. One cut family (`SJ.CUT`) for all five cards.
- **P7** Yes. Seeded scissor runs (8–14 px, ±0.35 px), nicks of 1–2 px on about half the corners turning 70–150°,
  near-circles; identical on every render (`Craft.rng(61–71)`).
- **P8** Yes. Sanjhi cut to its rule: every cut bridged, the sheet provably one piece.
- **P9** Not applicable: no museum art (`credits: []`).
- **P10** Not applicable: no metal.
- **P11** Yes. Four sizes, hero to body 140:40 (3.5:1); Tiro roman and italic for the text, Libre Caslon Display for
  names and date, Rozha One for the Devanagari headline; colour only on the headline and blessing.
- **P12** Yes. Lining figures in the date (Caslon) and the time (Tiro `lnum`, checked at 300%); italic ampersands and
  an italic "with"; no small caps, ranges or quotes on this card.
- **P13** Yes. "Friday, 23 April 2027" in one face.
- **P14 (must)** Yes. `lang="sa"` and `lang="hi"`, no tracking, line-height 1.55; visarga U+0903, dandas U+0965;
  श्री's reph, ु, ि, ा and े correct at 300%; the visarga's side bearing evened so both dandas sit alike.
- **P15** Yes. शुभ विवाह in Rozha One 96 balances the 140 px names; the blessing is in a Devanagari text face.
- **P16** Yes after round 4: 101 px above "Vrinda" and below "Keshav" (cap height 101 px); text inside x 227–853,
  y 120–1334.
- **P17 (must)** Yes. "॥ श्री गणेशाय नमः ॥" once, top centre, in a Devanagari face; one system of honorifics
  (Smt., Shri); Baraat and Pheras as the family says them.
- **P18** Yes. Sanjhi itself, the Yamuna kadamb and a Braj lotus pond; venue and city named.
- **P19** Yes. Weekday and date, times with "at", venue and city; the slate gives no dress code.
- **P20** Yes by construction: one field, slot, margin, type ladder and cut hand; the grove identical; each function
  changes its underlay and its object.
- **P21 (must)** Yes. Smallest line 40 px; kattha 14.60:1, sindoor 5.65:1; render-card contrast passes; the phone and
  greyscale copies read.
- **P22** Yes. `wedding.art.png` is a complete, calm piece with the field clear.
- **P23** Yes. Every word live `.tx` with `data-role`, three families, no tracking, no faint small lines.
- **P24** Yes. The whole sheet is one vector path; no raster art; no foil.
- **P25** Yes. Frame 0 shows the finished art with names and date; one transition type; ends on a held frame; every
  motion has a cause.

## 5. Handover (for the second designer)

- **Files.** `assets/sanjhi.js` (the system, namespace `SJ`, needs `studio/lib/craft.js`); `wedding.html` (the pattern:
  `#underlay`, `#shadow` at depth 0, `#sheet` at depth 1, the `.tx` lines, then `SJ.render({ fn, object })`);
  `design.json` (`palette.per_function`, the film block with the five-card order).
- **A card** = the wedding's HTML with its own text and `SJ.render({ fn: 'haldi', object: SJ.marigolds })`. Write each
  object as `SJ.<name> = function (G, rng)` after `SJ.lotusPond`: `G.forbid = [SJ.FIELD]`, then
  `SJ.put(G, holes, motif, kin, rng)` per piece (scissors it; false if it does not fit), then `G.forbid = null`. Keep it
  in `SJ.SLOT` (x 560–1036, y 1540–1876), low runs may use `SJ.BANK` (x 250–560, y 1750–1876); the 8 px gap to the
  grove is enforced.
- **Primitives.** `SJ.leaf({at, angle, len, wid, veins:[a,b]|null, v0, v1≤0.66, veinAngle, asym, skew, round, bend},
  rng)`, `SJ.slit(points|SJ.Line(points), {w, from, to, taper, pointStart, pointEnd, endW})`, `SJ.nearCircle(c, r,
  sides, wobble, rng)`, `SJ.sunburst(c, r, rng, {rays, core})`, `SJ.flower5(c, r, rng)`, `SJ.teardrop(tip, c, q)`,
  `SJ.pad({c, rx, ry, tilt, veins, notch, notchWidth, hub})`, `SJ.petalFan({base, up, d0, petals, midrib})`.
- **Checks.** `window.SJ_CHECK`: minBridge ≥ 4, minClear ≥ 40, islands 0; `missed` names what blocked a placement.
- **Sizes.** 1080×1920, margin 44, text field x 160–920 / y 112–1380 (lines within x 200–880, last baseline ≤ 1326);
  type 140 / 96 / 44 / 40. Function cards: Rozha One 140 Devanagari title over its Latin name in Caslon 44,
  "Vrinda & Keshav" Caslon 96, date Caslon 44, details Tiro 40; names and date inside y 600–1300.
- **Colours.** `SJ.TONES[fn]` = underlay, deep (shadow at 22%), ink (CSS `--ink`), accent (the title). Turmeric
  #e0a526 (1.94:1) is never text.
- **Same on every card:** the sheet #f3f1ea and its laid lines, `SJ.CUT`, `SJ.FIELD`, `SJ.SLOT`, the margin,
  `SJ.grove()` (pixel-identical: built first from fixed seeds), the shadow, the three families and the ladder.
  **Each card changes:** its underlay and ink, its one cut object, its text and `data-group`s.
- **Watch:** a moon cut as one hole reads as a dark disc; cut a ring or lace and leave its face paper. Re-run make-film
  on this folder once all five cards exist (`films/08-sanjhi-cutwork` holds the stage-1 one-card cut).

---

# Stage 2: the haldi, mehendi, sangeet and reception cards

Designer, stage 2 of 2. 7 December 2026. Built on the stage-1 system without changing its look (one real fault fixed, §8): the same sheet, laid
texture, grove (`SJ.grove()`, pixel-identical), cut family, field, slot, shadow, three families and the 140 / 96 /
44 / 40 ladder. Each function card changes only its underlay and ink (`SJ.TONES[fn]`), its one cut object in the
slot, its text and its `data-group`s.

## 6. Plan for the four function cards (written before building)

### One grid for the four function cards

All four share one column on x 540 and one set of baselines, so the title, its Latin name, the invitation line,
the names and the date sit at the same height on every card (P20); only the details below the date run longer or
shorter. Measured in the slate fonts (Chromium, the card's own CSS):

| Line | Face, size | Baseline | Widest on the set |
|---|---|---|---|
| Devanagari title (`title`, `lang="hi"`) | Rozha One 140, lh 1.55, the card's accent | 352 | संगीत संध्या 622 px |
| Latin name (`subtitle`) | Libre Caslon Display 44, capitals tracked 0.14em (no SC cut exists; tracked capitals at a smaller size, as STUDIO.md asks) | 444 | SANGEET SANDHYA 500 px |
| invitation line (`invite`) | Tiro Devanagari Sanskrit italic 40 | 556 | 662 px (reception) |
| names (`names`) | Libre Caslon Display 96 | 714 | 615 px |
| date (`date`) | Libre Caslon Display 44 | 818 | 438 px |
| time, venue, address (`time`, `venue`, `address`) | Tiro Devanagari Sanskrit 40, `lining-nums` | from 878, 56 apart, 16 more before the place | 603 px |
| the optional line (`dress` or `hashtag`) | Tiro italic 40 (the hashtag roman) | 76 below the place | 437 px |

Names and date inside y 600–1300; the last line of the longest card (haldi) ends near y 1150, 220 px above the
grove; one name-height (70 px) of air above and below the names. Groups for the film, top to bottom: 1 the title
and its Latin name (they ink in first: the function card's hero), 2 the invitation line, 3 the names, 4 the
details. Every card stays at four sizes and three families.

Two lines the slate asks to break: the haldi time (42 characters) prints as "At 10:30 in the morning" over "Brunch to
follow" (the break replaces the middle dot), and the places that are too long for the 680 px measure ("Goyal Niwas,
Krishna Nagar, Mathura" 677 px, "Kesar Kunj Banquets, Pitampura, Delhi" 699 px) print as venue over address.

### Haldi (`haldi.html`): over turmeric, the grove and marigold bushes; sunny and quick

- **Palette.** Underlay turmeric `#e0a526` (seen only through the cuts; 1.94:1, never text), shadow `#62470c`,
  text and title in `#3a1d0a` (13.66:1). The brightest card of the set: the sheet's cuts glow yellow while the type
  stays a dark turmeric-brown.
- **In the slot: marigold (genda) bushes.** Two bushes rising from the bottom margin (the ground) and a small third
  one in the bank under the kadamb, each a few slit stems ending in marigold heads. A marigold head is cut as a
  ruffled rosette, a small core and one or two rings of petal cells split by radial bridges, the outer ring
  scalloped and notched, so it can never be mistaken for the kadamb's ball-and-ray head; buds are small closed heads.
  The leaves are the marigold's own: pinnate, a feather of narrow pointed leaflets either side of a paper midrib, on
  slit stalks. Heads at staggered heights, nothing mirrored, one cut family.
- **Hierarchy.** हल्दी / HALDI / *Turmeric and blessings to celebrate* / Vrinda & Keshav / Thursday, 22 April 2027 /
  At 10:30 in the morning / Brunch to follow / Goyal Niwas / Krishna Nagar, Mathura / *Wear yellow*.
- **Optional line:** "Wear yellow" (the slate's note).

### Mehendi (`mehendi.html`): over henna green, the grove and two small parrots; an afternoon garden

- **Palette.** Underlay henna `#5d6b2f`, shadow `#272e13`, the title in henna `#5d6b2f` (5.15:1, at 140 px), the rest
  in `#2c3317` (11.66:1): the one card besides the wedding whose headline takes the underlay's colour, as the
  wedding's शुभ विवाह takes sindoor.
- **In the slot: two small parrots on a henna sprig.** A slender henna (mehendi) branch rises from the bottom
  margin and arches left, with small whole-cut leaves in opposite pairs and a spray of tiny flower buds at its tip;
  two rose-ringed parakeets perch on it facing each other, each about 120 px from crown to tail tip. They are cut as
  cells split by bridges (beak, head, wing coverts, two primaries, two tail feathers, breast), each eye a paper dot
  held by a bridge to the beak line (a keyhole cut, so it is no island). They are not mirrored: the male sits
  upright and has the neck ring (the bridge between head and breast is his ring), the female leans toward him and
  has no ring (her head and breast are one cell), and their sizes and tails differ.
- **Hierarchy.** मेहंदी / MEHENDI / *Henna and songs to celebrate* / Vrinda & Keshav / Wednesday, 21 April 2027
  / From 3 in the afternoon · Hi-tea / Goyal Niwas, the garden / Krishna Nagar, Mathura / #VrindaWedsKeshav.
- **Optional line:** the hashtag (the slate gives no mehendi note).

### Sangeet (`sangeet.html`): over night indigo, the grove at night under a cut full moon; music

- **Palette.** Underlay and all text night indigo `#1f2a44` (12.62:1), shadow `#0d111d`: the darkest and most
  contrasty card, every cut a line of night.
- **In the slot: the full moon over the Yamuna.** A full moon cut as one hole would show the indigo and read as a
  new moon, so the moon's face is uncut paper inside a cut ring: the ring's outer and inner edges are 22-sided
  near-circles with ±1.5 px wobble (the slate's measure), broken by a few 5 px bridges that hold the face to the
  sheet. Below it the river: long water slits across the slot that break into short dashes under the moon, so the
  moon's path on the water is the white of the paper. (The sangeet falls on the second evening after Chaitra
  Purnima, 21 April 2027, so a nearly full moon rises over Vrindavan that night.)
- **Hierarchy.** संगीत संध्या / SANGEET SANDHYA / *Music and dance to celebrate* / Vrinda & Keshav / Thursday,
  22 April 2027 / From 7:30 in the evening · Dinner / Yamuna Pulin Lawns, Vrindavan / *Dress code: Indo-western*.
- **Optional line:** "Dress code: Indo-western" (the slate's note).

### Reception (`reception.html`): over aubergine, the grove with a row of cut diyas; the evening feast

- **Palette.** Underlay and all text aubergine `#4a2340` (11.57:1), shadow `#1f0e1b`: quiet and rich.
- **In the slot: a row of five diyas on a ledge.** A plain cut ledge low across the slot, and on it five clay
  diyas, each cut as its bowl (body and rim, split by a bridge) and its flame. A flame cut as a hole would read
  dark, so each flame is an outline slit around a paper core, open at the wick: a white flame drawn in aubergine.
  The diyas are cut one by one from one pattern (seeded ±3% size, ±2° lean): five lamps lit at the threshold for the
  bride's welcome, the reception's own object.
- **Hierarchy.** प्रीतिभोज / PRITIBHOJ / *The Bansals invite you to bless* / Keshav & Vrinda / Saturday,
  24 April 2027 / From 7:30 in the evening / Kesar Kunj Banquets / Pitampura, Delhi / #VrindaWedsKeshav.
- **Names.** The reception is hosted by the Bansal family (the slate's note), and brief §3.0 has the hosting
  family list its own child first, so this card reads "Keshav & Vrinda" (reported as a slate issue: the slate's
  concept writes Vrinda & Keshav on every function card).
- **Optional line:** the hashtag; the hosts are in the invitation line ("Hosted by the Bansal family").

### What stays the same, what changes (suite logic)

The sheet, its laid lines, the grove, the margin, the field, the cut family, the shadow and the type grid are
identical on the four cards and match the wedding's system. Each card changes its underlay (and with it the
shadow tone and the ink), its one object and its words. The objects are cut with the same primitives and the same
bridge, slit and run lengths: three are plants or fire (marigolds, the henna sprig with its parrots, the diyas) and
one is the moon, so no two cards share an object, and the only repeated vocabulary is the grove itself and the
water of the Yamuna (the wedding's pond, the sangeet's river). Film groups as above; the film block keeps the
community's order (mehendi on Wednesday, haldi and sangeet on Thursday, the wedding on Friday, the reception on
Saturday), particles none everywhere.

## 7. Look rounds (stage 2)

Every render round ran `render-design.cjs` on all five cards (full, art, phone, `check.json`) and looked at
`out/sheet.png`, `out/sheet-phone.png` and crops at 1:1 and 2:1. Between renders each object was drawn alone with its
hole outlines and `SJ_CHECK.missed` (scratch `debug.cjs`), because a piece an object cannot fit is left out without a
render problem. After every change to `sanjhi.js` the wedding's full, art and phone renders stayed byte-identical to
stage 1.

1. **Round 1 (the four objects drawn alone).** The marigold heads (rings of petal cells split by radial bridges) read
   as cart wheels; the mehendi's low spray of henna buds was missing; at phone size the sangeet's bare moon ring read as
   a letter O; the reception's lamps, one on each step, and the short slab joints read as a brick wall. The reception
   became one row of five lamps on the top step, with slabs of 110–220 px.
2. **Round 2 (drawn alone).** The validator found two self-crossings: a scissor nick could cross its own outline next
   to a short edge (fixed in the shared nick pass, `crossesOwn`), and a diya flame (redrawn as an almond ring cut, open
   at the wick). The petal bands were too tight (the gap is now bridge + 0.6 px); the first seas went into the moon's
   face and one was moved off the ring. The low henna spray was bent harder, which still did not fit; its miss went
   unseen until round 4.
3. **Round 3 (full render and both sheets).** The heads now read as targets (a ring, a dot, spokes); the seas read as
   random spots; the text block sat high, with less air above the title than under the last line.
4. **Round 4.** The heads redrawn as staggered rows of petal cells round a lobed centre (`SJ.marigold`); the seas
   traced from the real maria, eleven of them; every line of the four function cards moved down 40 px; the missing
   spray found in `debug.cjs` and fixed with a gentle upward turn (10°, then 20°).
5. **Round 5.** One head on each bush turned to profile (`SJ.marigoldSide`: a cupped calyx, three ruffled band cells
   and a core); lettering crops of the four titles at 2:1 and of प्रीतिभोज at 4:1, every small line at 1:1.
6. **Round 6.** Leaves on every marigold stem, every 30 px on alternating sides (a leaf that will not fit tries smaller
   sizes and other angles); the final render with PDFs: 0 problems, 0 warnings; the declared site text zone (x 205–875,
   y 134–1344) holds no cut pixel on any of the five `art.png` files; the film contact sheet (§9). After this
   round only the script's header comment and the film treatment changed, and a last render reproduced all fifteen
   PNGs byte for byte (0 problems, 0 warnings).

Final numbers (`SJ_CHECK`): haldi 544 holes, mehendi 464, sangeet 436, reception 404; on all four the smallest bridge
4.23 px, the smallest margin 44.36 px, no island, no self-crossing; the closest cut to any text line 79.2 px (sangeet)
to 87.7 px (reception). `missed` lists only the grove's 18 kadamb pieces that never fit, the same on all five cards.

## 8. Changes from the plan

- **The type grid sits 40 px lower** than in §6 (title baseline 394, not 352; names 753; date 858; details from 918),
  because the planned block sat high. The same baselines on all four function cards.
- **Haldi.** The heads are not notched rosettes. The two large bushes carry front heads (`SJ.marigold`: a lobed centre
  and one or two staggered rows of petal cells; three on the tall bush, one on the other), and each of the three bushes
  has one head in profile (`SJ.marigoldSide`) and one bud. The pinnate leaves grow on every stem every 30 px,
  alternating sides.
- **Mehendi.** The parrots are about 180 px from crown to tail tip, not about 120: at 120 the beak, the eye keyhole
  and the male's ring did not read on the phone. The henna shrub has two shoots, the long one arching left under the
  pair and a low one under their tails, each ending in a drooping spray of buds.
- **Sangeet.** The moon is larger (rings of 92 and 82 px, held by six bridges), and its paper face carries the seas
  where they lie on the full moon seen from India, north up: Imbrium, Procellarum, Serenitatis, Vaporum,
  Tranquillitatis, Crisium, Fecunditatis, Nectaris, Nubium and Humorum as holes, Frigoris as a tapering slit. Without
  them the ring read as a letter O.
- **Reception.** The plain ledge became a ghat: three steps of stone slabs, each edge a slit that breaks where one slab
  meets the next, the risers turned down at the left. The five lamps stand on the top step at an 88 px pitch (±2 px,
  size ±3%, lean ±2°). Each flame is an almond-shaped ring cut open at the wick, so its paper core stays joined to the
  sheet; the planned outline slit crossed itself.
- **The shared script.** One real fault fixed in the shared nick pass (a nick could cross its own outline); the
  wedding's renders are byte-identical to stage 1. Everything else for stage 2 is new code in the stage 2 section of
  `sanjhi.js`, and the header comment now lists it.

## 9. Film contact sheet (stage 2)

`node films/make-film.cjs designs/08-sanjhi-cutwork --contact-only` on the real folder, now that all five cards
exist. 66 s at 80 bpm, 21 bars: the open on the wedding poster 0–9 s, mehendi 9–18, haldi 18–27, sangeet 27–36,
wedding 36–48, reception 48–57, the close 57–66. Each card exports three art layers (underlay and shadow at depth 0,
the sheet at depth 1) and its text lines (wedding 12, mehendi 9, haldi 9, sangeet 8, reception 9).

- Frame 0 is the wedding's whole sheet with "Vrinda with Keshav" and the date.
- Each function scene opens on its art alone, then inks in group 1 (the Devanagari title and its Latin name), 2 (the
  invitation line), 3 (the names) and 4 (the date and details). The close holds the names and the date.
- The sheet layer's darkest channel inside the text field is 219 on all five cards (paper and laid lines only), so no
  text is baked into the art.
- Frames at 0, 13, 21, 31, 52 and 62 s, viewed at 2:1: no doubled or cut-off line, and the sheet and underlay are in
  register.
- make-film gave no warnings.

The raking light on `#shadow` stays engine work, committed in `design.json` and built centrally. `film.treatment` now
describes the five-scene film.

## 10. Self-review against brief §2: the four function cards and the suite

Looked at:

- the full renders and `sheet.png` at 100%, and `sheet-phone.png`;
- 1:1 and 2:1 crops of each object;
- the four titles at 2:1 (प्रीतिभोज at 4:1) and every small line at 1:1;
- the four `art.png` files and a greyscale sheet of all five cards;
- the film contact sheet, with 2:1 crops of six frames.

### A1–A25 (any yes is a must-fix): no item fails

- **A1** Pass. At full size each card is:
  - the sheet, 91.9–92.6% of pixels;
  - its underlay through the cuts: haldi 4.0%, mehendi 5.0% (with the title), sangeet 6.2% and reception 6.1% (both
    with all their text);
  - the ink: haldi 1.4%, mehendi 1.1%;
  - edges and shadow, 1.7–2.0%.

  The 64×64 k-means keeps a flat paper field on every card (63–69%, plus a second paper cluster at 7.7–9.4%). The other
  clusters are lace averaged by the downsample, not a painted ramp: the sangeet's run from paper toward indigo, but
  three-quarters of its pixels sit in the flat field.
- **A2** Pass. No glow, bokeh or vignette. The moon is a paper face in a cut ring and the flames are paper, not lights;
  the only shading is the 1.5 px cast shadow.
- **A3** Pass. No metal.
- **A4** Pass, with a note. The turmeric underlay #e0a526 is near #EEA623 of the AI haldi wash, but it covers 4.0% of
  the card and only through the cuts; the ground is the neutral sheet. No pure white or black (the darkest tone, the
  sangeet's shadow #0d111d, is drawn at 22%).
- **A5** Pass. No repeated unit. Every head, leaf, feather and lamp is cut on its own by the seeded scissors. The two
  parrots differ on purpose: the male sits upright with the ring; the female is smaller, leans, has no ring and has a
  shorter tail. The five lamps are one pattern cut five times by hand. Nothing is mirrored.
- **A6** Pass. No island on any card, smallest bridge 4.23 px, no self-crossing or overlap. The moon's face is held
  by six bridges, each parrot's eye is a keyhole joined to the sheet, and each flame's core is joined at the wick.
- **A7** Pass. At 2:1 the petal cells, feathers, seas and slab joints are crisp vector, with even bridges.
- **A8** Pass. One bridge (5 px), one slit (4 px) and one run length (8–14 px) on all five cards.
- **A9** Pass, with the stage-1 note.
  - The marigold heads end slit stems that rise from the ground at the margin, and the leaves hang on stalks.
  - The parrots perch on the long henna shoot, which rises from the ground.
  - The lamps stand on the top step, and the moon is above its river.
  - The bel runs unrooted down the margin on every card, as noted at stage 1.
- **A10** Pass. Three motif types per card: the kadamb, the bel and the card's object:
  - haldi: marigold bushes;
  - mehendi: the henna shrub with its parrots, one vignette, as the wedding's pond counts its lotus, buds and pads as
    one;
  - sangeet: the moon over the river;
  - reception: lamps on a ghat.

  Of the listed set, only lamps (reception). The kadamb crown leads and the object answers it; nothing is cut inside
  the text field.
- **A11** Pass. No figure, face, hand or deity (no Krishna, Radha or gopis); no cow; the parrots are birds.
- **A12** Pass. One tradition throughout: marigolds for the haldi, a henna shrub with rose-ringed parakeets, the
  moon over the Yamuna at Vrindavan, and lamps on a ghat. The reception is in Delhi, but the lamps and the grove stay
  the Braj families' own.
- **A13** Pass.
- **A14** Pass. The seas and slab joints are traced shapes, nothing letter-like; all Devanagari is live text.
- **A15** Pass. No arch, no frame.
- **A16** Pass. Weekdays computed: Wednesday 21, Thursday 22, Friday 23 and Saturday 24 April 2027. Every date is
  spelled out; no "onwards".
- **A17** Pass. The invitation lines are written for these cards ("Turmeric and blessings to celebrate", "Henna and
  songs to celebrate", "Music and dance to celebrate", "The Bansals invite you to bless"). No listed phrase, no
  exclamation mark. (As built after S08-fixes.md W2 and the art director's AD1 of 7 December: the haldi and mehendi
  lines invite guests to celebrate the couple without placing the groom at the bride's family rites.)
- **A18** Pass.
- **A19** Pass. Flat live type; the shadow belongs to the sheet.
- **A20** Pass. Three families and four sizes on every card (140, 96, 44, 40); no script face.
- **A21** Pass. All vector.
- **A22** Pass. The same two papers and grains as the wedding.
- **A23** Pass.
- **A24** Pass. Each function changes its underlay colour, its one cut object and its words; the grove stays the same
  on purpose.
- **A25** Pass on the contact sheet:
  - the sheet is still vector, so nothing boils;
  - parallax 0.2, with the raking light as its cause;
  - one transition (fade);
  - whole lines by group, Devanagari never letter by letter;
  - no petals, and a held last frame.

### P1–P25 (any no is a should-fix; must items marked)

- **P1** Yes. Each function card is the same cut sheet over its own colour; its Devanagari title leads the text and its
  object answers the kadamb.
- **P2** Yes. Measured text zones are 61–64% W × 47–53% H (floor 55×45, or 50×30 for event-led cards). The declared
  site zone (62×63%) holds no cut, and uncut paper is about 92%.
- **P3** Partly, not changed (as at stage 1). The ground (about 92%) is above the 50–77% band, because the lace is cut
  thin.
  - Haldi and mehendi have four colours: sheet, underlay, ink and shadow tone.
  - Sangeet and reception have three, because their ink is the underlay colour.
  - The haldi's turmeric is the one hot accent (4.0%, one job: the cuts). The mehendi's henna does two jobs, the cuts
    and the title, as sindoor does on the wedding.
- **P4** Yes. The sheet is #f3f1ea; the darks are tinted (#3a1d0a, #2c3317, #1f2a44, #4a2340).
- **P5** Yes. The grove's asymmetry is the same on every card, and each object sits in the same slot. The lamp row is
  deliberately even, with a hand's ±2 px; the ghat runs out to the margin at the right. Nothing is cropped by the
  trim.
- **P6** Yes. `SJ.CUT` on every card; the objects are cut at the grove's level of detail.
- **P7** Yes. Seeded runs and nicks, identical on every render (the last render matched the one before it byte for
  byte).
- **P8** Yes. Sanjhi to its rule: every cut bridged and the sheet provably one piece. The moon's face, the eyes and the
  flames are held to the sheet, not floating.
- **P9** Not applicable: no museum art.
- **P10** Not applicable: no metal.
- **P11** Yes. Four sizes; hero (the Devanagari title, 140) to body (40) is 3.5:1.
  - Caslon Display sets the names, date and Latin name.
  - Tiro, roman and italic, sets the text.
  - Rozha One sets the Devanagari.
  - Only the mehendi puts colour on its title.
- **P12** Yes. Lining figures in the dates (Caslon) and times (Tiro `lnum`); Caslon's own ampersand; real capitals,
  tracked, for the Latin names (not faux small caps). No ranges, quotes or apostrophes on these cards.
- **P13** Yes. "Thursday, 22 April 2027" in one face, and the same form on every card.
- **P14 (must)** Yes. Each title has `lang="hi"`, no tracking and line-height 1.55. Shaping checked at 2:1–4:1:
  - हल्दी: ल्द joined, ी;
  - मेहंदी: े on म, the anusvara on ह, ी;
  - संगीत संध्या: both anusvaras, half ध joined to य, ा;
  - प्रीतिभोज: the r-phala on प, ी, ि before त, ो on भ.
- **P15** Yes. The Devanagari title is the hero, in a face drawn for it (Rozha One 140); the Latin name under it is
  its caption.
- **P16** Yes, at the limit.
  - About one name-height of air: cap height about 72 px, with 76 px above and 71 px below.
  - Text lies inside x 217–863, y 254–1188, at least 217 px from any edge.
  - The lace runs to the 44 px margin, as on the wedding.
- **P17 (must)** Yes.
  - The invocation appears once in the suite, on the wedding card (the slate gives it to the wedding only).
  - Each function card carries the slate's name for its function: Haldi, Mehendi, Sangeet Sandhya, Pritibhoj.
  - No honorifics on the function cards.
  - On the reception, the hosts (the Bansal family) list their own son first.
- **P18** Yes. Sanjhi; the kadamb; marigolds, henna, the moon over the Yamuna and lamps on a ghat; each venue and city
  named.
- **P19** Partly. Complete:
  - the date with its weekday;
  - the slate's times ("At 10:30 in the morning" for the haldi rite, "From" for the parties);
  - venue and city;
  - the dress codes the slate gives (haldi "Wear yellow", sangeet "Dress code: Indo-western");
  - at most 10 lines a card, and long places split venue over address.

  One invitation line runs over about 34 characters: the haldi's "Turmeric and blessings to celebrate" (35, 620 px,
  inside the 680 px measure), kept on one line at 40 px. The reception's line is now "The Bansals invite you to bless"
  (31 characters, 539 px; S08-fixes.md W2).
- **P20** Yes.
  - One grid for the four function cards, with the same baselines down to the date.
  - One type system, date line, cut hand and grove across all five.
  - Each function changes its colour and its object, and every card works alone.
- **P21 (must)** Yes. The smallest line is 40 px. Ink against the sheet:
  - haldi 13.66:1;
  - mehendi 11.66:1, with its henna title 5.15:1 at 140 px;
  - sangeet 12.62:1;
  - reception 11.57:1.

  Every line reads on `sheet-phone.png`, and the greyscale sheet reads too: the haldi's art turns pale in grey, its
  text does not.
- **P22** Yes. Each `art.png` is the whole grove and the card's object, with the field clear: no cut pixel in the
  declared zone.
- **P23** Yes. Every word is live `.tx` with a `data-role`; three families. The only tracking is 0.14em, on the Latin
  names; no faint small line.
- **P24** Yes. The sheet is vector; PDFs rendered for all five cards.
- **P25** Yes. Frame 0 is the wedding poster with names and date. One transition type; the film ends on a held frame of
  names and date. Every motion has a cause (the light on the sheet, the lines inking in). The music's cadence is made
  centrally.

### The suite as a whole

- **One hand.** All five cards are one sheet cut by one pair of scissors.
  - Shared: the bridge, slit, run and nick; the grove, pixel for pixel; the field, slot, margin and shadow.
  - The validator proves each sheet one piece.
  - The new objects are cut at the grove's scale (a petal cell or leaflet about the size of a kadamb leaf's cell), so
    no card looks pasted in.
- **Rhythm.** In the family's order the colours swing between light and dark:
  - henna green, mid;
  - turmeric, the lightest;
  - night indigo, the darkest;
  - sindoor, the wedding's red;
  - aubergine, deep and quiet.

  The four function cards share every baseline down to the date. In the film, the title, names and date stay in place
  while the colour and object change. The wedding breaks the grid on purpose, with its invocation, parents and larger
  names.
- **Each function's mood.**
  - Haldi, sunny and quick: the brightest underlay, marigold bushes in flower, "Wear yellow".
  - Mehendi, an afternoon garden: henna green, two parakeets on a flowering henna shrub, the title in henna.
  - Sangeet, night and music: indigo, the full moon over the Yamuna, its path broken on the water.
  - Reception, the evening welcome: aubergine, five lamps lit on the steps of a ghat.
- **Nothing template-like.** No frame, arch, icon row or stock motif. The only shared art is the grove, which is the
  suite's idea. Every object is drawn for its function: marigold heads from the front and the side, the male
  parakeet's ring, the moon's real seas, the slab joints of a ghat.
- **Weak points, left for a finisher.**
  - At sheet scale the haldi bushes are lighter than the kadamb, and a front head can still read as a ring of cells.
  - On the shorter cards (most on the sangeet), empty paper about 400–500 px deep lies between the last line and the
    object.
  - The parrots are larger than the slate's "small".
  - The ghat's steps can read as shelves, and its lamps are evenly spaced.
  - The seas are a stylisation.

## 11. Handover (stage 2)

- **Files.**
  - `haldi.html`, `mehendi.html`, `sangeet.html`, `reception.html`: each follows the wedding's pattern (`#underlay`,
    `#shadow`, `#sheet`, the `.tx` lines, then `SJ.render({ fn, object })`).
  - The stage 2 section of `assets/sanjhi.js`: the objects `SJ.marigolds`, `SJ.parrots`, `SJ.moon` and `SJ.diyas`,
    built from `SJ.putAll`, `SJ.keyhole`, `SJ.marigold`, `SJ.marigoldSide`, `SJ.marigoldBud`, `SJ.pinnate`,
    `SJ.parrot` and `SJ.diya`.
  - `design.json`: five cards with their site blocks; the film order mehendi, haldi, sangeet, wedding, reception; the
    five-scene treatment.
- **Grid of the function cards.**
  - Tops: title 245 (baseline 394), Latin name 441, invitation 558, names 672 (baseline 753), date 815.
  - Details from 880, 56 px apart, with 16 px more before the place.
  - The optional line 76 px below the place.
- **Checks.**
  - After a render, confirm on every card that `SJ_CHECK.missed` lists only the grove's 18 kadamb misses. A piece an
    object cannot fit is dropped without a render problem; that is how the mehendi's spray went missing in rounds 2–3.
  - Each object draws from one seeded stream after the grove, so changing one piece re-cuts every piece after it on
    that card.
- **Reported to the slate.**
  - The reception reads "Keshav & Vrinda" (brief §3.0: the hosting family's own child first).
  - The haldi time breaks over two lines, the middle dot dropped at the break.
  - The sangeet prints the venue and city on one line; Mathura–Vrindavan Marg is left to the WhatsApp message.
  - Mehendi has no dress code in the slate, so the hashtag fills its optional line.
- **Film.** The contact sheet is made on the real folder. The full render, the music and the raking light are central.

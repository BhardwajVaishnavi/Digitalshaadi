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

Designer, stage 2 of 2. 7 December 2026. Built on the stage-1 system without changing it: the same sheet, laid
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
- **Hierarchy.** हल्दी / HALDI / *Turmeric and blessings for* / Vrinda & Keshav / Thursday, 22 April 2027 /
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
- **Hierarchy.** मेहंदी / MEHENDI / *An afternoon of henna and songs for* / Vrinda & Keshav / Wednesday, 21 April 2027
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
- **Hierarchy.** प्रीतिभोज / PRITIBHOJ / *The Bansal family invite you to bless* / Keshav & Vrinda / Saturday,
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

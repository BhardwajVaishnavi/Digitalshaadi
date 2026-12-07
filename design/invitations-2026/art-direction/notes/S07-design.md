# S07 Panetar & Gharchola: design notes (designer, stage 1: the system and the wedding card)

## 1. Plan (written before building)

**The idea in one sentence.** The bride's white Panetar with its red border, given by her mama, lies over the red
Gharchola with its zari grid, given by her new family: every card is one plain silk panel carrying all the words, laid
over a counted-bandhani grid cloth whose colour changes with the function.

### 1.1 Grid and margins (px on the 1080 × 1920 card)

- **Module.** 120 px square cells, 9 columns × 16 rows, counted from the card's top-left corner (cell lines at
  x = 120k and y = 120k). The card edges are the cloth's cut edges: no zari line is drawn on them.
- **Lattice.** Each cell carries a 7 × 7 lattice on a 15 px pitch (points at 15, 30 … 105 px inside the cell). The
  tie motifs use the 5 × 5 core (points 30 … 90 px), so each motif floats in its square with about 21 px of dyed ground
  between it and the zari pair.
- **Panel (the Panetar).** 780 × 1400 at x 150–930, y 220–1620, deliberately off the grid lines (30 px past the
  verticals at 120 and 960, 20 px above the line at 240, mid-cell at the foot). Border band 24 px (x 150–174 and
  906–930, y 220–244 and 1596–1620); silk field inside x 174–906, y 244–1596.
- **Text field.** x 204–876 (672 px, axis x 540), centred. Vertical: invocation from y 290, last line (venue) ending
  by about y 1520, leaving the foot of the panel calm (≥ 70 px above the band). Names and date inside y 600–1300;
  every line inside x 72–1008, y 144–1700 (film safe areas). Cloth margins seen around the panel: 150 px at the sides,
  220 px above, 300 px below.
- **Vertical rhythm (first pass, adjusted by eye):** invocation 290 → શુભ લગ્ન ~360 → hosts and invitation ~530–620 →
  Nirali / & Maulik ~690–930 → parents ~960–1060 → date ~1130 → programme (three rows, 68 px pitch) ~1260–1460 →
  venue ~1490. Groups separated by space only; no rule or divider anywhere (the slate: space alone sets the programme
  off from the date).

### 1.2 Stroke family (one hand for the suite)

| Element | Weight | Notes |
|---|---|---|
| Zari line | a pair of 3 px lines with a 4 px gap (10 px overall), centred on the cell line | flat #c9a23f, integer-aligned so it renders crisp; the whole zari plate offset by a fixed (1, 1) px (`Craft.misregister`); never foil, never the `ink` filter |
| Tie dot | 7 px ring (r 3.5 ± 12 %) with a 2.5 px tinted centre, position ± 0.8 px | `Craft.rng(52)`; identical on every card (one cloth, five dye baths) |
| Border band | 24 px solid #b21f1f | white trikunti, 4 px dots (6 px apart inside a unit), units on a 15 px pitch fitted to each side (49 across, 90 down); a chaubundi of 4 px dots in each 24 px corner square |
| Panel shadow | 1 px, #3b0e0f at 18 % | offset (1, 1) under the panel: the only shadow on the card |
| Twill | 1 px diagonal hairline on a 5 px pitch at 1 % | on the silk only; felt, not seen |
| Grain | about 2 % | on the dyed ground only; none on the panel or the type |

Nothing else is drawn: no rule beside the type, no divider, no corner ornament, no figures.

### 1.3 Motif vocabulary and the shared script

Three things only: the zari grid, the counted bandhani ties, the Panetar panel with its dotted border (and, on the
Garba card only, flat mirror discs). Four named ties, each a different geometry on the 5 × 5 core of the cell lattice
(i, j from 0 to 6, centre 3,3), so the cells read as counted, never scattered:

- **ekdali** (one dot): single dots on the even core points, a 3 × 3 square on a 30 px pitch (9 dots);
- **trikunti** (three in a triangle): four tight right-angled triangles in the core corners, each pointing out to
  its cell corner (12 dots);
- **chaubundi** (four in a square): four tight 2 × 2 squares in the core corners (16 dots);
- **satbundi** (six round a centre, seven in all): one rosette, the centre and six dots round it at (±2, 0) and
  (±1, ±2) (7 dots).

They repeat in a fixed diagonal order: cell (column c, row r) takes `ORDER[(c + r) % 4]` with ORDER = ekdali,
trikunti, chaubundi, satbundi, so each tie runs in diagonal lines across the cloth.

**`assets/gharchola.js`** (needs `studio/lib/craft.js`; everything seeded) exposes `window.GH`:

- constants: `GH.CELL` 120, `GH.COLS` 9, `GH.ROWS` 16, `GH.PITCH` 15, `GH.SEED` 52, `GH.PANEL` {x, y, w, h, band},
  `GH.FIELD` {x0, x1, axis}, `GH.LW` (the stroke family above), `GH.TIES` (the lattice points of each tie),
  `GH.ORDER`, `GH.tieAt(c, r)`;
- `GH.cloth({ground, grain})`: the dyed ground (one flat plate with grain);
- `GH.ties({dot, centre, colourOf, mirror})`: every cell's dots as `<g data-cell data-tie>` groups; `colourOf(tie, c, r)`
  lets a card dye some ties in a second colour (the Mehndi's turmeric dots); `mirror: {r, rim}` draws flat mirror
  discs with a zari rim instead of tied dots (the Garba);
- `GH.zari({colour, offset})`: the zari grid plate;
- `GH.panel({silk, band, bandDot, shadow})`: the Panetar (shadow, silk with twill, border band, trikunti, corner
  chaubundi);
- `GH.build(P)`: fills the four layers `#cloth`, `#ties`, `#zari`, `#panetar` from one palette object and returns a
  promise for `window.ready`.

**`assets/panetar.css`**: the type system shared by the five cards (the classes in 1.4), driven by CSS variables
(`--ink`, `--red`) that each card sets.

### 1.4 Type scale (two families: Shrikhand and Rasa; one ladder of four sizes, 120 / 88 / 44 / 40)

| Role (wedding card) | Family, weight | Size / line-height | Tracking | Colour |
|---|---|---|---|---|
| invocation ॥ શ્રી ગણેશાય નમઃ ॥ (`lang="sa"`) | Rasa 500 | 44 / 1.5 | 0 (never tracked) | Panetar red #b21f1f |
| title શુભ લગ્ન (`lang="gu"`) | Shrikhand | 88 / 1.5 | 0 | red #b21f1f (to compare with ink in round 1) |
| hosts, invitation | Rasa 400 italic | 40 / 1.3 | 0 | ink #3b0e0f |
| bride “Nirali”, groom “& Maulik” | Rasa 600 | 120 / 1.0 | 0 | ink |
| parents | Rasa 400 (“son of” in italic) | 40 / 1.3 | 0 | ink |
| date | Rasa 600, lining figures | 44 / 1.3 | 0 | ink |
| programme: rite name (`lang="gu"`) | Rasa 500 | 44 / 1.55 | 0 | ink |
| programme: time | Rasa 400, lining figures | 40 | 0 | ink |
| venue | Rasa 400 | 40 / 1.3 | 0 | ink |

The programme is a two-column table on the axis: each Gujarati rite name set right against a 28 px gutter, its time
set left from it, the block optically centred. Hierarchy comes from size and space: names 120 → headline 88 → date and
Gujarati 44 → details 40 (hero to body 3:1). Real apostrophe in “daughter’s”, Rasa's own ampersand, lining figures
on every date and time, no small caps (none in the slate).

### 1.5 Colour per function (from the slate)

| Card | Panel | Ink | Cloth (grid ground) | Dots | Zari | Border |
|---|---|---|---|---|---|---|
| Wedding, Shubh Lagna | #f3eee3 | #3b0e0f | sindoor #8a1418 | undyed white, tinted centre | #c9a23f | #b21f1f |
| Haldi, Pithi | #f3eee3 (plain, never washed) | #3b1d0b | turmeric #d9921c | red | #c9a23f | #b21f1f |
| Mehendi, Mehndi | faint green wash #eef0e2 | #1f3a22 | green #2f6b35 | white and turmeric | #c9a23f | #b21f1f |
| Sangeet, Garba | #f3eee3 | #1f2c55 | indigo #26346b | paper-white mirror discs, 2 px zari rim, no glint | #c9a23f | #b21f1f |
| Reception, Sneh Milan | #f3eee3 | #4a1028 | maroon #6b1b2e | zari dots | #c9a23f | #b21f1f |

Zari #c9a23f is never text (2.08:1 on the panel); turmeric is never text and never the panel (A4's AI haldi wash).

### 1.6 How the four function cards vary the system

Constant across the suite: the panel (size, place, border band, trikunti, corner chaubundi, shadow), the grid geometry,
the lattice, the tie order and seed, the type classes and sizes. Each function changes one variable: the cloth's dye
(ground and dots), and with it the ink; the Mehndi also washes its panel faint green; the Garba turns its dots into
mirror discs. The function cards are poster register: title first at 120 px (પીઠી and સ્નેહ મિલન in Shrikhand over
“Pithi” and “Sneh Milan” in Rasa 600 at 44 px; “Mehndi” and “Garba” in Shrikhand), one invitation line (Rasa italic
40), Nirali & Maulik on one line in Rasa 600 at 88 px, the date (Rasa 600, 44), the time and the place (Rasa 40), then
the dress code or hashtag where the slate gives one; names and date inside y 600–1300. The Pithi adds its programme
line ગણેશ સ્થાપન · મંડપ મુહૂર્ત · પીઠી in Rasa 44 under the headline.

### 1.7 Film block (from the slate)

`preset` kafi-dholak, `tonic` A, `seed` 52, `transition` mandala (`arch` null: the mandala ring needs none),
`particles` none on every scene, `order` mehendi → haldi → sangeet → wedding → reception (this family's own sequence:
Mehndi 27 Jan, Pithi 29 Jan, Garba 30 Jan, wedding 31 Jan, Sneh Milan 1 Feb), `parallax` 0 (a textile: the panel and
the grid never move), `vignette` 0, `shimmer` 0, `grain` 0.02, `gold` #c9a23f (the zari ring of the mandala wipe),
`paper` #f3eee3. Layers: `#cloth`, `#ties`, `#zari` at depth 0 and `#panetar` at depth 1 (locked together by parallax
0). Text groups: 1 invocation and શુભ લગ્ન (the kankotri's head), 2 hosts and invitation, 3 the names and the groom's
parents, 4 date, programme rows, venue. Frame 0 shows the names and the date. Engine work (the dots untying cell by
cell) is a central decision; the ties are already one group per cell in their own layer.

### 1.8 Risks I will watch

1. Shrikhand is loud: one headline only; it must not outweigh the names (red rather than ink lightens it in greyscale).
2. Shaping: checked in a specimen before building (Rasa and Shrikhand at 220 px): ણે, શ્રી, સ્ત, ળ, the anusvara, the
   visarga ઃ and ર્ત are right in both faces. Rasa draws ગ્ન as a stacked ligature that can be read as ગ્ર, Shrikhand
   as half-ga + na: keep શુભ લગ્ન in Shrikhand only. Re-check every Gujarati line in the card renders at 300–400 %.
3. Moiré: the 15 px lattice at phone width (0.36); the sparse counted clusters should keep it calm.
4. Red on red: the #b21f1f border band against the #8a1418 cloth may merge at phone size.
5. The cloth is about 47 % of the card: the panel must stay the calm hero; dots and zari must not buzz.
6. Hosts and invitation lines are 38 characters (over the ~34 guide): keep them single lines as the slate composes
   the thirteen lines, measured at 600 and 550 px in the 672 px field.
7. The tinted centres and twill must be felt, not seen; the 1 px shadow must not read as a drop shadow.
8. Facts: the hast melap time 7:21 pm comes from the family's panchang and is a draft until confirmed.
9. The website's text zone: set `site.textZone` inside the panel so the site's own text never touches the band.

## 2. Render rounds (what I saw, what I changed)

Every round: the full card once, the phone render, then zoomed crops from a 2x or 3x render (ornament, hero lettering,
every small line, every Gujarati line); the text-free art and a greyscale copy in round 2. Measured with a baseline probe
and the fonts' glyph bounds, not by eye.

- **Round 1** (render: 0 problems, 6 warnings). The programme rows' flex boxes ran the full card width, so QA read the
  cloth under them ("busy background", "within 80 px of the edge"): `.prog` is now bounded to the text field
  (x 204–876) in `panetar.css`. Phone: the #b21f1f band against the #8a1418 cloth is only 1.42:1, so the Panetar's red
  border dissolved into the Gharchola and the panel read as a cream card with a dotted rim (risk 4). Spacing measured:
  37 px from the band to the invocation, 69 px of air above the names (name height about 80 px: P16 failed), 79 below,
  100 px before the programme, 73 px at the foot. Gujarati shaping checked at 2:1: all correct.
- **Round 2.** Tested a 4 px selvedge of plain silk outside the band against the flush band (phone and 1:1 side by
  side): the panel's edge became crisp on the red cloth and the band read at once as the Panetar's red border, while at
  1:1 it is a thin cloth edge, not a second frame. Adopted as a system constant (`GH.LW.selvedge` 4; the panel keeps its
  slate size and place, the band moves 4 px in). Re-spaced to the measurements. Render: 0 problems, 0 warnings. Phone,
  greyscale and text-free art all read; the art alone is a calm, complete piece with its clear field (P22).
- **Round 3.** The head (44 px under the band) was tighter than the sides (62) and the foot (70): took 4 px from each
  group gap and gave it to the head. Final rhythm (ink to ink): head 54, invocation to શુભ લગ્ન 46, group gaps 75, 84 px
  of air above and below the names, programme pitch 68, 56 before the venue, calm foot 72. 300% crops: dandas are
  U+0965, the visarga is the Gujarati U+0A83 (two rings, not a colon), શ્રી, ણે, Shrikhand's લગ્ન (half-ga + na), સ્ત,
  ળા and the anusvara on રં all correct. The 300% band crop found a real flaw: the lattice puts tie dots exactly on the
  panel's edge (x 150, x 930, y 1620), so half-dots peeked out and fused with the cream selvedge into bumps on the outline.
- **Round 4.** `GH.ties` now omits any dot the panel would only partly cover (or that comes within 3 px of its edge);
  dots wholly under the panel stay, and every dot still takes its three seeded draws, so the hand is identical on every
  card (80 dots removed; all kept dots verified identical). 300% crops of the edges: clean. Final render with PDF:
  **0 problems, 0 warnings** (`designs/07-panetar-gharchola/out/check.json`). Another round would not change what a
  client sees.

**System as built (supersedes section 1 where they differ).**

- Band: 24 px #b21f1f, inset 4 px (selvedge) inside the 780 × 1400 panel: band x 154–178 / 902–926, y 224–248 /
  1592–1616; silk field x 178–902, y 248–1592; text field x 204–876 unchanged. Trikunti per side: 48 across, 90 down.
- Ties: dots whose circle would straddle the panel edge are not drawn (`clear`, default `GH.PANEL`, gap 3 px).
- Grain: `GH.cloth` strength 0.06 is Craft's unit, not a percentage; measured on the render it lifts the sindoor red
  channel from 138 to a mean of 139.6 (sd 1.6): the slate's "about 2%", felt not seen.
- Lines (CSS `top` of each box → measured ink): invocation 293 → 302–342; title 352 → 388–463; hosts 530; invite 582
  (→ 538–625); Nirali 701 → 709–789; & Maulik 821 → 829–910; parents 986 → 994–1074; date 1140 → 1149–1187;
  programme rows 1241 / 1309 / 1377 → 1262–1429; venue 1477 → 1485–1520.
- `site.textZone` {19, 15, 62, 66}: the measured zone (17, 14, 66, 67) reaches 6 px from the band's inner edge and the
  website spreads its own lines to the zone's edges, so the declared zone is the silk field inset 2% on every side.

## 3. Film (contact sheet)

`make-film.cjs … --contact-only` (no warnings). Layers: `L0-cloth`, `L1-ties`, `L2-zari` (depth 0) and `L3-panetar`
(depth 1), 12 text crops. Frame 0 is the finished poster: Nirali & Maulik and Sunday, 31 January 2027 on the panel over
the cloth. The open scene brings in ॥ શ્રી ગણેશાય નમઃ ॥ and શુભ લગ્ન (group 1), the hosts and invitation (2), the
parents (3), then the programme rows and the venue (4), in reading order; the card scene repeats it; the close inks the
names in left to right and holds names and date to the last frame. The art never moves (parallax 0, no particles, no
shimmer), nothing is cut off or doubled, and the bare panel between scenes is the engine's mandala transition over
identical art. Stage-1 workaround: `make-film` exports every card named in `film.order` and exits when one is missing,
so for this run only I set `order` to `["wedding"]` and restored the slate's order straight after (file compared byte
for byte). With all five cards built, the slate's order runs as it stands.

## 4. Self-review against brief §2

**A-items (any "yes" is a must-fix).**

- A1 one-hue ramp: **pass.** 6-cluster k-means: #f2ede2, #8b181c, #b22020, #3c0f10 and two tie tints: flat fields, no
  smooth mid-tones, and the zari #c9a23f (3.8%) is a separate hue. Honest note: the palette is a red family on cream by
  design (sindoor Gharchola, red Panetar border, maroon ink), the kankotri's own red.
- A2 light paper cannot have: **pass.** No glow, halo, vignette (0), highlight or sparkle; the Garba's mirror discs are
  specified flat with no glint.
- A3 gradient metal: **pass.** Zari is flat #c9a23f lines, olive-ochre, no gradient, bevel or sheen.
- A4 known AI palettes: **pass.** Not the flatlay set (our #f3eee3 / #c9a23f / #8a1418 against #EAD6C2 / #D5B690 /
  #570E0A), no pure white or black; the Pithi stays off the AI haldi wash (slate rule, carried into the handover).
- A5 near-repeats: **pass.** The zari grid is exact and integer-aligned with one fixed plate offset; every tie comes from
  one counted table; the only variation is the slate's seeded ±12% size and ±0.8 px position of hand-tied dots; band
  units are counted to fit each side and centred, corners resolved by a chaubundi square.
- A6 broken geometry: **pass.** 9 × 16 cells from the corner tile exactly; the 15 px lattice is exact.
- A7 mush at zoom: **pass.** At 300% every dot is a clean ring with its tinted centre; zari crossings resolve as woven
  checks.
- A8 inconsistent hand: **pass.** One stroke family (3 px zari pairs, 7 px tie rings, 4 px band dots, 1 px shadow and
  twill); no `ink` filter anywhere. Two dot sizes for two cloths, both set by the slate.
- A9 structural nonsense: **pass.** The panel lies on the cloth; the half-dots that touched its edge were removed
  (round 4).
- A10 motif soup: **pass.** Three motif types (zari grid, counted ties, the dotted border); no props; the text zone is
  plain silk.
- A11 figures and faces: **pass.** None: no putli dancers, elephants, parrots or Ganesha image.
- A12 cultural mash-up: **pass.** Gujarati cloths only, with the Gujarati invocation and rite names.
- A13 Western stand-ins: **pass.**
- A14 pseudo-text: **pass.** The art is dots and lines; every word is live text.
- A15 background blank: **pass, with a note.** The text-free art is a plain panel inside a patterned surround, but
  there's no arch and no glow, and both parts are named cloths with a ritual reason (the mama's Panetar, the in-laws'
  Gharchola), not decoration framing a blank.
- A16 wrong facts: **pass.** 31 January 2027 is a Sunday; slate facts verbatim; "at" for the rites, "from" for the
  meal; no numeric dates; the hast melap time is the slate's draft.
- A17 boilerplate: **pass.** Plain wording, no slogans, no exclamation marks.
- A18 template furniture: **pass.** No icons, no DATE | DAY | TIME row; the programme is typeset.
- A19 type effects: **pass.** Flat colour; every weight and the italic is a loaded cut (Rasa 400, 500, 600, italic
  400; Shrikhand 400), nothing faux.
- A20 type sprawl: **pass.** Two families, four sizes (120 / 88 / 44 / 40), no script face.
- A21 upscale artefacts: **pass.** All vector; no raster art.
- A22 material: **pass.** One grain, on the cloth only, about 1–2%; the silk flat with a 1% twill felt, not seen.
- A23 flatlay mock-up: **pass.**
- A24 one image, many functions: **not yet testable** (only the wedding exists). The system changes the dye on every
  function, plus the Mehndi's wash and the Garba's mirror discs, and the line sets differ per the slate.
- A25 film tells: **pass on the contact sheet.** Static art, one transition type, fades and an ink wipe (Gujarati
  revealed as whole lines, in reading direction, never letter by letter), held last frame. The music is rendered
  centrally and was not checked.

**P-items (any "no" is a should-fix; (must) items marked).**

- P1 one idea: **yes.** The Panetar over the Gharchola; the panel leads.
- P2 empty paper: **yes.** Silk field 67% W × 70% H of the card (the slate's panel); the text occupies a small part of
  it; the site zone is 62 × 66%.
- P3 flat-ink economy: **borderline.** The cream panel is 49% of the card and the sindoor cloth 42% (+ zari 4%), as the
  slate's 780 × 1400 panel sets it, so the one ground is just under 50%; inks: ink, Panetar red (4.1% band plus the
  head, one job: the Panetar), zari; five colours in all.
- P4 honest grounds: **yes.** #f3eee3 and #3b0e0f.
- P5 construction logic: **yes.** Stated module and pitch, counted and centred band units, resolved corners, exact
  symmetry about x 540, the panel's offset from the grid stated in the slate and kept.
- P6 one hand: **yes** (section 1.2, identical on every card).
- P7 deliberate imperfection: **yes.** Fixed (1, 1) zari plate offset; seeded tie unevenness (`Craft.rng(52)`),
  identical in every render. The ±12% is the slate's bandhani figure, not the brief's ±3% block-print stamp figure.
- P8 named tradition: **yes.** Ekdali, trikunti, chaubundi and satbundi counted on a true grid; the Panetar's trikunti
  border; the Gharchola's zari grid.
- P9 museum art: **n/a** (none used).
- P10 restrained metal: **yes.** Zari is flat lines only, never on or behind text; each pair is 10 px overall and reads
  on a phone.
- P11 hierarchy: **yes, with a note.** Four sizes, hero to body 3:1; one serif in roman and italic plus one display face.
  The weights (SemiBold names and date, Medium Gujarati) are the slate's.
- P12 typographic detail: **yes.** `lnum` on the date and times, curly apostrophe, Rasa's own ampersand, italic "son
  of"; no small caps or ranges needed.
- P13 date as one unit: **yes.** "Sunday, 31 January 2027".
- P14 scripts set properly **(must): yes.** Gujarati-designed faces, `lang="gu"` and `lang="sa"`, tracking 0,
  line-height 1.5 / 1.55, shaping checked at 300% (round 3), with Rasa's ambiguous ગ્ન avoided.
- P15 bilingual balance: **yes.** The Gujarati headline leads the card; the Gujarati rite names (44 px Medium) carry
  their Latin times (40 px).
- P16 air around the names: **yes** (after round 2). 84 px above and below an 80 px name; all text at least 240 px
  from the card's edges.
- P17 cultural precision **(must): yes.** ॥ શ્રી ગણેશાય નમઃ ॥ once, top centre, in Gujarati; Smt./Shri throughout;
  the community's own rite names.
- P18 specificity: **yes.** Panetar, Gharchola, named ties, Kanku Party Plot, the kankotri programme.
- P19 practical completeness: **partly.** Date with weekday, the right time words, venue and city, the road left to
  WhatsApp; but 13 lines (guide about 12) and two 38-character lines (guide about 34), exactly as the slate composes
  them; they fit the field (600 and 550 px of 672) and read on the phone.
- P20 suite logic: **yes for the system** (one grid, type system, date block and hand; each function changes the dye);
  to be confirmed when the function cards exist.
- P21 phone legibility **(must): yes.** Smallest text 40 px; ink 14.45:1 and red 5.84:1 on the silk; QA has no
  warnings; the greyscale copy reads.
- P22 text-free art: **yes.**
- P23 Canva-safe: **yes.** Live text with `data-role` throughout, two families, tracking 0.
- P24 print-ready: **yes.** Vector throughout; the zari is its own layer, so it could become real foil.
- P25 first and last frame: **yes** on the contact sheet (names and date at frame 0, held last frame, one transition
  type); the music's cadence is central.

## 5. Handover (for the designer of the Pithi, Mehndi, Garba and Sneh Milan cards)

- **Files.** `assets/gharchola.js` (the cloth and the panel; needs `../../studio/lib/craft.js`), `assets/panetar.css`
  (the type system), `wedding.html` (the model card: copy its head, its four `<svg class="layer">` elements and its
  `GH.build` call), `design.json` (add each card's entry with its `site` block; keep the film block and its slate
  order).
- **One call per card:** `window.ready = GH.build({ground, dot, centre, zari, silk, band, bandDot, colourOf, mirror})`
  fills `#cloth`, `#ties`, `#zari` (depth 0) and `#panetar` (depth 1). `ground` is the cloth's dye; `dot` / `centre`
  the tie ring and its tinted point; `colourOf(tie, c, r, n)` returns `{dot, centre}` to dye some ties another colour
  (the Mehndi's turmeric dots); `mirror: {}` swaps the dots for flat discs, r 6 with a 2 px #c9a23f rim (the Garba;
  try r 5 if the chaubundi discs crowd); `silk` is the panel (Mehndi only: #eef0e2) and `bandDot` should match it.
- **Colours** (slate): Pithi cloth #d9921c with red dots, ink #3b1d0b, panel plain #f3eee3; Mehndi cloth #2f6b35 with
  white and turmeric dots, ink #1f3a22, panel #eef0e2; Garba cloth #26346b with mirror discs, ink #1f2c55; Sneh Milan
  cloth #6b1b2e with zari dots, ink #4a1028. Set `--ink` on `:root`; keep the head in Panetar red #b21f1f (it belongs
  to the panel). Zari and turmeric are never text.
- **Never changes:** the panel (780 × 1400 at 150, 220; band 24 px #b21f1f with its 4 px selvedge, trikunti, corner
  chaubundi, 1 px shadow, twill), the grid, lattice, tie order and seed 52, the dot clearance at the panel edge, the
  four sizes and the classes, the text field x 204–876, the calm foot (at least 70 px above the band at y 1592).
- **Each card changes:** the dye (and with it the ink), and its lines per the slate: title at 120 px (`.tx.shri`, and
  Gujarati over Rasa SemiBold 44 px for પીઠી and સ્નેહ મિલન), one invitation line, Nirali & Maulik on one line at 88 px
  in Rasa SemiBold, date, time, place, then dress code or hashtag where the slate gives one; names and date inside
  y 600–1300; group gaps about 75 px and at least one name-height of air around the names.
- **Watch:** zari #c9a23f on the turmeric cloth is about 1.2:1 and may nearly vanish (look before deciding; report it
  rather than change the slate colour); set `lang="gu"` on every Gujarati run and never track it; keep ગ્ન-type
  conjuncts in Shrikhand if Rasa's stacked form is ambiguous; re-run the contact sheet with all five cards.

---

# Stage 2 (designer of the Pithi, Mehndi, Garba and Sneh Milan cards)

## 6. Plan for the four function cards (written before building)

### 6.1 What every function card keeps, and the one thing it changes

- **Kept from the wedding card, untouched:** the Panetar panel (780 × 1400 at 150, 220; 24 px #b21f1f band with its
  4 px selvedge, white trikunti, corner chaubundi, 1 px shadow, twill); the cloth's geometry (9 × 16 grid of 120 px
  cells, the 15 px lattice, the tie order, seed 52, the edge clearance); `panetar.css` (two families, the ladder
  120 / 88 / 44 / 40, the classes); the text field x 204–876 on the axis 540; no divider and nothing else drawn.
  `GH.build` already takes every per-card colour, so the four cards add no new drawing code unless a render shows
  a need.
- **Changed per function (the slate's P20 variable):** the cloth's dye, ground and ties together, and with it the ink.
  The Mehndi also washes its panel faint green; the Garba's ties become flat mirror discs. Every card draws the
  same seeded hand, so the five cloths are one Gharchola dyed five ways.
- **The head stays the Panetar's red.** The title (120 px Shrikhand) is #b21f1f on every function card, as the
  wedding's head is: the red belongs to the panel, so the panel and its words stay one constant while the cloth under
  it changes, and the red title is each card's one hot accent with one job, the event word (P3). Where a Gujarati
  title carries its transliteration (Pithi, Sneh Milan), that line is red too, so the title reads as one unit and
  does not echo the date (both are Rasa 600 at 44 px). Every other line is the slate's per-function ink.
- **Type per card:** title Shrikhand 120 (`lang="gu"` on પીઠી and સ્નેહ મિલન, line-height 1.5); subtitle Rasa 600 44;
  the Pithi's programme line Rasa 500 44 (`lang="gu"`, as the wedding's rite names); hosts and invitation Rasa
  italic 40; "Nirali & Maulik" Rasa 600 88 on one line; date Rasa 600 44 with lining figures; time, venue and address
  Rasa 400 40; dress code Rasa italic 40 (a quiet italic line, as the premium sangeet cards set it); hashtag Rasa
  roman 40. Four sizes, two families, nothing tracked.
- **Grid of the function cards (first pass, then by eye):** a fixed masthead, the title's ink beginning at the same
  height on all four cards, about 80 px under the band as the wedding's head is (54 px); the names at one fixed
  height on all four (ink about y 850–912), the date a group gap below them (inside y 600–1300 for the film),
  then the details at the wedding's spacing (24 px between the time and its date, line pitch 52, group gaps about
  75). What a function has between its title and the names (subtitle, programme line, hosts, invitation) sits under
  the title; the air left over goes between the title group and the invitation (a poster's gap) and to the foot,
  which stays calm (at least 120 px above the band, more than the head, for optical centring). The names keep at
  least one name-height (62 px of ink) of air above and below (P16). In the film the title and names then stay in
  place from card to card while the cloth changes under them. If a sparse card (the Mehndi) looks loose with a fixed
  masthead, its block is centred instead and the change is recorded.
- **Film groups:** on these poster cards the head arrives first, so the title (with its subtitle and the Pithi's
  programme line) is `data-group="1"`, the hosts and invitation 2, the names 3, the date, time, venue, dress code and
  hashtag 4: the card fills from the top down, and the title and names ink in (the engine's ink reveal for `title`
  and `names` in a card scene), Gujarati as whole lines.
- **Site blocks:** `emphasis: event`, `lettering: bold` (the site's heavy display face is the nearest to Shrikhand;
  its `playful` is a thin hand-lettered caps face), `align: center`, `backdrop: none`, the wedding's `textZone`
  {19, 15, 62, 66} (the same plain silk field); `accent` the title red, `ink` the card's ink, `soft` a darker tone of
  the card's own dye at 4.5:1 or more on the silk, `accent2` the card's cloth (as the wedding uses its sindoor).

### 6.2 The four cards

**Pithi (`haldi.html`, HALDI).** Mood (slate): Pithi morning, sunny and messy. Palette shift: cloth turmeric
#d9921c with red ties (kumkum on haldi: ring #b21f1f with a tinted tie point; checked against #8a1418 in round 1),
panel the plain Panetar #f3eee3 (never washed: A4's AI haldi wash), ink #3b1d0b, zari #c9a23f (1.08:1 on the
turmeric: it will nearly vanish into a tone-on-tone check; look before deciding, report rather than recolour). Puts in:
nothing drawn; the morning's programme as one Gujarati line under the head, as a kankotri lists its rites. Hierarchy,
top to bottom: પીઠી (Shrikhand 120, red) · Pithi (Rasa 600 44, red) · ગણેશ સ્થાપન · મંડપ મુહૂર્ત · પીઠી (Rasa 500 44,
ink) · "Join us to bless" (italic 40) · Nirali & Maulik (88) · Friday, 29 January 2027 (600 44) · Beginning at 9:30 in
the morning · The Desai home · Satellite, Ahmedabad (40). Optional line: "Wear yellow" (the slate's note; italic
40), the card's one practical line and its touch of mess. Ten lines.

**Mehndi (`mehendi.html`, MEHENDI).** Mood: a relaxed afternoon of songs. Palette shift: cloth henna-leaf green
#2f6b35 with white ties and turmeric ties, the two dyes by tie, not at random (first pass: ekdali and chaubundi white,
trikunti and satbundi turmeric, so the colours alternate along the diagonals; a turmeric eye in a white satbundi
is the alternative); panel washed faint green #eef0e2, its band dots the same; ink #1f3a22. Puts in: the panel's wash,
the one card whose silk changes. Hierarchy: Mehndi (Shrikhand 120, red: lal and lila, the Gujarati pair) · "Songs and
henna for" (italic 40, from the slate's note; "afternoon" stays with the time line) · Nirali & Maulik · Wednesday,
27 January 2027 · From 3 in the afternoon · The Desai home · Satellite, Ahmedabad. Optional line: none (the slate
gives none); seven lines, the calmest card, its air is the mood.

**Garba (`sangeet.html`, SANGEET).** Mood: a night of garba circles. Palette shift: cloth indigo #26346b; every tie a
flat mirror disc, paper-white #f3eee3 with a 2 px zari rim and no glint (r 6, or r 5 if the chaubundi crowd at phone
size); ink #1f2c55; red head on indigo is Kutch's own red, indigo and mirror (and Ajrakh's madder and indigo), checked
in round 1 so that it never reads as red, white and blue. Puts in: the mirror discs, the one card whose ties change
material. Hierarchy: Garba (Shrikhand 120, red) · "Dance with us to celebrate" (italic 40) · Nirali & Maulik ·
Saturday, 30 January 2027 · Raas-Garba from 8:30 at night · Dinner (one line if it measures 620 px or less in the
672 px field, else broken at the middle dot) · Kanku Party Plot, Ahmedabad (as the wedding card; the road goes in the
WhatsApp message). Optional lines (the slate gives two): Dress code: chaniya choli and kediyu (italic 40) and
#MaulikNiNirali (roman 40).

**Sneh Milan (`reception.html`, RECEPTION).** Mood: the formal dinner, the Trivedis' evening in Vadodara. Palette
shift: cloth maroon #6b1b2e with zari ties (ring #c9a23f with a maroon-tinted tie point), so the cloth turns quiet,
tone on tone (the reception's quieter ornament); ink #4a1028. Puts in: the formal register's host line. Hierarchy:
સ્નેહ મિલન (Shrikhand 120, red) · Sneh Milan (Rasa 600 44, red) · "The Trivedi family" / "request the pleasure of your
company" (italic 40, the slate's two lines) · Nirali & Maulik · Monday, 1 February 2027 · From 7:30 in the evening ·
Lehar Banquets · Alkapuri, Vadodara. Optional line: #MaulikNiNirali (roman 40).

### 6.3 Words I wrote, and why

- One invitation sentence per card, each leading into the names, each in its own words so the set does not read as a
  template: Pithi "Join us to bless" (guests bless with turmeric; the host is the venue, "The Desai home", so the
  line does not repeat it), Mehndi "Songs and henna for", Garba "Dance with us to celebrate". The Sneh Milan uses the
  slate's own lines. No exclamation marks, no slogans (A17), no gloss in brackets.
- Venues: a home is set as two lines (the home, then the area and city) because a guest needs the area to find it;
  the Garba keeps the wedding card's one-line "Kanku Party Plot, Ahmedabad". Every fact is the slate's, verbatim.

### 6.4 Risks for stage 2

1. Zari on turmeric (1.08:1) and the red band on green (1.05:1 in luminance): the selvedge keeps the panel's edge; the
   grid on the Pithi may become a ghost check. Judge on the phone render and in greyscale.
2. Mirror discs: 16 white discs in a chaubundi cell on indigo can buzz at 390 px; flat, never a glint.
3. Shrikhand 120 is heavy: the title must lead without shouting over the names; check the greyscale.
4. Shaping at 300%: પીઠી (ઠ with ી), સ્નેહ (સ્ conjunct, ે), મિલન (િ), ગણેશ (ણે), સ્થાપન (સ્થ), મંડપ (anusvara),
   મુહૂર્ત (ુ, ૂ, reph on ત), in Shrikhand and Rasa as set.
5. The Garba's time line and the dress-code line are 36–38 characters: measure before keeping one line.
6. A24: the four cards must differ by more than the title (cloth, ties, panel wash, register, line set).

## 7. Render rounds, stage 2 (what I saw, what I changed)

Every round: `render-design.cjs` on all five cards, `out/sheet.png` and `out/sheet-phone.png` once, the four new phone
renders side by side at their true 390 px, then crops at 1:1, 2:1 or 3:1 (hero lettering, every small line, every
Gujarati line, the cloth and band at the corners). Line positions measured with a baseline probe and the fonts' glyph
bounds (scratch `measure.cjs`), not by eye. The wedding card was not touched.

- **Before round 1: the plan's grid changed.** A fixed masthead and fixed names height (6.1) left the Mehndi with
  about 400 px of empty foot under a 77 px head (seven lines against the wedding's thirteen), so each card's block is
  instead centred optically in the silk field (head = 0.85 × foot, by measured ink) on one set of baseline steps
  shared by all four: title to transliteration 93, transliteration to the Pithi's programme line 87, 120 px of air
  between the head group and the body, hosts to invitation 52, invitation to names 128 (122 until round 4), names to
  date 110, date to time 59, time to venue 75, venue to address 52, to an optional line 110, dress code to hashtag 52.
  The names therefore sit at a different height on each card (ink tops 868–931, all inside y 600–1300 with their
  dates); the spacing never changes. This is the plan's own fallback ("its block is centred instead").
- **Round 1** (0 problems, 0 warnings). Shaping at 1:1 and 3:1: પીઠી (ઠ with ી), સ્નેહ (half-સ joined to ન, ે over
  it), મિલન (િ before મ) in Shrikhand; ગણેશ (ણે), સ્થાપન (સ્થ), મંડપ (anusvara), મુહૂર્ત (ુ, the joined હૂ, reph on ત)
  and પીઠી in Rasa 500: all correct. Small lines at 1:1: clean. Three findings. (1) The Garba's r 6 mirror discs
  crowd in the chaubundi: 1.4–4.6 px of indigo between discs at the 15 px pitch, merging into blobs at 390 px. (2) The
  Garba printed the wedding card's one-line "Kanku Party Plot, Ahmedabad"; the slate's Garba row gives the venue and
  the road, and the one-line note belongs to the wedding row, whose thirteen lines leave no room. (3) The zari on
  turmeric is the predicted ghost check (1.08:1): at 390 px a faint sheen, and the counted red ties carry the grid.
  The slate fixes the zari at #c9a23f, so it stays and is reported.
- **Round 2** (0/0). Discs r 5 (2 px zari rim kept), set beside r 6 at 2:1 and at 390 px: r 5 leaves 5 px of indigo
  between discs and reads counted and calm; r 6 reads as pearls. Garba venue and address on two lines, verbatim
  ("Kanku Party Plot" / "Sindhu Bhavan Road, Ahmedabad"), and re-centred. Pithi ties tried in sindoor #8a1418 against
  kumkum #b21f1f at 390 px: hardly darker, and it loses the morning's brightness and the match with the band and the
  title, so kumkum stays. Greyscale sheet: the red titles lead by size, the names by darkness, nothing else competes.
  Bottom-right band corners at 2:1 on all four cloths: the selvedge keeps the band's edge on the green (1.05:1 in
  luminance) and on the maroon.
- **Round 3** (0/0, with PDFs). PDF text extracts, Gujarati included; fonts embedded as on the wedding. The four
  text-free art renders: the empty panel on each cloth, no text baked in. 3:1 of Shrikhand's સ્ને and પી: clean edges.
- **Round 4** (self-review measurement). Air above the names was 56–63 px against 59 px of name ink (P16 at the
  limit), so invitation to names went from 122 to 128 on all four cards: 62–69 px above, 80 below. Final render with
  PDFs: **0 problems, 0 warnings** (`designs/07-panetar-gharchola/out/check.json`); sheet, phone sheet and 1:1 crops
  of the names checked.

**Function cards as built** (CSS top → measured ink; the silk field is y 248–1592):

- Pithi: પીઠી 395 → 408–521; Pithi 575 → 584–614; ગણેશ સ્થાપન · મંડપ મુહૂર્ત · પીઠી 657 → 664–713; invitation 826;
  names 921 → 931–990; date 1061; time 1123; venue 1198; address 1250; Wear yellow 1360 → 1368–1403. Head 160, foot 189.
- Mehndi: title 553 → 558–650; invitation 763; names 858 → 868–927; date 998; time 1060; venue 1135; address 1187 →
  1195–1228. Head 310, foot 364.
- Garba: title 480 → 486–577; invitation 689; names 784 → 794–853; date 924; time 986 (610 px wide, one line); venue
  1061; address 1113; dress code 1223; hashtag 1275 → 1283–1311. Head 238, foot 281.
- Sneh Milan: સ્નેહ મિલન 423 → 431–573 (586 px wide); Sneh Milan 603; hosts 754; invitation 806; names 901 → 911–970;
  date 1041; time 1103; venue 1178; address 1230; hashtag 1340 → 1348–1376. Head 183, foot 216.
- Colours as built: Pithi cloth #d9921c, ties #b21f1f with #eec27a points, ink #3b1d0b; Mehndi cloth #2f6b35, ties
  #f6f1e6 / #a7bf98 (ekdali, chaubundi) and #d9921c / #9c7f27 (trikunti, satbundi), panel and band dots #eef0e2, ink
  #1f3a22; Garba cloth #26346b, discs r 5 #f3eee3 with a 2 px #c9a23f rim, ink #1f2c55; Sneh Milan cloth #6b1b2e,
  ties #c9a23f with #9a5e36 points, ink #4a1028. Every head #b21f1f; zari #c9a23f on all five.

## 8. Film, stage 2 (contact sheet with all five cards)

`make-film.cjs … --contact-only`: **no warnings**. Exported per card: `L0-cloth`, `L1-ties`, `L2-zari` (depth 0),
`L3-panetar` (depth 1) and one crop per line (wedding 12, Mehndi 7, Pithi 10, Garba 9, Sneh Milan 10). Timeline in
the slate's order, which is the date order: open 4 bars, Mehndi 4, Pithi 4, Garba 4, wedding 5, Sneh Milan 4, close 3
(67.6 s at 104 bpm); each function holds 6 s, the wedding 8 s. Frame 0: Nirali & Maulik and Sunday, 31 January 2027
on the panel. Each function scene opens on its cloth with the empty panel (the layers separate cleanly), the title
inks in left to right (Gujarati as a whole line) with its transliteration and the Pithi's programme line (group 1),
then the invitation (2), the names inking in (3) and the details top-down (4). Nothing is cut off or doubled; the
last frame holds the names and date. Seen in the film's order the cloths run green, turmeric, indigo, sindoor, maroon:
light to dark across the week, the wedding's red at the peak. One note: the mandala wipe starts as a small zari ring
at the frame's centre (540, 960), which on these poster cards lies on the names' ampersand for two or three frames
before it opens (27 s, 47 s, 57 s on the sheet); it is the engine's transition and every scene reads. The run needed
no workaround now that all five cards exist.

## 9. Self-review, stage 2: the four function cards and the suite

**A-items (any "yes" is a must-fix).**

- A1 one-hue ramp: **pass.** 6-cluster k-means per card: two flat grounds of about 45% each (silk #f3ede2 or
  #eeefe1; cloth #d89421, #326c37, #29376c or #6c1e31), Panetar red 5.2–5.9%, zari 3.1–4.2% (merged into the turmeric
  on the Pithi), ink and tie tints at 1.2% or less: flat fields, no ramps.
- A2 light paper cannot have: **pass.** No glow, halo, vignette, highlight or sparkle; the mirror discs are flat
  rings with no glint.
- A3 gradient metal: **pass.** Zari is flat #c9a23f lines and rims.
- A4 known AI palettes: **pass.** The Pithi panel stays plain #f3eee3 (never the AI haldi wash); the Mehndi's
  #eef0e2 is a faint green on one card; no pure white or black.
- A5 near-repeats: **pass.** The wedding's counted lattice and seeded hand on every cloth.
- A6 broken geometry: **pass.**
- A7 mush at zoom: **pass.** At 2:1 and 3:1: rings with their tinted points, discs with clean rims, zari checks
  resolved, Gujarati edges clean.
- A8 inconsistent hand: **pass.** One stroke family; the only material change is the slate's mirror discs.
- A9 structural nonsense: **pass.** The panel lies on each cloth; dots and discs that would straddle its edge are not
  drawn (the disc's own radius is used for the clearance).
- A10 motif soup: **pass.** Grid, ties or discs, the border: nothing else on any card.
- A11 figures and faces: **pass.** None.
- A12 cultural mash-up: **pass.** Gujarati rites and cloths; the Garba's mirror work is Kutch's own.
- A13 Western stand-ins: **pass.** The Garba's red, indigo and cream sits in zari on a counted cloth and reads as Kutch
  and Ajrakh madder and indigo, not as a flag (checked on the sheet and the phone).
- A14 pseudo-text: **pass.** Every word is live text with its `data-role`.
- A15 background blank: **pass, with the wedding's note** (the plain panel is the mama's Panetar).
- A16 wrong facts: **pass.** Weekdays computed: 27 January 2027 Wednesday, 29 Friday, 30 Saturday, 1 February 2027
  Monday. Slate facts verbatim; the Garba now carries the slate's road (round 2).
- A17 boilerplate: **pass.** One plain invitation line per card in its own words; no exclamation marks or slogans.
- A18 template furniture: **pass.** No icons, rules or DATE | TIME rows.
- A19 type effects: **pass.** Loaded cuts only (Rasa 400, 500, 600, italic 400; Shrikhand 400).
- A20 type sprawl: **pass.** Two families and the same four sizes on all five cards.
- A21 upscale artefacts: **pass.** All vector.
- A22 material: **pass.** One grain, on the cloth only.
- A23 flatlay mock-up: **pass.**
- A24 one image, many functions: **pass.** The four differ by more than the title: the dye and its ink on every
  card; the ties (kumkum on turmeric, white and turmeric dyed by tie on green, mirror discs on indigo, zari on maroon);
  the Mehndi's washed panel; the line sets (the Pithi's Gujarati head, rite line and "Wear yellow"; the Mehndi's seven
  quiet lines; the Garba's dress code and hashtag; the Sneh Milan's formal host lines); the register of each invitation.
- A25 film tells: **pass on the contact sheet.** Static art (parallax 0, no particles, no shimmer), one transition
  type, fades and ink wipes, held last frame. The music is rendered centrally.

**P-items (any "no" is a should-fix; (must) items marked).**

- P1 one idea: **yes.** On every card the panel keeps the words and the cloth changes under it.
- P2 empty paper: **yes.** The silk field is unchanged; the text takes 54–61% of the card's width and 41–57% of its
  height (QA text zones), the Mehndi least.
- P3 flat-ink economy: **borderline, as the wedding.** Panel about 45%, cloth about 45%, red about 5.5% with one job
  (the Panetar: band, title, transliteration), five colours per card.
- P4 honest grounds: **yes.** Each ink is a deep tone of its own cloth: #3b1d0b, #1f3a22, #1f2c55, #4a1028.
- P5 construction logic: **yes.** One set of baseline steps on all four cards, optical centring stated (0.85),
  everything on the axis x 540 inside x 204–876.
- P6 one hand: **yes.**
- P7 deliberate imperfection: **yes.** The same seeded ties (`Craft.rng(52)`) and the fixed zari plate offset.
- P8 named tradition: **yes.** The four named ties, the Panetar's border, Kutch abhla discs on the Garba.
- P9 museum art: **n/a.**
- P10 restrained metal: **yes.** Zari lines and rims only, never on or behind text (on turmeric it nearly vanishes:
  reported, slate colour kept).
- P11 hierarchy: **yes.** Title 120 (red), names 88, date 44 SemiBold, the rest 40; greyscale checked.
- P12 typographic detail: **yes.** Lining figures in every date and time, a spaced middle dot in the two programme
  lines, Rasa's own ampersand, italic for invitations and the dress code, the hashtag in roman.
- P13 date as one unit: **yes.** Weekday, day, month, year on one line on every card.
- P14 scripts set properly **(must): yes.** `lang="gu"` on પીઠી, the rite line and સ્નેહ મિલન, line-height 1.5, never
  tracked, shaping checked at 300%.
- P15 bilingual balance: **yes.** The Pithi and Sneh Milan lead in Gujarati with their Latin names in red beneath;
  the Pithi's rites in Gujarati; Mehndi and Garba in Shrikhand's Latin, as the slate sets them.
- P16 air around the names: **yes** (after round 4). 62–69 px above and 80 below a 59 px name.
- P17 cultural precision **(must): yes.** Ganesh Sthapan and Mandap Muhurat open the Pithi morning as the slate gives
  them; Raas-Garba with chaniya choli and kediyu; the Sneh Milan hosted by the Trivedi family in Vadodara.
- P18 specificity: **yes.** The Desai home, Kanku Party Plot on Sindhu Bhavan Road, Lehar Banquets in Alkapuri, the
  named ties.
- P19 practical completeness: **yes.** Weekday date, the right time words ("Beginning at", "From"), the venue with its
  area and city on every card. Lines: Pithi 10, Mehndi 7, Garba 9, Sneh Milan 10 (guide about 12). Longest lines 38
  characters (the Garba's time) and 36 (the dress code; the Sneh Milan invitation), the slate's own words, 610 px at
  most in the 672 px field.
- P20 suite logic: **yes.** One grid, panel, type ladder, date block and hand; each function changes the dye.
- P21 phone legibility **(must): yes.** Smallest text 40 px (14 px on a 390 px phone); worst contrast 5.73:1 (red
  title on the silk), inks 10.8–13.3:1; QA has no warnings.
- P22 text-free art: **yes.** Each art render is a finished cloth with its plain panel.
- P23 Canva-safe: **yes.** Live text, two families, tracking 0.
- P24 print-ready: **yes.** Vector; the zari is its own layer; PDFs with live text.
- P25 first and last frame: **yes.** Names and date at frame 0 and held at the end.

**The suite as a whole.**

- **One hand:** the same panel, band, lattice, seed and stroke family on all five cards, one metal, every head in
  the Panetar's red; the five read as one Gharchola dyed five ways.
- **Rhythm:** the wedding is the formal, names-led card (thirteen lines, the programme); the four functions are
  posters led by their event word. Across the week the cloths run from light to dark with the wedding's sindoor at
  the peak.
- **Each function's mood:** Pithi sunny and messy (turmeric and kumkum, "Wear yellow"); Mehndi relaxed (henna green,
  white and turmeric dots, a washed panel, seven lines and air); Garba a night out (indigo, mirror discs, the dress
  code and hashtag); Sneh Milan formal (maroon with zari dots, tone on tone, "request the pleasure of your company").
- **Template risk:** what repeats on every card is the slate's suite device (the panel over the grid); what a guest
  reads changes per card: the title, the invitation's words, the line set, the ties. The hashtag appears on two cards
  only, as the slate says.

## 10. Handover (stage 2)

- **Files:** `haldi.html`, `mehendi.html`, `sangeet.html`, `reception.html` (each copies the wedding's head and four
  layers and makes one `GH.build` call); `design.json` (the four card entries with `site` blocks, lettering `bold`,
  emphasis `event`, the wedding's text zone; palette notes extended; film block unchanged); `assets/` unchanged (no
  new drawing code was needed). Renders in `out/`, films in `films/07-panetar-gharchola/`.
- **To change a card's spacing,** keep the shared baseline steps (section 7) and re-centre the block (head = 0.85 ×
  foot by ink); the names must stay inside y 600–1300 with their date.
- **Open for the family or the art director:** the Pithi's zari ghost (a paler zari, about #ecc977, would read at
  1.6:1 but departs from the slate's #c9a23f); the Garba's road (printed per the slate's Garba row, unlike the
  wedding's one-line note); the Mehndi's spelling; whether the Pithi at the Desai home blesses both of them or the
  bride.

# D14 Kalam & Madder: designer's notes

A single: `wedding.html` (the Subhalekha) and `engagement.html` (the Nischitartham), Telugu Hindu, Vijayawada.
Folder `designs/14-kalam-and-madder/`, film folder `films/14-kalam-and-madder/`.

## 1. Plan (written before building)

### 1.1 The idea in one sentence

The card is drawn the way kalamkari is made: every rule is two hand-drawn iron-black kalam lines with a dye channel
flooded between them, and those rules frame two things only, a straight-edged crop of a real Madras palampore
(Met 446817, CC0) and a flat dyed text panel: madder under the palampore's flowering crown on the wedding card, indigo
over its mound and trunk on the Nischitartham.

### 1.2 Measured before planning (scratch specimen in Chromium, the four Google Fonts files)

| Line | Face, size | Width |
|---|---|---|
| Bhavya | IM Fell French Canon 110 | 345 px (cap height 78, x-height 53, y descender 22) |
| *with* Phanindra | IM Fell French Canon italic + roman 110 | 720 px |
| శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు | Ramaraja 44 | 445 px (ink 36 above, 11 below the baseline) |
| శుభలేఖ | Ramaraja 88 | 236 px (ink 67 above, 11 below) |
| చి॥ల॥సౌ॥ / చి॥ | Ramaraja 44 | 140 / 45 px |
| request the honour of your presence | Sorts Mill Goudy italic 40 | 538 px (the longest Latin line; x-height only 18 px) |
| Wednesday, 10 February 2027 | Sorts Mill Goudy 44, lnum | 564 px |
| Jeelakarra Bellam at 10.32 am | IM Fell French Canon SC + Goudy 40 | 539 px |

- Ramaraja carries U+0964/U+0965, the dotted circle and the Telugu GSUB/GPOS features (akhn, blwf, abvs, blws, haln,
  psts, blwm). At 300% శ్రీ, స్తు, ఘ్న, శుభలేఖ and చి॥ల॥సౌ॥ shape correctly (ra-vattu, ta-vattu, na-vattu, au-matra,
  real double dandas).
- Weekdays recomputed: 10 March 2027 and 10 February 2027 are both Wednesdays.
- The palampore: both slate crops scanned at 62% for birds and animals: none in either (flowers and the feathery
  leaves only). The catalogue's "small birds" sit elsewhere in the cloth.
- **The cloth's ground is #ddae7d (crown) / #ddac78 (mound)**, median of the lightest 35% of pixels, not the slate's
  #e3c9a0 (far more than 3 levels apart; #ddae7d is next to the AI haldi-wash swatch #E1AB6A in brief A4). Plan:
  per-channel levels on the crops (black point kept, white point and gamma per channel: R 247.5/0.975, G 215.6/0.90,
  B 184.2/0.83) that bring the ground to #e3c9a0 while the madder reds (#9e4737) and the iron blacks (#4e2f25) stay where
  they are; the card's cotton is then #e3c9a0, re-sampled from the levelled crop. Reported as a slate fact that
  looked wrong.

### 1.3 Grid and margins (px on the 1080 × 1920 card)

One column, centred on x 540. Both frames share the same outer edges, x 108–972 (864 px), so the crop frame and the
text panel stack as one constructed object (the slate's 802 px crop at x 139–941 would sit 17 px inside the 864 px
panel on each side: a near miss, so the crop is taken at 0.4398× instead of 0.42×, still far below native size).
Margins 108 px left and right; all essential text inside x 72–1008 and y 144–1700.

Wedding card:

| Element | Position |
|---|---|
| Crown crop | x 120–960, y 0–372 (840 × 372), source (500, 564)–(2410, 1410) at 0.4398×, runs off the top edge |
| Its double rule | left, bottom and right; inner line centred on the crop edge, outer edge at x 108 / 972 and y 384.5 |
| Cotton gap | y 384.5–420 (35.5 px; room for the facing corner knots) |
| Text panel (madder) | x 108–972, y 420–1430; the double rule lies inside its edge (y 420–434 at the top) |
| First line | invocation baseline 493 (ink from 457, 22 px under the rule, as the slate measured) |
| Names | Bhavya baseline 985 (cap top 907), *with* Phanindra baseline 1095 |
| Date | baseline 1275, ink ends about 1287 (inside y 600–1300) |
| Last line | venue baseline 1383; the rule's inner edge 1416, 22 px under its ink, mirroring the top |
| Foot | plain cotton y 1430–1920 |

Wedding baselines: invocation 493 · శుభలేఖ 608 · hosts 706, 754 · invitation 810, 858 · Bhavya 985 · *with* Phanindra
1095 · parents 1169, 1217 · date 1275 · time 1330 · venue 1383. The crown is 10 px shorter than the slate's 382 px so
the two frames' corner knots do not touch; the text panel stays at y 420 as the slate set it. Group gaps follow the
slate's 8 px except around the names, which get about 2.5× the others (49 px from the invitation's baseline to Bhavya's
cap top, 45 px from Phanindra's baseline to the parents' capitals) and the detail lines, set 55 px apart so their
line boxes do not overlap. That is still about 0.6 of a name-height (P16 asks one): the slate's thirteen lines and the
y 1300 film limit leave no more (noted in the self-review).

Nischitartham card (the mirror: the art at the foot, the head left as cotton):

| Element | Position |
|---|---|
| Mound crop | x 120–960, y 1437–1920 (840 × 483), source (500, 2402)–(2410, 3500) at 0.4398×, runs off the foot |
| Its double rule | left, top and right; outer edge at x 108 / 972 and y 1425 |
| Text panel (indigo) | x 108–972, y 507–1390 |
| Baselines | invocation 580 · hosts 660, 708 · invitation 764 · చి॥ల॥సౌ॥ 837 · Bhavya 934 · చి॥ 1003 · *with* Phanindra 1100 · date 1182 · time 1237 · venue 1290 · address 1343 |
| Head | plain cotton y 0–507 |

### 1.4 Stroke family (one hand on both cards)

- Kalam line: iron black #2a1f1a, 3–4 px wide, drawn as a filled outline (not a stroked path) so its width can follow
  the pen: thick after each dip, thinning toward the next (never under 3 px), with one re-ink joint per side at a
  seeded place (a small blot and a 0.3 px jog where the stroke restarts).
- Hand wobble drawn into the geometry: a low-frequency displacement along the normal, ±0.5 px, three sines with
  seeded phases from `Craft.rng(103)`. No `ink` filter anywhere.
- The double rule: two such lines with a 7 px channel between them (13–15 px across). Channel: madder #93362a at 85%
  over the cotton, ochre #c9963f where the rule frames the madder panel, with about 4% pooling (a darker dye in
  seeded patches, heavier in the corners where the dye gathers).
- Corner knot: the outer line does not mitre or round off; it runs on past the corner, loops once outside it (radius
  6 px on the centre line) and crosses itself to set off along the next side, the way a pen turns without lifting.
  The loop's eye is flooded with the channel's dye. The inner line turns on a 3.5 px radius. Blots (width +1.2–1.8 px)
  where the pen stopped: the knot crossings and the stroke's start and end.
- No other line weights on either card: no hairlines, no type rules, no dividers.

### 1.5 Motif vocabulary and how it is drawn (`assets/kalam.js`, namespace `Kalam`, loaded by both cards)

Three things only, as the slate fixes: the double rule, the corner knot, the palampore crop.

- `Kalam.cotton(...)`: the card's cotton, #e3c9a0 with a 2.5% cloth grain (fine, slightly anisotropic noise like
  thread, clipped to the sheet so exported layers do not repeat it).
- `Kalam.line(points, ...)`: one pen stroke along a centre line: wobble, pressure, blots → a filled outline path.
- `Kalam.rule(...)`: a closed rule round a panel or an open rule round a crop running off an edge; returns the channel,
  the knot eyes, the two lines and the clip path that keeps the crop or the dye field inside the inner line.
- `Kalam.field(...)`: a flat dye field (madder, indigo) carrying the same cloth grain as the cotton.
- Everything seeded from 103 (the slate's seed); each side, line and knot draws its own sub-seed, so the two cards
  share the hand but not identical strokes.
- Layers: `#bg` (cotton, depth 0), `#crown` or `#mound` (the crop and its rule, depth 1), `#panel` (the field and its
  rule, depth 1). Parallax is 0 in the film, so the card stays one printed cloth.

### 1.6 Type scale (three families: IM Fell French Canon with its SC, Sorts Mill Goudy, Ramaraja)

| Role | Face | Size / line-height | Notes |
|---|---|---|---|
| Names | IM Fell French Canon | 110 / 1.0 | Bhavya over *with* Phanindra, "with" in its italic, tracking 0 |
| శుభలేఖ (title) | Ramaraja | 88 / 1.65 | lang te, never tracked, data-group 1 so it arrives with the invocation |
| Invocation, honorifics | Ramaraja | 44 / 1.65 | lang te |
| Date | Sorts Mill Goudy | 44 / 1.2 | lining figures |
| Hosts, invitation, parents | Sorts Mill Goudy italic | 40 / 1.2 | the family's voice in italic |
| Time, venue | Sorts Mill Goudy | 40 / 1.2 | lining figures |
| Labels | IM Fell French Canon SC | 40 | mixed case: "Jeelakarra Bellam" on the wedding, "Nischitartham" in the invitation line of the engagement |

All type cream #f3e8d2. Sizes per card: 110 / 88 / 44 / 40 (wedding), 110 / 44 / 40 (Nischitartham).

### 1.7 Colour on each card

- Wedding: cotton #e3c9a0 (about 43%), madder panel #93362a (about 42%), the crown crop (15%), ochre channel round the
  panel, madder channels round the crop, iron-black lines, cream type. About 40% of the pixels lie outside hue
  20–60° (A4: keep 25% or more; measured on the render).
- Nischitartham: cotton, indigo panel #2d3b5a (about 37%), the mound crop (20%), madder channels round both the panel
  and the crop, iron-black lines, cream type.
- Brown #6b4a2b only as the pooling tone in the ochre channel; never text.

### 1.8 How the Nischitartham varies the wedding card

Same grid, rule, knots, type system and column. Three variables change: the art moves from the head (the crown, abundant)
to the foot (the mound and trunk, a promise), the panel's dye from madder to indigo (its channel madder), and the
text drops శుభలేఖ and the parents and gains the Telugu honorifics above each name. It is lighter: fewer lines,
three sizes, the function name as an SC label inside the invitation line, and the cotton head left empty. It stands
alone: hosts, invitation, names, date, time, venue and city.

### 1.9 Film block (from the slate)

preset hamsadhwani-veena, tonic G, seed 103, transition fade, arch null, particles none on open, engagement, wedding
and close, parallax 0, vignette 0, shimmer 0, text_blur 4, grain 0.025; paper #e3c9a0 (the cotton, so the base fill
under the layers is the cloth, not the madder of `palette.paper`), gold #c9963f. Default order: open (the wedding card
as poster: Bhavya, *with* Phanindra and the date at frame 0) → engagement → wedding → close. Engine work: none from
me (the rule tracing itself is the central team's decision).

### 1.10 Risks I will watch

1. The crop reading as a pasted photograph: its edges hide under the inner kalam line, its corners are clipped to
   the line's radius, and its ground is levelled to the card's cotton.
2. Stair-steps on the long rules (A8): the wobble is geometry; check a 2:1 crop of a long side and a knot.
3. A4 hue share and the haldi-wash look of the cotton: measure on the render.
4. The knots crowding in the 35 px gap between the crown frame and the panel.
5. The vertical budget: the date's ink must end above y 1300; the honorific stacks on the Nischitartham must sit
   with their own name, not the name above.
6. Sorts Mill Goudy's small x-height (18 px at 40 px) on the phone; its lnum 4 and 7 dipping below the baseline.
7. The empty cotton foot (wedding) and head (Nischitartham) reading as unfinished rather than as calm cloth.
8. Telugu shaping on every render (300% crops), and no tracking on any Telugu run.

## 2. Build and look rounds

Files: `designs/14-kalam-and-madder/` (`wedding.html`, `engagement.html`, `design.json`, `assets/kalam.js`,
`assets/palampore-crown.jpg`, `assets/palampore-mound.jpg`; 856 KB of assets). Film folder `films/14-kalam-and-madder/`.

What the build changed from the plan above:

- The crops are stored at 2x the size they are shown (1680 x 744 and 1680 x 966, 0.88x of the museum image) so
  the PDF and any zoom stay sharp; on the card they are 840 x 372 and 840 x 483 (0.44x). Levels only: the crown
  per channel R 247.5/0.975, G 215.6/0.90, B 184.2/0.83 (white point/gamma); the mound, whose ground was a little
  warmer (#ddac78), G 215.6/0.949 and B 184.2/0.919. Re-sampled after levels: both grounds are exactly #e3c9a0.
- The Nischitartham panel is y 460-1387.5 (not 507-1390): the site importer needs a text zone 45% tall, so the
  panel grew upward and the extra 27 px went into the gaps round the honorifics and names. Its baselines: invocation
  533, hosts 615/663, invitation 723, చి॥ల॥సౌ॥ 803, Bhavya 901, చి॥ 991, *with* Phanindra 1088, date 1178, time 1234,
  venue 1289, address 1343.
- "with" and "Phanindra" are two elements (roles connector and groom) set as one line centred on x 540; their left
  edges come from measured widths once the fonts are in (`Kalam.pair`).
- `window.ready` also waits for the palampore (`Kalam.loaded`): an SVG `<image>` is not in `document.images`.

Round 1 (both cards). 0 problems, 0 warnings. Sheet, phone sheet, 3x crops of the knots and rules, 2x crops of all
Telugu, the names and the small lines. Found: the knots read as studs (a perfect circle with its eye flooded); the
joint blots read as beads; the cotton grain ran in long vertical streaks like brushed metal; the line edges were
vector-clean. Telugu shaping correct at 2-3x (ra-vattu and ī in శ్రీ, ta-vattu in స్తు, na-vattu in ఘ్న, au in సౌ,
U+0965 dandas); the measured text boxes match the planned baselines.
Round 2. Knots: the loop now swells and leans along the corner's diagonal (radius stays 6 px where it meets the
lines, with zero slope, so no kink), and its eye is left as cotton, so it reads as the pen's turn; blots reshaped
(fresh ink decaying over about 6 px at a start, a small pool at a lift, 0.35-0.6 px at the knots); edges ragged by
at most 0.16 px a side (the line never falls under 3 px; measured 3.2-3.5 px on the render). Cotton: short threads
both ways plus two slow mottles, the same noise on the cotton, the dye fields and (weft only) the iron lines.
Measured against the photograph's own ground (L* std of fine/mid/coarse detail 1.97/1.38/1.44) the cotton was
0.88/0.50/0.74. Look: at phone size the mid mottle read as blotchy parchment (A22).
Round 3. Mid mottle halved and slowed (cotton 0.86/0.24/0.65; madder 0.53/0.18/0.43; indigo 0.51/0.18/0.33), knot
variation narrowed (swell 0.18-0.28, lean +-0.08). Look: the cotton is felt, not seen, at phone size; the open knots,
the joints and the crop edges hold at 3x (no halo, no ringing, the crop's edge lies under the inner line). Final
render with PDFs: 0 problems, 0 warnings, on both cards.

Measured on the final renders:

| Check | Wedding | Nischitartham |
|---|---|---|
| Contrast of cream type (mean / worst) | 6.22-6.31 / 6.04-6.11 | 9.19-9.31 / 8.91-9.03 |
| Pixels outside hue 20-60° (A4, keep 25%+) | 39.9% | 40.7% |
| k-means, 6 clusters (A1) | #dfc59d 43%, #90372a 25%, then mixed | #dfc69d 41%, #2f3b59 27%, then mixed |
| Names (text boxes) | y 885-1123 | y 801-1116 |
| Date (box bottom) | 1295 (ink ends about 1287) | 1198 |
| Text zone (measured / in design.json) | 15,21,71,54 / 14,24,72,48 | 15,23,71,49 / 14,25,72,46 |
| Sizes and families | 110/88/44/40; 3 families | 110/44/40; 3 families |

The text zones in `design.json` are set inside the panels: the measured zone, padded 2%, reaches above the panel onto
the cotton, where the website's cream type would vanish.

## 3. Film contact sheet

`node films/make-film.cjs designs/14-kalam-and-madder --contact-only`: no warnings. Timeline open (wedding) 4 bars,
Nischitartham 4, wedding 4, close 2 at 92 bpm (39.5 s), fade transitions, no particles.

- Frame 0 is the finished wedding card: crown, both rules, the madder panel, "Bhavya", "with Phanindra" and the date.
- Layers: `L0-bg` (the cotton, whole card), `L1-crown`/`L1-mound` (crop and its rule, transparent round it), `L2-panel`
  (field and rule). No text in any art layer, no cotton in the frames' layers; every text crop holds only its own
  line ("with" and "Phanindra" separately, చి॥ alone).
- Text arrives by group: invocation and శుభలేఖ, hosts and invitation, honorifics and names, then the details; the
  close holds the names and the date on the panel; nothing cut off; the only doubling is inside the two cross-fades.
- One note for the central team (not a warning): the engine's ink wipe is used for every bride/groom/title role, so on
  this design it also wipes Telugu (శుభలేఖ in the wedding's own scene, చి॥ల॥సౌ॥ and చి॥ on the Nischitartham). It is
  a soft left-to-right wipe over about a second, not letter by letter, but A25 asks that Indic text not be revealed
  progressively; a fade for runs in an Indic `lang` would be safer.

## 4. Slate facts that looked wrong (used as given) and deviations

1. "Cotton #e3c9a0, sampled from the palampore (within 3 levels)": the photograph's ground measures #ddae7d (crown) and
   #ddac78 (mound). Used #e3c9a0 and levelled the crops onto it (levels only).
2. "72 px margins" with an 864 px panel: a centred 864 px panel leaves 108 px; the text keeps 180 px or more.
3. The crown at 0.42x (802 x 382 at x 139-941) would sit 31 px inside the 864 px panel on each side; taken at 0.44x
   (840 px) so both frames share x 108-972, and 372 px tall (source y from 564, trimming only the part that runs off
   the top) so the frames' knots clear each other with the panel still at y 420. The tide mark stays (card x 278-296,
   y 0-73).
4. "with Phanindra" is 720 px here, not 735.
5. The concept's engagement line "Krishnaveni Function Hall, Benz Circle" is 38 characters (brief: about 34) and has
   no city; set as the venue and address fields, "Krishnaveni Function Hall" / "Benz Circle, Vijayawada".
6. The wedding card's thirteen lines (P19: about 12) and "request the honour of your presence" (35 characters) are
   verbatim from the slate.
7. The ladder 110/40 gives a hero-to-body ratio of 2.75:1 (P11 asks 3:1-9:1); the slate forbids larger names or
   smaller type.
8. The slate's box-stacked spacing (8 px between line boxes) leaves three text-box overlaps (invitation/Bhavya,
   date/time, time/venue). Re-spaced: the names get 49 px above their capitals and 45 px below, the details sit at
   55-56 px; the date's ink still ends near y 1287 and the panel ends at y 1430 (slate: about 1415).
9. P16 (one name-height of air round the names) cannot fit the slate's budget: 0.4-0.45 of a name-height.

## 5. Self-review against brief §2 (both cards)

W = wedding (Subhalekha), N = Nischitartham.

**A1-A25 (does it look AI-made?)**

- A1 One-hue ramp. Pass W, N: flat cotton (43%/41%) plus an unrelated flat madder or indigo field, iron black, ochre.
- A2 Light paper cannot have. Pass W, N: no glow, vignette, bloom, sparkle; film vignette 0, shimmer 0.
- A3 Gradient metal. Pass W, N: no metal; the ochre is a flat dye at 85%.
- A4 Known AI palettes. Pass W, N, with the known risk: the cotton sits near #E9CB9B, but 39.9% (W) and 40.7% (N)
  of pixels lie outside hue 20-60° (25% asked).
- A5 Near-repeats. Pass W, N: nothing repeats; the four knots are one gesture drawn four times by hand (swell
  0.18-0.28, lean +-0.08), not a stamp; corners are resolved by the knots.
- A6 Broken geometry. Pass W, N: rules close; open frames run off the card; no line ends in a blob on the card (closed
  lines overlap at their joints); blots are at most 1.3 px over a few pixels.
- A7 Mush at zoom. Pass W, N: the palampore is a photograph at 0.44x of the museum image; its lines hold at 2-3x.
- A8 Inconsistent hand. Pass W, N: one stroke family (the kalam line, 3.2-3.5 px measured, 4.1 px after a dip); the
  swell follows the pen (thick after each dip, thinning), not chance; no ink filter anywhere; no stair-steps at 3x.
- A9 Structural nonsense. Pass W, N: nothing hangs; the frames align on x 108-972.
- A10 Motif soup. Pass W, N: three things (double rule, knots, palampore); one focal point each (the crown, the mound).
- A11 Figures and faces. Pass W, N: both crops scanned; no bird, animal or figure.
- A12 Cultural mash-up. Pass W, N: a Madras palampore and kalamkari drawing for a Coastal Andhra wedding.
- A13 Western stand-ins. Pass W, N.
- A14 Pseudo-text. Pass W, N: no text in the art; the palampore has none in these crops.
- A15 Background blank. Pass W, N: not an arch with ornament on four sides.
- A16 Wrong facts. Pass W, N: 10 March 2027 and 10 February 2027 are Wednesdays; no numeric dates; no "onwards" on a
  ceremony.
- A17 Boilerplate copy. Pass W, N.
- A18 Template furniture. Pass W, N.
- A19 Type effects. Pass W, N: flat cream type; real SC cut; real italic.
- A20 Type sprawl. Pass W (3 families, 4 sizes), N (3 families, 3 sizes); no script face.
- A21 Upscale artefacts. Pass W, N: crops below native size, levels only, no sharpening, no halo or ringing at 3x.
- A22 Material that is not material. Pass after round 3: one grain (the same noise on cotton, dye fields and lines),
  felt at phone size. The photograph keeps its own, stronger surface, as the slate asks; the seam lies under the rule.
- A23 Flatlay. Pass W, N.
- A24 One image, many functions. Pass: the art moves from head to foot (crown to mound) and the dye from madder to
  indigo, with different wording.
- A25 Film tells. Pass with one note: the tree is still from frame 0, no particles, fades only, the film ends on a
  held frame; the engine's soft wipe also falls on the Telugu title and honorifics (see §3), for the central team.

**P1-P25 (premium craft)**

- P1 One idea. Pass W, N: the card drawn as kalamkari is drawn; the palampore leads.
- P2 Empty paper. Pass W, N: the text zone is 71% x 54% (W) and 71% x 49% (N) of calm field; the foot (W) and head
  (N) are plain cotton (a quarter of the card each, by the slate's geometry; see §6).
- P3 Flat-ink economy. Partial W, N: two flat grounds of about 42% each (cotton and the madder or indigo panel) rather
  than one at 50-77%, as the slate's geometry sets; inks are iron, ochre or madder channel and cream: within 3-5.
- P4 Honest grounds. Pass: warm cotton, tinted darks (iron #2a1f1a, indigo #2d3b5a).
- P5 Construction logic. Pass: one column on x 540, both frames on x 108-972, every corner resolved by a knot,
  crops cut by the card edge once each.
- P6 One hand. Pass W, N: one line family on both cards.
- P7 Deliberate, consistent imperfection. Pass: wobble +-0.5 px, pressure, joints and knots from Craft.rng(103);
  identical in every render; grain felt, not seen.
- P8 A named tradition. Pass: kalamkari's order (iron-black kalam outline, then dye flooded between).
- P9 Museum art used faithfully. Pass: Met 446817 (CC0), 0.44x on the card, levels only, credited twice in
  design.json (museum, id, accession, title, licence field and value, url, crop).
- P10 Restrained metal. Pass (none).
- P11 Hierarchy from size and space. Partial W, N: 3-4 sizes, one serif family in roman, italic and real SC (IM Fell)
  plus Sorts Mill Goudy and Ramaraja; but the hero-to-body ratio is 110/40 = 2.75:1, under 3:1 (slate's ladder).
- P12 Real typographic detail. Pass: IM Fell French Canon SC, lnum on every date and time, Goudy's italic ampersand,
  italic "with".
- P13 Date as one unit. Pass: "Wednesday, 10 March 2027", "Wednesday, 10 February 2027".
- P14 Scripts set properly. Pass: Ramaraja, lang te, never tracked, line-height 1.65, shaping and U+0965 checked at
  2-3x.
- P15 Bilingual balance. Pass: the invocation at 44 px and శుభలేఖ at 88 px carry the Telugu with the same care.
- P16 Air around the names. Partial W, N: outer margins 180 px+, nothing within 80 px of an edge, but 0.4-0.45 of a
  name-height above and below rather than one (slate's budget).
- P17 Cultural precision. Pass: శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు once, top centre, in Ramaraja; Sri/Smt. for the
  parents and చి॥/చి॥ల॥సౌ॥ for the couple are the one Telugu system; Subhalekha, Nischitartham, Jeelakarra Bellam.
- P18 Specificity. Pass: a Madras palampore, kalamkari's own rule, the jeelakarra bellam muhurtham.
- P19 Practical completeness. Partial W: weekday, "at", venue and city are there, but thirteen lines and one
  35-character line (slate verbatim). Pass N: twelve lines, none over 34 characters, "Dinner to follow".
- P20 Suite logic. Pass: one grid, type system and hand; each card stands alone.
- P21 Phone legibility. Pass: details 40 px, small caps 40 px, contrast 6.2:1 (W) and 9.2:1 (N); reads in greyscale.
- P22 Text-free art. Pass: `*.art.png` is the crop and an empty dyed panel, calm.
- P23 Canva-safe. Pass: every word live text with a data-role, 3 families, no tracking.
- P24 Print-ready. Pass: rules and knots are vector paths; crops stored at 0.88x native for the 2x PDF; no foil.
- P25 First and last frame. Pass: frame 0 is the poster with names and date; ends on a held frame; one transition type.

## 6. Handover and what I would still improve

- The slate's geometry leaves the wedding card's foot (y 1430-1920) and the Nischitartham's head (y 0-460) as plain
  cotton, a quarter of each card. As a pair (the card turned over) it reads as intended, but a reviewer may find the
  wedding's foot unfinished; the natural fix is the whole tree on the wedding (crown at the head, mound at the foot).
- P3, P11, P16 and P19 are partial for reasons the slate fixes (two grounds, the 110/40 ladder, thirteen lines).
- Canva: IM Fell French Canon (+SC) and Sorts Mill Goudy are not on the approved list; the slate's fallback stands.
- Film: the wipe on Indic roles (§3) is for the central team.

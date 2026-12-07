# D17 Two Inks: designer's notes

Single: `designs/17-two-inks/wedding.html` and `save-the-date.html`, for Shruti Saxena (Hindu, Lucknow) and
Melvin D’Souza (Mangalorean Catholic). Brief: `slate.json` D17 and `SLATE.md` §D17.

## 1. Plan (written before building)

### The idea in one sentence

A two-colour risograph: each family is a flat disc in its own ink, the bride’s vermilion and the groom’s indigo, and
where the discs overlap a third ink, plum, belongs to neither family: the couple, and on the wedding card their date.

### Grid and margins (px on the 1080 × 1920 card)

- One centre axis at x 540 for every centred line; a second, off-axis vertical at x 580 for the date unit, the axis
  of the lens (the lens is tilted, so the unit is fitted on one vertical rather than following the tilt, which would
  read as misalignment).
- Text column x 72–1008 (the slate's); in practice no line comes nearer than 150 px to an edge. The longest line, the
  time line, is about 712 px (x 184–896).
- Film safe area: all essential text inside y 144–1700, names and date inside y 600–1300.
- **Wedding, top to bottom** (baselines; ink tops from Anek's measured metrics: Latin cap 0.64 em, ascender 0.68 em,
  Devanagari headline 0.64 em, top matras 0.89 em):
  - lockup “शुभ विवाह · Wedding”, 56 px, baseline 228 (ink about 178–246; the slate's y 170–245);
  - Kabir's line, 44 px, baseline 330 (ink 290–339);
  - discs: vermilion r 320 at (436, 720), indigo r 270 at (694, 800) printed 1 px right and 1 px down; together x
    116–965, y 400–1071; the lens 491 px tall, 327 px across at its widest (y 763);
  - the date unit in the lens on axis x 580, y 653–946 (the slate's 648–941 moved down 5 px and 1 px left, because
    “Saturday” measures 174 px, not 169, and at y 648 it clears the lens edge by only 23 px; at 653 the worst
    clearance of any line is 26.6 px): “Saturday” 44 px baseline 683, “20” 200 px baseline 838, “November” 44 px
    baseline 892, “2027” 44 px baseline 945; the gaps are 24 px from line to numeral and numeral to line, and
    “November”/“2027” at line-height 1.2;
  - names “Shruti & Melvin”, 120 px, baseline 1232 (ink 1151–1232): one name-height (80 px) of air under the indigo
    disc's lowest point (y 1071), which the slate's y 1100 would not give (29 px);
  - “invite you to their wedding”, 44 px, baseline about 1340: about one name-height under the names (P16);
  - the two-colour rule, 3 px, 24 px clear under the invite line's descenders and 24 px above the columns;
  - the families as two columns of three lines at line-height 1.2, mirrored on the centre axis: the bride's family
    set flush right to x 504 (under the vermilion half of the rule and the vermilion disc), the groom's family flush
    left from x 576 (under the indigo half and the indigo disc); a 72 px gutter keeps “daughter of” and “son of”
    from reading as one line;
  - time and venue, 44 px, one pair at line-height 1.2, ending near y 1680 (inside 1700).
  - Top margin 178 px to the first ink, bottom margin about 240 px: the classical lighter-top proportion.
- **Save-the-date** (lighter, quicker):
  - Kabir's line alone at the top, 44 px plum, baseline about 236 (67 px clear of the vermilion disc);
  - the pair at 90%: vermilion r 288 at (396, 600), indigo r 243 at (718, 672) printed +1/+1, overlapping 200 px
    (x 108–962, y 312–916);
  - “Shruti & Melvin” knocked out in paper at 120 px, baseline 702 (ink 621–702), ink x about 163–923: “Shruti” on
    the vermilion, the word space on the lens edge, “&” on the plum lens, “Melvin” starting on the lens and running
    onto the indigo; each end about 36 px inside its disc's edge (24 px is the floor);
  - SAVE THE DATE, 44 px SemiBold capitals tracked 0.1em, in indigo, about 32 px under the indigo disc;
  - the date unit in plum on the centre axis, y about 1014–1280: “Saturday” 56 px, “20” 200 px, “November 2027”
    56 px;
  - “Lucknow” under the date and “Invitation to follow” lower, as a quiet foot line, so the 400 px of paper under
    the date does not leave the card top-heavy (judged on the render).

### Stroke family

There is almost no line work: flat fills (two exact circles and their lens) and one 3 px rule, the type layer's
two-colour divider. The only other marks are the paper's own fibre flecks (0.5–1 px, in the paper layer). No `ink`
displacement anywhere (all of it is geometry). The printed feel comes from print, not from wobble:

- the indigo plate offset 1 px right and 1 px down (`Craft.misregister(svg, 1, 1)`), fixed, the same on both cards:
  it shows as a 1 px step where the rule's two halves meet and a hairline of indigo along part of the lens edge,
  where a riso shop's plates would disagree;
- ink density ±3% under a low-frequency mask, and a riso stipple of pinholes over about 3% of every solid (a seeded
  turbulence threshold: `Craft.dots` draws a frame of beads round a rectangle, not a stipple field, so the stipple is
  the design's own filter in `assets/twoinks.js`);
- one grain recipe for all three inks (seeds differ), one paper for the card (A22).

### Motif vocabulary and the shared script

`assets/twoinks.js` (window `TI`), loaded by both cards after `studio/lib/craft.js`, deterministic (`Craft.rng`
seeds, seeded `feTurbulence`):

- `TI.INK` the four colours; `TI.REG` the indigo plate's offset {1, 1};
- `TI.paper(seed)` the recycled sheet: flat #f3f0e8, a faint tooth and mottle clipped to the sheet itself (so the
  layers the film cuts do not each carry a copy of the paper), and sparse seeded fibre flecks;
- `TI.riso(id, seed)` the ink filter (density mask × pinhole stipple, clipped to the shape's own alpha);
- `TI.discLayer(prefix, circle, colour, seed, reg)` one flat disc on its own plate;
- `TI.lensD(A, B)` the exact lens path (two minor arcs between the circles' intersection points) and
  `TI.lensLayer(...)` the plum spot-colour lens, drawn as its own flat shape, never as a blend;
- `TI.ruleSVG()` the two-colour 3 px rule (vermilion x 420–540, indigo x 540–660 on the indigo plate).

Each card has exactly four art layers, in this DOM order: `#bg` (paper, depth 0), `#vermilion`, `#indigo`, `#lens`
(depth 1 each, parallax 0): the three ids the committed film effect needs. Nothing is drawn inside the discs: no
pattern, no hearts, no rings, no gradient.

### Type scale (Anek Devanagari, one family, wdth 100, Google Fonts wght 400/500/600)

| Role | Size | Weight | Line-height | Tracking | Colour |
|---|---|---|---|---|---|
| Date numeral “20” (both cards) | 200 px | SemiBold 600 | 1.0 | 0 | paper on plum (wedding), plum (save-the-date) |
| Names (both cards) | 120 px | Medium 500 | 1.0 | 0 | plum (wedding), paper knock-out (save-the-date) |
| Lockup “शुभ विवाह · Wedding” (wedding) | 56 px | SemiBold 600 | 1.5 | 0 | शुभ विवाह vermilion, the dot plum, “Wedding” indigo |
| “Saturday”, “November 2027” (save-the-date) | 56 px | SemiBold 600 | 1.2 | 0 | plum |
| Kabir's line (both) | 44 px | Regular 400 | 1.55 | never tracked, `lang="hi"` | plum |
| Lens words “Saturday”, “November”, “2027” | 44 px | SemiBold 600 | 1.2 | 0 | paper on plum |
| SAVE THE DATE | 44 px | SemiBold 600 capitals | 1.2 | 0.1em | indigo |
| Invite, parents, time, venue, Lucknow, Invitation to follow | 44 px | Regular 400 | 1.2 | 0 | indigo |

Four sizes a card (200 / 120 / 56 / 44); hero-to-body 120:44 = 2.7:1 for the names and 200:44 = 4.5:1 for the date.
Lining figures everywhere (`font-variant-numeric: lining-nums`; Anek's default figures are already lining), real
apostrophe in D’Souza, one ampersand style.

Found while measuring: **Anek Devanagari's middle dot (U+00B7) has zero advance width** (its ink sits on the
following space, so “pm · Dinner” renders as “pm ·Dinner”). The slate's character stays in the text; each dot is
wrapped in a span with a right margin of 0.18em that restores an even space either side. Canva cannot carry that
margin, so a Canva setting in Anek will need a space added by hand (noted for `canva.json`).

### Colour use

- Paper #f3f0e8 about 76% of the wedding card and 80% of the save-the-date.
- Vermilion #e0452b: the bride's family's disc, the 56 px शुभ विवाह, the rule's left half; never small text (3.65:1).
- Indigo #2b3a8c: the groom's family's disc, all the reading text (8.84:1), the rule's right half.
- Plum #5b2a55: the lens (a flat spot colour, not a multiply), Kabir's line, the names, the save-the-date's date;
  the dot of the lockup, the one small sign that plum is where the two meet.
- Paper knocked out of the inks: the wedding date (9.67:1 on plum), the save-the-date's names (3.65:1 on vermilion,
  large text only).

### How the save-the-date varies the wedding card

One variable each, the system kept: the same two inks and plum lens at 90%, overlapping less (200 px, a third of the
larger diameter), so the two families are seen to come together rather than already together; the names move into
the discs (knocked out across both inks and the lens) and the date moves out of the lens to stand below as the
wedding card's unit in plum. No lockup, no rule, no parents, no time or venue: six lines instead of nine rows.

### The film block (from the slate)

`preset` khamaj-bansuri, `tonic` G, `seed` 143, `transition` fade, `arch` null, `particles` none on open, wedding,
save-the-date and close, `parallax` 0, `vignette` 0, `shimmer` 0, `grain` 0.015. Data groups: wedding lockup and
Kabir 1; invite 2; divider, parents 3 (the rule draws outward just before the columns arrive); date, time, venue 4
(names and date are on the poster from frame 0). Save-the-date: Kabir 1, names and SAVE THE DATE 3, date, Lucknow and
“Invitation to follow” 4.

**Engine hooks (committed, built centrally):** three top-level `.layer` SVGs with ids `vermilion`, `indigo` and `lens`
on the wedding card (and the same three on the save-the-date), each the finished still state: the vermilion disc on
its plate, the indigo disc on its plate (offset +1/+1), the plum lens. The date is ordinary `.tx` text with
`data-role="date"`, so the engine can hold it back until the lens appears.

### Risks I will watch

1. Reading as a logo (two overlapping circles) or a Venn diagram: keep them unequal and off-axis, crisp paper, real
   print texture, the date inside the lens; nothing decorative.
2. The lens date: every line 24 px or more inside the lens edge, re-measured on the render.
3. The riso texture reading as digital noise (A22) or as blur: pinholes must be crisp and sparse, density variation
   felt rather than seen; check at 1:1 and 2:1.
4. The misregistration reading as a rendering bug (A6/A9): 1 px only, the same plate offset everywhere.
5. Devanagari shaping: the nukta in पढ़े (U+0922 U+093C), the conjunct प्र, the anusvara in पंडित, ई, the double danda
   U+0965 after a space; शुभ विवाह's ु and the ि matras. Untracked, `lang="hi"`.
6. Text boxes: Anek's line boxes are tall (ascent 1.01 em, descent 0.69 em), so stacked Latin lines will be flagged as
   overlapping boxes even when the ink is well apart: check each in a crop, never close up the leading to silence it.
7. The middle dot (above), and the names knocked out of three colours: legibility at phone width.
8. The website's text zone: below the discs the clear area is about 40% tall; the importer's names minimum is 45%,
   so the widened zone will touch the discs' lowest arcs (noted in design.json's site block).
9. Faith-neutral: no invocation, no cross, no Ganesha, nothing in the discs.

## 2. Build and look rounds

Each round: `render-design.cjs` on both cards, the sheet and the phone sheet looked at once, then zoomed crops made
with sharp (1:1, 2:1, 3:1 and 4:1) and measurements taken on the render itself (text pixels are where
`<card>.full.png` differs from `<card>.art.png`; circle edges from the geometry as printed).

**Round 1 (wedding).** Problem: the lens date failed contrast (2.9:1) and the 80 px edge check, because its four
`display:block` spans were full-width boxes reaching across the discs and the paper; fixed with `width:max-content`
and auto margins. Then, looking:
- The lens's pinholes showed the discs under it (dark indigo and red specks in the plum; 0.03% of the lens opened to
  paper, against 3–4% on the discs). A riso shop prints a third spot ink into a knock-out, so its holes show paper:
  `TI.lensLayer` now lays a sheet of paper 1.2 px inside the lens edge under the plum (inset so the two shapes never
  share an anti-aliased edge and leave a pale fringe).
- The stipple was too even and too heavy (3.4–4.0% of each solid bare paper plus 3.9% half-lifted, as uniform salt at
  2:1). Retuned: a three-octave noise at 0.62 mapped through a table (solid below the middle, up to 8% thinner just
  above it, bare paper at the peaks).
- The plan said the indigo plate's +1/+1 offset would show as a hairline of indigo along the lens edge. It does not:
  the lens is registered to the true geometry and trapped over both discs, so the indigo disc's shifted edge always
  lies under plum or recedes behind it (I worked the normals through). The offset shows where the rule's two halves
  meet (a 1 px step, checked at 4:1). The comments in `twoinks.js` now say so.
- Time and venue sat only 77 px (baseline to baseline) under the parents' last line, 1.47 lines, so the details did
  not read as their own group: moved down to a clear break.
- Data groups changed from the plan: the divider is group 2 and the invite group 3. The engine's close shows every
  group-3 line except parents and subtitles, so a group-3 rule would have floated alone under the names; with the
  invite in group 3 the close reads "Shruti & Melvin / invite you to their wedding" with the date, and in the card's
  own scene the rule draws before the lines arrive, as the slate's film treatment asks.

**Round 2 (both cards; save-the-date built).** The save-the-date follows the plan: Kabir's line (top 194), the pair at
90%, the names knocked out at 120 px (ink y 620–702), SAVE THE DATE (ink 946–975, 34–60 px under the discs), the
date unit in plum (ink 1013–1273, inside the film's 600–1300), Lucknow (1319–1349) and "Invitation to follow".
- The foot line at baseline 1650 looked adrift. It now sits on the wedding card's last baseline (1685), so the pair
  ends level and the save-the-date is framed by Kabir's line at the top and this line at the foot. The 300 px of paper
  between Lucknow and the foot line is a deliberate silence (see still to improve).
- Ink measured again: 2.3–3.1% of each solid bare paper, 2.1–2.6% half-lifted; the lens now 2.4% paper (was 0.03%).

**Round 3 (both).** Pinholes now follow the density mask (the fine noise is nudged by −1.25 × (density − 0.97) before
the table), so the ink opens more where it runs thin, as a starved drum does: about 1.5% to 5% across a solid, felt
at phone width as gentle mottling.
- The save-the-date names, measured row by row: the lens's right edge (the vermilion circle's arc) ran 1.5–8 px to the
  right of the M's right stem, a near-tangent wedge of plum; the lens's left edge sat 16.5 px from Shruti's i and 27 px
  from the &; the ends were 34 and 43 px inside their discs. I tried moving the line 4 px right (`left: 8px`): the ends
  balanced (38/39) but the i came to 12.5 px from the lens edge, because I had the direction of that edge backwards.

**Round 4 (both).** The fix that serves all three: the names' word spaces opened by 4 px (`word-spacing: 4px`, on both
cards so the names are set alike), the box centred. Now the lens's left edge falls mid-way between "Shruti" and "&"
(20.5 and 22 px), its right edge runs behind the M's right stem with no more than a 4 px sliver either side (2.2 px at
the cap top, 3.9 px at the foot, low contrast: plum on indigo is 1.09:1), and the ends sit 30.7 px (S, vermilion) and
38.6 px (n, indigo) inside their discs, above the 24 px floor.
- The wedding names had 78 px of air above (to the indigo disc's lowest point, y 1071) and 76 px below, against their
  own 83 px ink height (P16): names moved to top 1156 (ink 1154–1236), invite to 1316, rule to 1382, parents to 1407;
  the parents-to-time gap narrowed from 64 to 54 px so the venue's comma still ends at y 1689, inside 1700. Air above
  and below the names is now 82 px each.
- The wedding's site block: the clear area under the discs is 84 × 42%, under the importer's 55 × 45% floor for
  names-led cards, which would have widened the zone to y 53–98% and set the website's first line across the discs'
  lowest arcs. The wedding's site emphasis is therefore `event` (floor 50 × 30%) on the honest clear zone {8, 57, 84,
  40}; the save-the-date keeps `names` on {8, 49, 84, 46}, which clears the floor and starts 25 px under the discs.

**Final render (with PDFs): 0 problems.** Four warnings, all text-box overlaps from Anek's tall line boxes (ascent
1.01 em + descent 0.69 em), checked as ink: names to invite 82 px apart; time to venue 15 px (ordinary 1.2 leading,
descender to ascender); SAVE THE DATE to "Saturday" 37 px; "November 2027" to Lucknow 45 px. None silenced by
tightening the leading.

### Measured on the final render

| What | Wedding | Save-the-date |
|---|---|---|
| Ink extents (y) | lockup 178–244, Kabir 289–336, date 654–945, names 1154–1236, invite 1319–1357, rule 1383–1386, parents 1410–1546, time 1601–1638, venue 1654–1689 | Kabir 195–242, names 620–702, SAVE THE DATE 946–975, date 1013–1273, Lucknow 1319–1349, foot 1654–1684 |
| Lens date to lens edge | Saturday 24.8 px (to the printed indigo arc; about 26 to the lens edge itself), 20 40.4, November 30.3, 2027 33.8 | (date outside the lens) |
| Names to disc edges | (names on paper) | S 30.7 px inside vermilion, n 38.6 inside indigo; lens edges as above |
| Bare-paper pinholes / half-lifted | vermilion 2.6–2.7% / 1.7–2.4%, indigo 3.5% / 2.5%, lens 1.6% / 2.1% | vermilion 1.9 / 1.9, indigo 1.6 / 1.8, lens 2.0 / 1.7 |
| Coverage (nearest ink) | paper 77.6%, vermilion 9.8, indigo 6.7, plum 5.9 | paper 80.9%, vermilion 9.1, indigo 6.0, plum 3.9 |
| Contrast (render-card, mean / worst) | indigo lines 8.5 / 8.2, plum 9.3 / 9.0, date in the lens 7.6 / 7.6; शुभ विवाह vermilion on paper 3.65 at 56 px (by hand: the QA measures the line's indigo) | names 4.85 / 3.35 (paper across three inks, 120 px), indigo 8.4 / 8.2, plum 9.3 / 9.1 |

Devanagari checked at 300%: शुभ (ु under श), वि and वा, प्र (U+094D with the rakar under प), पढ़े (nukta U+093C
under ढ, े above), पंडित (anusvara U+0902, ि before त), and ॥ (U+0965) after a space; untracked, `lang="hi"`.
Greyscale copy of both phone renders: every line reads; the lens merges with the indigo in grey (plum on indigo is
1.09:1), which no text depends on.

## 3. Film contact sheets

- **Main film** (`films/17-two-inks/out/contact.png`, 33 s: open 0–10, the wedding card 10–23.3, close 23.3–33; no
  warnings). Frame 0 is the poster: the discs, the lens with its date and "Shruti & Melvin". Then the lockup and
  Kabir (group 1), the rule draws (group 2), the invite and the two families (group 3), time and venue (group 4). The
  card's scene opens on the art alone (discs and lens, no text), then the lines arrive by group and y. The close holds
  the names, the invite line and the date, and the film ends on that held frame (26–33 s). Layers export cleanly as
  `L0-bg`, `L1-vermilion`, `L2-indigo`, `L3-lens` (no opaque pixel outside either disc; the lens carries its own
  paper base), and ten text crops.
- **Save-the-date cut** (`films/17-two-inks-save-the-date/out/contact.png`, 16.3 s, no warnings): frame 0 is the pair
  with the knocked-out names and the date unit; Kabir, SAVE THE DATE, Lucknow and "Invitation to follow" arrive in
  that order; the close holds the whole card.
- Seen and passed on (engine, central): the `fade` transition draws the incoming frame scaled from 1.04 to 1.0, so at
  the card-to-close fade (23.0 s) the two flat discs show a doubled edge for a fraction of a second. On busy art this
  reads as a dissolve; on two flat circles it reads as a ghost ring. The slate fixes `fade`; the committed disc-slide
  work could use a pure cross-fade for this film.

## 4. Self-review against brief §2 (W = wedding card, S = save-the-date)

**A1–A25 (does it look AI-made?)**
- A1 One-hue ramp: pass. k-means (6 clusters, 64×64): W paper #eeeae3 59% and #f4f2e8 7%, vermilion #df4e36 9%,
  indigo-plum #4f427d 9%, and text/edge mixes #cec7cd 11%, #ac8c9a 4%; S paper #eeebe3 71% and #f4f4ea 4%, vermilion
  #e1523a 9%, indigo #4d4683 8%, mixes 5% and 3%. One flat ground and three unrelated flat inks.
- A2 Light paper cannot have: pass. No glow, halo, bloom or vignette; no shading of any kind (film vignette 0,
  shimmer 0).
- A3 Gradient metal: pass. No metal.
- A4 Known AI palettes: pass. Recycled off-white #f3f0e8, vermilion, indigo, plum; no pure white or black.
- A5 Near-repeats: pass. Nothing repeats; the two families' columns are mirrored by alignment on the centre axis
  (flush right to x 504, flush left from x 576), exactly.
- A6 Broken geometry: pass. Two exact circles; the lens is computed from their intersection points as two minor arcs,
  so it closes exactly; the rule's halves butt at x 541 with a 1 px trap.
- A7 Mush at zoom: pass. At 300% the circle edges and the lens tips stay sharp; the stipple is 1–3 px specks with hard
  edges, a print texture rather than detail turned to noise.
- A8 Inconsistent hand: pass. One drawn measure (the 3 px rule); no `ink` wobble anywhere; the riso filter only masks
  alpha, it never moves an edge.
- A9 Structural nonsense: pass. Nothing hangs or crosses; one plate offset (+1/+1), the same on both cards.
- A10 Motif soup: pass. One motif (two discs and their lens), nothing decorating the overlap, nothing in the text zone.
- A11 Figures and faces: pass. None.
- A12 Cultural mash-up: pass. No motifs from any tradition; faith-neutral as culture-type.md §5.4 asks for an
  interfaith card.
- A13 Western stand-ins: pass. No rings, hearts or wax seals.
- A14 Pseudo-text in the art: pass. Every word is live text; the art is two circles, a lens and paper.
- A15 Background blank: pass. No arch, no frame; an asymmetric pair of discs carrying the date or the names.
- A16 Wrong facts: pass. 20 November 2027 is a Saturday (computed); every fact and both script lines verbatim; "at" on
  the ceremony; no numeric date. The stacked date unit leaves out the slate's comma, as a stacked unit does.
- A17 Boilerplate copy: pass. "invite you to their wedding" and "Invitation to follow"; no listed phrase, no
  exclamation mark. ("Two families, two inks" is the concept's name in design.json, never printed.)
- A18 Template furniture: pass. No icons, QR, badges or buttons.
- A19 Type effects: pass. No shadow, outline or glow; the knock-outs are paper showing through ink.
- A20 Type sprawl: pass. One family (Anek Devanagari 400/500/600); four sizes a card (200/120/56/44); no script face.
- A21 Upscale and fill artefacts: pass. No raster images.
- A22 Material that is not material: pass, with a note. One paper (`TI.paper(17)` on both cards) and one ink recipe for
  all three inks (seeds differ). The type is clean: live text cannot take the filter without breaking Canva and
  small-size legibility, and riso type at these sizes prints near-solid. At phone width the stipple reads as ink
  mottling; at 1:1 the pinholes are seen, as on a real riso solid.
- A23 Flatlay mock-up: pass. None.
- A24 One image, many functions: pass. The save-the-date changes what the slate names: the pair at 90% overlapping by
  a third instead of a half, the names inside the discs, the date out of the lens; six lines instead of nine rows.
- A25 Film tells: pass on the contact sheets (no boiling or drift, parallax 0, one transition type, Devanagari arrives
  by line, the film ends on a held frame), with one engine observation: the fade's 1.04 zoom doubles the flat discs'
  edges mid-fade at 23.0 s (section 3), passed to the central film work.

**P1–P25 (premium craft)**
- P1 One idea: pass. Two families, two inks, and the third ink where they meet holds the couple's day; one hero per
  card (W the date in the lens, S the names across the discs).
- P2 Empty paper: W partial, S pass. Calm ground W about 78%, S 81% (type-led 60–85%). But the wedding's clear area
  under the discs is 84% × 42%, short of the brief's "about 70 × 60" and the importer's 55 × 45 names floor, because the
  slate's discs take the middle. Done: the wedding's site block is event-led (floor 50 × 30) on the honest zone.
- P3 Flat-ink economy: partial. One ground (78/81%) and three inks, four colours in all; but vermilion is not a
  3–5% accent: it is one family's disc (about 10%), which is the concept, so kept. The accent with one job is plum, the
  couple's ink (6% / 4%).
- P4 Honest grounds: pass. Recycled off-white #f3f0e8 (the direction's own, a touch greyer than §P4's range); the
  darks are indigo and plum, never black.
- P5 Construction logic: pass. Circles stated (W 640 px at (436, 720) and 540 px at (694, 800); S 576 px at (396, 600)
  and 486 px at (718, 672)), the lens computed; the asymmetry is deliberate and appears once; the columns mirror
  exactly.
- P6 One hand: pass. One stroke (3 px), one level of detail, the same inks, paper and grain on both cards.
- P7 Deliberate, consistent imperfection: pass. The indigo plate +1/+1, fixed on both; seeded feTurbulence and
  `Craft.rng(17)` flecks; identical on every render (no Math.random or Date; the stipple statistics repeat).
- P8 A named tradition, drawn to its own rules: pass, as a print process: the risograph's grammar (flat spot inks, a
  third spot ink trapped over the discs rather than a blend, knock-outs in paper, misregistration only between plates,
  grain only inside ink). No regional craft is claimed: the card is faith-neutral by design.
- P9 Museum art: not used.
- P10 Restrained metal: no metal.
- P11 Hierarchy from size and space: pass, with a note. Four sizes; hero-to-body 200:44 = 4.5:1 (the date numeral);
  the names at 120:44 = 2.7:1 are the second level (the slate's sizes). Colour carries meaning (each family's ink, the
  couple's plum), not rank; one family in three weights.
- P12 Real typographic detail: pass. Lining figures; D’Souza with U+2019; Anek's ampersand; real capitals tracked
  0.1em; the two middle dots given back the space Anek's U+00B7 lacks (it has no advance width).
- P13 The date as one unit: pass. Spelled out in one family, stacked the same way on both cards.
- P14 Scripts set properly (must): pass. Anek Devanagari, `lang="hi"`, no tracking, line-height 1.55; shaping checked
  at 300% (section 2); ॥ is U+0965.
- P15 Bilingual balance: pass. शुभ विवाह and "Wedding" at the same size and weight, the headline on the Latin cap
  height; Kabir's line at body size in the couple's plum.
- P16 Air around the names: W pass after round 4 (82 px above and below, the names 83 px tall); S pass (the names sit
  in the discs, 244 px above SAVE THE DATE). Nothing within 108 px of a side; first ink at y 178/195, last at
  1689/1684.
- P17 Cultural precision (must): pass. No invocation (interfaith, culture-type.md §5.4); Mr./Mrs. throughout; Kabir's
  line exactly as the slate, ending in ॥.
- P18 Specificity: pass, qualified. The specific things are words, not objects: Kabir, शुभ विवाह in the bride's
  family's ink, the families' names, Neelkamal Lawns, Lucknow. No ritual object, on purpose.
- P19 Practical completeness: pass, with a note. Weekday, "Ceremony at 6:30 pm · Dinner to follow", venue and city,
  the address left to WhatsApp, nine rows and the date unit (W), six lines (S). The time line is 38 characters, over
  the ~34 guideline; kept whole and verbatim, 710 px on one line, read at phone width.
- P20 Suite logic: pass. One centre axis, one type ladder, one date unit, one ink system; the save-the-date varies the
  pair and what it carries; each card works alone.
- P21 Phone legibility (must): pass. Every line 44 px or more; contrast as measured (section 2), the lowest the
  save-the-date names at 3.35:1 worst (large text); greyscale reads.
- P22 Text-free art is still art: pass. Two discs and an empty plum lens on paper, a clear field under them.
- P23 Canva-safe: pass, with notes. Live text with a role on every word; one family; tracking 0.1em; no faint small
  lines. Canva caveats: Anek Devanagari is outside brief §4.1 and must be confirmed in Canva (the slate's fallback is
  Mukta); the middle dots' 0.18em margin and the names' 4 px word spacing will not carry (add a space round each dot by
  hand).
- P24 Print-ready: pass. Vector circles, path and rule, live text; the texture is an SVG filter; PDFs written.
- P25 First and last frame: pass on the contact sheets (poster at frame 0 in both films, held last frame, one
  transition type); the score's cadence is for the central render.

## 5. Handover

Finished pair: `designs/17-two-inks/wedding.html` and `save-the-date.html`, drawn by `assets/twoinks.js` (`TI`).
Both render with 0 problems; both film contact sheets build without warnings.

- **Film engine (central):** each card has exactly four top-level layers, `#bg` (depth 0), `#vermilion`, `#indigo`
  and `#lens` (depth 1): each disc on its own plate (the indigo +1/+1), the lens with its own paper base so it can
  appear over the discs once they settle. The date is `.tx` role `date`, group 4; the rule is role `divider`, group 2.
- **Canva:** confirm Anek Devanagari before production (fallback Mukta); add a space round each "·" by hand; the
  names' extra 4 px word spacing is optional there.
- **Website:** the wedding entry is event-led on purpose (see round 4); the save-the-date is names-led.
- **Never** enlarge the lens words or move the discs without re-measuring the lens date (24 px floor, now 24.8 px for
  "Saturday"), and re-check the save-the-date names against both lens edges if the names or their spacing change.

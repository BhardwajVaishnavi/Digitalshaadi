# D15 Two Scripts: designer's notes

## 1. Plan (written before building, 6 December 2026)

(Kept as written. The build changed the margins, the name size, the misregistration, the colophon's rules, the data
groups and some rows; section 2 gives the final numbers and the reason for each change.)

### What was measured first

Arima 500 in Chromium (scratch `work/D15/measure.cjs`), against the slate's numbers:

| Line | Size | Advance | Ink above / below baseline |
|---|---|---|---|
| சுப முகூர்த்தம் | 120 | 866.9 px | 93 / 35 |
| ശുഭമുഹൂർത്തം | 120 | 901.2 px | 93 / 30 |
| நிச்சயதார்த்தம் | 110 | 877.8 px | 90 / 32 |
| Keerthana · and Nikhil | 110 | 510.6 · 496.6 px | 81 / 2 |
| longest 40 px line ("invite you to the engagement of") | 40 | 558.4 px | 30 / 10 |
| ഏവരെയും സാദരം ക്ഷണിക്കുന്നു | 44 | 697.3 px | 36 / 11 |

Every width matches the slate. The two specimen words reach the same height above the baseline (93 px each): the
designer of Arima matched the two scripts, and the grid will show it.

### Grid and margins (px at 1080 × 1920)

- Twelve columns of 34 px with 48 px gutters inside 72 px margins (12 × 34 + 11 × 48 = 936): measure x 72–1008.
  The colophon's two columns are six columns each: x 72–516 and x 564–1008.
- An 8 px baseline unit; every baseline sits on it. The ruled grid is the sixth baseline: rules at y = 48k.
- Type area 936 × 1656 at x 72–1008, y 132–1788; registration targets centred at (36, 96), (1044, 96), (36, 1824)
  and (1044, 1824), 36 px outside its corners.
- Left edges are aligned on the ink, not the text box: each big line is pulled left by its side bearing (Tamil 6 px,
  Malayalam 4, Keerthana 8, "and" 4), measured at run time, so every line's first stroke stands on x 72.
- Margins stay at the slate's 72 px (6.7% of the width, inside the 6–12% premium range, and the film's safe x 72–1008).
  render-card will warn "within 80 px of the edge" on the ranged-left lines; that is the slate's grid, noted here.

**One change of emphasis from a first test, and why.** A test with the 48 px rules drawn across the whole type area
(scratch `work/D15/proto-A.png`) read as a school exercise book: 35 terracotta lines with the text sitting on them like
handwriting. The slate speaks of "the grid's ruled bands", so the grid is drawn in bands, all on the same 48 px pitch:

- **Head band** (the specimen): rules from y 192 to y 576 on the wedding card (nine rules), through and between the two
  specimen words, as a typefounder's proof shows a face on its metric lines. Each word stands on a rule, the rule 48 px
  above crosses both bodies at the same height, and the rule 96 px above meets the tops of both words (93 px): the
  match is visible.
- **Open middle**: the couple, the invitation and the when and where, set on the same (invisible) grid. No rule crosses
  the couple's names: a line through a name reads as a name struck out.
- **Foot band** (the colophon): one rule above the two families (y 1488) and one closing the sheet (y 1728).

### Stroke family

One weight: every drawn line is 3 px (rules, the targets' circles and crosses), never finer, so nothing moirés on a
phone or shimmers in the film. No hairlines, no foil, no filters on the line work.

### Motif vocabulary and the shared script

Only the ruled bands and the four registration targets (a 32 px circle crossed by two 48 px lines). Nothing pictorial.
Both cards call one script, `assets/specimen.js` (namespace `TS`), which:

- `TS.paper(color, seed)`: the sheet, with a 1% tooth clipped to the sheet (felt, not seen);
- `TS.plate({rules, targets})`: the terracotta plate: the ruled bands and the targets, misregistered as a whole by
  (+0.7, −0.5) px with `Craft.misregister`, rules placed so they still land on whole pixels (crisp 3 px lines);
- `TS.set(card)`: puts every `.tx` on its baseline (`data-base`, measured after the fonts load), pulls the big lines
  left by their side bearing, and sets the connector and the groom's name on one line from measured widths.

The text plate (pine) overprints the terracotta plate (`mix-blend-mode: multiply` on the text), so where a rule meets a
letter the two inks overlap and darken, as offset inks do. The 0.3 px ink spread is a 0.3 px stroke in the text's own
colour. Everything is deterministic (no randomness is needed at all).

### Type scale (one family, Arima, from Google Fonts with display=block)

| Role | Weight | Size | Line-height | Tracking |
|---|---|---|---|---|
| Specimen words (title, `lang` ta / ml) | 500 | 120 (wedding), 110 (engagement) | 1.7 | 0 (never tracked) |
| Names: bride, groom | 500 | 110 | 1.2 | 0 |
| Connector "and" | 300 | 110 | 1.2 | 0 |
| Details, invite, hosts, colophon | 400 | 40 | 48 px (six baselines) | 0 |
| Indian-script detail (ഏവരെയും…, opt-in உ) | 400 | 44 | 1.7 | 0 |

Four sizes in the ladder (120 / 110 / 44 / 40); the wedding card without உ uses three. Arima's figures are lining;
`lining-nums` is set on the date and time anyway. The hierarchy is size and space, with the one lighter weight on the
connector (Arima has no italic).

### Colour on each card

- **Wedding**: specimen white #f5f5f1 ground (about 88% of the card), pine #1b4a3c for every word, terracotta #c4572a for
  the rules and targets only (about 2%). Three colours.
- **Engagement**: the cooler #eef2ef ground, the same two inks.
- Sage #9bb5a9 and blush #e8b49a: a test of tinted bands (`work/D15/proto3.png`) read as highlighter marks or heavy
  colour blocks; they are not used on the cards. Blush is the website's quiet photo-placeholder colour (accent2).

### Rows

Wedding (the slate's thirteen rows; baselines):

| Row | Text | Baseline |
|---|---|---|
| opt-in | உ (Tamil family's choice; commented out in the file, row kept clear) | 192 |
| 1 | சுப முகூர்த்தம் | 336 |
| 2 | ശുഭമുഹൂർത്തം | 528 |
| 3 | Keerthana | 768 |
| 4 | and Nikhil | 912 |
| 5 | invite you to their wedding | 1008 |
| 6–7 | Thursday, 9 December 2027 · Muhurtham 8.00 to 9.00 am | 1104, 1152 |
| 8–9 | Sri Valli Kalyana Mandapam · R. S. Puram, Coimbatore | 1248, 1296 |
| 10–13 | colophon, two columns hanging from one baseline | 1536, 1584, 1632, (1680) |

Names ink y 687–914 and the date at 1104 (inside y 600–1300); the colophon's last line ends at about y 1681.

Engagement (fewer lines, more air):

| Row | Text | Baseline |
|---|---|---|
| 1 | நிச்சயதார்த்தம் (head band, rules y 192–384) | 336 |
| 2–4 | Thiru. N. Sundaram & · Tmt. S. Revathi · invite you to the engagement of | 576, 624, 672 |
| 5–6 | Keerthana · and Nikhil | 816, 960 |
| 7–8 | Wednesday, 20 October 2027 · At 6.30 pm · Dinner to follow | 1104, 1152 |
| 9–10 | The Sundaram home · Race Course, Coimbatore | 1248, 1296 |
| 11 | ഏവരെയും സാദരം ക്ഷണിക്കുന്നു (foot band, on its own rule) | 1680 |

### How the engagement card varies the wedding card

One variable changes, deliberately: where the two scripts stand. On the wedding card both scripts share the head band
(the shared word, Shubha Muhurtham) and both families share the foot (the colophon). On the engagement card the Tamil
family, who host it, hold the head band (நிச்சயதார்த்தம், and their names as hosts), and the Malayali side's welcome
stands in the foot band on its own rule, so the card still says "both" from top to foot. It is lighter: one specimen word
instead of two, a five-rule head band instead of nine, no colophon, more paper, the cooler ground. It stands on its own:
hosts, the couple, the date, time, venue and city are all on it.

### Text roles and the film's arrival order (data-group)

Wedding: Tamil word `title` group 1, Malayalam word `title` group 2, so the two scripts arrive one after the other as the
slate's film treatment asks; `bride`, `connector`, `groom` group 3; the invite line group 3 (it completes the couple's
sentence, so it must follow the names); date, time, venue, address group 4; the colophon `parents` group 4 (after the
details, top to bottom). Engagement: title group 1; hosts and invite group 2; names group 3; details group 4; the
Malayalam welcome `invite` group 4 (it closes the card at the foot).

### Film block (from the slate)

`preset` mohanam-veena, `tonic` F, `seed` 117, `transition` fade (no arch shape), `particles` none on open, engagement,
wedding and close, `parallax` 0, `vignette` 0, `shimmer` 0, `grain` 0.01, `paper` #f5f5f1, `gold` #c4572a. Order is
the engine's default for a single: open → engagement → wedding → close. No engine hooks (the slate has none for D15).
If the default timing runs over the brief's 25–35 s for a single with an engagement card, set `bars` to bring it in.

### Risks I will watch

1. The exercise-book look (handled by the bands; check the phone render, where 3 px rules become 1 px).
2. Shaping at 300%: Malayalam ർ (atomic chillu U+0D7C), ത്ത, ൂ, ു, the anusvara; Tamil pulli on ர், த், ம், the ூ in கூ,
   ி in நி; Malayalam ക്ഷ, ണി, ക്കു, ന്നു in the welcome.
3. Rules through the specimen words: the overprint must darken, not muddy; check contrast in the QA (busy-background
   warnings) and at 300%.
4. The QA's 80 px margin warning on every ranged-left line (the slate's 72 px grid); text box overlaps between the two
   specimen words (stacked titles, 192 px pitch on 204 px boxes).
5. Names and date inside y 600–1300 on both cards; nothing essential below y 1700; the right column of the colophon
   ending by y 1700.
6. A specimen reads cold: the warmth must come from the terracotta plate and the pine, not from added ornament.
7. The left-ranged middle leaves the right half empty: it must read as the specimen's asymmetry, not as a layout that
   forgot the right side (the full-measure bands at head and foot balance it).
8. The website's text-free art: an empty ruled band and the targets must still read as a finished sheet; set
   `textZone` to the open middle.

## 2. Build (7 December 2026): as built, and what changed from the plan

### As built

- **Grid.** Twelve 31 px columns with 48 px gutters inside 90 px margins: measure x 90–990 (900 px); the colophon's
  columns are x 90–516 and x 564–990. 8 px baseline unit; every baseline and every rule on y = 48k. Type area
  900 × 1656 (y 132–1788); registration targets centred 36 px outside its corners, at (54, 96), (1026, 96), (54, 1824)
  and (1026, 1824).
- **Plate** (terracotta #c4572a, 3 px, the whole plate offset +0.5 / +0.5 px with `Craft.misregister`): wedding head band
  y 192–576 (nine rules) and one closing rule at y 1728; engagement head band y 192–384 (five rules) and foot band
  y 1632–1728 (three rules, the welcome standing on the middle one).
- **Type**, Arima only (Google Fonts, `display=block`, weights 300/400/500):

| Role | Weight | Size | Line | Cards |
|---|---|---|---|---|
| Specimen words (`title`, lang ta / ml) | 500 | 120 (wedding), 110 (engagement) | 1.7 | both |
| Names (`bride`, `groom`) | 500 | 132 | lockup of 144 px (two baselines on the 48 grid) | both |
| Connector "and" | 300 | 132 | as the names | both |
| Invite, hosts, details, colophon | 400 | 40 | 48 px | both |
| Malayalam welcome (and the opt-in உ) | 400 | 44 | 1.7 | engagement (உ: wedding, opt-in) |

  Sizes on a card: wedding 132 / 120 / 40 (and 44 if the family asks for உ); engagement 132 / 110 / 44 / 40.
- **Rows (baselines).** Wedding: (உ 192, commented out), சுப முகூர்த்தம் 336, ശുഭമുഹൂർത്തം 528, Keerthana 768,
  and Nikhil 912, invite 1056, date 1152, time 1200, venue 1296, address 1344, colophon 1536 / 1584 / 1632 / 1680,
  closing rule 1728. Engagement: நிச்சயதார்த்தம் 336, hosts 576 and 624, invite 672, Keerthana 912, and Nikhil 1056,
  date 1200, time 1248, venue 1344, address 1392, ഏവരെയും സാദരം ക്ഷണിക്കുന്നു 1680.
- **Data groups.** Wedding: உ 1; both specimen words, the names and the invite line 3 (they arrive in that order, the
  Tamil word first); details and colophon 4. Engagement: title 1; hosts and invite 2; names 3; details and the
  Malayalam welcome 4.
- **Left edge.** Every line's ink stands on x 90 (measured 90–91 on the render; the colophon's right column at 565):
  `TS.set` pulls each line left by its side bearing from canvas metrics; a block of several lines is pulled by the
  smallest bearing of its lines.
- **Measured on the final render.** Ink coverage, wedding: paper 92.9%, pine 4.4%, terracotta 1.3% (1.5% edges and
  overprint); engagement: 94.5 / 3.3 / 1.1%. Every line 8.6–9.0:1 against the art (QA). Paper tooth: standard deviation
  1.4 grey levels. Names: 115 px of air above and 114 below on the wedding, 134 and 114 on the engagement (a name is
  97 px tall). The longest line, ശുഭമുഹൂർത്തം, ends at x 981 inside the 990 measure.
- **Hooks:** none.

### Changes from the plan, round by round

| Round | What I saw | What I changed |
|---|---|---|
| 1 | 0 problems, 29 warnings: 22 "within 80 px" (72 px margins less the optical pull) and 7 font-box overlaps. Shaping right at 2:1 and 3:1, overprint and targets crisp at 4:1. The engagement's middle block sat high: 162 px above it, 336 below. | Engagement middle block down one pitch (48 px). |
| 2 | Read against brief §2 and §4.3. P16 asks for 80 px margins, and the QA box check counts the optical pull. P11 asks for hero:body of 3:1 or more, and names at 110 against 40 px details are 2.75:1. §3.0 makes the names the wedding's hero. The invite line sat 66 px under the names, less than a name-height. | Margins 72 → 90 px with a 900 px measure (12 × 31 px columns, 48 px gutters, so the colophon's right column stays at x 564); targets moved to stay 36 px outside the new type area; names 110 → 120; the wedding's rows below the names down one pitch. 0 problems, 6 warnings. |
| 3 | The colophon's right column was pulled by its first glyph (M), which put the T of "Thekkedath" 2 px left of the column. Tested the opt-in உ in scratch. | A block is now pulled by the smallest side bearing of its lines. உ on rule 192 reads as the column's opening mark (its tail runs into the rule); left as an opt-in. |
| Film 1 | 41.2 s against the brief's 25–35 s. The engine's close keeps only group-3 lines (never `parents`) and the date, and its open keeps `parents` for the card's own scene. So the last frame showed an empty nine-rule band and an empty two-rule box. | Specimen words moved to group 3 (they still arrive Tamil, then Malayalam, then the names). Dropped the rule over the colophon, so the foot keeps one closing rule, which still reads complete when the colophon is absent. `bars` set to open 3, engagement 3, wedding 3, close 2, giving 33.0 s. |
| 4 | 300% crops of every specimen cluster and the welcome; greyscale copy; the colophon standing over the closing rule. | Nothing to fix. |
| 5 | With names at 120 the wedding had two sizes (P11 asks three or four). The names and the specimen words, at one size, also competed (P1). Compared 120 and 132 side by side in scratch. | Names 132 px (a 144 px lockup on the 48 grid). Engagement hosts and invite moved up one pitch, so 134 px of air stands above the names. Final render: 0 problems, 6 warnings. |

Also changed from the plan: the misregistration is (+0.5, +0.5) px, not (+0.7, −0.5). Half a pixel keeps every 3 px
rule and cross on whole pixels, and puts each rule one pixel under the feet of the letters standing on it, where the
inks overprint.

**Warnings left (6), accepted.** "Text boxes overlap" between 40 px lines on 48 px leading (wedding: date/time,
venue/address; engagement: the two host lines, host/invite, date/time, venue/address). Arima's line box at 40 px is
65 px tall (ascent 43, descent 22) because the family carries Tamil and Malayalam clearance; the ink of neighbouring
lines is 26 px apart.

## 3. Film

- `film` block: preset mohanam-veena, tonic F, seed 117, transition fade, arch null, particles none on open, engagement,
  wedding and close, parallax 0, vignette 0, shimmer 0, grain 0.01, paper #f5f5f1, gold #c4572a, `bars` open 3,
  engagement 3, wedding 3, close 2. Order: open (wedding) → engagement → wedding → close. 33.0 s at 88 bpm.
- Contact sheet (`films/15-two-scripts/out/contact.png`, 33 frames). Frame 0 shows the names and the date on the
  printed plate; the Tamil word fades up at about 0.5 s, the Malayalam just after it, then the invite line and the
  details by 3 s.
  - Engagement scene (8.2–16.4 s): title and hosts, the names inking in, details, the welcome.
  - Wedding scene (16.4–24.5 s): both words ink in left to right, then the names, the details and the colophon.
  - Close (24.5–33 s): ends on a held frame of the two words, the names, the invite line and the date.
  - Art and text separate cleanly (transition frames show the plate alone); nothing is cut; text arrives in data-group
    order. make-film warnings: none.
- One engine artifact the design cannot reach: the close starts at 102.5% and settles to 100% while it fades in over the
  wedding card, so for the 0.85 s of that fade the ruled plate and the targets show twice, 8–20 px apart (frame 24 s).
  The other two fades (8 s and 16 s) are clean because both scenes stand at 100%. `close_full` would avoid it, but
  make-film sets that only for one-card cuts.
- Music and the full render were not reviewed here (both are done centrally).

## 4. Self-review against brief §2 (both cards)

Looked at for this: both full renders at 100%, the phone renders, the sheets, 1:1, 2:1, 3:1 and 4:1 crops (`work/D15/r1`,
`r2`, `r4` in scratch), the text-free art, a greyscale copy, and the film contact sheet.

### A1–A25 (any "yes, it looks AI-made" is a must-fix)

| Item | Wedding | Engagement | Evidence, and what was done |
|---|---|---|---|
| A1 One-hue ramp | Pass | Pass | Three unrelated flat colours: cool white 92.9% / 94.5%, pine 4.4% / 3.3%, terracotta 1.3% / 1.1%; no mid-tone ramp. |
| A2 Light paper cannot have | Pass | Pass | No glow, bloom, vignette or sparkle; film vignette 0, shimmer 0. |
| A3 Gradient metal | Pass (no metal) | Pass (no metal) | — |
| A4 Known AI palettes | Pass | Pass | Grounds #f5f5f1 and #eef2ef (not pure white); pine and terracotta are on none of the listed palettes. |
| A5 Near-repeats | Pass | Pass | The only repeat is one rule function at an exact 48 px pitch; the four targets are one function at four centres. No jitter. |
| A6 Broken geometry | Pass | Pass | Rules are rects on whole pixels; target circles close and the crosses are centred (4:1 crop). |
| A7 Mush at zoom | Pass | Pass | No carved or painted detail; type checked at 300%. |
| A8 Inconsistent hand | Pass | Pass | One stroke weight (3 px) for every drawn line; no wobble filter. |
| A9 Structural nonsense | Pass | Pass | Nothing hangs or overlaps; targets aligned to the type area. |
| A10 Motif soup | Pass | Pass | Two motif types: the ruled grid and the registration targets. |
| A11 Figures and faces | Pass | Pass | None. |
| A12 Cultural mash-up | Pass | Pass | No motifs; the two scripts are there because the families are Tamil and Malayali. |
| A13 Western stand-ins | Pass | Pass | None. |
| A14 Pseudo-text in the art | Pass | Pass | Every word is live text; the art (`.art.png`) holds only rules and targets. |
| A15 "Background blank" product | Pass | Pass | No arch or four-sided frame; ranged-left type on a ruled proof. |
| A16 Wrong facts | Pass | Pass | Weekdays computed: 9 December 2027 is a Thursday, 20 October 2027 a Wednesday. Dates spelled out; no "onwards" on the ceremony; every fact verbatim from the slate. |
| A17 Boilerplate copy | Pass | Pass | None of the listed lines; no exclamation marks. |
| A18 Template furniture | Pass | Pass | No icons, QR or badges. The targets are the proof sheet's print marks, the concept's sign, not furniture. |
| A19 Type effects | Pass (note) | Pass (note) | The only effects are the slate's 0.3 px ink spread (a stroke in the text's own colour) and the multiply overprint; at 300% neither reads as faux bold or outline. No shadow or glow. |
| A20 Type sprawl | Pass | Pass | One family; wedding three sizes (four with உ), engagement four; no script face. |
| A21 Upscale artefacts | Pass (no raster art) | Pass | — |
| A22 Material that is not material | Pass | Pass | One paper tooth on both cards (sd 1.4 grey levels), felt not seen; no other texture. |
| A23 Flatlay mock-up | Pass | Pass | None. |
| A24 One image, many functions | Pass | Pass | The engagement changes one deliberate variable (where the two scripts stand: Tamil in the head band, Malayalam in its own foot band), with its own ground, one specimen word and a shorter band. |
| A25 Film tells | Pass (note) | Pass | No boiling, drift, particles or doors; one transition type (fade); Indian scripts arrive whole (fade or left-to-right ink wipe), never by letter; ends on a held frame. Note: the engine's close zoom doubles the plate for 0.85 s at 24 s (section 3); reported, not fixable from the design. |

### P1–P25 (any "no" is a should-fix; (must) items must pass)

| Item | Wedding | Engagement | Evidence, and what was done |
|---|---|---|---|
| P1 One idea | Pass (fixed) | Pass | One word in two scripts on one grid. The names and the specimen words were one size in round 2, competing; the names now lead at 132. |
| P2 Empty paper | Pass | Pass | Calm ground 92.9% / 94.5% (the measured premium engagement card in §3.3 is at 89%). The website's clear zone is 84% W × 57% H (wedding) and 84 × 61 (engagement). |
| P3 Flat-ink economy | Pass | Pass | One ground and two inks; the hot accent (terracotta, 1.1–1.3%) has one job, the second plate. |
| P4 Honest grounds | Pass (note) | Pass (note) | Cool whites by the slate's design ("off the warm-ivory papers"), never pure white; a tinted dark pine, never black. |
| P5 Construction logic | Pass | Pass | Stated module: rules and baselines on y = 48k, measure 90–990, twelve 31 px columns, targets 36 px outside the type area; the ranged-left asymmetry is deliberate. |
| P6 One hand | Pass | Pass | 3 px for everything drawn, on both cards. |
| P7 Deliberate imperfection | Pass | Pass | Plate offset +0.5 / +0.5 px, fixed; 0.3 px ink spread; 1% tooth; no randomness, identical renders. |
| P8 Named tradition, its own rules | Pass (note) | Pass (note) | The tradition is the typefounder's specimen and offset proof: words on their metric lines, targets at the type area's corners, a colophon. The Indian specificity is carried by the scripts and the families' own conventions. |
| P9 Museum art (must, when used) | N/A | N/A | No museum art; `credits` is empty. |
| P10 Restrained metal | N/A | N/A | No metal. |
| P11 Hierarchy from size and space | Pass (fixed) | Partial | Wedding: 132 / 120 / 40, names to body 3.3:1 (was 2.75:1 and then two sizes; fixed in rounds 2 and 5). Engagement: names 3.3:1, but its hero is the function word (§3.0) at 110, which is 2.75:1 by font size. Its ink stands 90 px above the baseline against 30 px for the details (3:1 optically), and the word cannot grow: at about 115 px it fills the 900 px measure. One weight change, the light "and" (Arima has no italic). |
| P12 Real typographic detail | Pass (note) | Pass (note) | Lining figures (Arima's default, `lining-nums` set). Arima's own ampersand. The connective in the light weight instead of a third font. The range is "8.00 to 9.00 am" in words, as the slate gives it (no hyphen to replace). No quotes or apostrophes on the cards. |
| P13 Date as one unit | Pass | Pass | "Thursday, 9 December 2027"; "Wednesday, 20 October 2027". |
| P14 Scripts set properly (must) | Pass | Pass | Arima is drawn for Tamil and Malayalam. Each run has `lang` ta or ml, letter-spacing 0, line-height 1.7. Shaping checked at 300%: ശു and മു loops, ഹൂ, the atomic chillu ർ (U+0D7C), the ത്ത ligature, ം; சு, மு, கூ, the pulli on ர் த் ம் ச், the loop of நி; in the welcome, ഏ, രെ, യും, ക്ഷ, ണി, ക്കു, ന്നു. A native reader must still proof every string (§4.4). |
| P15 Bilingual balance | Pass | Pass | The two words share size, weight and baseline system; the welcome has its own rule and the same care. |
| P16 Air around the names | Pass (fixed) | Pass (fixed) | 115 / 114 px above and below the names (wedding), 134 / 114 (engagement), name height 97. Margins 90 px (were 72; fixed in round 2). Nothing but the print marks within 80 px of an edge. |
| P17 Cultural precision (must) | Flag | Pass | Two honorific systems on the wedding colophon by the slate's design, each family in its own convention (Thiru./Tmt. with initials; Mr./Mrs. with the house name). Kept verbatim and flagged; if held strictly, one system for both families is the fix. The invocation உ is the Tamil family's opt-in, off by default; when set it opens the specimen column at top left (the slate's placement), not top centre. The engagement has one system. The function words are the communities' own. |
| P18 Specificity | Pass | Pass | Coimbatore, R. S. Puram, Race Course, Palakkad, Thekkedath House; the two scripts; each family's naming. |
| P19 Practical completeness | Pass | Pass | Weekday, time with its word ("Muhurtham", "At"), venue and city; "Dinner to follow"; lunch after the wedding goes in the WhatsApp message (slate). Longest line 31 characters; the wedding is the slate's 13 rows. |
| P20 Suite logic | Pass | Pass | One grid, type system, date block and stroke; one variable changes; the engagement stands alone with hosts, couple, date, time, venue and city. |
| P21 Phone legibility (must) | Pass | Pass | Smallest type 40 px (44 px for Malayalam); every line 8.6–9.0:1; read at 390 px wide; the greyscale copy reads. |
| P22 Text-free art is still art | Pass (note) | Pass (note) | A calm ruled proof with the targets and a clear middle. The empty head band reads as a blank specimen sheet: complete, but quieter than an illustrated card (see still to improve). |
| P23 Canva-safe | Pass | Pass | Every word live text with a `data-role`; one family; tracking 0; no small low-contrast lines. The overprint and the 0.3 px spread will flatten to plain pine in Canva, which is harmless. |
| P24 Print-ready | Pass | Pass | Rules and targets are SVG vectors; no raster art; the PDF keeps the text as vector text. |
| P25 First and last frame | Pass (fixed) | Pass | Frame 0 has the names and the date. The film ends on a held frame of the specimen pair, names, invite line and date, where it first ended on empty ruled bands (fixed in film round 1). One transition type; every motion is ink arriving. Music not reviewed here. |

**Open after review:** P11 on the engagement (2.75:1 by font size, 3:1 optically); P17 flags (two honorific systems on
the wedding card, the opt-in உ at top left), both the slate's decisions; the engine's close-zoom ghosting (A25 note);
native-reader proof of the Tamil and Malayalam (P14).

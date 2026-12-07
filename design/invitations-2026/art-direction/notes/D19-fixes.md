# D19 Calendar Leaf: finisher's record

## Round 1 (7 December 2026): the craft review (C1–C11) and the culture review (W1)

All five shoulds (C1–C5) were applied. C4 was applied as far as this design's own files reach: the film now runs
28.4 s, inside brief 6.3's limit. Its two same-card dips need the engine fix the reviewer names, or the art director's
`order: []`. Of the coulds, C7, C8 and W1 were applied, and C6 in part: the legs now bite, but the crown stays at the
slate's 3 px. Three coulds were declined:

- **C9.** Splitting the line changes nothing that Canva receives.
- **C10.** The slate gives the weekday the role `day` and has it arrive in the film. The central film should treat
  `day` as a poster role.
- **C11.** The fix belongs to the art director and the site team.

Files changed:

- `designs/19-calendar-leaf/assets/leaf.js`, `wedding.html`, `save-the-date.html` and `design.json`.
- The contact-sheet runs in `films/19-calendar-leaf/` and `films/19-calendar-leaf-save-the-date/`.

**No slate fact or script line changed.**

- The names, both parent lines, the date, the weekday (SUNDAY, रविवार), the times, the venue, the city and both
  headlines are as before, character for character.
- `Leaf.checkDate()` still passes on both cards, with no console errors.
- Two pieces of typography now differ from the slate's text. Both need the art director's nod (see "Slate issues"):
  - "Save the date" is now 64 px (C3).
  - The weekday joint is now • (U+2022), not · (U+00B7) (C8).

**The final render has 0 problems** (`render-design.cjs --no-pdf`, 01:32 UTC). Its 9 warnings are all font-box
overlaps; the ink gaps are measured below.

### C1 · should · both cards · the tear-off device does not read, and the stubs ignore the perforation: fixed

`leaf.js` draws the stubs anew, so both cards changed together. `L.G.stubs.edges`, the 2.2 px offset copy and the
1 px fringe are gone. The five stubs are now `L.STUBS`, drawn back to front.

**The tear line.**

- Each of the four back stubs is torn along its own slot row. The row is `Leaf.slotXs()`, the same slot centres as
  today's perforation (x 108–972, symmetric about 540), shifted −0.7 to +0.6 px per leaf.
- The edge follows the top of each slot (punched, clean). Every 6 px bridge tears into a small tab: 1.7–2.2 px deep,
  seeded ±0.25–0.5 px, with steep sides and a ragged foot. The leaf's two margins tear like long bridges.
- The rows sit at y 580, 577, 573.5 and 569.5:
  - yesterday (580), on today's perforation and the cleanest (tab 1.7 ± 0.25 px);
  - the fourth (577), the third (573.5) and the tongue stub (569.5).
- Before, the stubs ended 11–44 px above their perforation, with no teeth.

**Why the mean row is 575, 1 px above the reviewer's 576–584 window.**

- The rows step 3–4 px from leaf to leaf. At full size each leaf's teeth (about 2 px deep) then clear the slot tops of
  the leaf behind, and the tones separate.
- Squeezed into 576–584, the steps would be about 2 px. The teeth of neighbouring leaves would overlap into one
  toothed band, and on the phone the rows would fall within 3 px of each other.
- Every perforated stub still ends on its own slot row, which is the rule the reviewer asked for.

**One tongue.**

- It hangs from the second stub, between x 178 and 250.
- It drops from its slot row to y ≈ 594: 14 px below today's perforation and 2 px clear of the band's top edge (596).
- Its shape is a torn one: a steep left side, a ragged foot and a return at about 45°, not a smooth U.

**One hurried tear (P5's one deliberate asymmetry).**

- The front (oldest) stub ends in a rip. It runs from the left edge under the left staple (y 294–301; the staple's
  crown is at y 286–289) and turns down at x 331.
- From there it runs in five straight runs through (447, 349), (566, 381), (691, 452) and (833, 498) to (990, 557)
  at the far edge.
- Each run has the fine roughness of torn fibre (±0.5 px) and an occasional 1–1.3 px step where a bundle of fibres let
  go.

**Tones, not lines.**

- Front to back the tones are #dcd6c8, #e4dfd4, #e9e5db, #eeebe3 and #f3f1eb. Yesterday's is today's newsprint.
- Neighbours are 1.090, 1.056, 1.056 and 1.055 : 1 apart, and the front stub is 1.283 : 1 against today's leaf. The
  reviewer asked for at least 1.05 and 1.25.
- The reviewer's example ladder (#e3dfd2, #eae7dd, #efede5) misses its own rule at the last step: #efede5 against
  #f3f1eb is 1.038. So the ladder was re-weighted toward the front.

**The fibre margin.**

- The rip and the tongue carry a lighter margin 2.75 px wide (was 1 px), uneven by about ±1 px.
- It is drawn in two passes so that it lightens toward the edge: the stub's tone mixed 55% toward #fcfbf7, at 60%
  opacity.
- The bridges' tabs keep their stub's tone. In testing, lighter tabs vanished against the leaf behind and the teeth
  disappeared.
- A few loose fibres (0.5 px) stand out of the torn runs.
- No stub has an offset copy or shadow.

**Check (the reviewer's test).** On `wedding.phone.png` the stub zone now shows at least three distinct torn edges:

- the rip's step along the diagonal (+8 to +12 levels);
- the stacked toothed edge at card y 568–576 (a ramp of about +16 levels);
- the tongue (+8 / −6).

The slots read as well (−5 / +7). At 3–4× the stubs read as torn paper in flat tones. They no longer read as contour
lines with drop shadows.

### C2 · should · both cards · 372 px of empty board heads the card: fixed

- `L.G.pad` now starts at y 250, not 372; the pad runs x 90–990, y 250–1800.
- The staples moved with it, to y 286 (36 px under the edge). The C1 stack fills the taller stub zone, y 250–580.
- The perforation (580), the band (596–676) and everything below did not move.
- The board's head is now 250 px, 13% of the card (was 19%). Measured on the final `wedding.full.png`:
  - the board is 31.7% of the card (was 38%);
  - the paper tones (newsprint and the stubs) are 57.5% (was 52%).
- The save-the-date matches within a point.
- The slate's optional invocation (y 150–200) now has the board to itself above the pad.

### C3 · should · save-the-date · the card's own message is its smallest line: fixed (size needs the art director's agreement)

- "Save the date" now stands where शुभ विवाह stands on the wedding card, at its size: Hind 600 at 64 px, line-height
  1.5, press black, top 1309.
  - Its ink is y 1328–1372, 48 px under the names.
  - Top 1306, as suggested, left too little room for the city under it.
- "Kanpur, Uttar Pradesh" and "Invitation to follow" stay at 40 px:
  - the city at top 1394 (ink 1402–1437, 29 px under the title);
  - the note at top 1446 (ink 1453–1481).
- The foot is now 319 px of calm leaf, plus the board below it. The card still has four sizes.
- The save-the-date's names moved with the wedding card's (top 1162 → 1173; see C5), so the pair's date units are the
  same.
- The words are exactly the slate's ("Save the date", in sentence case).
- The `design.json` concept sentence now reads: "“Save the date” stands where the festival line stood, then the city,
  over a long calm foot."
- The slate sets this line at 40 px with the small print, so the size needs the art director's agreement, as the
  reviewer says. The words reviewer has no objection.

### C4 · should · main film · the leaf empties and refills twice: fixed in part (length); the dips are central

- **Done.** In `design.json`, the film block gains `"bars": {"open": 3}`.
  - The timeline is open 3, wedding 5, close 3 bars.
  - The film runs 28.385 s (11 bars of 2.31 s plus the 3.0 s cadence tail), down from 30.7 s, so it is inside brief
    6.3's 20–30 s.
  - The open's lines are in by about 2 s.
- **Not fixable in this design's files: the two same-card dips** (now about 6.9 s and 18.5 s) and the numeral's
  12 px rise.
  - `films/_engine/invite.js` re-reveals every line at each card or close scene.
  - The fix is the reviewer's central one. When consecutive scenes show the same card, carry the text through with no
    transition and no re-reveal, as `close_full` already does.
  - `films/_engine/` is shared, so it is not mine to edit.
- **Declined: `"order": []` with `"bars": {"open": 5, "close": 4}`.** It needs the art director's approval, as the
  reviewer says, because brief 6.3 writes `order: ["wedding"]`. If approved, it is a one-line change to the film
  block.

### C5 · should · wedding · no air around the names and between the groups: fixed

The reviewer's values were taken exactly. The numeral stays at 460 px, as the reviewer advises.

| Line | Top (was → now) |
|---|---|
| names | 1162 → 1173 |
| शुभ विवाह | 1306 → 1317 |
| hosts | 1411 → 1422 and 1463 → 1474 |
| request | 1515 → 1526 |
| time | 1579 → 1600 |
| venue | 1631 → 1652 |

Measured ink on the final card:

| Line | Ink y | Gap above |
|---|---|---|
| band, JUNE 2027 | 596–676 (band) | |
| SUNDAY • रविवार | 693–751 | 17 |
| 13 | 774–1145 | 22 |
| Tanvi & Gaurav | 1182–1279 | **36** (was 25) |
| शुभ विवाह | 1322–1399 | 42 |
| Smt. Sangeeta & Shri Ashok Gupta | 1430–1465 | 30 |
| and Smt. Mamta & Shri Satish Dubey | 1481–1516 | 15 |
| request the honour of your presence | 1534–1569 | 17 |
| Baraat at 8 pm · Pheras at 11 pm | 1608–1643 | **38** (was 28) |
| Aamrai Lawns, Civil Lines, Kanpur | 1659–1695 | 15 |

- The venue's ink ends at 1695, inside the film's 1700 limit.
- That is 15 px past the slate's "small print ending by y 1680" (see "Slate issues").
- The date unit stays inside y 600–1300.

### C6 · could · both cards · the staples read as dashes: fixed in part

- **The full-length strip is gone.** Each staple's crown is a flat 116 × 3 px of #8a8985 with no highlight. It used to
  sit over a full-length 114 × 2 px strip of #5e5d5a.
- **The legs now bite.** Under each end of the crown is a 3 × 5 px mark of #5e5d5a (y 287–292). It shows 3 px below
  the crown, where the leg goes into the stubs.
- **The rip says "staple".** The front stub's rip (C1) runs out from under the left staple.
- **Declined: the 4 px crown.** The slate fixes the staples at 3 px wide, and the reviewer leaves 4 px to the art
  director.

### C7 · could · both cards · the misregistration shows nowhere: fixed

- **The blue plate now prints 2 px off the trim**, as on a cheap pad:
  - `L.G.band` runs x 132–952, not 130–950;
  - its insets from the pad's edges are 42 and 38 px;
  - the ink measures x 132–951.
- **JUNE 2027 moved with its plate** (`.band{transform:translate(2px,0)}`; a knockout moves with its plate). Its ink
  centre is 541.0 against the band's 542.
- The slot row stays centred on 540, so at zoom the band and the perforation are visibly not concentric.
- The red plate keeps its fixed 1 px.
- The `design.json` concept now says so: "the blue plate printed a fixed 2 px off the trim and the red a fixed pixel
  out of register".

### C8 · could · both cards · the weekday separator is a speck: fixed

- **The separator is now • (U+2022)** in Big Shoulders Display Black (900), red, at the line's 64 px.
  - Its ink is 12 × 12 px (Bold's is 10 × 10), centred at cap mid-height, so it reads as a joint on the phone.
  - ∙ (U+2219) and ● (U+25CF) fall back to a system face, so I used the bullet that Big Shoulders itself carries.
- **The line is re-centred on the numeral** with `padding-right: 9px`. Its ink centre is 537.5 against the numeral's
  538.0; it was 542.5.
- The date guard reads only the `data-part` spans, so it is unaffected.
- The slate's concept writes the joint as "·" (U+00B7); see "Slate issues".

### C9 · could · both cards · one text element in two families: declined

- **The split cannot change what Canva receives.** Canva builds this design by separating the rendered PNG into layers
  (`tools/CANVA.md`). Splitting the HTML element changes no pixel of that PNG, so it cannot change how Canva divides
  the line or which font it gives each part.
- **The words reviewer finds one element fine.**
- **A split would cost something.** The two halves would be pinned at fixed x positions (right-aligned to 553 and
  from 571). The line would then stop centring itself on the numeral when the weekday changes, for another date or
  for a family's own script.
- **It stays a Canva check.** If the separation gives the whole line one font, record it under `fix_in_canva`.

### C10 · could · both films · the poster frame lacks the weekday: declined (the art director's call; a central fix is better)

- **The slate keeps the role `day`.** Its `script_lines[0]` and `[2]` record रविवार with that role, and its film
  treatment lists the weekday among the lines that arrive.
- **The words reviewer advises against a re-role.** Changing it to `date` would make the cards disagree with that
  record. The words-safe route is for the central film to treat `day` as a poster role.
- **Nothing changed.** The line keeps `data-role="day"`, its text, `lang="hi"`, Hind 600, 64 px and
  `data-part="weekday-hi"`, exactly as before.

### C11 · could · website · an empty blue band, and identical art on both cards: declined (the art director and the site team)

- **The reviewer assigns this to the art director and the site team.**
- **The card cannot fix it.** It cannot move JUNE 2027 into the site's text layer: the renderer measures the month's
  newsprint ink against the text-free art and would report about 1:1.
- **Both options are outside this design's files:**
  - a month slot on the band in the site pack;
  - listing only the wedding art as a site template.
- **The art is still identical.** Both `.art.png` files are still byte-identical (md5 `7a0ab90ff674…`).

### W1 · could · design.json · straight apostrophes in the concept: fixed

- **The three apostrophes are now U+2019:** "the couple’s names", "the leaf’s small print" and "the stock’s own grain".
- **The optional change was taken too:** "cheap print" now reads "everyday print".
- **`design.json` has no straight apostrophe left.**
- **The concept was also brought up to date** with C1, C3, C6 and C7. It now names the slot-row stubs with their tabs,
  the one rip and the one tongue, the leg bites, the 2 px blue plate and the save-the-date's title line.
- **`palette.others` lists the new art tones:** #dcd6c8, #e4dfd4, #e9e5db, #eeebe3 and #fcfbf7.

### Check

**`render-design.cjs --no-pdf`: 0 problems, 9 warnings.** All nine warnings are font-box overlaps:

- wedding: day/date, date/names, hosts/hosts, hosts/invite and time/venue;
- save-the-date: day/date, date/names, title/venue and venue/note.

The ink never touches: the smallest gap is 15 px (see the C3 and C5 tables).

### Look

- **Whole set.** I looked at four rounds of scratch renders (r1–r4, full size and phone), the final set
  (`final-a.png`) and the text-free art (`art-small.png`).
  - The leaf now fills the card from y 250.
  - On the phone the stubs read as a stack of torn days in flat tones under two staples, with one rip and one tongue.
  - The date unit is unchanged, and nothing new crowds it.
- **Zoomed crops (3–4×).** I checked:
  - the stub zone, the slot rows and their teeth;
  - the tongue against the band's edge (2 px clear);
  - the rip under the left staple (it stays below the crown and its legs);
  - both staples;
  - the band's ends (insets 42 and 38 px);
  - the weekday line and its bullet;
  - the save-the-date's title block.
- **Greyscale and phone.** The stub steps are luminance steps (the ratios under C1), so they hold in greyscale. On the
  phone the 64 px "Save the date" reads as the card's message.
- **The tongue's clearance, measured.** In the final `wedding.full.png` the tongue's solid tone ends at y 590–593. Its
  fibre margin runs to about y 593, rows 594–595 are leaf, and the blue begins at 596.
- **Renders.** The scratch wedding render is pixel-identical to `out/wedding.full.png`. The save-the-date differs only
  by anti-aliasing on the Big Shoulders lines: at most 88 levels on edge pixels, with every ink extent the same.

### Film

Both contact sheets were re-run (`--contact-only`) after the last change, and both read.

**Main** (`films/19-calendar-leaf/out/contact.png`):

- The timeline is open 3, wedding 5, close 3: 28.385 s, with no warnings.
- Frame 0 is the poster: board, stubs, staples, JUNE 2027, the 13 and the names. The other lines arrive top to bottom
  within about 2 s.
- The engine's same-card dips remain, at about 6.9 s and 18.5 s (C4, central).

**Save-the-date cut** (`films/19-calendar-leaf-save-the-date/out/contact.png`):

- The timeline is open 2, close 2: 12.231 s, with `open_full` and `close_full` and no warnings.
- It is clean, and the new title line reads on the held frames.

### For other roles (no change made here)

- **Engine** (`films/_engine/invite.js`):
  - carry the text through same-card scene changes (C4);
  - treat `day` as a poster role (C10);
  - the culture reviewer also suggests a fade rather than the ink-wipe for the `title` role on Indic titles
    (शुभ विवाह).
- **Site team and art director:** C11.
- **Canva importer:**
  - check that the weekday line keeps its two faces after separation (C9);
  - note in `canva.json` that the date is printed in four places (band, numeral, SUNDAY, रविवार), all to be edited
    together (culture review);
  - confirm Big Shoulders Display and Hind in Canva's font menu, or upload them to the Brand Kit.

### Slate issues (the slate's text was kept; these are for the art director)

1. **The small print's end.** The slate says the small print ends by y 1680. C5's spacing ends the venue's ink at 1695,
   inside the film's 1700 limit. Either the slate's figure moves to 1700 or the art director buys the room elsewhere
   (C5's 430 px numeral).
2. **The stubs and the invocation overlap.** The slate puts the stubs and staples at y 144–560, and the optional
   ॥ श्री गणेशाय नमः ॥ on the chipboard at y 150–200 "with the stubs below it". The two overlap. With C2 the pad
   starts at y 250 and the stubs fill y 250–580, so the slate's 144–560 should read 250–580.
3. **The staples' shadow.** The slate gives each staple "a darker 2 px shadow tone #5e5d5a along its lower edge". It
   read as a drop shadow, so C6 replaced it with 3 × 5 px leg bites at each end. The 3 px crown is as the slate says.
4. **The fibre fringe.** The slate says "a 0.5 px lighter fibre fringe". At that width it vanished on the phone (C1), so
   the rip and the tongue now carry 2.75 px.
5. **"Save the date"** is in the slate's 40 px small print and is now 64 px (C3). It needs the art director's
   agreement.
6. **The weekday joint.** The slate writes “SUNDAY · रविवार” (U+00B7); the card now prints • (U+2022) so that the joint
   reads on a phone (C8). If the slate's character is to be kept, a larger U+00B7 would be the fallback.

### Scratch

All scratch files are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D19/fin/`:

| File | What it is |
|---|---|
| `shot.cjs` | scratch renders in a render slot, plus the browser's text boxes |
| `ink.cjs` | ink extents, gaps, centres and band insets |
| `phonecols.cjs` | luminance down the stub zone on the phone render |
| `tones.cjs` | the stub tone ladder |
| `glyph.html`, `glyph.cjs` | separator candidates |
| `zoom.cjs`, `comp.cjs` | crops and composites |
| `shares.cjs` | colour shares |
| `tongue.cjs` | the tongue's foot against the band |
| `diff.cjs`, `diffrows.cjs` | scratch against official render |
| `before-stubs.png` | the stub zone before the fixes |
| `r1-*` to `r4-*` | the rounds |
| `final-a.png` | the final set |
| `art-small.png` | the text-free art |

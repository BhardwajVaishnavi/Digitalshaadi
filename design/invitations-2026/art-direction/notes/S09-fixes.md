# S09 Kinkhab Swatchbook: finisher's record

## Round 1 (7 December 2026, UTC)

Inputs: `S09-review-craft.md` (C1-C10) and `S09-review-culture.md` (verdict "Ship as it is", no findings).

Outcome:
- The must (C1) and every should (C2-C6) are fixed.
- These coulds are applied: C7, C8 and C9.
- C10 is declined for the finisher. The Canva import is done centrally and has not been made yet, and its fix belongs in
  the import's `notes`. A note for the importer is below.
- The renders, the PDFs and the contact sheet are current (see Checks).

Files changed, all in the design folder:
- `assets/swatchbook.js`:
  - `KS.PINK.corner` (C1);
  - `KS.swatch` draws the mount square to the board and turns only the cloth (C2);
  - a per-card tape override (C2, C6);
  - `KS.FN.wedding.tape` and `KS.FN.sangeet.tape`;
  - the header.
- `assets/swatchbook.css`: `.deva.d34` (C6), the `.amp` margins (C8), and the header.
- `wedding.html`: the invocation (C6), the hosts (C5), the names' ampersand (C8) and the parents (C4, C5).
- `haldi.html`, `mehendi.html`, `sangeet.html`: the names' ampersand (C8) and the note (C3).
- `reception.html`: the hosts (C5), the names' ampersand (C8) and the hashtag (C3).
- `assets/brocade-cma-108090.jpg`: the new haldi crop (C7).
- `design.json`:
  - `site.palette.accent2` on all five cards (C9);
  - the haldi credit's `use` line (C7).
  - `textZone` and the film block are unchanged. The site zones mark the board clear of art, and that has not changed.

No slate fact or script line changed. Checked against `slate.json` and each card's `qa.json` text:
- every date line, time line, venue and address;
- "Wear yellow", "Dress code: Banarasi or Indo-western" and the hashtag;
- both parents' lines;
- all eight script lines.

The weekdays are right for 9-13 December 2027. The parents' words are unchanged. Only their line break moved (C5).

### Fixed

**C1 (must): the pinked corners.**
- `KS.PINK` gains `corner: 0.5`. In `KS.pinked`, the first and last valley of each side are now cut at half depth
  (3.5 px), with the same ±1 px jitter. The seeded random numbers are drawn in the same order. So only the eight valleys
  next to the corners move on each swatch, and every other tooth stays where it was.
- Each corner is now a real tooth. Its base, measured on the generated outlines:

  | Card | Corner bases |
  |---|---|
  | wedding | 5.0 / 5.1 / 6.0 / 4.5 px |
  | haldi | 5.1 / 5.1 / 5.0 / 5.2 px |
  | mehendi | 5.5 / 4.8 / 4.2 / 5.5 px |
  | sangeet | 4.8 / 5.1 / 4.3 / 4.8 px |
  | reception | 4.6 / 4.4 / 5.4 / 4.7 px |

- The reviewer's alternative was to drop the corner tips, so that each corner ends in the shared valley. I prototyped it
  at 8× and did not take it: it bevels each corner by about 20 px, which reads as a clipped corner, not a shears cut.
- Checked: all 20 corners at 8× (`fin/corners8.png`). The bottom corners are clean teeth with no whisker or sliver. The
  top corners are fixed the same way and stay under the tapes.

**C2 (should): the sangeet's mount and its tapes.**
- `KS.swatch` now draws the mount and its shadow outside the cloth's `rotate` group, square to the board. Only the cloth
  turns (1.1°). The tapes are anchored on the cloth's top corners, not the mount's.
- The slate's 14 px mount is kept (the finding's second option).
- `KS.FN[fn].tape` is merged over `KS.TAPE`, and its `dx` and `dy` take one number or a [left, right] pair.
- The values as written (dx 34, dy 9 on both sides) would not keep the tapes on the mount once the cloth turns. The turn
  moves the cloth's top-left corner 5.7 px up and its top-right corner 5.7 px right. So the left tape would run 3.3 px
  above the mount onto the charcoal, and the right tape 5.2 px past the mount's right edge.
- The fitted values are left dx 34, dy 17 and right dx 43, dy 9 (`KS.FN.sangeet.tape`). Both tapes now sit inside the
  mount:

  | Tape | Inside the mount's side | Inside its top | Past the cloth's side |
  |---|---|---|---|
  | left | 5.8 px | 4.7 px | 13.4 px |
  | right | 3.8 px | 6.8 px | 4.9 px |

  Both tapes cross their corner.
- The ivory margin round the turned cloth runs 8.3-19.8 px. The finding expected 8-20 px.
- The 28 px mount (the first option) was prototyped side by side (`fin/c2-compare.png`) and not taken:
  - its even, wide border reads as a matted print, the very reading the finding removes;
  - it departs from the slate's 14 px;
  - it moves the sangeet's text down 14 px.
- I looked at it at 1:1 (`fin/c2c6-1to1.png`), on the phone sheet and in the film. It reads as cloth tipped onto a card,
  with the tapes holding the cloth.

**C3 (should): the foot lines move into the details block.**
- New baselines (all were 1689):

  | Card | Line | New baseline |
  |---|---|---|
  | haldi | "Wear yellow" | 1403 |
  | mehendi | "#IshitaWedsUtkarsh" | 1403 |
  | sangeet | "*Dress code:* Banarasi or Indo-western" | 1419 |
  | reception | "#IshitaWedsUtkarsh" | 1472 |

- The 34 px style is unchanged, with "Dress code:" in italic.
- The air from the place line's ink to the note's ink is 23 px on all four cards. The note's ink:
  - haldi y 1379-1412;
  - mehendi y 1379-1405;
  - sangeet y 1395-1419;
  - reception y 1448-1474.
- Nothing on the function cards sits below y 1500. The foot is empty board, so the wedding's family line stays the
  suite's one sign-off.
- The hashtag stays on the mehendi and the reception as the last line of the details. At 1:1 (`fin/label-1to1.png`,
  `fin/c3-1to1.png`) it reads as part of the block, not one line too many.

**C4 (should): the wedding's parents move up 34 px.**
- `parents` baseline 1166 → 1132.
- Ink: names y 991-1071, parents 1108-1183, rule 1235-1237, date 1255-1296.
- Air:
  - 36 px under the names;
  - 51 px from the parents to the rule;
  - 17 px from the rule to the date;
  - 68 px from the invitation (ink 889-922) to the names.
- The "son of" line now reads as the groom's line under the names, and the rule heads the details. Nothing else moved.
  The date still ends above y 1300.

**C5 (should): people's names in roman, connectives in italic.**
- Wedding hosts, "Smt. Sunanda & Shri Rakesh Rai": `tx it` → `tx` (roman). The invitation line stays italic.
- Wedding parents: `<i>son of</i><br>Smt. Archana &amp; Shri Devendra Tripathi`. Each couple is now on one line, as the
  hosts are. The second line's ink runs x 143-659 (516 px), and the block keeps its two lines.
- Reception: "The Tripathi family" is roman. Its two invitation lines stay italic.
- The card now uses two ampersands: Eczar's in the names, and EB Garamond's roman one in both families' lines. The
  italic Et-ampersand is gone.
- The words are the slate's (`people.groom_parents`). Only the line break moved, as the finding sets it.

**C6 (should): the invocation at 34 px, and the wedding's tapes at dy 18.**
- `.tx.deva.d34 { font-size: 34px }` is new. The invocation takes it, and its baseline moves from 187 to 178 so that its
  ink top stays at y 145. Its ink is x 144-395, y 145-178.
- `KS.FN.wedding.tape = { dy: 18 }`, half the tape's height, so the tape has no lip above the cloth.
  - The tapes' top edges now sit at about y 214-216, with their tilt.
  - The cloth's top corners are 0.7 px (left) and 1.1 px (right) under the tapes' top edges, so they stay covered. Seen
    at 8×.
- The air under the invocation (ink bottom y 178), measured as the reviewer measured it:
  - now 36-38 px to the tapes' top edges (y 214-216) and 39 px to the first darker art (y 217);
  - before, 18 px to the tape and 29 px to the cloth.
- The `.vis` pull-in (−0.18em) still works at 34 px. The gaps at the dandas are 14 px at the opening ॥ and 13 px at the
  closing one, so the line stays balanced.
- I checked the shaping at 3× (`fin/zoom2.png`): श्री, गणेशाय and नमः with its visarga are correct.
- The ladder keeps four sizes (104 / 80 / 44 / 34).
- **Slate deviation (for the art director):** the slate sets the invocation in Eczar at 44 px (y 150-200). Brief §4.3
  sets a one-line invocation at 28-36 px, and the reviewer's finding follows the brief.

**C7 (could): the haldi swatch's composition.**
- New crop of cleveland 108090:
  - (885,176)-(2325,1616), 1440 px square;
  - the same top, inside the cloth under its frayed upper edge and clear of the black backdrop;
  - the same levels (black 8, white 250, gamma 1.0, the same on every channel);
  - Lanczos to 1200 px, shown at 600 px: 0.417×, inside the slate's 0.38-0.44×. The old crop was at 0.375×.
- The credit's `use` line in `design.json` gives the new crop and scale.
- I compared the two crops at card and phone size (`fin/c7-compare.png`) and kept the new one, because it reads calmer.
  One whole spray sits in the middle, with part-sprays in the corners, and there is less plain saffron in the lower
  third.
- **Slate deviation (for the art director):** the slate's own crop (770,176)-(2370,1776) gives 0.375×, outside its own
  0.38-0.44× rule. The new crop follows the rule.

**C8 (could): the ampersand in the names.**
- On all five cards the ampersand is now `<span class="amp">&amp;</span>`, with these margins:
  - `.n104 .amp { margin: 0 .03em 0 -.03em }`;
  - `.n80 .amp { margin: 0 .02em 0 -.02em }`.
- Ink gaps before / after the &:

  | Card | Before the fix | After |
  |---|---|---|
  | wedding | 31 / 25 px | 27 / 28 px |
  | haldi, mehendi, sangeet | 23 / 20 px | 21 / 20 px |
  | reception | 24 / 21 px | 22 / 22 px |

- I judged it by eye at 2× (`fin/zoom2.png`). The & now sits centred between the names, allowing for Eczar's tucked
  upper loop.

**C9 (could): `site.palette.accent2`.** Each board is mixed 10 % toward its ink, as the finding gives. This follows
STUDIO.md: accent2 should be a quiet colour from the card's own art.

| Card | Old | New |
|---|---|---|
| wedding | #790825 | #d1ccc5 |
| haldi | #c05125 | #cdceb4 |
| mehendi | #223233 | #d9c4bf |
| sangeet | #1d405e | #3a393a |
| reception | #961332 | #ddd4ca |

Checked by hand against the boards and inks (for example, wedding #e3e0d8 + 10 % of #2b1416 = #d1ccc5). It is not a
text colour, and nothing on the cards or in the film reads it.

### Declined, or not for the finisher

**C10 (could): the invocation's `.vis` pull-in in Canva. Declined for the finisher; handed to the Canva import.**
- There is no `canva.json` for this suite yet. Per `tools/CANVA.md` it is the importer's log, written at import. The
  import is central, and the finisher may not use Canva.
- CANVA.md keeps `fix_in_canva` for characters Canva misreads, such as the visarga coming back as a colon. Typography
  and spacing differences go in the card's canva.json `notes`. Changing the Canva design needs the user's approval.
- Writing a stub canva.json now would break the import log's shape (no design id).
- **Note for the importer (wedding):**
  - The `.vis` span's −0.18em right margin (−6 px at 34 px) closes the hole between नमः and the closing ॥. It is CSS,
    so Canva's re-set text loses it. The closing gap then returns to about 19 px, against 14 px at the opening ॥ (my
    estimate from the measured 13 px plus the margin).
  - The same is true of the names' `.amp` margins: 3 px at 104 px on the wedding and 1.6 px at 80 px on the function
    cards. Without them the & sits about 3 px nearer the second name, as it did before C8.
  - Record both in canva.json `notes`, and correct them in Canva only with the user's approval.

### Checks

**Renders**
- `render-design.cjs` with PDFs: 0 problems on all five cards (`out/check.json`).
- Warnings: only the four box-only "title and invite/hosts overlap … ×25px" warnings, which the designer recorded before
  this round. The ink does not touch: there is 30 px of clear board under each function card's title (45 px on the
  sangeet).
- Text zones (x / y / w / h, %): wedding 11/5/78/87, haldi 11/38/65/38, mehendi 11/38/60/38, sangeet 11/39/61/38,
  reception 11/38/61/41.

**What I looked at** (scratch `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S09/fin/`)
- `out/sheet.png` and `out/sheet-phone.png`. The final run with PDFs renders the same code.
- Zoomed crops:
  - `corners8.png`: all 20 swatch corners at 8× (C1);
  - `corner-variants.png` and `c2-compare.png`: the C1 and C2 options;
  - `c2c6-1to1.png`: the sangeet's art and the wedding's top at 1:1;
  - `label-1to1.png`: the wedding and reception labels and the sangeet details at 1:1;
  - `c3-1to1.png`: the haldi and mehendi details at 1:1;
  - `zoom2.png`: the invocation at 3×, the ampersands at 2× and the new haldi swatch;
  - `c7-compare.png`: the old and new haldi crops.
- The contact sheet, and frames 0, 20, 37 and 46 s at 2× (`film3.png`).

**Measured ink** (final render)
- Wedding:
  - invocation y 145-178;
  - title 709-817;
  - hosts 847-871;
  - invitation 889-922;
  - names 991-1071;
  - parents 1108-1183;
  - rule 1235-1237;
  - date 1255-1296;
  - time 1325-1368;
  - venue 1380-1423;
  - family line 1585-1696.
- Function cards: the names end by y 1178 and the dates by 1229 (haldi, mehendi), 1245 (sangeet) and 1298 (reception).
  The reception's date was not moved by this round.
- All text ink is inside x 143-931 and y 145-1696. The names and dates are inside y 600-1300 on every card.

**Film**: `make-film.cjs --contact-only` gives 63.0 s and 21 bars at 84 bpm (yaman-sitar), with no warnings.
- Scenes: open 3 bars, mehendi 3, sangeet 3, haldi 3, wedding 4, reception 3, close 2.
- Each card exports 2 art layers (the board and the swatch). Text layers: wedding 11, mehendi 8, sangeet 8, haldi 8,
  reception 9.
- Frame 0 is the wedding poster: the swatch, the names and the date.
- The 34 px invocation arrives at 1 s, with its air above the tapes, and the venue is in by 5 s.
- The moved notes arrive with their details block on every function card.
- The sangeet's cloth sits tipped on its square mount.
- The new haldi crop shows from 26 s.
- The close holds the names and the date to the end.

### For the art director (slate points: please confirm or overrule)

1. **Invocation at 34 px (C6).** The slate sets ॥ श्री गणेशाय नमः ॥ at 44 px. Brief §4.3 gives 28-36 px for a one-line
   invocation. The card now follows the brief, with 36-38 px of air above the tapes.
2. **Haldi crop (C7).** The slate's crop is shown at 0.375×, outside its own 0.38-0.44× range, and leaves the spray
   high. The new crop is at 0.417× and centred on the spray.
3. **The ladder (designer's earlier deviation, unchanged).** The slate gives 104 / 80 / 44 / 40 with the catalogue voice
   at 40 px. The cards use 104 / 80 / 44 / 34, because at 40 px the reception's three-line invitation pushes its date
   past y 1300 (S09-design.md §9).
4. **The sangeet's mount (C2).** The slate's "tipped onto an ivory mount … and the mount onto the board" is read as the
   mount lying square to the board and only the cloth turned. Please confirm.

## Art director's rulings (7 December 2026)

One ruling, AD1 (S09 verify V1, a could, now a ruling). Applied exactly as written; nothing declined. Times are UTC.

### AD1 (applied): the hinge tapes cover the pinked teeth at their inner ends (wedding, sangeet)

**What changed.** Only `assets/swatchbook.js` (edited 04:14:22): the two per-card tape overrides, and the two comments
above them that stated the old measures. No card file, `swatchbook.css`, cloth or `design.json` changed.

| | Before | After |
|---|---|---|
| `KS.FN.wedding.tape` | `{ dy: 18 }` (no lip above the cloth) | `{ dy: 12 }` (a 6 px lip, under the other cards' 9 px) |
| `KS.FN.sangeet.tape` | `{ dx: [34, 43], dy: [17, 9] }` | `{ dx: [34, 43], dy: [15, 9] }` (only the left tape moves, 2 px up) |

**Why it works.** Each tape lies at ±4° to the board while the cloth is turned 0.8° (wedding) or 1.1° (sangeet), so a
tape's top edge sits lowest at its inner end: 45 px × sin 3.2° = 2.5 px below its lip at the wedding's left tape,
45 × sin 4.8° = 3.8 px at its right tape, and 45 × sin 2.9° = 2.3 px at the sangeet's left tape. With dy 18 and 17 that
put those ends below the cloth's tooth tips.

**Measured from the design's own code** (`craft.js` and `swatchbook.js` loaded in node: the seeded pinked outline and the
tape polygons with their seeded end cuts). "Cover" is how far the tape's top edge lies above a tooth tip under the tape;
a negative cover is a tip that shows.

| Tape | Before: tips showing | After: least cover | Tape's highest point | Lip over the cloth's corner |
|---|---|---|---|---|
| wedding, left | 3 tips, by 0.5, 1.3 and 2.0 px | 3.95 px | y 213.97 → 207.97 | 0.7 → 6.7 px |
| wedding, right | 4 tips, by 0.01 to 3.4 px | 2.58 px | y 219.99 → 213.99 | 1.1 → 7.1 px |
| sangeet, left | 1 tip, by 0.24 px | 1.76 px | y 140.75 → 138.75 | 2.7 → 4.7 px |
| the other seven (sangeet right; haldi, mehendi, reception both) | none | 5.08-7.33 px, unchanged | unchanged | unchanged |

- The cloth's corners stay covered: each sits 6.7 / 7.1 / 4.7 px under its tape's top edge, 29.3 / 29.0 / 31.3 px above
  its bottom edge and 31.5 / 31.8 / 11.3 px in from its outer end (wedding left, wedding right, sangeet left).
- The sangeet's left tape now lies 2.75 px inside the mount's top edge (was 4.75; the ruling's "about 2.9 px"; 2.85 px
  if the tape's seeded 1.4 px end cut is left out) and 8.5 px inside its left edge. Both sangeet tapes stay on the ivory
  mount.
- Haldi, mehendi and reception: identical. Their tapes take no override, their computed geometry is byte-identical, and
  their `.art.png` renders are pixel-identical to the 02:18 renders.

**Checked in the renders** (scratch `work/S09/ad/`; `before/` holds copies of the 02:18 renders and the old script):
- The pixel row each tape's top edge passes through must be a mix of the linen and the page behind it (`edge.cjs`).
  Before: crimson in that row on both wedding tapes (up to 298 from the linen-board mix at x 174-203 on the left, up to
  305 at x 548-593 on the right) and a pink tint of 51 at (219, 146) on the sangeet. After: the worst pixel on all ten
  tapes is 15.7 (board grain and weave), and none is over 20.
- The band 0.75-7 px above each tape, within its length (`above.cjs`). Before: 2 crimson pixels above the wedding's left
  tape (x 202-203, y 218) and 12 above its right (x 548-566, y 223-225). After: the worst on all ten tapes is 16.8, so
  only board and linen are there.
- Detached specks, found as the verifier found them (`specks.cjs`). The specks of V1 are gone: 9 px at x 563-566, 3 px at
  x 578-579 and 2 px at x 188-189 on the wedding, and 1 px at (219, 146) on the sangeet. What remains is the same as
  before: 1-2 px bits of each tape's own 1 px contact shadow on the board, and cream threads inside the sangeet's cloth.
- 8× crops: before and after for the three changed tapes (`c2-wedding-left-8x.png`, `c3-wedding-right-8x.png`,
  `c4-sangeet-left-8x.png`), and after for the inner end of all ten tapes (`c5-inner-ends-after-8x.png`).
  - No tooth tip shows above any tape on any of the five cards.
  - Beside each inner end the cloth's teeth are whole and joined to the cloth.
  - The cloth's top corners are hidden under their tapes, and the side teeth come out below the tapes as ordinary teeth.
- The wedding's invocation (ink y 145-178, x 144-395, unchanged; measured in the render, `air.cjs`):
  - 29 px of air down to the left tape's highest point (its raised outer end, row 208 at x 117);
  - 31 px directly under the ink (x 146);
  - before, 35 and 37 px;
  - the right tape's top is now row 214, well right of the invocation's last glyph.
  At 2× in context (`c1-wedding-top-2x.png`), the tapes cross the corners with a small lip, as on the other four pages.

**Render** (`render-design.cjs` with PDFs, 04:14-04:15):
- 0 problems. The warnings are the same four box-only "title and invite/hosts overlap … × 25 px" as before.
- `check.json` is identical to the previous one, including every card's measured text zone.
- No text moved on any card. The wedding and sangeet renders differ from the 02:18 ones only inside x 110-642, y 207-262
  and x 137-230, y 138-183 (their tapes).
- The site blocks in `design.json` stand. The art changed only at the top of the swatch, far above the textZones (from
  y 36 % = 691 px on the wedding, 41 % = 787 px on the function cards).
- One difference I did not cause, recorded for anyone who diffs against the 02:18 renders. The haldi's `.full.png`
  differs only in its three Eczar lines (title, names, date): the ink centroids moved by 0.09 px or less, the ink extents
  are the same, and the largest pixel change is 112, on glyph edges. Its art, tapes and EB Garamond lines are identical.
  AD1 does not reach the haldi page. A second render of the haldi alone, into scratch, is pixel-identical to today's, so
  today's render is stable.

**Looked at:**
- `out/sheet.png`: the suite reads as before, and the one visible change is the wedding's 6 px lip.
- `out/sheet-phone.png` (each card at 390 px): every line reads, and the wedding's tapes read as two small linen strips
  over the swatch's corners.
- The crops above.

**Film** (`make-film.cjs --contact-only`, 04:20):
- 63.0 s, 21 bars at 84 bpm (yaman-sitar). `warnings: []`, and the log has no other warning line.
- Scenes: open 3 bars, mehendi 3, sangeet 3, haldi 3, wedding 4, reception 3, close 2.
- Each card exports 2 art layers. Text layers: wedding 11, mehendi 8, sangeet 8, haldi 8, reception 9.
- `film.json`, `beats.json`, `index.html` and every `layers.json` are identical to the previous run. The wedding and
  sangeet swatch layers (`L1-swatch.png`) differ only in their tape regions.
- Against the previous contact sheet, only the tape bands change, in the wedding frames (0-8, 34-45 and 54-62 s) and the
  sangeet frames (17-25 s).
- Frame 0 is the poster: the swatch, Ishita & Utkarsh, and Sunday, 12 December 2027 (seen at 3×, with frames 21 and 40).
- Nothing is cut off, and nothing is doubled outside the 0.89 s fades.

**Slate.**
- AD1 makes no slate fact or line wrong. The slate's craft text ("two linen hinge tapes … cross the top corners at
  ±4°") still describes the build, and the slate's S09 entry has no uncommitted change.
- Every name, date, weekday, time, venue, hashtag and script line on the five cards is still the slate's, verbatim (the
  QA text, with the weekdays recomputed).
- The S09 text still differs from the build where V2 said it would (points 1, 2, 3 and 5: the invocation at 44 px, the
  ladder's 40 px, the haldi crop at 0.375×, and "Ishita & Utkarsh" on every function card where the reception reads
  "Utkarsh & Ishita").
- One more such point, not in V2: the concept still breaks the groom's parents as "son of Smt. Archana & / Shri Devendra
  Tripathi", where the card (C5) reads "son of" over "Smt. Archana & Shri Devendra Tripathi".

# D20 Goan Azulejo: verifier's verdict

## Round 1 (7 December 2026)

Verifier, independent of the designer, the reviewers and the finisher. I changed nothing in the design or the film
folders except the outputs that my render and my two contact-sheet runs rewrite. Crops, measurements and one test
harness are in the scratch folder `work/D20/verify/` (outside the repository).

### Verdict

**Not yet: one should remains (V1). No must remains.**

Every must and should from both reviews is in the source and in the render, and each one is right. Every decline
holds. The one blocker is new. The painter's line that the C2 redraw added to the cross tile runs only under the arms
and down the upright's left edge, so the plain cross reads as a shaded, bevelled cross. The fix takes the line out of
`AZ.crossTile`. I tested it in scratch, and with it the design ships.

### What I ran and looked at

- `render-design.cjs` with PDFs: **0 problems, 0 warnings**, no design problems.
- `make-film.cjs --contact-only`: 29.667 s (open 3, wedding 3, close 2 bars at 72 BPM), `warnings: []`.
- `make-film.cjs --cut save-the-date --contact-only`: 16.333 s, `warnings: []`.
- I looked once at each of `sheet.png`, `sheet-phone.png` and both contact sheets.
- Crops:
  - the cross tile at 1×, 2× and 3×, and at phone scale;
  - the nameplate at 100%, and the names where the joints cut them at 200%;
  - both wedding text groups at 100%;
  - the save-the-date lockup at 75%, and the big tile's corner and mid-side at 300%;
  - the plinth at 100% and the crazed tile at 200%;
  - both `.art.png` side by side;
  - the finisher's site-layout simulation of the wedding zone.
- Measured:
  - every line's code points against the slate;
  - the ink extents of the names, the dates and the first and last lines;
  - the wall texture's broad spread (1.6–2.1%; the slate asks 2%);
  - the luminance of the big tile's glazed field.

### Facts, code point by code point

The wedding card's twelve lines and the save-the-date's five elements equal the slate character for character:
- the invocation, the hosts, the request, the names and the parents;
- "Saturday, 8 January 2028", "Nuptial Mass at 4 pm" and "Our Lady of the Seven Joys, Siolim";
- "Reception at home from 7:30 pm". The colon's `<span>` leaves the text unchanged.

"Conceição" is U+00E7 U+00E3, in NFC, as in `people.groom_parents`. 8 January 2028 is a Saturday. The slate's
`script_lines` is empty, and neither card has a non-Latin character. Both pages are `lang="en"`.

### The reviewers' findings, checked

| ID | sev. | claimed | in the source | in the render | judgement |
|---|---|---|---|---|---|
| C1 | must | fixed (minimum route) | the day and the month are `.d56 it` (italic 400); the 8 is `.d200 cobalt` (400); `bigTile` has band 1.35 and filete 12 | at 75% and on the phone it reads as a painted tile with a date: vine, rosettes, buds, a 50 px band | **Holds.** The 50 px band (not 72) is sound: a 328 px field would put "January 2028" (about 300 px) 14 px from the rules, the crowding C11 removed. The preferred 3 × 3 panel stays an art-director question (below). |
| C2 | must | fixed, sprigs declined | inner square gone; pale wash 1–1.5 px proud; brushed cobalt bars; painter's line added | the cross reads as painted, but its line reads as shading | **Fixed in substance, with a new fault: V1.** Declining the sprigs holds: they read as rays, which risk 1 forbids. |
| C3 | must | fixed | explicit pools clipped to the field (corner, lower-edge run) | the field is flat at L 242.9 in every 40 px cell over x 360–720, y 880–1240 | **Holds.** Nothing light sits on the date. |
| C4 | should | fixed | `.sb.d56` on the date | QA fontSize 56; names 140, date 56, details 40 | **Holds.** The date leads the details on the phone. |
| C5 | should | fixed | baselines 325 / 1040 / 1092 / 1196 / 1256 / 1308 / 1412 | blessing ink 298–333 (28 px under the tile); column ends at 1420 | **Holds.** |
| C6 | should | fixed | `bigTile` crackle null; `AZ.crackle` grown with T-joints, 0.5 px, opacity 0.10–0.15 | at 200% it reads as glaze crazing, not cells; invisible on the phone | **Holds.** |
| C7 | should | fixed | cloud layers at a third; polygon vesicles in clusters; no lips | at 100% it reads as a quiet laterite course | **Holds.** |
| C8 | should | fixed (best achievable) | `textZone` {22, 20.6, 56, 52} and {18, 30.6, 64, 56}, both over the importer's 55 × 45 minimum | see the note below this table | **Holds.** No zone can do better: the field is 290 px tall and the site's names need 266 px of it. The import-time check is open (below). |
| C9 | should | fixed | `bars` {3, 3, 2} | 29.667 s, inside the brief's 20–30 s | **Holds.** |
| C10 | could | declined | — | — | **Holds.** It is the art director's pick. Also, the lockup cannot rise: the names' ink already starts at y 600, the top of brief 6.4's band. |
| C11 | could | fixed | 140 px, baselines 742 and 836 | names ink y 664–892; 33 and 28 px of glaze | **Holds.** 140 px is over the 110 px script floor. |
| C12 | could | fixed | `7<span class="rc">:</span>30` | at 100% the colon sits centred on the figures | **Holds.** |
| C13 | could | declined (import time) | — | — | **Holds.** |
| C14 | could | declined (engine) | — | the empty plate still shows at 10 s and 20 s | **Holds.** `films/_engine` is shared. |
| C15 | could | declined (engine) | — | — | **Holds.** In `make-film.cjs` a cut's bars come from `cutBars()` and ignore `design.json` `bars`, so this design cannot shorten its cut. |
| W1 | should | fixed | "son of" (italic) over "Mr. Savio & Mrs. Conceição Menezes" | 583 px wide at x 248–831; still twelve lines | **Holds.** |
| W2 | could | declined, met by C6 | crazing on tile (0, 1) | faint; the tile carries no letter ("& Craig" starts at x 381); invisible on the phone | **Holds.** |
| W3 | could | fixed | — | I re-ran both sheets after my render | **Holds.** |

C8, in the finisher's simulation: I checked it, and it rebuilds the site's layout (its fonts, its `z()` sizes, its
space-between groups). The site's names land on the plate's glazed field. Only the invite line's descenders meet the
plate's top edge, and on the Engagement sample the swash of "Daniel" can touch the inner rule.

### New finding

#### V1 · should · wedding · the painter's line on the cross tile (x 480–600, y 150–270)

**Problem.** The C2 redraw lays a #1b2d5a line under both arms and down the upright's left edge, 1.2 px inside the
cobalt. There is nothing on the top or right edges.

On a rectilinear shape, a dark line on the lower and left edges only is an inner shadow, with the light from the upper
right. At 1:1, at 2:1 and on the phone render the cross reads as shaded and bevelled, a 3-D cross. A22 fails on
"bevelled fake emboss", and the slate says "never a 3D cross".

It is the first thing on the card, and it is on frame 0 of the film. On the vine the same line works, because it is a
gesture along an organic leaf. Along a geometric bar it becomes shading.

**Fix.** In `assets/azulejo.js`, in `AZ.crossTile`, drop the painter's line and keep the two washes.
- Replace the two statements that build `line` with `const line = '';`. They are:
  - `let line = AZ.stroke(along, …) + circle(xs, Y1, 2.5 * k1);`
  - `line += AZ.stroke((t) => [xr + (xe - xr) * t, …], …) + circle(xr, Y1, 2.3 * k2);`
- The `along`, `xs`, `xr`, `xe`, `k1` and `k2` set-up can go too. That only shifts this tile's seeded wash offset and
  pools.
- Say so in the function's header comment.
- Do not move the line to the other edges (an outline) or to the bars' centres (a rib).

I tested this in scratch on a copy of the script (`work/D20/verify/cross-ab.png`, the current tile on the left and the
fixed one on the right). At 1×, 3× and phone scale the cross then reads as a plain Latin cross painted in the
nameplate's own washes: pale under brushed cobalt, the way the plate's cobalt flowers are painted, with no outline.
It does not fall back to an icon.

Then re-render, look at the cross at 1:1 and on the phone, and re-run both contact sheets.

### Brief 6.4: sizes and safe areas

- **Wedding.**
  - Sizes: details 40 px, date 56 px, names Corinthia 140 px.
  - Every text box lies inside x 247–832 and y 289–1421.
  - The names' ink (y 664–892) and the date's ink (y 1158–1208) are inside y 600–1300.
  - The rule beside the names (the plate's inner rule) is 3 px; the filete is 8 px.
- **Save-the-date.**
  - The names are 150 px, with ink at y 600–744. That is the very top of the band: do not raise them.
  - The date element is at y 903–1207.
  - The title, the village and the note are 40 px.
  - The tile's inner rule is 4 px.
- Contrast is 6.3–12.0:1 on both cards. Nothing is tracked, and no small caps are used.

### The films

- **Main (29.7 s).**
  - Frame 0 holds the cross tile, the names and the date.
  - The lines arrive in group order: the blessing at 1 s, the hosts and the request at 2–3 s, the parents at 3–4 s,
    the details by 5 s.
  - The close holds the names and the date.
  - Particles are none on all four scenes; vignette 0, parallax 0, shimmer 0, text_blur 4, a round arch.
- **Cut (16.3 s).**
  - Frame 0 holds the names and the date tile.
  - "Save the date" arrives at 1 s, "Siolim, Goa" at 2 s and "Invitation to follow" at 3 s; the end is held.
- The engine hook ("morning light crossing the lime wall") is a central decision. There is nothing to prepare: the
  wall, the plinth and the tiles are their own depth-0 layers.

### design.json

It is complete for the website pack and the film:
- the top level: slug, title, kind, concept, style MINIMAL, traditions CHRISTIAN, region, two fonts and the palette;
- both cards: a headline as the slate gives it, and a full `site` block (lettering, emphasis, align, backdrop,
  palette ink / soft / accent / accent2, and textZone). The site's text colours are 11.6:1 and 6.6:1 on the lime wash;
- the film block: preset, tonic, seed, transition, arch, bars, paper, gold, particles on every scene, parallax,
  vignette, shimmer, text_blur and grain;
- `credits: []`, which is right: there is no museum art, and `assets/` holds only `azulejo.js`.

### Open, not blocking

- **Art director.** Choose between the 3 × 3 date panel of 180 px tiles (C1's preferred fix) and the slate's single
  480 px tile (P5).
- **Import.**
  - Run `npm run render:sample -- goan-azulejo` with the CHRISTIAN sample. If the invite line sits on the plate's
    filete, lower the wedding zone's `y` by 0.5–1%.
  - Run `canva-textcheck.cjs` on the grout-cut names (C13).
  - Confirm Crimson Pro is in Canva's font menu (the slate's note).
- **Engine.** C14 (one card built three times) and C15 (a 1-bar close for cuts under 80 BPM).

Memory: the session's memory held no notes, and none was used.

## Round 2 (7 December 2026)

Verifier, independent of the designer, the reviewers and the finisher. I changed nothing in the design or the film
folders except the outputs that my render and my two contact-sheet runs rewrite. Crops and measurements are in the
scratch folder `work/D20/verify2/` (outside the repository).

### Verdict

**Ships. No must or should remains.**

V1, round 1's one should, is fixed in the source, in the card render and in the film's tiles layer, and the fix is
right. Every other must and should from both reviews still holds, and every decline still holds. My own hunt found
nothing new. What stays open is a list of coulds for the art director, the import and the engine (below).

### What I ran and looked at

- `render-design.cjs` with PDFs: **0 problems, 0 warnings**, no design problems or warnings.
- `make-film.cjs --contact-only`: 29.667 s (open 3, wedding 3, close 2 bars at 72 BPM), `warnings: []`.
- `make-film.cjs --cut save-the-date --contact-only`: 16.333 s (2 + 2 bars), `warnings: []`.
- I looked once at each of:
  - `sheet.png` and `sheet-phone.png`;
  - both `.art.png`, side by side;
  - both contact sheets.
- Crops:
  - the cross tile at 1:1 with the blessing, at 3×, and from the phone render at 4×;
  - the wedding from the blessing to the nameplate at 100%;
  - the lower text group at 100%, and the plinth at 63%;
  - the save-the-date lockup at 75%, and the big tile's top-left corner at 300%.
- Measured:
  - every line's code points against the slate;
  - the ink extents of the names and the dates;
  - the luminance of the date tile's field, in 40 px cells;
  - the line-ink pixels in the cross tile, on the card and in the film's `L2-tiles.png`;
  - a pixel diff of the nameplate against my round-1 crop.

### What changed since round 1

- **One file.** Only `assets/azulejo.js` changed, and in it only `AZ.crossTile` and two comments. I diffed it against
  my round-1 copy of the script:
  - the statements that built the line are gone, with their set-up and the `<g … filter="…ink">` group;
  - nothing else in the file differs.
- **The rest is older.** `wedding.html` (01:14), `save-the-date.html` (01:15) and `design.json` (01:31) are older than
  my round-1 notes (01:47).
- **The nameplate is unchanged.** Its crop (x 160–920, y 580–972) is pixel-identical to round 1: the mean and maximum
  difference are 0.
- **The save-the-date is unchanged.** It calls none of the changed code.

### V1 · should · wedding · the painter's line on the cross tile: fixed, and right

- **Source.** `AZ.crossTile` paints the pale wash and the brushed cobalt bars only, and its header says why. The line
  was not moved to the other edges (an outline) or to the bars' centres (a rib).
- **Render.** I counted pixels in x 480–600, y 150–270.
  - The darkest pixel is L 76.5, which is the cobalt itself.
  - No pixel is as dark as the line ink (L < 60: 0). The plate's corner-tile vine in the same image has 897.
  - The film's `cards/wedding/L2-tiles.png` gives the same counts.
- **By eye.** I looked at 1:1 under the blessing, at 3× and on the phone render.
  - At every scale the cross reads as a plain Latin cross painted flat in the nameplate's washes.
  - There is no dark edge, no light direction, no bevel and no outline.
  - The pale wash shows only at 3×, as an uneven brush edge 1–2 px wide, not as a halo.
- **C2 still holds.**
  - The bars' edges wander, their widths swell, and the wash density is mottled.
  - The field has no inner square.
  - It reads as a painted tile, not an icon. On the phone it is a small cross tile set in grout.

### The other findings, rechecked

**Fixed (C1, C3–C9, C11, C12, W1, W3).** Their sources have not changed since round 1, and the fixes hold in this render:
- **C3.** The date tile's field is flat at L 242.9 in every 40 px cell over x 360–720, y 880–1240. Only the corner
  pool (243.6) and the run along the lower edge (243.2) are lighter, and nothing light sits behind the date.
- **C4, C5.** The names are 140 px, the date 56 px (ink y 1158–1208) and the details 40 px. The column ends at y 1420.
- **C9.** The main film runs 29.667 s.
- **W1.** "son of" sits over "Mr. Savio & Mrs. Conceição Menezes" (583 px).

**Declined (C2's sprigs, C10, C13, C14, C15, W2, AD-P5, C8-import).** Every reason holds:
- **C15.** I rechecked `make-film.cjs`. `cutBars()` sets at least 2 + 2 bars and never reads `design.json` `bars`.
  At the slate's 72 BPM preset the cut cannot get under brief 6.3's 15 s, so the fix is central.
- **C14.** The plate still empties at 10 s and 20 s. The fix is central (`films/_engine`).
- **C8-import, C13.** Both need the site registry and the dev server, or Canva. Both are import-time checks.
- **AD-P5, C10.** Both are the art director's decisions.

### Independent hunt: nothing new

- **Facts.** Every wedding line and every save-the-date element equals the slate, character for character.
  - "Conceição" is U+00E7 U+00E3, in NFC.
  - 8 January 2028 is a Saturday.
  - Neither page has a character beyond Latin Extended-B. `script_lines` is empty, and both pages are `lang="en"`.
- **Type.**
  - Both families loaded on every line.
  - Nothing is tracked, and there are no small caps or faux caps.
  - The figures are lining: "8", "2028", "4", "7:30". The colon in "7:30" sits on the figures.
  - The smallest line is 40 px (about 14 px on the phone), and contrast is 6.3–12.0:1.
- **Nothing is cut off.** The plinth is cropped by the card's foot by design. The grout cut through the names is the
  concept.
- **No AI tells.** At 100% and 300% there is no glow, gloss, sparkle or melted ornament.
  - The border turns its corners on rosettes.
  - The crazing reads as old glaze.
  - The plinth reads as a quiet laterite course.
- **Text-free art.** Both `.art.png` files are complete, calm pieces: the wall, the empty nameplate (or the empty date
  tile) and the plinth. The cross tile stays in the art, above the wedding's zone, which starts at y 396.
- **One hand.** Both cards share the wall, the plinth, the tile module, the washes, the brush and the two type
  families.

### Brief 6.4: sizes and safe areas

- **Wedding.**
  - Sizes: details 40 px, date 56 px, names 140 px.
  - Every text box lies inside x 247–832 and y 289–1421.
  - The names' ink (y 664–892) and the date's ink (y 1158–1208) are inside y 600–1300.
  - The plate's inner rule is 3 px and its filete 8 px.
- **Save-the-date.**
  - Sizes: names 150 px; the title, the village and the note 40 px.
  - The names' ink is at y 600–744, the top of the band.
  - The date element's ink is at y 919–1203.
  - Every text box lies inside x 221–859 and y 570–1439.
  - The tile's rule is 4 px.

### The films

- **Main (29.667 s).**
  - Frame 0 holds the cross tile, the names and the 56 px date.
  - The blessing arrives at 1 s, the hosts at 2 s, the request and "son of" at 3 s, the parents at 4 s, and the
    details by 5 s.
  - The names ink again at 12 s, and the close holds the names and the date.
  - The cross reads the same in every frame.
- **Cut (16.333 s).**
  - Frame 0 holds the names and the date tile.
  - "Save the date" arrives at 1 s, "Siolim, Goa" at 2 s and "Invitation to follow" at 3 s, and the end is held.
- **`film.json`.** Both carry the slate's block:
  - `bilawal-chimes` in F, seed 163, a round arch;
  - particles none on all four scenes;
  - parallax 0, vignette 0, shimmer 0, text_blur 4, grain 0.02;
  - the gold set to #2051a3.

### design.json

Complete, as in round 1, and I checked it against the slate again:
- **Top level.** slug, title, kind, the concept (curly quotes, no hyphenated ranges), style MINIMAL, traditions
  CHRISTIAN, region, the two fonts, and a palette whose paper, ink and accent equal the slate's.
- **Both cards.**
  - The headlines are as the slate gives them.
  - The `site` blocks set ink #1b2d5a, soft #2051a3, accent #1b2d5a and accent2 #d5d1c8. The site uses `accent` for
    the couple's names, so they get the card's own line ink.
  - The textZones are 56 × 52 and 64 × 56, both over the 55 × 45 minimum.
- **The film block** is complete, and `credits` is `[]`.

### Open, not blocking (coulds)

- **Art director.** Two decisions:
  - the 3 × 3 date panel (C1's preferred fix, AD-P5) or the slate's single 480 px tile;
  - the save-the-date's order and its bare top (C10).
- **Import.**
  - Run `npm run render:sample -- goan-azulejo` with the CHRISTIAN sample. If the invite line sits on the plate's
    filete, lower the wedding zone's `y` by 0.5–1%.
  - Run `canva-textcheck.cjs` on the grout-cut names (C13).
  - Confirm that Crimson Pro is in Canva's font menu (the slate's note).
- **Engine.** C14 (the card built three times) and C15 (a 1-bar close for cuts under 80 BPM).

Memory: the session's memory held no notes, and none was used.

## Art director's rulings (7 December 2026)

Verifier, independent of the designer, the reviewers and the finisher. I changed nothing in the design or the film
folders except the outputs that my render and my two contact-sheet runs rewrite. Crops, measurements and test pages are
in the scratch folder `work/D20/verify3/` (outside the repository).

### Verdict

**Not yet: one should remains (V3). No must remains.**

All three rulings are in, in the source and in the render. AD2 and AD3 are done well. AD1 is built as ruled, but one
part does not come out as the ruling meant. The day and the month were to be painted across the grout "as the names are
on the wedding nameplate", and at the ruled 56 px the joints only graze them. "Saturday" is 2 px wider than the span
between the two joints, so it reads as boxed into the top-centre tile, with its "S" and its "y" shaved by the grout (V3).
Setting the day and the month at 64 px fixes it, and I tested that in scratch. It changes the ruled 56 px and the slate's
ladder, so the art director has to approve it, or keep 56 px and accept the tangent.

### What I ran and looked at

- `render-design.cjs` with PDFs: **0 problems, 0 warnings**, no design problems or warnings.
- `make-film.cjs --contact-only`: 29.667 s, `warnings: []`.
- `make-film.cjs --cut save-the-date --contact-only`: 16.333 s, `warnings: []`.
- I looked once at each of:
  - `save-the-date.full.png`, `save-the-date.phone.png` and `sheet.png`;
  - `save-the-date.art.png`, at half size;
  - both contact sheets.
- Crops:
  - the panel's top row at 1:1, and "Saturday" and "January 2028" at 3×;
  - the panel's top-left corner tile at 3×, and the "8" at 1:1;
  - the cross and "Save the date" at 1:1, and "Siolim, Goa" and "Invitation to follow" at 1:1;
  - for comparison, the wedding's names where the joints cut them, at 1:1.
- Measured:
  - every line's ink (the full render against the art) and every line's code points;
  - the date guard, against seven wrong cases;
  - pixel differences: the wedding against the finisher's pre-ruling render and the round-1 nameplate crop, and the cross
    tile, the top of the wall and the plinth between the two cards;
  - the site's layout over the new art (the finisher's simulation, re-run).
- Scratch tests: the day and the month at 56, 60, 62, 63, 64, 65, 66 and 68 px.

### The rulings, checked

| ID | in the source | in the render | judgement |
|---|---|---|---|
| AD1 | `AZ.panel('t-', {x: 262, y: 820, cols: 3, rows: 3, seed: 163, clear: dateInk})`; `AZ.bigTile` is gone; the "8" is `.d200 cobalt` at baseline 1156; the day and the month are `.d56 it` at 952 and 1280; `AZ.groutCut(date, [[446, 450], [630, 634]], [])`; `data-date="2028-01-08"`, `data-part` on the three lines and `AZ.checkDate()` | a 556 px panel (x 262–818, y 820–1376) of nine 180 px tiles with 4 px grout on every edge. The border is the nameplate's and turns its corners on four corner tiles (a rosette on each at 3×). The "8" is alone on the centre tile: ink x 499–579, y 1039–1157, with 31 px of glaze above and below and 49 and 51 px at the sides | **In; one part not done well (V3).** The panel, the module, the corners, the "8", the pools and the guard are right. The joints only graze the day and the month. |
| AD2 | "Save the date" at baseline 520 (`tx it cobalt`, 40 px); the names at 684; "Siolim, Goa" at 1456; "Invitation to follow" at 1508 | the order is the cross, "Save the date" (ink 493–520), the names (600–744), the panel, "Siolim, Goa" (1429–1462) and "Invitation to follow" (1481–1516) | **Done well.** 80 px from "Save the date" to the names' ink and 76 px from the names to the panel. 80 px from the panel's foot to the "Siolim, Goa" baseline (the wedding has 78 px from the nameplate to its first parents' line). |
| AD3 | `AZ.crossTile('t-', {x: 480, y: 150, seed: 167})`, the wedding's own call; no blessing line | x 480–600, y 150–270, pixel-identical to the wedding's (maximum difference 0, full and art) | **Done well.** The balance holds (below). |

**AD1, the rest.**
- **The guard.** I tested it in memory on the real page; no file was changed.
  - The card passes.
  - Each of these logs a console error, which `render-card.cjs` reports as a problem: 2028-01-09, 2028-02-30, no
    `data-date`, "Sunday", "February 2028", "9", and no marked part.
  - `AZ.weekday` agrees with a calendar on every day of 2026–2030.
- **The pools (C3 kept).** The glaze in 12 px cells within 12 px of the date's ink is flat: median 242.9, brightest 242.9.
- **The wedding.** It is untouched. Its full and art renders equal the finisher's pre-ruling renders, and its nameplate
  equals my round-1 crop (maximum difference 0).

**AD3, the balance.** Top to bottom:
- the cross tile (150–270);
- 223 px of wall;
- "Save the date", the names, the panel and the two lines (to 1516);
- 184 px of wall, then the laterite (1700).

On the card and on the phone, the cross reads as the house's tile set high on the wall, as on the wedding, and not as a
caption. The two cards read as one wall: the cross, the top of the wall and the plinth are pixel-identical on both. The
rulings fix the geometry: the names' ink starts at 600 and the panel at 820. "Save the date" moved up under the cross would
take the blessing line's place, which this card is not to have. It holds.

### New finding

#### V3 · should · save-the-date · the day and the month graze the joints (the panel's top and bottom rows)

**Problem.** AD1 asks for the day and the month to be painted across the grout "as the names are on the wedding
nameplate". On the nameplate the joints run through the bodies of the letters: the join of "a" and "n", the "C", and the
tops of "&" and "C". On the save-the-date they do not.
- **"Saturday".** At 56 px it is 190 px of ink (x 445–634). That is 2 px wider than the 188 px between the joints' outer
  edges (x 446–634).
  - Each joint runs 1 px inside an end. It takes 4 px off the "S" and 4 px off the "y".
  - It leaves a 1 px sliver of ink on the far side of each joint.
- **"January 2028".** The ink runs x 384–684, and both joints fall in gaps between letters, touching them on both sides:
  - the left joint between "a" and "n";
  - the right joint between "0" and "2".

At 1:1 and on the phone, "Saturday" reads as boxed into the top-centre tile, with its ends kissing two lines. That is a
tangent, which a professional fixes before release. The finisher saw it and left it to the art director (D20-fixes.md,
AD1, "For the art director").

**Fix.** Set the day and the month in Crimson Pro italic 400 at **64 px**. I tested it in scratch
(`work/D20/verify3/std-64c.html`).
- **In `save-the-date.html`:**
  - change `.d56{font-size:56px;line-height:70px}` to `.d64{font-size:64px;line-height:80px}`, and the two spans' class
    from `d56 it` to `d64 it`;
  - change `.stack{font-size:56px}` to `64px`. It moves nothing (maximum difference 0), and the QA then reports the date's
    real size;
  - in the font list, change `'italic 400 56px "Crimson Pro"'` to `'italic 400 64px "Crimson Pro"'`;
  - keep the baselines (952, 1156 and 1280) and the "8";
  - widen the pools' clear boxes to the new ink:
    `const dateInk = [[426, 903, 653, 971], [493, 1033, 585, 1163], [356, 1237, 711, 1299]];`. Without this, a pool
    shows beside the "J" (243.8 against the field's 242.9).
- **Measured on the test page:**
  - "Saturday": ink x 432–647, y 909–965. The joints run 14 px inside each end, through the "S" and the "y".
  - "January 2028": ink x 362–705, y 1243–1293. The joints run through the "n" and the "0", and the line keeps 59 and
    72 px of glaze to the side rules.
  - The day has 48 px of glaze above it and 39 px below; the month has 51 px above and 42 px below.
  - The date's ink stays inside y 600–1300 (to 1293). The glaze round the lettering is flat (242.9). The art, the site
    zone and the cut are otherwise unchanged.
  - 62 and 63 px also work. At 60 px the right joint still sits on the tip of the "y". At 65 px and above, the month's left
    joint comes back onto the edge of the "n".
- **The decision.** This departs from the ruled 56 px and from the slate's ladder, which becomes 200 / 150 / 64 / 40 (the
  wedding's date stays 56 px). So it needs the art director's OK.
  - If the art director keeps 56 px, the card is otherwise ready.
  - In that case, cut the clause ", the joints running through the day and the month" from the concept in `design.json`.
    At 56 px it overstates.
- **Then** re-render, look at the panel at 1:1 and on the phone, re-run the cut, and record the ladder as a slate issue.

### Independent hunt on the save-the-date: nothing else

- **Facts.** The five text elements equal the slate, character for character: "Save the date", "Leanne & Craig",
  "Saturday" / "8" / "January 2028", "Siolim, Goa" and "Invitation to follow".
  - Every character is ASCII; `script_lines` is empty and the page is `lang="en"`.
  - 8 January 2028 is a Saturday, and the guard now checks it on every render.
- **Type.**
  - Both families loaded on every line.
  - The figures are lining.
  - Nothing is tracked, and there are no small caps.
  - The smallest line is 40 px (about 14 px on the phone).
  - Contrast is 6.2–12.0:1.
- **Nothing is cut off** other than V3's grazed ends.
- **No AI tells.** At 1:1 and 3× there is no glow, gloss or melted ornament.
  - The corners turn on their rosettes.
  - The split flowers close across the joints.
  - The "8" sits clear of every joint.
- **Text-free art.** It is complete and calm: the wall, the cross tile, the empty panel and the plinth.
- **One hand.** The card shares the wedding's tiles, border, cross, wall, plinth and type.

### Brief 6.4: sizes and safe areas

- **Sizes.** Names 150 px (Corinthia, over the 110 px script floor); the "8" 200 px; the day and the month 56 px; "Save
  the date", "Siolim, Goa" and "Invitation to follow" 40 px.
- **Safe area.** Every line's ink lies inside x 209–860 and y 493–1516.
- **The names and date band.** The names' ink is at y 600–744 and the date's at 914–1292, both inside y 600–1300.
- **Rules.** The panel's inner rule is 3 px and its filete 8 px.

### The films

- **Cut (16.333 s).**
  - Frame 0 holds the cross tile, the names and the whole panel with "Saturday", "8" and "January 2028".
  - "Save the date" arrives at 1 s, "Siolim, Goa" at 2 s and "Invitation to follow" at 3 s, and the end is held.
  - The cross and the panel never move, and nothing is doubled or cut off.
- **Main (29.667 s).** It is unchanged, because the wedding card is unchanged.
  - Frame 0 holds the cross, the names and the date, and the lines arrive in group order.
  - The close holds the names and the date.

### design.json

- **The save-the-date's `textZone`** is {22.5, 28.5, 55, 60}, which is x 243–837 and y 547–1699.
  - I re-ran the finisher's simulation of the site's `names` layout on my render, with both samples. I checked the
    simulation against `src/lib/templates/layouts/artwork.tsx`: the same `z()` sizes, space-between groups, divider and
    hashtag.
  - Every line clears the paint:
    - CHRISTIAN sample: the top group at y 554–752; the names on the panel's field at y 903–1190 (x 394–705); the details
      at y 1382–1689.
    - Landing sample: the top group at 549–752, the names at 931–1216 and the details at 1428–1695.
  - The tightest gaps are 6 px: the divider under the panel and the hashtag over the plinth. The bottom group has only the
    324 px between the panel and the plinth. Neither sample carries a map link.
- **The concept.** Its save-the-date sentence matches the card, except the clause named in V3.
- Nothing else in `design.json` changed.

### Open, not blocking (coulds)

- **Slate (the art director's).** The finisher's list stands. These parts still describe the old card:
  - the concept's last sentence (one 480 px tile, SemiBold, the names before "Save the date");
  - `fonts.notes` ("Saturday" and "January 2028" in SemiBold at 56 px);
  - `cards[1].mood` ("One tile, one date");
  - `palette.notes` ("the save-the-date tile's glaze").

  If V3's fix is taken, the ladder in `fonts.notes` becomes 200 / 150 / 64 / 40.
- **Import.**
  - C8-import: run `npm run render:sample -- goan-azulejo` with the CHRISTIAN sample.
  - C13: run `canva-textcheck.cjs` on the grout-cut names, and now on the grout-cut date.
  - Confirm that Crimson Pro is in Canva's font menu.
- **Engine.** C14 and C15, as before.

Memory: none was available or used.

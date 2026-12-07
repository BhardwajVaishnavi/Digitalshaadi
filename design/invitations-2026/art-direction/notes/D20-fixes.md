# D20 Goan Azulejo: finisher's record

## Round 1 (7 December 2026): the craft review (C1–C15) and the culture review (W1–W3)

Every must and should was applied. C1 took the reviewer's minimum route, with a shallower band than asked (reason below);
the preferred 3 × 3 panel needs the art director. The coulds C11 and C12 were applied, and W3 was done by re-running
both contact sheets. Declined: C10 (the art director's pick), C13–C15 (import-time or central), W2's corner patch
(replaced by C6's crazing) and C2's corner sprigs (they read as rays).

Files changed: `designs/20-goan-azulejo/assets/azulejo.js`, `wedding.html`, `save-the-date.html`, `design.json`, and
the contact-sheet runs in `films/20-goan-azulejo/` and `films/20-goan-azulejo-save-the-date/`.

No slate fact or script line changed. Every name, date, time, church and village is as before, character for character:
"Conceição" is still U+00E7 U+00E3 in NFC, and 8 January 2028 is still a Saturday. W1 moves a line break, not a word.

The final render (`render-design.cjs`, with PDFs) has **0 problems and 0 warnings**.

### C1 · must · save-the-date · the date tile reads as a calendar icon: fixed (minimum route)
- **Type, as the minimum asks.** The "8" is Crimson Pro 400 in cobalt #2051a3 (it was SemiBold navy). "Saturday" and
  "January 2028" are Crimson Pro italic 400 at 56 px (they were SemiBold). The baselines (957, 1116, 1191) and sizes
  are as before.
- **The band.** `AZ.bigTile` now paints the nameplate's own border unit scaled ×1.35 (`band`) with a 12 px filete
  (`filete`). The brush is scaled ×1.16 (line widths × 1/√k), so the strokes stay in the nameplate's hand.
  - The painted band is **50 px**: filete 824–836, rule 870–873 on a 472 px face. That is **10.6%** of the side,
    against 37 px (8%) before.
  - The glazed field is 372 px (y 874–1245).
- **Why 50 px and not the reviewer's 72 px.** A 72 px band leaves a 328 px field. "January 2028" at the slate's 56 px
  is 300 px of ink, so it would sit about 14 px from the rules. That repeats the crowding C11 found on the nameplate.
  At 50 px the date keeps its glaze on every side:
  - "Saturday" ink starts 45 px under the top rule;
  - "January 2028" ends 42 px above the bottom rule;
  - "January 2028" sits about 30 px and 42 px from the left and right rules.

  At 100% and on the phone the vine, the corner rosettes and the pale joint flowers read as a painted border round a
  glazed field, not as a thin page frame.
- **Not done (needs the art director): the preferred fix.** That is a 3 × 3 panel of 180 px tiles with the date cut by
  the grout. The slate fixes "one 480 px tile", so it is the art director's call. The single tile still breaks the
  180 px module (P5): see the slate issues below.

### C2 · must · wedding · the cross tile reads as a pictogram: fixed (corner sprigs declined)
`AZ.crossTile` is redrawn in the nameplate's two passes. It is still a plain Latin cross: 60 × 40 px, 10 px bars, the
crossbar a third down, square ends, no flare, ray, corpus or †.
- **Pale wash.** A #7f9bcd underlayer is 1–1.5 px proud of the cobalt, set up to 0.7 px off it.
- **Cobalt bars.** They are drawn with `AZ.stroke`: the centre line wanders ±0.4 px, and the width swells by 0.8–1.2 px
  along each bar, plus a ±0.3 px ripple. The washes sit a hair off the line (two passes).
- **Painter's line.** A #1b2d5a stroke lands with a 2.5 px blob at the left arm's end, runs under the arm, turns on a
  2.2 px radius at the upright, and goes down the upright's left edge. It tapers from 4.4 to about 2 px and lifts at
  the foot. A second stroke (4.0 → 2.6 px, with a landing blob) runs under the right arm. The line runs 1.2 px inside
  the cobalt's edge; on the edge it read as a drop shadow. It takes the ink filter, as the vine does.
- **Inner square.** The 3 px ruled inner square is gone. The 8 px filete and the grout stay.
- **Corner sprigs: declined.** I drew them as asked: one pale leaf and its comma, pointing to each corner. I tried
  them both diagonal and across the corner. At sheet and phone scale the four marks round the cross read as
  rays, which risk 1 and the culture review rule out. So the field is left plain, as the nameplate's field is.
- **Checked.** At 300% the cross reads as brushed: the wash shows at the edges and the line has weight and landing.
  On the phone render it reads as a small painted tile, not a button.

### C3 · must · save-the-date · a glaze pool behind the "8": fixed
`face()` now takes explicit pools (`{pools, poolClip}`). The big tile has two, both clipped to the glazed field so
none reaches the band:
- a small pool in the field's top-left corner (radii 0.08 and 0.032 of the face, turned −24°);
- one long, thin run along the lower edge, where glaze collects (radii 0.30 and 0.019 of the face, centred at 87.5% of
  the height).

A luminance-stretched crop of `save-the-date.art.png` (236–248) shows nothing light at or near the date: the corner
pool and the bottom run only. The nameplate and the cross tile keep their scattered default pools, which C3 does not
touch.

### C4 · should · wedding · two sizes and a flat hierarchy: fixed
"Saturday, 8 January 2028" is now Crimson Pro SemiBold at **56 px** (`.d56`, line-height 70). This is the ladder's
step and the save-the-date's date size, so the pair shares one date face. The scale reads names 140, date 56,
details 40. On the phone the date now leads the details.

### C5 · should · wedding · tight groups and the bare wall: fixed
The baselines are the reviewer's: blessing 325, parents 1040 and 1092, date 1196, Mass 1256, church 1308, reception
1412. Measured ink on the render:
- **Blessing.** 27 px under the cross tile and 55 px over the hosts, so it hangs from the tile.
- **Between groups.** Parents to date 57 px, church to reception 68 px (both were 42 px). The lines inside a group stay
  15–20 px apart.
- **Bare wall.** The column ends at y 1420, which leaves 280 px of bare wall above the plinth (it was 339). The date's
  ink (1158–1208) stays inside y 600–1300.

### C6 · should · both · the Voronoi crackle: fixed
- **Save-the-date.** No crackle (the `crackle` option is off on `bigTile`).
- **Wedding: `AZ.crackle` rewritten as grown crazing.** It is still on the bottom-left nameplate tile, the slate's
  "one crackled tile".
  - Six primary cracks start on the tile's edges and wander across the whole face: ±0.06 rad and ±0.8 px per 6 px
    step.
  - Up to 190 secondary cracks then start on an existing crack, at about 90° (±14°), and stop where they meet another
    crack (T-joints). Each takes the most open of four starts, so the cells come out mixed in size, and the joints
    are T-joints, not the Voronoi's even Y-joints.
  - The lines are 0.5 px, at 0.15 / 0.125 / 0.10 opacity, over the whole face, with no radial patch.
- **Checked.** At 100% it reads as old glaze, not dirt or a cobweb. It does not show on the phone render.

### C7 · should · both · the plinth reads as digital terracotta: fixed
- **Stone.** It is now the flat #a0533a with its fine tooth. The iron and ochre cloud layers are cut to a third of
  their alpha and offset.
- **Pores.** They are vesicles: irregular 5–7-point polygons, 2–8 px (sizes skewed small), squashed and turned at
  random.
  - About 40–60 per 480 px block (in proportion on the short blocks), 82% of them in three to five loose clusters.
  - They keep clear of the mortar joints and the edges.
  - They are #5a2618, and about a third of the larger ones are filled with ochre #c88a62 (the ochre is the pit's fill,
    not a ring).
- **Removed.** The light lower lips and the loose flecks are gone.
- **Checked.** At 100% it reads as a quiet laterite course. On the phone it is a flat red band with a few dark pits.

### C8 · should · both (website) · the site's text zone: fixed, with zones from a simulation
- **The reviewer's zones do not work.** I rebuilt the site's `names` layout (`artwork.tsx`: the same `z()` sizes,
  space-between groups, Divider, Maps pill and hashtag, and the site's own @fontsource fonts) over each `.art.png`. I
  measured every line's ink against the painted objects. With the CHRISTIAN sample:
  - on the wedding, `{20, 13, 60, 55}` sets the invocation on the cross tile, "Sarah" across the plate's top band and
    "WEDDING" on its bottom band;
  - on the save-the-date, `{18, 30, 64, 50}` puts the names over the top band and the Divider and "SAVE THE DATE" on
    the bottom band.

  Moving y by 1–2% does not clear them.
- **The search.** w 55–64, h 45–62, and y in 0.1% steps, scored on the worst clearance over the samples that will use
  each scene:
  - for the wedding, the CHRISTIAN sample's Wedding, Engagement and Reception, because the main scene serves every
    function except the save-the-date;
  - for the save-the-date, the CHRISTIAN couple and the landing page's `SAVE_THE_DATE_SAMPLE`.
- **Save-the-date: `{"x": 18, "y": 30.6, "w": 64, "h": 56}`.** On both samples the names sit on the glazed field, the
  hosts are above the tile and the details are below it. Every line clears all paint by 6 px or more (22 px or more
  by box).
- **Wedding: `{"x": 22, "y": 20.6, "w": 56, "h": 52}`.** This is the best achievable, not a clean pass.
  - The names land on the plate's field, the invocation is 129 px below the cross tile and the details are below the
    plate.
  - The edges meet, though. The field is 290 px tall and the site's stacked names (114.8 px) need about 266 px of it.
    Their position also moves about 23 px between functions, because a one-line venue shortens the bottom group.
  - So at worst the "S" of "Sarah" (Wedding) or the swash of "Daniel" (Engagement, Reception) touches the inner rule,
    and the invite line's descenders reach the plate's top edge.
  - No zone in the search did better. A shorter zone makes the names smaller but pushes the hosts onto the plate; a
    taller one makes the names too big for the field.
- **Still to do at import.** Run `npm run render:sample -- goan-azulejo` with the CHRISTIAN sample after the central
  import. It needs the dev server and the design in the registry, so I could not run it.

### C9 · should · main film · 33 s: fixed
The film block has `"bars": {"open": 3, "wedding": 3, "close": 2}`. The main film is now **29.7 s** (8 bars at 72 BPM),
and make-film prints no warnings.

### C10 · could · save-the-date · "Save the date" squeezed, bare top: declined
- The reviewer leaves the order to the art director.
- Option 1 reverses the handbook's and the slate's order.
- Option 2 moves the slate's tile and type geometry, and puts the wedding's cross tile on a card the slate keeps
  without a religious mark (the culture review: "the save-the-date carries no invocation, as is usual").
- Neither is cheap or clearly better without the art director. The designer's handover already records the
  bottom-heavy wall.

### C11 · could · wedding · names fill the plate: fixed
The names are Corinthia at **140 px** (was 150), with baselines 742 and 836. Their ink is y 664–892: 33 px of glaze
under the top rule and 28 px over the bottom rule (it was 22 and 25 px). The horizontal joint still crosses the "C".
140 px is above the film's 110 px floor for a script face.

### C12 · could · wedding · the colon in "7:30": fixed
The reception line reads `7<span class="rc">:</span>30`, with `.rc{position:relative;top:-0.08em}`. At 300% the colon
sits centred on the lining figures. Crimson Pro's `case` feature does not exist in the Google build (I tested it: no
effect), hence the shift.

### C13 · could · wedding (Canva) · the names cut by the grout: declined for this round
This is an import-time check, and finishers never use Canva. At import, run `canva-textcheck.cjs` on the wedding card
and look at the separated background under the names at 100%. If the check fails, import a copy rendered with the
grout mask off and note it in `canva.json`.

### C14 · could · main film · the card built three times: declined (central)
The reviewer marks it as a change to the shared `films/_engine`, with nothing for the finisher. I may not edit that
folder.

### C15 · could · save-the-date cut · 16.3 s: declined (central)
This is a change to `cutBars` in the shared `make-film.cjs`. The cut still runs 16.3 s (2 + 2 bars).

### W1 · should · wedding · the groom's parents split mid-name: fixed
The parents now read "*son of*" (italic, baseline 1040) over "Mr. Savio & Mrs. Conceição Menezes" (baseline 1092),
the way the hosts line is set. The words and the two baselines are unchanged, and the card still has twelve lines.
The `.it-run` rule is gone.

### W2 · could · wedding · the crackled tile on the nameplate: declined as written, met through C6
The craft review (C6, a should) asks for crazing over the whole tile face and calls a radial patch a generated look.
A 40 px corner patch is that patch, smaller. The slate also asks for one crackled tile.

The new crazing meets the culture concern another way:
- it is a faint glaze craze of 0.5 px hairlines at 0.10–0.15 opacity;
- it is invisible on the phone render;
- it is on the corner tile (x 174–354), which carries no letter ("& Craig" starts at about x 380).

At 1:1 it reads as old glaze, not as a crack through the names.

### W3 · could · both films · stale contact sheets: fixed
Both `--contact-only` runs were made after the final render, and make-film printed no warnings.
- **Main film (29.7 s).**
  - Frame 0 holds the cross tile, the names and the 56 px date.
  - "*son of*" arrives at 3 s and "Mr. Savio & Mrs. Conceição Menezes" at 4 s.
  - In the card scene the names ink at 12 s with the parents at 12–13 s.
  - The close holds the names and the date.
- **Cut (16.3 s).** Frame 0 holds the names and the tile with "Saturday / 8 / January 2028". The rest arrives at 1, 2
  and 3 s, and the end is held.
- The new cross tile, the 50 px band and the plinth read in every frame.

### Looked at after the fixes
- `out/sheet.png` and `out/sheet-phone.png`, once each.
- Crops:
  - the cross tile at 300%;
  - the nameplate and both text groups at 100%;
  - the colon at 300%;
  - the big tile at 100%, with its corners at 300%;
  - a 236–248 stretch of the save-the-date art;
  - the plinth and the crazed tile at 100%.
- A harness page with the cross tile in three variants (sprigs diagonal, sprigs across the corner, no sprigs), the
  panel, the big tile and the plinth.
- Both contact sheets.
- What I found: the corner sprigs read as rays, and I removed them. The first crazing pass left some cells about 60 px
  across, so the secondaries now take the most open of four starts. Nothing else new.

### Slate issues (text kept as the slate gives it)
- **Groom's parents.** The slate breaks them "son of Mr. Savio & / Mrs. Conceição Menezes", which splits the couple.
  The break was moved under W1; not a word changed.
- **Wedding date.** The slate sets it in SemiBold at 40 px "by y 1160". Under C4 and C5 it is 56 px at baseline 1196
  (ink 1158–1208, still inside y 600–1300).
- **Nameplate names.** The slate sets them at 150 px; they are 140 px under C11.
- **Save-the-date tile type.** The slate sets "Saturday" and "January 2028" in SemiBold, with a navy "8". The must C1
  makes them italic 400, and the "8" cobalt 400.
- **"One 480 px tile".** It is about 40 cm against the wall's 15 cm, 180 px module (C1, P5). The preferred 3 × 3
  panel needs the art director.
- **Carried from the designer's handover:**
  - the request line "at the Nuptial Mass of their daughter" is 37 characters;
  - the save-the-date "ground" #f4f3ee equals the tile glaze;
  - the one-line names measure about 637 px, not 652;
  - brief §3.1 puts "Save the date" before the names, while the handbook and the slate put it after.

Memory: none was available or used.

## Round 2 (7 December 2026): the verifier's V1 and the open coulds

V1, the one should, is fixed as the verifier specified. The four coulds are declined:
- AD-P5 waits for the art director;
- C8-import and C13 are checks to run at import;
- C14–C15 are changes to the central engine.

No slate fact, script line, word, baseline or `design.json` value changed.

Files changed: `designs/20-goan-azulejo/assets/azulejo.js` only (`AZ.crossTile` and two header comments). The outputs that
`render-design.cjs` and the two contact-sheet runs rewrite were also regenerated.

The final render (`render-design.cjs`, with PDFs) has **0 problems and 0 warnings**.

### V1 · should · wedding · the painter's line on the cross tile: fixed
- **Removed.** The two statements that built `line` are gone, and so is the set-up that only they used: `j`, `h`,
  `lineAt`, `Y1`, `X2`, `R`, `xs`, `L1`, `La`, `y2`, `L2`, `Lt`, `along`, `k1`, `k2`, `xr` and `xe`. I also removed the
  `<g fill="#1b2d5a" filter="ink">` group they filled, rather than leave `const line = ''` in an empty group; the output
  is the same. The line was not moved to the other edges (an outline) or to the bars' centres (a rib).
- **Kept.**
  - The cross: 60 × 40 px, 10 px bars, the crossbar a third down, square ends.
  - The pale #7f9bcd underwash, 1–1.5 px proud of the cobalt and set up to 0.7 px off it.
  - The cobalt bars drawn with `AZ.stroke`: the edges wander ±0.4 px, and each bar swells 0.8–1.2 px plus a ±0.3 px
    ripple.
  - The 8 px filete and the grout. There is still no inner square and nothing else in the field.
- **The seed.** Dropping `k1` and `k2` takes two draws from the cross tile's own generator (`Craft.rng(167)`, a mulberry32
  made per call). So only this tile's ±0.8 px wash offset and its two 2% glaze pools moved.
  - The nameplate, the grout-cut names and the save-the-date have their own generators.
  - Proof: the nameplate crop (x 160–920, y 580–972) is pixel-identical to the verifier's `work/D20/verify/plate.png`
    (mean and maximum difference 0).
- **Comments.**
  - The function's header now says the cross is painted in the two washes alone. It says why: along a straight bar, a
    dark line on some edges reads as a cast shadow (a bevelled 3-D cross), and on every edge as an outline.
  - In the file header, the entry reads "two washes (no line)" and the ink filter is "on the vine" only.
- **Checked.**
  - The cross at 1:1 with the blessing, at 3×, and from the 390 px phone render at 3× (nearest).
  - The cross in the film's tiles layer (`cards/wedding/L2-tiles.png`) and in frame 0 of the contact sheet.
  - At every scale it reads as a plain Latin cross painted flat in the nameplate's washes: pale under brushed cobalt, the
    way the plate's cobalt petals are painted. There is no dark edge, no light direction, no bevel and no outline.
  - The pale wash shows only at 3×, as an uneven brush edge, not a glow.
- **C2 still holds.** V1 reverses only the line in C2's step 1. C2's test (a painted tile, not an icon, at 300% and on the
  phone) still passes through the wash pass:
  - the bars' edges and widths still move, and the wash density is mottled;
  - the ruled inner square of round 0 stays gone.

### AD-P5 · could · save-the-date · the 3 × 3 date panel: declined (waits for the art director)
- The finding says "only if the art director approves", and no approval has been given (not in the findings, the
  verifier's notes or the slate).
- The slate's craft system fixes "one 480 px tile".
- It is not cheap either:
  - the panel is 556 px (x 262–818, y 820–1376), so "Siolim, Goa" and "Invitation to follow" move;
  - the date becomes three lines cut by the grout;
  - the save-the-date's site `textZone` {18, 30.6, 64, 56}, found by simulation against the single tile's paint, would
    need to be found again;
  - the cut's frame 0 and the 6.4 band would need checking again.
- For the art director, the finding's recipe stands as written.

### C8-import · could · both (website) · the real site render: declined (import time)
- **Why I cannot run it.** `npm run render:sample -- goan-azulejo` (`scripts/render-sample.mts`) drives the site's own
  renderer against `/preview/<slug>` on the dev server, and it takes the template from `src/lib/templates/registry`.
  "goan-azulejo" is not in `src/` yet (the import is central), so `templateOrDefault` would render the default template
  instead. Registering the design means editing shared files.
- **Why I did not move the zone anyway.** The finding's change (lower the wedding zone's `y` by 0.5–1%) depends on what
  the real render shows. Raising the zone also lifts the site's names toward the plate's top inner rule. That is the
  other edge the round 1 search balanced, so moving it blind could swap one touch for another. The zones stay
  {22, 20.6, 56, 52} and {18, 30.6, 64, 56}.
- **V1 does not touch them.** The cross tile ends at y 270, and the wedding zone starts at y 395 (20.6%).
- **For the importer.** Run it with the CHRISTIAN sample. If the invite line sits on the plate's filete, lower the
  wedding zone's `y` by 0.5–1% and check that the names stay on the glazed field.

### C13 · could · wedding (Canva) · the names cut by the grout: declined (import time)
`canva-textcheck.cjs` checks `wedding.qa.json` against the `design_content` that Canva's read-design returns after the
import. Finishers never use Canva, and the import is central.

For the importer, as the finding says:
- run the check;
- look at the separated background under "Leanne" and "& Craig" at 100%;
- if the check fails, import a copy rendered with the grout mask off and note it in `canva.json`.

### C14–C15 · could · main film and save-the-date cut · the engine: declined (central)
Both are changes to shared code: `films/_engine` for the one-card main film, and `cutBars()` in `films/make-film.cjs`.
A finisher may not edit either, and the finding says "central only". This round's contact sheets show both are still
open:
- the main film still empties the plate and inks the names again at 10 s and 20 s;
- the cut still runs 16.333 s (2 + 2 bars at 72 BPM).

### Render and films
- **Render.** `render-design.cjs`, with PDFs: 0 problems, 0 warnings; no design problems or warnings.
- **Main film.** `make-film.cjs --contact-only`: 29.667 s (open 3, wedding 3, close 2 bars at 72 BPM), `warnings: []`.
  - Frame 0 holds the new cross tile, the names and the 56 px date.
  - The blessing arrives at 1 s, the hosts at 2 s, the request and "son of" at 3 s, the parents at 4 s and the details by
    5 s. In the card scene the names ink at 12 s.
  - The close holds the names and the date.
  - The cross reads the same in every frame.
- **Cut.** `make-film.cjs --cut save-the-date --contact-only`: 16.333 s, `warnings: []`, unchanged (the cut has no cross
  tile).
  - Frame 0 holds the names and the date tile.
  - "Save the date" arrives at 1 s, "Siolim, Goa" at 2 s and "Invitation to follow" at 3 s, and the end is held.

### Looked at in this round
- `out/sheet.png` once.
- The cross crops: 1:1 with the blessing, 3×, and the phone render at 3×.
- The cross in the film's tiles layer and in frame 0.
- Both contact sheets, once each.
- Measured: the nameplate's pixel difference against the verifier's crop (0), and `check.json`.
- No new problem found.

### Slate issues (text kept as the slate gives it)
- Nothing new; the round 1 list above stands. I checked these again:
  - 8 January 2028 is a Saturday;
  - "Our Lady of the Seven Joys, Siolim" is 34 characters;
  - the request lines are 35 and 37 characters, over the handbook's "about 34" (the slate's text, kept);
  - the single 480 px save-the-date tile still breaks the 180 px module (AD-P5).
- The slate's craft system paints "a cobalt wash and a pale wash under a #1b2d5a line". The cross tile now carries the two
  washes alone, as the plate's cobalt petals do, and the line stays on the vine. The slate's own words for the cross ("a
  plain Latin cross", "never a 3D cross") are what V1 enforces, so this is not a slate change.

Memory: none was available or used.

## Art director's rulings (7 December 2026)

All three rulings are applied, and only the save-the-date changes. Two baselines are 4 px off the figures given, inside
the rulings' "about": the "8" and "January 2028" (reasons under AD1). D20 had no "data-date guard" for the ruling to
keep, so I added one (under AD1). The wedding card is unchanged: its render is pixel-identical to the one before the
rulings.

Files changed:
- `designs/20-goan-azulejo/save-the-date.html`: the cross tile, the 3 × 3 panel, the date's three lines, the order and
  the baselines, `data-date` and the guard;
- `designs/20-goan-azulejo/assets/azulejo.js`: `AZ.panel` takes `clear` (no glaze pool behind lettering), `AZ.bigTile`
  is removed, `AZ.weekday` and `AZ.checkDate` are added, and the header lists them;
- `designs/20-goan-azulejo/design.json`: the save-the-date's site `textZone` and the concept's sentence on the
  save-the-date.

The outputs that `render-design.cjs` and the two contact-sheet runs write were regenerated.

No slate fact or script line changed. The save-the-date's seven lines are word for word as before: "Save the date",
"Leanne & Craig", "Saturday", "8", "January 2028", "Siolim, Goa" and "Invitation to follow". 8 January 2028 is a
Saturday, and the guard now checks that on every render.

The final render (`render-design.cjs`, with PDFs) has **0 problems and 0 warnings**.

### AD1 · must · save-the-date · the date on a 3 × 3 panel: applied
- **Before.** `AZ.bigTile` drew one 480 px tile (x 300–780, y 820–1300) with a 50 px painted band. The day, the "8" and
  the month sat in its one field, at baselines 957, 1116 and 1191.
- **After: the panel.** The call is `AZ.panel('t-', {x: 262, y: 820, cols: 3, rows: 3, seed: 163, clear: dateInk})`: the
  verifier's call, plus the `clear` boxes described below. It is 556 × 556 px (x 262–818, y 820–1376): nine of the
  wall's 180 px tiles, with 4 px grout on every edge.
  - The border is the nameplate's, drawn by the same function: the same unit, the four corner tiles drawn separately in
    rotation, and the pale flowers on the joints. So it turns its corners on its corner tiles, as the nameplate's does.
  - The faces are at x 266–446, 450–630 and 634–814, and at y 824–1004, 1008–1188 and 1192–1372. The field inside
    the inner rules is x 303–777, y 861–1335.
- **The "8".** It is Crimson Pro 400 at 200 px in cobalt #2051a3, alone on the centre tile, at **baseline 1156** (the
  ruling says about 1160).
  - At 1160 its ink sat 4 px low on the tile: 35 px of glaze above it and 26 px below.
  - At 1156 it has 31 px above and 30 px below (ink y 1039–1157), and 49 and 50 px to either side (ink x 499–579 on the
    face x 450–630). No joint touches it.
- **"Saturday".** Crimson Pro italic 400 at 56 px, at **baseline 952** as ruled. Its ink is x 445–634, y 914–964.
- **"January 2028".** The same style, at **baseline 1280** (the ruling says about 1284).
  - At 1284 the month sat 4 px lower in its row than the day sits in its own. It had 59 px of glaze above its ink and
    38 px below; the day has 53 and 39.
  - At 1280 it has 55 and 42 px (ink y 1247–1292), so the two lines sit alike in the top and bottom rows.
- **Across the grout.** `AZ.groutCut(date, [[446, 450], [630, 634]], [])` cuts the date at the panel's two vertical
  joints. It is the same function that cuts the names at the nameplate's joints. No horizontal joint (y 1004–1008 and
  1188–1192) crosses the date, so the horizontal list is empty.
  - In "January 2028" (ink x 384–684) the left joint cuts through the first "a". The right joint falls between "20" and
    "28", and clips the left edge of the second "2".
  - "Saturday" is 190 px of ink, 10 px wider than a tile face, so the joints run along its two ends. Each takes 4 px off
    the end: off the left of the "S" and off the tip of the "y". Each leaves a faint 1 px sliver beyond the joint (1 × 3
    and 1 × 6 px), which is how paint carried over a tile's edge looks.
- **For the art director (kept as ruled).** At 56 px the day's ink (190 px) is almost exactly the span from joint to
  joint (188 px). So the joints graze the day's ends; they do not cross it as they cross the names on the nameplate.
  - At 100% and on the phone, it reads as the day set on the top-centre tile, touching the joints. It is not an error,
    but it is a near-tangent.
  - Moving the word sideways only moves the graze to one end, and it takes the stack off its axis. Tracking a lower-case
    italic would be worse.
  - If the joints should cross the day clearly, the day could be set at 64 px (about 217 px of ink, each joint about
    14 px into the word). That breaks the 56 px pair with the month and the slate's ladder (200 / 150 / 56 / 40), so I
    did not do it.
- **The glaze pools (C3 kept).** The panel's tiles draw their pools from the same generator as the nameplate's. In the
  first build, pools landed behind the "8" and next to "Saturday": the glow that C3 removed.
  - `face()` now takes `clear` boxes: the date's ink plus 6 px. It leaves out any pool whose blurred edge (its ellipse
    plus 16 px) would reach a box.
  - Every pool is still drawn from the generator, so every later draw stays where it was. The nameplate passes no boxes,
    and the wedding render is pixel-identical (max difference 0).
  - On the final art, the brightest 12 px cell within 10 px of the date's ink has a luminance of 243.3, against the
    field's median of 242.9. The brightest pool (245.5) is in the bottom-left tile, about 55 px left of the "J".
- **`AZ.bigTile` removed.** No card uses it now. Round 1's `pools` and `poolClip` options on `face()` were used only by
  `bigTile`, and went with it.
- **The data-date guard (new).** D20 had none: the collection's only guard is D19's `Leaf.checkDate`, and nothing in
  `tools/` reads `data-date`. So that the guard the ruling names exists and works:
  - the save-the-date's `#card` carries `data-date="2028-01-08"`, and its three date lines carry `data-part` (weekday,
    numeral, month);
  - `AZ.checkDate()` is D19's guard in this design's terms. It works out the weekday arithmetically, with no Date
    object. It logs a console error, which the renderer reports as a problem, in three cases: the day, the figure or
    "Month Year" disagrees with `data-date`; the date cannot exist; or no line is marked.
  - I tested it in a scratch page. The card passes, and 2028-01-09, "Sunday", "February 2028" and 2028-02-30 each fail.
  - The wedding card has no guard: adding one would change a card the rulings leave alone.
- **The site's text zone, found again.** The old save-the-date zone {18, 30.6, 64, 56} was found against the single
  tile (y 820–1300) and a bare top. I ran round 1's simulation again: the site's `names` layout over
  `save-the-date.art.png`, with the CHRISTIAN couple and the landing page's `SAVE_THE_DATE_SAMPLE`. The painted objects
  are now the cross tile (to y 270), the panel (y 820–1376, glazed field x 303–777, y 861–1335) and the plinth (from
  y 1700).
  - The result is **{"x": 22.5, "y": 28.5, "w": 55, "h": 60}**.
  - CHRISTIAN sample: the top group (invocation, hosts, invite line) is at y 554–752, 68 px above the panel. The names
    are on the panel's field (y 903–1190, x 394–705), 42 px under its top rule and 91 and 72 px inside its side rules.
    The details are at y 1382–1688, 6 px under the panel and 12 px above the plinth.
  - Landing sample: the top group is at 549–752, the names at 931–1216, and the details at 1428–1694, 6 px above the
    plinth.
  - The worst clearance on both samples is 6 px, as in round 1. The zone is set by the bottom group, which has to fit
    in the 324 px between the panel and the plinth.
  - The site's colours still pass over the new paint. The ink #1b2d5a is 11.64:1 on the lime, 12.04 on the glaze and
    8.78 on the grout; the soft #2051a3 is 6.60, 6.83 and 4.98.
  - The rest of the site block is unchanged. The render's measured text zone moved from {18, 28, 63, 49} to
    {18, 23, 63, 58}.
- **Brief 6.4.** The names' ink (y 600–744) and the date's (y 914–1292) are inside y 600–1300. All the text is inside
  x 209–860, y 493–1516.
- **The cut's frame 0** holds the cross tile, the names and the whole date on the panel (see Render and films).

### AD2 · must · save-the-date · "Save the date" first, two lines under the panel: applied
- **"Save the date"**: baseline 780 → **520**, above the names, in its present style (Crimson Pro italic 400, 40 px,
  cobalt #2051a3). Its ink is y 493–520.
- **The names** stay at baseline 684 (ink y 600–744).
- **"Siolim, Goa"**: baseline 1378 → **1456**. **"Invitation to follow"**: 1430 → **1508**.
- **Against the wedding card's rhythm.** I measured the wedding's spacing and kept the ruled baselines; every gap that
  has a match on the wedding is within 10 px of it:
  - "Save the date" at 520 sits where the wedding's last request line sits (520). It has 80 px of wall down to the
    names' ink; the wedding has 70 px from its request line to the nameplate.
  - From the names' ink to the panel there are 76 px, close to the 80 px above the names.
  - From the panel's foot (1376) to the "Siolim, Goa" baseline there are 80 px. The wedding has 78 px from the
    nameplate's foot (962) to its first parents' line (1040).
  - The two lines keep the card's 52 px pitch.

### AD3 · must · save-the-date · the cross tile: applied
- **Added** `AZ.crossTile('t-', {x: 480, y: 150, seed: 167})`, the wedding's call with the same arguments, first in the
  same tiles layer. It is the same 120 px tile, centred (x 480–600, y 150–270). On the two art renders that square is
  pixel-identical to the wedding's (max difference 0).
- **No blessing line** under it. The culture review's "the save-the-date carries no invocation" still holds: the cross
  is a mark, not a line.
- **Balance**, judged on the whole card and on the phone render. Top to bottom:
  - the cross (y 150–270);
  - 223 px of wall;
  - "Save the date" (493–520), the names (600–744) and the panel (820–1376);
  - "Siolim, Goa" and "Invitation to follow" (1429–1516);
  - 184 px of wall, then the laterite (1700).

  The wall above the text is about 40 px taller than the wall below it. I kept it so:
  - it keeps the cross a separate mark, as on the wedding;
  - "Save the date" closer under the cross would read as its caption, in the blessing line's place, which this card is
    not to have;
  - AD1 and AD2 fix the names and the panel.

  On the phone render the card reads cross, heading, names, date and foot, with no crowding and no empty half.

### design.json
- The save-the-date's site `textZone`: {18, 30.6, 64, 56} → {22.5, 28.5, 55, 60} (see AD1).
- The concept's sentence "The save-the-date is the same wall with one large tile carrying the date" now reads "The
  save-the-date is the same wall under the same cross tile, with the date painted across a 3 × 3 panel of the same
  tiles, the joints running through the day and the month."

### Render and films
- **Render.** `render-design.cjs` with PDFs: 0 problems, 0 warnings, and no design problems.
  - The wedding's full and art renders are pixel-identical to those before the rulings.
  - On the save-the-date, the plinth (y 1700–1920) and the wall above the cross (y 0–140) are unchanged.
- **Cut.** `make-film.cjs --cut save-the-date --contact-only`: 16.333 s, `warnings: []`.
  - Frame 0 holds the cross tile, "Leanne & Craig" and the panel with "Saturday", "8" and "January 2028".
  - "Save the date" arrives at 1 s, "Siolim, Goa" at 2 s and "Invitation to follow" at 3 s.
  - Nothing is doubled or cut off, and the cross and the panel never move.
- **Main film.** `make-film.cjs --contact-only`: 29.667 s, `warnings: []`. It is unchanged, because the wedding card is
  unchanged. Frame 0 holds the cross, the names and the date.

### Looked at in this round
- The whole save-the-date and its phone render, once in each round.
- Crops:
  - the panel at 100%, with a 236–248 luminance stretch of its glaze;
  - the date's three lines on their tiles;
  - the top: the cross and "Save the date";
  - the ends of "Saturday" and "January 2028" at the joints, at 500%.
- Both contact sheets, once each.
- Measured: every line's ink, the wedding's pixel difference (0), the cross tile against the wedding's (0),
  `check.json`, and the guard against four wrong dates.
- Found and fixed on the way: the pools behind the date, and the "8" and the month sitting 4 px low.
- Kept: the joints grazing the ends of "Saturday" (see AD1).

### Slate issues (text kept as the slate gives it)
- The slate's concept (first sentence), craft system and save-the-date event note already describe the rulings: the
  3 × 3 panel, the cross tile and "Save the date" first. These parts of the slate still describe the old card:
  - the concept's last sentence: the names before "Save the date", "one 480 px tile (y 820–1300)" and "Crimson Pro
    SemiBold";
  - `fonts.notes`: "Saturday" and "January 2028" "in SemiBold at 56 px". Since round 1's C1 they are italic 400, and
    the "8" is cobalt 400;
  - `cards[1].mood`: "One tile, one date". The card is now nine tiles under the cross tile;
  - `palette.notes`: "the save-the-date tile's glaze" is now the panel's glaze.
- PRODUCTION.md (line 54) lists the save-the-date as "the names, 'Save the date', …". The card now follows AD2, brief
  §3.1 and the slate's event note.
- The ruling's "data-date guard" did not exist in D20; it is now added (see AD1).
- A correction to the carried list: the save-the-date's names measure **652 px** of ink (x 209–860, y 600–744), as the
  slate says. The "about 637 px" carried from the designer's handover is the layout box (638 px), so that item can go.
- Still carried from round 1:
  - the wedding's date is 56 px at baseline 1196 (the slate says 40 px "by y 1160");
  - the nameplate's names are 140 px (the slate says 150);
  - the request line is 37 characters;
  - the save-the-date "ground" #f4f3ee equals the tile glaze.

Memory: none was used.

## Art director's rulings (7 December 2026), round 2

V3 is applied as ruled: the day and the month are now Crimson Pro italic 400 at 64 px, and the panel's joints run through
them. S1, I1 and E1 change nothing in this design's folders:
- S1 is the art director's edit of the slate;
- I1's three checks need the site registry and Canva, at import;
- E1 is central engine code.

Each is recorded below with what it still needs.

Files changed: `designs/20-goan-azulejo/save-the-date.html` only (the `.stack` size, the `.d56` rule and its two spans,
the `dateInk` boxes and the font list). The outputs that `render-design.cjs` and the two contact-sheet runs write were
regenerated.

The wedding card is untouched: its full and art renders are pixel-identical to those before this round (maximum
difference 0). On the save-the-date only the panel changed.

No slate fact or script line changed. The save-the-date's lines are word for word as before: "Save the date",
"Leanne & Craig", "Saturday", "8", "January 2028", "Siolim, Goa" and "Invitation to follow". The date guard passes:
8 January 2028 is a Saturday.

The final render (`render-design.cjs`, with PDFs) has **0 problems and 0 warnings**.

### V3 · should · save-the-date · the day and the month across the joints: applied as ruled
- **The code, before → after.**
  - `.d56{font-size:56px;line-height:70px}` → `.d64{font-size:64px;line-height:80px}`, and the day's and the month's
    spans `d56 it` → `d64 it`.
  - `.stack{font-size:56px}` → `64px`. It moves nothing: the "8" is still ink x 499–579, y 1039–1157. The QA now
    reports the date at 64 px (it said 56).
  - The font list: `'italic 400 56px "Crimson Pro"'` → `'italic 400 64px "Crimson Pro"'`.
  - `dateInk`: `[[439, 908, 640, 970], [493, 1033, 585, 1163], [378, 1241, 690, 1298]]` →
    `[[426, 903, 653, 971], [493, 1033, 585, 1163], [356, 1237, 711, 1299]]`, the new ink plus about 6 px.
  - Kept: the baselines 952, 1156 and 1280; the "8" (Crimson Pro 400, 200 px, cobalt);
    `AZ.groutCut(date, [[446, 450], [630, 634]], [])`; the guard.
- **Measured on the render** (the full render against the text-free art):
  - "Saturday": x 445–634 (190 px), y 914–964 → **x 432–647 (216 px), y 909–966**. 14 px of the word now lies
    beyond the left joint (x 446–450) and 13 px beyond the right one (x 630–634), the ruling's "14 px inside each end".
    - The left joint crosses the "S" three times: its top terminal, its spine and its foot.
    - The right joint crosses the "y" where its two arms meet, above the tail.
  - "January 2028": x 384–684, y 1247–1292 → **x 362–705, y 1242–1294**.
    - The left joint crosses the arch of the "n", between its stems. It used to fall in the gap after the "a".
    - The right joint crosses the top and the foot of the "0", just inside its right side. It used to fall between the
      "0" and the "2".
  - **The glaze round the lettering.** The inner rules are at y 858–860 and 1335–1337, and x 300–302 and 777–779.
    - The day has 48 px of glaze above its ink and 37 px below it, to the grout (before: 53 and 39).
    - The month has 50 px above and 40 px below (before: 55 and 42), and is 59 and 71 px from the side rules.
  - **Brief 6.4.** The date's ink is at y 909–1294, inside y 600–1300, and at x 362–705.
- **Where a joint meets a stroke at a shallow angle**, a 1 px edge of the stroke shows beside the joint:
  - at the "n", a 1 × 2 px point at x 450, y 1273–1274;
  - at the "y", the right joint runs down the stroke for about 12 px and leaves 1 px of it on each side (x 629,
    y 930–939; x 634, y 938–949).

  The nameplate's crossings leave 1 px points of the same kind, beside the joint at x 538–542 in "Leanne" and "Craig".
  - At 4× the "y" reads as the nameplate's "Leanne" does: the stroke goes under the grout and comes out the other side.
  - At 1:1 it is a hairline. On the phone it does not show.

  So I kept the ruled geometry and did not nudge the word.
- **The glaze pools (C3 kept).** The wider month box clears two pools in the bottom row:
  - the bottom-left tile's pool, the brightest in the panel (245.4 against the field's 242.9). At 56 px it sat about
    55 px left of the "J", and the "J" now starts 22 px further left;
  - one of the bottom-right tile's two pools.

  Every pool is still drawn from the generator, so nothing else moved.
  - The text-free art differs from the one before this round only in those two tiles (x 274–812, y 1242–1338), and by
    at most 4 levels.
  - Within 12 px of the date's ink, every 12 px cell of glaze reads 242.9, the field's median.
  - At 1:1 the panel's glaze looks as before. Only a luminance stretch (236–248) shows the change.
- **By eye**, on the whole card and on the phone render.
  - At 56 px, "Saturday" read as boxed into the top-centre tile, its "S" and "y" kissing the joints. The month's
    joints sat in the gaps between letters.
  - At 64 px the day reads as painted across the top row, from the left tile to the right one, the way the names are
    painted across the nameplate. The month is cut through its letters, not between them.
  - The date still reads at a glance on the phone: "Saturday / 8 / January 2028".
  - The hierarchy holds: the names at 150 px, the "8" at 200 px, the day and the month at 64 px, the rest at 40 px.
- **design.json.** The concept keeps ", the joints running through the day and the month": at 64 px it is true. The
  ruling's other branch (cutting the clause) was only for keeping 56 px.
- **The site block.** The card's measured text zone is {18, 23, 63, 58} before and after, and `check.json` is
  identical. The textZone {22.5, 28.5, 55, 60} was fitted against the cross tile, the panel and the plinth. None of them
  moved, so it stands.
- **The ladder.** The save-the-date now sets 200 / 150 / 64 / 40.
  - The wedding is unchanged at 140 / 56 / 40.
  - So the pair no longer shares the 56 px date size that C4 matched. The styles already differed: SemiBold roman on
    the wedding, italic on the save-the-date.
  - The rulings change nothing else on the cards, so the wedding's date stays 56 px, as the verifier assumed. See S1.

### S1 · could · slate: not done here (the art director's)
`art-direction/slate.json` is shared, and a finisher may not edit it; `SLATE.md` is generated from it. For the art
director, with V3 applied, the parts that still describe the old card would read:
- **The concept's last sentence.** The cross tile, then "Save the date" (Crimson Pro italic 400, 40 px, cobalt) above
  "Leanne & Craig" (Corinthia 150 px, 652 px of ink, y 600–744). Then the 3 × 3 panel of 180 px tiles (x 262–818,
  y 820–1376): "Saturday" and "January 2028" in Crimson Pro italic 400 at 64 px, painted across the joints round a cobalt
  "8" (Crimson Pro 400, 200 px) alone on the centre tile. Then "Siolim, Goa" and "Invitation to follow".
  - Today the sentence puts the names before "Save the date", and has "one 480 px tile (y 820–1300)" and "Crimson Pro
    SemiBold".
- **fonts.notes.**
  - "on the save-the-date tile “Saturday” and “January 2028” in SemiBold at 56 px around an “8” at 200 px" → the panel,
    italic 400 at 64 px, the "8" cobalt 400.
  - The ladder "200 / 150 / 56 / 40" → 200 / 150 / 64 / 40 for the save-the-date.
  - The wedding's sizes are off that ladder too. The same notes still say the nameplate's names are 150 px (they are
    140, C11) and "the wedding card’s date in SemiBold at 40 px" (it is 56, C4).
- **cards[1].mood**: "One tile, one date" → nine tiles.
- **palette.notes**: "the save-the-date tile’s glaze" → the panel's glaze.

### I1 · could · both cards · the import checks: not done (import time)
- **The site render.** `npm run render:sample -- goan-azulejo` still cannot run here.
  - "goan-azulejo" is not in `src/lib/templates/registry`: no file under `src/` names it.
  - `scripts/render-sample.mts` takes its template from `templateOrDefault`, so it would render the default template.
    It also needs the dev server on localhost:3000, and it writes to `tmp-render/` at the repository root.
  - Registering the design means editing shared files.

  The wedding's zone stays {22, 20.6, 56, 52}. For the importer: run it with the CHRISTIAN sample. If the invite line
  sits on the plate's filete, lower that zone's `y` by 0.5–1% and check that the names stay on the glazed field.
- **Canva and the grout cut (C13).** `canva-textcheck.cjs` compares a card's `qa.json` with the `design_content` that
  Canva's read-design returns after an import, and finishers never use Canva.
  - For the importer: the save-the-date's date is now cut by the joints through four letters (the "S", the "y", the "n"
    and the "0"), as the wedding's names are.
  - Run the check on both cards, and look at the separated background under the names and the date at 100%.
  - If the check fails, import a copy rendered with the grout mask off and note it in `canva.json`.
- **Crimson Pro in Canva.** This is Canva too, so it is for the importer. Upload the Crimson Pro OFL files to the Brand
  Kit if Canva lacks the font (the slate's fallback is EB Garamond).

### E1 · could · main film and save-the-date cut · the engine: not done (central)
Both are shared code, and the ruling itself leaves nothing for this design's folders:
- `films/_engine`: a one-card main film should not rebuild the card per scene;
- `cutBars()` in `films/make-film.cjs`: a 1-bar close for cuts below 80 BPM.

This round's sheets show both still open. The main film empties the plate and inks the names again at 10 s and 20 s,
and the cut runs 16.333 s (2 + 2 bars at 72 BPM).

### Render and films
- **Render.** `render-design.cjs` with PDFs: 0 problems, 0 warnings, no design problems or warnings.
  - The wedding's full and art renders are pixel-identical to those before this round.
  - On the save-the-date the text changed only inside the panel (x 295–796, y 908–1317), and the art only in the two
    bottom tiles' pools.
  - The QA reports the date element at 64 px, contrast 11.85:1.
- **Cut.** `make-film.cjs --cut save-the-date --contact-only`: 16.333 s, `warnings: []`.
  - Frame 0 holds the cross tile, "Leanne & Craig" and the whole panel, with "Saturday" and "January 2028" cut by the
    joints (checked at 2×).
  - "Save the date" arrives at 1 s, "Siolim, Goa" at 2 s and "Invitation to follow" at 3 s, and the end is held.
  - Nothing is doubled or cut off, and the cross and the panel never move.
- **Main film.** `make-film.cjs --contact-only`: 29.667 s, `warnings: []`. It is unchanged, because the wedding is
  unchanged.
  - Frame 0 holds the cross, the names and the date, and the lines arrive in group order.
  - The close holds the names and the date.

### Looked at in this round
- The save-the-date once, and its phone render once.
- Crops:
  - the panel's top and bottom rows at 1:1, before and after;
  - the four joint crossings at 3×, with an ink map of each;
  - the "y" at 4×, beside the nameplate's crossings ("Leanne" at 1:1 and 4×, "Craig" at 4×);
  - a 236–248 luminance stretch of the panel's glaze, before and after;
  - the cut's frame 0 at 2×.
- Both contact sheets, once each.
- Measured:
  - every line's ink, and every line's words against the slate;
  - the 1 px edges beside the joints, on both cards;
  - the glaze within 12 px of the date;
  - both cards' pixel differences against the renders before this round;
  - `check.json` and the QA.

### Slate issues (text kept as the slate gives it)
- **The save-the-date's type.** `fonts.notes` gives "Saturday" and "January 2028" "in SemiBold at 56 px" and the ladder
  200 / 150 / 56 / 40. They are now italic 400 at 64 px, and the save-the-date's ladder is 200 / 150 / 64 / 40 (S1).
- **The pair's sizes.** Across both cards the sizes are 200 / 150 / 140 / 64 / 56 / 40: four on the save-the-date and
  three on the wedding. "One ladder of four sizes" no longer describes the pair.
- **S1's other three** (the concept's last sentence, `cards[1].mood`, `palette.notes`) are unchanged in the slate and
  still describe the single tile.
- **Still carried:**
  - the wedding's date is 56 px at baseline 1196 (the slate says 40 px "by y 1160");
  - the nameplate's names are 140 px (the slate says 150);
  - the slate breaks the groom's parents "son of Mr. Savio & / Mrs. Conceição Menezes"; the card sets "son of" over the
    whole line (W1);
  - the request line is 37 characters;
  - the save-the-date "ground" #f4f3ee equals the tile glaze.

Memory: none was used (this session's memory holds no notes).

## Art director, site pack trial (7 December 2026)

- **Save-the-date site block: `"backdrop": "soft"`.** In a dry-run import of the eight signed-off designs, the
  save-the-date's text zone {22.5, 28.5, 55, 60} measured a variation of 42 over the 3 × 3 panel's joints, above the
  importer's limit of 38 for `"backdrop": "none"`. With the soft glow (limit 60) the dry run imports it with no warning.
  The card and its renders are unchanged; only the website's own text gets the glow. Check it in the site render at
  the real import.

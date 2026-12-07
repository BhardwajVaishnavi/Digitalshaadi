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

# S04 Nani’s Phulkari: finisher's record

## Round 1 (7 December 2026, UTC)

Inputs: `S04-review-craft.md` (C1-C15) and `S04-review-culture.md` (W1-W3).

Outcome:
- The must (C1) and every should (C2-C10, W1) are fixed.
- Of the coulds, C11 (recorded), C12, C14, W2 and W3 are applied.
- C13 is declined on the culture reviewer's reading and the slate's own words. C15 is a central engine decision.
- Three parts of findings are declined: C6's optional merlot ground, C11's Canva-notes entry (central work), and C2's
  madder mix over the gold floss.
- No slate fact or script line changed. W1 adds one line, built word for word from the slate's `people.bride_parents`.
- Several fixes change the slate's numbers, as the reviewers asked. They are listed for the art director below.
- The renders and the contact sheet are current (see Checks).

Files changed:
- `assets/phulkari.js`: the stitch, the hems, `NP.FLOSS`, the bagh, the gaagar and two panel placements. The
  header and the stroke-family comment now describe all of these.
- `assets/phulkari.css`: the 160 and 32 px sizes, the 24 and 112 px gaps and the head's line box. The unused `.np-120`
  and `.np-air` are removed.
- `assets/jaggo-strip.png`: new. It replaces `assets/jaggo-strip.jpg`, which is deleted.
- All five cards.
- `design.json`: the film's `bpm`, the Jaggo credit, the concept, `print_limit` and the site text zones.
- `S04-design.md`: the stage-2 P24 line.
- Through make-film: `films/04-nanis-phulkari/film.json` and `cards/`.

### Fixed

**C1 (must): the gaagar is darned in floss, as a phulkari motif.** `NP.gaagar` is rewritten. `sangeet.html` still
calls `NP.gaagar(592, 739, {h: 220})`.

- **Belly.** Horizontal brass floats, 6 px thick on a 9 px pitch, counted at the front of the pot. Each row follows the
  belly's ellipse (a circle seen from slightly above, ry = 0.14 rx) and is clipped to the silhouette. The floats are
  38 px long, with 1.5 px picks that climb a third of a float from row to row. That is a counted darn, not a brick
  bond.
- **Neck and foot band.** Vertical floats in the lit brass, so the light changes between them and the belly (AD20).
- **Lip and rim.** The lip is three rows of floats round the roll. The rim is a ring of lit floss, and the mouth is in
  the engrave colour.
- **Engraved bands.** Both are now rows of counted two-float chevrons in the engrave colour #5f3f13.
- **Underlay.** `path.gaagar-body` is brass mixed 38% toward the engrave colour, set 1.2 px inside the outline. It
  shows only in the 3 px valleys, as the ground cloth does between a phulkari's floats.
- **Lamps.** Five dough diyas stand on a 50 px ring on the rim.
  - Three are on the front: x 0 at 1×, and x ±38 at 0.94× (`data-diya` 3-5).
  - Two are behind them at 0.85×, at x ±19 (`data-diya` 1-2). They sit 11 px above the outer front lamps and 13.5 px
    above the centre one, partly hidden by the front flames.
  - Each diya is a darned saucer: bowl, two dough floats, rim and oil.
  - Each flame is four satin floats of kesri (three on the back lamps), laid from the wick to the tip round one cream
    core float. Each flame leans a little, from the card's rng.
- **Tones.** Flat floss tones with the card's tooth (`NP.tooth`, streak 0). No glow, gradient or highlight. No mango
  leaves or coconut, so it still cannot be taken for a kalash (culture review).
- **Film hooks kept.** `g.gaagar` > `path.gaagar-body`, and `g.diya[data-diya="1…5"]` (back to front) >
  `path.flame`, `path.core`. The engine reads none of them today; the flicker is a central decision.
- **Size.** Ink x 488-695, y 488-742 (208 × 255 px), 66 px above the headline's ink.
- **Checked** at 3× and on the phone render. It reads as stitched floss in the same hand as the cloth beside it, and
  the lamps read as a stack round the rim, not candles in a row.

**C2 (should): the stitch has a hand and holds on the phone.** `NP.ST` and `NP.stitchRun`:

- Stitches are 14-22 px with gaps of 8-14 px, from Craft.rng. The thread is 4 px (`NP.LW.thread`).
- Each stitch is a filled thread laid from hole to hole. It is turned ±3-5° off the track, bowed 0.5-1 px, and
  pinched to 2.4 px where it enters the cloth.
- The track is 12 px inside the edge. Its inset wanders ±3 px between knots about 120 px apart, and the corner holes
  stay fixed.
- Each stitch has two or three 1 px ply lines across it, all with the same twist.
- The shadow is the same thread offset by (0.9, 1.2) px at 40%.
- **Madder mix.** Where the stitch crosses ivory floss, its thread is mixed up to 20% toward madder. The mix ramps in
  as the cloth's luminance goes from 0.33 to 0.40.
  - The page cannot read the photographs' pixels, because file:// taints a canvas. So the cloth's luminance under every
    tacked edge's track was measured once from the assets and stored as `NP.FLOSS`, one hex digit every 4 px.
  - The method is in the comment above it. Re-measure if a crop changes.
- **Checked.** On every phone render (0.36) the stitch reads as a dotted line of thread. In 300% crops of every tacked
  edge, the stitches wander off a straight track, their ends are pinched and the gaps are clean.

**C3 (should): the bagh is darned.** `NP.bagh`:

- Floats are 7.5 px thick on the slate's 10 px pitch. Only 2.5 px valleys of the solid #E3A73A ground show between them
  (`path#bagh-ground`, still its own path).
- The diamond is four lozenges, split by the diagonals. The top and bottom lozenges have horizontal floats in #F2C46B;
  the left and right ones have vertical floats in #E6B254. So the light changes between them, and the same valley runs
  along both diagonals.
- There are nine passes in stitching order in `g#bagh-rows`. Each pass holds one row of the top or bottom lozenge
  (`path.h`) and one column of the left or right one (`path.v`). Pass 5 is the square float at the centre. (This round
  put `data-step` on the nine wrapper `g`s; round 2 (V1) moved it onto the paths, as the handbook asks: see Round 2.)
- No per-float shadow or highlight: flat tones and the card's tooth.
- **Checked.** At 4× it reads as floss, not bars. On the phone the two tones read as a darned diamond, not a plain
  rhombus.

**C4 (should): the bagh sits under the text.** `NP.bagh(540, 1550)`. The last text ink is at y 1423 and the
diamond's ink runs y 1503-1596. That leaves 79 px of clear air above it (the review asks 72-80) and 323 px of foot
margin under it.

**C5 (should), C8 (should) and C12 (could): the Anand Karaj card is on the review's plan.** Line boxes measured in the
DOM:

| line | review's plan | now |
|---|---|---|
| ੴ, 56 px, kesri | 380-467 | 380-467 |
| hosts, 32 px italic | 483-560 | 483-560 |
| invitation, 32 px italic | 568-644 | 568-644 |
| Gurleen Kaur, 96 px | 756-852 | 756-852 (112 px of air above) |
| and | 852-900 | 852-900 |
| Harkirat Singh, 96 px | 900-996 | 900-996 |
| son of …, 32 px italic | 1020-1097 | 1020-1097 (24 px under the groom) |
| date | 1209-1257 | 1209-1257 (112 px under the parents) |
| time, venue, address | last ink ≈ 1428 | last ink 1423 |

- **C12.** ੴ's line box starts at y 380. Its ink (y 384-437) has 44 px of clear ground under the band and its shadow,
  and 51 px under the stitch.
- **C8.** The hosts, invitation and parents lines are 32 px (`.np-32`). Names to secondary lines is 96:32 = 3:1, and the
  card has four sizes (96/56/40/32).
- **C5.** The parents lines sit 24 px under the groom (`.np-g24`), and the date 112 px under them (`.np-g112`).
- The names and the date are inside the film's y 600-1300.

**C6 (should): the Reception band has a turned hem.**
- The band's top edge (y 1699) wobbles 0-1 px.
- It carries a 2 px crest of the cloth's own pixels lightened 18%, and a 1 px fold line 5 px in at 12%.
- It casts a contact shadow on the card above: a CSS drop-shadow at 35% and 30%, 1 px blur.
- At 1:1 and on the phone the edge now reads as cloth laid on the card, and the stitch sits on the cloth.
- The optional merlot ground is declined (below).

**C7 (should): the poster headlines are 160 px.**
- ਮਾਈਆਂ, ਮਹਿੰਦੀ and ਜਾਗੋ are set at 160 px (4× the 40 px details), line-height 1.5 (`.np-160`). The column still
  hangs from y 787.
- Ink widths are 428, 371 and 251 px, and the blocks end at y 1422.
- **Maiyan.** The larger headline puts its top bar at y 849-860. So the panel moves 13 px down (y 333-1133, was
  320-1120), and the cloth's madder seam (panel y 516-527) meets the bar again. The date no longer lines up with the
  lower stitch: the larger headline puts it 54 px lower.
- **Mehndi.** The cloth ends 290 px above the headline's ink.
- **Jaggo.** The gaagar ends 66 px above the headline's ink.
- Gurmukhi shaping is checked at 3×: the bindi on ਆਂ, the sihari and tippi in ਮਹਿੰਦੀ, and the hora on ਜਾਗੋ.

**C9 (should): the film is 63.0 s.**
- `"bpm": 84` is in the film block. The bars stay 3/3/3/3/4/3/2 (21). A bar is 2.857 s and a transition 0.893 s.
- make-film gives 63.0 s with no warnings.
- The tempo still needs clearing with the music team, because the pahadi-bansuri preset is written at 76.

**C10 (should): the Jaggo strip ends in the shawl's own hem.**
- New asset `assets/jaggo-strip.png`, 120 × 1890 px: crop (392,24)-(512,1914) of the museum image at 1.0×, levels
  only. Its alpha mask follows the shawl's real hem at both ends; the cloth itself is not retouched.
- It is placed at y 14-1904. The hem runs from y 24.1 to 20.9 at the top (left to right) and from 1899.3 to 1898.6 at
  the bottom, so the shawl's finished edge shows 21-24 px from each trim.
- The stitch follows the hem's slope (`ends` in `NP.PANELS.sangeet`). Those ends keep their own edge, with no wobble,
  crest or fold.
- The credit in `design.json` names the png and the new crop. The old jpg is deleted.

**C11 (could): the print limit is recorded.**
- `design.json` has a new `print_limit`. It says:
  - the Maiyan, Mehndi and Jaggo cloth is shown at 1.0×, 0.86× and 1.0× of the museum images, so those cards are sharp
    to about 1080 px wide (3.6 in at 300 dpi);
  - the two bands hold to 2×;
  - for a larger print, recrop those three wider and show them at 0.5-0.72×, then re-check the seam and the nazar
    break;
  - carry this into the Canva notes at import.
- The stage-2 P24 line in `S04-design.md` is corrected.
- The Canva-notes entry itself is declined (below).

**C14 (could): every on-card cut edge has a thickness.** In `NP.panel`:
- The edge wanders 0-1 px inward, from Craft.rng (the edges' own stream).
- A 1 px turned-hem crest of the cloth's own pixels, lightened 15%, runs along it.
- A 1 px fold line lies 5 px inside, at 12%.
- The cloth casts a soft contact shadow on the card: 25% all round plus 28% offset (1, 1), 1 px blur.
- The Jaggo's two hem ends get no wobble, crest or fold, because the shawl's own hem is the edge there. The contact
  shadow follows the hem.
- Looked at on all five cards at 1:1 and 3×, corners included: it is a shadow, never a glow.

**W1 (should): the Reception names the bride's parents.**
- Under the bride: "daughter of Sardarni Rajwinder Kaur & / Sardar Jaspal Singh Dhillon" (`data-role="parents"`, group
  3). This is the slate's `people.bride_parents`, word for word.
- It is set as the Anand Karaj card's parents line now is: 32 px italic, 24 px under the name. The date follows 112 px
  under it.
- So the formal pair share one plan. The Reception's line boxes match the Anand Karaj card's from y 380 to the address,
  which ends at 1425. That leaves 274 px clear above the band at 1699.
- The card now has 14 lines, the count the slate accepts on the Anand Karaj card. The "Reception" head is kept.
- `site.textZone.h` is raised to 58.
- The reviewer's fix gave the line at 40 px with 96 px above it. This 32 px version follows C8's plan for the formal
  pair.

**W2 (could): ੴ in kesri.** `np-kesri` is added to the invocation. At card size and at 3× it reads as type, the first
line, 51 px under the stitch, and not as part of the thread. Kesri on surmai is 5.7:1, flat ink.

**W3 (could): the contact sheet is current.**
- It was re-made after W1, and again after the last edit: 63 frames, 63.0 s, no warnings.
- The Reception scene brings the parents line in with the names (group 3 in `cards/reception/layers.json`).
- Frame 0 is the Anand Karaj poster, with names and date.

### Declined

**C13 (could): the Maiyan's tan lozenge.**
- The review asks for the crop move only if the culture reviewer agrees. The culture reviewer did not: looking at the
  five crops whole, they read the lozenge as "a patch of differently coloured darning, not a figure".
- The slate's art source keeps it by name ("keeping its odd tan lozenge and the madder seam"). A crop that cuts it would
  undo a slate decision.

**C15 (could): ੴ in the film's frame 0 and held close.**
- The review files this as a central engine decision. The engine builds the poster and close layers, and
  `films/_engine` is outside this stage's files.
- The culture reviewer looked at the contact sheet and found nothing to change: ੴ fades up whole at 1 s and leads the
  Anand Karaj scene.
- Left to the engine.

**C6, the optional merlot ground.**
- The slate gives the Reception ground as #6b1b1a, in its per-function palette.
- The turned hem and the 35% shadow already separate the cloth from the ground at 1:1 and on the phone.
- Recorded for the art director, who can move the colour if they want the hue split as well.

**C11, the Canva notes.** Canva is done centrally after this round. The limit is in `design.json` (`print_limit`),
with the instruction to carry it into the Canva notes at import.

**C2, the madder mix over gold floss.**
- The review asks to mix the kesri toward madder where the stitch crosses ivory or gold floss.
- Measured under the tracks, the gold floss is darker than the kesri: relative luminance 0.13-0.27, against the kesri's
  0.42. So the kesri already holds there by being the lighter thing.
- Mixing it toward madder (0.14) would cut that contrast.
- The mix is applied over ivory floss only (luminance from about 0.4).

### For the art director: departures from the slate, each asked for by a review

| what | slate | now | review |
|---|---|---|---|
| tacking stitch | dashes 9-12, gaps 7-9, 3 px thread, 10-14 px in | 14-22, 8-14, 4 px, 12 px in ±3; madder mix over ivory floss | C2 |
| cloth edge | 1 px contact shadow at 20% | 0-1 px wobble, hem crest, fold line, soft shadow at 25-35% | C14, C6 |
| bagh | nine 3 px #F2C46B rows on a 10 px pitch, each a path | 7.5 px floats on 10 px, two directions and tones; nine passes, each a `g.pass` of two paths sharing one `data-step` (round 2, V1) | C3 |
| gaagar | five diyas with flat teardrop flames | darned in floss; flames of satin floats; three lamps in front, two behind | C1 |
| poster headlines | 120 px | 160 px, line-height 1.5 | C7 |
| formal secondary lines | 40 px | 32 px | C8 |
| ੴ | line box from y 356 (16 px under the band), text ink | from y 380, kesri | C12, W2 |
| air round the names | a name-height (96 px) above and below | 112 px above; parents 24 px under the last name; 112 px before the date | C5, C8 |
| Maiyan panel | y 320-1120 | y 333-1133 (the seam meets the 160 px headline) | C7 |
| Jaggo strip | crop (392,40)-(512,1905), y 27-1892 | crop (392,24)-(512,1914) with an alpha hem, y 14-1904 | C10 |
| Reception | 12 lines | 14 lines (the bride's parents) | W1 |
| film tempo | the preset's 76 bpm | 84 bpm (63.0 s); clear with the music team | C9 |

The Maiyan's madder thread, in place of the slate's #c98a1f (which vanishes on the gold cloth), was raised at stage 2
and is unchanged.

For the central film work: the slate's bagh "stitches itself row by row" from nine darn rows kept as separate paths.
Corrected in round 2 (V1) to the handbook's form: nine passes in stitching order, each pass's `path.h` and `path.v`
sharing one `data-step` from 1 to 9 (pass 5 is a single path), so 17 `path[data-step]` and no `g[data-step]`. The engine
stitches them from `path[data-step]` alone, as it does S03's alpana. (Round 1 put the number on the wrapper `g`s and
asked the engine to animate per group; that request is withdrawn.)

### Checks

- **Render.** `render-design.cjs` with PDFs, after the last edit: 0 problems and 0 warnings on all five cards.
  - The site text zones contain the measured text. Wedding 12/19/76/59 against a measured 16/18/68/59; the ink starts
    at y 384, which is 20%.
  - Reception 10/18/80/58; Maiyan 36/40/57/36; Mehndi 10/40/80/36; Jaggo 17/41/76/36.
  - The Maiyan, Mehndi, Jaggo and Reception renders are byte-identical to the render before the last (comment-only)
    edit.
  - The wedding's differs only inside the band's photograph, mostly by ±1 level (max 6/255); nothing else on the card
    moved. Three fresh renders of the band (y 0-360) from the current files are byte-identical with each other and
    with `out/`.
- **Film.** `make-film.cjs --contact-only` after the last edit: 63.0 s, 21 bars at 84 bpm, warnings `[]`. The contact
  sheet and all five `layers.json` files are byte-identical to the run after W1, which I looked at.
- **Looked at, once per round and then zoomed crops:**
  - the sheet and the phone sheet;
  - the gaagar at 3× and on the phone;
  - the bagh at 4×;
  - the stitch at 300% on every tacked edge and on the phone;
  - the hems and corners on all five cards;
  - ੴ under the band;
  - the Maiyan's seam and headline bar;
  - the Jaggo strip's ends;
  - the three headlines' shaping at 3×.
- **Handbook.**
  - No AI imagery, glow, sparkle, bevel or plastic gradient.
  - Craft.rng only. Images only from `assets/`; the new png is a crop of the CC0 museum image.
  - Every word is live text with a `data-role`, in three families (Alegreya, Alegreya SC, Tiro Gurmukhi).
  - ੴ alone, with no Gurbani and no Guru.

### Slate observations (no card change)

- The slate calls the Anand Karaj card "thirteen lines", but its own list counts fourteen (also noted by both
  reviewers). The card follows the list.
- The departures in the table above need the art director's sign-off. Each is a slate number that the reviews found
  wrong in the render:
  - the stitch read as a coupon's dashed line (the slate's own risk 2);
  - the 3 px bagh floats merged into a plain rhombus;
  - 120 px headlines are under brief §4.3's 4-6×;
  - 40 px secondary lines give 2.4:1 against P11's 3:1;
  - ੴ 16 px under the band pressed against the cloth;
  - the Jaggo crop stopped 2-8 px inside the hem, 27 px short of each trim;
  - 21 bars at 76 bpm ran 69.3 s against §6.3's 45-65 s.

## Round 2 (7 December 2026, UTC)

Input: `S04-verify.md` round 1, findings V1 (must), V2 (must) and V3 (could). My crops and scripts are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S04/fin2/`.

Outcome:
- V1 and V2 are fixed. V3 is applied, with its 40 px clause widened so that the sentence holds on all five cards.
- Nothing is declined.
- No slate fact or script line changed, and no card moved a pixel: all 17 renders are byte-identical to the verifier's.

Files changed:
- `assets/phulkari.js`: `NP.bagh` (three lines) and its two comments.
- `wedding.html`: the comment above `#bagh-diamond`.
- `design.json`: the Mehndi's `site.palette.accent` and one phrase of `concept`.
- `S04-design.md`: the engine-hook bullet in §3, and a pointer from the §1.3 plan to §3.
- This file: the round-1 C3 bullet, the art-director table row and the central-work note, each marked as amended in
  round 2.
- Through make-film: `films/04-nanis-phulkari/` (`cards/`, `film.json`, `beats.json`, `out/contact.png`).

### Fixed

**V1 (must): the bagh's film hook is in the handbook's form.**
- In `NP.bagh`, each `path.h` and `path.v` now carries `data-step="m"` (1-9), including the centre pass's single
  `path.h`. The nine wrappers are `<g class="pass">` and carry no step.
- **In node.** I ran `NP.bagh(540, 1550)` in a VM with `craft.js` and `phulkari.js`:
  - it emits 17 `path[data-step]` and 0 `g[data-step]`;
  - steps 1-4 and 6-9 each have one `path.h` and one `path.v`, and step 5 is one `path.h`;
  - with the hook attributes stripped, the string is identical to round 1's, and every `d` and fill is unchanged.
- **In the live page.** I loaded `wedding.html` in Chromium and waited for `window.ready`:
  - `#bagh-diamond` holds 17 `path[data-step]`, in document order 1h 1v 2h 2v … 9h 9v, never decreasing;
  - there is no `g[data-step]`, and nothing on the card but a path carries `data-step`;
  - nine `g.pass` sit under `g#bagh-rows`, and `path#bagh-ground` is kept;
  - `#bagh-diamond` is a top-level `.layer` in `#card`.
- **The notes now agree.** Each of these says the same thing: nine passes, each pass's `path.h` and `path.v` sharing
  one `data-step` from 1 to 9, pass 5 a single path, 17 `path[data-step]` and no `g[data-step]`.
  - The `phulkari.js` header and the comment above `NP.bagh`.
  - The `wedding.html` comment. It also gives the measured 79 px of air above the diamond, in place of 76 (the last
    text ink ends at y 1423 and the diamond's ink starts at y 1503).
  - `S04-design.md` §3, rewritten as built: centre 540, 1550; floats 7.5 px in two tones. It says it supersedes the
    §1.3 plan, and §1.3 now points to it.
  - The central-work note above, which is corrected. Round 1's request to animate per group is withdrawn.
- The render shows no change (Checks), as expected: the step is an attribute and draws nothing.

**V2 (must): the Mehndi's site accent clears 4.5:1.**
- `design.json` `cards[MEHENDI].site.palette.accent` is now **#e6a94f**, kesri mixed 12% toward the Mehndi's cream ink
  #f2e9d6. It was #e4a03c.
- **Measured** on `mehendi.art.png` inside the declared zone {10, 40, 80, 36}: 4.82:1 against the zone's mean and
  4.62:1 against its lightest 0.5%. It was 4.46 and 4.27.
- All 15 site text colours now pass. The lowest is this accent (4.62 at worst); the next are the Maiyan soft (4.94 mean,
  4.77 worst) and the Reception accent (5.08 mean, 4.91 worst).
- **Looked at.** I set the new colour as 56 and 40 px text on the Mehndi's art, beside the old one. It is still the
  suite's kesri, a shade lighter, and it reads more clearly on the green.
- The card is unchanged. It sets no kesri text on the Mehndi, and its thread stays the slate's #e4a03c.

**V3 (could): the concept says what the type does.**
- In `design.json` `concept`, "Alegreya italic and roman at one size for everything else" now reads "Alegreya italic and
  roman for everything else (32 px for the formal cards’ hosts, invitation and parents; 40 px for every other line, the
  date, time and place among them)".
- One change from the verifier's wording, which named 40 px only for the date, time and place. The function cards'
  guest line and notes, and the "and" between the names, are also 40 px (checked in the cards' classes). So the
  sentence says "every other line", which is true on all five cards.

### Declined

None.

### Checks

- **Render.** `render-design.cjs` with PDFs, 02:55-02:56 UTC: 0 problems, 0 warnings, exit 0.
  - All 17 PNGs are byte-identical to the verifier's 02:42 render: five cards × full, art and phone, and both sheets.
  - The hook moves no pixel, and design.json's site block and concept are not drawn.
- **Film.** `make-film.cjs --contact-only`, run twice (02:57 and 02:59): 63.0 s, 21 bars at 84 bpm, `warnings: []`.
  - The two runs are byte-identical to each other.
  - Against the verifier's 02:46 run, these are byte-identical: the five `layers.json`, `film.json`, `beats.json`, and
    54 of the 55 layer and text images.
  - The one exception is the Jaggo's date text image (`T2-date.png`). It differs by anti-aliasing only: alpha within
    63/255 at glyph edges, coverage −0.09%, and the same centroid to 0.005 px. That moves frames 27-33 of the contact
    sheet by at most 4 levels.
  - It is not this round's edit. Exporting the Jaggo card from a scratch copy gives today's bytes with round 1's
    `phulkari.js` (from git HEAD) and with this round's alike. No shared film tool (`films/_engine`, `make-film.cjs`,
    `tools/export-layers.cjs`) changed in between.
- **Looked at,** once each:
  - the sheet;
  - the bagh at 4× on the card and on the phone render, still darned floss in four lozenges;
  - the contact sheet: frame 0 is the finished poster with names, date and bagh; the bagh is in place through the Anand
    Karaj scene (35-45 s); the close holds the names and the date;
  - the Mehndi accent set as text on its art.
- The design folder holds only the cards, `design.json`, `assets/` and `out/`.

### Slate observations (no card change)

- From round 1, still open: the slate calls the Anand Karaj card "thirteen lines", but its own list counts fourteen
  (thirteen only if the "and" between the names is not a line). The card follows the list.
- For the art director: the slate's Mehndi accent #e4a03c is 4.63:1 on the flat #2d4630 and under 4.5:1 on the textured
  card. So it is not text-grade on that card.
  - The site accent is now #e6a94f.
  - The card keeps #e4a03c for its thread only, as the slate uses it.
- The round-1 departures still need sign-off. Clearing the 84 bpm tempo with the music team is still open.

## Round 3 (7 December 2026, UTC)

Input: `S04-verify.md` round 2, findings V4 (should) and V5 (could). My scripts, simulations and crops are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S04/fin3/`.

Outcome:
- V4 is fixed as proposed: the wedding's site `textZone` is now {12, 20, 76, 54}.
- V5 is applied as worded. I also made one follow-on change in the same sentence (below), so that the type sentence is
  true on all five cards.
- Nothing is declined.
- No slate fact or script line changed. No card moved a pixel: all 17 PNGs, the five `.qa.json` files and `check.json`
  are byte-identical to the verifier's 03:05 render.

Files changed:
- `design.json`: `cards[WEDDING].site.textZone` (`y` 19 → 20, `h` 59 → 54) and the type sentence of `concept`.
- This file (this section).

### Fixed

**V4 (should): the website's text block ends clear of the bagh.**
- `design.json` `cards[WEDDING].site.textZone` is now `{"x": 12, "y": 20, "w": 76, "h": 54}`: x 129.6–950.4, y
  384–1420.8 px. It was {12, 19, 76, 59} (y 364.8–1497.6).
- **Checked in the site's code first.** `src/lib/templates/layouts/artwork.tsx` sets a names card in a box at the
  zone's exact percentages (`data-text-zone`). With backdrop `none`, the content box is `inset: 0`, and the layout uses
  `justifyContent: 'space-between'`.
  - So block c (divider, title, date and time, venue, Maps pill, dress line, hashtag) ends on the zone's bottom edge,
    whatever the content.
  - Every size is `min(w cqw, h cqh)`. In both zones the height term is the smaller, so the site's type scales with the
    zone's height: 54/59, 8.5% smaller.
- **Measured on `wedding.art.png`.**
  - The band and its turned hem end at y 341, and the hem's shadow is gone by y 346.
  - The bagh's top point is at y 1502.
  - Between them, across the full width, no pixel is more than 40 levels off the surmai stock.
  - The new zone is 43 px under the band's last row and 81 px above the bagh. That is the frame of the card's own text,
    whose line boxes run y 380–1428: 39 px under the band and 74 px above the bagh.
- **Simulated.** I set the site's own Sikh sample (`SIKH_SAMPLE` in `src/lib/templates/content.ts`) over the art in
  Chromium, in both zones, and measured each line's ink.
  - The layout used the serif lettering: names in caps at 0.72 scale, "and" in the script face.
  - Every field was filled: invocation, hosts, invitation, both names, "Anand Karaj", date, time, venue with its Maps
    pill, and the hashtag. That is the worst case for the bottom edge.
  - In the old zone, the hashtag's ink ends 9 px above the bagh's point (about 3 CSS px on a 390 px phone). The
    invocation's ink starts 27 px under the band.
  - In the new zone, the hashtag ends 86 px above the bagh and the invocation starts 46 px under the band. No line
    touches the art, with the art mask dilated by 6 px.
  - Sizes at card scale: names 85.8 px (were 93.8), date 41.5 (45.3), hashtag 27 (29.5).
  - **Looked at** both side by side, and at 1:1 crops of the head and the foot. In the old zone the hashtag stands on
    the diamond's point. In the new zone the bagh is again a closing mark under the text, in the card's own rhythm.
- **Contrast, re-measured inside the new zone** on the fresh render, against the zone's mean luminance and then its
  lightest 0.5%:
  - ink #f3ead7: 10.26:1 (9.78);
  - soft #cdbfa6: 6.78 (6.46);
  - accent #e4a03c: 5.49 (5.23).

  Even against the zone's single lightest pixel, the accent is 4.85:1.
- **The importer takes the zone as set.** `tools/make-site-pack.cjs`, run into scratch, reports "text zone set by
  design.json: 76x54% at 12,20", with no widening. 76 × 54 clears the 55 × 45 minimum for a names card.
- No card pixel changes, and the film does not read `textZone` (see Checks).

**V5 (could): the concept names every use of the small-caps cut.**
- The phrase now reads "Alegreya in its true small-caps cut for the names, the Reception’s head and the Milni and
  Anand Karaj labels, Alegreya italic and roman for everything else", as worded. The parenthesis after it is unchanged.
- **Checked in the source.** The cut is set only through three classes in `assets/phulkari.css`:
  - `.np-hero`: the names, on the wedding and the Reception;
  - `.np-head`: “Reception”, Alegreya SC 500 at 56 px;
  - `.np-lab`: “Milni” and “Anand Karaj” in the wedding's time line, Alegreya SC 400 at 40 px.

  No card or script sets the cut anywhere else. The parenthesis holds: every italic or roman line is 32 or 40 px.
- **One follow-on in the same sentence.**
  - Its last clause said "Tiro Gurmukhi for ੴ and the function names". Once the sentence names the Reception's head as
    small caps, that clause contradicts it. The Anand Karaj card sets no Gurmukhi function name either.
  - It now reads "Tiro Gurmukhi for ੴ and the Maiyan, Mehndi and Jaggo headlines", which is what the cards do (the three
    Gurmukhi headlines at 160 px).
  - No other word of the concept changed.

### Declined

None.

### Checks

- **Render.** `render-design.cjs` with PDFs, 03:28:54–03:29:25 UTC: 0 problems, 0 warnings, exit 0.
  - These files are byte-identical (sha1) to the verifier's 03:05 render: all 17 PNGs (five cards × full, art and
    phone, and both sheets), the five `.qa.json` files and `check.json`. Only the PDFs were rewritten.
  - **Looked at** the sheet once. The set is as the verifier passed it. It also shows what V5 now says: “Reception” is
    the small-caps head, and “Milni” and “Anand Karaj” are small-caps labels in the wedding's time line.
- **Film.** Not re-run, because this round changes nothing the film reads.
  - `make-film.cjs` reads design.json's `film` block and each card's `file` and `function`. Its warnings come from the
    film block alone.
  - The engine (`films/_engine/invite.js`) reads only the exported layers.
  - Nothing in the film reads `site`, `textZone` or `concept`.
  - Against git HEAD, which holds round 2, this round's diff is the concept line and the zone's `y` and `h`. No card,
    asset, film-block, `file` or `function` line changed.
  - So the verifier's round-2 contact sheet is current: 03:09:57 UTC, 63.0 s, 21 bars at 84 bpm, timeline
    3/3/3/3/4/3/2, `warnings: []`. It is newer than every card and asset (the newest is `wedding.html`, 02:53:38).
- The design folder holds only the cards, `design.json`, `assets/` and `out/`. `git status` shows `design.json` alone as
  modified.

### Slate observations (no card change)

- The weekdays are right, recomputed: Thursday 18, Friday 19, Saturday 20, Sunday 21 and Monday 22 November 2027.
- Still open from round 1: the slate calls the Anand Karaj card "thirteen lines", but its own list counts fourteen. It
  is thirteen only if the "and" between the names is not counted. The card follows the list.
- Unchanged for the art director:
  - the slate's Mehndi accent #e4a03c is not text-grade on the textured green, and the site accent stays #e6a94f;
  - the round-1 departures still need sign-off;
  - clearing the 84 bpm tempo with the music team is still open.

## Art director, after the round 3 verify (7 December 2026)

- **V6 applied.** design.json's concept now says the documented textile is shown "at native size or smaller, never
  enlarged" (three of the five crops are reduced: the Anand Karaj band 0.5×, the Reception band 0.49×, the Mehndi
  panel 0.86×). Text only; no card pixel moves.

# S05 Bidri Inlay: finisher's record

## Round 1 (7 December 2026, UTC)

Inputs: `S05-review-craft.md` (C1-C8) and `S05-review-culture.md` (W1, W2).

Outcome:
- Every should is fixed: C1, C2, C3, C4 and W2.
- The coulds C5, C6, C7 and C8 are applied.
- W1 is a change to the central film engine. Nothing in the cards can fix it, so it is reported below to the central film
  team.
- Nothing is declined.
- The five renders, the two new patina alternates and the film contact sheet are current (see Checks).
- C2 departs from the slate's type ladder and needs art-direction sign-off (see "For the art director").

Files changed:
- `assets/bidri.js`:
  - the ground and metal grain;
  - the formal star and frame;
  - `BD.LW.cut`, `BD.lineW` and `BD.rosetteRc`;
  - the channels and metal groups in `BD.rosette` and `BD.cartouche`;
  - the new `BD.divider`;
  - `BD.FN` and the `--display` fallback in `BD.card`;
  - the header comments.
- `assets/bidri.css`: the new `.sm`, the `:root` `--display` and the header comment.
- `wedding.html` and `reception.html`: C1, C2 and C5.
- `haldi.html` and `sangeet.html`: C3.
- `design.json`:
  - the site `accent` on the WEDDING, MEHENDI and RECEPTION entries;
  - the concept's type-ladder sentence.
- New pages: `wedding-patina.html` and `reception-patina.html` (W2).
- `S05-design.md` §9: one handover line for the patina alternates.

`mehendi.html` is unchanged. It changes only through the shared script and style sheet. Every word on every card is as
before.

### Fixed

**C1 (should): the date, a divider, the time and the venue read as one block.**

What was there: on the Nikah, the date's ink ended at y 1291 and the time's ink began at y 1430, a hole of 138 px.

The fix:
- The time and the venue move up to `top` 1358.2 and 1406.2 (from 1424 and 1472). They sit higher than the review's
  1364/1412 because C2 lifts the whole block.
- A divider sits between the date and the time:
  - The markup is `<div class="tx" data-role="divider" data-group="4" style="top:1310px">`.
  - `BD.card` fills it with the new `BD.divider()`, an inline 132 × 24 SVG.
- How the divider is drawn:
  - A rule in the card's metal, 120 px end to end (measured ink x 480-600), with round caps.
  - At its centre, the frame's side-node lozenge (20 × 15), with 1.5 px between its points and the rule.
  - Both sit on an incised channel 1.5 px wide, darker than the ground.
  - Both take the metal grain and the 0.4 / −0.3 px plate offset, so the divider is inlaid like the rest of the metal,
    not printed.
- The rule is 3.2 px, the suite's wire, not 3 px. This keeps the suite's single set of stroke widths (6 / 3.2 / 1.5 px);
  the 0.2 px difference does not show.

Measured on the Nikah (full.png minus art.png):

| What | Ink, y |
|---|---|
| Date ends | 1285 |
| Divider | 1314-1328 |
| Time begins | 1364 |

- That leaves 28 px of clear ground above the divider and 35 px below it.
- The divider's centre (y 1321) is 44 px under the date's baseline (y ≈ 1277) and 43 px over the time's cap line, so it
  sits optically centred.
- The 138 px hole is now a 78 px space with the divider in it.

Inside the cartouche, whose inner wire runs at y 610-612 above and y 1561-1563 below:
- The Nikah's head margin is 54 px and its foot margin 112 px; the review expected about 53 and 107.
- The block cannot drop further because the date must end above y 1300.

On the Walima (with C2, for one system):
- The same divider sits at `top` 1245.4 (ink y 1249-1264), centred the same way: 43.5 px from the date's baseline and
  44.5 px from the time's cap line.
- Its head and foot margins are 44 and 54 px.

In the film:
- The engine gives the role `divider` its rule reveal, drawn out from the centre.
- It is listed in `OPEN_DETAILS`.
- On the contact sheet it is drawn by 4 s in the open scene, by 37 s on the Nikah and by 48 s on the Walima.

**C2 (should): the names given air. The small print is at 34 px, the slate's 300 px star is used, and the cartouche
starts at y 574 (Nikah and Walima).**

The changes:
- `bidri.css` gains `.sm { font-size: 34px; }`.
- The hosts, invitation and parents are now `tx it sm` on both formal cards: Amiri italic at 34 px, line-height 1.2.
- `BD.STAR_FORMAL = { cx: 540, cy: 400, R: 150 }`. This is the slate's 300 px star (it was R 160), with its tips at
  y 250-550.
- `BD.FRAME_FORMAL.top` moves from 584 to 574. The text still starts 16 px below the frame's inner wire (at y 629.2),
  as the slate's craft system asks.

Nikah tops, in px:

| Line | Top |
|---|---|
| Bismillah | 152 |
| دعوتِ نکاح | 629.2 |
| Hosts | 751.6 |
| Invitation | 841.2 |
| Names | 967.6 |
| Parents | 1105.6 |
| Date | 1195.2 |
| Divider | 1310 |
| Time | 1358.2 |
| Venue | 1406.2 |

Results on the Nikah:
- The names' ink is y 979-1052 (it was 990-1063).
- There are 61 px of clear ground above the names and 58 px below; the review asked for about 60, against 33 and 40
  before.
- The date ends at y 1285.

The Walima follows the same grid down to the names:
- The names' ink is y 991-1064 (it was 1021-1094), with 73 px clear above and 71 px below.
- The date ends at y 1221.
- Its time, Urdu time and venue now hang after the divider instead of standing on the cartouche's foot.

What did not change:
- The names stay at 100 px and the Urdu at 52 px.
- The date, time and venue stay at 40 px, the film's floor.
- The names now stand at 100 : 34, about 2.9:1, against the lines around them; before, they stood at 2.5:1.
- On the phone (390 px wide), the 34 px lines are 12.3 px. They read cleanly at 200%.

This departs from the slate's ladder. It is recorded under "For the art director". `design.json`'s concept and
`bidri.css`'s header now describe the four sizes (100 / 52 / 40 / 34).

**C3 (should): MANJHA clears "of our daughter" (Manjha, and the Dholki to keep one grid).**

On both poster cards, in `top` px:

| Line | Before | After |
|---|---|---|
| Invitation | 645.8 | 637.8 |
| Title | 701.8 | 693.8 |
| Connective | 829.8 | 837.8 |
| Areeba | 877.8 | 885.8 |
| Date | 1024.2 | 1032.2 |
| Time | 1072.2 | 1080.2 |
| Venue | 1204.2 | 1212.2 |
| Address | 1252.2 | 1260.2 |
| Note | 1384.2 | 1392.2 |

- The invitation and the title move up 8 px.
- The connective, Areeba and every line below them move down 8 px.
- Moving the lower lines too keeps the gaps between the groups as they were (96-102 px of ink).
- The block keeps its centre: ink y 645-1435, centre y 1040, as before (653-1427).

Results:
- The J's tail ends at y 821 and "of our daughter" begins at y 845, a clearance of 23 px (it was 7 px).
- On the Dholki, the title clears the connective by 48 px.
- Checked at 1:1 on both cards.

**C4 (should): a polished ground, where the grain is felt rather than seen (all five).**

In `BD.ground`, the colour matrices change as follows:

| Matrix | Before | After |
|---|---|---|
| lite | `0 0 0 0.2 -0.075` | `0 0 0 0.07 -0.02625` |
| dark | `0 0 0 0.22 -0.085` | `0 0 0 0.077 -0.02975` |
| mottle | `0 0 0 0.05 -0.02` | `0 0 0 0.02 -0.008` |

- The lite and dark matrices are both scaled by 0.35, keeping their thresholds.
- The mottle uses the review's second option.
- The metal grain is halved: the `BD.defs` default strength goes from 0.07 to 0.035.

Why 0.35 rather than the review's 0.4:
- With the polishing swirl in place, 0.4 measured a fine sd of 2.02-2.09, over the target of 2.
- 0.35 measures 1.71-1.85.
- The mottle is kept at 0.4 of its old strength, not dropped, so the alloy keeps a slow variation of 2-3 grey levels
  across the card.

Measured on the final art.png renders. The method is the reviewer's: the sd of (pixel − 12 px blur) on empty ground,
under the cartouche and inside it.

| Card | Fine sd (grey levels) |
|---|---|
| Nikah | 1.83-1.85 |
| Manjha | 1.83 |
| Mehndi | 1.71-1.73 |
| Dholki | 1.82 |
| Walima | 1.81-1.83 |
| Both patina pages | 1.74 |

- Specks more than 8 levels above their surroundings: 0.00-0.01% of pixels (7% before).
- The reviewer measured the pilot's dark grounds at 1.5-1.6.
- On the sheets, measured over a 40 px square at the star's centre with a 6 px blur: the Walima's silver is 1.47, its
  patina twin's 1.35 and the Dholki's copper 1.01. None has a dark speck.
- At 1:1 beside type, the ground reads as matt polished alloy, not sandy stock.

**C5 (could): the Bismillah inside the safe top line.**
- `top` moves from 144 to 152 on the Nikah and the Walima, and so on both patina pages.
- The ink is now y 144-231. The shadda and dagger alef over لّٰ sit on the film's safe line at y 144, not 8 px above
  it.
- 19 px of ground is left above the star's top tip (y 250).
- Checked at 200%: every haraka is whole.

**C6 (could): the names in the ink, and silver kept for the inlay.**

The change in code:
- `BD.FN` no longer gives a `display` colour, except on the Manjha.
- `BD.card` sets `--display` to `c.display || c.ink`.

What each card now uses for the names, titles and Urdu headlines:

| Card | `--display` |
|---|---|
| Nikah | ink #ece8e0 |
| Mehndi | ink #ece8e0 |
| Dholki | ink #f1e4d8, as before |
| Walima | ink #f2eee6 |
| Manjha | brass #c9a45c |

The names in the QA:

| Card | Now (ink) | Before (silver) |
|---|---|---|
| Nikah | 13.3:1 | 10.4:1 |
| Walima | 12.9:1 | 9.5:1 |
| Mehndi | 9.9:1 | 7.8:1 |

- Silver and copper are now the inlay only: the star, the frame and the divider. The metal now appears on two elements
  (P10).
- `design.json`: the site palettes' `accent` is now the card's ink on WEDDING, MEHENDI and RECEPTION, as the Dholki's
  already was. STUDIO.md defines `accent` as a site text colour, so the website draws the names the way the card does.
  `soft` stays silver.

Why the ink and not the review's other option (lifting the silver to #e2e5ea):
- #e2e5ea is not a slate colour.
- It would put a fourth near-white beside the ground, the ink and the inlay.
- The slate lets the silver set the names ("may set the names") but does not ask for it.

Before applying this, I compared the two at 1:1 on the Nikah and the Mehndi. In ink, the names become the brightest
thing on the card and the hierarchy reads at once.

The Manjha keeps its brass title (6.9:1) for three reasons:
- The brass is the haldi's colour and that card's one variable.
- Its hue separates it from the cream ink.
- The review flagged only the silver cards.

**C7 (could): the Walima's cut-back lines at 4.8 px.**
- New value `BD.LW.cut = 4.8`.
- `BD.lineW(technique)` gives 4.8 px on the negative and the 3.2 px wire everywhere else.
- `BD.rosette` uses it for the negative's cut lines.
- `BD.rosetteRc` puts half of it into the tip offset, so the 3 px silver rim at the twelve tips is kept.
- The jitter stream is unchanged, so the smith's variation and the wire break stay where they were.
- On the phone the cut lines read at about 1.7 px, and the Walima's star reads as interlace cut into one silver sheet.
  Checked at 300% on the card and on the phone render.

**C8 (could): the channels and the metal in their own groups (P24, a foil plate).**

Every metal piece is now two sibling groups:
- `<prefix>channels` holds the incised channels, the darkened ground, and nothing else.
- `<prefix>metal` holds the metal alone, with its grain filter and plate offset.

The groups on each page:
- `fr-channels` and `fr-metal` in `#frame`;
- `st-channels` and `st-metal` in `#star`;
- `dv0-channels` and `dv0-metal` in each divider.

Checks:
- In the DOM of all seven pages, each channels group holds only the channel colour and each metal group only the metal.
- The look is unchanged at 300%.
- On the Walima's negative, the channel under the sheet is now a ring along the cut lines only, so those lines show the
  true ground.

I used groups inside the existing layers, the review's first option, rather than a new `.layer`. A new layer would add
an export layer to the film for no visible gain.

**W2 (should): the no-black alternates, rendered and handed over.**

The two pages:
- `wedding-patina.html`, titled "Bidri Inlay · Nikah (patina)":
  `window.ready = BD.card({ fn: 'wedding', ground: BD.PATINA });`
- `reception-patina.html`, titled "Bidri Inlay · Dawat-e-Walima (patina)":
  `window.ready = BD.card({ fn: 'reception', ground: BD.PATINA, ink: '#ece8e0' });`

`diff` against the two cards shows only the `<title>` and the script line with its comment. Every word is identical.

The Walima's alternate takes ink #ece8e0, not the Walima's own #f2eee6:
- The slate names this ink for the variant of both cards: "on the Mehndi's green patina #173a2e (ink #ece8e0 10.2:1,
  silver inlay)".
- The review's one-line fix would have kept #f2eee6.
- The difference is a hair of warmth.
- `--display` follows the ink (C6), so the names match.

Rendered each page with `render-card.cjs … --out designs/05-bidri-inlay/out`. Results:
- 0 problems on each. There are 4 and 3 warnings, all "text boxes overlap" from the fonts' content areas, as on the main
  cards.
- Every text line measures 9.9-10.0:1; the slate gives 10.2:1.
- The silver inlay on #173a2e is 7.8:1. No word is set in silver now.
- The ground's fine sd is 1.74.

What I looked at:
- Both cards at 35%.
- Their stars and a frame corner at 200%.

What I saw:
- The incised channels read darker than the green.
- The wire's over-and-under gaps are clean.
- The Walima's sheet reads with its interlace cut back to the green.
- The chamfer, the node, the vine and the rules are crisp.

Both pages are kept out of `design.json` `cards`. The handover is below and in `S05-design.md` §9.

### Central: W1 (could), reported to the central film team

**W1: the arch transition cuts the outgoing Bismillah for one frame at each of three exits.**

The frames, at 30 fps:
- frame 249 (8.300 s), the open poster into the Dholki;
- frame 1363 (45.433 s), the Nikah into the Walima;
- frame 1621 (54.033 s), the Walima into the close.

This is a change to the central engine; nothing in the S05 cards can fix it.

Where: `films/_engine/invite.js`, in the arch branch of `transition()` (lines 432-463) and in `seek()` (lines 493-497).

The fix:
- In `seek()`, pass `p` to `drawCard` for the outgoing scene.
- In `drawText`, multiply the alpha of role `invocation` only by `max(0, 1 − p / 0.6)`.
- The Bismillah has then faded out before the arch's edge reaches its ink.

Notes for the film team:
- This round moved the Bismillah 8 px down (C5). By the reviewer's formulas the arch now first reaches its ink at
  p ≈ 0.683 (it was 0.685), so a fade that is gone by p = 0.6 still clears it.
- The timeline is unchanged (63.0 s, the same scene boundaries), so the frames to check after the change are still 249,
  1363 and 1621, and the frames either side.

Also still open for the central pass, from the craft review:
- `films/05-bidri-inlay/cards/*/L1-construction.png` still exports fully transparent (alpha max 0, checked again this
  round).
- The cause: the card CSS hides `[data-film-only]`, as PRODUCTION.md prescribes.
- What is needed: export-layers must un-hide that layer when it exports it.

### Declined

None. W1 is not for the finisher: it is reported to the central film team above.

### Checks

Renders:
- `render-design.cjs` (with PDFs): 0 problems and 0 design problems.
- There are 19 warnings (22 before). All are "text boxes overlap" from the content areas of Amiri and Noto Nastaliq
  Urdu; no glyphs touch.
- `render-card.cjs` on each patina page: 0 problems.
- The PDFs embed only Amiri (Regular, Italic, Bold), Marcellus and Noto Nastaliq Urdu.

QA contrast (every text line):

| Card | Contrast |
|---|---|
| Nikah | 13.3:1 |
| Manjha ink | 13.1:1 |
| Manjha brass title and name | 6.9:1 |
| Mehndi | 9.9-10.0:1 |
| Dholki | 12.8:1 |
| Walima | 12.8-12.9:1 |
| Both patina pages | 9.9-10.0:1 |

Measured every line's ink (full.png minus art.png):
- Every line's ink is centred on x 540 within 2.5 px, except the names line. Its letters measure 4 px left of the axis,
  though its box is centred.
- Names and dates are inside y 600-1300 on both formal cards.
- The Bismillah's top is on y 144.

Looked at:
- The sheet, once.
- At 1:1: the Nikah and Walima blocks, the three rosettes (wire, sheet, negative), the ground beside type, the Manjha
  and Dholki title blocks, and the C6 comparisons on the Nikah and the Mehndi.
- At 200%: the Bismillah over the star's tip, and the 34 px lines on the phone.
- At 300%: both dividers, the Walima's negative (card and phone) and a frame corner.
- The patina pair, at 35% and 200%.

`make-film.cjs --contact-only`:
- 63.0 s, 21 bars at 84 bpm, 63 frames, no warnings.
- The Nikah and the Walima each export 10 text layers. On the Nikah the divider is `T7-divider.png`.
- Frame 0 is the poster, with the names and the date in the cartouche.
- The dividers draw (from 4 s, 37 s and 48 s).
- The names in ink hold on every scene.
- The close (54.3-63 s) shows the names and the date.
- The arch transitions run as before.

### For the art director (slate points; the slate's text is unchanged)

1. **The type ladder (C2, sign-off needed).** The slate says "One ladder of three sizes: 100 / 52 / 40 px", "Everything
   else at 40 px" and, for the Nikah, "the type never shrinks".
   - The hosts, invitation and parents are now 34 px on the two formal cards and their patina alternates.
   - The suite therefore has four sizes, which brief §4.3 allows ("three or four", with 30-36 px for secondary lines).
   - The slate's thirteen Nikah lines at 100/52/40 cannot give the names real air inside y 600-1300. The craft
     reviewer reached the same conclusion.
2. **The 300 px star when the date did not slip.** The slate allows 300 px only "if the date slips". The date ended at
   y 1291, but C2 takes the 300 px star anyway to give the names air.
   - The star is now centred at y 400 with its tips at y 250-550.
   - The cartouche starts at y 574, not the slate's 584.
3. **The Bismillah's line.** The slate puts it "on the line y 144-224". Its box is now 152-232 and its ink 144-231
   (C5), so the harakat stay inside the film's safe line at y 144.
4. **A divider on both formal cards (C1).** It is a metal element, not a line of text: no word changed. The slate's
   line lists do not include it.
   - It has `data-role` "divider" for the film.
   - On the Walima, the time, the Urdu time and the venue now hang after the date instead of standing on the
     cartouche's foot.
5. **Names in the ink (C6).** The slate's palette note lets the silver "set the names". It now sets none.
   - Silver is the inlay only on the Nikah, the Mehndi and the Walima.
   - The moods ("silver on black", "silver vines") describe the inlay, which is unchanged.
6. **The Walima's patina ink.** The slate gives #ece8e0 for the patina variant of both formal cards, while the Walima's
   own ink is #f2eee6. The alternate follows the slate.
7. **The grain.** The slate asks for "4% oxide grain". The fine grain now measures an sd of 1.7-1.85 grey levels, which
   is 3-6% of the ground's mean luminance; before, it was 4.9, or 13.6%. The swirl is unchanged.
   - This is closer to the slate than before. I report it only because the slate's percentage has no stated method.

### Handover

**The no-black alternates (W2), for the Canva import:**
- The pages:
  - `designs/05-bidri-inlay/wedding-patina.html` ("Bidri Inlay · Nikah (patina)");
  - `designs/05-bidri-inlay/reception-patina.html` ("Bidri Inlay · Dawat-e-Walima (patina)").
- Their renders in `out/`: `*.full.png`, `*.art.png`, `*.phone.png`, `*.pdf` and `*.qa.json`.
- Import them to Canva beside the Nikah and the Walima, and list them in `canva.json` once imported.
- They are not in `design.json` `cards`, so the site pack and the film do not carry them.

**The foil plate (P24):**
- In `#frame`, `#star` and each divider, the `*-metal` groups (`fr-metal`, `st-metal`, `dv0-metal`) are the plate.
- The `*-channels` groups are the incised ground and are never foiled.
- If the cards are foiled, foil only the star and the 6 px rule (review C8).

**The type system:**
- The formal cards use 100 / 52 / 40 / 34 px, pending the sign-off above.
- The poster cards are unchanged (120 / 52 / 40).

## Art director's ruling after the collection critique (7 December 2026)

The range critic found that the Dholki and the Walima still printed "From 8 at night", the calque the art director
had ruled out on S10 for an 8 pm start. Both cards (and the Walima's patina alternate) now read "From 8 in the evening";
the Urdu line under the Walima's, بوقت آٹھ بجے شب, stays as it is. Re-rendered with render-card: 0 problems on all
three; the new line is 40 px, 356 px wide, centred (x 362), contrast 12.8:1 (Dholki), 12.9:1 (Walima), 9.9:1 (patina).
The Canva designs of the Dholki and the Walima were imported before this change: canva.json records the retype under
fix_in_canva. The critic's other S05 point (the Walima reads as the Nikah at chat size; a solid silver band in the
frame would separate them) is a craft change that no verifier could check this session, so it is left for the next
pass and listed in the delivery notes.

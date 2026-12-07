# D18 Godhuli Bela: finisher's record

## Round 1 (run of 6 December 2026): the craft review (C1–C9) and the culture review (W1)

All four shoulds (C1–C4) were applied. Of the coulds, C5, C7, C8 and W1 were applied; C6 and C9 were declined, each
on the reviewer's own fallback (below).

**No slate fact or script line changed.** Every name, parents line, date and weekday, time, venue, city and the three
Devanagari lines are character for character as before, so the culture review's code-point table still holds. What
changed are layout values the slate's concept also states (sizes, one colour, the save-the-date's herd position, the
border crop). Each comes from a finding and is listed under "For the art director".

Files changed:

- `designs/18-godhuli-bela/wedding.html`, `save-the-date.html`, `design.json`;
- `assets/vine-met-65576.webp` (re-cropped, C7);
- `assets/godhuli.js` (the palette entry `GB.P.ochre` only; it draws nothing with it);
- the contact-sheet runs in `films/18-godhuli-bela/` and `films/18-godhuli-bela-save-the-date/`.

Scratch (outside the repository), in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/`:

- `fin_border.py`: the designer's `border.py` with the top at y 285;
- `fin_edges.py` and `fin_edges2.py`: the C9 window test;
- `fin_vine_probe*.py`: the rule measurements for C7;
- `fin/`: crops, `inkrows.cjs`, `colgaps.cjs`, `crops.cjs`, and the old strip as `vine-met-65576.before.webp`.

**Check.** `render-design.cjs`: 0 problems. The same 6 warnings as before: overlapping text boxes from Vesper Libre's
1.9 em content box. No ink touches; the tightest ink gap is 15 px. Both films: 0 warnings.

### Final positions (ink, px, measured as full minus art)

| Card | Line | Ink y | Gap above |
|---|---|---|---|
| Wedding | vine band | 0–87 (was 0–94) | – |
| Wedding | ॥ श्री गणेशाय नमः ॥, 40 px | 189–227 | 101 (was 91) |
| Wedding | शुभ विवाह | 279–376 | 51 |
| Wedding | hosts, request | 442–588 | 65 |
| Wedding | Megha & Ankit | 679–801 | 90 |
| Wedding | parents | 861–899 | 59 |
| Wedding | Sunday, 23 May 2027, 56 px (520 px wide) | 978–1032 | 78 |
| Wedding | the two time lines, 40 px | 1054–1137 | 21 |
| Wedding | venue and city | 1200–1292 | 62 |
| Wedding | rule | 1352–1354 | 59 |
| Wedding | herd | from 1507 (bleeds 22 px past the foot) | 152 |
| Save-the-date | शुभ विवाह की तिथि, 400 (602 px wide) | 349–445 | 349 from the top |
| Save-the-date | Save the Date, 44 px (254 px wide) | 488–520 | 42 |
| Save-the-date | Megha & Ankit | 673–795 | 152 |
| Save-the-date | Sunday | 886–928 | 90 |
| Save-the-date | 23 May 2027 | 957–1038 | 28 |
| Save-the-date | city and note | 1084–1167 | 45 |
| Save-the-date | herd | from 1507 (bleeds 22 px past the foot) | 339 |

Every line is centred within 3 px of x 540.

Brief 6.4 still holds on both cards:

- Latin date, time and venue are 40 px or more; names 120 px; the rule 3 px of flat ink.
- Essential text sits inside y 189–1354 and x 135–948.
- Names and date sit inside y 600–1300: wedding 679–801 and 978–1032; save-the-date 673–795 and 886–1038.

### C1 · should · save-the-date · the herd as an island over a bare foot: fixed

- The herd plate's top moved from 1319 to 1505, as on the wedding card. It now bleeds 22 px past the foot, so the
  card's edge trims the rosette row and the herd runs off the sheet.
- The two cards' feet are now pixel-identical: rows 1400–1919 of both `.art.png` differ by 0. The craft review had
  already judged the wedding's foot at 1:1.
- The whole text block moved down 50 px (the reviewer's range was 40–60):
  - 349 px of ground lie above the heading's ink and 339 px below the note, to the herd's highest head;
  - the block's centre (y 758) sits 7 px above the centre of the ground above the herd (about y 765, measured to the
    herd's mass at about 1530), which is optical centring.
- `site.textZone` h went from 50 to 60, so the zone is {7, 13, 86, 60}: y 250–1402, which is clear ground, 105 px
  above the herd's highest head. The measured zone is now {10, 15, 80, 50}.
- The text-free art is now the herd standing on the card's edge under an open indigo field, a calm, complete piece.
- The pair still differs by:
  - the border;
  - the invocation;
  - the families, the rule and the details;
  - the large date.
- The `design.json` concept's save-the-date sentence was updated to match: "the herd walking across the foot as on
  the wedding card".
- The HTML comments were updated too.

### C2 · should · wedding · the date was not the second level: fixed

- "Sunday, 23 May 2027" is now Vesper Libre 400 at 56 px, line-height 72 (class `.s56`), in cream. Its ink is
  978–1032 and 520 px wide.
- The two time lines went from 44 to 40 px, on the card's default 54 px pitch. The invocation also went from 44 to
  40 px; its baseline stays at 222, so the top changed from 180 to 184.
- The card now has four sizes: 120 / 88 / 56 / 40.
- Air: 78 px from the parents line to the date (target about 79) and 21 px from the date to the time (target about
  22).
- At 1:1 the date clearly heads the details; on the phone render it is the one line after the names that the eye
  finds.
- Vesper Libre's 3 and 7 dip about 3 px at 56 px, which is visible only at 2×. The figures stay in Vesper, as the slate
  requires.
- The invocation at 40 px, at 3×:
  - श्री forms its conjunct, the e-matra sits over ण, नमः ends in the two-dot visarga U+0903, and the dandas are
    U+0965;
  - on the phone render (about 14 px there) it still reads, with the visarga's two dots;
  - `lang="sa"`, no tracking, line-height 1.55 (62 px).
- The culture review asked to rescale the `.dd` margin (−6 px, tuned at 44 px) to −5 px or re-measure.
  - At −5 the ink gaps were 19 px after the opening ॥ and 18 px before the closing one. In the 3× crop the closing gap
    still read wider, because the visarga's two dots leave space above and below them.
  - It is now −6 px: 19 and 17 px, the same 2 px optical correction the designer measured at 44 px (21 and 19).
  - The text and its code points are unchanged.
- Not taken: the reviewer's alternative of the date in Gilda Display. The slate gives Gilda to the names alone (see
  "For the art director").

### C3 · should · save-the-date · "Save the Date" too faint: fixed

- The ochre is now #cfa871. Measured on the render's grain round the line:
  - 6.44:1 on the median ground, up from 4.57:1;
  - 6.02:1 against the lightest 1% of the grain, up from 4.27:1;
  - 5.76:1 against the single lightest grain pixel, up from 4.09:1.
- The line is now 44 px (class `.s44`, the size of "Sunday"), with its baseline kept: ink 488–520, 254 px wide.
- The save-the-date keeps the slate's four sizes: 120 / 88 / 44 / 40.
- The colour was changed in every place it is set:
  - `--ochre` in `save-the-date.html`;
  - `design.json` `palette.per_function.save-the-date.accent`, `palette.others` (#b58a55 replaced) and the
    save-the-date card's `site.palette.accent`;
  - `GB.P.ochre` in `godhuli.js`, for consistency.
- At 2× it reads as the same godhuli ochre, lighter.
- The words and capitals are the slate's.

### C4 · should · main film · the same card built twice, two ghosting dissolves, 31.4 s: fixed

- `design.json` film block now has `"order": []` and `"bars": {"open": 5, "close": 2}`.
  - make-film accepts the empty list, and the timeline is open 5 bars, close 2 bars.
  - The film runs 25.105 s (was 31.4 s), inside brief 6.3's 20–30 s, with 0 warnings and clean text layers
    (`rest: false`).
- On the contact sheet (`films/18-godhuli-bela/out/contact.png`):
  - frame 0 is the poster with the names and the date;
  - at 1 s the invocation and शुभ विवाह arrive, the heading as a whole line with no wipe;
  - the hosts and request arrive at 2 s, the parents at 3 s, and the times, venue, city and rule by 5 s;
  - the complete card holds still to 15.8 s;
  - there is one fade, into the close, which holds the names and the date to 25.1 s.
- It is still the wedding card alone, as 6.3 asks: the open scene is the wedding card.
- At frame 16.00 (0.2 s into the fade, enlarged) the herd shows single at this sampling.
- What remains is the engine's, and is reported under "For central".
- Brief 6.3 writes the single's timeline as `order: ["wedding"]`, and PRODUCTION.md keeps `order` for a community's
  own function order.
  - Here `[]` reorders nothing and adds no function. It only drops the second showing of the card the open already
    shows.
  - The culture review has no objection.
  - This differs from D19, whose reviewer made the same change conditional on the art director. This reviewer
    prescribes it.
  - It is a one-line revert if the art director prefers 6.3's letter.

### C5 · could · save-the-date · the heading outweighed the names and date: fixed

- शुभ विवाह की तिथि is now Vesper Libre 400. It is 602 px wide, as the slate measured it (606).
- The names are now the heaviest mass on the card. The wedding's short शुभ विवाह keeps 500.
- At 1.5× the shaping is intact: ि stands before व, त and थ, ु hangs under श, की is whole, and the headline bar is
  unbroken.
- The save-the-date no longer uses Vesper's 500, so its font link loads `wght@400` only.

### C6 · could · save-the-date · "23 May 2027" in Gilda Display: declined

- The slate's type notes give Gilda Display to the names alone and Vesper Libre to "everything else, … figures
  included, so no line switches face at its numbers".
- Risk (5) adds: "never switch to another face for the figures alone".
- The reviewer makes the fix conditional on the art director accepting a slate change and otherwise says to "accept
  the bounce as Vesper's character", which is the fallback taken.
- Put to the art director below, with C2's matching alternative.

### C7 · could · wedding · a wavering gold sliver at the top edge: fixed

- The strip is rebuilt from source y 285 instead of 270: `fin_border.py`, the designer's script with only the top
  changed.
  - Bottom: the lower rule's own traced edge, as before.
  - The same single levels move.
  - The same conversion: 2160 px wide, WebP quality 90, alpha quality 100, 195,860 bytes.
- It shows as 1080 × 87.5 px, so the band ends at y 87 (was 94).
- Why 285 is clean, although the designer's traced lower edge of the upper rule reaches y 287–291 in places:
  - Those deeper values are vine tendrils and leaf tips touching the dark band under the rule, not the rule. Checked
    at 4× at x 630–770 and 2560–2800.
  - Measured per source row, rule-length gold runs (197–369 px) end at y 279. From y 280 down, the longest gold run is
    62 px (a leaf); at y 285 it is 53 px.
- On the card, the old strip's rows 0–3 were the rule: gold in 31–85% of columns, with runs up to 277 px. The new
  strip's top rows carry only leaf-sized runs (28 px at most).
- At 3× and 1:1, the vine and its roses are cut by the card's top edge and the lower gold rule alone closes the band,
  a deliberate bleed like the herd's at the foot.
- The freed 7 px went to the gap above the invocation, which stays in place (91 → 101 px, with C2's smaller
  invocation).
- The vine credit's `use` in `design.json` now says y 285.

### C8 · could · wedding · the time and venue groups ran together: fixed

- The venue, city and rule moved down 19 px:
  - the venue's top 1175 → 1194;
  - the city 1229 → 1248;
  - the rule 1333 → 1352.
- It is 19 px rather than the reviewer's 14 because C2's sizes moved the time block's ink bottom from 1131 to 1137.
- The gap is now 62 px (3.2% of the card's height, inside brief §4.3's 3–8%), against 21 px inside the date and time
  block and 15 px inside a block.
- The air from the rule to the herd's highest head is 152 px (the reviewer's floor is 150), and about 160–225 px to the
  rest of its top edge (1515–1580).

### C9 · could · both cards · the stepped flanks: declined (no cleaner window exists)

The reviewer's own fallback applies: "If none is cleaner, accept the flanks as they are."

The test used every 1840 px window from x 880 to x 1120 in 20 px steps, listing the segmented cows each side crosses in
the herd's rows (2079–2826, the rosette row excluded):

| Window | Left side crosses | Right side crosses |
|---|---|---|
| 880–2720 and 900–2740 | outside the segmentation (master: five cow-sized pieces at x 880, six at x 900) | 10, 23 and kept cow 35 (6 too at 2720) |
| 920–2760 to 960–2800 | 8, 16, 19, 33, 36 | 10, 23, kept 35 (6 too at 940 and above) |
| 980–2820 | 8, 15, 16, 19, 33, 36 | 9, 10, 23, 32, kept 35 |
| 1000–2840 (now) | 8, 15, 33, 36 | 9, 10, 23, 32 |
| 1020–2860 to 1040–2880 | 8, 15, kept 24, 33, 36 | 9, 10, 23, 32 (26 too at 2880) |
| 1060–2900 | 8, 15, kept 24 | 9, 10, 26, 32 |
| 1080–2920 to 1120–2960 | 8, 15, kept 24 and 30 | 9, 10, 26, 32 at 2920; beyond, outside the segmentation (master: seven pieces at x 2940, five at x 2960) |

- No window has both sides between cows, and none has one clean side either.
- The windows that free one flank cut kept cows on the other:
  - cow 35 on the right when the window moves left;
  - cows 24 and 30 on the left when it moves right.
  So each gains one bay for one or two new ones.
- The reviewer's two clean windows came from the cows' boxes in `cows.json`. The designer segmented only x 900–2940,
  so boxes that end at x 902 (cows 16, 19, 33 and 36) or x 2937 (6, 9, 10, 26 and 32) are clipped there.
- Read on the master, the columns at x 880, 900, 2940 and 2960 each cross five to seven pieces of leaf of 1,680 to
  27,212 px (star-flowers are a few hundred) through the herd rows. So those cows run on past the window edges.
- The current window stays, as the slate gives it (x 1000–2840).
- The top-left calf stays, as the craft review advises.

### W1 · could · design.json · the gallery lead: fixed

- The first two sentences of `concept` are now the reviewer's text, verbatim. The lead now says the twelve lines
  "give the pheras time at godhuli", carries no checklist codes, and uses the slate's "every figure in the painting,
  herders included".
- The rest of the concept is unchanged, except the save-the-date sentence. C1 made "the herd lifted to centre-low"
  untrue, so it now reads "the herd walking across the foot as on the wedding card".

### Films

**Main** (`films/18-godhuli-bela/out/contact.png`):

- 25.105 s; open 5 bars, close 2 bars at 76 bpm.
- 0 warnings; 3 layers and 11 text images, with no rest layer.
- See C4 for the timeline.

**Save-the-date cut** (`films/18-godhuli-bela-save-the-date/out/contact.png`):

- 15.632 s; open 2 bars, close 2; 0 warnings; 2 layers and 7 text images, with no rest layer.
- Frame 0 shows the names and "23 May 2027" over the herd at the foot.
- At 1 s the heading (whole) and "Save the Date" arrive.
- At 2 s "Sunday" and the city arrive; the note is in by 3 s.
- Then a still hold.
- Its length comes from the engine's cut, as the craft review noted.

### For central (films/_engine, not mine to edit)

1. **The fade scales the incoming frame** from 1.04 to 1.0 even when both scenes show the same card. That ghosts any
   still art for about half a second. The arch and mandala transitions draw it at scale 1, and so should the fade.
   The craft review's C4 asks for this too.
2. **The close re-reveals its text after the dissolve.** At 16.00 s no line is on screen; the names return by 17 s and
   the date by 18 s.
   - For a single whose open already shows the whole card (`order: []`), the close could carry the names and the date
     through the fade, as `close_full` already does for one-card cuts.
   - Today make-film sets `close_full` only for `--cut`, so a design cannot ask for it.

### For the art director

- **Slate layout values changed by findings.** Every fact and script line stays as the slate has it. These changed:
  - **Save-the-date herd.** It is at the foot (plate top 1505, bleeding) instead of the slate's centre-low y 1330–1756,
    which rendered as an island over a bare foot (C1).
  - **Sizes.**
    - The wedding date 44 → 56 px.
    - The wedding time lines and invocation 44 → 40 px (C2).
    - "Save the Date" 40 → 44 px (C3).
    - So the wedding's ladder is 120 / 88 / 56 / 40; the save-the-date's stays the slate's 120 / 88 / 44 / 40.
  - **Godhuli ochre.** It is #b58a55 → #cfa871 (C3). The slate's 4.57:1 sat on the 4.5:1 line (4.27:1 against the
    lightest 1% of the grain).
  - **Vine border.** It starts below the upper gold rule (source y 285) instead of showing the band between both rules
    (C7).
  - **Film block.** It gains `order: []` and `bars` (C4; see there for brief 6.3).
- **Open options** (not taken, because the slate gives Gilda Display to the names alone): set the save-the-date's
  "23 May 2027" (C6) and the wedding's date line (C2's alternative) in Gilda Display, whose figures are true lining.
  Each is a one-line change.

### Slate statements that measure differently (kept as given; reported)

- **Vesper Libre's figures.** The type notes call them "cap-height lining figures". They are not:
  - they stand at 85–91% of the cap height;
  - the font has no `lnum`, so the cards' `lining-nums` does nothing;
  - 3, 4, 5 and 9 dip 5–6% of the em below the baseline, and 7 dips 4% (craft C6's measurements).
  On the cards this shows as a 3 px dip at 56 px and 4–5 px at 88 px.
- **The save-the-date's centre-low frieze** (y 1330–1756) does not hold up in the render (C1).
- **The border's upper rule.** The art source gives it as y 263–277. Rule-length gold runs reach y 279 in places,
  and the designer's per-column trace also follows vine tendrils down to y 291. The vine then starts at about y 280–286
  depending on the column.

## Round 2 (run of 7 December 2026): the verifier's V1 and V2

Both musts are fixed where they were, in the shared asset `assets/herd-met-65576.webp`. Scanning every other place
where the herd's mask meets leaf found five more cuts of the same kind that the earlier rounds had missed: cow 41's
hind hoof (fixed with V1) and F2–F5 below. They are fixed by the same rules. Nothing was declined.

**No slate fact or script line changed, and no HTML, design.json or credit.** The only file changed is
`designs/18-godhuli-bela/assets/herd-met-65576.webp` (still 1840 × 745; 488,928 → 491,358 bytes), plus the render
outputs and the two contact-sheet runs.

Note for anyone diffing against git: the central snapshot `e47dc80` (02:51 UTC) caught an intermediate version of the
asset (491,148 bytes: V1, the hoof and V2, without F2–F5). The final file went in at 02:54 UTC.

### How the asset was patched

`frieze.py` was not re-run. Its `give` moves silver only, so it cannot hand gold back to a kept cow, and it needs
scipy, which no Python here had. Instead `patch_r2.py` patches its lossless output (`work/D18/frieze-src.png`) and its
saved mask (`frieze-debug.npz`), using `frieze.py`'s own rules:

- each restored object is a whole connected piece of the master's leaf, brought back through the one levels move
  (R ×1.032 −8, G ×0.968 +8, B ×0.763 +40.5) with 3 px of its own ground;
- leaf of a removed cow, with its painted rim within 2 px, stays out, and the mask keeps 1 px clear of it; holes are
  filled;
- removed leaf that falls inside a kept object's margin is filled with the ring median of the local ground plus the
  matched grain (`frieze.py`'s noise, same seed);
- the 3 px just outside each changed edge is backed by the local ground colour plus the same grain;
- alpha is recomputed over the whole crop with the mask's 0.8 px gaussian feather.

The encode is sharp WebP, quality 90, alphaQuality 100, effort 6. On the old `frieze-src.png` these settings reproduce
the old asset byte for byte, so they are the designer's. Outside the patched zones (grown by 8 px):
- alpha is identical;
- the colour moves by WebP's block noise only (mean 1.46 levels, p99 7, max 18);
- the encode's error against its lossless source is unchanged (2.897 levels per channel, old and new).

**If `frieze.py` is ever re-run, re-apply `patch_r2.py` to its output, or these fixes are lost.**

### V1 · must · both cards · cow 41's tail and rump, two star-flowers: fixed

What the straight cut at x ≈ 2651–2662 had taken (source px), now restored whole from the master:

- **Cow 41's tail**, with the top of the rump where it leaves the body:
  - its root and loop (y 2158–2200), and the descending stroke with its tuft (x 2690–2697, down to y 2235);
  - in rows 2204–2228 the old edge was the rump's own painted edge (the master has ground between rump and tail
    there), so it stays where it was.
- **Cow 41's hind hoof** (x 2650–2665, y 2311–2334), not in the verifier's list: the 41/23 label line had cut it flat
  at y 2311.
- **The two halved star-flowers** below the hind leg: x 2674–2705, y 2256–2286 (326 of its 485 px had been cut away)
  and x 2664–2693, y 2290–2319 (181 of 448; the same label line had also squared off its lower petals).
- **The star-flower inside the tail loop** (x 2659–2689, y 2175–2204, 471 px). The designer had dropped it whole, which
  the rule allows, but with the loop back an empty loop would not be the painter's.

Cow 41 now shows all 9,185 px of its gold (8,234 before), and each star-flower shows whole. The mask gains 3,531 px.

Cow 10 stays removed, and none of its silver was pasted. 13 px of the restored pieces fall under the silver test
(r − b 13–39). All are warm (r > g > b) soft edges of the gold tail stroke and of the second star-flower, in pieces
that are 99 % gold. No removed leaf fell inside the new margins.

Checked at 3× against the master and at 300% on the card:
- the rump and the tail loop as painted;
- all three star-flowers whole;
- no straight edge through any leaf;
- no step in tone or grain at the new edges.

### V2 · must · both cards · the leftover foreleg above calf 31: fixed (the star-flower kept whole inside the box)

- The mask is cleared over source x 2574–2593, y 2476–2515, as asked. Visible leaf in that box, outside the kept
  star-flower: 273 px before, 0 now. The calf keeps its mask from y 2516 down, with its 3 px margin.
- **One change from the verifier's box.** The star-flower's left petal reaches x 2592, not 2594. Clearing the box as
  given would have clipped the petal, the fault V1 is about. So the star-flower (x 2592–2622, y 2482–2511, 430 px) is
  kept whole with its own 3 px margin. The 45 leg pixels that fall inside its margin or the calf's are filled with
  ground (ring median plus grain).
- Checked at 6× against the master and at 300% on the card:
  - no silver above the calf;
  - the calf's collar, legs and tail untouched;
  - the star-flower whole.

### The same fault elsewhere: F2–F5, fixed

Two scans of the whole asset looked for it:
- every place where the mask's edge runs through leaf (master luminance 75 or more);
- every piece of leaf only partly inside the mask.

Besides V1, V2 and the hoof they found four more:

- **F2 · cow 20's tail tuft** (x 2518–2531, y 2427–2460), cut away by cow 23's bay: 7 of its 169 px had shown.
  Restored with its own ground. 5 px of cow 23's leaf at the tuft's tip became ground.
- **F3 · a star-flower 29 % cut away** (x 2536–2563, y 2460–2487: the stalk and the right petal), also by cow 23's
  bay. Restored whole, gold only, because it touches cow 23's silver leg, which stays out.
- **F4 · a light line over calf 13's back** (x 1233–1245, y 2151–2154; 21 px). It is the bottom row of removed cow 3's
  hoof. The segmentation gave it to the calf, so neither cow 3's removal nor the designer's cut round the calf took
  it. It sat 1–2 px above the calf's back, with a dark row between. Filled with ground; the calf's own edge is
  untouched.
- **F5 · a petal tip** (11 px at x 2817–2821, y 2606–2609) of the star-flower at x 2796–2825, y 2592–2612, cut by
  cow 32's bay. Restored.

What the scans still show is meant to be there:
- the stubs of removed cows 2, 3, 7 and 40, under the designer's ground fill;
- the designer's hand-traced cuts at cows 11, 13 and 42, between touching cows;
- 6–10 px contacts where the F3 and V2 star-flowers and the calf touch cow 23's removed leg.

No kept animal or star-flower is now cut by a bay, so the concept's "every cow is a painter's, whole" (W1) holds.

### Check

- `render-design.cjs`: **0 problems**. The same 6 warnings as round 1: overlapping text boxes from Vesper Libre's tall
  content box; no ink touches.
- The herd's rows (y 1505–1920) are pixel-identical in the two renders, so every crop below stands for both cards.
- The changes start at about card y 1547, below the herd's top (y 1507), so the text zones and site blocks are
  untouched.
- Looked at:
  - the right bay at 1:1 (card x 760–1080, y 1440–1920);
  - 300% of card x 880–1015, y 1540–1770 (V1, V2, F2 and F3), and of F4 and F5;
  - `out/sheet.png` and `out/sheet-phone.png`.
- The bay reads as painted. Cow 41 ends in its rump and tail loop among whole star-flowers, and nothing stands on the
  calf.

### Films (contact sheets only)

- **Main**: 25.105 s, 26 frames, `"warnings": []`. The herd layer is re-cut from the new asset. It reads as in
  round 1.
- **Save-the-date cut**: 15.632 s, 16 frames, `"warnings": []`. It reads as in round 1.

### Scratch

In `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/r2fix/`:

- `patch_r2.py` (the patch), with `common.py`, the report `patch_r2-report.json`, the lossless result
  `frieze-src-r2.png`, and the new mask and fill map in `frieze-debug-r2.npz`;
- `pylib/`: scipy, installed there for these scripts (nothing installed system-wide);
- scans and measures: `cutscan.py`, `partscan.py`, `cover.py`, `hidden41.py`, `legleft.py`, `silver13.py`,
  `f4prof.py`, `outside.py`;
- node helpers: `enc.cjs` (the encoder), `dec.cjs`, `cmp3.cjs`, `quad.cjs`, `cardcrops.cjs`, `cardiff.cjs`;
- crops: `v1-before-3x.png`, `v1-after-3x.png`, `hoof-before-3x.png`, `v2-before-6x.png`, `v2-after-6x.png`,
  `fix-f2f3-5x.png`, `fix-f4f5-8x.png`, `card-final-crops.png`;
- the old asset as `herd-met-65576.before.webp`;
- logs: `render-final.log`, `film-main.log`, `film-std.log`.

### Slate

Nothing new. No slate fact or script line changed, and round 1's three "slate statements that measure differently"
still stand as written.

## Round 3 (run of 6 December 2026; machine clock 7 December, 03:2x–03:3x UTC): the verifier's V3, V4 and V5

All three are fixed in the shared asset `assets/herd-met-65576.webp`, where they were. Nothing was declined.

**No slate fact or script line changed, and no HTML, design.json or credit.** The only file changed is
`designs/18-godhuli-bela/assets/herd-met-65576.webp` (still 1840 × 745; 491,358 → 491,790 bytes), plus the render
outputs and the two contact-sheet runs.

### How the asset was patched

`patch_r3.py` (scratch) applies `patch_r2.py`'s rules to round 2's lossless result and mask
(`r2fix/frieze-src-r2.png`, `r2fix/frieze-debug-r2.npz`), as V3 asks:

- one levels move (R ×1.032 −8, G ×0.968 +8, B ×0.763 +40.5);
- a kept piece of leaf comes back whole, with its painted rim and 3 px of the master's own levelled ground;
- removed leaf never shows: where it falls inside the mask it is filled with the ring median of the local ground plus
  the matched grain (`frieze.py`'s noise, same seed);
- the 3 px just outside a changed edge is backed by the local ground colour plus the same grain;
- alpha is recomputed over the whole crop with the mask's 0.8 px gaussian feather.

The encode is `enc.cjs`: sharp WebP, quality 90, alphaQuality 100, effort 6. Re-encoding round 2's lossless source with
it reproduces the round-2 asset byte for byte, so the settings are still the designer's. Outside the patched zones
(grown by 8 px):
- alpha is identical to round 2's;
- the colour moves by WebP's block noise only (mean 1.06 levels per channel, p99 7; the 15 pixels at 15–21 levels are
  single pixels scattered over the whole herd);
- the encode's error against its own lossless source is 2.897 levels per channel, as in rounds 1 and 2, and the
  WebP's alpha equals the lossless alpha exactly.

**If `frieze.py` is ever re-run, re-apply `patch_r2.py` and then `patch_r3.py` to its output, or these fixes are lost.**

### V3 · should · both cards · cow 42's tail tip and tuft: fixed

- **The piece.** The connected leaf at luminance ≥ 75 that holds the shown tail: 279 px, source x 2408–2453,
  y 2084–2125, as the verifier measured. Before:
  - 61 px showed as the master;
  - 16 px were inside the mask but painted as ground by the designer's fill. They are the stub's end, x 2424–2428,
    y 2106–2111, which the segmentation gave to cow 40, so the fill treated them as removed leaf;
  - 202 px were transparent.
- **Restored:**
  - the whole piece;
  - its painted rim: 85 px at luminance ≥ 45 within 2 px, nearer the tail than any other leaf;
  - 3 px of the master's levelled ground round both.
  The mask gains 473 px, and no hole needed filling.
- **The old end.** The 43 px of old fill inside the new piece and margin get the master back: the 16 tail pixels and 27
  of its rim and ground, at x 2421–2432, y 2106–2115. So the old end at x ≈ 2425 leaves no break and no tone step.
- **The star-flower above-left stays out.** The crop's top line cuts it, and the scans see it joined at luminance 75
  to cow 40's gold leg. At its closest it is 2.2 px from the tuft.
  - 12 of its pixels fall inside the new margin: 6 of leaf and 6 of rim, at x 2438–2443, y 2083–2087. They are filled
    with ring-median ground (#1f2b42) plus grain.
  - The 3 px just outside the new edge are backed with ground plus grain, so the feather shows no gold.
  - In the pixel table of the tuft's top, its petal tips inside the feathered edge read 2–9 levels from the ground
    median, which is grain.
- **Alpha** was recomputed over the whole crop. 692 px change, all within source x 2422–2459, y 2079–2109.
- **No leaf of a removed cow comes back** besides the tail itself (0 px).
- **The herd's top.**
  - The new mask's top is source y 2081, as the verifier predicted.
  - The asset's first row with alpha is still 2079, elsewhere, as before.
  - On both cards the herd's highest leaf stays at y 1507 (x 681–687, the stubs above cow 42's head). The tuft's top
    is at y 1508.
- **Checked:**
  - master | round 2 | round 3 at 6× in the asset;
  - at 5× on both card renders, beside the master at card scale.
  One continuous tail runs from the rump to the spoon-shaped tuft with its mauve core, as painted. There is no straight
  edge, no step at the old end and no speck of the star-flower. The two cards show the herd identically.

### V4 · could · both cards · the hoof tip of removed cow 7: fixed

- **Filled** with ring-median ground (#212b43) plus the matched grain: 58 px at source x 1715–1724, y 2128–2138, all
  inside the verifier's x 1713–1724, y 2127–2138:
  - the 33 shown pixels of the leg's piece at luminance ≥ 55 (24 of them at ≥ 75). These were all of its shown pixels;
    none showed outside that box;
  - 11 px of its light rim (luminance ≥ 45);
  - 14 px of its dark outline.
  The rim and outline are taken within 2 px of the leg, nearer it than the star-flower. The distance is measured from
  the whole leg, including its stub under the designer's fill, so a rim pixel at x 1721, y 2128, left between the old
  fills, goes too.
- **The star-flower is untouched.** None of its pixels changes. The ground of its 3 px margin keeps the master:
  outline and ground pixels are filled only outside that margin, and the dim column at x 1725 (luminance 49–51) lies
  inside it, so it stays. One filled pixel, the leg's own light rim (x 1724, y 2131, luminance 52), is 3 px from the
  star-flower; no fill comes closer. The mask does not change.
- **Checked:**
  - at 9–10× in the asset, also with contrast stretched ×4 round the ground;
  - at 8× on both cards.
  The pale loop is gone, the fill carries the ground's own grain with no patch edge, and the star-flower is whole.

### V5 · could · both cards · the removed star-flower's left petal tips: fixed

- **Filled** with ring-median ground (#1a2442) plus grain: 103 px at source x 2797–2808, y 2705–2718. They are:
  - the 42 shown pixels of the removed star-flower at luminance ≥ 55, the verifier's 43. Of these, 25 are at
    luminance 55–75 and 17 are brighter, up to 127 at x 2799–2800, y 2710; the smudge was partly brighter than "dim";
  - 9 px of their light rim;
  - 52 px of the petals' dark outline and ground band, within 2 px of the flower and nearer it than the kept one.
- **Why the band.** A first pass filled the leaf and light rim alone (51 px, `patch_r3.v1.py`). At 10× it left the
  petals' dark-brown outline (luminance below 45) as specks where the tips had been. The band takes it. This is round 2's
  own rule: a removed piece goes "with its painted rim within 2 px".
- **The kept star-flower (x ≤ 2796) is untouched.** None of its pixels changes, and the ground of its 3 px margin keeps
  the master. The one exception is a pixel of the removed petal's own light rim (x 2797, y 2708, luminance 46), which
  lies 3 px from the kept flower. No fill comes closer than 3 px, and the mask does not change.
- **Checked:**
  - at 9–10× in the asset, also stretched ×4;
  - at 8× on both cards.
  There is no smudge and no outline, the kept star-flower is whole, and the bay's edge is as before.

### Re-scan with the verifier's own scans

I ran `verify2/scan.py` (luminance 75), `scanT.py` (at 55) and `detached.py` from copies (`r3fix/rescan_*.py`, writing to
`r3fix/rescan/`), so the verifier's files are untouched. Against the verifier's round-2 results:

- **Partial pieces at luminance 75: 4 → 2.**
  - Gone: V3's tail (61 of 279 shown) and V4's hoof (24 of 581).
  - Left: the V2 and F3 star-flowers, which the verifier accepted (each touches cow 23's removed leg).
- **Cut edges at luminance 75: 4 → 3.** V4's is gone.
- **Partial pieces at luminance 55: 10 → 7.** V4's hoof (36 of 645) and V5's two pieces (25 and 18 of 265) are gone.
- **Cut edges at luminance 55: 61 → 58.**
  - Gone: V3's stub end (x 2421–2432) and V5's run at the bay edge.
  - Most of the rest are round 2's runs with counts moved by a pixel or two by the re-encode, mostly on the pond band
    below the card's trim, which the verifier accepted.
  - The runs at V4 and V5 now list pixels of the fills themselves. The scan counts a pixel as shown when it is within
    30 levels of the master, and at master luminance 55–68 ground fill is within that.
  - I checked them one by one against the fill maps: all 21 at V4 and all 15 at V5 are ground fills (this round's or
    earlier ones), 1–7 levels from the ground median. None shows the master. Round 2's list had the same kind of entries
    on the designer's old fills (for example x 1715, y 2134).
- **Hidden pieces within 3 px of shown leaf: 7 → 8.** The new one is the star-flower cut by the crop's top line,
  with cow 40's gold leg (382 px, x 2398–2443, y 2079–2103). It is now 2.2 px from the restored tuft and dropped
  whole, as V3 asks.

So the concept's "every cow is a painter’s, whole" (W1) now holds on the top contour too. No change to its text is
needed.

### Check

- `render-design.cjs`: **0 problems**. The same 6 warnings as rounds 1 and 2: overlapping text boxes from Vesper Libre's
  tall content box; no ink touches. Renders at 03:32 UTC, newer than the asset (03:32) and every other source.
- Rows 1400–1919 of the two `.art.png` are still identical (0 differing bytes).
- The ground above the herd is clean: its brightest pixel is luminance 51.7, which is grain. The herd's highest leaf is
  at y 1507 on both cards.
- Looked at, once each: `out/sheet.png` and `out/sheet-phone.png`. Nothing else on either card moved. The restored tail
  reads on the silver cow at the herd's top centre.
- Zoomed crops of every change, as listed above.

### Films (contact sheets only)

- **Main** (`films/18-godhuli-bela/out/contact.png`):
  - 25.105 s, 26 frames, `"warnings": []`; 3 layers and 11 text images, with no rest layer;
  - the herd layer was re-cut at 03:33 from the new asset, and it holds the tuft (96 light, opaque pixels from card
    y 1508);
  - it reads as in round 2: the poster at frame 0, the card built by 5 s and held to 15.8 s, one fade, and the close
    with the names and the date.
- **Save-the-date cut** (`films/18-godhuli-bela-save-the-date/out/contact.png`):
  - 15.632 s, 16 frames, `"warnings": []`; 2 layers and 7 text images;
  - its herd layer is identical to the main film's;
  - it reads as in round 2: the names and "23 May 2027" over the herd at frame 0, complete by 3 s, then a still hold.

### Scratch

In `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/r3fix/`:

- the patch:
  - `patch_r3.py`, with its report `patch_r3-report.json`;
  - `patch_r3.v1.py`, the first pass, without the outline band;
  - the lossless result `frieze-src-r3.png`, and the mask, fill and restore maps in `frieze-debug-r3.npz`;
- the assets: `herd-met-65576.r3.webp` (installed), `herd-met-65576.before.webp` (round 2's) and `check-r2.webp` (the
  byte-for-byte reproduction of round 2);
- crops:
  - `before-all.png`;
  - `after-all.png` (master | round 2 | round 3);
  - `v4v5-10x.png` (normal and ×4);
  - `card-cmp.png` (master at card scale | round 2 | round 3 | wedding | save-the-date);
- helpers: `probe.py`, `cmp.py`, `cmp3.py`, `cmpx.py`, `cardcmp.cjs`, `cardmeasure.cjs`, `webpcmp.cjs`, `bigdiff.cjs`;
- re-scans: `rescan_*.py` and `rescan/`;
- logs: `render.log`, `film-main.log`, `film-std.log`.

### Slate

Nothing new. No slate fact or script line changed. Round 1's three "slate statements that measure differently" still stand
as written.

## Art director's rulings (7 December 2026)

AD1 (from the verifier's round-3 V6) is applied as written, in the shared asset `assets/herd-met-65576.webp`. The sweep
it asks for found one more leg lost to a bay in the same way: calf 13's far hind leg. It is restored the same way.
Nothing was declined.

**No slate fact or script line changed, and no HTML, design.json or credit.** The only file changed is
`designs/18-godhuli-bela/assets/herd-met-65576.webp` (still 1840 × 745; 491,790 → 492,222 bytes), plus the render
outputs and the two contact-sheet runs.

### How the asset was patched

`patch_ad1.py` (scratch) starts from round 3's lossless result and mask (`r3fix/frieze-src-r3.png`,
`r3fix/frieze-debug-r3.npz`) and applies `patch_r3.py`'s rules:

- one levels move (R ×1.032 −8, G ×0.968 +8, B ×0.763 +40.5);
- a kept piece comes back whole, with 3 px of the master's own levelled ground;
- removed leaf, with its painted rim, never shows: inside the new margin it becomes ring-median ground plus the matched
  grain (`frieze.py`'s noise, same seed);
- holes in the mask are filled, and the 3 px just outside a changed edge is backed by the local ground plus the same
  grain;
- alpha is recomputed over the whole crop with the mask's 0.8 px gaussian feather.

The encode is `enc.cjs` (sharp WebP, quality 90, alphaQuality 100, effort 6) at 1840 × 745:
- the WebP's alpha equals the lossless alpha on all 1,370,800 px. Its error against its own lossless source is 2.897
  levels per channel, as in rounds 1–3;
- outside the two patched zones (grown by 8 px), alpha is identical to round 3's. The colour moves by WebP's block noise
  only: mean 0.81 levels per channel, p99 6, max 16.

**If `frieze.py` is ever re-run, re-apply `patch_r2.py`, `patch_r3.py` and then `patch_ad1.py` to its output, or these
fixes are lost.**

### AD1 · must · both cards · calf 18's two hind legs: fixed

- **Before.** Calf 18 (cows.json x 2472–2558, y 2260–2328; card x ≈ 864–924, y ≈ 1611–1663) stood on its forelegs and
  a stump. Its hind legs had fallen into removed cow 23's bay:
  - leg A (x 2544–2560, y 2318–2347): 179 px at luminance ≥ 45, of which 120 showed. 59 of the 61 from y 2332 down
    were hidden, so the leg stopped at y ≈ 2333;
  - leg B (x 2564–2572, y 2325–2344): 89 px, of which 4 showed.
  - In the verifier's box (x 2548–2574, y 2321–2348, bounds included), 144 of 253 leaf pixels were transparent. The
    verifier's "143 of 243" is the same box with its last column and row left out.
- **Restored**, from the master through the one levels move:
  - both legs with their hooves, each as one whole connected piece at luminance ≥ 45 (268 px, all now showing the
    master);
  - seg.npz's stars 297, 299 and 308 (35, 8 and 5 px), which lie wholly inside the legs and come back with them;
  - 3 px of the master's own levelled ground round them.
  The mask gains 365 px (x 2549–2575, y 2326–2350), including 3 hole pixels (x 2549–2550, y 2341–2343). 364 px take
  the master.
- **Kept out.** Inside the new margin the only removed leaf was one stray pixel at x 2574, y 2336. It became
  ring-median ground (#20263d, from a 164 px ring) plus grain. No pixel of cow 23 or of a removed star-flower shows.
- **Left alone.** Star 263 and the star-flower at x 2544–2547, y 2338–2345 keep their pixels. One of star 263's pixels
  (x 2569, y 2328) falls inside the new mask: its alpha goes from 252 to 255, and its colour stays the master's.
- **After.** In the verifier's box, 0 leaf pixels are transparent, 252 show the master and 1 is the ground fill above.
- **Checked:**
  - at 300%, 400% and 800% in the asset against the master, normal and stretched ×4;
  - at 8× on both card renders, beside the master at card scale and round 3, normal and stretched ×4.
  The calf stands on four legs. Both hind legs run from the belly to their hooves as painted. No gold of cow 23 and no
  speck of star-flower shows round them.

### The ruling's sweep: kept animals that touch a removed animal's bay

I looked for any limb, hoof, tail, ear or horn of a kept animal lost to a removed animal's bay. The scans:

- the verifier's `verify3/unassigned.py` (luminance 45) and `verify3/loose.py`, run from copies
  (`ad1/rescan_*.py`);
- a bay sweep (`baysweep.py`). It covers the 8 kept animals whose shown outline touches a side bay (13, 14, 20, 24, 30,
  31, 35, 41) and the 6 that touch the removed top row (11, 12, 13, 14, 41, 42). Every hidden piece of leaf within
  12 px of their outline is sorted into removed animal, star-flower dropped whole, or candidate. I looked at the
  candidates in tiles (master | asset);
- a label-free sweep of the bays (`baycands.py`): every hidden piece at luminance ≥ 40 within 5 px of shown leaf,
  whatever the labels call it, looked at in tiles;
- every place where a kept animal's shown leaf lies within 6 px of hidden leaf that the labels give to a removed animal
  or to none (17 places). Also every piece of removed-labelled leaf within 4 px of any shown leaf, whatever its label
  (24). I looked at each in ghost tiles: the master, the asset, and the asset with the master dimmed where hidden and
  hidden leaf in magenta;
- every hidden pixel that the labels give to a kept animal (`keptlost.py`).

Each kind of scan alone misses one kind of loss:
- the label-based scans miss limbs the segmentation never labelled. Calf 18's legs were unlabelled, and only the
  label-free scans listed them;
- the label-free scans miss a limb that joins a removed body at luminance ≥ 45.

The ghost tiles of the interfaces catch both. That is how the next find showed up.

### Found by the sweep · both cards · calf 13's far hind leg: fixed

- **Before.** Calf 13 is the small silver calf at the herd's top left (cows.json x 1191–1304, y 2127–2219; card
  x ≈ 112–178, y ≈ 1533–1587). Its hind legs were one whole leg and a stump. The segmentation gave most of the lower
  half of the far hind leg, with its hoof (y 2199 down to 2222), to removed cow 15, and cow 15's bay took it.
  - The leg is 143 px at luminance ≥ 45 (x 1205–1216, y 2194–2222). 47 of them showed and 96 were hidden: every pixel
    from y 2199 down but 10.
  - The segmentation gave 60 of the 96 to cow 15, 4 to calf 13 and none to the other 32.
  - On the card the leg is at x ≈ 120–127, y ≈ 1575–1588. The round-3 verifier's `unassigned.py` list already held
    its lower piece (x 1209–1216, y 2208–2223), but V6 named only calf 18.
- **The closest version of one step, and why.** The hoof touches cow 15's gold at luminance ≥ 45, so "the whole
  connected piece at L ≥ 45" would bring cow 15 with it. Instead, the leg is the connected piece at L ≥ 45 whose red
  minus blue is under 35. That is the calf's silver, not cow 15's gold or its red-brown outline. On the pixels touching
  that outline, which are half outline, the limit is 25. The piece is seeded on the shin and stopped at x 1216, so the
  near hind leg (already whole) is untouched. This follows the painter's own seam between calf and cow.
- **Restored**, by AD1's rules:
  - the leg with its hoof: 143 px, all showing the master, 96 of them newly;
  - 3 px of the master's levelled ground round it.
  The mask gains 217 px (x 1202–1217, y 2199–2225), with no holes, and 174 px take the master. They include 16 px of
  earlier ground fill between the two hind legs, which get the master's dark ground back.
- **Kept out.** Cow 15's gold and outline inside the new margin (59 px, x 1202–1215, y 2207–2225; 26 of them gold)
  became ring-median ground (#242d46, from a 214 px ring) plus grain. None of the newly shown master pixels has red
  minus blue of 35 or more. The hoof keeps the slight warmth of the master's own hooves: up to 31 on this hoof's core,
  and up to 42 on the near hoof, which has shown since round 1.
- **Checked:**
  - at 300% and 800% in the asset against the master, normal and stretched ×4;
  - at 8× on both card renders.
  A first pass took the leg at red minus blue under 35 alone. At 8× it left a reddish line of cow 15's outline along the
  hoof, which the half-outline rule removed. Both hind legs now reach the ground as painted, and no gold or red-brown
  edge of cow 15 shows.

### What else the sweep looked at, and passed

- **Unassigned pieces (luminance 45): 32 → 29.**
  - Gone: calf 18's legs (x 2553–2557, y 2332–2336 and x 2564–2573, y 2327–2338) and calf 13's leg
    (x 1209–1216, y 2208–2223).
  - The V5 piece at x 2803–2816, y 2706–2719 now counts 27 px instead of 28. One pixel's colour crossed the scan's
    30-level test with the re-encode.
  - The 29 left were each looked at in a tile, and the doubtful ones in context. They are ground grain at luminance
    45–55, parts of removed cows (cow 3's leg, cow 7's hoof and leg), fringes of removed or dropped star-flowers, and
    specks on cow 11's hand-cut back. None belongs to a kept animal.
  - The two closest calls: x 2551–2554, y 2123–2129 is ground grain beside a kept star-flower's bud, which is whole;
    x 1490–1497, y 2125–2137 is joined at luminance ≥ 45 to removed cow 3's leg, 5 px from cow 12.
- **Loose pieces:** the same 5 (within 3 px) and 29 (within 8 px) as round 3.
- **Hidden pixels that the labels give to kept animals.** All are accounted for:
  - cows 11, 13 and 14: the designer's hand cuts, where legs and hooves of the removed row above rest on their backs.
    Cow 13's is cow 3's foreleg and hoof, at x 1218–1245, y 2127–2148;
  - cow 31: cow 23's foreleg above calf 31, removed in round 2 (V2);
  - cow 42: the stub of cow 2's leg above its head;
  - cows 20, 24 and 35: specks of 1–5 px, either petal tips of dropped star-flowers (star 333 under cow 20, the
    star-flower cut by the crop's left side at cow 24) or the seam where a kept star-flower touches a dropped one.
  Calf 13's 5 px at x 1208–1212, y 2199–2202 left this list with the fix.
- **Interfaces.** I looked at all 17 places and all 24 removed pieces. Each is one of two things:
  - the removed animal's own leg, hoof or body;
  - a star-flower dropped whole beside a kept one, which is whole too (among them cow 20's flower pair and cow 35's F5
    pair).

  The one exception is cow 15's gold beside calf 13's leg, which is the fix above. Cow 12's tail, which passes under
  removed cow 3's legs, runs to its tip as painted.

The sweep found no other limb, hoof, tail, ear or horn of a kept animal lost to a removed one's bay.

### Check

- `render-design.cjs`: **0 problems**, and the same 6 warnings as rounds 1–3 (overlapping text boxes from Vesper
  Libre's tall content box; no ink touches). Apart from timing, the log matches round 3's line for line. The renders
  (04:45 UTC) are newer than the asset (04:45).
- Both QA files and `check.json` are byte-identical to round 3's. So no text box or text zone moved, and the site blocks
  in design.json still hold: wedding {7, 8, 86, 64}, save-the-date {7, 13, 86, 60}. design.json is unchanged.
- Rows 1490–1919 of the two `.art.png` are identical (0 differing pixels). Nothing above card y 1560 changed, so the
  herd's highest leaf is still at y 1507.
- Against round 3's renders, on both cards:
  - every pixel that moves by more than 13 levels lies at the two legs (card x 112–134, y 1568–1596 and x 900–932,
    y 1640–1670). The largest moves, up to 96 levels, are where leg replaces ground (x 121–123, y 1576–1580 and
    x 912–921, y 1655–1658);
  - elsewhere the herd moves by the re-encode's block noise only: at most 13 levels, mean 1.9 over the pixels that
    move;
  - on the phone renders, the only pixels that move by more than 20 levels are the same two spots.
- Looked at, once each: `out/sheet.png` and `out/sheet-phone.png`. Nothing else on either card moved. At phone size
  the change cannot be seen, as the ruling says.
- Zoomed crops of both changes, as listed above.

### Films (contact sheets only)

- **Main** (`films/18-godhuli-bela/out/contact.png`):
  - 25.105 s, 26 frames, `"warnings": []`; 3 layers and 11 text images, with no rest layer;
  - the herd layer was re-cut from the new asset;
  - frame 0 shows the names and "Sunday, 23 May 2027" over the herd. Nothing is doubled or cut off;
  - the log matches round 3's.
- **Save-the-date cut** (`films/18-godhuli-bela-save-the-date/out/contact.png`):
  - 15.632 s, 16 frames, `"warnings": []`; 2 layers and 7 text images;
  - frame 0 shows the names and "23 May 2027" over the herd. Nothing is doubled or cut off;
  - the log matches round 3's.
- Against round 3's contact sheets, the only pixels that changed are in each frame's herd band (rows 311–383 of each
  tile).

### Scratch

In `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/ad1/`:

- the patch:
  - `patch_ad1.py`, with its report `patch_ad1-report.json`;
  - the lossless result `frieze-src-ad1.png`, and the mask `frieze-debug-ad1.npz`;
  - step 1 (calf 18 alone): `patch_ad1-step1.py`, `patch_ad1-report-step1.json`, `frieze-src-ad1-step1.png`,
    `frieze-debug-ad1-step1.npz` and `herd-met-65576.ad1-step1.webp`;
- the assets: `herd-met-65576.ad1.webp` (installed) and `herd-met-65576.before.webp` (round 3's), with `webpchk.cjs`;
- crops:
  - `ad1-src-4x.png` and `ad1-src-8x.png` (calf 18);
  - `calf13-src-3x.png`, `calf13-src-8x.png` and `calf13-front-2x.png` (calf 13);
  - `final-both-3x.png` (master | round 3 | installed WebP);
  - `cards-ad1-8x.png` (master at card scale | round 3 | wedding | save-the-date);
- the sweep:
  - scripts: `baysweep.py`, `baycands.py`, `pairs.py`, `pairs_any.py`, `ghost.py`, `tiles.py`, `keptlost.py`,
    `unatiles.py`, `ctx.py`, `probe*.py`, `rescan_unassigned.py` and `rescan_loose.py`;
  - `rescan/`: lists, logs, tiles and context views;
- round 3's renders and contact sheets, for the comparison: `before-out/` and `contact-*.before.png`;
- logs: `render.log`, `film-main.log` and `film-std.log`.

### Slate

- No slate fact or script line changed.
- The slate's "every animal is whole", and the concept's "every cow is a painter’s, whole", hold now that calf 18 and
  calf 13 stand on four legs.
- Round 1's three "slate statements that measure differently" still stand as written.

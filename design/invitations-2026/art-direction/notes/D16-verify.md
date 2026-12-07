# D16 Postmark Edition: verifier's verdict

## Round 1 (7 December 2026)

I am the verifier, independent of the designer, the reviewers and the finisher. I changed nothing in the design or film
folders except the outputs that my render and my two contact-sheet runs rewrite; git shows no change to any tracked
file. Crops, measurements, my scripts and a test copy of the design (for V1's fix) are in the scratch folder
`work/D16/verify/`, outside the repository.

### Verdict

**Does not ship yet. One must remains: V1, type sprawl.** Each card now sets five font sizes: the wedding card
120 / 60 / 40 / 36 / 34 px and the save-the-date 120 / 100 / 60 / 40 / 36 px. Brief A20 fails a card at "more than
four sizes per card", and STUDIO.md (Typography) says "Three or four sizes per card, no more".

- The craft review passed A20 on the first render (120 / 60 / 40 and 100 / 60 / 40).
- Its own C5 (the cancel at 36 px), C6 (the labels at 34 px) and C9 (the date at 120 px) then each added a size.
- The finisher applied all three and nobody recounted.
- The fix is two size changes per card. I tested it in scratch: 0 problems, 0 warnings, four sizes on each card.

Everything else holds:

- **Both musts are fixed in the source and in the render, and fixed right.** C1 is the engraving, which now reads
  as dunes. C2 is the khejri, which is no longer an acacia.
- **Every should is fixed, or declined in part for a sound reason.**
  - Fixed: C3–C7 and C9.
  - C8: the wedding strip stays where it is.
  - C10: the engine side is central.
- **The rest is clean.**
  - The facts, the weekdays and the Sangeet night's moon are right.
  - The render has 0 problems and 0 warnings. Both films print no warnings.
  - The 6.4 sizes and safe areas pass, and `design.json` is complete.

### What I ran and looked at

**Runs.** All were made after the last change to the source, `assets/postmark.js` at 02:39:20. The finisher's two
contact sheets (02:37) came before that change, so I ran both again.

| Run | Time | Result |
|---|---|---|
| `render-design.cjs` | 02:41 | **0 problems, 0 warnings** (`out/check.json`) |
| `make-film.cjs --contact-only` | 02:45 | **28.263 s** at 76 BPM (3.16 s a bar): open 3, wedding 3 and close 2 bars. `warnings: []` |
| `make-film.cjs --cut save-the-date --contact-only` | 02:46 | **15.632 s**: open 2 and close 2 bars. `warnings: []` |
| Test copy with V1's fix, rendered in scratch (with `studio/lib/craft.js`) | — | **0 problems, 0 warnings** |

**Looked at**, each image once:

- `sheet.png`, `sheet-phone.png` and both contact sheets.
- Crops from the wedding card:
  - the strip at 1×, and the phone render's strip at 3×;
  - the four vignettes at 3×, in pairs;
  - the cancel's edges;
  - the text column at 1×, in two halves;
  - a greyscale copy of the Wedding stamp.
- Crops from the save-the-date:
  - the stamp at 1×, and its engraving at 3×;
  - its ring on the text-free art.
- The text-free art at phone size.
- V1's test render beside the current cards (the Wedding and Sangeet stamps, and the save-the-date's cancel).

**Measured**

- From both `.qa.json` files: the text boxes, sizes, fonts and contrast.
- The ink extents, from `.full.png` against `.art.png`.
- The weekdays, with JavaScript `Date` (UTC).
- The Sangeet night's moon, from the mean synodic month.
- The site palettes' contrast.

### Facts

**The wedding card** matches the slate:

- "Thursday 3 to Sunday 6 February 2028" (the weekend in `events.0.notes`)
- "The Wedding Weekend" (`cards.0.headline`)
- "Mrs. Shalini & Mr. Rajiv Sachdev", "and", "Mrs. Poonam & Mr. Deepak Grover"
- "request the honour of your presence" / "at the wedding of their children"
- "Rhea & Aman"
- "Saturday, 5 February 2028"
- "Pheras at sunset, 6:30 pm" / "Dinner under the stars": the slate's time line, with its " · " set as a line break
- "Sonar Dunes Camp, Jaisalmer"
- the four labels Mehendi, Sangeet, Wedding and Brunch, in the slate's order of the weekend
- the cancel, JAISALMER / 2028

**The save-the-date** carries "Rhea & Aman", "SAVE THE DATE", "Saturday" / "5 February 2028", "Jaisalmer, Rajasthan"
and "Invitation to follow", as `events.1.notes` lists them, and the same cancel.

**Weekdays.** 3 February 2028 is a Thursday, 4 February a Friday, 5 February a Saturday and 6 February a Sunday.

**The moon** on the Sangeet stamp. At 8 pm IST on Friday 4 February 2028 the moon is about 9 days old. It is
two-thirds lit (64–67 %, depending on the new-moon reference) and waxing, so it is lit on the right. The art draws it
63 % lit on the right, so it is right.

**The text itself**

- Every line is ASCII. There is no apostrophe, so there is no straight quote, and there is no non-Latin script.
- Gloock and Outfit draw every node (`fontLoaded` on all of them).
- The date and the cancel use lining figures.
- The only tracking is `.12em`, on SAVE THE DATE.
- The stamps carry no emblem, "India", "Postage" or face value. Nothing imitates a real postal issue.

### The reviewers' findings, checked

| ID | sev. | claimed | in the source | in the render | judgement |
|---|---|---|---|---|---|
| C1 | must | fixed | `PE.engraving` is redrawn. The sky has 3 px rules on a 14–16 px pitch in the upper third, and the sun is clipped clean (r 30). The dune bodies have brinks. The slip faces are hatched at 45° on a 10 px pitch, each line starting on its brink and swelling from 3 to 6 px. The lit sides carry lines and ripple marks. | At 3× the picture reads as engraved dunes under a low sun. The hatching is even and shows no moiré, and the sun's edge is clean. | **Holds.** One could remains: the far range's small sharp dune reads a little like a wave crest at 3× (V4). |
| C2 | must | fixed | The khejri has a 36 px flared foot and lopped limbs cut back to knuckles. Its crown is seven notched tufts with drooping fringes. | At 3× it is a lopped khejri on a dune crest, not an acacia umbrella. On the phone it is a desert tree. | **Holds.** The tufts' even scallops look a little cloud-pruned at 3× (V5, could). |
| C3 | should | fixed | The Wedding stamp has a paper sky and a low sun. The far dunes are in 25 % and carry the cancel's words. The near dune has a sharp brink, with three 26 px ridge tents on it. | A landscape at 1×, in the art and on frame 0 of the main film. | **Holds.** |
| C4 | should | fixed | The fort stands on Trikuta hill, with three round bastions, kangura merlons and moonlit planes in 55 %. The moon is 63 % lit on the right. | It reads as Jaisalmer's fort at night, at 1× and on the phone. | **Holds.** The moon is right for the Sangeet night (Facts). |
| C5 | should | fixed | The cancel is set at 36 px in the ring's ink, `rgba(59,47,74,.85)`. The die is 272 / 248 px on both cards. The wedding ring's centre is at y 247. | JAISALMER sits 25 px inside the inner ring, and the inner ring crosses the columns of holes at an angle. There are 4–5 px of paper between the ring and the Sangeet and Brunch frames. | **Holds in itself, but its 36 px is one of V1's extra sizes.** JAISALMER still crosses the Wedding stamp's two vermilion rules, as a real strike does, and I accept that. The 4–5 px gap cannot widen. Shrinking the die would bring back C5's inner ring riding the holes, and moving it would put the 36 px words on the holes. So I accept that too. |
| C6 | should | fixed | The labels are Outfit SemiBold 34 px, top 386. | The caps run 393–418, between the picture's foot (373) and the frame (435). "Wedding" is 20 / 22 px clear of its frame rules. | **The placement holds. The size is V1's fifth.** It is 2 px from the cancel's 36 px, on the same stamp. |
| C7 | should | fixed | The weekend line is Outfit 400 and the date Gloock 60. There are 20 px before the request. The "and" is Gloock 40. | The date's ink runs 1236–1297 and the names' 1052–1148. | **Holds.** The Gloock "and" is the darkest small word on the card (V6, could). |
| C8 | should | save-the-date fixed; wedding footer only | Wedding: the time and venue start at top 1420. Save-the-date: the stamp's top is at y 144, and the small print ends at 1570. | The wedding column has no slack: the date ends at 1297 of the film's 1300. | **The decline holds.** Lowering the strip would push the date past 1300 or take back C7's group space, and the strip is art, not essential text. |
| C9 | should | fixed | The save-the-date is on the wedding card's grid: the stamp spans x 72–618, y 144–799, and the text starts at x 80. "5 February 2028" is Gloock 120. | The date's ink reaches x 950. The names are 100 and "Saturday" 60, which gives 3:1 against the 40 px details. | **The layout holds. Its 120 px hero, with C5's 36, makes the save-the-date's fifth size (V1).** |
| C10 | should (central) | designer side fixed | `film.bars` is {wedding: 3}, so the film runs 28.263 s. | The card still rebuilds at 9–11 s, and the strip shows bare at 19 s before the close re-strikes. | **Holds as far as this design reaches.** The rest is central (V2). |
| C11 | could | fixed | `Saturday<br><span class="hero">5 February 2028</span>` is one `date` element. | The cut's frame 0 shows "Saturday / 5 February 2028". | **Holds.** |
| C12 | could | fixed | The camel has a saddle frame with pommels, and a square cloth with a border and tassels. | At 3× it is a saddled camel, with no dome. | **Holds.** |
| W1 | could (central) | recorded as central | — | Frame 0 of both films shows the ring without its words. | **Holds.** The words must stay live text, so the fix is central (V3). |
| W2 | could | done | — | The finisher's sheets came before the last change to `postmark.js`. I ran both again at 02:45–02:46, with no warnings. | **Holds** now. |

### My own hunt: one must (V1)

- **AI look, clip-art, generic: none.**
  - Nothing glows, and there is no gradient and no shadow on the type.
  - The four vignettes are three flat tints of one blue. The engraving is line work with swelling hatches.
  - The ring is starved through a mask and leaves a ghost impression. The perforations are true holes, with a hole
    at every corner and a torn edge.
  - On the phone the card reads as a strip of four stamps cancelled at Jaisalmer, not as a stamp icon.
  - Each picture is Jaisalmer's own: the khejri, the fort on Trikuta hill, Sam's dunes and camp, and a saddled camel.
- **Facts and script lines: correct** (see Facts). The slate gives no script lines.
- **Shaping and fallback: none.** The cards are in Latin only, drawn by two web families.
- **Small text: readable.**
  - The smallest line is 34 px (the labels), about 12 px on a 390 px phone. Every line reads on `sheet-phone.png`.
  - The lowest contrast is 7.17:1, the cancel on the 25 % tint.
- **Type sprawl: five sizes on each card.** This is V1.
- **Culture: no error.**
  - The card prints no invocation and no deity, so it suits any faith.
  - The weekend runs Mehendi, Sangeet, Wedding and Brunch from Thursday to Sunday.
  - Pheras at sunset suit a destination camp wedding, as the culture review accepts.
  - The card uses one honorific system.
- **Cut off: nothing.**
  - The QA clips nothing.
  - The text boxes span x 80–946 and y 224–1581 on the wedding card, and x 80–955 and y 618–1570 on the save-the-date.
- **Text-free art: complete.** Both `.art.png` files are whole pictures: the strip with its four vignettes and the
  ring, and the big stamp with its engraving, frame, ring and bars.
- **One hand: yes.**
  - One script (`assets/postmark.js`) draws both cards. They share the perforation, the three tints of one blue, the
    vermilion frame, the die (272 / 248) and the ring's ink.
  - Both cards range left at x 80, under a perforation line at x 72.
  - The wedding card strikes a ring alone, and the save-the-date a duplex with five bars. They read as two handstamps
    of one office, and the wedding card's divider is the same five bars.

### Brief 6.4, on both cards

| Check | Rule | Wedding | Save-the-date |
|---|---|---|---|
| Latin date, time and venue | 40 px or more | weekend line 40, date 60, time and venue 40 | "Saturday" 60, date 120, venue 40 |
| Names | 96–160 px | 120 | 100 |
| Labels and notes | 30 px or more | labels 34, cancel 36, hosts and request 40 | title 40, note 40, cancel 36 |
| Essential text | x 72–1008, y 144–1700 | boxes x 80–946, y 224–1581 | boxes x 80–955, y 618–1570 |
| Names and date | y 600–1300 | ink 1052–1148 and 1236–1297 | ink 877–957 and 1098–1298 |
| Canva | lone short lines 34 px or more; tracking .16em or less | 34 px; no tracking | 36 px; .12em |

### The films

**Main film** (`films/16-postmark-edition/out/contact.png`, 28.263 s)

- Frame 0 shows the strip with its four pictures and the ring, then the names and the date. The Wedding stamp is now
  a landscape (C3).
- The cancel's words land a few seconds after the ring (V3).
- The card rebuilds at 9–11 s, and the strip shows bare at 19 s before the close re-strikes (V2).
- The close shows the whole card.

**The save-the-date cut** (`films/16-postmark-edition-save-the-date/out/contact.png`, 15.632 s)

- Frame 0 shows the stamp, the names and "Saturday / 5 February 2028" (C11).
- The cancel's words and the small print arrive by about 3 s, and the cut ends on the whole card.
- It runs 0.6 s over brief 6.3's 10–15 s, which is the engine's floor at 76 BPM (V7).

**Film block.** It is the slate's, plus `bars`:

- `pahadi-bansuri` in B♭, seed 139, with fade transitions and `arch` null;
- particles none on every scene;
- vignette 0, parallax 0, shimmer 0 and grain 0.02;
- `bars` {wedding: 3}.

### design.json

**It is complete for the website pack.** Both cards carry a `site` block: `lettering` serif, `emphasis` names,
`align` left, `backdrop` none, a palette and a `textZone`. `align: left` is a listed value in `docs/template-packs.md`.

| Card | Ink | Soft | Accent | Accent2 (a fill) | `textZone` |
|---|---|---|---|---|---|
| Wedding | 12.30:1 | 8.40:1 | 5.92:1 | #3b2f4a | {7, 26, 86, 68} |
| Save-the-date | 9.61:1 | 5.42:1 | 5.34:1 | #c3c5c6 | {7, 45, 86, 50} |

**It is complete for the film.** The block carries the preset, tonic, seed, bars, transition, arch, particles,
parallax, vignette, shimmer and grain.

**Credits** is `[]`, which is right: the art is all vector, and `assets/` holds only `postmark.js`. `fonts` lists
Gloock and Outfit.

### Remaining

**V1 · must · both cards · five type sizes per card (brief A20; STUDIO.md, Typography).**

- **The problem.**
  - The wedding card sets 120 / 60 / 40 / 36 / 34 px, and the save-the-date 120 / 100 / 60 / 40 / 36 px.
  - A20 fails a card at more than four sizes. It is an A item, so this is a must.
  - On the wedding card, the 34 px labels and the 36 px cancel are both Outfit SemiBold, on the same Wedding stamp
    and 2 px apart. That is a near miss, not a step.
  - The QA does not count sizes. It also reports the date's 120 px span under its node's 60 px, so its size list for
    the save-the-date shows only four.
- **The fix** (tested in scratch: 0 problems, 0 warnings).
  1. In `wedding.html`:
     - line 20: in `.label{…}`, change `font-size:34px` to `font-size:36px`;
     - lines 33–36: change each label's `top:386px` to `top:385px`.

     The wedding card becomes 120 / 60 / 40 / 36, and the strip's small lettering is one size. The labels' ink runs
     y 394–427: 9 px under the ring's foot (385) and 8 px over the frame rule (435). "Wedding" is 16 / 18 px clear of
     its frame rules, Mehendi 20 / 21, Sangeet 21 / 22 and Brunch 33 / 33.
  2. In `save-the-date.html`:
     - line 23: in `.cancel{…}`, change `font-size:36px` to `font-size:40px`. This is the slate's size: "grow the
       postmark, never make the type smaller".
     - line 31: change JAISALMER's `top:623px` to `top:621px`;
     - line 32: change 2028's `top:667px` to `top:670px`;
     - line 57, the engraving's clear box: change `cancel.cx - 104` to `cancel.cx - 112`, `cancel.cx + 104` to
       `cancel.cx + 112`, and `cancel.cy + 64` to `cancel.cy + 68`.

     The save-the-date becomes 120 / 100 / 60 / 40.
     - JAISALMER's ink runs x 310–523, y 627–656. Its corners sit 14.5 px inside the inner ring of the grown die;
       C5's complaint was 8 px on the old 260 / 236 die.
     - 2028's ink runs x 371–461, y 676–705.
     - The contrast is 10.91:1.
  3. Keep the wedding card's cancel at 36 px. At 40 px JAISALMER would be 213 px wide inside a 234 px stamp, with its
     J and R about 4 px from the holes. The two cards already strike different handstamps (a ring alone, and a duplex
     with bars), so lettering of 36 px on one and 40 px on the other is what one office's two handstamps would show.
  4. I do not recommend the other route to four sizes: keeping the 36 px cancel and setting "Saturday" at 40 px. It
     undoes C9's 60 px step.
- **The check.**
  1. Render, and expect 0 problems.
  2. Count the sizes, spans included: the wedding card should show 120 / 60 / 40 / 36 and the save-the-date
     120 / 100 / 60 / 40.
  3. Look at the "Wedding" label under the ring, and at the save-the-date's cancel, at 2×.
  4. Re-run both contact sheets, because the cut's cancel words change size.

**V2 · should · main film · central (`films/make-film.cjs` or `films/_engine/invite.js`).**

- **The problem.** This is C10's remainder, and the same engine behaviour as V1 in `D19-verify.md`. The open and the
  card scene show the same card, and the engine crossfades the finished card into a scene that rebuilds it. As a
  result, the card rebuilds at 9–11 s, and the strip shows bare at 19 s before the close re-strikes.
- **The fix.** Take either route from V1 in `D19-verify.md`:
  - In `make-film.cjs`, when the main film's `order` is the open card alone, drop the card scene, give its bars to the
    open (open 6 and close 2, still 28.263 s), and write `close_full: true`.
  - Or, in `invite.js`, when two consecutive scenes show the same card, skip the transition and plan every line as
    poster.
- **The check.** Frames 9–11 s and 19–21 s show the whole card.

This does not hold back the cards or the cut.

**V3 · could · both films · central (`films/_engine/invite.js`).**

- **The problem.** This is W1's remainder. Frame 0 (the poster, and the WhatsApp preview) shows the cancel ring
  without JAISALMER and 2028, and the words land a few seconds later.
- **The fix.** Either:
  - keep `#postmark` hidden until the cancel's words arrive, and land all three together; or
  - let a design mark its cancel's words as poster lines, for example with a `data-poster` attribute that the poster
    filter in `textPlan()` honours.

**V4 · could · save-the-date · the far range's sharp dune (`assets/postmark.js`, line 394).**

- **The problem.** Its brink tucks back under the summit (x 258 → 257 → 258 → 261), so at 3× the small dark face reads
  a little like a curling wave.
- **The fix** (untested). Run the brink down toward the viewer, as the near dunes' brinks do:
  `brink: [[258, 206], [257, 214], [255, 223], [252, 232]]`.
- **The check.** Look at it at 3×, and on the cut's frame 0.

**V5 · could · wedding · the Mehendi khejri's tufts (`assets/postmark.js`, `tuft()`, line 150).**

- **The problem.** Each tuft's top alternates lobe and notch at a fixed depth:
  `k = i % 2 ? 0.8 + 0.07 * rnd() : 1 + 0.06 * rnd()`. So all seven tufts carry the same even scallop, and at 3× the
  crown looks a little cloud-pruned. At 1× and on the phone it reads as a tree.
- **The fix** (untested).
  - Vary the depth: `k = i % 2 ? 0.72 + 0.16 * rnd() : 0.94 + 0.16 * rnd()`.
  - Jitter each inner vertex's angle by up to a third of a step.
- **The check.** Compare it with the current tree at 3×.

**V6 · could · wedding · the Gloock "and" (`wedding.html`, line 42). The art director decides.**

- **The problem.** Gloock at 40 px is the darkest small word on the card, so the eye stops on "and" between the two
  host lines (P11). C7 asked for it as the connective.
- **The fix.** Change `class="tx gl"` to `class="tx"`, which sets it in Outfit 400, the host lines' weight. No size
  changes.

**V7 · could · the save-the-date cut · central (`films/make-film.cjs`).**

- **The problem.** The cut runs 15.632 s, 0.6 s over brief 6.3's 10–15 s. That is two bars each for the open and the
  close at 76 BPM, plus the 3 s ending. It is the same engine floor as in D17, D18 and D20.
- **The fix.** It is central, with D17's VP9.
  - On the design side, and only with the art director's nod, `film.bpm` would bring the cut inside the range at a
    slightly quicker bansuri:

    | `film.bpm` | Cut | Main film |
    |---|---|---|
    | 80 | 15.0 s | 27.0 s |
    | 84 | 14.4 s | 25.9 s |

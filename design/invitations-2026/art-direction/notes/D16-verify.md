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

## Round 2 (7 December 2026)

I am the verifier, as in round 1. I changed nothing in the design or film folders except the outputs that my render
and my two contact-sheet runs rewrite, and my render came out byte for byte as the finisher's: git shows no change in
either folder. Crops, measurements and my scripts are in the scratch folder `work/D16/verify2/`, outside the
repository.

### Verdict

**Ships. No must and no should remains in the design.**

- **V1, the must, is fixed, and fixed right.** Each card now sets four sizes, spans included: the wedding card
  120 / 60 / 40 / 36 px and the save-the-date 120 / 100 / 60 / 40 px. The strip's small lettering is one size, and the
  save-the-date's cancel is back at the slate's 40 px.
- **The three coulds that were taken (V4, V5, V6) are fixed, and each is better.**
- **The three declines hold.** V2 (should) and V3 (could) live in the shared film engine. V7 (could) is the art
  director's tempo.
- **My own hunt found nothing new in the cards, at any severity.** The render has 0 problems and 0 warnings, both
  films print no warnings, the 6.4 sizes and safe areas pass, and `design.json` is complete.
- **What remains is central, or the art director's** (see "Remaining"). One should is new (V8). The film block's
  `bars` will not fit the staged engine when `films-next/` is promoted, and at 76 BPM no `bars` fits it cleanly. With
  the art director's nod, `"bpm": 84` and no `bars` fits both engines and also closes V7.

### What I ran and looked at

The sources last changed at 03:11:05 (`wedding.html` and `assets/postmark.js`), 03:10:33 (`save-the-date.html`) and
02:27:55 (`design.json`). Every run below came after that.

| Run | Time | Result |
|---|---|---|
| `render-design.cjs` | 03:22 | **0 problems, 0 warnings.** Every output has the same md5 as the finisher's 03:15 render. |
| `make-film.cjs --contact-only` | 03:26 | **28.263 s** at 76 BPM: open 3, wedding 3 and close 2 bars. No warnings. |
| `make-film.cjs --cut save-the-date --contact-only` | 03:26 | **15.632 s**: open 2 and close 2 bars. No warnings. |
| The staged `films-next/make-film.cjs` timing, read-only | 03:27 | Its own `planFilm`, fed the card layers that the live runs exported. It writes nothing. See V8. |
| The live `make-film.cjs` timing rules (lines 80–120), replayed in scratch | 03:42 | Reproduces both live runs to the millisecond, then tries other `bpm` and `bars`. See V8. |
| `make-site-pack.cjs` into scratch, then `scripts/import-templates.mts --dry-run` | 03:29 | 1 template added, 0 errors, 0 warnings. |

**Looked at**, each image once:

- `sheet.png`, `sheet-phone.png` and both contact sheets;
- crops from the wedding card: the strip at 1×, the phone render's strip at 3×, the Mehendi khejri at 3× beside the
  Wedding stamp at 2×, and the text column at 1×;
- the save-the-date's stamp at 1×;
- both `.art.png` files side by side.

**Measured**

- the sizes, from both `.qa.json` files, with the save-the-date's 120 px span;
- the ink of the labels and of both cancels, from `full.png` against `art.png`;
- the contrast, the weekdays, the Sangeet night's moon and every code point;
- the site palettes on each text zone.

### The round-1 findings, checked

| ID | sev. | claimed | in the source | in the render | judgement |
|---|---|---|---|---|---|
| V1 | must | fixed | Wedding: `.label` is 36 px and the four label tops 385; the cancel stays 36 px. Save-the-date: `.cancel` is 40 px, JAISALMER's top 621 and 2028's 670. The engraving's clear box is `cancel.cx ∓ 112`, and its foot `cancel.cy + 68`. | The sizes are 120 / 60 / 40 / 36 and 120 / 100 / 60 / 40. "Wedding" (ink x 585–727, y 394–427) sits 9 px under the ring's foot, 15 / 18 px inside its side rules and 6–7 px over the bottom rule. The save-the-date's JAISALMER (x 310–523, y 627–656) is 14.5 px inside the inner ring. The worst contrast is 10.21:1 on the labels and 10.91:1 on the save-the-date's cancel. | **Holds.** At 1× and on the phone the labels read as lettering on stamps, one size with the cancel, and the save-the-date's 40 px words still read as a strike. The wider clear box redrew the slope's ripple marks (32 where there were 40), and the slope still reads as sunlit dunes. |
| V2 | should (central) | declined: central | `films/_engine/invite.js` is unchanged since 6 December, 17:56. Line 402 still pushes the incoming fade in from `lerp(1.04, 1, e)`, and `make-film.cjs` line 129 still writes `close_full` only for `--cut`. | The sheet still shows the strip double-exposed at 9 s, the card rebuilding at 9–11 s and the strip bare at 19 s. | **The reason holds.** No `design.json` field reaches the push or the scene plan. D18's route (`"order": []`) bends `order`, which PRODUCTION.md keeps for a community's function order, and on the live engine it would still leave the strip bare at 19 s. D19's verifier ruled the same decline sound. |
| V3 | could (central) | declined: central | The cancel's words stay live text with the role `note`. No `data-poster` key was added, which no engine reads. | Frame 0 of both films still shows the ring without its words. They land at about 4 s in the main film and 2 s in the cut. | **The reason holds.** Only the engine's poster filter can put them on frame 0, and the staged engine's `POSTER_ROLES` (line 71) still leave out `note`. |
| V4 | could | fixed | `brink: [[258, 206], [257, 214], [255, 223], [252, 232]]` | The far range's small dune now drops its slip face toward the viewer. Nothing curls. | **Holds.** |
| V5 | could | fixed | In `tuft()` the lobes take `0.94 + 0.16 * rnd()` and the notches `0.72 + 0.16 * rnd()`. The inner vertices shift by up to a third of a step, and the end vertices stay. It is still seeded. | At 3× the seven tufts have lobes of different depths and no common scallop. At 1× it is the same lopped khejri. | **Holds.** |
| V6 | could | fixed | The "and" is `class="tx"`: Outfit 400 at 40 px, top 753, on the hosts' 48 px pitch. | The three host lines read as one group. | **Holds.** It takes back C7's Gloock connective, and the finisher records the one-class way back for the art director. |
| V7 | could (central) | declined: the art director's tempo | The film block keeps the preset's 76 BPM. | The cut runs 15.632 s. | **The reason holds.** The slate leaves the tempo to the preset. V8's tempo would close it. |

Round 1's C1–C12, W1 and W2 still hold. Nothing they rest on changed except V1's sizes and V4's and V5's lines.

### My own hunt: nothing new

- **AI look, clip-art, generic: none.** At 1× and on the phone the wedding card is still a strip of four se-tenant
  stamps cancelled at Jaisalmer, in flat tints of one blue under a starved ring. The save-the-date is still one
  line-engraved stamp. Nothing glows, and no type carries an effect.
- **Facts: correct.**
  - All 26 text nodes are ASCII and match the slate word for word. The slate gives no script lines.
  - 3–6 February 2028 run Thursday to Sunday, and 5 February 2028 is a Saturday.
  - The Sangeet night's moon is about 64 % lit and waxing. The art draws it 63 % lit on the right.
- **Shaping and fallback: none.** The cards are in Latin only, in Gloock and Outfit, and every node reports
  `fontLoaded`.
- **Small text: readable.**
  - The smallest size is 36 px (the labels and the wedding cancel), about 13 px on a 390 px phone. Every line reads on
    `sheet-phone.png`.
  - The lowest contrast is still 7.17:1, the wedding cancel on the 25 % tint.
- **Type: two families and four sizes per card.** The only tracking is `.12em`, on SAVE THE DATE.
- **Culture: no error.** Nothing that bears on it changed since round 1.
- **Cut off: nothing.** The QA clips nothing. The boxes are in the 6.4 table.
- **Text-free art: complete.** Both `.art.png` files are whole pieces.
- **One hand: yes.** One script draws both cards, with one die (272 / 248), one ring ink, one blue and one vermilion.
  The two cancels letter at 36 and 40 px, the most each stamp holds, as two handstamps of one office would.

### Brief 6.4, on both cards

| Check | Rule | Wedding | Save-the-date |
|---|---|---|---|
| Latin date, time and venue | 40 px or more | weekend line 40, date 60, time and venue 40 | "Saturday" 60, date 120, venue 40 |
| Names | 96–160 px | 120 | 100 |
| Labels and notes | 30 px or more | labels 36, cancel 36, hosts and request 40 | SAVE THE DATE 40, note 40, cancel 40 |
| Sizes per card (A20) | four or fewer | 120 / 60 / 40 / 36 | 120 / 100 / 60 / 40 |
| Essential text | x 72–1008, y 144–1700 | boxes x 80–949, y 224–1581 | boxes x 80–955, y 616–1570 |
| Names and date | y 600–1300 | ink 1052–1148 and 1236–1297 | ink 877–957 and 1098–1298 |
| Canva | lone short lines 34 px or more; tracking .16em or less | 36 px; no tracking | 40 px; .12em |

### The films

- **Main film** (`films/16-postmark-edition/out/contact.png`, 28.263 s). It reads.
  - Frame 0 is the strip with its pictures and the ring, then the names and the date.
  - The cancel's words land at about 4 s, and the open shows the whole card by about 6 s.
  - Then comes the live engine's V2: the double exposure at 9 s, the rebuild at 9–11 s and the bare strip at 19 s.
  - It ends on the whole card.
- **The save-the-date cut** (`films/16-postmark-edition-save-the-date/out/contact.png`, 15.632 s). Frame 0 is the
  stamp, the names and "Saturday / 5 February 2028". The cancel's words and the small print arrive by about 3 s, and
  it ends on the whole card.
- **Neither run prints a warning.** The film block is as in round 1.

### The staged engine (`films-next/`)

I replayed D16's timing on the staged make-film, read-only, as D17's verifier did. Three things change for D16 when it
is promoted.

- **The fade's push goes.** The staged `transition` draws `fade` as a plain cross-fade at zoom 1 (line 544), so the
  double exposure at 9 s goes.
- **The rebuild and the re-strike stay (V2).** The staged card scene still re-reveals every line from `card_start`,
  and the close re-fades its group-3 lines from `close_start`. Only a one-card cut's close carries the card over.
- **The `bars` no longer fit (V8).** The staged open is the poster alone, in two bars. Then the make-film checks each
  card's still time against its hold. With the block as it is, it warns: "wedding: 3 bars leave 4.51 s of still,
  complete text, 3.49 s short of its 8.0 s hold (bars set in design.json)".

| `film.bpm` | `film.bars` | Main film (open, wedding, close) | Wedding still / hold | Cut | Staged warnings |
|---|---|---|---|---|---|
| (76) | {wedding: 3}, as now | 25.13 s (2, 3, 2) | 4.51 / 8.0 s | 15.63 s | hold short; cut over 15 s |
| (76) | none | 31.43 s (2, 5, 2) | 10.83 / 8.0 s | 15.63 s | main over 30 s; cut over 15 s |
| (76) | {wedding: 4} | 28.27 s (2, 4, 2) | 7.67 / 8.0 s | 15.63 s | hold 0.33 s short; cut over 15 s |
| 80 | none | 30.00 s (2, 5, 2) | 10.04 / 8.0 s | 15.00 s | none |
| 84 | none | 28.73 s (2, 5, 2) | 9.33 / 8.0 s | 14.43 s | none |

On the live engine the same settings give: 84 BPM with no `bars`, 28.714 s (open 3, wedding 4, close 2) and a
14.429 s cut; 80 BPM with no `bars`, 30.000 s and 15.000 s; 76 BPM with no `bars`, 31.421 s.

### design.json

**It is unchanged since round 1, and complete.**

- **Website pack.** Both cards carry a `site` block, and my scratch pack imports with 0 errors and 0 warnings. These
  are the palettes on each text zone, measured on the rendered art. Each cell gives the zone mean (the importer's own
  measure), then the 1st-percentile pixel:

  | Card | Ink | Soft | Accent |
  |---|---|---|---|
  | Wedding | 12.48 / 12.30 | 8.53 / 8.40 | 6.01 / 5.92 |
  | Save-the-date | 9.16 / 8.53 | 5.16 / 4.81 | 5.09 / 4.74 |

  Round 1's save-the-date figures (9.61, 5.42, 5.34) were measured against the flat stone colour, `#efe9dd`. The
  rendered paper is a little darker. Every figure still clears 4.5:1.
- **Film.** The block carries the preset, tonic, seed, bars, transition, arch, particles, parallax, vignette, shimmer
  and grain. V8 asks the art director for a `bpm`.
- **Credits** is `[]`, which is right for all-vector art. `fonts` lists Gloock and Outfit.

### Remaining (all central, or the art director's)

None of these holds back the cards, or the films' design side. They are listed in the order the central film pass
meets them.

**1. V2 · should (central) · main film · the fade's push, the rebuild and the bare strip.**

- **The problem.** This is C10's remainder. On the live engine (`films/_engine/invite.js`):
  - at 9 s the fade pushes the incoming copy in from 1.04 (line 402), so the strip double-exposes at two scales;
  - the card scene then rebuilds the card the open has just built, from an empty ring and unlabelled stamps (9–11 s);
  - at 19 s the strip shows bare before the close re-strikes the cancel's words and the labels.
- **The fix.**
  1. Render D16's master film only on the promoted `films-next/` engine. Its `fade` (line 544) is a plain cross-fade
     at zoom 1, which removes the double exposure. This is the same gate as D17's C2.
  2. The rebuild and the re-strike stay on the staged engine. In the engine that renders the master, take either
     route from V1 in `D19-verify.md`:
     - drop the card scene of a one-card main film, give its bars to the open, and write `close_full`;
     - or, when two consecutive scenes show the same card, skip the transition and plan every line as poster.
- **The check.** On the master at 100 %, no frame of either transition shows the strip twice. Once struck, the
  cancel's words and the four labels stay on screen to the end.

**2. V8 · should (the art director, then central) · both films · `bars` and the tempo (`design.json`, film block).**

- **The problem.** This is new in round 2, and it comes from the staged engine (see "The staged engine").
  - With the block as it is, the promoted make-film warns that the wedding holds 4.51 s of its 8.0 s.
  - Deleting `bars` alone, as D17's V2 does, gives 31.43 s, over brief 6.3's 30 s, and that warns too.
  - At 76 BPM no `bars` fits the staged engine without a warning, and its cut warns at 15.6 s (V7).
- **The fix.**
  - **With the art director's nod (preferred).** In the film block, add `"bpm": 84` and delete `"bars"`, as one
    change. It fits both engines, so it can go in now or with the promotion:
    - on the live engine: main film 28.714 s (open 3, wedding 4, close 2 bars), cut 14.429 s;
    - on the staged engine: main film 28.73 s (open 2, wedding 5, close 2 bars), the wedding still for 9.33 s of its
      8.0 s hold, cut 14.43 s, and no warnings.

    `"bpm": 80` also fits, but it sits on both limits: 30.00 s and 15.00 s on both engines.
  - **Without the nod.** Leave the block until the promotion. In the same step, set `"bars": {"wedding": 4}`. That
    gives 28.27 s on the staged engine, which still warns 0.33 s short of the hold, and the cut still warns at 15.6 s.
  - **Do not delete `bars` at 76 BPM on either engine.** The main film would run 31.4 s.
- **The check.** Run `make-film.cjs --contact-only` for both films, on the engine in use. Expect about 28.7 s and
  14.4 s, and no warnings.

**3. V3 · could (central) · both films · the ring without its words on frame 0.**

- **The problem.** This is W1's remainder. Frame 0 of both films, which is the WhatsApp preview, shows the cancel's ring
  without JAISALMER and 2028. The words land at about 4 s in the main film and 2 s in the cut. The staged engine's
  `POSTER_ROLES` (line 71) leave out `note`, so the promotion does not cure it.
- **The fix.** In the engine that renders the master, either:
  - honour a poster flag on a line (for example `data-poster`, read by the open's poster filter), then mark the
    cancel's two words on both cards (and the wedding card's four labels, if the art director wants the preview's
    stamps labelled); or
  - keep `#postmark` hidden until its words arrive, and land all three together.
- **The check.** Frame 0 of both films shows JAISALMER and 2028 inside the ring.

**4. V7 · could (the art director) · the save-the-date cut · 15.632 s.**

- **The problem.** The cut runs 0.6 s over brief 6.3's 10–15 s, the engine's floor at 76 BPM. On the staged engine it
  becomes a warning.
- **The fix.** V8's preferred fix (`"bpm": 84`) brings the cut to 14.43 s on both engines. Without it, the cut goes
  with D17's VP9 (central).

## Art director's rulings (7 December 2026)

I am the verifier for the one ruling, AD1. I changed nothing in the design or film folders except the outputs that my
render and my two contact-sheet runs rewrite, and they came out byte for byte as before: the cards as in round 2, the
contact sheets as the finisher's 03:47–03:48 runs. Nothing in `films-next/` was run. My scripts, logs, stills and
measurements are in the scratch folder `work/D16/adv/`, outside the repository.

### Verdict

**AD1 is in, and done well. Ships: no must and no should remains in the design, and the ruling closes V8 (should) and
V7 (could).**

- **The source is the ruling and nothing else.** The film block gained `"bpm": 84` and lost `"bars": {"wedding": 3}`
  in one change (git: one line in, three out). No card, asset or other `design.json` field changed.
- **Both films fit the live engine.** The main film runs 28.714 s and the cut 14.429 s, inside brief 6.3's 20–30 s and
  10–15 s, and `make-film.cjs` prints `warnings: []` for both: the ruling's "about 28.7 s" and "about 14.4 s".
- **The score really is at 84 BPM.** The audio's own bar pulse is 2.855 s; the 84 BPM bar is 2.857 s and 76 BPM's is
  3.158 s. It was recomposed, not relabelled.
- **Every line is on screen long enough to read**, measured frame by frame on the live engine.
  - The tightest is the open's venue line: 2.30 s on screen, against the 1.59 s it needs.
  - The card scene now holds the whole card still for 7.97 s. The finisher's replay gives 7.65 s now, and gave 5.39 s
    at 76 BPM.
- **The cards are untouched.** The render has 0 problems and 0 warnings, and every PNG and QA file has round 2's md5.
  Brief 6.4 and both `site` blocks stand as in round 2.
- **What remains is central and unchanged:** V2 (should) and V3 (could). One tooling note is new (V9, could, central).
  See "Remaining".

### What I ran and looked at

| Run | Time (UTC) | Result |
|---|---|---|
| `git diff`, read-only, on `design.json` and both `film.json` | — | `design.json`: `"bpm": 84` added, `"bars": {"wedding": 3}` deleted. The two `film.json`: the tempo, the 0.893 s fade (was 0.900), the wedding's 4 bars (was 3) and the lengths. |
| `render-design.cjs` | 03:57 | 0 problems, 0 warnings, but the wedding card's outputs were not byte-identical to round 2 (V9). |
| `render-card.cjs … wedding.html --out work/D16/adv/rr1`, then `rr2` | 03:59 | `wedding.full`, `.art` and `.phone` byte-identical to round 2, twice. |
| `make-film.cjs --contact-only` | 04:02 | 28.714 s, 29 frames, `warnings: []`. The contact sheet is the finisher's, byte for byte. |
| `make-film.cjs --cut save-the-date --contact-only` | 04:02 | 14.429 s, 15 frames, `warnings: []`. The contact sheet is the finisher's, byte for byte. |
| `linewin.cjs` (mine) on each film's own page | 04:04–04:05 | Each text item's visibility every 1/30 s. See "Every line reads". |
| `ffprobe`, `ffmpeg` (`astats`, `silencedetect`) and `tempo.py` (mine) on both `music.wav` | — | Length, level, tail and pulse. See "The score". |
| `render-design.cjs` | 04:08 | **0 problems, 0 warnings.** Every PNG and QA file has round 2's md5 (the PDFs differ on every render). `out/` holds this render. |

**Looked at**, each image once:

- `sheet.png`, both cards at full size, as verified in round 2;
- both contact sheets: the main film's 29 frames and the cut's 15;
- `variance-zoom.png`: the 03:57 render's Outfit lines at 3×, beside round 2's.

I did not open `sheet-phone.png` again: the cards and their phone renders have round 2's md5. The stills that my script
saved between the sheet's seconds are in `work/D16/adv/stills/`. I measured those moments instead of looking at them.

### AD1, checked

| ID | ruling | in the source | in the render | judgement |
|---|---|---|---|---|
| AD1 | Add `"bpm": 84` and delete `"bars"` in the same change. Run both contact sheets on the live make-film: about 28.7 s and 14.4 s, and no warnings. No line left unreadable. | The block reads `"preset": "pahadi-bansuri", "tonic": "Bb", "seed": 139, "bpm": 84, "transition": "fade", "arch": null`, then particles all `none`, parallax 0, vignette 0, shimmer 0 and grain 0.02. That is `slate.json`'s D16 film block field for field, plus the ruled tempo. No `bars`. | Main film 28.714 s: open 3, wedding 4 and close 2 bars of 2.857 s, with a 0.893 s fade. Cut 14.429 s: open 2 and close 2 bars. Both print `warnings: []`. Every scene starts on a whole bar: the wedding at 8.571 s, the close at 20.000 s, and the cut's close at 5.714 s. The music ends at 25.714 s and 11.429 s, then rings out. | **Holds.** It is the ruling exactly, in one change, and on the live engine it does what the ruling expected. |

Every figure I checked in the finisher's account in `D16-fixes.md` matches: the lengths, the bars, the fade, the scene
starts, the contact sheets' frames and the transition frames' one-second shift.

### Every line reads

**How I measured.**

- My script opens each film's own page (`index.html?render=1&fps=30`) on the live engine. It calls the renderer's
  `seek()` every 1/30 s.
- For each text item, it takes the line's ink: the pixels where the complete card differs from its art by more than
  48 levels. It then measures how much of that ink is on screen (1 means complete and settled).
- A line counts as readable at 0.9 or more. Its reading time is its characters at 17 a second (`video.md` §3.1).
- Before about 5 s the open is still easing in from 1.03, so the measure undercounts there. The names and the date are
  on frame 0 as the poster, though they reach 0.9 only from 3.5 s and 4.1 s.

**Main film, 28.714 s** (windows at 0.9 or more):

| Line | Reading time | Open | Card scene | Close |
|---|---|---|---|---|
| "Sonar Dunes Camp, Jaisalmer" | 1.59 s | 5.53–7.83 s (2.30 s) | 11.30–19.27 s (7.97 s) | not in the close |
| "Dinner under the stars" | 1.29 s | 5.27–7.83 s (2.57 s) | 11.20–19.27 s (8.07 s) | not in the close |
| "Pheras at sunset, 6:30 pm" | 1.47 s | 5.07–7.83 s (2.77 s) | 11.13–19.27 s (8.13 s) | not in the close |
| "Saturday, 5 February 2028" | 1.47 s | poster; 0.9 from 4.07 s | 11.03–19.27 s (8.23 s) | 22.30–28.70 s (6.40 s) |
| "Rhea & Aman" | 0.65 s | poster; 0.9 from 3.53 s | 10.70–19.27 s (8.57 s) | 21.87–28.70 s (6.83 s) |
| The other 14: the weekend line, divider, title, the hosts and "and", the request, the four labels, JAISALMER and 2028 | 2.12 s at most | 3.30 s or more | 8.87 s or more | the labels and the cancel 6.80 s or more |

- **The essentials are in the first 10 s** (brief 6.3). The names and the date are there from frame 0. The venue is
  complete at 5.53 s and read by about 7.1 s.
- **The open's last line is the tightest, and it still reads.** It has 2.30 s before the fade: 1.4 times its 1.59 s,
  and over the 2.09 s that `video.md`'s half-second margin would ask. It comes back for 7.97 s in the card scene.
- **The card scene gains most.** Its four bars hold the complete card still for 7.97 s by this measure. At three bars of
  76 BPM, the finisher's replay gave 5.39 s.
- **The dips are V2's.** The gaps between the windows are V2's fade, rebuild and re-strike:
  - from 7.83 s until each line is rebuilt, between 8.97 s and 11.30 s;
  - from 19.27 s until the close brings back its lines (the labels, the cancel, the names and the date), by
    21.5–22.3 s. The other lines leave with the card scene, as the engine's close plans.

  It is the same behaviour as in round 2. The open is shorter and the card scene longer, so the first gap comes one
  second earlier and the second one second later.

**The save-the-date cut, 14.429 s.**

- Every line reaches 0.9 by 3.13 s and holds to the end.
- There is no dip at the 4.8 s fade, because the cut's close carries the card over.
- The shortest window is "Invitation to follow": 11.27 s, against the 1.18 s it needs.
- The names and "Saturday / 5 February 2028" are on frame 0.

### The score

- **Length and level.** Both `music.wav` files are exactly the films' lengths: 28.714 s and 14.429 s, 48 kHz stereo.
  - The peak is −3.0 dBFS. The RMS is about −18.3 dB in the main film and −17.2 dB in the cut. Nothing clips.
  - The only stretch below −50 dB is the last 0.54 s (main) and 0.45 s (cut). That is the tail of the ring-out after
    the music ends at 25.714 s and 11.429 s, so there is no gap and no hard stop.
- **The tempo is in the audio, not only in the label.** An onset autocorrelation of each file peaks at 2.855 s (main)
  and 2.860 s (cut).
  - The 84 BPM bar is 2.857 s.
  - At 76 BPM's bar, 3.158 s, the correlation is 0.045, against 0.397 at the peak (main film).
  - Below 1 s, the strongest pulse falls at 0.950 s, which is a third of the 84 BPM bar (0.952 s).
- **No music check was run.** The live `films/_music/` holds no music checker. The only `check_music.py` is in
  `films-next/`, which the ruling says not to run.

### The contact sheets

- **Main film** (`films/16-postmark-edition/out/contact.png`, 29 frames). It reads.
  - Frame 0 is the poster: the strip with its four pictures and the empty ring (V3), "Rhea & Aman" and "Saturday,
    5 February 2028".
  - The groups arrive from 1 s to 6 s, and the whole card shows at 7 s.
  - V2 follows, unchanged in kind:
    - the fade's double-exposed strip at 8 s and the rebuild at 9–10 s, one second earlier than at 76 BPM;
    - the bare strip at 20 s and the re-strike at 21–22 s, one second later.
  - The card is complete from 11.3 s to 19.3 s (the sheet's frames 12–19 s).
  - The film ends held on the labelled strip, the struck cancel, the names and the date (23–28 s).
  - Nothing is cut off.
- **The save-the-date cut** (`films/16-postmark-edition-save-the-date/out/contact.png`, 15 frames). It reads.
  - Frame 0 is the stamp with its empty ring (V3), the names and "Saturday / 5 February 2028".
  - SAVE THE DATE arrives at 1 s, the cancel's words at 2 s, and "Jaisalmer, Rajasthan" and "Invitation to follow" at
    3 s.
  - The whole card then holds still to 14 s.
  - Nothing is doubled or cut off.

### My own hunt

No card changed, so the hunt is on what AD1 touches (the films, the score and the film block) and on whether the cards
are still what the films take.

- **Slate.** The film block matches `slate.json`'s D16 film block field for field, plus the ruled `bpm`.
  - The slate names no tempo, so 84 BPM lives in `design.json` and in these notes, as the finisher records.
  - The slate's treatment holds in both sheets: "the stamps and the postmark are on the card at frame 0 and never move,
    the killer-bar divider draws outward and the lines arrive by group". There are two exceptions, both central and
    both as in round 2: V2's fade shows the strip at two scales, and the ring's words are missing on frame 0 (V3).
- **The cards are as round 2 verified them.** Their sources, renders and art are byte-identical, and `sheet.png` shows
  both cards as verified. Round 2's checks still stand: AI look, shaping and fallback fonts, small or cut-off text, the
  `.art.png` files, and one hand.
- **Nothing new at any severity in the design.** The one new item, V9, is in the shared render tools.

### Brief 6.4 and the site blocks

- **6.4 stands as in round 2's table**, because the cards and their QA files are byte-identical.
  - Sizes: 120 / 60 / 40 / 36 px on the wedding card and 120 / 100 / 60 / 40 px on the save-the-date.
  - Essential text sits in x 80–949, y 224–1581 and in x 80–955, y 616–1570. The names and the date sit inside
    y 600–1300.
  - Every node is `fontLoaded`, and nothing is clipped. The lowest contrast is 7.17:1 on the wedding card and 8.77:1 on
    the save-the-date.
- **The `site` blocks still fit the art.**
  - The diff leaves both untouched: the wedding's `textZone` {7, 26, 86, 68}, the save-the-date's {7, 45, 86, 50}, and
    the palettes.
  - The art is byte-identical to round 2.
  - My re-run of the zone contrasts gives round 2's figures. The zone means are, for the wedding, ink 12.48, soft 8.53
    and accent 6.01; for the save-the-date, 9.16, 5.16 and 5.09. All are over 4.5:1.

### Remaining (all central)

None against AD1, which closes V8 (should) and V7 (could) from round 2. Nothing here holds back the cards or the films'
design side.

**1. V2 · should (central) · main film · the fade's push, the rebuild and the bare strip.**

- **The problem.** It is as in round 2, moved by the tempo. The double-exposed strip (8 s) and the rebuild (9–10 s) come
  one second earlier, and the bare strip (20 s) one second later.
  - The rebuild also costs the card scene its first 2.7 s. That is why the main card holds still for 7.65–7.97 s, not
    quite the 8 s hold in `video.md`.
  - Every line has already been on screen in the open for longer than its reading time (2.30 s or more), so no line
    is short of it.
  - On the staged engine this block gives 9.33 s (round 2's table).
- **The fix and the check.** As in round 2's V2.

**2. V3 · could (central) · both films · the ring without its words on frame 0.** Unchanged. The fix and the check are
as in round 2's V3.

**3. V9 · could (central, the render tools; nothing for the designer) · both cards · a render of unchanged sources was
not byte-identical.**

- **The problem.** My 03:57 `render-design.cjs` of unchanged sources reported 0 problems and 0 warnings. But it wrote a
  different `wedding.full.png`, `wedding.phone.png`, `wedding.qa.json` and both sheets.
  - Every differing pixel was in the wedding card's Outfit lines: 17,870 px, all within 4 px of their text boxes, at most
    90 levels.
  - At 3× the weight, letterforms and positions are the same, so it is anti-aliasing, not a fallback face.
  - `wedding.art.png` and every save-the-date PNG were identical.
  - The two scratch renders at 03:59 and my 04:08 render are byte-identical to round 2 again.
  - The likely cause is the fonts. Each card links the Google Fonts stylesheet live
    (`family=Gloock&family=Outfit:wght@300;400;600`), so every render downloads them afresh, and only Outfit's lines
    moved. I have not proved it.
  - Verifiers compare renders by md5, so a wobble like this can look like an unrecorded change.
- **The fix.** In the shared render tools, not in the design: in `tools/render-card.cjs` (which `render-design.cjs`
  runs), serve every request to `fonts.googleapis.com` and `fonts.gstatic.com` from a pinned local cache with
  Playwright's `page.route`. Fill the cache once, so every render uses the same font files.
- **The check.** Render one design three times from unchanged sources. Every PNG and QA md5 is the same.

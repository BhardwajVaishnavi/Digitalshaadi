# D13 Paithani Shot Silk: finisher's record

## Round 1 (7 December 2026): the craft review (C1–C15) and the culture review (W1)

I applied every must and should. I took three optional or conditional parts no further, each for a reason given
below: C2's three-cell ring, C6's Yeseva muhurt, and C10's tempo change, which the finding leaves to the film lead.
Every could (C11–C15, W1) is applied.

Files changed:
- `designs/13-paithani-shot-silk/assets/paithani.js`, `wedding.html`, `engagement.html` and `design.json`;
- `films/13-paithani-shot-silk/`, rebuilt by the `--contact-only` run.

No slate fact or script line was touched. A text diff of every `.tx` line, before and after, gives the same words in
the same order on both cards. The only change is the C8 line break. Every name, honorific, date, time, venue,
॥ श्री गणेश प्रसन्न ॥ and शुभविवाह is the same, character for character.

### C1 · must · both · weaving faults: fixed
- **Pallu faults.** `faults()` is gone from `paithani.js`, together with its call in `PS.pallu`, the locked-cell
  bookkeeping it needed and `PS.faultsAt`.
- **Narali.** `PS.narali` takes no seed: there is no shift and no short tooth, so every tooth is the same counted
  tooth. No random input is left in it.
- **The hand that stays.** I kept the two variations the finding allows:
  - the per-pick zari strength, 55–100%;
  - the body's slubbed weft (`PS.silk`, unchanged).

  Both vary only by pick across the whole width, so every unit in a row stays identical.
- **A second A5 fault, found while checking.** The creeper's stepped wave was `Math.round(3·sin(2π(x+phase)/30))`. At
  the half-cell steps, a plain `sin` differs in its last bits from one period to the next, so the same step rounded up
  in one repeat and down in the next. That is a seed-free drift. It put 6 cells of each asawali band off the band's
  30-cell repeat, and it made the creeper units between the bangles differ by 1 cell.

  The wave is now read from the phase within its own period (`turn(x)`), so every repeat rounds the same way. The fix
  moved 21 cells in each asawali band and 8 in the mor row.
- **Edge leaves.** The mor row's two edge leaves moved from cells 4 and 171 to 6 and 169, onto the 60-cell pitch of
  the inner leaves.
- **Identity check.** A scratch script reads the bands straight from the two pages and checks the woven grids:
  - the three peacocks are identical (479 cells each, ring included) on both cards;
  - the creeper unit between bangles 1 and 2 is identical to the one between bangles 2 and 3 (x 47–73 against
    107–133);
  - the whole mor row repeats on 60 cells (3,876 cell pairs). The only exception is the footprint of the two edge
    flowers that the card's edges would cut, which are left off;
  - each asawali band repeats on 30 cells (2,982 pairs a band, three bands).

  Result: **ALL OK**.

### C2 · should · both · the bangdi mor naksha: fixed (optional ring not taken)
`PS.MOR` is redrawn in the same 34 × 34 box. Every peacock faces right, and it is one naksha woven three times:
- **Crest:** three stalks with rani tips.
- **Head:** 4 × 4 cells, with a zari eye and a rani beak (rows 6–9).
- **Neck:** six picks that step one cell forward and back (the slight S).
- **Body:** a peacock-blue teardrop from the foot of the neck (row 16) to row 27, 16 cells at its widest.
- **Wing:** its own leaf-shaped block in the warp silk (C4), edged in rani: 8 cells by 6 picks with the edge, about
  5 × 4 inside it.
- **Legs:** two picks. The back foot stands on the bangle; the front foot stands one pick higher, following the
  ring's curve.
- **Train:** a band five cells deep. It falls from the back and follows the ring's inner edge from 9 o'clock to past
  6 o'clock, carrying four eyes at equal angular steps.
- **The eyes:** each is a blue heart in a zari ring, drawn as a diamond: 3 × 3 with the corners left as train. Square
  3 × 3 eyes cut the five-cell train into hook shapes at 2×; the diamond keeps the train continuous round each eye.

Fill:

| | Before | Now |
|---|---|---|
| Bird cells | 230 | 300 |
| Silhouette (convex hull) | 66% of the ring's interior | **71%** |
| Cell cover | 32% | 42% |
| Quadrants UL / UR / LL / LR | 4 / 23 / 64 / 37% | 11 / 26 / 71 / 60% |

The bird spans 24 of the interior's 30 columns and 28 of its 30 picks, and no quadrant is empty. The open zari at the
upper left is the gap between the neck and the train's top, which a peacock's silhouette has.

I read "fills about 70%" as the silhouette, not the cell count, because the finding's own parts sum to roughly
200–250 cells, about 30% by cells. A 70% cell cover would make the bird a solid disc.

Checked:
- at 2× in both colourways;
- at 1.67× in the scratch preview;
- at phone size (the bangle is 74 px on a 390 px screen, and the phone render was looked at);
- in greyscale.

The silhouette alone says peacock in each view.

**Not taken: the optional three-cell ring (rani, zari, rani).** I tried it in a scratch preview, setting the current
naksha inside both rings at 8 px a cell and at phone size (74 px):
- The zari middle cell is the ground's own colour, so at phone size the three-cell ring reads as two thin drawn
  circles. That is weaker than one rani band, and it is the "drawn circle" look the option was meant to avoid.
- The ring's inner rani cell falls on the interior's outer pick, where it would overwrite five of the bird's cells:
  both feet, which stand on the bangle. The legs and the train would have to be redrawn smaller.

The two-cell rani ring already reads as a bangle at 1:1 and at phone size.

### C3 · should · both · thread contrast: fixed (through C4's second option)
The creeper, its leaves, the wing and the train are now woven in each card's own warp silk:

| Thread | On zari #e0b04c | On deep zari #cf9f45 |
|---|---|---|
| Wedding warp #24502f | **4.63 : 1** | 3.84 : 1 |
| Sakharpuda warp #5c1f45 | **6.04 : 1** | 5.01 : 1 |
| Parrot green #4c9a3c (was) | 1.75 : 1 | 1.45 : 1 |
| #2f6f2b (the finding's suggested green) | 3.06 : 1 | 2.54 : 1 |

The rani and the blue are unchanged (3.22 : 1 and 3.64 : 1 on zari). In the greyscale copies of both pallus the
creeper, the wing and the train keep their edges.

### C4 · should · both · colour count: fixed (second option, no waiver needed)
- `PS.COL.parrot` is removed, and `PS.pallu` now takes `warp`: '#24502f' on the wedding, '#5c1f45' on the Sakharpuda.
- Each card has five colours: ground, cream, zari, rani and peacock blue. P3 is met.
- The body now visibly runs into the pallu.
- `design.json` `palette.others` drops #4c9a3c.

### C5 · should · both · the type ladder: fixed (primary option)
- **Names:** 108 px. Measured ink: 839 px wide, x 123–961, margins 123 / 119, still one line.
- **Italic lines:** 36 px for the hosts, the invitation and the parents on the wedding, and the families and the
  invitation on the Sakharpuda.
- **Ratio:** 108 : 36 = 3.0 : 1.
- **Honorifics,** re-centred over the re-measured names (ink to ink):

  | Honorific | Ink centre | Name | Name's ink centre |
  |---|---|---|---|
  | चि. सौ. कां. | x 293.5 | Ketaki | x 293.5 |
  | चि. | x 786.5 | Omkar | x 783.5 |

  चि. is left 3 px right of Omkar on purpose: its full stop puts light ink at the right of the box, so the visual mass
  of चि sits over the name's centre.
- **Spacing:** the honorifics sit 31 px over the names, with 82 px above them (to the invitation) and 82 px below the
  names (to the date).

### C6 · should · both · the details block: fixed (optional Yeseva muhurt not taken)
Every date, time, venue and address line is now 44 px. Measured widths:

| Line | Width now | Finding's estimate |
|---|---|---|
| Wedding venue | 676 px | 679 |
| Sakharpuda time | 504 px | 502 |
| Sakharpuda venue | 536 px | 538 |
| Sakharpuda address | 347 px | 350 |

All sit inside the 936 px column. The ladders are now 108 / 80 / 44 / 36 (wedding, four sizes) and 108 / 44 / 36
(Sakharpuda).

**Not taken: "Shubhmuhurt at 11:35 am" in Yeseva One.** The finding offers it only if the art director wants the
muhurt to lead, so it is a choice, not a defect. The slate gives the muhurt its emphasis by timing: it arrives last in
the film, on its own line. Keeping the details in one roman keeps Yeseva One for the names and the event word. The art
director can switch it with no size change.

### C7 · should · Sakharpuda · the event word: fixed (primary option)
- "Sakharpuda" is set in Yeseva One, zari, at the line's 36 px (`.ev`), inside the italic line. Its ink runs
  x 540–756, y 521–553.
- The whole line is centred to its ink with `left:-8px`, giving an ink centre of x 540 (it was 544).
- In greyscale the word now holds by weight. I checked a greyscale crop of the line, before and after: the old roman
  zari word receded.
- The title-line alternative was not needed.
- Not checked: the Canva import of this mixed line (the review's note). I do not use Canva; that check stays with the
  import.

### C8 · should · wedding · the parents' break: fixed
The lines are now "son of Sau. Manisha" / "& Shri. Shrikant Patwardhan" (ink widths 325 and 465 px, both centred).
The words are verbatim; only the break moved.

### C9 · should · film · registration of the two pallus: fixed
- **The new top line.** `engagement.html` now has `Y0 = 1500`, and the Sakharpuda pallu is 70 picks. Its peacock row
  (y 1524–1728) and lower asawali (y 1758) now land on the wedding's own picks. Its zari line is at y 1441, and its
  narali runs y 1476–1500.
- **Zari strength.** Each pallu used to draw its zari strengths from its own top. The strength now belongs to the
  pick's place on the card: it is seeded once for all 320 picks, so the two cards are the same cloth below y 1524.
  Without this, the zari ground's pick-to-pick pattern would have changed under the still peacocks during the
  dissolve.
- **Pick-line guard.** `PS.pallu` now refuses a `y0` that is not on a 6 px pick line.
- **Check.** Both cards' cell grids are identical from y 1524 to the foot (11,880 cells), and so are their zari pick
  strengths (identity check, ALL OK).
- **The frames.** I took film frames at 8.9, 9.25, 9.6, 18.2 and 18.5 s:
  - After each dissolve (9.25, 9.6 and 18.5 s) the incoming card's peacock row sits exactly where the outgoing
    card's was. Each dissolve now ends with no 6 px settle; only the colourway, the narali and the wedding's upper
    band change.
  - Late in the 18 s dissolve (18.2 s) the two rows already coincide within about 3 px.
  - Mid-dissolve (8.9 s) the row still shows a ghost of about 5 px, converging. This comes from the engine's `fade`,
    which pushes the incoming frame in from 1.04× to 1.0× as it fades up (`films/_engine/invite.js`, `transition()`),
    and no card can register against that.
  - That part belongs to every film that uses the fade, and I have noted it for the film lead below.
- **Text block.** It is re-centred in the purple body. Invocation ink top: y 356. Address ink bottom: 1085, which is
  356 px above the zari line.

### C10 · should · film · length: fixed in part (tempo left to the film lead)
- **Bars.** `"bars": { "open": 3, "engagement": 3, "wedding": 3, "close": 2 }` is added to the film block. The film is
  now **36.85 s**: 11 bars at 78 bpm plus the 3 s ending. The scenes are:

  | Scene | Runs |
  |---|---|
  | Open | 0–9.23 s |
  | Engagement | 9.23–18.46 s |
  | Wedding | 18.46–27.69 s |
  | Close | 27.69–36.85 s |

  `make-film` reported no warnings.
- **Wedding scene.** It stays at 3 bars, as the finding says.
- **Not done: `"bpm": 84`** (about 34.4 s, inside brief 6.3's 25–35 s). The finding itself reserves it for the film
  lead, because it changes the score's tempo. Until that is approved the film is 1.85 s over the brief.

### C11 · could · both · invocation centring: fixed
`left:-12px` (class `.inv`) is added on both cards. The ink centre is now x 540 on both (it was 546).

### C12 · could · both · the pair O–m: fixed
- The O is wrapped in a span with `margin-right:-.04em`.
- **O–m** is now 4 px of ink gap at 108 px (it was 9 px at 104). The other pairs run 3–6 px.
- **K–e** is 2 px, at the one point where the K's leg meets the e's bowl. It is a diagonal-to-round pair with open
  space above and below, so at 1:1 and 2× it does not read as the tightest pair.

### C13 · could · wedding · "Sunil Joshi": fixed
- "Joshi" is wrapped in a span with `margin-left:.08em`.
- Above the baseline, the word space is now 14 px, against the line's other word spaces of 12–15 px. It was 12 px
  at 40 px.
- Under the baseline the italic J's tail still runs back under the l, as an italic J does.

### C14 · could · both · run ends: fixed
- Every run's corner radius is 0.7 px; it was 1.6.
- Each narali pick is now its own bar with the same 0.7 px ends and the same faint rib as the pallu's picks, so the
  cloth has one hand.

At 2× and 3× the steps read as woven picks, not beads.

### C15 · could · wedding · column placement: fixed
- After C5 and C6, the column starts 32 px higher (div tops 235 → 203).
- Ink positions:

  | Line | Ink, y |
  |---|---|
  | Invocation | 208–248 |
  | शुभविवाह | 286–378 |
  | Names | 666–745 |
  | Date | 985–1030 |

  The names and the date sit inside y 600–1300.
- The venue's ink ends at y 1144: 141 px above the zari line (y 1285) and 176 px above the narali.
- The names have 87 px of air above them and 83 px below.
- Every line's ink centre is within 1 px of x 540, except the names at 542.5. That is the r's light terminal against
  the K's serif, so it is left as is.

### W1 · could · design.json concept: fixed
The parenthesis now reads "(the peacock in a bangle, every one facing right: one naksha repeated, never mirrored)",
exactly as given.

I also brought the rest of the concept in line with the cards: the three sentences that this round made false. They
now say:
- the threads are rani, peacock blue and the body's own warp silk, not parrot green;
- the peacocks are one naksha repeated cell for cell, with no weaver's faults;
- the narali teeth are counted and whole, and the hand shows only in the zari's pick strength and the weft's slub;
- the fat-face serif sets the names and the word Sakharpuda.

### Checks after the fixes
- **Render.** `tools/render-design.cjs` gives **0 problems, 0 warnings** on both cards.
- **Looked at:**
  - the whole sheet;
  - 1:1 crops of every line of type on both cards;
  - the peacocks at 2× in both colourways;
  - the four narali corners at 3×;
  - both pallus in greyscale;
  - both phone renders, plus a 2× crop of the wedding's italic lines from the phone render;
  - film frames around each dissolve (8.9, 9.25, 9.6, 18.2, 18.5, 27.2 and 27.6 s), cropped to the pallu.

  Nothing new is wrong. The details are one size; the event word holds; the honorifics sit over their names; the
  teeth are whole; the peacocks are identical and read as peacocks.
- **Film contact sheet** (`--contact-only`):
  - the timeline is open 3, engagement 3, wedding 3, close 2, with no warnings;
  - the names and date are on frame 0;
  - each card's lines arrive group by group, the honorifics just before the names, and the muhurt last on the open;
  - the cloth is complete in every frame, and still between the dissolves.

### For the art director and the film lead (unchanged here)
- **Tempo (C10).** `"bpm": 84` would bring the film to about 34.4 s, inside brief 6.3.
- **The fade's push-in.** The engine's `fade` pushes each incoming frame in from 1.04× while it fades up, so even two
  registered pallus show a converging ghost for about half a second mid-dissolve. At 8.9 s it is about 5 px at the
  peacock row. C9 removed the static 6 px offset and the settle at the end, but not this.
- **The close's dissolve.** The engine's close also starts at 1.025× and pulls back to 1.0. In the last dissolve
  (about 27.0–27.7 s) the pallu therefore shows a scaled double image before the close settles. This is the engine's
  close in every full film, and no `design.json` key controls it (`close_full` is set only for one-card cuts).
- **A still pallu.** If the film lead wants the cloth to stay perfectly still through the dissolves, as the slate's
  treatment ("complete at frame 0 and still") suggests, the place to do it is a no-push fade in the engine. That is a
  central decision.
- **The midpoint of the green-to-purple crossfade** passes through a grey-brown (the review's note). This is engine
  work.
- **The Canva import** of the Sakharpuda's mixed italic and Yeseva line should be checked (C7).

### Slate issues (the slate's text is unchanged; the cards follow the reviews)
- **Faults.** The slate's craft system and why-not-AI ask for seeded weaving faults ("two or three misplaced picks per
  motif row … a slightly uneven narali edge"). These fail A5 and P5, and they were removed per C1 (a must). The slate
  still asks for them.
- **Parrot green.** The slate's thread colour parrot green #4c9a3c (1.75 : 1 on its own zari) makes six colours a
  card, against P3's 3–5. It is replaced by each card's warp silk per C3 and C4, but the slate's `palette.others` still
  lists it.
- **Type ladder.** The slate's ladder 104 / 80 / 44 / 40 gives a hero ratio of 2.6 : 1, under P11's 3 : 1. The cards
  are now 108 / 80 / 44 / 36 per C5 and C6.
- **Line count.** The slate's concept and risk 5 call the wedding card "twelve lines", but the slate's own list has
  eleven. All eleven are on the card.
- **The parents' break.** The slate breaks the groom's parents as "son of Sau. Manisha & / Shri. Shrikant
  Patwardhan". The break moved before the ampersand per C8; the words are verbatim.
- **Column start.** Risk 5 starts the wedding column "near y 235". It now starts at y 203 (ink 208) per C15.
- **Film length.** The slate's film block, with no bars, gave 39.9 s, over brief 6.3's 25–35 s. With bars it is 36.85
  s; reaching 35 s needs the film lead's tempo change.

### Scratch tools (not in the repository)
These live in the session's scratch folder, `work/D13/`:
- `fx/identity.cjs`: the A5 and P5 grid check.
- `fx/ink.cjs`: ink boxes, taken by diffing a single-line render against the text-free render.
- `fx/mor.cjs` with `fx/parts4.cjs`: the peacock naksha's generator and preview.
- `fx/ring3.cjs`: the two-cell and three-cell rings compared (C2).
- `fx/fill.cjs`: the bird's fill.
- `fx/gaps.cjs`: letter and word gaps.
- `fx/stills.cjs`: film frames at given times, into scratch.
- `fx/crops.cjs`: crop sheets.

The originals are kept in `work/D13/before/`.

## Art director, after the verify (7 December 2026)

- **V1 applied.** The trailing `{ pick: 'rani' }` is gone from the bands list in wedding.html and engagement.html (each
  asked for one pick more than the grid holds, and PS.pallu dropped it). `render-design.cjs --no-pdf`: 0 problems,
  0 warnings, and both full renders are pixel-identical to the verified ones.
- **C10 (the film's length) moves to the film lead.** The film is re-timed when every film is rendered on the fixed
  engine, whose length rule changed; 84 bpm (34.4 s) is the verifier's recommendation and is checked then.

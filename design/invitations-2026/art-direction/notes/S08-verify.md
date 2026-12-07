# S08 Sanjhi Cutwork: verification

## Round 1 (7 December 2026, UTC)

I verified this suite independently of the designer, both reviewers and the finisher. I rendered the five cards (with
PDFs) and the film contact sheet again myself and judged them with fresh eyes. I edited nothing in the design or film
folders. The tools regenerated the renders, `film.json`, the exported `cards/` and `contact.png`, and git shows the
film folder unchanged afterwards, so the regenerated content is identical to the finisher's.

The sources I verified are those of snapshot 7a3d90a (04:37 UTC). It holds the finisher's last edits (04:24 UTC), and
nothing in either folder changed after it.

### Verdict

**Passes.** No must remains, and every should is fixed or rightly left to the art director. W1 still needs the art
director's ruling before the suite is released.

- **Fixed and right.** C1–C5 and C7–C11 are fixed in the source and in the render, and each fix is right.
- **C6.** C6 is fixed in all three of its steps: a lace crown, open creeper leaves and larger objects. The cut share
  per card rises from 4.4–4.7% to 5.0–5.6%. The finding aims at 10–15%; the remaining gap is declined to the art
  director. The reason holds:
  - the finding says that accepting the remaining gap "is the AD's call";
  - the finisher's arithmetic is sound (see C6 in the findings table below).
- **W1.** W1 is unchanged and waits for the art director, as its fix prescribes. As printed, the haldi and mehendi
  invitation lines bring the groom to the bride's rites at Goyal Niwas.
- **The coulds.**
  - C12, C14, C15, C17 and W2 are applied, and each is right.
  - C13 and C16 are declined because the slate sets them. Both reasons hold.

My own hunt found no must. It found two coulds:
- **V1 (could):** the wedding invocation is 40 px, where the slate says 44 px. It is not on the finisher's list for the
  art director.
- **V2 (could):** at phone size the moon's face reads as two dark blots rather than as the full moon's seas.

**The suite as it stands.** Each card is one bridged sheet of warm white paper (#f3f1ea) over a flat underlay. The
underlays are sindoor, turmeric, henna green, night indigo and aubergine. On every card the same kadamb grove is cut:
- a tree in tiers in the lower left;
- a flowering creeper down the right edge.

Each card adds one object:
- the wedding, a lotus pond;
- the haldi, two marigold bushes;
- the mehendi, two parakeets on a henna shrub;
- the sangeet, a full moon over the Yamuna;
- the reception, five diyas on a ghat beside a chhatri.

The type is three families on a 140/96/44/40 ladder, centred in an uncut field. The objects now read as what they are,
the type and the Devanagari are right, and the film is one fade-cut paper film in the family's order.

### What I ran and looked at

**The render.** `render-design.cjs` (with PDFs) ran at 04:48–04:49 UTC.
- It exited 0, and `out/check.json` has 0 problems and 0 warnings on all five cards.
- `SJ.validate` runs in the page, and a failed check is a console error, which the renderer reports as a problem. So
  all five of its checks pass on every card.
- The renders are byte-identical to the finisher's: the cutting is deterministic.

**The cut, measured in the browser** (`ver/sjcheck.cjs` reads `window.SJ_CHECK` in a render slot):

| Card | Cut share | Min bridge | Min margin | Min clearance to text | Islands | Strands | Self-crossings, overlaps |
|---|---|---|---|---|---|---|---|
| Wedding | 5.24% | 4.11 px | 44.1 px | 43.68 px (the venue to a kadamb leaf) | 0 | 0 | 0 |
| Haldi | 5.25% | 4.11 px | 44.1 px | 75.95 px (the names to a creeper leaf) | 0 | 0 | 0 |
| Mehendi | 5.38% | 4.11 px | 44.1 px | 75.95 px (the names to a creeper leaf) | 0 | 0 | 0 |
| Sangeet | 5.00% | 4.11 px | 44.1 px | 69.59 px (the title to a creeper leaf) | 0 | 0 | 0 |
| Reception | 5.63% | 4.11 px | 44.1 px | 78.87 px (the names to a creeper leaf) | 0 | 0 | 0 |

These are the finisher's figures, to the hundredth. On every card `dropped` is 0 and `problems` is empty.
`SJ_CHECK.missed` is the same 14 kadamb leaves on every card: the leaf placer skips a leaf that would break a rule, and
no piece of any object is missed. This confirms what the designer asked the verifier to check in `S08-design.md`.

**The words.**
- `ver/words.cjs` compares every line with `slate.json` S08. It also computes the weekdays: Wednesday 21, Thursday 22,
  Friday 23 and Saturday 24 April 2027. All four are right.
- `ver/cp.cjs` scans the five sources for invisible or special space characters (U+00A0, U+00AD, U+2000–U+200F,
  U+2028–U+202F, U+205F–U+206F and U+FEFF). There are none. That rules out the class of error found in S02, round 1.
- `cp.cjs` also prints each Devanagari run's code points as written. All six runs are the slate's `script_lines`,
  code point for code point:
  - the invocation `॥ श्री गणेशाय नमः ॥` is 0965 0020 0936 094d 0930 0940 0020 0917 0923 0947 0936 093e 092f 0020
    0928 092e 0903 0020 0965;
  - the film's `layers.json` carries the same six strings, each identical.

**What I looked at.**
- `out/sheet.png` and `out/sheet-phone.png`.
- Each card at phone width.
- The five `.art.png` files, each a complete piece: sheet, shadow and underlay, with no text holes.
- Zoomed crops at 2–4×:
  - the kadamb's crown, bark and ball flowers;
  - the creeper's top, leaves, flowers and tendrils;
  - the lotus cup, bud and pads;
  - the genda heads and leaves;
  - the parrots and the henna shrub;
  - the moon, its seas and the light column;
  - the ghat, its lamps and the chhatri.
- The Devanagari at 2.5×, and the Latin figures, middle dots and ampersands.

**The site.**
- `ver/zone.cjs` counts cut pixels inside each card's `textZone` on `art.png`. There are 0 on every card:
  - the wedding's zone is `{19, 7, 62, 63}`;
  - the function cards' zones are `{19, 7, 62, 60}`.

  The nearest cut lies 41 px outside a zone.
- A `make-site-pack.cjs` dry run, into scratch, builds one design:
  - the wedding is the main scene, with four function scenes;
  - the zones and the `accent2` tints are taken from `design.json`;
  - `video` is null, because no full film has been rendered yet.
- `ver/sitecon.cjs` measures ink, soft and accent against the art inside each zone. Each is at least 5.06:1 at the
  zone's median. The worst single pixel is 4.67:1.

**The film.** `make-film.cjs --contact-only` exited 0, with `"warnings": []`. Its checks are under "Film and
design.json" below.

### The reviewers' findings, checked in the source and in the render

| Finding | Finisher | My check | Judgement |
|---|---|---|---|
| C1 (should) kadamb | Fixed | The kadamb is now a tree in tiers of broad paired leaves, with ball-flower rosettes and bark fissures. The limb on the left edge is gone. It reads as a tree at phone size and at 3×. | Right |
| C2 (should) ghat and diyas | Fixed (the finding's alternative) | The ghat has banded risers. Five small diyas sit on two steps, three and two, beside a chhatri. It reads as a ghat with lamps, not a stock Diwali row. | Right |
| C3 (should) moon | Fixed | The disc has radius 118 and is held in a cut ring by six bridges. Two linked maria sit in the upper left (29.8% of the face), and a column of short slits on the river is the light's path. The centre is (790, 1505), not the finding's (790, 1600): its top meets the field floor for C7, and that reason holds. | Right; see V2 |
| C4 (should) marigolds | Fixed | Two compact bushes of genda heads (ruffled rings) with pinnate leaves. They no longer read as dandelions. | Right |
| C5 (should) lotus | Fixed | A cup of broad petals, a bud, and pads with the V-notch and paper veins. | Right |
| C6 (should) cut share | Fixed in its three steps; the rest declined to the AD | The share is now 5.00–5.63%. The text field (46% of the card) and the margin (12%) must stay uncut, and the slate's grove is asymmetric. The finding itself leaves the remaining gap to the AD. | Decline holds |
| C7 (should) object band | Fixed | `SJ.SLOT` now starts at y 1360. The bands are now about 210–320 px (the finisher measures 322, 292, 321 and 221 px; they were 392–516). The two above the finding's estimate are set by the field's floor (sangeet) and by C4's compact bushes (haldi). The parrots are 1.2×, not 1.4×, for the slate's "small". The function cards' `textZone` is h 60, with 0 cut pixels. | Right; the partial reasons hold |
| C8 (should) date | Fixed | On all five cards the date is Tiro Devanagari Sanskrit at 44 px, with lining figures. It now reads as the lead detail line on every card. | Right; the face departs from the slate (AD point 1) |
| C9 (should) invocation | Fixed | The ink is at y 168–205, which is y 144.2 under the open's 1.03 push-in. Its centre is x 540.5. | Right |
| C10 (should) strands | Fixed | The tendril curls are open. `SJ.validate` has a fifth check, a 1 px erosion in which no piece of 3 px or more may come loose. There are 0 strands on all cards. The finding's 2 px erosion would sever every legal 4 px bridge, so it is rightly not taken. | Right |
| C11 (should) `accent2` | Fixed | #e7c9c1, #efe2c3, #d5d6c5, #d2d4da and #dbd3d9, in `design.json` and in the site pack. | Right |
| C12 (could) length | Applied | `"bars": {"wedding": 3}` gives 63.0 s, with no warnings. | Right |
| C13 (could) haldi underlay | Declined: the slate's palette | The underlay is the slate's #e0a526. On the phone sheet the haldi's grove and gendas read, though it is the palest card. | Holds (AD point 5) |
| C14 (could) creeper top | Applied | The stem starts at the frame margin (y 44.6), so the creeper comes over the top edge. | Right |
| C15 (could) creeper flowers | Applied | The petals are teardrops, and each flower is 1.4× larger. They read as flowers on the phone sheet. | Right |
| C16 (could) time style | Declined: the slate's facts | The time lines are the slate's, verbatim. | Holds (AD point 6) |
| C17 (could) parents' break | Applied | The lines read "son of Smt. Seema" / "& Shri Vinod Bansal". Joined, they are the slate's words. | Right (AD point 2) |
| W1 (should) names on the haldi and mehendi | Not changed, for the AD, as the finding prescribes | The cards and the film still read "…for / Vrinda & Keshav". | Holds; needs the ruling before release |
| W2 (could) reception line | Applied | "The Bansals invite you to bless" (31 characters). | Right (AD point 9) |

### Independent hunt

#### No must found

- **AI-made or clip-art look.** None. Each object is built from its parts:
  - the kadamb's tiers and ball flowers;
  - the genda's rings;
  - the lotus cup;
  - the chhatri;
  - the moon's real seas.

  There is one cut family, the scissor runs stay crisp at 3×, and there is no glow, gradient or mirroring.
- **Facts and script.** Every line is the slate's and every weekday is right. The six Devanagari runs are the slate's
  code points, on the cards and in the film, with no invisible characters.
- **Shaping.** The shaping is right at 2.5×, with no dotted circle and no fallback face:
  - the reph of श्री;
  - the visarga U+0903 and the double dandas U+0965;
  - ल्द, ध्य and प्र;
  - the anusvaras.
- **Small text.** None. Nothing is under 40 px, and every line reads on the phone sheet.
- **Culture.** Nothing beyond W1.
- **Cut off.** Nothing:
  - all text ink is inside the safe area (see the table below);
  - the grove and the creeper meet the 44 px margin by design (the minimum margin is 44.1 px);
  - no piece is clipped.
- **The art files.** Each `.art.png` is a complete piece.
- **One hand.** The suite is one hand: the same sheet, grove, cut family and type ladder on all five cards, with one
  object per card.

#### V1 (could): the invocation is 40 px; the slate says 44 px

- **Where.** `wedding.html`, `data-role="invocation"`. Its size comes from `.tx` (40 px), because `.inv` sets only the
  colour.
- **Problem.**
  - The slate's S08 type line says "the invocation in Tiro Devanagari Sanskrit at 44 px".
  - The designer set it at 40 px in round 4 (`S08-design.md`), giving the brief's one-line range of 28–36 px as the
    reason.
  - Both reviewers saw it, and neither raised it. But it is not among the finisher's points for the art director, so
    the slate and the card disagree with no ruling on record.
- **Fix.** The art director chooses one:
  - **Confirm 40 px (recommended).** It is nearer the brief's 28–36 px, and C9's spacing is tuned to it. The slate's
    type line then reads 40 px.
  - **Or take the slate's 44 px.** Change `.inv{color:var(--sindoor)}` to `.inv{color:var(--sindoor);font-size:44px}`.
    Then:
    - set the line's `top` so that its ink top stays at y 168 or lower (C9);
    - re-render and check that the gap to शुभ विवाह (35 px now) stays at least 30 px and that the ink stays centred on
      x 540 (re-tune `left:-9px` if needed);
    - re-run the film contact sheet.

#### V2 (could): at phone size the moon's face reads as two blots

- **Where.** `sangeet.html`; `SJ.moon` in `assets/sanjhi.js` (the `seas` list, about line 1390). The centre is
  C = (790, 1505), and the ring's inner edge is at r 106.
- **Problem.** The two linked maria cover 29.8% of the face. At 1:1 they read as the moon's seas. At phone width (the
  disc is about 79 px across), the western mass and Serenitatis with Tranquillitatis read as two dark blots on a pale
  disc. The finding asked for "two or three" maria.
- **Fix (optional).** Add the full moon's third landmark, Mare Crisium, as a separate small sea near the right limb:
  - an oval about 17 px wide by 25 px tall, centred at C + (82, −30);
  - roughened like the others with `rough`, and put with `SJ.putAll` as the other seas are;
  - keep at least 4 px of paper to the ring and to Tranquillitatis.

  Then re-render, confirm that `SJ_CHECK` stays clean, and look at the phone sheet. Or accept the moon as it is.

#### Checked and accepted (not findings)

- **The wedding venue and the kadamb.** The venue line's ink is 43.7 px from the nearest kadamb leaf. That is above
  the 40 px rule, and the finisher rightly kept the name gaps rather than trimming them.
- **The stacked names.** The ink runs y 643–746 (Vrinda), 781–814 ("with") and 849–951 (Keshav), with 35 px above and
  below the connector. Keshav's ink centre is at x 543.5: an optical offset that the craft review accepted.
- **`film.json` `"arch": "pointed"`.** This is `make-film.cjs`'s default for a null `arch`, and it is unused with
  `"transition": "fade"`.

### Brief 6.4: sizes and safe areas

The brief's limits are:
- Latin date, time and venue at least 40 px;
- other details at least 30 px;
- names 96–160 px;
- text inside x 72–1008 and y 144–1700;
- names and dates inside y 600–1300.

There is no Indic date, time or venue line. Ink is measured as `full.png` minus `art.png` (`ver/ink.cjs`,
`ver/rows.cjs`).

| Card | Names | Date | Other lines | Devanagari | Text ink | Names / date ink (y) |
|---|---|---|---|---|---|---|
| Wedding | 140 px | 44 px | 40 px ("with" 44 px; invocation 40 px) | शुभ विवाह 96 px | x 227–852, y 168–1353 | 643–951 / 1199–1244 |
| Haldi | 96 px | 44 px | 40 px (HALDI 44 px) | हल्दी 140 px | x 231–848, y 286–1188 | 683–754 / 824–869 |
| Mehendi | 96 px | 44 px | 40 px (MEHENDI 44 px) | मेहंदी 140 px | x 214–864, y 283–1122 | 683–754 / 824–869 |
| Sangeet | 96 px | 44 px | 40 px (SANGEET SANDHYA 44 px) | संगीत संध्या 140 px | x 226–853, y 286–1066 | 683–754 / 824–869 |
| Reception | 96 px | 44 px | 40 px (PRITIBHOJ 44 px) | प्रीतिभोज 140 px | x 239–843, y 278–1122 | 683–754 / 824–869 |

Every card meets every limit. Every line's ink is centred on x 540 within ±2 px, apart from Keshav (+3.5).

### Film (brief 6.3–6.5) and design.json

**The film.**
- **Length.** 63.0 s: 20 bars of bhupali-santoor in F, seed 61 (the open 3, five cards of 3, the close 2). That is
  inside 45–65 s.
- **Order.** Mehendi, haldi, sangeet, wedding, reception: the family's order and the dates'.
- **Motion.**
  - The scenes change by fades.
  - Particles are "none" in all seven scenes.
  - Vignette 0, shimmer 0, parallax 0.2, grain 0.025.
- **Frames.**
  - Frame 0 is the wedding poster, with the names and the date.
  - Each card scene shows its own card's object and words.
  - The close holds the names and the date.
  - The contact sheet reads at sheet size.
- **Layers.**
  - Each card exports `L0-underlay` (depth 0), `L1-shadow` (depth 0) and `L2-sheet` (depth 1), plus its text layers:
    12 on the wedding, 9 on the haldi, mehendi and reception, and 8 on the sangeet.
  - The `shadow` layer is the top-level `.layer` that the committed engine work (the raking light) needs, as
    PRODUCTION.md's engine hooks ask.
- **Words.** Every scene's words are its card's.

**design.json.**
- **Fields.** It is complete for the website pack and the film:
  - `slug`, `title`, `kind`, `concept`, `style` (FLORAL), `traditions`, `region` and `fonts`;
  - `palette`, with per-function and shadow tones;
  - five cards, each with a full `site` block (lettering, emphasis, align, backdrop, palette with `accent2`, and
    `textZone`).
- **The film block.** It has preset, tonic, seed, bars, transition, particles, order, paper, parallax, vignette,
  shimmer, grain, treatment and `engine_work`.
- **Credits.** `credits` is `[]`, which is right: all the art is cut by `sanjhi.js`.

### Remaining

| ID | Severity | Card | Where | Problem | Fix |
|---|---|---|---|---|---|
| W1 | should | haldi, mehendi | `data-role="invite"` (top 558) leading into `data-role="names"` (top 672), and the film's text layers | "Turmeric and blessings for" and "An afternoon of henna and songs for", followed by "Vrinda & Keshav", place the groom at the bride's rites at Goyal Niwas | The AD rules (point 3 in `S08-fixes.md`). Either "Vrinda" alone in `names` on both cards (a slate change); or keep the names and set the invitation lines to "Turmeric and blessings to celebrate" and "Henna and songs to celebrate" (same element, italic 40 px, top 558). Then re-render and re-run the contact sheet. |
| C6 (rest) | should | all five | the cut share, 5.00–5.63% | The finding aims at 10–15%; the slate's white sheet, its asymmetric grove and the uncut text field cap it | The AD accepts the gap (point 4), or changes the grove's brief in the slate |
| V1 | could | wedding | the invocation, `.inv` | 40 px against the slate's 44 px, with no ruling on record | The AD confirms 40 px and the slate's type line follows; or set `.inv` to `font-size:44px` and keep the ink top at y 168 or lower and the centre on x 540 |
| V2 | could | sangeet | `SJ.moon`, `seas` (`sanjhi.js`, about line 1390) | At phone width the face reads as two blots | Add Mare Crisium: an oval about 17 × 25 px at C + (82, −30), with at least 4 px of paper to the ring and to Tranquillitatis; or accept |

### For the art director (adds to `S08-fixes.md`, "For the art director")

- **Points 1–9.** The finisher's points stand as written, and each is correctly described.
- **W1 (point 3).** Both of the culture review's options are sound.
  - Your S07 ruling (AD1, "Songs and henna for the wedding of") kept the slate's two names and made the wedding the
    occasion. The second option, "…to celebrate", follows that ruling within the line length.
  - "Vrinda" alone follows brief §3.4 and the copy deck.
- **C6 (point 4).** I recommend accepting the gap:
  - the five objects now carry each function;
  - the sangeet and the reception are told apart by their objects (the moon, the ghat) as well as their underlays;
  - a 10–15% share would need one of two things. Either the whole grove and object area is cut as densely as the
    crown's lace, against C2–C5's open objects. Or lace runs along the whole border, which the review itself says the
    slate's asymmetric grove rules out.
- **V1.** Confirm the invocation at 40 px, or ask for 44 px.

### For other roles

- **The film engine.** Build the committed raking light on the top-level `#shadow` layer, as `film.engine_work` asks.
  The layer is exported as `L1-shadow` at depth 0 on every card.
- **The slate keeper.** Once the art director confirms, bring the S08 entry's text into line with the cards:
  - the date's face (Tiro, 44 px);
  - the parents' break;
  - the reception's "Keshav & Vrinda" and its invitation line;
  - the invocation's size;
  - and W1's outcome.

### Scratch files

In `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S08/ver/`:
- **Scripts:**
  - `words.cjs` (lines, facts and weekdays against the slate);
  - `cp.cjs` (invisible characters, and Devanagari code points);
  - `sjcheck.cjs` (`SJ_CHECK` in a render slot; the last run is in `sjcheck2.log`);
  - `zone.cjs` (cut pixels in each `textZone`);
  - `ink.cjs` and `rows.cjs` (ink boxes and line rows);
  - `sitecon.cjs` (site contrast);
  - `crop.cjs` (crops and tiles).
- **Logs:** `render1.log` and `film1.log`.
- **Pack:** `pack/`, the site pack dry run.
- **Crop sheets:** `objects.png`, `obj2x.png`, `kadamb.png`, `creeper.png`, `pads.png`, `deva1.png`, `deva2.png`,
  `latin.png`, `latin2.png`, `art.png`, `phone2.png` and `contact-small.png`.

## Art director's rulings (7 December 2026)

I verified the finisher's application of the art director's two rulings independently, assuming something was
missed. I rendered the five cards (with PDFs) and the film contact sheet again, read the pages in the browser in a
render slot, and judged the three changed cards whole, at phone size and in zoomed crops. I edited nothing in the
design or film folders.

The sources I verified are those of snapshot 7e62006 (05:21 UTC). Against round 1's snapshot (7a3d90a) it changes only
the three ruled places: one line in `haldi.html`, one line in `mehendi.html`, and `SJ.moon` with its comments in
`assets/sanjhi.js`. `design.json`, the other cards and the film block are unchanged, and nothing in the design folder
changed after the snapshot. The finisher's record is the new section of `S08-fixes.md`.

### Verdict

**Passes.** Both rulings are in, in the source and in the render, and both are done well. No must remains.

- **AD1.** The haldi and mehendi invitation lines read "Turmeric and blessings to celebrate" and "Henna and songs to
  celebrate". Each is one line in the same element, face, size, colour, place and centring, and "Vrinda & Keshav" is
  unchanged. The film's `T2-invite` layers carry the new words.
- **AD2.** Mare Crisium is cut as a third, separate sea: a roughened oval of 18.9 × 26.4 px centred at
  C + (82.4, −30.2), with 8.4 px of paper to the ring and 12.4 px to Serenitatis with Tranquillitatis. `SJ_CHECK` is
  clean on all five cards, and the two existing seas are as they were.
- **Changed cards.** Haldi, mehendi and sangeet. The wedding and reception renders are pixel-identical to those from
  before the rulings.
- **Remaining.** C6 (should) and V1 (could) still wait for the art director, as in round 1. My hunt found no must and
  one could, V3: `S08-design.md` still quotes the old invitation lines.

### AD1: the haldi and mehendi invitation lines

**In the source.**
- `haldi.html`: `<div class="tx it" data-role="invite" data-group="2" style="top:558px">Turmeric and blessings to
  celebrate</div>`. `mehendi.html`: the same element with "Henna and songs to celebrate".
- Only the words changed. The classes (`.tx`: Tiro Devanagari Sanskrit, 40 px, line height 56 px, `nowrap`, centred,
  `var(--ink)`; `.it`: italic), `top:558px`, the group and the names line (`top:672px`, "Vrinda &amp; Keshav") are as
  they were.

**In the render** (in the browser, and as ink, `full.png` minus `art.png`):

| Card | Line | Characters | Ink x | Ink y | Ink centre x | Lines | Ink gap to the names |
|---|---|---|---|---|---|---|---|
| Haldi | Turmeric and blessings to celebrate | 35 | 233–849 (617 px) | 566–606 | 541.0 | 1 | 77 px, as before |
| Mehendi | Henna and songs to celebrate | 28 | 280–798 (519 px) | 566–606 | 539.0 | 1 | 77 px, as before |

- **The measure.** Both lines are inside x 72–1008 and inside the card's own 680 px measure (x 200–880,
  `S08-design.md`). The haldi's line box is 620 px (x 230–850), shorter than the reception's 662 px line, which the
  design already sets on one line. So no break was needed, and the spacing to the names is unchanged.
- **The face.** Tiro Devanagari Sanskrit italic at 40 px in each card's ink (#3a1d0a, #2c3317), with
  `document.fonts.check` true: the real italic, with no fallback and no synthesised slant. The text is plain ASCII with
  ordinary spaces.
- **Craft.** At 1:1 and 2× both lines are evenly set and centred. The haldi line is now as wide as the names
  (x 231–848), but the hierarchy holds by size: 40 px italic against 96 px. The mehendi's shorter line sits better
  than the old 35-character one.
- **The PDFs.** They hold both new lines as text.
- **Pixel diff against the renders from before the rulings.**
  - Haldi: `full.png` changes only in x 232–849, y 565–606, and the phone render only in x 81–309, y 201–221.
  - Mehendi: `full.png` changes only in x 214–864, y 565–606 (the old line's width), and the phone render only in
    x 75–314, y 201–221.
  - Both `.art.png` files are unchanged.
- **The film.** The `T2-invite` layers read "Turmeric and blessings to celebrate" (x 216, w 648) and "Henna and songs
  to celebrate" (x 267, w 546), whole, 68 px tall. On the contact sheet the new lines are whole and on one line in the
  mehendi frames (10–17) and the haldi frames (19–26).

### AD2: Mare Crisium on the sangeet moon

**In the source** (`assets/sanjhi.js`, `SJ.moon`):
- `seas` gains `['Crisium', [...]]`: twelve points round C + (82, −30), about 17 px wide and 25 px tall.
- The three seas share one cutter, `cutSea`: `SJ.putAll(G, [rough(loop(…, 1.5))], name + '-sea', [name + '-sea',
  name], rng)`, which reports a missed cut. The text field is forbidden (`G.forbid = [SJ.FIELD]`) throughout.
- The two existing seas are cut first, with unchanged points and calls. Crisium is cut last, after the river, so every
  earlier cut draws the same random numbers and stays where it was.
- The header comment and the moon's comments now describe three seas.

**In the render** (the sheet's path parsed in the browser, `adv/probe.cjs`):
- **The hole.** One closed hole of 17 vertices (hole 403, the last cut), centred at (872.37, 1474.84), which is
  C + (82.37, −30.16). Its box is 18.9 × 26.4 px, and its area is 328 px² (an exact 17 × 25 oval is 334 px²).
- **Paper.** 8.41 px to the nearest ring cell, 12.41 px to Serenitatis with Tranquillitatis and 28.05 px to the next
  ring cell: all above the ruling's 4 px and `putAll`'s 4.2 px bridge.
- **The other seas.** Their areas are unchanged (7,321 and 3,186 px²). The three seas cover 10,835 px², 30.7% of the
  face (π · 106²).
- **Pixel diff.** On `sangeet.full.png` and `sangeet.art.png`, 384 pixels change. 362 are inside Crisium's box
  (x 858–887, y 1457–1493); the other 22 are on the same rows and change by at most 6 levels (the anti-aliasing of the
  one sheet path). The phone render changes only in x 275–327, y 525–539.
- **By eye.**
  - At 100% and 2× it is a small oval sea of its own near the right-hand limb, with paper all round. At 6× its edge has
    the same scissor hand as the other seas.
  - On the phone render it is a distinct third sea of about 7 × 10 px. The disc now reads as the full moon's face, not
    as two blots.

**`SJ_CHECK`** (in the browser, all five cards). Only the sangeet's figures move: one more hole, and a cut share of
5.01% (5.00% in round 1).

| Card | Holes | Cut share | Min bridge | Min margin | Min clearance to text | Islands | Strands | Self-crossings, overlaps | Problems |
|---|---|---|---|---|---|---|---|---|---|
| Wedding | 374 | 5.24% | 4.11 px | 44.1 px | 43.68 px (venue) | 0 | none | 0, 0 | none |
| Haldi | 470 | 5.25% | 4.11 px | 44.1 px | 75.95 px (names) | 0 | none | 0, 0 | none |
| Mehendi | 457 | 5.38% | 4.11 px | 44.1 px | 75.95 px (names) | 0 | none | 0, 0 | none |
| Sangeet | 404 | 5.01% | 4.11 px | 44.1 px | 69.59 px (title) | 0 | none | 0, 0 | none |
| Reception | 374 | 5.63% | 4.11 px | 44.1 px | 78.87 px (names) | 0 | none | 0, 0 | none |

On every card `dropped` is 0. `SJ_CHECK.missed` is the same 14 kadamb leaves as in round 1, and Crisium is not among
the misses.

### What I ran

- **The render.** `render-design.cjs` (with PDFs), 05:31–05:32 UTC. It exited 0, and `out/check.json` has 0 problems
  and 0 warnings on all five cards. The renders are byte-identical to the finisher's.
- **The film.** `make-film.cjs --contact-only`, 05:36 UTC. It exited 0 with `"warnings": []`: 63.0 s, 20 bars. The
  film folder's 72 files are byte-identical before and after (md5), so the finisher's film output already carried
  both rulings.
- **The site pack.** A `make-site-pack` dry run into scratch: 1 design and 5 scenes, with a manifest identical to the
  finisher's.
- **The checks.** `adv/words.cjs` compares the three changed cards with the slate. Round 1's `ver/zone.cjs` (read
  only) counts cut pixels in each `textZone`.

### Independent hunt (the changed cards)

**No must found.**
- **Facts.** Dates, times, venues and addresses match the slate, and the weekdays are right: Thursday 22 April 2027
  (haldi), Wednesday 21 April 2027 (mehendi) and Thursday 22 April 2027 (sangeet).
- **Script lines.** Code point by code point they are the slate's:
  - हल्दी: 0939 0932 094D 0926 0940;
  - मेहंदी: 092E 0947 0939 0902 0926 0940;
  - संगीत संध्या: 0938 0902 0917 0940 0924 0020 0938 0902 0927 094D 092F 093E.

  Shaping is right at 1:1: the ल्द and ध्य conjuncts, the matras and the anusvaras.
- **Hidden characters.** There are none in the three sources: no no-break space, soft hyphen, zero-width or
  directional mark.
- **Fallback.** Every line is in its declared face, and `document.fonts.check` is true for each.
- **Phone.** The smallest Latin text is 40 px, the brief's floor, and the new lines read on the phone render.
- **Cut off.** Nothing is clipped, on the cards or in the film's layers.
- **The art files.** `haldi.art.png` and `mehendi.art.png` are unchanged; `sangeet.art.png` is a complete piece with
  the new sea.
- **One hand.** Crisium is cut in the suite's hand, and the new lines are set like the rest. The three cards still
  read as one suite with the wedding and the reception.

**Checked and accepted (not findings).**
- **The "to celebrate" refrain.** The mehendi, haldi and sangeet lines now all end "to celebrate", and the film plays
  them in three scenes in a row. It is the ruling's wording, and it reads as a deliberate suite device.
- **The haldi line's width.** It matches the names' width; see "Craft" above.

### Brief 6.4 and design.json (the changed cards)

| Card | Names | Date | Other lines | Devanagari | Text ink | Names / date ink (y) |
|---|---|---|---|---|---|---|
| Haldi | 96 px | 44 px | 40 px (HALDI 44 px) | हल्दी 140 px | x 231–849, y 286–1188 | 683–754 / 824–869 |
| Mehendi | 96 px | 44 px | 40 px (MEHENDI 44 px) | मेहंदी 140 px | x 231–848, y 283–1122 | 683–754 / 824–869 |
| Sangeet | 96 px | 44 px | 40 px (SANGEET SANDHYA 44 px) | संगीत संध्या 140 px | x 226–853, y 286–1066 | 683–754 / 824–869 |

- **6.4.** Every changed card meets every limit, and every line's ink is centred on x 540 within ±2 px. The mehendi's
  text ink narrows from x 214–864 to x 231–848 with its shorter line.
- **The site block.** `design.json` is unchanged, and it still fits the art:
  - no cut pixel lies inside any card's declared `textZone` (19, 7, 62 × 60); the nearest cut is 41 px outside;
  - the measured zones lie inside the declared ones: haldi 61 × 53 at (19, 11), mehendi 61 × 50 at (20, 11), sangeet
    62 × 47 at (19, 11);
  - the art inside the zones is unchanged, so the site contrast is as in round 1.
- **The film block.** It is unchanged and still right: 63.0 s, 20 bars, the family's order, fades and no particles;
  frame 0 is the wedding poster. The sangeet's `L2-sheet` has the new hole (clear at (872, 1475), paper at
  (860, 1475)), and `L1-shadow` matches it.

### Remaining

| ID | Severity | Card | Where | Problem | Fix |
|---|---|---|---|---|---|
| C6 (rest) | should | all five | the cut share, 5.01–5.63% | The finding aims at 10–15%; the slate's white sheet, its asymmetric grove and the uncut text field cap it | The AD accepts the gap (point 4 in `S08-fixes.md`), or changes the grove's brief in the slate |
| V1 | could | wedding | the invocation, `.inv` | 40 px against the slate's 44 px, with no ruling on record | The AD confirms 40 px and the slate's type line follows; or set `.inv{color:var(--sindoor);font-size:44px}`, keep the ink top at y 168 or lower, the gap to शुभ विवाह at least 30 px and the centre on x 540, then re-render and re-run the contact sheet |
| V3 | could | haldi, mehendi | `S08-design.md`: the haldi and mehendi Hierarchy lines (about lines 375 and 391), A17 (about 569) and the note on long lines (about 643) | The design record still quotes "Turmeric and blessings for" and "An afternoon of henna and songs for", and names the mehendi's line as the 35-character one | Quote "Turmeric and blessings to celebrate" and "Henna and songs to celebrate" in all three places. In the note, the two long lines are now the haldi's (35 characters, 620 px) and the reception's (37, 662 px) |

W1 and V2 are closed by AD1 and AD2.

### For the art director

- **AD1 and AD2** are in as ruled and done well. Nothing more is needed from you on them.
- **The refrain.** With AD1, three function cards in a row end "to celebrate", on the cards and in the film. I read it
  as deliberate and do not raise it.
- **Still yours from round 1:** C6 (point 4) and V1, as in the table.

### For other roles

- **The slate keeper.** W1's outcome needs no slate change: the names stay as the slate gives them, and the slate holds
  no invitation wording. AD2 needs none either, as the slate does not describe the moon's seas. The rest of the
  round-1 list stands.
- **Whoever next edits `S08-design.md`:** V3.

### Scratch files

In `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S08/adv/`:
- **Scripts:**
  - `probe.cjs` (`SJ_CHECK`, faces, lines, code points and the moon's holes, in a render slot; output in
    `probe.json` and `probe.log`);
  - `words.cjs` (lines, facts and weekdays against the slate);
  - `ink.cjs` (ink boxes), `diff.cjs` (pixel diff against the renders from before the rulings), `moon.cjs` (moon
    crops), `crop.cjs` and `tile.cjs`.
- **Logs:** `render1.log`, `film1.log`, `film-md5-before.txt` and `film-md5-after.txt`.
- **Pack:** `pack/`, the site pack dry run.
- **Copies and crop sheets:** `fin-out/` (the finisher's `out/` before my render); `full3.png`, `inv1x.png`,
  `phone3.png`, `moon.png`, `t2.png`, `contact-inv.png` and `titles.png`.

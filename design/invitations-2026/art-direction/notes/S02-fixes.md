# S02 Kalava Knot: finisher's record

## Round 1 (7 December 2026, UTC)

Inputs: `S02-review-craft.md` (C1-C17) and `S02-review-culture.md` (W1-W5).

Outcome:
- All five musts (C1-C5) are fixed.
- The shoulds:
  - C8-C15, W1 and W2 are fixed.
  - C6 is fixed except its height target, which is declined (a reef knot cannot be that shallow; see Declined).
  - C7 is measured and goes to the AD. Its first step (the copper) is done through C3. The five leaves wait for the
    AD, because the slate says two.
- The coulds C16, C17, W3 and W5 are applied (C16 was withdrawn in round 2: see V1). W4 is a slate fact, so nothing
  changes until the AD rules.
- The renders, the PDFs and the film contact sheet are current (see Checks).

Files changed:
- In the design folder:
  - `assets/kalava.js`:
    - the cord (C1);
    - the winds and the crossings (C2, C4);
    - the kalash, the leaves and the doob (C3, W1);
    - the gathbandhan (C6), the dori bow (C13) and the braid (C14);
    - `KK.ply` (the Sangeet's single plies, so the whole suite has one cord).
  - `wedding.html`: C9, C10, C11, C16, C17.
  - `haldi.html`: C9 and C11, and its script comment (W1).
  - `mehendi.html`: C9, C11, W3.
  - `sangeet.html`: C9, C11, W2.
  - `reception.html`: C8, C9 and C11, and its script comment (C13).
  - `design.json`:
    - the concept (W5);
    - four colours in `palette.others` (C3);
    - four site `textZone`s (C5, C8, C12);
    - film `bars` (C15).
- In the film folder: `films/02-kalava-knot/film.json`, rewritten by `make-film.cjs --contact-only`. The wedding scene
  goes from 4 bars to 3, and the duration from 66.0 s to 63.0 s.

No slate fact or script line changed. I checked the text in every card's `qa.json` against `slate.json`:
- Every date line, time line, venue and address is on its card verbatim.
- So are the five script lines.
- So are both parents' lines.

The invocation's characters are the slate's: ॥ श्री गणेशाय नमः ॥. Only its spacing changed (C16):
- The space before the closing ॥ is now U+200A (a hair space).
- A hair space also follows the opening ॥'s word space.
- नमः still ends in U+0903, the visarga.

**Round 2 correction (V1).** That was wrong: a hair space is a character, so the line was no longer the slate's string.
Round 2 restores the slate's characters and keeps the same spacing in CSS.

### Fixed

**C1 (must): the cord.** The changes are in `KK.G`, `KK.segments` and `segPieces`.
1. The silhouette is scalloped:
   - `bump` goes from 1.6 to 2.4 px, and the side convexity (`KK.G.side`) from 0.45 to 1.1 px;
   - the cord measures 18.2 px over the swells, on the same 13.5 px body.
2. Each segment has two flat tones, split along the 38° twist:
   - the 57% that faces the light (from the top, a little left) is the ply colour;
   - the 43% turned away is the ply mixed 14% toward #2a0a04;
   - the second tone is a second path, not a gradient.
3. Each segment has four or five fibre hairlines along the twist: 0.55 px, 40% opacity, in the edge tone. They
   replace the two 0.6 px lines.
4. A slow seeded drift runs along each strand: two summed waves of about 200 px, step ±5% and body ±0.5 px. The
   slate's ±0.4 px jitter, 38° angle, 1 px dark edge and 3 px gaps all stay (slate risk 1).
5. Stray fibres lift off both edges: 3.5 per 100 px of cord, 0.5 px wide, 4-9 px long, in the ply colours.
6. Haldi only (`KK.FN.haldi`):
   - the contact shadow goes from 18% to 30%;
   - the saffron segment edge goes from #a35d16 to #8a4a10.

   The saffron ply now holds on the phone render.
- The Sangeet's single plies (`KK.ply`, the ghungroo string) use the same two-tone segments and hairlines.
- I checked every knot at 300% and on the phone renders.

**C2 (must): the winds and the gaps.**
- The `KK.wind` pitch goes from 18 to 16.2 px on the haldi neck, the mehendi binding and both wedding winds. Five
  turns now span 81 px on the 84 px neck.
- The half-disc caps are gone:
  - Each wrap's end is foreshortened to 35% of the cord width.
  - The segment chain runs on into it, with the grooves set on a half-cylinder, so the thread is seen going round.
  - The segments darken as they turn away, up to 24% toward #2a0a04 over the last 18 px.
- A 1 px groove in the edge tone runs between turns: from 0.1 to 0.9 of each wrap, at 70%, with round caps.
- In `KK.scene`, the slate's 3 px gap stays. It is filled, inside the under-strand's own outline, with:
  - #2a0a04 at 35% on the ivory and the turmeric;
  - the existing dark-ground shadow colours at 50% on the olive, teal and bottle green.
- Where the over-strand is in another layer (the border cord over a wind), its segment outlines are cut out of that
  fill, so the fill never lies on top of it.
- I checked at 300%:
  - the haldi neck (scratch `fin/f-hal-2.png`);
  - the mehendi binding (`fin/f-meh-2.png`);
  - both wedding winds (`fin/f-wed-knot.png`).

**C3 (must): the kalash, the leaves and the doob.**
1. The kalash is copper:

   | Element | Colour |
   |---|---|
   | Body | #9a4a26 (3.73:1 on turmeric) |
   | Shaded zones | #6e3218 |
   | Turned rings | #c9773f |

   All three are in `palette.others`.
2. The crescent is gone. The dark tone is now:
   - a lathe-turned band between two rings on the lower belly;
   - the zone under the lip.

   The band's edges follow the rings' ellipses, and two thin turned rings sit on the shoulder.
3. The leaves (`KK.leaf`) are redrawn:
   - 300 × 62 and 316 × 66 px (about 4.8:1), with drawn-out tips;
   - 7 pairs of lateral veins in the pale ground tone, and a slightly wavy margin;
   - the right leaf is turned to show its paler underside, #6f8f4a (also added to `palette.others`).

   They differ in length and droop (+24 and −22), so the pair is not a mirror V. Their stalks cross in the mouth.
   W1 decides where they stand: in the mouth, with nothing under the cord. That replaces C3's "overlapping each other
   under the wraps", which assumed the old placement.
4. Five leaves are not drawn, because the slate says two (see For the AD).
5. The wind is redrawn as in C2.
- Crops: `fin/f-hal-1.png` (1:1), `fin/f-hal-2.png` (lip, stalks and wind at 300%), `fin/f-hal-3.png` (bands and a
  leaf at 200%).

**C4 (must): the reception bow's centre.**
- The loop's legs leave the knot's wrap at 34° to the level cord, so each crossing cuts one clean gap across the
  under-strand.
- In `KK.scene`, a segment with less than 25% of its area showing after masking is now filled in the gap shade
  instead of its ply.
  - Dropping it would open a hole to the bare ground inside the 3 px gap: the sticker outline that C2 removes.
  - Filling it keeps the under-strand's outline, and no coloured sliver survives.
- Masks and shades now stop at the over-strand's own ends, plus its cap. That removed dark wedges that had run past
  the short wrap.
- I checked at 400% and 600% (`fin/f-rec-2.png`, `fin/c-r1x4.png`, `fin/c-r2x4.png`). There are no slivers and no
  square-chopped pieces.

**C5 (must): the sangeet site block.** `"textZone": {"x": 14, "y": 43, "w": 72, "h": 50}`:
- y 826-1786;
- 61 px under the lowest bell (its art ends at y 765).

The zone check finds no art pixel inside it (see Checks).

**C6 (should): the gathbandhan.** Fixed except the height (see Declined).
- The knot is dressed tight:
  - each leg pair is pressed side by side;
  - the bends are closed round each other;
  - the eye inside the knot is filled with the gap shade.
- Measured on `wedding.art.png`, the knot body is 74 × 78 px (x 503-576, y 771-848). It was 136 × 76. Its width is
  inside the asked 70-80 px.
- The tails:
  - they run 52 px (rope A, left) and 42 px (rope B, right) past the knot;
  - their frays are 15 and 11 px.
- The gaps are filled as in C2.
- The six crossings keep their sequence, so it is still a reef knot.
- Clearance: 28 px to Pragya's ink above and at least 43 px to Saurabh's below (it was 28 and 34). The knot now sits
  in the gap between the names at about half its old width.

**C7 (should, AD ruling): the haldi's colour balance.** The steps that need no ruling are done. Measured on the new
`haldi.full.png`, by HSV hue over all pixels:

| Measure | Before | Now |
|---|---|---|
| Outside 20-60° | 5.3% | 8.46%: 7.35% under 20° (the copper and the red ply), 1.11% at 60-300° |
| Green (hue 70-170°, saturation 15% or more) | 1.85% | 1.08% |

- The green fell because C3's 5:1 leaves have 58% of the old leaves' area: 300 × 62 and 316 × 66, against 352 × 90
  and 374 × 96 (1.85% × 0.58 = 1.07%).
- W1's optional five-leaf fan at these proportions (−150° to −30°, the upright one 220 px) would add about 1.4%. That
  gives about 2.4-2.5% green and about 10% outside, as the review estimated.
- The slate's guard (15% outside 20-60°, leaves at 4%) cannot be met on a turmeric ground with either count. The AD
  should restate it or change the ground (see For the AD).

**C8 (should): the reception's spacing.**
- The title is Rozha One 120 px, line-height 1.5, at top 143.
- `.tx` has a 54 px line-height.
- The other tops:

  | Line | Top |
  |---|---|
  | Hosts | 550 |
  | Invitation | 604 |
  | Saurabh | 788 |
  | & Pragya | 942 |
  | Date | 1194 |
  | Time | 1248 |
  | Venue | 1354 |
  | Address | 1408 |

- Measured ink against the review's targets:

  | Element | Target | Measured |
  |---|---|---|
  | Title | about 170 to about 448 | 169-447 |
  | Hosts | 560-591 | 560-591 |
  | Invitation | 614-709 | 614-709 |
  | Saurabh | 809-917 | 809-917 |
  | & Pragya | 963-1106 | 963-1106 |
  | Date | 1204-1245 | 1203-1248 (44 px, C11) |
  | Time | 1258-1298 | 1258-1298 |
  | Venue | 1364-1404 | 1365-1404 |
  | Address | 1418-1459 | 1419-1459 |
  | Bow | from 1537 | from 1537 |

- The gaps:

  | Gap | Size |
  |---|---|
  | Title to hosts | 113 px |
  | Invitation to names | 100 px |
  | Names to date | 97 px |
  | Address to bow | 78 px |

- The reph now starts at y 169, 25 px below the y 144 safe line and about 96 px under the cord.
- There is now one hero: the 140 px names, with the title at 120 px.
- `"textZone": {"x": 14, "y": 8, "w": 72, "h": 69}`:
  - y 154-1478;
  - 59 px above the bow;
  - no art pixel inside.

**C9 (should): the Latin line pitch.**
- `.tx{line-height:54px}` (1.35) is set on all five cards.
- Each group's first `top` stays. Every later line moves up 8 px for each line above it:

  | Card | Time | Venue | Address | Dress or note |
  |---|---|---|---|---|
  | Haldi | 677 → 669 | 783 → 767 | 845 → 821 | 951 → 919 |
  | Mehendi | 1276 → 1268 | 1382 → 1366 | 1444 → 1420 | 1550 → 1518 |
  | Sangeet | 1034 → 1026 | 1140 → 1124 | 1202 → 1178 | 1308 → 1276 |

  The wedding follows C10 and the reception C8.
- The box-overlap warnings are accepted after looking at the crops:
  - date and time, 11 px;
  - venue and address, 7 px;
  - hosts and invitation, 7 px.

  They are line boxes. The ink of neighbouring lines stays 9 px or more apart (the closest pairs are the 44 px date
  over the time).

**C10 (should): the air round the wedding names.**
- The tops are the review's:

  | Line | Top |
  |---|---|
  | Hosts | 340 |
  | Invitation | 394 |
  | Parents | 1058 |
  | Date | 1236 |
  | Time | 1290 |
  | Venue | 1396 |
  | Address | 1450 |

  The names and the knot are unchanged.
- Measured:
  - 104 px above Pragya (the invitation ink ends at 499 and Pragya's starts at 603);
  - 107 px below Saurabh (961, then the parents at 1068);
  - 92 px between the parents (1153) and the date (1245).
- The names (603-961) and the date (1245-1290) stay inside y 600-1300.

**C11 (should): the date line.**
- `[data-role="date"]{font-size:44px}` is set on all five cards, in roman with lining figures.
- The time, venue and address stay at 40 px.
- The widest date, "Wednesday, 19 January 2028", inks at x 251-828 (578 px).

**C12 (should): the haldi and mehendi site blocks.**
- Haldi `{"x": 14, "y": 11, "w": 72, "h": 41}`, which is y 211-998. The leaf and doob tips are now at y 1152 or lower.
- Mehendi `{"x": 14, "y": 46, "w": 72, "h": 44}`, which is y 883-1728, 93 px under the tassel tips (790).
- The zone check finds no art pixel inside either zone.

**C13 (should): the reception bow as a dori.** `KK.bow` now ties the two lengths as a lehenga dori:
- a half bow (a slipped knot) with one loop of about 60 px rising to the right;
- the two ends hanging on into the latkans: they drop 112 and 72 px below the knot's line, then the latkans add 90
  and 88 px.

Measured on `reception.art.png`, the tips are at y 1810 and 1768: 225 and 183 px below the knot's line (y 1585). They
stay 33 px clear of the bottom cord, whose upper edge is at y 1843.

I read "two ends running on about 220 and 180 px into the latkans" as knot to tassel tip. Cord of 220 px before a
latkan of about 110 px would end near y 1915, past the bottom cord and the trim.

The crossing table:
- the knot's wrap goes over everything it gathers;
- the loop goes over the standing part and the end on its own side;
- the right end goes over the left.

It is still "a bow with two latkans", as the slate words it. Crop: `fin/f-rec-1.png`.

**C14 (should): how the braid hangs.**
- The three strands are hitched over the top border cord with a lark's head:
  - the bight lies across the front of the border cord as a shallow smile, sagging 12 px, with its ends turning
    away over the top;
  - the legs pass behind it and come out below;
  - the gaps are filled as in C2.
- The plait has a slow S-sway of 8 px each way.
- The tassels are splayed at 115°, 92° and 68°, with unequal lengths (128, 146 and 118 px).
- Eight strands of each tassel cross into its neighbour (the middle tassel's eight are split four and four).
- Crops: `fin/f-meh-1.png` (1:1) and `fin/f-meh-3.png` (the hitch at 300%).

**C15 (should): the film's length.**
- `"bars": {"wedding": 3}` is in design.json's film block.
- The contact sheet gives 63.0 s: 20 bars at 80 bpm, 3 s a bar, with no warnings.

**C16 (could): the invocation in Canva.** Fixed in the source.
- Tiro Devanagari Sanskrit carries U+200A in its Latin subset, at 0.0625 em. A width test confirmed it: 62.5 against
  99.61 for the fallback font.
- The `margin-right:-.30em` span is gone.
- The space before the closing ॥ is a hair space, and a hair space follows the opening ॥'s word space. At 300% the
  two sides balance (`fin/f-wed-inv.png`).
- No inline margin is left for Canva to drop. नमः keeps U+0903.
- **Round 2: withdrawn (V1).** The hair spaces broke ground rule 2 (the slate's characters, one for one), and they could
  not reach Canva anyway: Canva re-sets the line from `full.png`'s pixels. The line is the slate's string again, with
  the same spacing set by a span's margins. C16's first option, a check after import, is now in the Canva hand-off
  (Round 2, For other roles).

**C17 (could): the parents' line break.** The line now reads "son of Smt. Anita" / "& Shri Pramod Srivastava".

**W1 (should): the leaves and the doob in the kalash's mouth.**
- In `KK.kalashWind`, the stalks start inside the mouth (7 px below the mouth line, within cx ± 14). They are drawn
  after the vessel, and the lip's front band (`K.lip`) is drawn over them, so they come out of the opening.
- They are fanned at −37° and −141° (W1 asked for about −40° and −140°), 300 and 316 px long, with the tips falling.
- The doob stands between them at −95°, 150 px.
- Nothing goes under the cord, and the five-turn wind is unchanged.
- The tips sit at y 1152 or lower. "Dress code: yellow" ends at y 970, so it has 182 px of clearance.

**W2 (should): the sangeet's invitation.** "Ladies, come and sing for Pragya". This is the first of the review's two
wordings.

**W3 (could): "An afternoon of Mehendi for Pragya".**

**W5 (could): the concept.**
- Both apostrophes are now ’.
- The type sentence is the review's: "the type is one ink on each card (kumkum brown on the wedding card): Bodoni Moda
  italic for the people, roman for the facts, Rozha One for the four function titles and Tiro Devanagari Sanskrit for
  the invocation."
- The concept's "six crossings" still holds for the redressed knot.

### Declined, or for the AD

**C6's height (36-44 px): declined.**
- A reef knot dressed flat holds one bight inside the other.
  - The inner bight's two legs lie side by side: two cord widths.
  - The outer bight's legs pass outside them, one above and one below: two more cord widths.
- So the knot is at least four cord widths tall: 4 × 18.2 = 73 px with this cord. It measures 78 px: the 73 px floor,
  plus the 3 px gaps and the curves of the bends.
- 36-44 px is two cord widths. That needs either a cord half as thick, which breaks the one-cord signature, or a
  different knot, which would not be a gathbandhan's reef knot.
- C6's other asks are met: the width (74 px), the tails, the frays and the filled gaps.

**C7: for the AD.** The measurements are above. The guard is a slate decision.

**W4 (could): one courtyard, two names. No change.** "Sinha Niwas, the aangan" (Haldi) and "Sinha Niwas, the courtyard"
(Sangeet) are both slate facts. The AD rules.

**C3's and W1's optional five leaves (pancha pallava): not done.** The slate says two mango leaves. If the AD agrees to
five, the fan is W1's (−150°, −120°, −90°, −60° and −30°, the upright one about 220 px, its tip at y 1070 or lower).

### Checks

**Renders**
- `render-design.cjs` with PDFs: 0 problems on all five cards (`out/check.json`).
- The warnings are text-box overlaps only:
  - date and time, 11 px;
  - venue and address, 7 px;
  - hosts and invitation, 7 px, on the wedding and the reception.
- There are five single-page PDFs, rendered at 03:38-03:39.
- The zone check counts pixels of `art.png` that differ from the ground by more than 40 RGB inside each site
  `textZone`. It finds 0 on all five cards:

  | Card | Zone (x / y / w / h, %) |
  |---|---|
  | Wedding | 12/46/76/47 (unchanged) |
  | Haldi | 14/11/72/41 |
  | Mehendi | 14/46/72/44 |
  | Sangeet | 14/43/72/50 |
  | Reception | 14/8/72/69 |

**Measured ink** (each line rendered alone; y rows):

| Card | Title or names | Date | Last line |
|---|---|---|---|
| Wedding | Pragya 603-744, Saurabh 853-961 | 1245-1290 | address 1461-1501 |
| Haldi | हल्दी 275-398 | 624-669 | dress 930-970 |
| Mehendi | मेहंदी 870-997 | 1223-1268 | dress 1528-1559 |
| Sangeet | महिला संगीत 474-599 | 981-1026 | note 1286-1327 |
| Reception | title 169-447, names 809-1106 | 1203-1248 | address 1419-1459 |

**What I looked at**
- `out/sheet.png` and `out/sheet-phone.png`.
- The wedding (scratch `fin/`):
  - `f-wed-knot.png`: the knot and the winds at 300%;
  - `f-wed-type.png`: the type at 1:1;
  - `f-wed-inv.png`: the invocation at 300%.
- The haldi: `f-hal-1.png` to `f-hal-3.png`.
- The mehendi: `f-meh-1.png` to `f-meh-3.png`.
- The reception:
  - `f-rec-1.png`: the bow at 1:1;
  - `f-rec-2.png`: its centre at 400%;
  - `f-rec-3.png`: the title at 1:1;
  - `c-r1x4.png` and `c-r2x4.png`: 600% device-scale renders of the centre.
- The sangeet: `f-san-1.png`, the invitation and the date.
- The earlier rounds' crops are `c-*.png`.
- The scratch folder is `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S02/fin/`.

**Film**: `make-film.cjs --contact-only` gives 63.0 s, 20 bars at 80 bpm and no warnings.
- The timeline is open 3, mehendi 3, sangeet 3, haldi 3, wedding 3, reception 3 and close 2 bars.
- The cards export as layers: wedding 10 text layers, mehendi 7, sangeet 7, haldi 7, reception 9.
- In `out/contact.png`, every scene's art holds from its first frame. The text builds by group and holds readable.
  The wedding card scene now runs 36-45 s.

### For the art director (slate points: please confirm or overrule)

1. **The kalash is copper, not brass (C3).** The slate calls it brass #b8913a, with #8a6a2a as its dark tone:
   - in `concept`, `craft_system`, `art_source` and `cards[1].mood`;
   - in `palette.notes`: "Brass #b8913a is ghungroo, kalash and latkan metal only".

   The card follows C3's copper. If you keep brass, C3's fallback is #8a6a2a for the body (3.02:1) with #b8913a
   rings.
2. **The leaves stand in the mouth (W1).** Please change the slate's "tucked under the cord at the kalash’s rim"
   (`art_source.notes`), the concept's "tucked under it at the rim" and `cards[1].mood`'s "mango leaves tucked in" to
   "two mango leaves and a doob sprig standing in the kalash’s mouth".
3. **Two leaves or five (C3, W1)?** Five (pancha pallava) is how a kalash is usually dressed. It also lifts the green
   (see 4).
4. **The haldi hue guard can't be met.** Slate risk (3) and `palette.notes` ask for 15% outside hue 20-60° and leaves at
   4%. The new render measures 8.46% and 1.08%; with five leaves, about 10% and 2.5%. Please restate the guard at what
   you approve, or change the ground.
5. **W4.** Is the Haldi's "the aangan" the same place as the Sangeet's "the courtyard"? If so, which word does the
   family use?
6. **The reception title and date.** The slate's concept sets आशीर्वाद / समारोह at 150 px with line-height 1.55, and
   "the date ending near y 1180". Risk (5) says Rozha One "sets the 150 px function titles". C8 sets the reception
   title at 120 px / 1.5 (Rozha One is approved from 70 px), and the date ink now ends at 1248, inside y 600-1300.
   The haldi, mehendi and sangeet titles stay at 150.
7. **The parents' line.** The slate's concept writes “son of Smt. Anita & / Shri Pramod Srivastava”; the card now
   breaks before the ampersand (C17). The words are unchanged.
8. **The craft wording.** `craft_system` describes the old cord: lenses with a 1 px edge and ±0.4 px jitter, a 1.5 px
   contact shadow at 18%, and 3 px gaps. The cord now also has:
   - two flat tones;
   - fibre hairlines and stray fibres;
   - a slow drift of step and body;
   - gaps filled with the shade tone instead of bare ground;
   - a 30% contact shadow on the haldi.

   `palette.notes` names only #3f6b2a for the leaves; the underside #6f8f4a is new.

## Round 2 (7 December 2026, UTC)

Inputs: `S02-verify.md`, round 1 (V1-V3).

Outcome:
- V1 (must) is fixed. The invocation is the slate's string again, character for character, and it looks exactly as
  before.
- V2 (should) is fixed with the verifier's preferred call. The doob leans in at the base of the left leaf, and no
  central stem stands up.
- V3 (could) is applied. The mehendi site accent is #f6c46e.
- Nothing is declined. The render ends with 0 problems, and the film contact sheet is current (see Checks).

Files changed:
- `wedding.html`: the invocation line (V1), and an HTML comment above it that says why its span carries margins.
- `assets/kalava.js`: the `KK.doob` call in `KK.kalashWind` (V2), and the function's comment.
- `haldi.html`: its script comment (V2).
- `design.json`: `cards[2].site.palette.accent` (V3).
- In the film folder, `make-film.cjs --contact-only` rewrote the exported cards and `out/contact.png`. `film.json` is
  unchanged.

No slate fact or script line changed. Round 1's C16 entry and its note on the invocation are updated above.

### Fixed

**V1 (must): the wedding invocation.**
- The line is now the verifier's markup: `॥ <span style="margin:0 -.1978em 0 .0625em">श्री गणेशाय नमः</span> ॥`.
  Its text is the slate's string, and the spacing lives in the span's margins:
  - the left margin (.0625em, 2.75 px, Tiro's hair space) adds a hair after the opening ॥'s word space;
  - the right margin (−.1978em, −8.70 px) takes the word space before the closing ॥ (.2603em, 11.45 px) down to a
    hair.
- The code points, read from the live DOM by `fin2/domtext.cjs`, which does not collapse white space:
  - slate: `0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965`;
  - card: the same.
  - No U+200A, and no other invisible or format character, is left on any of the five cards.
- The glyph positions in the page (the verifier's `invgap.cjs`, run before and after the change):

  | Position | Round 1 (hair spaces) | Now |
  |---|---|---|
  | The opening ॥ ends | x 405.39 | 405.39 |
  | श्री starts | 419.56 | 419.58 |
  | The visarga ends | 671.88 | 671.88 |
  | The closing ॥ starts | 674.61 | 674.61 |
  | The line | 374.41-705.59 | 374.41-705.59 |

- The render confirms it:
  - `wedding.full.png`, `.art.png` and `.phone.png` are pixel-identical to round 1 (0 pixels differ);
  - so the balance approved at 300% is kept: 19 px of clear paper after the opening ॥, 20 px before the closing ॥.
- The film carries it unchanged. Every wedding frame of the new contact sheet is pixel-identical to the verifier's: the
  poster (0-9 s), the wedding scene (36-45 s) and the close (54-63 s).
- The wedding PDF embeds only Tiro Devanagari Sanskrit and Bodoni Moda, and its text layer gives the slate's code
  points.
- The HTML comment above the line says why the margins are there, and not to put hair spaces back.
- C16's first option, a check after import, is in the Canva hand-off below.

**V2 (should): the doob in the haldi kalash.**
- `KK.kalashWind` now calls `KK.doob(cx - 1, ys, -118, { length: 75, bend: 8, seed: 5, ...(lv.doob || {}) })`. It was
  `KK.doob(cx + 3, ys, -95, { length: 150, ... })`.
- The sprig is half as long and leans 28° off upright, toward the left leaf:
  - its blades show above the left leaf's upper edge, near the mouth;
  - nothing stands straight up between the two leaves;
  - the old upright stem (up to y 1152, at x 514-558) is gone. The render changed only inside x 477-555, y 1150-1336.
- It is exactly what the verifier tested: `haldi.full.png`, `.art.png` and `.phone.png` are pixel-identical to
  `verify/v2test/haldiB.*`.
- I looked at the mouth before and after at 1:1, the whole kalash on the phone render, and the sprig at 200%
  (`fin2/f2-check1.png`):
  - At 1:1 the blades read as grass tucked in at the leaf's base, not as a jagged leaf edge.
  - On the phone render two mango leaves fan from the mouth, with no central shoot. The seedling silhouette is gone.
  - The film's haldi frames (27-35 s, `fin2/f2-film-haldi.png`) read the same way.
- The comments in `kalava.js` and `haldi.html` now say where the doob is, and why no stem stands up between the leaves.
- The site zone is unaffected, because it ends at y 998. The hue shares barely move (see Checks).
- Five leaves (pancha pallava) remain the AD's fuller answer (point 9).

**V3 (could): the mehendi site accent.**
- `cards[2].site.palette.accent` is now #f6c46e (it was #f2b65a): the same saffron (hue 38° against 36°), a little
  lighter.
- Against the art inside its zone, at text scale (a 6 px blur):

  | Colour | Median | p99 | Brightest patch |
  |---|---|---|---|
  | #f2b65a (before) | 4.71 | 4.56 | 4.49 |
  | #f6c46e (now) | 5.28 | 5.12 | 5.04 |

- Every site colour on the five cards is now 4.81:1 or more on its brightest patch.
- The site pack carries the new accent, and the import dry run passes (see Checks).

### Declined

None.

### Checks

**Renders.**
- `render-design.cjs` with PDFs gives **0 problems and 12 warnings** (exit 0). The warnings are the same 12 line-box
  overlaps as in round 1, which C9 accepts.
- Every wedding output is pixel-identical to the verifier's render. So is the art of the mehendi, the sangeet and the
  reception.
- The haldi changed only inside x 477-555, y 1150-1336 (the doob).

**Text.** `fin2/domtext.cjs` reads every `.tx` from the live DOM and compares it code point by code point.
- The five script lines equal the slate, with `lang` sa and hi as the slate gives. The reception's line break stands
  for the slate's space, as before.
- All 20 event facts (date, time, venue and address on five cards) and both host lines equal the slate.
- No card carries an invisible or format character (U+00A0, U+200A-U+200F, U+2060, U+FEFF and the like).
- The weekdays are right: 18-22 January 2028 run Tuesday to Saturday.

**Film.**
- `make-film.cjs --contact-only` gives **63.0 s**, 20 bars at 80 bpm, and `"warnings": []`. `film.json` is unchanged.
- Against the verifier's contact sheet, only the frames at 27-35 s (the haldi scene) differ. Every other frame is
  pixel-identical.

**Site.**
- The zones hold only paper grain, at most 74 summed over the three channels (on the wedding's ivory). No cord or art
  lies inside any zone.
- I built the site pack for S02 alone in scratch and ran `npm run templates:import -- <pack> --dry-run`: 1 added, 0
  errors, 0 warnings. The mehendi scene carries #f6c46e.

**The haldi's hue shares** (the verifier's `measure.cjs`): 8.43% outside 20-60° (it was 8.46%) and 1.05% green (it was
1.08%), because the doob is smaller.

**What I looked at.**
- `out/sheet.png` and `out/sheet-phone.png`.
- `fin2/f2-check1.png`:
  - the haldi's mouth, before and after, at 1:1;
  - the kalash on the phone render, before and after;
  - the new sprig at 200%;
  - the invocation at 300%.
- `fin2/f2-film-haldi.png`: the film's haldi frames, 27-35 s.
- The scratch folder is `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S02/fin2/`.

**Noticed, not changed.** The invocation's ink sits 6 px right of the card's centre (ink x 389-702, centre 545.5).
- The cause is the ॥ glyph, which carries its ink at the right of its advance: about 14.5 px of side-bearing on its
  left, about 3 px on its right.
- The other lines are centred within 1.5 px, and the italic names within 4.5 px.
- It is pixel-identical to what round 1 and the verifier approved, and it is not a finding, so I left it.
- If the verifier wants it changed, `padding-right:12px` on the invocation's div centres the ink at 539.5 without
  touching a character.

### For the art director (round 2)

Round 1's points 1-8 and the verifier's points 9 and 10 stand, with two updates:
- **Point 2, the slate's wording for the haldi.** The doob no longer stands between the leaves: it leans in among the
  base of the left leaf. If the AD keeps two leaves, the wording would be "two mango leaves standing in the kalash’s
  mouth, with a doob sprig among them".
- **Point 4, the haldi hue guard.** The figures are now 8.43% outside 20-60° and 1.05% green.

### For other roles

- **Canva import.** This is C16's first option, moved here from the source by V1. Canva re-sets the invocation from
  `full.png`'s pixels. After import:
  - check that नमः ends in the visarga (U+0903), not a colon;
  - check the gap before the closing ॥. On the card the two gaps are equal: 19 and 20 px of clear paper beside the
    ink. Set with plain word spaces, the closing gap opens to about 29 px against about 16 px for the opening one, so
    tighten it to match.

## Round 3 (7 December 2026, UTC)

Inputs: `S02-verify.md`, round 2 (V4).

Outcome:
- V4 (must) is fixed with the verifier's change, exactly as tested.
- Nothing is declined.
- The render ends with 0 problems, and the film contact sheet and the site pack are current (see Checks).
- No flat area is left on any card.

Files changed:
- `assets/kalava.js`, in `KK.scene` only:
  - the `grained` helper;
  - the two replacements;
  - the comment above the function.
- In the film folder, `make-film.cjs --contact-only` rewrote the exported cards and `out/contact.png`. `film.json` is
  unchanged.
- The five HTML files and `design.json` are unchanged. No slate fact or script line changed.

### Fixed

**V4 (must): the drawn devices were dead-flat fills (A22).**
- In `KK.scene`, after ``const pre = `${prefix}-${name}-`;``:

  ```js
  const grained = (svg) => (svg ? `<g filter="url(#${pre}grain)">${svg}</g>` : '');
  ```

  - `${under[name] || ''}` is now `${grained(under[name])}`.
  - `${extras[name] || ''}` is now `${grained(extras[name])}`.
  - This is the cord's own filter in the same layer, with the same seed and strength (0.12), and no new parameter. So
    each layer still has one grain.
- The comment above `KK.scene` now says that `under` casts no shadow but takes the cord's grain, and that `extras` lies
  inside both the shadow and the grain.
- What now takes the grain:
  - haldi: the kalash, its two leaves, the doob and the lip (`under`, from `KK.kalashWind`);
  - sangeet: the five ghungroo and their ring fronts (`extras`, from `KK.bells`);
  - reception: the two latkans (`extras`, from `KK.bow`);
  - mehendi: the three tassels and their whippings (`extras`, from `KK.braid`).
- None of these builders applies a filter of its own, so nothing is grained twice.
- The code equals the verifier's patched copy (`verify2/gtest/kalava-g.js`) line for line. Only the comment differs.
  All 15 card renders (art, full and phone for each of the five cards) are byte-identical to the verifier's test
  renders, so what ships is exactly what was tested.

**What changed on the cards** (`.art.png` against round 2; `fin3/diff.cjs`):

| Card | Pixels changed | Where | Largest change (summed) | Inside the site zone |
|---|---|---|---|---|
| Wedding | 0 | – | – | 0 |
| Haldi | 80,977 | x 295–780, y 1157–1755 | 83 | 0 (zone y 211–998) |
| Mehendi | 10,674 | x 421–647, y 613–791 | 30 | 0 (zone y 883–1728) |
| Sangeet | 4,608 | x 405–676, y 695–766 | 32 | 0 (zone y 826–1786) |
| Reception | 5,385 | x 472–597, y 1651–1810 | 34 | 0 (zone y 154–1478) |

**The flat area** (the verifier's `flatinv` measure: 4 × 4 tiles with luminance sd under 0.05; `fin3/flat.cjs`). I
also counted with no floor, that is every flat tile, not only colours with 8 or more:

| Card | Round 2 | Now (with the floor) | Now (no floor) |
|---|---|---|---|
| Haldi | 78,320 px | 0 | 0 tiles |
| Sangeet | 2,864 px | 0 | 0 tiles |
| Reception | 656 px | 0 | 0 tiles |
| Wedding, mehendi | 0 | 0 | 0 tiles |

**The texture now.** I took the tiles that were dead flat in round 2 and measured the same tiles after
(`fin3/tiles.cjs`). I compared them with the paper on the same card.

| Card | Fill (round 2 colour) | Median tile sd now | Paper on the card | Mean colour now |
|---|---|---|---|---|
| Haldi | Copper body #9a4a26 | 2.45 | 1.99 | #9d4d27 |
| Haldi | Shade #6e3218 | 3.19 | 1.99 | #723619 |
| Haldi | Mouth band #4f200f | 3.70 | 1.99 | #542411 |
| Haldi | Leaf #3f6b2a | 2.54 | 1.99 | #446d2b |
| Haldi | Leaf underside #6f8f4a | 1.69 | 1.99 | #73914a |
| Sangeet | Ghungroo #b8913a | 2.72 | 1.71 | #b38e3a |
| Sangeet | Ghungroo dark #8a6a2a | 1.97 | 1.71 | #86682a |
| Reception | Latkan cap #b8913a | 2.91 | 1.73 | #b38e39 |
| Reception | Latkan cap dark #8a6a2a | 1.25 | 1.73 | #8a6929 |

- None of the 5,115 formerly flat tiles (4,895 on the haldi, 179 on the sangeet, 41 on the reception) is still flat.
- The fills now carry the same order of speck as the paper's tooth: felt, not seen. Their colours move by 5 or less
  per channel, so `palette.others` still names them.
- The cord and the paper measure exactly as before.

**Edges.**
- On the haldi, 238 changed pixels moved further than a grain speck can (0.29% of the changed pixels; a speck removes
  at most about 16% of the ink). They lie:
  - on the belly's outer edge at its widest;
  - round the lip;
  - on the turned rings;
  - on the leaf and doob edges near the mouth;
  - on the foot's bottom edge.
- 134 went lighter and 104 darker. When a group is drawn through a filter, Chromium anti-aliases its edges a fraction
  of a pixel differently. Nothing is clipped:
  - no stroke is cut at the edge of the filtered area;
  - the two such pixels nearest that edge are on the foot's bottom edge, at y 1754, and each went slightly darker (15
    and 17 summed).
- The mehendi, sangeet and reception have no such pixels. At 300% the edges look as they did.

**What I looked at** (scratch `fin3/`):
- `v4-haldi-300.png`, before and after at 300%:
  - the lip, the neck and the wind: the speck now shows in the copper, the dark mouth and the band, and the wind's
    contact with the neck is unchanged;
  - both sides of the belly: same silhouette, now with tooth;
  - the left leaf: the veins and midrib are unchanged, with a fine speck in the green.
- `v4-devices-300.png`:
  - at 300%, the ghungroo, which are no longer flat discs: the brass is specked like the cord beside it, and the slots,
    crescents and ring fronts stay crisp, with nothing at the top of the rings clipped;
  - at 300%, the latkan caps;
  - at 200%, the mehendi tassels, unchanged to the eye.
- `v4-phone-200.png`: the kalash, the ghungroo and the latkans on the phone renders look as before, with no moiré and
  no colour shift.
- `out/sheet.png`: the whole set reads as before.
- The scratch folder is `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S02/fin3/`.
  Round 2's renders, `contact.png` and `film.json` are kept there in `before/` for the diffs.

**S02-design.md no longer holds at A22.**
- Its stage-2 self-review (line 658: "One cotton paper (seeds 22–25), and grain on the cord only") no longer describes
  the suite. The kalash, its leaves and doob, the ghungroo, the latkans and the tassels now take the cord's grain too.
  It is the same filter in the same layer, so it is still one paper, one grain.
- The stage-1 line (line 308, the wedding alone: "one grain on the cord") still holds, because the wedding has no
  `under` or `extras` and is unchanged.

**Left as it is.** The frays at the cut ends (`L.ends`) stay outside the grain group, as V4 leaves them:
- they are 0.8 px fibre strokes with no fill;
- the flat check finds no flat tile on any card.

### Declined

None.

### Checks

**Renders.**
- `render-design.cjs` with PDFs: **0 problems and 12 warnings**, exit 0.
  - The warnings are the same 12 line-box overlaps as in rounds 1 and 2 (C9).
  - Each card's QA content in `check.json` (problems, warnings and measured text zone) is identical to round 2.
  - The five PDFs were rendered again.
- The wedding's outputs are byte-identical to round 2.

**Flat area.** 0 px on every card, with the verifier's floor and without it (see above).

**Film.**
- `make-film.cjs --contact-only`: **63.0 s**, 20 bars at 80 bpm, `bhupali-santoor`, `"warnings": []`. `film.json` is
  unchanged.
- The timeline is unchanged: open 0–9 s, mehendi 9–18, sangeet 18–27, haldi 27–36, wedding 36–45, reception 45–54,
  close 54–63.
- Frame by frame against round 2 (`fin3/cdiff.cjs`):
  - the poster (0–8 s), the wedding scene (36–44 s) and the close (54–62 s) are pixel-identical;
  - each function scene differs only inside its device's box, by at most 21 (summed) at contact-sheet scale:

    | Scene | Device |
    |---|---|
    | 9–17 s | the tassels |
    | 18–26 s | the ghungroo |
    | 27–35 s | the kalash |
    | 45–53 s | the latkans |

- The contact sheet reads as before:
  - frame 0 is the poster, with the names and the date;
  - each scene's art is whole from its first frame;
  - the text builds by group;
  - the close holds on the names and the date.

**Site.**
- I built the site pack for S02 alone in scratch (`fin3/sitepack`). Its `manifest.json` is identical to round 2's,
  and it carries the new art.
- `npm run templates:import -- <pack> --dry-run`: **1 added, 0 errors, 0 warnings**.
- Nothing changed inside any site zone, so round 2's contrast figures for the site colours stand.

**Text.** The HTML files and `design.json` are unchanged, so every fact and script line stands as round 2 checked it
code point by code point.

### For the art director (round 3)

Points 1–10 stand as written (round 1's 1–8, and the verifier's 9 and 10). V4 needs no ruling.

### For other roles

- **Canva import.** Import from the renders made in this round. The art of the haldi, mehendi, sangeet and reception
  changed (outside every text zone).
- Round 2's checks stand:
  - नमः ends in the visarga (U+0903);
  - the gap before the closing ॥ matches the opening one;
  - the four titles arrive as live text runs;
  - the figures are lining.

## Art director's rulings (7 December 2026)

Inputs: the art director's rulings AD1 (the haldi kalash) and AD2 (the sangeet venue).

Outcome:
- AD1 is applied as written. The haldi kalash is dressed with five mango leaves (pancha pallava), with the doob among
  their bases.
- AD2 is applied on the card. Its second half, `design.json`'s sangeet event, had nothing to change (see Could not be
  done).
- The render ends with 0 problems. The film contact sheet is current, with no warnings.

Files changed:
- `assets/kalava.js`, in `KK.kalashWind` only: the leaves, and the comment above the function.
- `haldi.html`: the script comment. No text line changed.
- `sangeet.html`: the venue line's words.
- In the film folder, `make-film.cjs --contact-only` rewrote the exported cards and `out/contact.png`. `film.json` is
  unchanged.
- `design.json` is unchanged.

### Fixed

**AD1: five mango leaves on the haldi kalash.**

Before:
- two leaves, 300 × 62 and 316 × 66 px, fanned at −37° and −141° (about 50° either side of upright), tips falling;
- their stalks started under the lip's front rim;
- a 75 px doob sprig leaned in at the left leaf's base, 28° off upright.

Now `KK.kalashWind` draws a table of five leaves and the doob, back to front:

| Piece | Root, from the axis | Direction | Off upright | Above the rim | Width | Droop | Seed | Face |
|---|---|---|---|---|---|---|---|---|
| Middle leaf | +3 px | −86° | 4° right | 144 px | 42 px | 5 | 29 | upper side |
| Doob | −8 px | −104° | 14° left | 66 px | | bend 6 | 5 | |
| Inner left | −10 px | −125° | 35° left | 170 px | 47 px | −10 | 31 | underside |
| Inner right | +12 px | −59° | 31° right | 163 px | 45 px | 12 | 37 | upper side |
| Outer left | −22 px | −153° | 63° left | 200 px | 51 px | −16 | 19 | upper side |
| Outer right | +21 px | −34° | 56° right | 193 px | 49 px | 11 | 23 | underside |

How it is dressed:
- **In the mouth.** Each blade rises from the mouth's far rim, and its 30 px stem runs on down into the water.
  - A clip keeps only what lies above the mouth's front edge.
  - The lip's front band is drawn again over the stems.

  So no stem or cut end shows above the rim. Inside the opening, the stems go down into the water.
- **The fan.** The middle leaf stands near upright. The other four fan out to each side at increasing angles, 31–35°
  and then 56–63°, tips up and outward and falling a little.
- **The bases.** All five overlap at their bases, inside 43 px of the mouth. They are drawn in this order: middle,
  doob, inner pair, outer pair. So the front leaves overlap the back ones.
- **No two alike and no mirror.**
  - Each leaf has its own length, width, angle, droop and seed. The seed sets its bow, margin waves and veins.
  - The two leaves of a pair differ by 4–7° in angle, 7 px in length and 2 px in width.
  - The undersides face out on the inner left and the outer right, not on a matching pair.
- **Tones and grain.** The leaves keep the existing #3f6b2a and the underside #6f8f4a. The midrib and veins are in the
  ground colour, as before. The leaves are drawn in the haldi's `under.knot`, so they take the cord's one grain (V4),
  as the kalash does.
- **The doob** stands among the bases, 66 px long and 14° off upright, shorter than every leaf; its top (y 1228) is below the tips of the middle leaf and the inner pair (it is level with the outer right's tip and above the outer left's: AD verifier V6). So it cannot read as
  a lone shoot (V2).
- **The code.**
  - `haldi.html` calls `KK.kalashWind` as before, and the fan is the function's default.
  - The old `leaves.left`, `leaves.right` and `leaves.doob` overrides are gone; nothing used them.
  - `leaves.fan` replaces the whole table.

**Why the outer leaves are longer.**
- The dress line holds the middle leaf's height. Its tip can rise to about y 1182 before it comes nearer the line's ink
  than the two leaves did (211.7 px).
- So the middle blade is 144 px, the inner pair 163–170 px and the outer pair 193–200 px.
- My first five-leaf fan measured 0.93% green, less than the two leaves. Its leaves were narrower (40–46 px), and its
  outer pair shorter (188 and 182 px). I widened the leaves to 42–51 px and lengthened the outer pair. Now the five
  carry at least the green and the outside share that the two leaves did (see the hue guard).

**What did not change** (`haldi.full.png` against round 3's render, `ad/regdiff.cjs`):
- Every pixel from y 1337 down is identical, including the body's grain. That covers:
  - the lip's front band;
  - the kalash body and its copper tones;
  - the cord's wind and both its ends;
  - the shadow.
- The text zone (y 211–998) and the rest of the card are identical.
- 31,701 pixels changed, all inside x 295–781, y 1156–1336: the old leaves are gone and the new ones are drawn.

**Clearances** (`ad/clear.cjs`):
- The leaf mask is the art with the leaves against the art without them. The text ink is `full` against `art`.
- Each cell gives the vertical gap and the nearest distance, in px.

| From | Two leaves | Five leaves |
|---|---|---|
| Title हल्दी (ink y 274–398) | 759 / 780.0 | 786 / 788.9 |
| Invitation line (475–516) | 641 / 650.4 | 668 / 668.1 |
| Date (624–669) | 488 / 500.0 | 515 / 525.1 |
| Time (679–710) | 447 / 447.0 | 474 / 474.0 |
| Venue (777–818) | 339 / 349.8 | 366 / 371.2 |
| Address (831–872) | 285 / 289.8 | 312 / 312.1 |
| Dress code (930–970) | 187 / 211.7 | 214 / 216.8 |
| Left / right card edge | 295 / 298 | 333 / 354 |
| Border cord's inner edge, left / right | 223 / 227 | 261 / 283 |
| The fan's box | x 295–781, top y 1157 | x 333–725, top y 1184 |

- The fan keeps more than the two leaves' clearance from every line and both edges, by both measures.
- By the vertical gap alone (187 px), the middle leaf could stand about 25 px taller. I kept the stricter reading:
  that taller tip would come within about 190 px of the dress line's ink, against the two leaves' 211.7.

**The hue guard** (the verifier's method, as in `measure.cjs`, over all 2,073,600 pixels of `haldi.full.png`):

| Measure | Two leaves (round 3) | Five leaves |
|---|---|---|
| Outside hue 20–60° | 7.347% (152,346 px) | 7.350% (152,419 px) |
| of which under 20° or from 300° | 6.265% | 6.244% |
| of which 60–300° | 1.082% | 1.106% |
| Green (hue 70–170°, saturation 15% or more) | 1.049% (21,748 px) | 1.060% (21,990 px) |

- The slate's guard (15% outside, leaves at 4%) is still not met (point 2 below).
- Five leaves barely lift the green, because the fan keeps the two leaves' clearances. Round 1 estimated about 2.5%,
  but that assumed an upright leaf of 220 px, whose tip would come within about 140 px of the dress line.

**Looked at.**
- The whole card and its phone render (390 px wide): at both sizes the five leaves read as a crown on the kalash, with
  the middle one upright.
- The fan at 100%: the leaves vary and overlap at the base, with the doob's blades among them.
- The mouth at 300%: the blades rise from the far rim, and the stems go down into the dark water under the front
  band. No cut end shows.

**AD2: the sangeet venue line.**
- In `sangeet.html`, the line with `data-role="venue"` at top 1124 px read "Sinha Niwas, the courtyard". It now
  reads "Sinha Niwas, the front lawn".
- Its face, size, colour and centring are unchanged: class `.tx`, Bodoni Moda 40/54 px, ivory #f3e9d6, centred, no
  wrap.
  - The box is x 288–792, 504 px wide (it was 292–787, 495 px), centred on 540.
  - It stays on one line, 61 px tall as before.
- `sangeet.art.png` is unchanged. In `sangeet.full.png`, only the venue line changed (x 290–790, y 1134–1175).
- The film's venue layer carries "Sinha Niwas, the front lawn" (`cards/sangeet/layers.json`, `text[4]`,
  `T4-venue.png`).
- This answers round 1's point 5 (W4): the sangeet is on the front lawn, a different place from the haldi's aangan.

### Could not be done

**AD2, in `design.json`.** S02's `design.json` has no events block, so there is no sangeet event to change.
- Its sangeet entry is the card's site block, and the film block has no venue.
- No render, film or site tool reads events from a `design.json`.
- The slate's `events[3].venue` already reads "Sinha Niwas, the front lawn".

I did not add an events block. It would be new data that nothing reads, beyond the ruling.

### Checks

**Render** (`render-design.cjs`, with PDFs):
- 0 problems on all five cards.
- 12 warnings, as before: the accepted line-box overlaps (wedding 3, haldi 2, mehendi 2, sangeet 2, reception 3).
- The sangeet's venue-and-address overlap is now 504 × 7 px (it was 495 × 7), because the line is wider.
- The wedding, mehendi and reception are unchanged: their exported film layers are byte-identical to round 3's.

**Site zones.**
- The haldi's zone {14, 11, 72, 41} is x 151–929, y 211–998. The fan lies below y 1184, and nothing inside the zone
  changed.
- The sangeet's zone {14, 43, 72, 50} holds the new venue line (x 288–792). Its art is unchanged.
- No zone moved, so the site blocks in `design.json` stand.

**Film** (`make-film.cjs --contact-only`):
- 63.0 s, 20 bars at 80 bpm, `bhupali-santoor`, with `"warnings": []`. `film.json` is unchanged.
- Against round 3's contact sheet, two runs of frames changed:
  - 19–26 s: the sangeet's venue line, which fades in at 19 s;
  - 27–35 s: the haldi's kalash.
- Every other frame is pixel-identical, frame 0 included.
- Only three exported files changed: `haldi/L2-knot.png`, `sangeet/T4-venue.png` and `sangeet/layers.json`.
- The contact sheet reads as before:
  - frame 0 shows the names and the date;
  - the haldi's art is whole from 27 s, with the five leaves;
  - nothing is doubled or cut off.

**Text.**
- Only the sangeet venue line's words changed. Every other line on the five cards is as round 3 left it.
- `S02-design.md` (the plan) still describes the two-leaf kalash and "the courtyard". It records the plan, and no
  tool reads it.

### For the art director (rulings)

These slate points (`slate.json`, S02) now read wrong or still stand:
1. **The leaves.** The slate still describes two leaves tucked under the cord:
   - `concept`: "with two mango leaves and a doob sprig tucked under it at the rim";
   - `craft_system`: "two mango leaves and a doob sprig on the Haldi";
   - `art_source.notes`: "two mango leaves and a doob sprig tucked under the cord at the kalash’s rim";
   - `cards[1].mood`: "mango leaves tucked in".

   Suggested wording: "five mango leaves (pancha pallava) standing in the kalash’s mouth, with a doob sprig among
   them".
2. **Point 4, the hue guard.** It is still not met. The figures are 7.35% outside hue 20–60° and 1.06% green, against
   the slate's 15% and 4%.
   - Five leaves inside the old clearances add almost no green.
   - So the guard needs restating, unless the ground or the clearance changes.
3. **Points 1 and 8 stand.**
   - Point 1: the slate says brass #b8913a, but the kalash is copper.
   - Point 8: `palette.notes` names only #3f6b2a, not the underside #6f8f4a.
4. **Point 5 is settled by AD2.**

### For other roles

- **Canva import.** Import the haldi and the sangeet from this round's renders:
  - the haldi's art changed (outside its text zone);
  - the sangeet's venue line is live text with new words.
- **Site pack.** The haldi's art changed below its text zone. Rebuild the pack from these renders before publishing.

## Art director, after the AD verify (7 December 2026)

- **V5 applied.** The inner right leaf's blade is 155 px (was 163), so the inner pair's tips are no longer level
  (the verifier tested it in memory: its tip drops 7 px to about y 1202; the fan's box and its nearest distance to
  the dress line are unchanged; green about 1.05%, outside hue 20-60° about 7.34%). Haldi re-rendered.
- **V6 applied.** The doob's wording here and in the comment above `KK.kalashWind` now says what the picture shows.
- **V7, V8.** The slate's hue guard is restated from the measured figures, and its two-leaf wording becomes "five
  mango leaves (pancha pallava) standing in the kalash's mouth, with a doob sprig among them", at the
  slate-as-built pass.

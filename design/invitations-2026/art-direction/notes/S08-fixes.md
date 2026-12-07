# S08 Sanjhi Cutwork: finisher's record

## Round 1 (7 December 2026, UTC)

Inputs: `S08-review-craft.md` (C1–C17) and `S08-review-culture.md` (W1–W2).

Outcome:
- There was no must.
- Ten of the eleven craft shoulds are fixed: C1–C5 and C7–C11.
- C6 (should) is fixed in each of its three steps: a lace crown, open creeper leaves and larger objects. The cut share
  per card rises from 4.4–4.7% to 5.0–5.6%. It does not reach the 10–15% the finding aims at. That remainder is
  declined, with the arithmetic, and goes to the art director.
- These coulds are applied: C12, C14, C15, C17 and W2.
- C13 and C16 (coulds) are declined: the haldi's underlay colour and the time lines are the slate's.
- W1 (should) is the art director's. Its fix says "the finisher changes nothing until then", so nothing changed. Both
  of the review's options are listed for the ruling (For the art director, point 3).
- The renders, the PDFs and the contact sheet are current (see Checks).

The changes are described against the cards the reviewers saw: commit e47dc80, rendered 02:22–02:23 UTC. A copy of
`sanjhi.js` and `design.json` as reviewed is in the scratch folder `fin/` (`sanjhi.before.js`,
`design.before.json`). The central snapshot of 04:23 (9f0143b) caught this round part-way.

Files changed, all in the design folder (and the film folder, by `make-film.cjs`):
- `assets/sanjhi.js`:
  - the grove:
    - `kadamb`, with the new `bark` and `limb` (they replace `band`, `bandStrip` and `branch`) and new `leafOn`,
      `headOn` and `dress` (C1, C6);
    - `creeper`, `flowerOn`, `tendrilAt`, `tendrilOn` and `SJ.CREEPER_END` (C6, C10, C14, C15);
  - `SJ.SLOT` starts at y 1360, not 1540 (C7);
  - the objects:
    - `SJ.lotusPond`, with the new `SJ.lotusCup`, `SJ.lotusBud` and `SJ.lily`, and the polygon helpers `SJ.grow` and
      `SJ.minus` (C5);
    - `SJ.marigolds`, with the new `SJ.genda` and `SJ.gendaLeaf`, which replace `SJ.marigold`, `SJ.marigoldBud`,
      `SJ.marigoldSide` and `SJ.pinnate` (C4, C7);
    - `SJ.parrots` (C7);
    - `SJ.moon` (C3, C7);
    - `SJ.diyas`, `SJ.diya` and the new `SJ.chhatri` (C2, C7);
  - `SJ.validate`: a fifth check, the erosion test (C10);
  - the header and the section comments describe the new motifs.
- `wedding.html`: C8, C9, C17.
- `haldi.html`, `mehendi.html` and `sangeet.html`: C8. `mehendi.html` also has a comment change.
- `reception.html`: C8 and W2, and a comment change.
- `design.json`:
  - `accent2` on all five cards (C11);
  - the four function cards' `textZone`, h 60 (C7);
  - `film.bars` (C12);
  - `concept`: the new grove and objects, and the erosion test.
- `films/08-sanjhi-cutwork/`: `film.json`, `cards/` and `out/contact.png`, rewritten by `make-film.cjs
  --contact-only`.

No slate fact or script line changed. Every name, honorific, date, weekday, time, venue and address, the hashtag and
all six Devanagari runs are as `slate.json` gives them. I checked them line by line with the culture reviewer's
`words.cjs`: the six runs are identical, code point for code point.

Three points depart from the slate's wording of the card without changing a fact. They are reported (For the art
director, points 1, 2 and 9):
- the date's face (C8);
- the groom's parents' break (C17). Joined, the two lines are still "son of" followed by `people.groom_parents`;
- the reception's invitation line (W2), "The Bansals invite you to bless", for the slate's note "Hosted by the Bansal
  family". The card already paraphrased the note, as "The Bansal family invite you to bless".

### Fixed

**C1 (should): the kadamb is a tree in tiers, not bamboo.**
- **The limb.** The climbing limb is gone. There are 0 cut pixels in the left strip (x 44–170, y 44–1380) of
  `wedding.art.png`.
- **The trunk.** It rises straight from the bottom edge, from (232, 1876) to (250, 1470), and tapers from 62 to 9 px.
- **The bark** (`bark`) is cut as short fissures, 12–25 px long. They run in 5, then 4, 3 and 1 lanes up the trunk,
  and each row is offset from the last. There are no continuous lanes and no cross-ties.
- **The tiers.** Three near-horizontal tiers of limbs (`limb`) leave the trunk at about y 1722, 1608 and 1502. The
  crown is level and layered, and it fills the bottom-left mass (x 44–560, y 1400–1876).
- **The leaves** are broad and ovate, in opposite pairs every 40–50 px along each limb. Each is cut as two halves
  either side of a midrib bridge.
  - The main round is 60–82 × 30–41 px. That is a little larger than the finding's 50–70 × 25–35 px, for C6.
  - A round of young leaves, 32–64 px long, fills the gaps.
- **The ball flowers.** Three of them, 46–50 px across, sit at the tips of the trunk and of two limbs. Each is a round
  cut centre with a ring of short radiating slits around it.
- **Clearance.** The nearest cut to any text is a kadamb leaf, 43.7 px from the wedding's venue line.

**C2 (should): the reception's ghat has mass, and its lamps are small.** This uses the finding's alternative, a ghat
with mass, which keeps the slate's "row of cut diyas".
- **The steps.** Four steps run from the river at the left up to the chhatri at the right.
  - Each riser is a band 17–19 px tall, cut in two to four lengths with bridges between them. The paper between the
    risers reads as stone slabs, 57–59 px deep, not as ruled lines. The rise is 74–77 px.
  - Eight ripple slits lie at the steps' foot (x 333–652, y 1762–1854).
- **The lamps.** Five diyas: three on one step and two on the next, at a pitch of 64–66 px.
  - Each bowl is 43–46 px wide and 13–14 px deep.
  - The flame is joined to the bowl at the wick by a bridge. With it, the lamp is 49 px tall: two thirds of a step's
    rise (it was one and a half).
- **The chhatri** (`SJ.chhatri`) stands on the top step at the right edge (x 882–1015, y 1343–1589): a dome with its
  finial, the eave and an arched opening between two slit pillars.

**C3 (should): a full moon risen over the Yamuna.**
- **The disc.** The radius is 118 px: 236 px across, where it was 183. The centre is at (790, 1505). The disc is the
  sheet itself, held inside a cut ring (outer radius 118, inner 106) by six bridges.
- **The seas.** Two linked, irregular maria in the upper-left half (x 696–852, y 1426–1546) cover 29.8% of the face.
  The rest of the face is uncut. The eleven separate seas are gone.
- **The river.** Rows of wavy slits give way, under the moon, to a broken column of short straight slits. These are
  12–22 px long, 5 px wide and 9–15 px apart, and the column widens downwards: the path of the moon's light.
- **Not the finding's centre** of (790, 1600). For C7, the moon's top sits at the text field's floor: its first cut
  is at y 1387, and the field ends at 1380. That leaves the river room below it.

**C4 (should): two compact, leafy marigold bushes.**
- **The bushes.** Two bushes are grown together into one mound on the bottom margin: bush A with 7 heads, bush B
  with 5.
  - The heads stand at varied heights on short stems that lean toward each bush's foot.
  - Two or three stems fan up from each foot.
- **The heads.** Each head is a genda seen from the front (`SJ.genda`), 48–72 px across (r 24–36).
  - It has a lobed centre and two or three rings of short petals.
  - Each petal's outer edge is scalloped, and its inner edge follows the ring inside it.
  - Each ring is turned half a petal from the last, so the head reads as one ruffled ball.
- **The leaves** (`SJ.gendaLeaf`) are pinnate: a slit midrib with five to seven pairs of small leaflets and one at the
  tip. They grow up every stem and through each bush's dome, so the bushes are leafy to the ground.
- **Dropped.** The profile heads and the buds are gone.
- **The size.**
  - Bush A is about 358 px tall and bush B about 274 px, against C4's 180–220 px.
  - C7 asks for each object 1.4× larger, which is 252–308 px. Bush B is within that. Bush A, the taller of the pair,
    is about 50 px over.
  - The heads, at 48–72 px, are within C4's 40–55 px × 1.4.

**C5 (should): the lotus is a cup, and the pads are pads.**
- **The flower** (`SJ.lotusCup`) is a side-view cup of seven pointed petals in two tiers, 156 × 125 px overall:
  - a front petal, 53 × 95 px by its box;
  - two side petals, about 49 × 85 px, leaning out;
  - two outer petals lying out at the base;
  - and between them, the tips of two back petals.

  The petals are a little larger than C5's 35–45 × 70–90 px, for C6.
- **The bud.** A closed bud, 48 × 77 px, stands on its own stem to the left (`SJ.lotusBud`).
- **The pads** (`SJ.lily`). Each of the three is a near-circle with one narrow V-notch of 24–26°, not a wedge. Vein
  slits radiate from the notch and stop short of the rim.

**C6 (should), in part: more of the sheet is cut.**
- **The crown.** The kadamb's crown is lace (C1). 31.4% of the crown (x 44–544, y 1400–1780) is cut, and 28.4% of
  the whole bottom-left mass (x 44–560, y 1400–1876).
- **The creeper.** Its leaves are open leaf shapes, 62–70 × 40–44 px; they were vein-split slits of 58–66 ×
  36–40 px. 13.5% of the creeper's strip (x 920–1036, y 44–1344) is cut.
- **The objects.** Each is larger (C2–C5, C7).
- **The cut share per card** is now:

  | Wedding | Haldi | Mehendi | Sangeet | Reception |
  |---|---|---|---|---|
  | 5.24% | 5.25% | 5.38% | 5.00% | 5.63% |

  Before this round, the same harness gave 4.37–4.66%; the reviewer measured 4.63–4.95%.
- **The 10–15% target is not reached** (see Declined).

**C7 (should): the function cards' objects sit closer to the text.**
- **The slot.** `SJ.SLOT` starts at y 1360 (it was 1540), and each function card's object grows into it:
  - the marigolds (C4);
  - the parrots on a henna shrub;
  - the moon (C3);
  - the ghat with its chhatri (C2).
- **The band** from the last text line to the object, measured on the renders:

  | Card | Last line ends (y) | Object starts (y) | Band before | Band now |
  |---|---|---|---|---|
  | Haldi | 1188 | 1510 | 392 px | 322 px |
  | Mehendi | 1122 | 1414 | 478 px | 292 px |
  | Sangeet | 1066 | 1387 | 483 px | 321 px |
  | Reception | 1122 | 1343 (the chhatri's finial) | 516 px | 221 px |

  The bands are counted as the review counts them (object start minus last line end).

- **Where the band stops.** On two cards it stays above the finding's estimate of 170–290 px:
  - the sangeet's band is set by the text field's floor: no cut may enter the field above y 1380;
  - the haldi's is set by C4's compact bushes: the taller is already about 50 px over C4 × 1.4.
- **The parrots** are scaled 1.2×, not 1.4×, because the slate asks for two small parrots (its risk 4).
  - Crown to tail tip, the male is now about 196 px and the female 161 px.
  - The henna shrub they perch on, now a three-shoot shrub, carries the rest of the lift.
- **The site zone.** The four function cards' site `textZone` is h 60 (y 134–1286), with 0 cut pixels inside it on
  every card. The wedding's stays at h 63.

**C8 (should): the date leads the details.**
- **The face.** On all five cards the date is set in Tiro Devanagari Sanskrit at 44 px with lining figures: the Caslon
  class `cas` is removed, leaving `.tx` with `.date`. The card keeps three families and four sizes (140/96/44/40).
- **Ink coverage,** by the reviewer's measure:

  | Line | Coverage |
  |---|---|
  | Date (was about 14%) | 18–20% |
  | Single-line times | 17–19%, and the mehendi's 23% (a line with no descenders) |
  | Venues | 19–21% |

  The date is now as heavy as the details, and larger.
- **Positions.**
  - The function cards' date: top 819 (was 815), ink y 825–868, inside y 600–1300.
  - The wedding's date: top 1194, ink y 1200–1243.
- **The slate** sets Libre Caslon Display here. Reported (For the art director, point 1).

**C9 (should): the invocation is inside the film's safe line, and on the axis.**
- **The move.** The invocation moved down 48 px: its ink is y 168–205 (it was 120–157). Under the open's 1.03 push-in,
  its top reaches y 144.2, at the safe line.
- **The space.** It is taken as the finding says:
  - the invocation-to-title gap goes from 50 to 34 px;
  - the title-to-hosts gap goes from 59 to 47 px;
  - the rest of the block moves 20 px down by ink. The date's box moves 25 px, because Tiro's ink sits 5 px higher in
    its box than Caslon's (on the function cards the box moves 4 px to keep the ink where it was).

  The venue's ink ends at y 1353.
- **The axis.** `left:-9px` on the line moves its centre 4.5 px left. The ink is centred at x 540.0 (it was 544.5).
- **The name gaps** stay at 101 px. The nearest cut is 43.7 px from the venue, so the finding's trim to 96 px is not
  needed.

**C10 (should): no thin strands, and the validator checks the paper inside one cut.**
- **The tendrils.** The creeper's tendrils are open curls. Each closes from a 12 px radius to 6.5 px in less than one
  turn, so no turn lies beside another, and the paper in the curl's neck is at least 6 px wide.
- **The check.** `SJ.validate` has a fifth check:
  - on a 1 px raster, the paper is eroded by one pixel;
  - no piece of 3 px or more may come loose;
  - a failure is a console error, which `render-card` reports as a problem.

  This catches corridors of about 2 px like the reviewer's, which come loose under a 1 px erosion, as they did in the
  reviewer's own test.
- **Not taken: the finding's 2 px erosion.** Eroding 2 px from each side removes 4 px, so it would sever every legal
  4 px bridge (the slate's floor) and fail every card. The 4 px floor between cuts stays check (2).
- **The result.** On all five cards there are no islands and no strands, and the minimum bridge is 4.11 px.

**C11 (should): quiet `accent2` tints.** All five cards take the finding's values:

| Card | accent2 |
|---|---|
| Wedding | #e7c9c1 |
| Haldi | #efe2c3 |
| Mehendi | #d5d6c5 |
| Sangeet | #d2d4da |
| Reception | #dbd3d9 |

**C12 (could): the film runs 63.0 s.** The film block has `"bars": {"wedding": 3}`. That makes 20 bars: the open 3,
five cards of 3 and the close 2. The scenes start at 0, 9.4, 18.9, 28.3, 37.7, 47.1 and 56.6 s.

**C14 (could): the creeper comes over the top edge.**
- Its stem now starts at the frame margin (y 44.6) and runs to the fork at (925, 58), so it comes over the top edge.
- The old free curl is now its short arm.
- Its growing tip curls at about y 1300, above the object slot. It used to end in a point in mid-air at about y 1500.

**C15 (could): the creeper's flowers read as flowers.** Both of the finding's remedies are applied:
- each flower is about 1.4× larger (r 29–31; it was 20–22);
- each of its five petals is a teardrop twice as long as it is wide, radiating from a 4.2 px eye.

**C17 (could): the groom's parents break before the ampersand.**
- The line is now `son of Smt. Seema<br>&amp; Shri Vinod Bansal`. It reads "son of Smt. Seema" / "& Shri Vinod Bansal",
  17 and 19 characters.
- Joined, the words are the slate's `people.groom_parents` after "son of".
- The element is unchanged: italic 40 px, `data-role="parents"`, still two lines. The ink runs y 1053–1140, centred on
  x 540.
- The slate's concept quotes the break after the ampersand. The art director moved S03's line the same way (S03 AD1),
  and S02, S07, D11 and D13 carry the same change. Reported (point 2).

**W2 (could): the reception's invitation line is 31 characters.** It is now "The Bansals invite you to bless"; it was
"The Bansal family invite you to bless" (37). The element is unchanged: italic 40 px, top 558.

### Declined, or not taken

**C6's target of 10–15% per card: not reached. For the art director.**
- **What can be cut.**
  - The text field (x 160–920, y 112–1380) is 46% of the card and must stay uncut. The 44 px margin is 12%.
  - The slate's grove is asymmetric, in the bottom-left corner and down the right edge, and C1 removes the limb on the
    left edge.
  - So the grove and the object may use about 32% of the card. A 10% share would need all of it cut about as densely
    as the kadamb's lace mass (28.4%), the object slot included.
- **The conflict with C2–C5.** The objects those findings ask for are open shapes. Their slots (x 556–1036, from each
  object's top to the margin) are 11–20% cut: wedding 18.4%, haldi 20.3%, mehendi 16.7%, sangeet 11.0% and reception
  15.4%. The shapes are:
  - the moon's face left uncut (C3);
  - compact bushes (C4);
  - a cup of a few broad petals (C5);
  - a few lamps, each a fraction of a step (C2).
- **The crown.** The finding asks for 35–40% in the bottom-left mass. It is 31.4% in the crown and 28.4% over the
  whole mass.
  - I tried the levers that pack more leaves in: young leaves at every gap, wider leaves, and a tighter step between
    pairs.
  - All of them together reach 33.9% of the crown and add 0.23% to the card. They do it with 26–30 px leaves that
    clutter the tiers (compared side by side in `fin/mK.png`).
  - Not taken.
- **The finding's own limit.** It says the slate's asymmetric grove rules out the full P3 band, and that "accepting
  the remaining gap is the AD's call" (point 4).

**C13 (could): the haldi underlay. Declined: the slate's palette.**
- `slate.json` (S08, palette) sets the turmeric underlay at #e0a526 and notes its 1.94:1 on the sheet ("never text").
  Changing a function's colour is the art director's call. Reported (point 5).
- With the larger cuts, the haldi art reads in greyscale, though it is still the palest card. In `fin/grey-haldi.png`,
  at 360 px wide, these are all legible:
  - the kadamb's tiers and ball flowers;
  - the creeper's leaves;
  - the genda heads and their feathery leaves.

**C16 (could): one time style. Declined: the time lines are the slate's facts.** The slate's `time_line`s are printed
verbatim:
- "Baraat at 9 pm · Pheras at 4:30 am";
- "At 10:30 in the morning · Brunch to follow", on two lines, as the slate's note says;
- "From 3 in the afternoon · Hi-tea";
- "From 7:30 in the evening · Dinner";
- "From 7:30 in the evening".

Reported, with the review's suggestion (point 6).

**W1 (should): the names on the haldi and the mehendi. Not changed: the art director rules.** The finding's fix reads
"the AD rules; the finisher changes nothing until then". The names line is the slate's "Vrinda & Keshav at 96 px" on
every function card. Point 3 lists both of the review's options.

**Parts of fixes not taken.** Each is explained under its finding:
- C3's centre of (790, 1600): the moon is at (790, 1505), for C7;
- C7's 1.4× for the parrots: they are 1.2×, for the slate's "small";
- C10's 2 px erosion: the check erodes 1 px.

### Checks

**Renders**
- `render-design.cjs` with PDFs ran at 04:25–04:26 UTC.
  - It reports 0 problems and 0 warnings on all five cards (`out/check.json`), with all five checks of
    `SJ.validate` passing in the browser.
  - Every render is newer than every source file.
- My node harness (`fin/h.cjs`) builds the same geometry outside the browser. On the final source:

  | Card | Cut share | By motif (% of card) | Min bridge | Min clearance to text | Islands | Strands |
  |---|---|---|---|---|---|---|
  | Wedding | 5.24% | kadamb 2.89, creeper 0.90, pond 1.45 | 4.11 px | 43.7 px (venue) | 0 | 0 |
  | Haldi | 5.25% | marigolds 1.46 | 4.11 px | 75.9 px | 0 | 0 |
  | Mehendi | 5.38% | parrots 0.35, henna 1.24 | 4.11 px | 75.9 px | 0 | 0 |
  | Sangeet | 5.00% | moon 1.20 | 4.11 px | 69.6 px | 0 | 0 |
  | Reception | 5.63% | ghat 1.72, diyas 0.12 | 4.11 px | 78.9 px | 0 | 0 |

  No hole crosses itself, and the minimum margin is 44.1 px.
- **Site zones.** There are 0 cut pixels inside each card's `textZone` (`fin/zone.cjs`, on `art.png`).
- **Text.**
  - Every line's ink is centred on x 540 ± 2 px, apart from Keshav at +3, the optical offset the review accepts.
  - The names and the dates sit inside y 600–1300 on every card.

**What I looked at**
- `out/sheet.png` and `out/sheet-phone.png`, after the last change: five cards in one hand. On the phone sheet these
  all read:
  - the kadamb as a tree in tiers;
  - the lotus as a cup;
  - the marigolds as bushes;
  - the parrots on their shrub;
  - the moon with its seas over the river;
  - the ghat with its chhatri and lamps.
- Zoomed crops, at 2–4×, of every changed area:
  - the kadamb's crown, bark and ball flowers;
  - the creeper's top, leaves, flowers and tendrils, and its end above the reception's chhatri;
  - the lotus cup, the bud and the pads;
  - the genda heads and leaves;
  - the parrots and the henna shrub;
  - the moon, its seas and the light path;
  - the ghat, the lamps and the chhatri;
  - the invocation, the date blocks and the parents' lines.
- The haldi in greyscale (C13).
- The scratch folder is `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S08/fin/`:
  - scripts:
    - `h.cjs` (the harness);
    - `text.cjs` (line ink);
    - `band.cjs` and `band2.cjs` (C7);
    - `zone.cjs` (site zones);
    - `boxes.cjs` (motif boxes);
    - `region.cjs`;
    - `seas.cjs` (the maria's coverage);
    - `pairs.cjs`;
  - previews: `p-<card>-*.png`;
  - crop sheets: `mA.png`–`mG.png`, `mK.png`, `c-*.png`, `cmp-*.png`, `grey-haldi.png` and `rc-junction.png`;
  - the reviewed sources: `sanjhi.before.js` and `design.before.json`.

**Film.** `make-film.cjs --contact-only` ran at 04:28–04:29 UTC. The film is 63.0 s: 20 bars of bhupali-santoor in F,
seed 61, with no warnings.
- Frame 0 is the wedding poster: the whole cut sheet, the names and the date.
- The scenes run in the family's order (mehendi, haldi, sangeet, wedding, reception) and change by fades, with no
  particles. Each scene shows its own card's words and new object.
- The close holds the names and the date.
- The text layers carry the cards' words: the parents' break, the reception's new line and the dates in Tiro.

### For the art director (slate points: please confirm or overrule)

1. **The date's face (C8).** The slate sets the date in Libre Caslon Display at 44 px. All five cards now set it in
   Tiro Devanagari Sanskrit at 44 px, the details' face, because Caslon's hairlines made the date the faintest line
   on every card and on the film's poster frame.
2. **The parents' break (C17).** The slate's concept quotes "son of Smt. Seema & / Shri Vinod Bansal". The card now
   breaks before the ampersand, as you ruled for S03 (AD1). If that stands, the slate's quote needs the same update.
3. **W1: the names on the bride's haldi and mehendi.** The slate puts "Vrinda & Keshav" on every function card. On
   the Goyals' own haldi and mehendi at Goyal Niwas, "Turmeric and blessings for" and "An afternoon of henna and songs
   for" then place the groom at the bride's rites. The review gives two options; the cards are unchanged until you
   rule:
   - "Vrinda" alone on both cards (a slate change);
   - or keep both names and change the invitation lines to "Turmeric and blessings to celebrate" and "Henna and songs
     to celebrate".
4. **The cut share (C6).** Each card is now 5.0–5.6% cut, against the review's 10–15%. P3 asks for the ground at 77%
   or less. Two things in the slate cap the share: "the sheet stays white", and the asymmetric grove with the text
   field kept uncut (see Declined). Please accept the gap, or change the grove's brief.
5. **The haldi underlay (C13).** The slate's #e0a526 is 1.94:1 on the sheet. The review suggests #c98a12 (2.6:1) so
   that the haldi art holds in greyscale. The underlay is kept as the slate says.
6. **One time style (C16).** The slate's time lines mix "9 pm" and "4:30 am" with "in the morning", "in the afternoon"
   and "in the evening". The review suggests am/pm throughout, for example "At 10:30 am · Brunch to follow", which
   brings the haldi's time back to one line. The lines are kept verbatim.
7. **The reception's names.** The card reads "Keshav & Vrinda", with the hosts' son first, which the culture review
   accepts. The slate's concept still says "Vrinda & Keshav at 96 px" on every function card, so its text should
   follow the card.
8. **The parrots' size.** The slate asks for "two small parrots". They are now about 196 px (the male) and 161 px (the
   female) from crown to tail tip, 1.2× the reviewed size, for C7.
9. **The reception's object and invitation line.**
   - The slate's "a row of cut diyas" is now five diyas on two steps of a ghat, three and two, beside a chhatri. This
     is C2's alternative.
   - The invitation line is "The Bansals invite you to bless" (W2), for the slate's note "Hosted by the Bansal family".

## Art director's rulings (7 December 2026)

Inputs: the art director's rulings AD1 and AD2.
- AD1 decides W1: point 3 of "For the art director" above, and W1 in `S08-verify.md`.
- AD2 turns the verifier's could V2 (`S08-verify.md`) into a decision.

Outcome:
- Both rulings are applied as written. None is declined, and neither needed a closer version: neither breaks a fact,
  a script line or a brief rule.
- The S08 entry in `slate.json`, and its section in `SLATE.md`, did not change with these rulings. No change was
  needed:
  - The slate gives no invitation wording. It asks for "one invitation line" over "Vrinda & Keshav at 96 px", which
    still holds.
  - It does not describe the moon's seas.
- Point 3 of the list above is decided. Points 1, 2 and 4–9 stay open (see the end of this section).

Files changed, all in the design folder:
- `haldi.html` and `mehendi.html`: the invitation line (AD1), one line in each.
- `assets/sanjhi.js`: Mare Crisium in `SJ.moon` (AD2), with the seas' comment and the header's sentence on the sangeet.

`design.json` is unchanged. `git diff 7a3d90a 7e62006` over the design folder shows these three files and nothing
else (16 lines in, 10 out):
- 7a3d90a holds the verified sources, byte for byte the copies I took before changing anything.
- The central snapshot 7e62006 (05:21 UTC) already carries the changed files.
- I ran no git command that writes.

### AD1 · `haldi.html`, `mehendi.html` · the invitation lines: applied

| Card | Before | After |
|---|---|---|
| Haldi | "Turmeric and blessings for" (26 characters) | "Turmeric and blessings to celebrate" (35 characters) |
| Mehendi | "An afternoon of henna and songs for" (35 characters) | "Henna and songs to celebrate" (28 characters) |

- **Only the words changed.** The element is still `<div class="tx it" data-role="invite" data-group="2"
  style="top:558px">`: Tiro Devanagari Sanskrit italic at 40 px, in the card's ink, centred on the card.
- **The names are untouched.** The names line, "Vrinda & Keshav" (`data-role="names"`, top 672), is as it was.
- **Measured** as ink (`<card>.full.png` minus `<card>.art.png`, with `ad/ink.cjs`):

  | | Haldi before | Haldi after | Mehendi before | Mehendi after |
  |---|---|---|---|---|
  | Ink x | 308–776 (469 px) | 233–849 (617 px) | 214–864 (651 px) | 280–798 (519 px) |
  | Ink centre | 542.0 | 541.0 | 539.0 | 539.0 |
  | Ink y | 565–606 | 566–606 | 565–606 | 566–606 |
  | Names' ink | x 231–848, y 683–754 | the same | x 231–848, y 683–754 | the same |

- **One line, no break needed.** The ruling's fallback, a break before "to celebrate", applied only if the haldi's 35
  characters did not fit. They fit:
  - 617 px of ink, inside the column x 72–1008;
  - inside the card's own measure (lines within x 200–880, the 680 px measure in `S08-design.md`), with 33 px to spare
    on the left and 31 px on the right.

  The mehendi's line is 132 px shorter than before.
- **The group's spacing is unchanged.** Both lines still end their ink at y 606, and the names' ink still starts at
  y 683 (77 px). The names, date, time and place did not move.
- **The haldi's line now spans the names.** Its ink (x 233–849) is within 2 px of the names' (x 231–848): the
  invitation and the names are now the same width.
- **About 34 characters.** The haldi's line is 35 characters, one over the handbook's "about 34". The ruling names this
  wording and its length.
  - The suite still has two lines over 34, both inside the 680 px measure: the wedding's "request the honour of your
    presence" (35, 626 px of ink) and now the haldi's (35, 617 px).
  - The mehendi's line, 35 characters before, is now 28.
  - `S08-design.md` still counts the reception's first line (37 characters). Since W2 it is "The Bansals invite you
    to bless", 31 characters.
- **The cards now read:**
  - Haldi: हल्दी / HALDI / Turmeric and blessings to celebrate / Vrinda & Keshav / Thursday, 22 April 2027 / At 10:30 in
    the morning / Brunch to follow / Goyal Niwas / Krishna Nagar, Mathura / Wear yellow.
  - Mehendi: मेहंदी / MEHENDI / Henna and songs to celebrate / Vrinda & Keshav / Wednesday, 21 April 2027 / From 3 in
    the afternoon · Hi-tea / Goyal Niwas, the garden / Krishna Nagar, Mathura / #VrindaWedsKeshav.

  Both now celebrate the couple without placing the groom at the bride's rites at Goyal Niwas, as the ruling intends.
- **One note across the suite (not a defect; for the art director).** The sangeet already reads "Music and dance to
  celebrate".
  - Three of the four function cards now read "[x] and [y] to celebrate".
  - The film shows them back to back: the mehendi at 9–18 s, the haldi at 18–27 s and the sangeet at 27–36 s.
  - Within each card nothing repeats.

  The words are the ruling's. If you want the set to vary, the sangeet's line is the one to change. That is not part
  of these rulings, so it is left as it is.
- **Phone and PDF.**
  - On the 390 px phone renders, both lines read whole, on one line.
  - `haldi.pdf` extracts "Turmeric and blessings to celebrate" as text, and `mehendi.pdf` extracts "Henna and songs to
    celebrate".
- **The film's text layers.** `T2-invite.png` and `layers.json` carry the new words:
  - the haldi's: x 216, 648 × 68 (was x 291, 498 × 68), holding the ink x 233–849;
  - the mehendi's: x 267, 546 × 68 (was x 203, 673 × 68), holding the ink x 280–798.
- **The grove did not move.** No hole changed on either card (checked hole by hole, with `ad/cmp.cjs`). The nearest cut
  to any text on both is still 75.95 px, to the names, against the 40 px rule.

### AD2 · `assets/sanjhi.js` · `SJ.moon` · Mare Crisium: applied

- **Before.** The `seas` list held two seas: 'Procellarum, Imbrium and Nubium' and 'Serenitatis and Tranquillitatis'.
  A loop cut each, before the river, as `SJ.putAll(G, [rough(loop(…, 1.5))], name + '-sea', [name + '-sea', name],
  rng)`.
- **After.** A third entry, `['Crisium', […]]`: a 12-point oval about C + (82, −30), 17 px wide and 25 px tall (offsets
  x 73.6 to 90.6, y −42.6 to −17.4).
  - It is roughened by the same `rough(loop(…, 1.5))`.
  - It is cut by the same `SJ.putAll` call as the other two seas, with the same kin. The loop is now one function,
    `cutSea`.
  - The two existing seas keep their points and their cuts.
- **Cut last.** Each object draws its cuts from one random stream. A third sea cut before the river would have taken
  draws that the river's slits use, and recut the whole river.
  - So Crisium is cut at the end of `SJ.moon`, after the river: `cutSea(seas[2])`, just before `G.forbid = null`.
  - The sangeet's other 403 holes are identical and in the same order (checked with `ad/cmp.cjs`).
  - Every hole on the other four cards is identical too.
- **As cut** (final geometry):

  | | Ruling | As cut |
  |---|---|---|
  | Size | about 17 × 25 px | 18.9 × 26.4 px (the roughening widens it) |
  | Centre | C + (82, −30) | C + (82.3, −30.1), that is (872.3, 1474.9) |
  | Paper to the ring's inner edge (r 106) | at least 4 px | 8.41 px |
  | Paper to Serenitatis and Tranquillitatis | at least 4 px | 12.41 px |

- **The face.** The seas now cover 30.7% of it (10,835 px²), against 29.8% (10,507 px²) before.
  - The sangeet's cut share is 5.01% (5.00% before).
  - The moon is 1.22% of the card (1.20% before).
- **Comments.** The seas' comment and the header's description of the sangeet now name Crisium: "apart from them near
  the east limb, the small oval of Mare Crisium".
- **What I looked at** (`ad/moon-crops.png`: the moon before and after, enlarged from 1:1; Crisium at 4.8×; the phone
  render at 4×):
  - **At 1:1.** Crisium is a small, separate sea near the east limb, in the upper right of the face. It has its own
    ragged shore and paper all round it. It reads as the full moon's third sea, where the real one is.
  - **At 4.8×.** Its edge has the same scissor roughness as the other shores. The paper to the ring and to
    Tranquillitatis is clear and even.
  - **On the 390 px phone render.** It is a distinct dark oval about 7 × 10 px, clear of the ring and of
    Tranquillitatis. The face now shows three seas, not two blots: the western mass, Serenitatis with Tranquillitatis,
    and Crisium. Crisium is small at that size; the two large maria still carry the face.
- **Compared pixel by pixel** with the verified render, on the sangeet only the moon changed:
  - 365 px inside Crisium's box (x 855–900, y 1450–1500);
  - 19 more on the same rows (y 1462–1477), by at most 6 levels of 255: the anti-aliasing of the one sheet path;
  - on the phone render, 134 px in the box and 13 more at 1 level.

### Checks

- **Render.** `render-design.cjs` with PDFs (05:15 UTC): **0 problems, 0 warnings** on all five cards, and no design
  problems or warnings.
- **Compared** with the verified renders (kept in `ad/before/out/`):
  - **Wedding and reception:** the full, art and phone renders are identical. Their PDFs are re-written at the same
    size.
  - **Haldi and mehendi:**
    - Only the invitation line changed: x 232–849 and x 214–864, both y 565–606. The phone renders changed in the same
      place.
    - `haldi.art.png` and `mehendi.art.png` are identical, so the website's art did not change.
  - **Sangeet:** only Crisium changed (above), on the full, art and phone renders.
- **`SJ_CHECK`** (in the browser, on the final source):

  | Card | Holes | Cut share | Min bridge | Min margin | Min clearance to text | Islands | Strands | Self-crossings | Overlaps | Dropped |
  |---|---|---|---|---|---|---|---|---|---|---|
  | Wedding | 374 | 5.24% | 4.11 px | 44.1 px | 43.68 px (venue) | 0 | 0 | 0 | 0 | 0 |
  | Haldi | 470 | 5.25% | 4.11 px | 44.1 px | 75.95 px (names) | 0 | 0 | 0 | 0 | 0 |
  | Mehendi | 457 | 5.38% | 4.11 px | 44.1 px | 75.95 px (names) | 0 | 0 | 0 | 0 | 0 |
  | Sangeet | 404 (was 403) | 5.01% (was 5.00%) | 4.11 px | 44.1 px | 69.59 px (title) | 0 | 0 | 0 | 0 | 0 |
  | Reception | 374 | 5.63% | 4.11 px | 44.1 px | 78.87 px (names) | 0 | 0 | 0 | 0 | 0 |

  `missed` is the same 14 kadamb leaves on every card, as the verifier found. No piece of any object is missed,
  Crisium included.
- **Text zones.** The QA zones (`check.json`, x / y / w / h in %) moved only on the two changed cards:
  - the haldi's is 19/11/61/53 (it was 20/11/61/53);
  - the mehendi's is 20/11/61/50 (it was 18/11/64/50, when the old line, 651 px, was the card's widest);
  - the wedding's, the sangeet's and the reception's are unchanged.
- **The site block stands.** `design.json` is unchanged:
  - Both moved zones lie inside the function cards' declared `site.textZone` (19/7/62/60).
  - `zone.cjs` finds 0 cut pixels inside every card's declared zone. Crisium is at y 1462–1488, below the sangeet's
    zone, which ends at y 1286.
  - A dry run of `make-site-pack.cjs` into scratch (`ad/pack/`) gives the same manifest as the verifier's.
- **Film.** `make-film.cjs --contact-only` (05:18 UTC) prints `"warnings": []`.
  - It runs 63.0 s: 20 bars of bhupali-santoor at 80 bpm.
  - The timeline is the same: open 3, mehendi 3, haldi 3, sangeet 3, wedding 3, reception 3 and close 2 bars. Each
    function card still holds 6 s.
  - `film.json`, `beats.json` and the music are unchanged.
  - Only seven film files changed:
    - the haldi's and the mehendi's `T2-invite.png` and `layers.json`;
    - the sangeet's `L1-shadow.png` and `L2-sheet.png`;
    - `out/contact.png`.
  - Frame 0 is the wedding poster, with the names and the date.
  - The mehendi (9–18 s) and the haldi (18–27 s) show their new lines whole and on one line, in every contact-sheet
    frame where the line appears. Nothing is doubled or cut off.
  - The faint stroke at 10, 19, 28 and 46 s is the names inking in, as before.
  - The sangeet's sheet and shadow layers carry Crisium.
- **What I looked at.** Everything is in
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S08/ad/`:
  - `after-full3.png` and `after-phone3.png`: the three changed cards whole, and their phone renders;
  - `text-crops.png`: the invitation lines before and after, at 1:1 and 2×, with the names under them;
  - `moon-crops.png` (AD2);
  - `p-sangeet-before.png`, `p-sangeet-cand1.png` and `cmp-moon-cand1.png`: the candidate cut, made outside the
    browser;
  - `t2-layers.png` and `contact-cells.png`: the film's new text layers, and its contact-sheet cells.

  The scripts are also there:
  - `cmp.cjs` (hole by hole);
  - `mkcand.cjs` and `h.cjs` (the harness);
  - `measure.cjs` (the lines in the card's own CSS);
  - `ink.cjs`;
  - `seas-before.cjs`.

  The verified state is in `before/`.

### Still open for the art director

- Points 1, 2 and 4–9 of the list above.
- V1 in `S08-verify.md`: the wedding invocation is 40 px, where the slate says 44 px.
- The "to celebrate" refrain across the mehendi, haldi and sangeet (AD1, above).
- `S08-design.md` still quotes the invitation lines as first built: the haldi's and the mehendi's hierarchy, A17, and
  the note on lines over 34 characters. This section supersedes it.

The slate entry still describes the cards as first built. It still differs from them on:
- the wedding invocation's size: 44 px in the slate, 40 px on the card (V1);
- the date's face: Libre Caslon Display in the slate, Tiro Devanagari Sanskrit at 44 px on the cards (C8, point 1);
- the parents' break: the slate breaks after the "&", the card before it (C17, point 2);
- the reception's names: "Keshav & Vrinda" on the card, against "Vrinda & Keshav" on every function card in the
  slate (point 7);
- the parrots: "two small parrots" in the slate, about 196 px and 161 px on the card (point 8);
- the reception's object: "a row of cut diyas" in the slate; on the card, five diyas on two steps of a ghat, three
  and two, beside a chhatri (point 9).

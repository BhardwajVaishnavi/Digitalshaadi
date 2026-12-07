# D17 Two Inks: finisher's record

Findings from `D17-review-craft.md` (C1–C12). `D17-review-culture.md` has no findings at any severity and declines
C11. Every finding below is either fixed or declined. Files changed (all in the design folder):
`designs/17-two-inks/assets/twoinks.js`, `wedding.html`, `save-the-date.html` and `design.json`. The renders in `out/`
(with PDFs) and both film contact sheets (`--contact-only`) were regenerated. Scratch helpers, sweeps and crops are
in the scratchpad `work/D17/f0–f4`, outside the repository: f0 holds the pre-fix renders, f4 the final-look crops.

## Round 1 (7 December 2026)

**Result.** `render-design.cjs` with PDFs: **0 problems** and 4 warnings. All four are "text boxes overlap" warnings
caused by Anek's tall line boxes, the same kind the designer recorded. Checked as ink, every pair has clear paper
between it: wedding names to invite 82 px, time to venue 15 px; save-the-date SAVE THE DATE to "Saturday" 23 px,
"Lucknow" to "Invitation to follow" 22 px. Film contact sheets:

- main film: 29.7 s (open 3 bars, wedding 3, close 2), no warnings;
- save-the-date cut: 16.3 s, no warnings.

The system and the signature device are unchanged: the same three inks and paper, two unequal off-axis discs, the
flat plum lens holding the date, the fixed +1/+1 indigo plate, and one type family. No fact or script line changed.

Gaps below are clear rows of paper between ink extents, measured on the final `out/*.full.png`.

### C1 · must · both cards · the riso grain: fixed

`TI.riso` in `assets/twoinks.js` is still one recipe for both cards and all three inks:

- **Pinholes.** The fine noise drops from 0.62 with 3 octaves to **0.09 with 2 octaves**. The soft 0.985–0.92 ramp
  is replaced by a narrow step from solid at 0.78 to bare at 0.82 (`TI.PINS`). A void is either open or shut, with
  only a hairline half-lifted edge.
- **Coupling.** The coupling to the density mask drops from 1.25 to 0.8.
- **Dark inks.** A per-ink offset (`TI.SHUT`: vermilion 0.01, indigo and plum 0.02) opens the dark inks a little
  less, because a speck on indigo or plum carries about 2.4× the contrast of one on vermilion.
- **Tooth.** A fine tooth (0.7, 2 octaves) thins the lightest grains of the ink by at most 5%, never down to paper. The
  solid then reads as ink laid on a sheet without gaining a single speck.
- **Type.** The type is still never filtered (Canva), as the finding accepts.

**Why not the finding's 0.3.** The sweep's variant A (0.3, 2 octaves, `f1/sweep.cjs`) gave median clumps of 1 px and
69–76% single-pixel clumps, which fails the finding's own targets. Narrowing the table at 0.3 or 0.25 (variants B–D)
still left a 1 px median and 57–76% singles. Clump size follows the noise's feature size, so the frequency came down
until the voids were 2–5 px across.

**Why below the finding's maxima.** An intermediate setting with 0.33–0.55% bare paper met every target at 100%. At
phone width it read as snow: 107–181 specks per ink region. Voids of 2–5 px survive the 390 px resize that single
pixels averaged away in. The finding asks to judge on the phone render too ("solid ink with a soft mottle and a few
irregular voids"), so bare paper went down to 0.1–0.2%.

**Final measurements.** On the final `out/*.art.png` with the reviewer's `pins.cjs` (10 px inset). The before figures
are the pre-fix renders in `f0/`.

| Ink | Bare / half-lifted, W | Bare / half-lifted, S | Single-pixel clumps W / S | Median clump W / S | Phone specks W / S (before) |
|---|---|---|---|---|---|
| vermilion | 0.14 / 0.18% | 0.16 / 0.18% | 26 / 24% | 3 / 4 px | 51 / 47 (40 / 40) |
| indigo | 0.21 / 0.23% | 0.09 / 0.15% | 18 / 26% | 4 / 4 px | 43 / 30 (293 / 428) |
| lens | 0.12 / 0.17% | 0.08 / 0.12% | 13 / 25% | 4 / 5 px | 28 / 9 (339 / 128) |

- **Before.** Bare 0.91–1.65%, half-lifted 2.2–3.1%, 93–96% single pixels, median 1 px.
- **Same ink on both cards.** Within 0.03 (vermilion), 0.12 (indigo) and 0.04 (lens) points; the target is ±0.2.
- **Phone specks** (`f3/sweep.cjs`): 4-connected spots more than 8 L* lighter than their ink's mean, in the
  renderer's own `resize(390)`.

**Looked at** (100% crops in `f4/wedding-crops.png` and `f4/std-crops.png`, plus the phone sheet): solid inks with a
soft mottle and a few irregular voids, and no star field on the indigo. The plum lens now reads as the same plum as
the names and Kabir's line, so it no longer looks like a second finish for one ink.

**Film.** Voids of 2–5 px should twinkle less than single pixels under the close's pull-back and H.264. That can only
be confirmed on the central master render: check the close at 100% there.

### C2 · must (central, film engine) · main film · the fade's zoom: declined here, for the central film pass

This cannot be fixed in the design folder:

- The zoom is hard-coded in `films/_engine/invite.js`, line 402 (`const z = lerp(1.04, 1, e);`). That is a shared
  file this role may not edit.
- Neither `design.json` nor `make-film.cjs` has an option to turn the zoom off.
- The slate fixes `transition: "fade"`, so changing the transition is not the finisher's call either.

The reviewer's two remedies stand for the central pass: a `fade_zoom` style option (D17 sets 1), or holding the shared
disc art still and fading only the text. With C12's 3 bars the two fades now fall at about **9.1–10.0 s and
19.1–20.0 s** (no longer 22.4–23.3 s). Check those frames at 100% on the master for a doubled rim.

### C3 · should · save-the-date · the foot: fixed

- "Lucknow" moves from top 1316 to **1598** (ink 1601–1631) and joins "Invitation to follow" (unchanged at 1651, ink
  1654–1684) as a two-line foot, 22 px apart. This is the reviewer's right-hand mock.
- The date unit now stands alone under SAVE THE DATE. At phone width, the 327 px of paper between the date and the
  foot reads as the card's air above a footer, not as a stray line left at the bottom.

### C4 · should · save-the-date · SAVE THE DATE: fixed

- Top moves from 942 to **956** (ink 960–989). It now sits 43 px under the indigo disc's lowest point (y 916) and 23 px
  over "Saturday" (1013), the figures the finding predicted. The date stays inside y 600–1300 (ink 1013–1273).

### C5 · should · wedding · the lower block: fixed by the primary fix; the 40 px tier declined

**The 20 px lift.**

- Both discs move up 20 px: vermilion centre (436, 720) → **(436, 700)**, indigo (694, 800) → **(694, 780)**.
- The lens and its date move with them: lens date top 653.5 → 633.5.
- The text below follows: names 1156 → 1136, invite 1316 → 1296, rule 1382 → 1362, parents 1407 → 1387.
- Unchanged: lockup (177), Kabir (288), time (1598) and venue (1651).

**Measured** (ink, final render):

- Ink extents: lockup 178–245, Kabir 289–337, lens date 634–925, names 1134–1216, invite 1299–1337, rule 1363–1366,
  parents 1390–1526, time 1601–1638, venue 1654–1689.
- Kabir clears the vermilion by 42 px and sits 43 px under the lockup.
- The names have 82 px of air above (from the indigo's lowest ink, 1051) and 82 px below.
- **The details gap opens from 54 to 74 px** (3.9% of the height).
- The lens date is unchanged inside the lens, because it moved with the discs. Nearest printed edge: "Saturday"
  24.8 px, "20" 40.4, "November" 30.3, "2027" 33.8 (`f2/lensfit.cjs`). Slate risk 8 sets a 24 px floor.

**Declined: the 44 → 40 px tier.** The finding offers it only "if the size ladder may change":

- The slate fixes one ladder of four sizes, 200 / 120 / 56 / 44 px, and the lens date's words belong to the 44 px
  tier. Slate risk 8 says never to change them without re-fitting the lens.
- The primary fix already gives the gap the finding asks for.
- The names stay 2.7:1 over the body, as the slate's ladder sets them. The 200 px date carries the card's hero ratio.

The 40 px tier stays open for the art director if the ladder is reopened.

### C6 · should · wedding · the site block: resolved by option (a)

**Decision: (a).** The wedding entry stays event-led (floor 50 × 30) on its honest clear zone. D17's website pack should
lead with the save-the-date, which is names-led on {8, 49, 84, 46}.

- **New text zone.** After C5 the discs end 20 px higher (the indigo's lowest ink is at y 1051, 54.7%). The wedding's
  `textZone` becomes **{8, 56, 84, 41}** (y 1075–1862), starting 24 px under the discs. It is still under 45% tall,
  so it stays `event`. Setting `names` would make the importer widen the zone across the discs' lowest arcs, as the
  finding warns.
- **For the site team.** `tools/make-site-pack.cjs`, line 75, always takes the wedding card as a pack's main card
  (`cards.find((c) => c.fn === 'wedding') || cards[0]`). No `design.json` field can make the save-the-date lead, so
  leading D17's pack with it needs the site team's hand or a central option. Otherwise the couple's names are the
  second line of their own wedding template.
- **Option (b) not taken.** Shrinking the wedding pair to 92% changes the slate's disc geometry. It also needs the
  lens words reset at 40 px, which changes the ladder again, and re-fitted to the 24 px floor. That is a change to the
  signature device, which the finding leaves to art direction, so it is recorded here for the art director.

### C7 · could · wedding · discs lighter beside the lens: applied

- **Density mask.** The slow mask is now 0.007 (was 0.0042), 2 octaves, the same recipe for every ink. Its cells are
  smaller, so no single light cell sits over a disc's centre.
- **Seeds**, chosen by sweep:
  - wedding: vermilion 23 (kept), indigo 29 → **73**;
  - save-the-date: vermilion 23 → **61**, so the vermilion runs full behind "Shruti" (C9), and indigo 29 (kept);
  - lens: 31 on both cards.
- **Measured** with `radial.cjs`, inner third against outer third in L*: wedding vermilion +0.45 and indigo +0.24;
  save-the-date vermilion −0.44 and indigo −0.50. Before (my sweep's thirds): +1.9, +2.2, −0.4 and −2.6. All four
  are now within the 1 L* target.
- **Behind "Shruti"** the vermilion is 0.53 L* darker than its disc's mean, not lighter.
- **Density maps** (`f3/dmap-final.png`): no dome, and no streak down the lens.
- **Feed banding rejected.** The banded mask (`0.0006 0.004`, 1 octave) was tried. At that scale each disc sees only
  part of one band, so a disc's mean density swung with its seed (the indigo came out nearly solid). That breaks C1's
  rule that one ink measures the same on both cards.

### C8 · could · wedding · the lockup's balance: applied

- शुभ विवाह is now set in Anek Devanagari **Bold 700**. The font request adds 700; it is the same family. "Wedding"
  stays SemiBold 600 in indigo, and `lang="hi"` stays on the span.
- **Greyscale** (mean L* drop from the paper over each half's box): Hindi 12.13 → 13.60, "Wedding" 16.09 → 16.08. The
  gap closes from 3.96 to 2.48 L*. The inks are the slate's palette, so weight is the only lever.
- **2× crop** (`f4/lockup2x.png`, as the culture review asks): the ु under श stays clear of भ, and वि, वा and the
  plum dot are unchanged.

### C9 · could · save-the-date · the knocked-out names: applied

- The names are now set in **SemiBold 600**, the date's weight.
- **Re-fit.** The 4 px word spacing is gone, and the line sits 2 px right of centre (`left: 4px` on the centred box):
  - the S is 25.7 px inside the vermilion edge (floor 24);
  - the n is 28.7 px inside the indigo;
  - the lens's left edge falls in the gap between "Shruti" and "&", and its right edge runs behind the M's right stem.
- The vermilion runs at full density behind "Shruti" (C7).
- **Also on the wedding card.** Its names lose the same 4 px word spacing, so both cards set "Shruti & Melvin" the
  same way. The wedding keeps Medium, because plum on paper needs no extra stroke. Its ink now runs x 160–917.

### C10 · could · wedding · the parents' columns: applied

- The left column now sets flush right to **x 492** (`width: 492px`) and the right column flush left from **x 588**.
  That is a 96 px gutter centred on x 540, where the rule's two inks meet. The block's ink runs x 208–937, inside
  72–1008, and reads down its columns, not across.

### C11 · could · wedding · the invite line: declined

- "invite you to their wedding" is the slate's line, and a finisher never changes a script line.
- The culture review declines the change on the words:
  - repeating the headline's word in the invitation sentence is the convention of the research's own verified wording
    (copy-deck WEDDING);
  - "request the pleasure of your company" reads as a reception's wording;
  - "invite you to celebrate with them" drops what is being celebrated.

### C12 · could · main film · its length: applied

- The film block now has `"bars": {"wedding": 3}`. The film runs **29.7 s** (open 3 bars, wedding 3, close 2, at 72
  bpm khamaj-bansuri), inside brief §6.3's 20–30 s.
- In the contact sheet, the wedding scene opens on the art alone at 10 s, its lines are all in by about 13.5 s, and
  the finished card holds to about 19.5 s (about 6 s, as the finding expects).

### Film (contact sheets re-run)

**Main film** (`films/17-two-inks/out/contact.png`): no warnings; 4 layers (bg, vermilion, indigo, lens) and 10 text
crops.

- Frame 0 is the poster: discs, lens date and names, nothing cut off.
- The open builds the lockup, Kabir, rule, invite, families, time and venue by about 5 s.
- The wedding scene runs 10–20 s.
- The close (20–29.7 s) holds the names, the date and the invite line.

**Save-the-date cut** (`films/17-two-inks-save-the-date/out/contact.png`): 16.3 s, no warnings.

- Frame 0 is the pair with the knocked-out SemiBold names and the date unit.
- Kabir, SAVE THE DATE, "Lucknow" and "Invitation to follow" arrive in turn.
- The close holds the whole card.

**Not checkable from contact sheets:** the fade's doubled rim (C2) and any twinkle of the new voids. Both need the
central master render.

### Where the cards now depart from the slate's craft text (not its facts)

- **Craft system.** The slate says "a 3% stipple (Craft.dots) for riso grain". The grain is now 0.1–0.2% bare-paper
  voids (C1), made by `TI.riso`'s own seeded noise. `Craft.dots` is the studio's bead-frame helper ("a row/frame of
  beads around a rectangle"), not a stipple, and a 3% stipple is the "uniform noise" that C1 rejects.
- **Geometry.** The slate puts the wedding discs at (436, 720) and (694, 800), spanning y 400–1070. They are now at
  (436, 700) and (694, 780), spanning y 380–1050 (C5).
- **Parents' columns.** The slate's x 72–528 and x 552–1008 are now flush right to x 492 and flush left from x 588
  (C10).
- **Type notes.** The slate's "names in Medium at 120 px on both cards" is now SemiBold on the save-the-date (C9). Its
  "lockup in SemiBold at 56 px" is now Bold 700 for शुभ विवाह (C8).
- **Film block.** It now sets `bars` for the wedding scene (C12).

The culture review confirms every fact. The weekday, the date's fit for both families, the names, parents, venue,
time and both Devanagari lines are all unchanged.

### For the art director

- **C2** is open for the central film engine: a fade without zoom, or the art held still across the cut.
- **C5's 40 px tier** and **C6's option (b)** remain open choices. Both change the slate's ladder or geometry.
- **The site team** needs to lead D17's pack with the save-the-date (C6 (a)): the pack tool picks the wedding card as
  the main card.

## Round 2 (7 December 2026)

Findings from the verifier's round 1 (`D17-verify.md`): V1 (should), and the items handed on to the central passes, C2
(must), V2 (should), C6-site (should) and VP9 (could). V1 is fixed. The other four are central by their own terms, so
nothing in the design folder can or should change for them; each is recorded below with its reason. Scratch for this
round (renders before and at 12 px, crops `c1`–`c6`, scripts, logs) is in the scratchpad `work/D17/r2f/`, outside the
repository.

**Result.** `render-design.cjs` with PDFs: **0 problems** and the same 4 warnings as round 1 (text-box overlaps from
Anek's tall line boxes; the ink gaps are unchanged). Both contact sheets were re-run, because the film reads the
changed layers:
- main film: 29.667 s (open 3 bars, wedding 3, close 2), `"warnings": []`;
- save-the-date cut: 16.333 s (open 2, close 2), `"warnings": []`.

Files changed: `assets/twoinks.js`, `wedding.html` and `save-the-date.html`. `design.json` is unchanged. No fact,
script line, position, size, weight or colour changed: the only pixels that differ are former pinholes beside the
knocked-out type.

### V1 · should · both cards · pinholes touching the knocked-out type: fixed

**`assets/twoinks.js`.** `TI.riso(id, seed, shut = 0, keep = [])`.
- When `keep` holds boxes, the pins table's result is named `pins0`.
- Then come one opaque black `feFlood` per box, a `feMerge` of them (`keep`), and
  `feComposite in="pins0" in2="keep" operator="arithmetic" k2="1" k3="1"` as `pins`, clamped at 1.
- Inside a box no pinhole opens. The density mottle and the tooth are untouched, so the ink there mottles like the rest
  of the solid.
- With no boxes the filter string is byte-identical to round 1 (checked in Node). The wedding's two discs take no boxes,
  and they render pixel-identical.
- `TI.discLayer(p, c, ink, seed, reg, keep = [])` and `TI.lensLayer(p, A, B, ink, seed, keep = [])` pass `keep` on.
  The header comment and the riso comment block document it.

**`wedding.html`.** The lens takes one box per line of the date:
`[[470, 622, 221, 61], [454, 675, 249, 158], [460, 831, 242, 54], [512, 884, 136, 54]]`.

**`save-the-date.html`.** `const KEEP = [[126, 607, 830, 108]]`, passed to the vermilion, indigo and lens layers.

**The boxes, re-measured.** I measured the ink rows of `full.png` minus `art.png`; thresholds 20 and 60 give the same
extents. The comments in both cards record them, for re-measuring if the type or the discs move.

| line | ink extent |
|---|---|
| Saturday | x 494–666, y 634–670 |
| 20 | x 478–678, y 687–820 |
| November | x 484–677, y 843–872 |
| 2027 | x 536–623, y 896–925 |
| the save-the-date names | x 150–931, y 619–702 |

These agree with the verifier's boxes. The finding's widths (195, 224, 217, 111, 805) are 1–2 px short of a full 12 px
pad on the right.

**One departure from the finding's numbers: the line ends are padded 24 px, not 12.** Above and below the type stay at
12 px.
- I rendered the finding's 12 px boxes first (kept in scratch `pad12/`). The date lost every chip.
- At phone width, though, two voids still sat where punctuation goes (`c3`, `c6`, phone render at 4×). They were there
  before, just outside the finding's 16 px radius:
  - 3 × 4 px on the baseline, 18 px after "Saturday", at (685, 660);
  - 3 × 2 px at mid-cap height, 15 px before "November", at (468, 860).

  They read "Saturday ·" and "· November", the same fault as V1, only weaker.
- The 24 px ends close exactly these two, plus one 4 px void 20 px left of the "2" of "20" (457, 762).
- On the save-the-date they close only a 1 px notch at the vermilion rim beside the S's foot (127, 702).
- Between the 12 px and 24 px versions nothing else differs: 39 px on the wedding, 7 px on the save-the-date, all
  inside the boxes.
- The same rule applies on both cards.

**Measured on the final renders.**
- **Voids near type** (the verifier's `voids.cjs`).
  - Wedding: voids of 3 px or more within 16 px of the date go from 11 to 0. Before, the nearest were 1.0, 1.1, 2.5,
    3.2 and 3.5 px. The nearest now are 25.2 px (4 × 4 px, about 22 px under the 7 of "2027") and 27.0 px (3 × 2 px,
    26 px left of the N, level with its top).
  - Save-the-date: voids within 10 px of the names go from 10 to 0. The nearest now are 21.7 px (3 × 2 px, 16 px under
    "Melvin") and 27.3 px (23 px under "Shruti").
- **Pixel diff, round 1 render → final.**
  - 173 px changed on the wedding's `full.png` and 256 px on the save-the-date's.
  - Every changed pixel is inside a keep box, and every one is darker: a void or a half-lifted pixel closed.
  - No box edge shows anywhere.

**Pinholes** (the craft reviewer's `pins.cjs`, C1's measure, on `art.png`):

| card | ink | bare paper before → after | median clump | single-pixel clumps |
|---|---|---|---|---|
| wedding | vermilion | 0.13% → 0.13% (identical) | 3 px | 26% |
| wedding | indigo | 0.21% → 0.21% (identical) | 4 px | 20% |
| wedding | lens | 0.12% → 0.05% (24 → 9 clumps) | 4 px | 11% |
| save-the-date | vermilion | 0.16% → 0.14% | 4 px | 25% |
| save-the-date | indigo | 0.09% → 0.07% | 4 px | 22% |
| save-the-date | lens | 0.08% → 0.06% | 6 px | 33% |

- The wedding's lens drops most because its boxes cover 66.6% of the lens. On the card, that is the area under and
  right beside the date.
- Every C1 target still holds:
  - median clump 3 px or more;
  - single-pixel clumps under 40%;
  - bare paper at most 0.5% on indigo and plum, and at most 0.8% on vermilion;
  - the same ink within ±0.2 points across the two cards (vermilion 0.13 / 0.14, indigo 0.21 / 0.07, lens 0.05 / 0.06).

**Looked at.**
- `sheet.png` and `sheet-phone.png`.
- The lens date at 2×, before and after (`c1`).
- The lens date's phone render at 4×: original against final (`c3`), and 12 px against 24 px ends (`c6`).
- The save-the-date names at 1.6× (`c2`) and their phone render at 3× (`c4`), before and after.
- The wedding's text-free art at 1:1 (`c5`), which the website uses. The lens's middle, where the date sits on the card,
  is now quieter, and voids remain near its rim and tips. It reads as a well-inked solid, with no rectangle or band.
  The discs keep every speck.

The date reads "Saturday 20 November 2027" with no full stops, and "Shruti & Melvin" is clean on all three inks.

**Film.**
- The exported layers carry the keep-out. In `L3-lens.png`, (659, 874), (626, 917), (484, 875), (559, 873) and
  (493, 804) are solid plum. In the cut's `L1-vermilion.png`, the S's former voids are solid vermilion.
- Main sheet:
  - frame 0 is the poster;
  - the open builds the card by 5 s;
  - the wedding scene runs 10–20 s from the discs alone;
  - the close from 20 s holds the names, the date and the invite line.
- Cut:
  - frame 0 is the names and the date;
  - Kabir, SAVE THE DATE, "Lucknow" and "Invitation to follow" arrive in turn;
  - the close holds the whole card.
- On both sheets nothing is cut off, and there are no particles and no glow.
- For the committed disc slide: on the wedding only the lens carries boxes, and the slate has the lens appear once the
  discs have stopped. So nothing that moves depends on where the date is.

### C2 · must (central, film engine) · main film: declined here, still open centrally

- Nothing in the design can reach it. `films/_engine/invite.js` line 402 still reads `const z = lerp(1.04, 1, e);`. The
  slate fixes `fade`, and no `design.json` field reaches the zoom.
- `films-next/` is not promoted. Its `fade` (now at line 539 of `films-next/_engine/invite.js`, not 537) is the plain
  cross-fade at zoom 1 that the finding describes.
- The central step stands as written:
  - promote `films-next/`, and render D17's master only on the promoted engine;
  - delete `bars` in the same step (V2);
  - check both fades at 100% (about 5.8–6.7 s and 19.1–20.0 s on the staged plan) for a doubled rim;
  - start the disc slide from a single, still pair.

### V2 · should (central, at the promotion of `films-next/`) · main film: not applied now, by the finding's own terms

- The finding says to delete `"bars"` "in the same step that promotes films-next/ (not before)". The live engine is
  unchanged, so `"bars": {"wedding": 3}` stays. On the live engine the film runs 29.667 s with no warnings; without
  `bars` it runs 33 s (C12).
- The central step: delete `"bars"` from D17's film block when `films-next/` is promoted. The verifier's replay without
  it gives 29.67 s and no warnings.

### C6-site · should (central) · wedding · the site pack's lead card: declined here, central

- `tools/make-site-pack.cjs` line 75 still reads `cards.find((c) => c.fn === 'wedding') || cards[0]`.
- The finding says nothing in the design folder changes. I did not add a `site_main` key to `design.json`: no tool reads
  it yet, the name is the central change's choice, and an unread key would claim a behaviour the pack does not have.
- The wedding's site block stays valid: `event` emphasis, `textZone` {8, 56, 84, 41}, clear of the discs.

### VP9 · could (central) · save-the-date cut · its length: declined here, central

- The cut runs 16.333 s: open 2 bars, close 2 bars and the 3 s ring-out at 72 bpm. That is the shortest cut the engine
  makes at this tempo, and no design field can shorten it.
- It is the central choice recorded in `engine-verify-picture.md`: a 1-bar close for cuts at slow tempi, or a faster
  tempo for the cut.

### Slate

- No slate fact looks wrong, and no text changed this round.
- 20 November 2027 is a Saturday (computed).
- The Devanagari lines are untouched: शुभ विवाह, and Kabir's line on both cards.

## Round 3 (7 December 2026)

Findings from the verifier's round 2 (`D17-verify.md`): V3 (should), and the four items it hands on to the central
passes: C2 (must), V2 (should), C6-site (should) and VP9 (could). V3 is fixed, exactly as the finding gives it. The
other four are central by their own terms, so nothing in the design folder can or should change for them; each is
recorded below with its reason. Scratch for this round is in the scratchpad `work/D17/r3f/`, outside the repository:
the round-2 renders as `before/`, the crop `c1-indigo.png`, the scripts in `tools/`, the logs and the two cut runs.

**Result.** `render-design.cjs` with PDFs: **0 problems** and the same 4 warnings as rounds 1 and 2 (text-box overlaps
from Anek's tall line boxes). `wedding.qa.json` is byte-identical to round 2's, so every ink gap and contrast figure is
unchanged. Both contact sheets were re-run:
- main film: 29.667 s (open 3 bars, wedding 3, close 2), `"warnings": []`;
- save-the-date cut: 16.333 s (open 2, close 2), `"warnings": []`.

Files changed: `wedding.html`, lines 59 and 60 only. `assets/twoinks.js`, `save-the-date.html` and `design.json` are
unchanged, and the save-the-date's `full`, `art` and `phone` renders are byte-identical to round 2's. No fact, script
line, position, size, weight or colour changed.

### V3 · should · wedding · the indigo disc reads as a starfield at phone width: fixed

**The change** (`wedding.html`, the finding's own text):
- line 60: `TI.discLayer('i', I, TI.INK.indigo, 17, TI.REG)`, where it was seed 73;
- line 59: the seeds comment now ends "… (within 1 L*) and no indigo speckles more at phone width than its card's
  vermilion (V3)".

Nothing else changed: not `TI.riso` or `TI.SHUT`, not the vermilion's seed (23) or the lens's (31), not the keep boxes.
Seed 17 gives the indigo plate the noise seeds 17 (density), 118 (pinholes) and 219 (tooth). The paper's tooth also uses
seed 17, but at 0.9, a noise 128 times finer than the density's 0.007, and under the disc the paper shows only through
the voids, so the two do not correlate on the card.

**Measured** on the final `out/wedding.art.png`, with the indigo at its printed centre (695, 781). The scripts are the
verifier's `phonespecks.cjs` and `voids.cjs`, the craft reviewer's `pins.cjs` and `radial.cjs`, and `c7.cjs` (inner
third against outer third). First I reproduced the finding's baseline on the round-2 render: the same figures to the
decimal.

| indigo, wedding | seed 73 (round 2) | seed 17 (now) | for reference |
|---|---|---|---|
| specks per 10k phone px² (strong, > 20 L*) | 35.7 (23.3) | **19.1 (9.1)** | this card's vermilion 21.0 (7.3); save-the-date indigo 14.5 (9.0) |
| bare paper / half-lifted | 0.21 / 0.22% | **0.06 / 0.14%** | save-the-date indigo 0.07 / 0.11% |
| clumps per 1,000 px | 0.37 | **0.16** | save-the-date indigo 0.16 |
| median clump; single-pixel clumps | 4 px; 20% | **3 px; 27%** | C1: 3 px or more; under 40% |
| C7, inner third minus outer third | +0.24 L* | **+0.39 L*** | C7: within 1 L* |
| range across 8 sectors | 1.70 L* | **1.16 L*** | this card's vermilion 1.81 L* |

- The indigo now speckles less at phone width than its own card's vermilion, as `TI.SHUT` intends. It also measures
  like the save-the-date's indigo: bare paper 0.06 against 0.07%, and 0.16 clumps per 1,000 px on both. On C1's "same
  ink on both cards within ±0.2 points", the two cards' indigo goes from 0.14 points apart to 0.01.
- The new comment is true on both cards. The save-the-date's indigo (14.5) speckles less than its vermilion (17.3), and
  C7 is within 1 L* on all four discs: wedding vermilion +0.49 and indigo +0.39; save-the-date vermilion −0.32 and
  indigo −0.54.
- By sixths from centre to rim, outside the lens, the indigo reads 31.67, 30.96, 30.62, 31.35 and 31.20 L* (the
  innermost sixth lies under the lens). That is a range of 1.05 L*, a slightly darker cloud across the middle ring.
  Seed 73 was flatter by radius (0.37) but patchier by sector (1.70). The cloud does not show in the crops at 1:1 or at
  phone width (below).

**Where the pixels changed** (`wedding.full.png`, round 2 to now). 106,202 px changed, the verifier's prototype count
exactly, all inside the indigo disc's box (x 425–964, y 511–1050):
- 100,690 in the indigo outside the lens;
- 3,180 on its outer rim;
- 2,332 within 3 px of the lens's two edges, on the indigo side or in the lens's anti-aliased edge, which shows the
  indigo under it.

None is in the lens's interior, the vermilion, the paper or the type (0 px of text ink). The voids near the type are
unchanged: the nearest are still 25.2 and 27.0 px from the date, both in the lens. Voids of 3 px or more on the whole
card drop from 87 to 74, all of them in the indigo.

**Looked at.**
- `sheet-phone.png`, the whole set at phone width. The wedding's indigo reads as a well-inked solid with a light, even
  speckle, the same as the save-the-date's indigo. Nothing else on either card changed.
- `r3f/c1-indigo.png`:
  - the indigo at phone width at 2.5×, seed 73 beside seed 17, with the save-the-date's indigo for reference;
  - the text-free art at 1:1 (the website's art), before and after, across the whole indigo outside the lens.

  At phone width the starfield is gone. At 1:1 the solid keeps a few irregular 2–5 px voids and its soft mottle, with a
  clean rim and no band, box or patch. The lens and its lower tip are untouched.

**Film.**
- The main film reads the new plate. `L2-indigo.png`, composited over `L0-bg.png`, matches the new `wedding.art.png` in
  the indigo outside the lens: no pixel differs by more than 12, summed over R, G and B. It does not match the round-2
  art (41,876 px differ). Its extent is unchanged (x 425–964, y 511–1050), and it still exports as its own top-level
  `.layer` for the committed disc slide.
- Main sheet:
  - frame 0 is the poster (discs, lens date, names);
  - the open builds the card by 5 s;
  - the wedding scene opens on the discs at 10 s and is whole again by 13 s;
  - the close wipes the names in at 21 s and holds the names, the date and the invite line to the end.
- Cut: unchanged in content.
- On both sheets nothing is cut off, and there are no particles and no glow.
- **For whoever compares hashes.** The cut's `contact.png` changes on every run, even on identical input.
  - I ran the cut twice in a row. The art layers (`L0`–`L3`) came out byte-identical.
  - The six text crops (`T0`–`T5`) differed in 0.57–1.35% of their pixels, with the same dimensions. Every differing
    pixel is a partly transparent glyph-edge pixel.
  - That is the shared text export's anti-aliasing, not this design. Compare the `L*` layers, not `contact.png`.

**Proofs.** `pdffonts` lists Anek Devanagari only (Type 3) on both proofs.

### C2 · must (central, film engine) · main film: declined here, still open centrally

- Nothing in the design folder can reach it.
  - `films/_engine/invite.js` is unchanged since 6 December (17:56), and line 402 still reads
    `const z = lerp(1.04, 1, e);`. It is a shared file this role may not edit.
  - The slate fixes `transition: "fade"`, and no `design.json` field reaches the zoom.
  - `films-next/` is still not promoted.
- The central step stands as the finding writes it:
  - promote `films-next/`, whose `fade` is a plain cross-fade at zoom 1, and render D17's master only on the promoted
    engine;
  - delete `bars` in the same step (V2);
  - check both fades at 100% (about 5.8–6.7 s and 19.1–20.0 s on the staged plan): no frame may show a doubled rim;
  - start the disc slide from a single, still pair.

### V2 · should (central, at the promotion of `films-next/`) · main film: not applied now, by the finding's own terms

- The finding says to delete `"bars"` "in the same step that promotes films-next/, not before". The live engine is
  unchanged, so `"bars": {"wedding": 3}` stays. On the live engine the film runs 29.667 s with no warnings; without
  `bars` it would run 33 s (C12).
- The central step: delete `"bars"` from D17's film block when `films-next/` is promoted. The verifier's staged replay
  without it gives 29.67 s and no warnings.

### C6-site · should (central) · wedding · the site pack's lead card: declined here, central

- `tools/make-site-pack.cjs` line 75 still reads `cards.find((c) => c.fn === 'wedding') || cards[0]`. It is a shared
  tool.
- I added no `site_main` key to `design.json`. No tool reads it, and the central change should choose the name. As the
  finding says, an unread key would claim behaviour the pack does not have.
- Until then the finding's fallback holds: the wedding template stays event-led on `textZone` {8, 56, 84, 41}. V3 moves
  no disc, so the zone is still clear of the art.

### VP9 · could (central) · save-the-date cut · its length: declined here, central

- The cut runs 16.333 s: the 2-bar floors of the open and the close plus the 3 s ring-out at 72 bpm. That is the
  shortest cut the engine makes at this tempo, and no design field can shorten it.
- The remedy is the engine's, as `engine-verify-picture.md` records: a 1-bar close for cuts at slow tempi, or a faster
  tempo for the cut.

### Slate

- No slate fact looks wrong, and no text changed this round. 20 November 2027 is a Saturday (computed).
- The seeds are not slate facts. The slate's craft text stands as round 1 left it, with the departures recorded there.

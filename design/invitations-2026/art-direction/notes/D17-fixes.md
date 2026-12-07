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

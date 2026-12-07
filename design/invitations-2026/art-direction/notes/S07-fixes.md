# S07 Panetar & Gharchola: finisher's record

## Round 1 (7 December 2026, UTC)

Inputs: `S07-review-craft.md` (C1-C13) and `S07-review-culture.md` (W1-W4).

Outcome:
- Both musts (C1, C2) and every should (C3-C6, W1, W2) are fixed.
- These coulds are applied: C7 and C8 (their main fixes), C9, C10 with W3, C13 and W4.
- C11 is central (engine) work, and C12 needs Gujarati the slate does not give. Both are declined for the finisher.
- Three optional parts are not taken: C7's stitched rim, C8's olive green and C10's alternative wording.
- The renders, the PDFs and the contact sheet are current (see Checks).

Files changed, all in the design folder:
- `assets/gharchola.js`: the ekdali and satbundi lattices (C5), and an edge test that no longer depends on the jitter
  (a problem found while checking C5).
- `assets/panetar.css`: `.s96`, and the header's ladder.
- `haldi.html`, `mehendi.html`, `sangeet.html`, `reception.html`:
  - names at 96 px, re-centred;
  - colours (C3, C4, C7, C8);
  - copy (W1, W2, W3).
- `wedding.html`: the parents' break (C9) and the hung ampersand (C13).
- `design.json`:
  - film `bars` (C2);
  - the concept's per cents (W4);
  - `palette.notes`, which records the C3, C4, C7 and C8 colours. Its straight apostrophes are now ’.

No slate fact or script line changed. Checked against `slate.json`: every date line, time line, venue, address, the
hashtag (Garba and Sneh Milan only), both parents' lines and all eight script lines are on the cards verbatim. The
wedding keeps its slate exceptions (the three-row programme; “Kanku Party Plot, Ahmedabad” on one line). It still has
thirteen lines (slate risk 8).

### Fixed

**C1 (must): names at 96 px on the four function cards.**
- `panetar.css` adds `.s96 { font-size: 96px; line-height: 1.1; }`. The names on the Pithi, Mehndi, Garba and Sneh
  Milan use it.
- The wedding keeps its 120 px names and શુભ લગ્ન at 88 px.
- The ladder is now 120 / 96 / 88 / 44 / 40, with four sizes on any card. The wedding uses 120 / 88 / 44 / 40 and the
  function cards 120 / 96 / 44 / 40. The CSS header says so.
- Measured ink of the names: x 246-836 (591 px) on the Pithi, Mehndi and Garba, and x 244-834 on the Sneh Milan. That
  is inside the 672 px field (x 204-876), with 40 px or more to spare on each side.

The reviewer's arithmetic (names up 4 px, lines below down 5 px) is not used. It leaves too little air above the names
on the Pithi and the Mehndi:
- Their italic invitations now end in descenders (“wedding of”, “henna for”).
- The ink gap would be about 59 px, under one name-height (64 px, P16).

Instead every function card uses one baseline step of 135 px from the invitation to the names. The steps after it are
the designer's own (S07-design.md §7).

Ink gaps around the names:

| Card | Above | Below |
|---|---|---|
| Pithi | 64 px | 80 px |
| Mehndi | 64 px | 80 px |
| Garba | 71 px | 80 px |
| Sneh Milan | 71 px | 80 px |

Each block is then re-centred by ink in the silk field (y 248-1592) at head = 0.85 × foot. The measured head/foot is
0.849 (Pithi), 0.848 (Mehndi), 0.845 (Garba) and 0.843 (Sneh Milan).

CSS tops now:

| Card | Tops (px) |
|---|---|
| Pithi | title 393, subtitle 549, rite line 655, invite 823, names 919, date 1065, time 1127, venue 1202, address 1254, dress 1364 |
| Mehndi | title 550, invite 759, names 855, date 1001, time 1063, venue 1138, address 1190 |
| Garba | title 477, invite 686, names 782, date 928, time 990, venue 1065, address 1117, dress 1227, hashtag 1279 |
| Sneh Milan | title 396, subtitle 576, hosts 727, invite 779, “to celebrate” 831, names 927, date 1073, time 1135, venue 1210, address 1262, hashtag 1372 |

**C2 (must): film length.**
- `design.json`: `film.bars = {"wedding": 4, "close": 2}`.
- The timeline is open 4, Mehndi 4, Pithi 4, Garba 4, wedding 4, Sneh Milan 4 and close 2. That is 26 bars, 63.0 s (it
  was 28 bars, 67.6 s).
- The open still lasts 9.23 s.
- `make-film` gives no warnings.

**C3 (should): the Pithi's zari.**
- `haldi.html`: `zari: '#7d5a12'`. It is 2.42:1 on the turmeric; the slate's #c9a23f is 1.08:1.
- Checked with the reviewer's test. The double line reads as a grid on `haldi.phone.png` and on a greyscale copy, and
  again on the final phone sheet in greyscale.
- The other four cards keep #c9a23f.
- The departure from the slate's zari is noted in `design.json` `palette.notes`, for the art director's nod.

**C4 (should): the Pithi's tie points.**
- `centre: '#c5581e'`, the midpoint of the kumkum #b21f1f and the turmeric #d9921c. It is 1.54:1 to the tie and 1.69:1
  to the ground.
- At 300% each tie now reads as a solid red dot with a warmer tip, not a hollow ring.
- `palette.notes` states the suite's rule: every tie point is mixed between its tie and the ground.

**C5 (should): ties that read as tied cloth.** The change is in `GH.TIES` (`assets/gharchola.js`).
- **Satbundi**: four compact rosettes, centred at (30, 30), (90, 30), (30, 90) and (90, 90) px.
  - Each is a centre with six dots at (±15, 0) and (±7.5, ±13) px. Every spacing is 15 px, above the slate's 14 px
    floor.
  - A cell now has 28 dots; it had 7.
  - The ring points are fractional lattice indices (x = 15 × (i + 1)), as the reviewer allowed.
- **Ekdali**: a 4 × 4 field of single ties on lattice points 0, 2, 4 and 6 (15, 45, 75 and 105 px). The field runs on
  across the zari at one 30 px pitch. A cell now has 16 dots; it had 9.
- **Trikunti and chaubundi**: unchanged.
- **Phone check (390 px)**: no moiré and no banding, only a mild diagonal rhythm from the fixed tie order.
- **The reviewer's fallback**: I also tried two rosettes on one diagonal. It drew diagonal slashes across the cloth, so
  the four-rosette version stays.
- **300% crop for the art director**:
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S07/fin/ties-300pct-all.png`.
  - It shows row 14, cells 2-5 (the ekdali, trikunti, chaubundi and satbundi) of all five cards, stacked.
  - To make it again: a 3× screenshot of x 240-720, y 1680-1800 on each card.
  - All four ties are correct on all five cards: the Pithi's red ties are solid, the Mehndi's two dyes are by tie, and
    the Garba's grey discs sit in gold rims.

**A new problem from C5, fixed.**
- The satbundi's half-step ring points fall 7.5 px outside the panel's side edges (x 142.5 and 937.5), right at the
  edge test's old 3 px threshold.
- So the seeded jitter kept some Garba mirror discs there and cut others.
- The test now takes the dot's lattice point at its largest seeded size and shift, never the jittered position, and
  `clearGap` is 2 px. Along an edge, every dot at one lattice point is drawn, or none is.
- The 7 px ties there stay, about 4 px clear of the panel. The 10 px mirror discs go.
- Checked at 300% at the side edges (scratch `fin/edge-rosettes-2.png`).

**C6 (should): “Pithi” under its own word.**
- “Pithi” is now 156 px below the title's top (it was 180 px): the reviewer's 24 px.
- The title and the rite line kept their places relative to each other. The whole block then moved up 2 px with the
  re-centring (title 393, “Pithi” 549, rite line 655).
- Ink gaps now:
  - પીઠી to “Pithi”: 39 px (the Sneh Milan's pair is also 39 px).
  - “Pithi” to the rite line: 74 px.
  - The rite line to the invitation: 120 px.

**W1 (should): the Pithi's invitation.**
- The line now reads “Join us before the wedding of” over “Nirali & Maulik”, in the same element (Rasa italic, 40 px).
- The faithful card (“Join us to bless” over “Nirali” alone) needs a slate change. It is reported below.

**W2 (should): the Sneh Milan's names.**
- They now read “Maulik & Nirali”. It is the groom's family's card, and the hosting family lists its son first. The
  hashtag #MaulikNiNirali already does.
- The Pithi, Mehndi and Garba keep “Nirali & Maulik”.
- Reported below.

**C7 (could): mirror glass on the Garba.**
- `mirror: { r: 5, fill: '#cfd3d6' }`: a flat, cool glass grey (7.81:1 on the indigo).
- The solid 2 px zari rim stays. There is no glint and no gradient (slate risk 7).
- At sheet size the discs now read as glass in gold settings, no longer as pearls or rivets.
- The slate gives paper-white, so the art director should confirm.
- The optional stitched rim is not taken (see Declined).

**C8 (could): the Mehndi, not tartan.**
- The undyed ties are now a pale henna-leaf cotton, `#dfe6c8`, with `#99b58d` points. The points keep the designer's
  40% mix toward the ground.
- The ties are 4.97:1 on the green (they were 5.69:1). The turmeric ties are 2.47:1, so the two dyes still separate in
  greyscale.
- The Garba half of C8 is C7.
- The optional olive green is not taken (see Declined).

**C9 (could): the parents' break.**
- The line is now `<span class="it">son of</span> Smt. Falguniben<br>&amp; Shri Kamleshbhai Trivedi`.
- The “&” now leads the second line, as it does in the names. The ink lines are 350 and 429 px wide.
- This changes the slate's break, so it is reported below.

**C10 (could) with W3 (could): the Sneh Milan's connective.**
- Added `<div class="tx it" data-role="invite" data-group="2">to celebrate</div>`, on the 52 px step after “request the
  pleasure of your company”.
- The slate's two lines stay verbatim. The card now has eleven lines, re-centred with C1 (tops in the C1 table).
- The culture reviewer proposed the same line (W3). The art director should confirm it.

**C13 (could): the hung ampersand.**
- The groom line in `wedding.html` is now `style="top:821px; padding-right:97px"`.
- Measured ink: “Maulik” x 370-710 (centre 540.0) under “Nirali” x 404-676 (centre 540.0). The “&” is at x 276-341,
  inside the field.
- It is still live text with its data-role.
- The film's wedding layers come from the card. The contact sheet shows the hung “&” in the open (0-9 s), in the wedding
  scene and in the close.

**W4 (could): per cents.**
- The concept now reads “±12%”, “2%” and “400%”. Nothing else in the concept changed: it equals the designer's text
  with the three spaces removed.

### Declined, or not for the finisher

**C11 (could, central): the mandala ring on the text. Not for the finisher.**
- This is engine work in `films/_engine`, which is shared and not mine to edit. The finding itself says nothing is
  needed from the designer.
- It still shows on the new contact sheet as a small ring on the outgoing names, in the frames sampled at 18 s (the
  Mehndi's names) and at 27 s (the Pithi's “&”).
- It is for the central film team.

**C12 (could): Gujarati heads for the Mehndi and the Garba. Declined.**
- The slate gives no Gujarati for these two words. Its risk 5 says “Mehndi and Garba stay in Latin until a native
  reader supplies the Gujarati (the deck has none)”, and the finisher may not add a script line.
- For the art director: commission મહેંદી and ગરબા through the culture reviewer. The cards would then set them as the
  Pithi's head is set, with “Mehndi” and “Garba” in Rasa 600 at 44 px underneath.

**C7's optional stitched rim: not taken.**
- Eight to ten radial stitches of 1.5 × 3 px around a 10 px disc are under a pixel on the phone (0.36), where they blur
  back into a ring.
- At full size they would add a new mark and a new stroke size to the slate's vocabulary of dots, lines and flat discs.
- The solid 2 px rim stays.

**C8's optional olive green: not taken.**
- The finding leaves this to the art director, and the green #2f6b35 is the slate's palette.

**C10's alternative wording (“invite you to celebrate”): not used.**
- It would replace the slate's line. W3's added line keeps the slate's line verbatim.

### Checks

**Renders**
- `render-design.cjs` with PDFs: 0 problems and 0 warnings on all five cards (`out/check.json`).
- Text zones (x / y / w / h, %): wedding 17/14/66/67, Pithi 21/19/59/57, Mehndi 21/25/59/41, Garba 20/21/61/50, Sneh
  Milan 21/19/59/57.
- The PDFs embed only Shrikhand and Rasa (Regular and Italic).

**What I looked at**
- `out/sheet.png`.
- `out/sheet-phone.png`, in colour and in greyscale (scratch `fin/phone-colour-grey.png`).
- The 300% tie crops on all five cards (`fin/ties-300pct-all.png`).
- The panel edges at 300% (`fin/edge-rosettes-2.png`).
- The changed type at 1:1 and 3× (`fin/crop-type-1.png`, `fin/cmp-sm-3x.png`).
- The Pithi's phone render in greyscale (`fin/cmp-pithi-phone-grey.png`).
- The scratch folder is `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S07/`.

**Measured ink** (`full.png` minus `art.png`):

| Card | Block | Names | Date |
|---|---|---|---|
| Pithi | y 406-1406 | 930-993 | 1074-1111 |
| Mehndi | y 555-1230 | 866-929 | 1010-1047 |
| Garba | y 483-1314 | 793-856 | 937-974 |
| Sneh Milan | y 404-1407 | 938-1001 | 1082-1119 |
| Wedding | y 303-1519 (unchanged) | 709-909 | 1149-1186 |

- Names and dates are inside y 600-1300 on every card.
- By ink, every function-card line except the Shrikhand titles is centred on x 539-541. The titles' ink centres are
  540.5-547 (પીઠી 547). Those come from the glyphs' own side bearings, and the titles are unchanged from the
  designer's cards.

**Film**: `make-film.cjs --contact-only` gives 63.0 s, 26 bars and no warnings.
- The cards export as layers: wedding 12 text layers, Mehndi 7, Pithi 10, Garba 9, Sneh Milan 11.
- Scenes:
  - open 0-9.2 s;
  - Mehndi 9.2-18.5 s;
  - Pithi 18.5-27.7 s;
  - Garba 27.7-36.9 s;
  - wedding 36.9-46.2 s;
  - Sneh Milan 46.2-55.4 s;
  - close 55.4-63 s.
- Frame 0 is the poster (names and date). The venue is on screen by 5 s.
- The Pithi's new invitation line arrives at 19 s, and the names follow at 20 s.
- On the Sneh Milan, “to celebrate” is in at 47 s and “Maulik & Nirali” at 48 s.
- The hung ampersand holds in the open and the close.
- The cloth stays whole and still in every frame.

### For the art director (slate points: please confirm or overrule)

1. **Names at 96 px (C1).** The slate's ladder (120 / 88 / 44 / 40) puts the function cards' names at 88 px, below the
   studio's 96 px floor for names in the film. The cards now use 96 px. The ladder is 120 / 96 / 88 / 44 / 40, with
   four sizes on any card.
2. **Pithi zari #7d5a12 (C3).** The slate's #c9a23f is 1.08:1 on its own turmeric, so the signature zari grid vanished
   on the Pithi. Please give the nod.
3. **Garba mirror discs in glass grey #cfd3d6 (C7).** The slate's paper-white read as pearls or rivets. Please
   confirm.
4. **The new ties (C5).** The 300% crop is at the scratch path above. Please look before release.
5. **The Pithi's names (W1).** The slate places Ganesh Sthapan, Mandap Muhurat and the Pithi at the Desai home, the
   bride's family's own rites. The faithful card would read “Join us to bless” over “Nirali” alone. That needs a slate
   change; the card now reads “Join us before the wedding of” / “Nirali & Maulik”.
6. **“Maulik & Nirali” on the Sneh Milan (W2).** This is the Trivedi family's card, so the groom comes first.
7. **“to celebrate” on the Sneh Milan (C10, W3).** It is a new line, with the slate's two lines kept verbatim. The art
   director and the culture reviewer should confirm.
8. **The parents' break (C9).** It now falls before the ampersand, not after it.
9. **Gujarati for the Mehndi and the Garba (C12, slate risk 5).** Commission મહેંદી and ગરબા through the culture
   reviewer.
10. **Film length (C2).** The slate's film block, with the default bars, ran 67.6 s, over the 65 s cap for a five-card
    suite. With `bars {"wedding": 4, "close": 2}` it is 63.0 s.

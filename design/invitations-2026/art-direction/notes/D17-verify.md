# D17 Two Inks: verification

## Round 1 (7 December 2026)

I verified this design independently of the designer, both reviewers and the finisher. I rendered both cards and both
film contact sheets again myself, judged them with fresh eyes and measured them on the renders. I changed nothing in
the design folder. The tools rewrote `out/` and the films' generated files. The re-render has the same byte sizes as
the finisher's 01:31 render, so the design is deterministic.

### Verdict

**Not yet: one should remains in the design. V1: paper pinholes touch the knocked-out type on both cards. The fix is a keep-out in
`TI.riso` plus one line per card. I built and measured it in scratch, and once it is in, the design ships.**

- No must remains in the design.
- Every reviewer finding marked fixed is in the source and in the render, and each fix is right.
- Every decline holds.
- C2 (the zoom inside the engine's `fade`) is a must of the shared film engine, not of this design. It is handed on to
  the central film pass, and nothing in the design folder can fix it. The staged engine in `films-next/` already draws
  `fade` without the zoom (see "The staged engine").
- One more should is central (V2): when `films-next/` is promoted, C12's `bars` must go in the same step.

V1 is new. It is a side effect of C1's fix, which is right in itself: the voids are now 2–7 px clumps instead of single
pixels, so the few that land beside a letter now read as marks. On the wedding card's hero, at phone width, the lens
date reads "November. 2027.".

### What I ran and looked at

- **Cards.** `render-design.cjs designs/17-two-inks` (with PDFs): **0 problems**, 4 warnings.
  - All four warnings are text-box overlaps from Anek's tall line boxes. Checked as ink: names to invite 82 px, time
    to venue 15 px, SAVE THE DATE to "Saturday" 23 px, "Lucknow" to "Invitation to follow" 22 px.
  - Every text element reports `fontLoaded: true`. Nothing is clipped, nothing Devanagari is tracked, and every
    Devanagari run carries its `lang`.
- **Films.**
  - `make-film.cjs … --contact-only`: 29.667 s (open 3 bars, wedding 3, close 2, at 72 bpm), `"warnings": []`.
  - `--cut save-the-date --contact-only`: 16.333 s (open 2, close 2), `"warnings": []`.
  - A read-only replay of the staged `films-next/make-film.cjs` timing for D17: its own `planFilm`, with the staged
    engine's `planScene`, `readingOrder` and `inkBox`, on the layers the live make-film exported. I did not run the
    staged make-film, because it writes to `films-next/`.
- **Website pack.** I built D17's pack alone into scratch with `tools/make-site-pack.cjs`, then ran
  `npm run templates:import -- <pack> --dry-run`: **1 added, 0 skipped with errors, 0 imported with warnings**.
- **Proof fonts.** `pdffonts` on both proofs lists Anek Devanagari only. It is embedded as Type 3, as Chromium embeds
  variable Google fonts. No glyph fell back to another face.
- **Looked at:**
  - `out/sheet.png`, `out/sheet-phone.png`, both `.art.png` and both contact sheets;
  - the lens date at 2× and 3×, and its phone render at 5×;
  - the save-the-date names at 2×, and their phone render at 2.7×;
  - the solids at 1:1, and the phone render at 1.8×;
  - the lockup at 2× and both Kabir lines at 1.6×;
  - the wedding's lower block at 1:1 and the rule's join at 6×;
  - the four lens tips at 6×;
  - the paper fibres beside आखर and पढ़े at 4×.
- **Measured on the renders:**
  - every line against `slate.json`, with code points for the Devanagari, and the weekday;
  - ink rows and gaps;
  - the lens date's clearance to the lens edge, and the save-the-date names' clearance inside their discs;
  - the craft reviewer's own `pins.cjs` and `radial.cjs`;
  - bare-paper voids near type (`voids.cjs`) and paper flecks near type (`flecks.cjs`).
- **Scratch:** `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D17/v/`.
  It holds the crops `m1`–`m9`, the scripts, the site pack, and `proto/`, the tested V1 fix.

### The reviewers' findings, checked in the source and in the render

| id | sev | finisher | verified |
|---|---|---|---|
| C1 | must | fixed | **Yes.** `TI.riso` is as recorded: fine noise 0.09 with 2 octaves, step 0.78–0.82, coupling 0.8, `TI.SHUT`, tooth. The reviewer's `pins.cjs` on my renders: bare paper 0.13 / 0.21 / 0.12% on the wedding (vermilion, indigo, lens) and 0.16 / 0.09 / 0.08% on the save-the-date; half-lifted 0.12–0.22%; single-pixel clumps 13–26%; median clump 3–5 px. The same ink is within 0.12 points on both cards. At 1:1 the solids read as riso ink: a soft mottle and a few irregular voids. At phone width they read as a light speckle, not a starfield. The plum lens now matches the plum type. Every target is met; V1 is the one side effect. |
| C2 | must (central) | declined here, for the central film pass | **The reason holds.** `films/_engine/invite.js` line 402 still draws the incoming frame at `lerp(1.04, 1, e)`. The slate fixes `fade`, and no `design.json` field reaches the zoom. The two fades now fall at 9.1–10.0 s and 19.1–20.0 s. It stays a must for the master film until the staged engine, whose `fade` has no zoom, is promoted: see "The staged engine" and "Central steps". |
| C3 | should | fixed | **Yes.** "Lucknow" top 1598 (ink 1601–1631) sits over "Invitation to follow" (ink 1654–1684), 22 px apart, as a two-line foot. The date unit stands alone, with 327 px of air under it. |
| C4 | should | fixed | **Yes.** SAVE THE DATE top 956, ink 960–989. It is 44 px under the indigo disc's lowest point (y 916; printed 917) and 23 px over "Saturday" (1013). |
| C5 | should | fixed; 40 px tier declined | **Yes, and the decline holds.** The discs are at (436, 700) and (694, 780). Ink rows: names 1134–1216, with 82 px clear above (the indigo's lowest ink is at 1051) and 82 px below; families 1390–1526; time from 1601. The details gap is 74 px (3.9%). The reviewer offered the 40 px tier only "if the size ladder may change". The slate fixes 200/120/56/44 and forbids resizing the lens words without re-fitting them. |
| C6 | should | resolved by option (a) | **The reason holds.** `textZone` {8, 56, 84, 41} starts 24 px under the indigo's lowest ink and is clear, so `event` is honest on this art. Option (b) changes the signature geometry and the size ladder, which is the art director's call. `make-site-pack.cjs` line 75 always makes the wedding card the main scene, so leading with the save-the-date is a central step (below). |
| C7 | could | applied | **Yes.** `radial.cjs` on my renders, centre to rim in L*: wedding vermilion 53.95 → 53.63, indigo 31.76 → 31.48; save-the-date vermilion 52.95 → 53.73, indigo 31.03 → 31.61. All are within 1 L*. There is no dome and no streak in the lens. |
| C8 | could | applied | **Yes.** शुभ विवाह is Bold 700, and 700 is in the font request; "Wedding" stays SemiBold. At 2× the ु under श stays clear of भ. |
| C9 | could | applied | **Yes.** The names are SemiBold 600 (in the request), with `left: 4px` and no word spacing. The S is 25.4 px inside the vermilion edge and the n 29.3 px inside the printed indigo edge; the floor is 24 px. |
| C10 | could | applied | **Yes.** The left column sets flush right to x 492 and the right column flush left from x 588. The block's ink runs x 208–937, and the columns read down, not across. |
| C11 | could | declined | **The reason holds.** "invite you to their wedding" is the slate's line, and the culture review declines the change on the words. |
| C12 | could | applied | **Yes.** `"bars": {"wedding": 3}` gives 29.667 s, inside brief §6.3's 20–30 s. The wedding scene holds its finished card from about 13 s to 19 s. |

**The culture review** has no findings. I re-checked its claims (below) and agree with them.

**The finisher's departures from the slate's craft text** are all reasoned, and none touches a fact or a script line. I
accept them:
- the stipple recipe;
- the 20 px lift of the wedding pair;
- the parents' columns;
- two weights (Bold for शुभ विवाह, SemiBold for the save-the-date names);
- `bars`.

### Independent hunt for musts: none found

- **Facts.** Every line on both cards equals the slate, compared in code:
  - the names and both parents' lines, with the slate's line breaks;
  - "Ceremony at 6:30 pm · Dinner to follow" and "Neelkamal Lawns, Lucknow";
  - "Lucknow", "Invitation to follow" and SAVE THE DATE.

  20 November 2027 is a Saturday (computed). It falls after Chaturmas (which ends 9–10 November) and before Advent
  (from 28 November), as `calendar-2027.md` records. D’Souza takes U+2019.
- **Script lines.** शुभ विवाह and Kabir's line (on both cards) equal `script_lines` code point for code point:
  0936 0941 092D 0020 0935 093F 0935 093E 0939, and 0922 093E 0908 … 0939 094B 092F 0020 0965.
  - पढ़े is U+0922 U+093C.
  - The line ends in a space and ॥ U+0965.
  - There is no other non-Latin text. The second शुभ विवाह in `wedding.html` is in a CSS comment.
- **Shaping and fonts.** At 1.6–2× every conjunct and mark is well formed: शु, वि, वा, प्र, ढ़े with its nukta, पं, डि, हो and ॥.
  There is no dotted circle. Anek Devanagari is the only face loaded and the only one embedded in the proofs. Every
  Devanagari run has `lang="hi"`, no tracking, and line-height 1.5 or 1.55.
- **Paper flecks beside type.** Twenty flecks sit within 24 px of type on the wedding card and ten on the
  save-the-date. All are 1–6 px and 8–22 L* darker than the paper, while the type is L* 26–30. The two nearest the
  Devanagari (inside आखर on the save-the-date, beside पढ़े's े on the wedding) are faint grey fibres at 4×. They read
  as paper, not as an anusvara or a nukta.
- **Phone legibility.** Every line is 44 px or more; the "20" is 200 px and the names 120 px. Every indigo and plum
  line reads at 7.7:1 or more (the worst is the paper date on the plum lens, 7.73:1). Two lines are lower, and both
  are large text: शुभ विवाह in vermilion is 3.65:1 at 56 px Bold, and the save-the-date's knocked-out names are 3.45:1
  at worst, at 120 px. Both cards read at 390 px.
- **Nothing is cut off.** No text comes within 143 px of a side, and the discs keep 108 px or more.
- **Art.** Both `.art.png` files are complete, calm pieces: two discs and an empty plum lens on paper, with a clear
  field below. On both cards the lens tips meet cleanly at 6×.
- **One hand.** Both cards share one family, one size ladder (200/120/56/44), one paper (`TI.paper(17)`), one ink
  recipe, one plate offset and one axis.
- **Culture.**
  - There is no invocation, and nothing faith-bound is drawn.
  - Kabir's second line stands alone and ends in ॥.
  - Vermilion belongs to the bride's Hindu family and indigo to the groom's Catholic family.
  - One honorific system is used throughout.

  Nothing would read wrongly to a Hindu family in Lucknow or a Mangalorean Catholic family.
- **AI look.** None. The art is two exact circles, a lens computed from them, flat inks with a fixed plate offset, and
  live type. Nothing decorates the overlap.

### V1 · should · both cards · pinholes touching the knocked-out type

**Where.**
- The wedding card's lens date: paper knocked out of plum.
- The save-the-date's names: paper knocked out of vermilion, plum and indigo.

**Problem.** The riso voids are bare paper, the same colour as the knocked-out type, and some land against the
letters' edges. I measured them with `voids.cjs`: voids of 3 px or more within 22 L* of the paper, against the text ink
of `full.png` minus `art.png`.

- **Wedding.** Eleven voids lie within 16 px of the date, five of them within 4 px. See `m9-nov.png`, top, at 3×, and
  `m1-lens.png`, right, at phone width.
  - A 4 × 3 px void sits on the baseline at the foot of the r of "November" (659, 874).
  - A 4 × 5 px void sits just after the 7 of "2027" (626, 917).
  - Both read as full stops, so at phone width the hero date reads "November. 2027.".
  - Others touch the N's foot (484, 875), the baseline under the v (559, 873) and the "2" of "20" (493, 804).
- **Save-the-date.** Ten voids lie within 10 px of the names, seven of them within 4.4 px. At 2× the names look
  chipped and spattered (`m2-stdnames.png`).
  - Three touch the S: at its top left (149, 636; 6 × 5 px), on its lower bowl (205, 669) and at its foot (171, 702).
  - Two touch the r and the u (328, 639; 347, 650).
  - One sits in the "&" (549, 658) and one just under it (569, 704).
- **Why it is a should.** A printer retouches exactly this on a proof, and this design draws its voids digitally, so it
  can keep them off the type. C1's fix made each void 2–7 px across (right in itself), so a void beside a letter is
  now the size of a full stop at 44 px.

**Fix.** Add a keep-out to `TI.riso`. Inside boxes padded 12 px around the knocked-out type it closes the pinholes
only; the density mottle and the tooth stay.

1. **`assets/twoinks.js`.**
   - Change the signature to `TI.riso = (id, seed, shut = 0, keep = [])`.
   - When `keep` is not empty, name the pins table's result `pins0`, then add, in this order:
     - one `<feFlood x y width height flood-color="#000" flood-opacity="1" result="k{i}"/>` per box;
     - a `<feMerge result="keep">` of those floods;
     - `<feComposite in="pins0" in2="keep" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="pins"/>`.
   - Give `TI.discLayer(p, c, ink, seed, reg, keep = [])` and `TI.lensLayer(p, A, B, ink, seed, keep = [])` a `keep`
     argument, pass it on to `TI.riso`, and document it in the header comment.
2. **`wedding.html`.** Pass the four date lines' ink boxes, padded 12 px:
   `TI.lensLayer('l', V, I, TI.INK.plum, 31, [[482, 622, 195, 61], [466, 675, 224, 158], [472, 831, 217, 54], [524, 884, 111, 54]])`.
3. **`save-the-date.html`.** Add `const KEEP = [[138, 607, 805, 108]]` (the names' ink box, padded 12 px) and pass it
   to all three layers: vermilion, indigo and lens.
4. If the type or the discs ever move, re-measure the boxes from the ink rows.

**Tested in scratch.** I rendered `proto/` with `render-card.cjs`:
- 0 problems.
- The nearest void to any type is now 15.8 px on the wedding and 21.7 px on the save-the-date.
- Only the voids change: 401 and 735 bytes differ from the current renders, so no box shows. `m9-nov.png`, bottom,
  shows the clean date.
- `pins.cjs` stays inside C1's targets: lens bare paper 0.07% and 0.06%, and every ink's median clump 3–6 px.

After the change, re-render, re-run both contact sheets, and record the fix in `D17-fixes.md`.

### The film (brief §6.3–6.5)

**Sizes (§6.4), on every card.**

| element | wedding | save-the-date |
|---|---|---|
| date | words 44 px, "20" 200 px | words 56 px, "20" 200 px |
| time, venue and foot (Latin) | 44 px | 44 px ("Lucknow", "Invitation to follow") |
| Devanagari | 56 px (lockup), 44 px (Kabir) | 44 px (Kabir) |
| names | 120 px | 120 px |
| rule | 3 px | none |

**Safe areas.**
- All text runs x 150–937, inside x 72–1008.
- Vertically it runs y 178–1689 on the wedding and 195–1684 on the save-the-date, inside y 144–1700.
- Names and date sit inside y 600–1300 on both cards: wedding names 1134–1216 and date 634–925; save-the-date names
  619–702 and date 1013–1273.

**Film block.** It is the slate's, plus C12's `bars`, and make-film prints no warnings:
- khamaj-bansuri in G, seed 143;
- `fade`, `arch` null;
- particles `none` on open, wedding, save-the-date and close;
- vignette 0, parallax 0, shimmer 0, grain 0.015;
- `bars` {wedding: 3}.

**Main contact sheet.**
- Frame 0 is the poster: the names and the lens date.
- By 5 s the lockup and Kabir (each line whole), the rule, the invite line, the families, the time and the venue have
  arrived.
- The wedding scene opens on the discs alone at 10 s and rebuilds the card by 13 s.
- The close brings the names in with one wipe at 21 s and holds the names, the date and "invite you to their wedding"
  to the end, on a held frame.

**Save-the-date cut.**
- Frame 0 is the pair with the names, and the date.
- Kabir, SAVE THE DATE, "Lucknow" and the foot line arrive in turn.
- The close holds the whole card.

On both sheets nothing is cut off, and there are no particles and no glow.

**Engine hooks.** `#vermilion`, `#indigo` and `#lens` are top-level `.layer` SVGs on both cards. They export as
`L1-vermilion`, `L2-indigo` and `L3-lens`, and the date is `.tx` with role `date`. The designer's notes list them (§5).

### The staged engine (`films-next/`)

I replayed D17's timing on the staged make-film, read-only (above). Three things change for D17 when it is promoted.

- **C2 goes away.** `films-next/_engine/invite.js` (`transition`, line 537) draws `fade` as a plain cross-fade, with the
  incoming card at zoom 1, and every layer stays locked to the card. The two discs stay in register through both fades.
- **V2 · should · central · the C12 bars no longer fit.** The staged open is the poster alone (the names, the lens date
  and the venue line; nothing arrives in it) and defaults to 2 bars, so the wedding scene is now where the details are
  read. With `"bars": {"wedding": 3}` the staged make-film warns: "wedding: 3 bars leave 5.89 s of still, complete
  text, 2.11 s short of its 8.0 s hold (bars set in design.json)".
  - Fix: delete `"bars"` from the film block, in the same step that promotes `films-next/`. Replayed without it: open 2
    bars (poster 5.77 s), wedding 4 (9.22 s of still, complete text), close 2 (7.82 s of still); 29.67 s; no warnings.
  - Do not apply it before the promotion. On the live engine the open is 3 bars and builds the whole card, and without
    `bars` the film runs 33 s (C12).
- **The cut's length (VP9 · could · central).** The staged make-film warns that the save-the-date cut runs 16.3 s, over
  brief 6.3's 10–15 s. At 72 bpm, the 2-bar floors of the open and the close plus the 3 s ring-out make 16.33 s the
  shortest cut the engine can make, so nothing in the design can bring it in: only a faster tempo or a shorter floor in
  the engine. The craft review accepted it (13.3 s of music). It is VP9 in `engine-verify-picture.md`.

### design.json

It is complete for the website pack and for the film:
- **Design fields.** slug, title, kind, concept, style MODERN, traditions, region, fonts and palette are all present.
- **Cards.** Both cards carry function, headline and a full `site` block: lettering, emphasis, align, backdrop,
  palette (ink, soft, accent, accent2) and textZone.
- **Film block.** As above.
- **Credits.** `credits: []`, which is right for a design with no museum art.

The site pack's dry run passes (above). Both text zones are clear of the discs: the wedding's starts at y 1075 (the
indigo's lowest ink is at 1051), and the save-the-date's at y 941 (its disc ends at 916).

### Central steps (handed on; they do not hold the cards)

1. **C2, the film engine: a must for the master film.**
   - Promote `films-next/`. Its `fade` is a plain cross-fade, which removes C2. Render D17's master only on the
     promoted engine: on the live one, both fades double the discs' rims.
   - In the same step, delete `"bars"` from D17's film block (V2).
   - Check the master at 100% through both fades (about 5.8–6.7 s and 19.1–20.0 s on the staged plan): no frame may
     show a doubled rim.
   - The committed disc slide must start from a single, still pair.
2. **C6, the site pack.** `make-site-pack.cjs` line 75 always takes the wedding card as the main scene.
   - To lead D17's pack with the names-led save-the-date (C6 option (a)), add a design-level option, for example
     `"site_main": "save-the-date"` read at line 75, or set it by hand in the pack.
   - Otherwise the wedding template stays event-led, and the couple's names are its second line.
3. **Canva** (from the designer's handover).
   - Confirm Anek Devanagari in Canva's font menu; the slate's fallback is Mukta.
   - Add a space after each "·" by hand.
4. **VP9, the cut's length (could).** Only a faster tempo or a shorter floor in the engine brings D17's cut under
   15 s (see "The staged engine").

## Round 2 (7 December 2026)

I verified the finisher's round 2 (V1, the keep-out) and re-checked every earlier finding, independently of the
finisher. I rendered both cards and both film contact sheets again myself, looked with fresh eyes and measured on the
renders. I changed nothing in the design folder. The tools rewrote `out/` and the films' generated files, and all
eleven outputs (PNG and JSON) are byte-identical to the finisher's 02:07 render.

### Verdict

**Not yet: one should remains in the design. V3: on the wedding card the indigo disc reads as a starfield at phone
width. The fix is one seed in `wedding.html` (73 → 17). I built and measured it in scratch, and once it is in, the
design ships.**

- No must remains in the design.
- V1 is fixed, and the fix is right: no void touches the knocked-out type on either card, and no keep box shows.
- Every earlier fix still holds, and every decline still holds, V2's deferral included.
- C2 stays a must of the shared film engine, not of this design. V2, C6-site and VP9 stay central (see "Central
  steps").

V3 is new in these notes but not in the design: seed 73 came in with round 1's C7 fix. In round 1 I called the solids
at phone width "a light speckle, not a starfield". That holds for three of the four discs, not for the wedding's
indigo. C1's targets (bare paper, clump size) passed, and I did not measure what the eye sees at 390 px. This round I
did.

### What I ran and looked at

- **Cards.** `render-design.cjs designs/17-two-inks` (with PDFs): **0 problems**, 4 warnings, the same text-box
  overlaps as before. As ink: names to invite 82 px, time to venue 15 px, SAVE THE DATE to "Saturday" 23 px, "Lucknow"
  to "Invitation to follow" 22 px. `pdffonts` lists Anek Devanagari only, as Type 3.
- **Films.**
  - `make-film.cjs … --contact-only`: 29.667 s (open 3 bars, wedding 3, close 2, at 72 bpm), `"warnings": []`.
  - `--cut save-the-date --contact-only`: 16.333 s (open 2, close 2), `"warnings": []`.
  - The staged `films-next/` timing, replayed read-only as in round 1.
- **Website pack.** D17's pack rebuilt into scratch, then `npm run templates:import -- <pack> --dry-run`: **1 added,
  0 updated, 0 skipped with errors, 0 imported with warnings**.
- **Looked at:**
  - `out/sheet.png`, `out/sheet-phone.png`, both `.art.png` and both contact sheets;
  - the lens date at 2× and at phone width, enlarged (`a1`), and the save-the-date names the same way (`a2`);
  - the lockup and both Kabir lines at 2× and 1.6× (`a3`), and the paper flecks beside the Devanagari at 4× (`a4`);
  - the wedding's text-free art at 1:1 (`a5`), which the website uses;
  - both cards' indigo at phone width (`a6`), and the wedding's indigo with seeds 73, 32 and 17 at phone width (`a7`).
- **Measured:**
  - every line against the slate, in code (`words.cjs`);
  - `voids.cjs`, the craft reviewer's `pins.cjs` and `radial.cjs`, and `flecks.cjs`;
  - new this round, `phonespecks.cjs`: the paper specks a phone shows. The art is resized to 390 px, and a speck is a
    spot more than 8 L* lighter than its ink's median, counted per 10,000 phone px²; "strong" means more than 20 L*;
  - a sweep of 51 indigo seeds for the wedding, under one render slot.
- **Scratch:** `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D17/v2/`.
  It holds the crops `a1`–`a7`, the scripts, the site pack, `sweep/` and `proto/`, the tested V3 fix.

### The findings, re-checked in the source and in the render

| id | sev | finisher | verified |
|---|---|---|---|
| V1 | should | fixed | **Yes** (below). |
| V2 | should (central) | not applied now, by the finding's own terms | **The reason holds.** The live engine is unchanged, so `bars` stays until `films-next/` is promoted. The staged replay still warns with it ("wedding: 3 bars leave 5.89 s of still, complete text, 2.11 s short of its 8.0 s hold") and gives 29.67 s and no warnings without it. |
| C1 | must | fixed | **Holds, except for V3.** `pins.cjs`: wedding vermilion 0.13% bare (median clump 3 px, 26% single), indigo 0.21% (4 px, 20%), lens 0.05% (4 px, 11%); save-the-date 0.14, 0.07 and 0.06%. Every target is met. |
| C2 | must (central) | declined here | **The reason holds.** `films/_engine/invite.js` line 402 is still `const z = lerp(1.04, 1, e);`. `films-next/` changed at 02:15 but is not promoted; its `transition` (line 542, the `fade` branch at 544) is a plain cross-fade at zoom 1. |
| C3 | should | fixed | **Holds.** "Lucknow" ink 1601–1631 over "Invitation to follow" 1654–1684. |
| C4 | should | fixed | **Holds.** SAVE THE DATE ink 960–989: 43 px under the printed disc (917) and 23 px over "Saturday". |
| C5 | should | fixed; 40 px tier declined | **Holds.** Names 1134–1216, with 82 px clear above and below; details gap 74 px. |
| C6 | should | option (a) | **Holds.** The wedding's `textZone` starts 24 px under the indigo's lowest ink. |
| C6-site | should (central) | declined here | **The reason holds.** `make-site-pack.cjs` line 75 is unchanged, and leaving out a key that no tool reads is right. |
| C7 | could | applied | **Holds.** Inner third minus outer third: wedding vermilion +0.49 and indigo +0.22 L*; save-the-date vermilion −0.32 and indigo −0.57. |
| C8–C10, C12 | could | applied | **Hold**, in the source and in the render. |
| C11 | could | declined | **The reason holds.** |
| VP9 | could (central) | declined here | **The reason holds.** The cut runs 16.333 s, the engine's floor at 72 bpm. |

### V1, checked

- **Source.** `TI.riso(id, seed, shut = 0, keep = [])` draws the keep boxes as `feFlood`s, merges them into `keep` and
  adds that to the pin mask with `feComposite … arithmetic k2=1 k3=1`, as the finding asked. `discLayer` and
  `lensLayer` pass `keep` on. The wedding passes its four boxes to the lens only; the save-the-date passes its one box
  to all three layers.
- **The 24 px line ends.** The finisher's departure from my 12 px is right. It closes the two voids that read as
  punctuation at phone width ("Saturday ·" at (685, 660) and "· November" at (468, 860)), and nothing outside the
  boxes changes.
- **Voids near type** (`voids.cjs`). On the wedding the nearest voids of 3 px or more are 25.2 px (4 × 4) and 27.0 px
  (3 × 2) from the date, where eleven lay within 16 px. On the save-the-date the nearest are 21.7 and 27.3 px from the
  names.
- **No box shows.** In `a5` the lens reads as a well-inked solid, with no rectangle or band, and voids remain near its
  rim. `a1` and `a2` are clean: "Saturday 20 November 2027" with no stops, and "Shruti & Melvin" with no chips.
- **Film.** The exported `L3-lens` is solid plum (alpha 255) at all five former void points.

### Independent hunt for musts: none found

- **Facts.** All 13 lines on the two cards equal the slate, compared in code. 20 November 2027 is a Saturday. The only
  non-ASCII characters in the source are · (U+00B7), ’ (U+2019, in D’Souza) and – (U+2013, in comments).
- **Script lines.** शुभ विवाह is 0936 0941 092D 0020 0935 093F 0935 093E 0939. Kabir's line ends in 0020 0965, and
  पढ़े is U+0922 U+093C. The only other Devanagari in the source is in a CSS comment.
- **Shaping and fonts.** Every conjunct and mark is right at 2× and 1.6×, with no dotted circle. Anek Devanagari is the
  only face.
- **Paper flecks beside the Devanagari** are faint grey (L* about 72–83, against the type's 26–55) and read as paper at
  4×: beside पढ़े on the wedding (590, 300; 6 × 4 px), and inside आखर (340, 224; 2 × 2 px) and at (758, 241) on the
  save-the-date. None reads as a mark.
- **Contrast.** Every line is 7.73:1 or more, except two large lines: शुभ विवाह in vermilion, 3.65:1 at 56 px Bold, and
  the knocked-out names, 3.45:1 at worst at 120 px.
- **The rest.** Nothing is cut off, both `.art.png` files are complete, and the two cards are one hand. The culture
  and AI-look checks stand as in round 1: only voids moved this round.

### V3 · should · wedding · the indigo disc reads as a starfield at phone width

**Where.** The wedding card's indigo disc, outside the lens: `wedding.html` line 60,
`TI.discLayer('i', I, TI.INK.indigo, 73, TI.REG)`. It shows on `wedding.phone.png` and `sheet-phone.png`, and in the
art the website and the film use (`wedding.art.png`, `L2-indigo`).

**Problem.** At 390 px the disc is strewn with bright paper specks. It is the busiest solid on the two cards.
`TI.SHUT` closes the indigo harder than the vermilion (0.02 against 0.01) so that the dark plate prints quieter; this
seed makes it print louder, and the two cards' indigo no longer looks like one ink.

| card · ink | specks per 10k phone px² | strong | bare paper (full size) | clumps per 1,000 px |
|---|---|---|---|---|
| wedding · indigo (seed 73) | **35.7** | **23.3** | 0.21% | 0.37 |
| wedding · vermilion | 21.0 | 7.3 | 0.13% | 0.29 |
| save-the-date · indigo | 14.5 | 9.0 | 0.07% | 0.16 |
| save-the-date · vermilion | 17.3 | 7.6 | 0.14% | 0.24 |

- The disc carries 1.7× the specks of its own card's vermilion and 2.5× those of the save-the-date's indigo, and more
  than 2.5× the strong specks of any other solid.
- Of the 51 seeds I swept for this disc, 73 ties with 103 as the most speckled; the median seed gives 22.4.
- It is a should, not a must: every speck is true to riso, and the card still reads. A printer would still pull this
  sheet and run it again.

**Fix (tested).** In `wedding.html`:
1. Line 60: `document.getElementById('indigo').innerHTML = TI.discLayer('i', I, TI.INK.indigo, 17, TI.REG);`
2. Line 59, extend the comment: `// seeds: one ink recipe, the seeds chosen so that no disc is lighter at its centre
   than at its rim (within 1 L*) and no indigo speckles more at phone width than its card's vermilion (V3)`.

Nothing else changes: not `twoinks.js`, not the save-the-date, not the keep boxes.

**Tested in scratch** (`proto/`, rendered with `render-card.cjs`):
- 0 problems, the same two warnings.
- 106,202 px change, all in the indigo disc and along its edge. None is inside the lens, in the vermilion or on the
  type, and the voids near the date are the same.
- Phone: 19.1 specks per 10k (strong 9.1), just under the vermilion's 21.0, as `TI.SHUT` intends.
- C1: bare paper 0.06% (half-lifted 0.14%), 0.16 clumps per 1,000 px, median clump 3 px, 27% single. The indigo now
  measures the same on both cards (0.06 and 0.07% bare, 0.16 and 0.16 clumps), where it was 0.21 and 0.07%.
- C7: inner third minus outer third +0.38 L* (now +0.22). Centre to rim by fifths: 31.65, 30.95, 30.62, 31.37, 31.18
  (range 1.03). By sector the range is 1.14 L*, against 1.68 now, so the disc is more even, not less.
- In `a7`, at phone width, seed 17 reads as a well-inked solid with a light, even speckle, like the save-the-date's
  indigo.

**Why 17.** Only seeds that keep C1's targets and C7's 1 L* were candidates.
- Seed 10 also gives 19.1 (strong 9.1), with bare paper 0.11%, median clump 4 px, 33% single and C7 −0.68. It is an
  acceptable alternative.
- Seed 32 has the fewest specks of the candidates (18.3), but it is patchy: 3.06 L* between sectors.
- The seeds with fewer specks fail C7 (18: −1.48; 29: −1.12; 5: +3.04) or C1 (7: 46% single-pixel clumps, median
  2 px).

After the change: re-render with PDFs, re-run both contact sheets (the main film's `L2-indigo` changes), and record
the fix in `D17-fixes.md`. The site pack is built centrally from `out/`, so it takes the new art from there.

### The film, sizes and design.json

- **Sizes (§6.4)** are as in round 1: every line 44 px or more, the names 120 px, the "20" 200 px and the rule 3 px.
- **Safe areas.**
  - Wedding: text runs x 160–937 and y 178–1689; names 1134–1216, date 634–925.
  - Save-the-date: x 150–931 and y 195–1684; names 619–702, date 1013–1273.
  - Names and date sit inside y 600–1300 on both cards.
- **Main sheet.** Frame 0 is the poster, and the card is built by 5 s. The wedding scene rebuilds the card from the
  discs at 10 s, and the close holds the names, the date and the invite line.
- **Cut.** Frame 0 is the names and the date. The rest arrives in turn, and the close holds the whole card.
- On both sheets nothing is cut off, and there are no particles and no glow.
- **Hooks.** `L1-vermilion` (x 116–755, y 380–1019), `L2-indigo` (x 425–964, y 511–1050) and `L3-lens` (x 424–755,
  y 510–1002) export as before.
- **design.json** is unchanged since round 1 and complete:
  - the design fields;
  - both cards' `site` blocks;
  - the film block: khamaj-bansuri in G, seed 143, `fade`, particles `none`, grain 0.015, `bars` {wedding: 3};
  - `credits: []`.

### Central steps (as in round 1; they do not hold the cards)

1. **C2, the film engine: a must for the master film.**
   - Promote `films-next/`: its `transition` (line 542) draws `fade` as a plain cross-fade. Render D17's master only
     on the promoted engine.
   - In the same step, delete `"bars"` from D17's film block (V2).
   - Check both fades at 100% (about 5.8–6.7 s and 19.1–20.0 s on the staged plan): no frame may show a doubled rim.
   - Start the disc slide from a single, still pair.
2. **C6-site.** `make-site-pack.cjs` line 75 always leads with the wedding card.
   - To lead D17's pack with the names-led save-the-date, add a design-level option read there, or set it by hand.
   - Otherwise the wedding template stays event-led.
3. **Canva.**
   - Confirm Anek Devanagari in Canva's font menu; the slate's fallback is Mukta.
   - Add a space after each "·" by hand.
4. **VP9 (could).** Only a faster tempo or a shorter floor in the engine brings the cut under 15 s.

## Round 3 (7 December 2026)

I verified the finisher's round 3 (V3, the indigo seed) and re-checked every earlier finding, independently of the
finisher. I rendered both cards and both film contact sheets again myself, looked with fresh eyes and measured on the
renders. I changed nothing in the design folder. The tools rewrote `out/` and the films' generated files, and all
eleven outputs (PNG and JSON) are byte-identical to the finisher's 03:01 render.

### Verdict

**Ships. No must and no should remains in the design.**

- V3 is fixed, and the fix is right. At phone width the wedding's indigo now speckles less than its own card's
  vermilion, and it measures like the save-the-date's indigo.
- Every earlier fix still holds, in the source and in the render, and every decline still holds.
- My independent hunt found nothing new at any severity.
- Four items stay central, as in rounds 1 and 2. None of them holds the cards, and nothing in the design folder can
  close them (see "Central steps"):
  - C2, a must for the master film, in the shared engine;
  - V2 and C6-site, shoulds;
  - VP9, a could.
- The master film must be rendered only on the promoted `films-next/` engine, with `bars` deleted in the same step.

### What I ran and looked at

- **Cards.** `render-design.cjs designs/17-two-inks` (with PDFs): **0 problems** and the same 4 warnings as before.
  - The warnings are the text-box overlaps from Anek's tall line boxes. As ink the gaps are unchanged: names to invite
    82 px, time to venue 15 px, SAVE THE DATE to "Saturday" 23 px, "Lucknow" to "Invitation to follow" 22 px.
  - `pdffonts` lists Anek Devanagari only, as Type 3, on both proofs.
- **What changed since round 2.**
  - The save-the-date's `full`, `art` and `phone` renders and both `qa.json` files are byte-identical to round 2's.
  - On the wedding, 106,202 px changed, all inside the indigo disc's box (x 425–964, y 511–1050). 104,132 are in the
    indigo outside the lens, its rim included. 2,070 are in the lens's anti-aliased edge, where the indigo shows under
    it.
  - No pixel changed in the lens's interior, the vermilion, the paper or the type.
- **Films.**
  - `make-film.cjs … --contact-only`: 29.667 s (open 3 bars, wedding 3, close 2, at 72 bpm), `"warnings": []`.
  - `--cut save-the-date --contact-only`: 16.333 s (open 2, close 2), `"warnings": []`.
  - The read-only replay of the staged `films-next/` timing prints the same as in round 2, line for line.
- **Website pack.** D17's pack rebuilt into scratch with `make-site-pack.cjs`, then
  `npm run templates:import -- <pack> --dry-run`: **1 added, 0 updated, 0 skipped with errors, 0 imported with
  warnings**.
- **Looked at:**
  - `out/sheet.png`, `out/sheet-phone.png` and both contact sheets;
  - both `.art.png` side by side (`b3`);
  - the wedding's discs on the phone render at 2.4×, beside the indigo at 1:1 (`b1`);
  - the lockup at 2× and both Kabir lines at 1.6× (`b2`).
- **Measured:**
  - every line against the slate in code, with code points and the weekday (`facts.cjs`);
  - `phonespecks.cjs` and `voids.cjs` (rounds 1 and 2), and the craft reviewer's `pins.cjs` and `radial.cjs`;
  - new this round: the lens's lightness inside and outside the V1 keep boxes (`lensbox.cjs`); pinholes that bite the
    discs' outer rims (`rim.cjs`); the ink of every text element, on the film's own text crops (`tcrops.cjs`); the
    film's exported layers composited and compared with the art (`layercheck.cjs`).
- **Scratch:** `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D17/v3/`.
  It holds the crops `b1`–`b3`, the scripts, the logs and the site pack.

### The findings, re-checked in the source and in the render

| id | sev | finisher | verified |
|---|---|---|---|
| V3 | should | fixed | **Yes** (below). |
| V1 | should | fixed in round 2 | **Holds.** No void of 3 px or more lies within 21 px of knocked-out type: the nearest are 25.2 and 27.0 px from the date, and 21.7 and 27.3 px from the names. No box shows: across the boxes' top edges the lens steps by 0.4–0.8 L*, inside its own mottle (28.3–30.0 L* down its length). |
| V2 | should (central) | not applied now, by the finding's own terms | **The reason holds.** The live engine is unchanged since 6 December (17:56), and `films-next/` since 02:15, still unpromoted. The staged replay still warns with `bars` ("wedding: 3 bars leave 5.89 s of still, complete text, 2.11 s short of its 8.0 s hold") and gives 29.67 s and no warnings without it. |
| C1 | must | fixed | **Holds on all six inks.** `pins.cjs`: wedding vermilion 0.13% bare (median clump 3 px, 26% single), indigo 0.06% (3 px, 27%), lens 0.05% (4 px, 11%); save-the-date 0.14, 0.07 and 0.06% (4, 4 and 6 px). Each ink measures alike on the two cards: 0.13 and 0.14%, 0.06 and 0.07%, 0.05 and 0.06%. |
| C2 | must (central) | declined here | **The reason holds.** `films/_engine/invite.js` line 402 is still `const z = lerp(1.04, 1, e);`. The staged engine's `fade` (line 544) is a plain cross-fade at zoom 1, and it is still not promoted. |
| C3 | should | fixed | **Holds.** "Lucknow" ink 1601–1631 over "Invitation to follow" 1654–1684. |
| C4 | should | fixed | **Holds.** SAVE THE DATE ink 960–989: 43 px under the printed disc (917) and 23 px over "Saturday". |
| C5 | should | fixed; 40 px tier declined | **Holds.** Names 1134–1216, with 82 px clear above and below, and a 74 px details gap. V3 moves no disc. |
| C6 | should | option (a) | **Holds.** The wedding's `textZone` {8, 56, 84, 41} starts at y 1075, 24 px under the indigo's lowest ink. |
| C6-site | should (central) | declined here | **The reason holds.** `make-site-pack.cjs` is unchanged since 6 December (17:47); its line 75 still makes the wedding card the main scene. |
| C7 | could | applied | **Holds.** By sixths from centre to rim, the wedding's indigo reads 31.65, 30.95, 30.62, 31.37 and 31.18 L* (the innermost sixth lies under the lens): inner third minus outer third +0.38. The other three discs are pixel for pixel as in round 2. All four are within 1 L*. |
| C8–C10, C12 | could | applied | **Hold**, in the source and in the render. |
| C11 | could | declined | **The reason holds.** |
| VP9 | could (central) | declined here | **The reason holds.** The cut runs 16.333 s, the engine's floor at 72 bpm. |

### V3, checked

- **Source.** `wedding.html` line 60 is `TI.discLayer('i', I, TI.INK.indigo, 17, TI.REG)`, and the comment on line 59
  ends "… and no indigo speckles more at phone width than its card's vermilion (V3)". Between the round-2 snapshot
  (`425f209`, 02:12) and the central snapshot that took round 3 (`14daa1d`, 03:16), these two lines are the design
  folder's only change. `twoinks.js`, `save-the-date.html`, `design.json` and the keep boxes are untouched.
- **At phone width** (`phonespecks.cjs`: specks per 10,000 phone px², strong ones in brackets):

  | card · ink | round 2 | now |
  |---|---|---|
  | wedding · indigo | 35.7 (23.3) | **19.1 (9.1)** |
  | wedding · vermilion | 21.0 (7.3) | 21.0 (7.3) |
  | save-the-date · indigo | 14.5 (9.0) | 14.5 (9.0) |
  | save-the-date · vermilion | 17.3 (7.6) | 17.3 (7.6) |

  On both cards the indigo now speckles less than the vermilion, as `TI.SHUT` intends.
- **C1 on the new plate.** Bare paper 0.06%, half-lifted 0.14%, 0.16 clumps per 1,000 px, median clump 3 px, 27%
  single pixels. The save-the-date's indigo measures 0.07% and 0.16 clumps, so the two cards' indigo are now within
  0.01 points.
- **The rim.** Two pinholes lie within 5 px of the indigo's outer edge, each 2 px along it. Seed 73 had two as well,
  and the save-the-date's indigo has six. The outline stays clean.
- **By eye** (`b1`). At phone width the indigo reads as a well-inked solid with a light, even speckle, quieter than
  the vermilion beside it. At 1:1 it keeps a few irregular 2–5 px voids and its soft mottle, with a clean rim. The
  starfield is gone.
- **Film.** My contact-sheet run re-exported the layers. `L0`–`L3`, composited, match the new `wedding.art.png` in the
  indigo outside the lens to within 5 (summed over R, G and B), and differ from the round-2 art at 40,929 px. The film
  reads the new plate. `L2-indigo` still spans x 425–964, y 511–1050, as its own top-level `.layer`.

### Independent hunt for musts: none found

- **Facts.** All 15 text elements on the two cards equal the slate, compared in code. 20 November 2027 is a Saturday.
  Outside the Devanagari, the only non-ASCII characters in the two cards' sources are · (U+00B7), ’ (U+2019, in
  D’Souza) and – (U+2013, in comments).
- **Script lines.** शुभ विवाह is 0936 0941 092D 0020 0935 093F 0935 093E 0939. Kabir's line is identical on both cards
  and to `script_lines`, ending in 0020 0965, with पढ़े as U+0922 U+093C. The only other Devanagari in the source is in
  a CSS comment.
- **Shaping and fonts** (`b2`). शु, वि, वा, प्रे with its rakar, ढ़े with the nukta, पं, डि, हो and ॥ are well formed at 2×
  and 1.6×, with no dotted circle. Every element reports `fontLoaded: true`, and Anek Devanagari is the only face in
  the proofs.
- **Phone legibility and contrast.** Every line is 44 px or more, about 16 px at 390 px wide. Every indigo and plum
  line reads at 7.73:1 or more. Two lines are lower, and both are large: शुभ विवाह in vermilion at 3.65:1 (56 px Bold),
  and the knocked-out names at 3.45:1 at worst (120 px).
- **Nothing is cut off** or clipped. All text lies within x 160–938 on the wedding and x 150–932 on the save-the-date.
- **Art.** Both `.art.png` files (`b3`) are complete, calm pieces: two discs and an empty plum lens on paper, with a
  clear field below.
- **One hand.** One family, one ladder (200/120/56/44), one paper, one ink recipe, one plate offset, one axis.
- **Culture and the AI look** stand as in rounds 1 and 2: no invocation, nothing faith-bound drawn, and nothing
  decorates the overlap. Only the indigo's voids moved this round.

### The film, sizes and design.json

- **Sizes (§6.4)**, measured on the film's own text crops:
  - every Latin date, time and venue line is 44 px or more, and the "20" is 200 px;
  - the Devanagari is 44 px (Kabir) and 56 px (the lockup);
  - the names are 120 px, and the rule is 3 px.
- **Safe areas**, as ink:
  - wedding: text x 160–938, y 178–1689; names 1134–1216 and date 634–925;
  - save-the-date: text x 150–932, y 196–1684; names 619–702 and date 1013–1273;
  - everything is inside x 72–1008 and y 144–1700, and the names and date are inside y 600–1300 on both cards;
  - the live make-film makes 9:16 only, so §6.4's Status and Reels areas do not apply.
- **Main sheet.** Frame 0 is the poster (discs, lens date, names), and the card is whole by 5 s. The wedding scene
  rebuilds it from the discs at 10 s and is whole by 13 s. The close wipes the names in at 21 s and holds the names,
  the date and the invite line to the end.
- **Cut.** Frame 0 is the names and the date. Kabir, SAVE THE DATE, "Lucknow" and "Invitation to follow" arrive in
  turn, and the close holds the whole card.
- **On both sheets** nothing is cut off, and there are no particles and no glow. Motion rules 1, 2, 6, 7 and 8 of
  §6.5 hold. Rule 5 (no breathing) fails only at the live engine's two fades, which is C2.
- **Hooks.** `#vermilion`, `#indigo` and `#lens` export as `L1`–`L3`, and the designer's notes list them.
- **design.json** is unchanged since round 1 (01:19) and complete:
  - the design fields;
  - both cards' `site` blocks;
  - the film block: khamaj-bansuri in G, seed 143, `fade`, particles `none` on every scene, vignette 0, parallax 0,
    shimmer 0, grain 0.015, `bars` {wedding: 3};
  - `credits: []`.

### Central steps (as in rounds 1 and 2; they do not hold the cards)

1. **C2, the film engine: a must for the master film.**
   - Promote `films-next/`: its `fade` (line 544) is a plain cross-fade. Render D17's master only on the promoted
     engine.
   - In the same step, delete `"bars"` from D17's film block (V2).
   - Check both fades at 100% (about 5.8–6.7 s and 19.1–20.0 s on the staged plan): no frame may show a doubled rim.
   - Start the committed disc slide from a single, still pair.
2. **C6-site.** `make-site-pack.cjs` line 75 always leads with the wedding card.
   - To lead D17's pack with the names-led save-the-date, add a design-level option read there, or set it by hand.
   - Otherwise the wedding template stays event-led.
3. **Canva.**
   - Confirm Anek Devanagari in Canva's font menu; the slate's fallback is Mukta.
   - Anek's · has no advance width in Canva either, so the dot touches the next word. Record it in `canva.json` and
     add the space in Canva only with the user's approval (`tools/CANVA.md`); the card's string stays the slate's.
4. **VP9 (could).** Only a faster tempo or a shorter floor in the engine brings the cut under 15 s.

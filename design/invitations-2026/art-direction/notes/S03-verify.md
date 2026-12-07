# S03 Lal Mejhe: verifier’s verdict

## Round 1 (7 December 2026, UTC)

Verifier: adversarial, independent of the designer, both reviewers and the finisher. I edited nothing in the design or
film folders. My scripts, crops and test pages are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S03/ver/`.

**Read:** PRODUCTION.md and STUDIO.md; the S03 entry in `slate.json` and its section in `SLATE.md`; brief §2 (A1–A25,
P1–P25) and §6.3–6.5; `S03-review-craft.md`, `S03-review-culture.md` and `S03-fixes.md`; the self-review in
`S03-design.md`; the five cards, `assets/lalmejhe.js` and `design.json`.

**Ran:**
- `render-design.cjs` with PDFs at 03:30 UTC, after the newest source change (03:22): 0 problems, 0 warnings, exit 0.
  The renders are deterministic.
- `make-film.cjs --contact-only` at 03:38: 63.0 s, 21 bars at 84 bpm, timeline open 3 / Mehendi 3 / Sangeet 3 /
  Gaye Holud 3 / Biye 4 / Bou Bhaat 3 / close 2, `warnings: []`.
- `render-card.cjs` on two scratch pages of butterfly variants (`proto/wings.html`, `proto2/wings2.html`, loading the
  design’s own `lalmejhe.js`), to test the fixes below. Nothing was written to the repository.

**Looked at:** the sheet, the phone sheet, the five `.art.png` as one strip and the film contact sheet, once each. Then
zoomed crops of the paddy ears and the sheaf (2–3×), the shankhas, the creeper and the machh, the Bengali lines (2–3×,
Tiro Bangla and Galada), the wedding’s type, and all five butterflies, before and after the fixes, at phone scale and at
25%.

**Measured:**
- every `.tx` line against the slate, code point by code point, and the weekdays (computed);
- the Gaye Holud’s hues, counting every pixel, and a 6-cluster k-means of the whole card at 64 × 64 on all five;
- each floor’s ΔE at phone size, with the drawing masked out;
- drawing and faint pixels inside each site `textZone`;
- the text ink runs (`full.png` minus `art.png`) against brief §6.4;
- each site text colour against its `.art.png` inside its `textZone` (STUDIO: at least 4.5:1);
- the alpana layer’s markup, by running each card’s script in node with a stub DOM.

## Verdict: not yet. No must remains; two shoulds do

The suite now reads as one hand on five floors. Every mark is a finger’s rice-paste stroke in alpana’s own grammar:
- the paddy has long grains set along the stalk;
- the sheaf is tied and cut square;
- the creeper has filled leaves with bare midribs;
- the shankhas and the machh are drawn from the side.

The Gaye Holud is out of the haldi wash: 13.0% of its pixels fall outside hue 20–60°. Every fact, weekday and Bengali
code point is the slate’s, and the render and the film are clean.

What remains is C7, the face in the wings:
- the Sangeet’s pale-gold forewing dabs still read as a pair of slanted eyes (V1);
- on the Bou Bhaat, C19’s new eye dabs have given the wing fish a pair of pupils beside the head (V2).

The finisher’s “all five checked at 25%: none reads as a face” does not hold for these two. Both fixes are tested in
scratch, and each is a small change.

## Remaining findings

| id | sev | card | where | problem | fix |
|---|---|---|---|---|---|
| V1 | should | sangeet (Sangeet Sondhya) | the prajapati under the Tagore line: `LM.FILLS.conch` in `assets/lalmejhe.js` (lines 695–705), called from `sangeet.html` line 62 | **C7 is not fixed here.** Each forewing still carries one mark at the field’s centre: `LM.shankhaDab` at `F(4, 0)`, 72 × 26 px, about ±78 px from the body’s axis and level with the head. It is pale gold #d9b866, the only colour on the butterfly. Its wide end lies by the body and its point is raised towards the wing tip. At phone size and at 25% the pair reads as slanted cat’s or owl’s eyes, with the antennae as ears (`proto2/view2-zoom.png`, first cell). In paste instead of gold the reading weakens but stays (second cell). It also stays when the dab is gold but shorter and further out, or turned round (`proto2/view2.png`, S3 and S4). | Do C7’s second remedy: move the gold shankha into the hindwings, and give each forewing the wedding’s paddy loop in paste. Replace `FILLS.conch` with: `conch(dr, T, o) { const F = frame(PJ.fieldFore), G = frame(PJ.fieldHind); const f = { add: (pts, so) => dr.add(T(pts), so), rnd: dr.rnd }; dr.add(T(LM.spline([F(0, -12), F(22, -9.5), F(33, -4), F(39, 0), F(33, 4), F(22, 9.5), F(0, 12), F(-22, 9.5), F(-32, 4), F(-37, 0), F(-32, -4), F(-22, -9.5), F(-4, -12.5)], { step: 1.5 })), { job: 'fine', fill: o.fill, tag: 'paddy' }); const [hx, hy] = G(-2, 0); LM.shankhaDab(f, { x: hx, y: hy, len: 44, R: 9, deg: PJ.fieldHind.deg, fill: o.accent \|\| o.fill }); }`. Tested in `proto2/wings2.html`, cell S5: no face at phone size or at 25%, and the gold sits low, echoing the three gold shankhas at the foot. Then update the comments at `lalmejhe.js` lines 695–698 and `sangeet.html` lines 46 and 60 (“a pale-gold shankha in each hindwing”), and the C7 entry in the notes. Re-render, re-check all five butterflies at 25% and on the phone renders, and re-run `make-film --contact-only`. |
| V2 | should | reception (Bou Bhaat) | the prajapati between the names: `reception.html` line 80 (`fill: 'fishPair'`), `LM.FILLS.fishPair` (lines 706–712) and the eye dab in `LM.fish` | **C19 put a face back into a butterfly.** The wing fish swim towards the body (`F(-4, 0)`, heading `deg + 180`). The new eye dab is a solid 9 px dot at the head end, so at scale 0.88 the two dots sit about ±47 px either side of the body’s axis, level with the head: two almonds with pupils over the body’s nose. At phone size and at 25% the forewings read as an owl’s eyes (`proto2/view2-zoom.png`, cell B1). `bfly-before-after.png` shows that the fix round caused it. This is the reading C7 exists to remove. | Leave the dab off the Bou Bhaat’s wing fish. In `reception.html` line 80, use `LM.prajapatiSVG({ fill: 'fishPair', paste: P.paste, prefix: 'pj', seed: 23, scale: 0.88, fishOpts: { eye: false } });`. The gill, C19’s head line, stays. The head between the gill and the mouth stays bare floor and reads as the fish’s eye, as `LM.fish`’s own note says. The two fish still face each other. Tested in cell B2. The Gaye Holud keeps its eye dabs: its fish swim out, and it does not read as a face. If the art director wants the dab kept, turn the fish round instead: in `fishPair`, use `F(4, 0)` and `deg: PJ.fieldFore.deg` (cell B4); the floor’s machh pair still face each other. Re-render and re-check as for V1. |
| V3 | could | mehendi, sangeet | the ground share (P3) | By the letter, P3 is “no” on these two. A 6-cluster k-means of the whole card at 64 × 64 gives a ground of 79.9% on the Mehendi and 80.7% on the Sangeet, against 50–77%. The others are inside the band: wedding 70.6%, Gaye Holud 76.3%, Bou Bhaat 72.8%. The designer reported it as a slate issue and kept it, because the concept is a bare floor (`S03-design.md`, P3). The craft review’s clustering gave 61.8–72.9% and passed it. The designer’s reason holds: these are type-led cards, and P2 allows 60–85% calm ground on them. | Art director: record P3 on the Mehendi and the Sangeet as a slate exception for the bare-floor concept. No change to the cards. |

## The review’s findings, one by one

**Must**
- **C1 (Gaye Holud, the haldi wash): fixed, and right.**
  - Counting every pixel of `haldi.full.png` by HSV hue, 13.0% fall outside 20–60° (13.4% of the chromatic pixels).
    The slate’s acceptance test asks for 12% or more.
  - k-means, 6 clusters at 64 × 64 over the whole card: ground #cf993b 76.3%, red oxide 8.2%, green 3.1%.
  - Exact ink shares: ground 83.4%, red 8.6%, green 4.3%, paste 3.4%, leaf 0.4%.
  - The 144 px red-oxide border and the betel-green skirting read as the room’s floor, not as a frame.
  - A4 and P3 now pass.

**Shoulds**
- **C2 (paddy): fixed.** At 2–3× the grains are long rice drops set along the stalk and pointing up. There is no stub,
  and no bright ridge, since each ear is one group at 0.92. The wedding’s ears and the Gaye Holud’s handful read as ripe
  paddy.
- **C3 (trowel arcs): fixed.**
  - At phone size the floors’ ΔE p99 is 0.37–0.87, with 0.18–0.27% of pixels over 1.
  - The only hot spots are at y ≈ 1860, where the fillet and the skirting meet under the blur. That is not a smudge.
  - The art strip shows no smudges.
- **C4 (the date): fixed.** The date is in the details’ own 9 pt cut, a size up (44 px against 40), with lining
  figures, and it leads its group on all five cards.
- **C5 (air round the names): fixed as the finding asked.**
  - The finding’s three steps are done.
  - Wedding ink gaps: 83 px from the invitation to Srijita, then 32 to the antennae, 42 to Anirban, 32 to the parents and
    41 to the date.
  - Bou Bhaat ink gaps: 101, 61, 61 and 58.
  - The rest of P16 is recorded as a slate exception, which is what the finding asked for.
- **C6 (shankhas): fixed.** The floor’s three shankhas are drawn from the side (spire, body, lip, canal) and laid
  together at the foot. They read as conches, not spirals.
- **C7 (faces in the wings): fixed on the Mehendi only.**
  - The Mehendi’s filled creeper leaf, with its bare midrib, reads as a leaf.
  - The Sangeet is V1.
  - The Bou Bhaat is V2, made worse by C19.
  - The wedding’s paddy loops do not read as a face, and nor do the Gaye Holud’s fish and betel. Its fish swim out.
- **C8 (marble): fixed.**
  - There are three drifts running one way across the slab and branching. Each varies in width, at low opacity, with a
    soft edge.
  - The textZone holds 0 drawing pixels and 0 faint pixels.
- **C9 (sheaf): fixed.**
  - The tie is two red wraps, no wider than the bundle, with no knot.
  - The stalks are cut square on one line and stand on the red border.
  - The sheaf clears the edge; only the handful meets it.
- **C10 (creeper): fixed.**
  - The leaves are filled, alternate and graded, with bare midribs, and there is a bindu at each node.
  - It has closed buds and tight spirals.
  - It is a lata, not stock line art.
- **C11 (film length): fixed.** `bpm: 84` gives 63.0 s. The tempo is left with the music team (the finisher’s AD point
  10).

**Coulds applied (checked):**
- C12: the butterfly is one group, so its paths carry no opacity of their own and the wing roots do not show through.
- C13: the wedding’s textZone is clear.
- C14: the Sangeet title has a line-height of 1.07.
- C16 and W1: the Bou Bhaat now reads “at the Bou Bhaat of their son”.
- C17: the skirting is betel green on the Gaye Holud and alta-brown on the Bou Bhaat.
- C19: the machh has its pelvic and anal fins. The wing fish’s eye dab is V2.
- C20: each card’s `accent2` is a quiet colour from its own art.
- C21: the Bou Bhaat’s curl now clears the left edge by 80 px.
- C22: the Mehendi block sits 110 px lower.
- W2: the concept.

**Declines**
- **C15 (the parents’ break): holds.** The slate quotes the line with its break, and the finisher has put the choice to
  the art director (point 9).
- **C18 (the prajapati on the website): holds.** As the finding itself says, it is a shared-tool or art-direction
  decision.
- **C1’s green stalks, not taken: holds.** The card passes the haldi test without them, and the paddy stays in rice
  paste, like every other alpana mark.

## Independent hunt: no must found

- **AI-made, clip-art or generic: none.**
  - Every mark is a stroke with a start, a swell and a pooled lift.
  - The floors are flat with grain.
  - There are no glows, gradients, foil, faces or deities, and no stock ornament.
- **Facts and script: no differences.**
  - Names, honorifics, hosts, dates, times, venues and addresses all match `slate.json`.
  - The weekdays are right: Wednesday 10, Thursday 11, Friday 12 and Sunday 14 February 2027.
  - All seven Bengali runs match code point for code point, in NFC, each with `lang="bn"`.
- **Shaping and fonts.**
  - Tiro Bangla shapes ওঁ, প্র, য়ে, ঃ, হৃ, ভো, দ্বা, ন্ত্র, ত্রু, র্জ and the danda correctly.
  - Galada shapes শু, বি, গায়ে, লু and বৌ correctly.
  - There is no fallback: the QA reports `fontLoaded` on every line.
- **Small text.**
  - The smallest Latin is 40 px, which is 14.4 px on the phone. The Bengali is 44 px.
  - The render reports no contrast problem.
- **Culture.**
  - The invocation appears once, at the top of the Biye.
  - The Bou Bhaat is on the 14th, after Kalratri on the 13th.
  - The courtesy line and the Tagore line are both in place.
  - Paddy, fish, betel, shankha and the prajapati are all right for a Bengali Hindu wedding.
  - I agree with the culture review.
- **Cut-offs.**
  - No text is clipped.
  - The only crops are deliberate, and each appears once: the wedding line comes in at the top, the Gaye Holud’s
    handful from the left, the Mehendi creeper from its corner, and the Bou Bhaat line at the top.
- **The `.art.png` pieces.** All five are calm, complete pictures with a clear text area. The Sangeet’s is the barest: a
  floor and three shells.
- **One hand.** One stroke family, one butterfly construction and one type system run across all five floors.

## Film

- **The contact sheet reads.**
  - Frame 0 is the wedding poster, with the names and the date.
  - Each scene shows its own card, and every transition is a mandala.
  - There are no particles, doors, vignette or shimmer.
  - The close holds the names, the butterfly and the date to 63 s.
- **Text layers:** wedding 11, Mehendi 8, Sangeet 9, Gaye Holud 8, Bou Bhaat 12.
- **Engine hook.** Every alpana stroke is its own `<path>` in the `#alpana` layer, with `data-step` running 1 to n in
  drawing order and none missing.
  - Paths per card: wedding 65, Gaye Holud 92, Mehendi 55, Sangeet 11, Bou Bhaat 22.
  - The butterflies’ paths (11, 21, 15, 11 and 19) sit in the connector, in the text layer.
- `make-film` printed no warnings.

## Brief 6.4

- **Sizes.**
  - Details are 40 px, and the dates and Bengali lines are 44 px.
  - The names are 100–120 px (96–160 asked).
  - The headlines are 100–130 px.
- **Safe area.** All the ink lies inside x 288–951 and y 156–1515, within x 72–1008 and y 144–1700.
- **Names and dates, inside y 600–1300:**
  - Biye: names at 622–736 and 998–1088; the date ends at 1292.
  - Gaye Holud: 775–869 and 959–1002.
  - Mehendi: 885–979 and 1069–1112.
  - Sangeet: 913–1007 and 1097–1140.
  - Bou Bhaat: names at 618–692 and 1002–1096; the date at 1237–1280.

## design.json

- **Complete.**
  - The top level is all there: slug, title, kind, concept, style, traditions, region, the three fonts, and the palette
    with `per_function`.
  - Each of the five cards has a `site` block: lettering, emphasis, align, backdrop, palette and textZone.
  - The film block is complete: preset, tonic, bpm 84, seed 23, the mandala transition, `particles` “none” for all
    seven scenes, the order, parallax 0, vignette 0, shimmer 0, grain, gold and paper.
  - `credits: []` is right: the design uses no museum art.
- **Site contrast,** at the worst pixel inside each textZone.
  - Every ink, soft and accent clears 4.5:1.
  - The lowest are the Gaye Holud’s ink #1f3a22 at 4.68:1 and its accent #5a1d14 at 4.87:1. Every other colour is
    5.2:1 or more.
- **Text zones.** No textZone holds any drawing.

## Evidence (scratch)

These are in the scratch folder above:
- facts and code points: `text.cjs` and `cards-text.json`;
- the C1 hue split and the k-means: `hue.cjs`;
- the floors’ ΔE (C3): `floor.cjs` and `floor2.cjs`;
- the text zones (C8, C13): `zone.cjs`;
- the ink runs: `runs.cjs`;
- site contrast: `site.cjs`;
- `data-step`: `hooks.cjs`;
- crops: `art-sheet.png`, `crop-paddy.png`, `crop-motifs.png`, `bn-text.png`, `bn-galada.png`, `type-wed.png`,
  `bfly-eyes.png`, `bfly-before-after.png` and `contact-half.png`;
- the butterfly variants (V1, V2): `proto/wings-view.png`, `proto2/view2.png` and `proto2/view2-zoom.png`.

## Round 2 (7 December 2026, UTC)

Verifier: adversarial, independent of the designer, both reviewers and the finisher. I edited nothing in the design or
film folders; the renderer and `make-film.cjs` rewrote only their own outputs there (`out/`, `cards/`, `film.json`,
`beats.json`, `index.html`). My scripts and crops are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S03/ver2/`, and I re-ran
the round-1 scripts in `ver/`.

**Read:**
- PRODUCTION.md and STUDIO.md again in full, the S03 entry in `slate.json` and its section in `SLATE.md`, and brief §6.4.
- Both reviews, `S03-fixes.md` (rounds 1 and 2) and my round 1 above.
- The five cards, `assets/lalmejhe.js` and `design.json`.
- The round's change, as the diff against snapshot `6bbcc60` (03:42 UTC). That snapshot holds exactly the sources I
  rendered and passed in round 1 (render 03:30, newest source then 03:22). The diff is V1 and V2 and nothing else:
  - `FILLS.conch` and a shared `paddyLoop` in `lalmejhe.js`, with their comments;
  - `fishOpts: { eye: false }` on the Bou Bhaat's prajapati;
  - three comments in the two cards.

**Ran:**
- `render-design.cjs` with PDFs at 04:09 UTC: 0 problems, 0 warnings, exit 0.
  - Every card PNG (`full`, `art`, `phone`) is byte-identical to the finisher's round-2 render: the render is
    deterministic.
  - The wedding's, the Gaye Holud's and the Mehendi's `.full.png` and `.phone.png` are byte-identical to their renders
    from before this round (`fin2/before/`), the ones I passed in round 1.
  - The Sangeet differs from its render before this round in 5,816 px, all inside x 503–733, y 656–792: its butterfly.
  - The Bou Bhaat differs in 857 px, all inside x 564–720, y 783–910: its butterfly.
- `make-film.cjs --contact-only` at 04:13–04:14 UTC:
  - 63.0 s, 21 bars at 84 bpm, khamaj-bansuri;
  - timeline open 3 / Mehendi 3 / Sangeet 3 / Gaye Holud 3 / Biye 4 / Bou Bhaat 3 / close 2;
  - `warnings: []`.

**Looked at:**
- The sheet, the phone sheet, the five `.art.png` as one strip and the contact sheet, once each.
- All five butterflies at 1:1 and, from the phone renders, at 2.7×.
- The Sangeet's and the Bou Bhaat's butterflies before and after this round, at 2× and, from the phone renders, at 4×.
- Every Bengali line magnified (Tiro Bangla at 1.4–2.4×, Galada at 0.8–1×).
- The drawn motifs at 1:1: the paddy ears, the handful, the sheaf, the creeper, the shankhas, the fish pair and the alta
  curl.

**Measured** (the round-1 scripts, re-run on the new renders):
- every `.tx` line against the slate, code point by code point, and the weekdays (`text.cjs`);
- drawing inside each site `textZone` (`zone.cjs`);
- each site text colour against its `.art.png` (`site.cjs`);
- the text ink runs against brief §6.4 (`runs.cjs`);
- the alpana layers' `data-step` (`hooks.cjs`);
- the film's exported connector layers (`ver2/conn.cjs`).

## Verdict: ships

No must remains, and every should is fixed or declined with a reason that holds.

The two shoulds I left open in round 1 are fixed exactly as tested, and fixed right:
- the Sangeet's butterfly no longer has gold eyes (V1);
- the Bou Bhaat's wing fish no longer have pupils (V2).

C7 now holds on all five cards: no butterfly reads as a face or a mask, at 1:1, on the phone or at 25%. Nothing else on
the cards changed, so every other finding stands as I confirmed it in round 1. My fresh hunt found no must and no should.

## Round 1's findings

**V1 (should, Sangeet): fixed, and right.**
- Source: `FILLS.conch` draws the shared `paddyLoop` in each forewing, in paste. Each hindwing gets one `LM.shankhaDab`
  (44 px, R 9) at `G(-2, 0)` on the hindwing's axis, in `o.accent`, the slate's pale gold #d9b866. That is my round-1
  code.
- Render: the forewings carry the Biye's paste loop. The only gold on the butterfly is two small shells low in the
  hindwings, each spire towards the body. Nothing gold or solid sits level with the head.
- At 1:1 and on the phone the butterfly reads as a butterfly. Before (`fin2/before/`), the same place read as slanted
  cat's eyes (`ver2/sang-bfly-zoom.png`).
- The film carries it: in `cards/sangeet/T2-connector.png` the gold lies at y 216–254 of a butterfly spanning
  y 76–284, in the hindwings.
- The butterfly has 11 paths: the body, two antennae, four wings, and on each side the loop and the shankha.

**V2 (should, Bou Bhaat): fixed, and right.**
- Source: `reception.html` passes `fishOpts: { eye: false }`. It reaches `LM.fish` through `prajapatiSVG`, then
  `LM.prajapati`'s rest options, then `FILLS.fishPair` (`...(o.fishOpts || {})`), so the dab is not drawn.
- Render: each wing fish keeps its body, its forked tail with pooled ends and its gill. Both still swim towards the
  body, so the pair faces each other.
- The bare head between the gill and the mouth reads as the fish's eye. Nothing sits where a pupil would
  (`ver2/bou-bfly-zoom.png`, before and after).
- The butterfly has 17 paths (19 before).
- The Gaye Holud keeps its eye dabs. Its fish swim out, and its render is unchanged.

**V3 (could, Mehendi and Sangeet, P3): recorded for the art director** (`S03-fixes.md`, point 13), as the finding asked.
No card changed.

## The reviews' findings

Outside the two butterflies, the cards are pixel-identical to round 1 and their sources are unchanged. So my round-1
verdicts stand:
- **Must:** C1 (the Gaye Holud's haldi wash) is fixed: 13.0% of its pixels fall outside hue 20–60°.
- **Shoulds:** these are fixed:
  - C2 (paddy), C3 (trowel arcs), C4 (the date), C5 (air round the names) and C6 (shankhas);
  - C8 (marble), C9 (sheaf), C10 (creeper) and C11 (film length);
  - C7 (faces in the wings), now on all five cards (V1, V2).
- **Coulds applied:** C12, C13, C14, C16 (through W1), C17, C19, C20, C21, C22, W1 and W2. On the Bou Bhaat, C19's
  wing-fish eye is now off (V2).
- **Declines:** all four hold.
  - C15, the parents' break: the slate quotes it.
  - C18, the prajapati on the website: an art-direction decision.
  - C1's green stalks: the card passes without them.
  - C16's three-line split: it would break the slate's phrase and add a thirteenth line.

## Independent hunt (fresh eyes): no must, no should

**AI-made, clip-art or generic: none.**
- Every mark is a single finger stroke with a tapered entry and a pooled lift, on a flat floor with grain.
- At 1:1:
  - the sheaf reads as a tied paddy sheaf standing on its border;
  - the creeper reads as a lata, with filled leaves and bare midribs;
  - the shankhas read as conches drawn from the side;
  - the Bou Bhaat's fish read as a facing pair.
- There is no glow, gradient, foil, face or deity.

**Facts and script: no difference.** `text.cjs` reports 0 problems.
- Every name, honorific, host, date, time, venue and address is the slate's.
- The weekdays are right: Wednesday 10, Thursday 11, Friday 12 and Sunday 14 February 2027.
- All seven Bengali runs match the slate's `script_lines` code point for code point. Each is in NFC, has `lang="bn"`
  and sits in its slate role.
- The wedding and the Bou Bhaat hold twelve lines each.

**Shaping and fonts: correct, with no fallback.** The QA reports every face loaded. Magnified again:
- in Tiro Bangla: ওঁ with its chandrabindu, প্র and প্রী, য়ে with its nukta, the visarga in নমঃ, তু, হৃ, the split ো in ভো,
  দ্বা, ন্ত্র, ত্রু, the reph in র্জ, and the danda;
- in Galada: শু, বি, গায়ে, লু and the split ৌ in বৌ.

**Small text: readable.**
- The smallest lines are 40 px Latin and 44 px Bengali, about 14 and 16 px on the phone. Every line reads on the phone
  sheet.
- The render's QA flags no contrast problem or warning. The lowest body text is the Gaye Holud's betel green on yellow
  oxide, at 4.9:1 on the rendered floor.
- The Gaye Holud's red-oxide Galada headline is 3.4:1 at 130 px. That is the slate's display accent.

**Culture: nothing new.**
- The invocation appears once, at the top of the Biye.
- The Gaye Holud is on the wedding morning, and the Bou Bhaat is on the 14th, after Kalratri.
- The Bou Bhaat speaks in the Ghosh family's voice and ends on the courtesy line.
- Paddy, fish, betel, shankha, alta and the prajapati are all Bengal's own.

**Cut-offs: none.** No text is clipped. The only crops are the deliberate entries:
- the wedding's line at the top;
- the Gaye Holud's handful at the left;
- the Mehendi's creeper at its corner;
- the Bou Bhaat's line at the top.

**The `.art.png` pieces: complete.** All five are calm, whole pieces with a clear field where the text was. The
Sangeet's is the barest (a night floor and three gold shells), and it is whole.

**One hand: yes.** One stroke family, one butterfly construction and one type system run across all five floors.

## Film, brief 6.4 and design.json

**The contact sheet reads.**
- Frame 0 is the wedding poster: Srijita, the butterfly, Anirban and the date.
- Each scene shows its own card.
- Every transition is the rosette wipe.
- There are no particles, doors, vignette or shimmer.
- The close holds the names, the butterfly and the date to 63 s.
- `make-film` printed no warnings.
- Text layers: wedding 11, Mehendi 8, Sangeet 9, Gaye Holud 8, Bou Bhaat 12.

**Engine hook.**
- Every alpana stroke is its own `<path>` in the `#alpana` layer.
- `data-step` runs 1 to n in drawing order, with none missing: wedding 65, Gaye Holud 92, Mehendi 55, Sangeet 11,
  Bou Bhaat 22.
- `S03-design.md` lists the layer.

**Sizes (6.4).**
- Details are 40 px, and the dates and Bengali lines are 44 px.
- The names are 120 px on the wedding and 100 px elsewhere.
- The headlines are 100–130 px.
- No rule sits beside the text. The 2 px fillet is part of the floor, which 6.4 leaves free.

**Safe areas.**
- All text ink lies inside x 288–951 and y 156–1515.
- Names and dates, inside y 600–1300:
  - Biye: 622–736 and 998–1088; the date at 1249–1292.
  - Gaye Holud: 775–869 and 959–1002.
  - Mehendi: 885–979 and 1069–1112.
  - Sangeet: 913–1007 and 1097–1140.
  - Bou Bhaat: 618–692 and 1002–1096; the date at 1237–1280.

**design.json is complete** for the site pack and the film.
- The top level: slug, title, kind, concept, style, traditions, region, the three fonts, and the palette with
  `per_function`.
- A `site` block on each card: lettering, emphasis, align, backdrop, a palette with `accent2`, and a textZone.
- The film block: preset, tonic, bpm 84, seed 23, mandala, `particles` "none" on all seven scenes, the order,
  parallax 0, vignette 0, shimmer 0, grain, gold and paper.
- `credits: []`, which is right for a design with no museum art.

**Site checks.**
- No textZone holds a drawing pixel or a faint one.
- Each site text colour clears 4.5:1 at the worst 0.5% of its zone. The lowest are the Gaye Holud's ink #1f3a22 at
  4.68:1 and its accent #5a1d14 at 4.87:1.

## Notes (not findings)

- `films/03-lal-mejhe/out/stills/` still holds frames from a full run at 01:30 UTC: the 73 s cut, before the fixes. Only
  `films/render.cjs` writes that folder, and it is git-ignored, so the central full render replaces them.
- The art director's list in `S03-fixes.md` (points 1–14) stands. Shipping does not wait on it, but three points change
  the slate's own words and need a ruling:
  - point 1: the wedding's 120 px names and its 264 × 185 px butterfly;
  - point 3: the date in the 9 pt cut;
  - point 7: the Sangeet's wing filling, now the Biye's paddy loop with a pale-gold shankha in each hindwing.
- The tempo (point 10) needs the music team before the full render.

## Evidence (scratch, `ver2/`)

- Logs and the determinism check: `render.log` and `film.log`; `prev/` (the finisher's renders); `pxdiff.cjs` (changed
  pixels).
- Crops:
  - `bfly-1to1-phone.png`: all five butterflies;
  - `sang-bfly-zoom.png` and `bou-bfly-zoom.png`: before and after, at 2× and phone 4×;
  - `bn-lines.png`: every Bengali line;
  - `motifs.png`: the drawn motifs at 1:1;
  - `art-strip.png` and `contact-2000.png`.
- Scripts: `bfly.cjs`, `rcp.cjs`, `scp.cjs`, `bn.cjs`, `motifs.cjs` and `conn.cjs`, plus the round-1 scripts in `ver/`.

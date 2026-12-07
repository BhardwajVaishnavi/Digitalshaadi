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

## Art director's rulings (7 December 2026)

Verifier of the ruling round: adversarial, independent of the finisher. File times are UTC. I edited nothing in the
design or film folders. `render-design.cjs` and `make-film.cjs` rewrote only their own outputs: `out/`, and the film's
git-ignored `cards/` and `out/contact.png` (its `film.json`, `beats.json` and `index.html` came out byte-identical). I
ran nothing in `films-next/`. My scripts, logs and crops are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S03/adv/`.

**Read:**
- PRODUCTION.md and STUDIO.md, the S03 entry in `slate.json` and its section in `SLATE.md`, and brief §6.4.
- The ruling (AD1, on C15) and the finisher's section for it in `S03-fixes.md`.
- The change, as `git diff 84f628a 7a3d90a`. 84f628a holds the cards I passed in round 2; 7a3d90a is the snapshot that
  took this round in (04:37).
  - In the design folder the diff is one line of `wedding.html`.
  - Since 84f628a, `slate.json` and `SLATE.md` are unchanged. In `studio/`, `tools/`, `films/_engine/`, `films/_music/`
    and the film scripts, only `tools/CANVA.md` (documentation) changed.
  - In 84f628a itself, the only change to the S03 entry is the concept's quote, which moved its ampersand:
    “son of Smt. Sharmila & / Sri Tapas Ghosh” became “son of Smt. Sharmila / & Sri Tapas Ghosh”.

**Ran:**
- `render-design.cjs` with PDFs at 04:33–04:34: 0 problems, 0 warnings, exit 0.
  - Every PNG and `check.json` are byte-identical to the finisher's render of this round: the render is deterministic.
  - Against round 2 (`ver2/prev/`), the Gaye Holud, the Mehendi, the Sangeet and the Bou Bhaat (`full`, `art`,
    `phone`), `check.json` and `wedding.art.png` are byte-identical.
  - `wedding.full.png` differs in 11,925 px, all inside x 415–822, y 1121–1207: the parents' two lines.
    `wedding.phone.png` differs in 3,697 px, in the same lines. `wedding.qa.json` changes only the parents' text and
    box (x 415 → 433, w 407 → 371).
- The live `films/make-film.cjs --contact-only` at 04:37–04:38:
  - 63.0 s, 21 bars at 84 bpm, khamaj-bansuri;
  - timeline open 3 / Mehendi 3 / Sangeet 3 / Gaye Holud 3 / Biye 4 / Bou Bhaat 3 / close 2;
  - `warnings: []`;
  - the contact sheet and every layer are byte-identical to the finisher's run.
- My checks:
  - a DOM probe of the wedding (`probe.cjs`) and the slate check (`textcheck.cjs`);
  - the ink per line, full minus art (`ink.cjs`), and the changed pixels (`pxdiff.cjs`);
  - the contact frames against round 2 (`cells.cjs`) and the film's layers against the card (`filmlayer.cjs`);
  - the site block (`site.cjs`).

**Looked at** (each once):
- the wedding card, and its phone render beside its `.art.png`;
- the block from Anirban to the venue at 1:1, now and before;
- the parents' lines at 2×, now and before, the ampersand and the end of the first line at 4×, and the phone render's
  block at 3×;
- the Bengali lines;
- the contact sheet, and the parents' band at 4× in the frames at 3, 5, 8, 36, 37 and 45 s.

### Verdict: ships

AD1 is in exactly as ruled, and done well. No must and no should remains.

The one item left, VA1 (a could), is about the ruling's own check: S03's text axis is x 618, not x 540. Both lines
centre on 618, as every line on the card does. Moving them to 540 would break the ruling's "change nothing else".

### AD1: in, and done well

**The source.** Line 37 of `wedding.html` reads `son of Smt. Sharmila<br>&amp; Sri Tapas Ghosh`, the ruling's text.
- These are unchanged: the element, its class (`tx it`), role (`parents`), group 3, `top:1112px`, size (40 px) and
  style (Fraunces italic, opsz 9). Nothing else in the design changed.
- The words are the slate's. Joined, the two lines are "son of " and the slate's `groom_parents`. Written with " / " for
  the break, they equal the concept's quote. `textcheck.cjs` reports 0 problems on the card.
- The ampersand is U+0026 followed by a plain space. Neither line has a trailing space.

**Centring and the column** (line boxes from the probe; ink is full minus art):

| Line | Box x | Box centre | Ink x | Ink centre |
|---|---|---|---|---|
| son of Smt. Sharmila | 432.7–803.3 (370.6 px) | 617.99 | 433–801 (369 px) | 617.0 |
| & Sri Tapas Ghosh | 455.2–780.8 (325.5 px) | 618.00 | 455–778 (324 px) | 616.5 |

- Both lines centre on x 618: within 0.01 px by box and 1.5 px by ink. Every line on the card does the same: all twelve
  boxes centre on 617.99–618.00, and the ink on 616.5–619.5.
- The text column is x 228–1008 (`.tx{left:156px;right:0}`; `S03-design.md` §1.1). Both lines are inside it, with at
  least 205 px to spare on each side.
- Measured from x 540, the ruling's number, both lines sit 78 px to the right by box (76.5–77 by ink), like every line
  on the card. See VA1.

**The line count.** Still two.
- The element spans y 1112–1208 (two 48 px lines), and the ink runs y 1121–1157 and 1167–1207.
- The card keeps its twelve lines.
- The clear gaps are unchanged: 32 px under Anirban, 9 px between the lines and 41 px above the date.
- The date, time and venue did not move a pixel.

**Done well.**
- The block now narrows under the name: Anirban is 380 px of ink, then 369, then 324. Before, the first line
  (“…Sharmila &”, 408 px) was wider than the name above it.
- Neither line ends on a conjunction. Each line holds one parent, and the ampersand opens the second, as on a pressed
  card. No line on the five cards ends on “&”.
- The ampersand is Fraunces' italic one, the same glyph as in the hosts' line.
- On the phone the two lines read as one centred block under Anirban. The QA gives 7.39:1, and 6.98:1 at the worst
  pixel, with the font loaded and nothing clipped.
- The PDF's text layer reads “son of Smt. Sharmila” over “& Sri Tapas Ghosh”.

### Independent hunt on the wedding: no must, no should

Only the wedding changed, and only in the parents' band. The other four cards are byte-identical to round 2, so my
round-2 hunt stands for them.
- **AI look:** none. `wedding.art.png` is byte-identical to round 2: a calm, whole floor with its line and paddy, bare
  where the text goes.
- **Facts and code points:** every line is the slate's. The invocation (ওঁ প্রজাপতয়ে নমঃ) and the Galada title
  (শুভ বিবাহ) match `script_lines` code point for code point, with `lang="bn"`. 12 February 2027 is a Friday.
- **Shaping and fonts:** all four faces loaded (Fraunces roman and italic, Tiro Bangla, Galada), with no fallback.
  Magnified: ওঁ with its chandrabindu, প্র with its ra-phala, য়ে with its nukta, the visarga in নমঃ, and শুভ বিবাহ in
  Galada.
- **Small text:** the smallest is 40 px Latin (about 14.4 px on the phone) and 44 px Bengali. All of it reads on the
  phone render.
- **Cut-offs:** none. All text ink lies inside x 301–935, y 156–1397.
- **One hand:** one line changed, in the card's own type.

### Film

- **The layers.** Against round 2, only `cards/wedding/T7-parents.png` and `cards/wedding/layers.json` changed.
  - The layer is 438 × 165 px. Its ink sits at x 34–402, y 44–130, with 34–44 px clear on every side.
  - On the card it lands on the card's own ink, x 433–801, y 1121–1207.
  - `layers.json` has the new text and box (x 399, w 439, centre 618.5).
  - Composited, the film's layers match the card render within one level per channel on the lines of Anirban, the
    parents and the date.
- **The frames.** Against the round-2 contact sheet, 16 of the 63 frames changed, each only in the parents' band: 3–8 s
  (the open) and 36–45 s (the Biye). Frame 0 and the close are unchanged.
  - From 3 to 7 s and from 37 to 45 s the line reads “son of Smt. Sharmila / & Sri Tapas Ghosh” under Anirban, whole and
    centred, with nothing doubled or cut. The frames between them that I did not enlarge match the enlarged ones in
    the changed band (1,465–1,479 px against round 2) and in its brightness.
  - At 36 s it is fading in.
  - At 8 s the rosette wipe to the Mehendi is passing over it, and only its right end still shows.
- `make-film` printed no warnings. The Biye still holds 8 s for its 214 characters: the break moves no character.

### Brief 6.4 and design.json

- **Sizes:** unchanged. The parents and the other details are 40 px. The date and the Bengali invocation are 44 px, the
  names 120 px and the Galada title 100 px.
- **Safe areas:** all text ink lies inside x 301–935, y 156–1397 (6.4 asks for x 72–1008, y 144–1700). The names and
  the date lie inside y 600–1300: Srijita 622–736, Anirban 998–1088 and the date 1249–1292.
- **design.json:** unchanged, and its site block still fits the art.
  - The wedding's `textZone` {x 27, y 9.5, w 68, h 68} (x 292–1026, y 182–1488) holds no drawing pixel, and the new
    lines sit inside it.
  - Against the art inside the zone, at its lightest 0.5%: ink and accent #f7efe2 6.98:1, soft #f0cf7a 5.28:1.
  - The film block is unchanged.

### Remaining findings

| ID | Sev. | Card | Where | Problem | Fix |
|---|---|---|---|---|---|
| VA1 | could | Biye (wedding) | AD1's centring check | The ruling asks for both lines to centre on x 540 ± 2.5 px. S03 centres all its text on x 618, the middle of the bare floor right of the alpana (`.tx{left:156px;right:0}`, `S03-design.md` §1.1). Both lines centre on 618 (box 617.99 and 618.00, ink 617.0 and 616.5), as every line on the card does. Centring them on 540 would mean changing the element's `left` and `right`, which the ruling keeps, and would set them 78 px left of every other line. | Read AD1's check as x 618 ± 2.5 px, which passes. No change to the card. |

### Notes (not findings)

- AD1 closes C15 and point 9 of the finisher's list. `slate.json` and `SLATE.md` no longer quote the old break. It
  survives only as history, in the reviews, `S03-fixes.md` and this file.
- These are still open for a ruling from that list. Shipping does not wait on any of them.
  - Point 1: the wedding's 120 px names and 264 × 185 px butterfly, against the slate's 130 px and 300 × 210.
  - Point 3: the date in the 9 pt cut.
  - Points 4, 5 and 7: the slate's trowel arcs at 2%, black skirting band and conch spirals.
  - Point 10, the tempo, is for the music team.
- `layers.json` gives the bride, connector, groom and parents layers widths 1 px wider than their PNGs (the parents:
  439 against 438). That is the exporter's rounding, the same in round 2, and harmless.
- `films/03-lal-mejhe/out/stills/` still holds the frames of the 01:30 full run (see round 2).

### Evidence (scratch, `adv/`)

- Logs: `render.log` and `film.log`. `prev/` and `prevfilm/` hold the finisher's renders and film outputs, kept before
  my runs.
- Data: `probe-wedding.json` (each line's box, font and code points).
- Images:
  - `block-1to1.png`: Anirban to the venue, now and before;
  - `zoom.png`: the two lines, the ampersand, the end of the first line and the phone block;
  - `phone-art.png`, `bn.png` and `contact-1440.png`;
  - `film-cells.png`: the parents' band in six frames.
- Scripts: `probe.cjs`, `textcheck.cjs`, `ink.cjs`, `pxdiff.cjs`, `crops.cjs`, `bn.cjs`, `phoneart.cjs`, `cells.cjs`,
  `filmlayer.cjs` and `site.cjs`.
- Round-2 references: `ver2/prev/` (the renders I passed) and `ad/before/` (the finisher's copies from before the
  ruling, with the wedding's film layers and contact sheet).

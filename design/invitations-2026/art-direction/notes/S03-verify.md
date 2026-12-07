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

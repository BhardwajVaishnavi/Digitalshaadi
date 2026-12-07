# S09 Kinkhab Swatchbook: verification

Verifier (adversarial, independent of the designer, the two reviewers and the finisher), 7 December 2026 (file times UTC).
I changed nothing in the design or film folders except the renders that the two tools regenerate. Scratch scripts, crops
and measurements are in `work/S09/ver/` in the scratch folder (`words.cjs`, `crops.cjs`, `corners.cjs`, `ink.cjs`,
`specks.cjs`, `mont.cjs` and the crops they wrote).

## Verdict: PASS. It ships.

- **No must remains.** Nothing looks generated or clip-art: the five cloths are real museum photographs, shown below
  native size with levels only, and everything drawn is paper logic. Every fact and weekday is the slate's. All eight
  Devanagari lines are the slate's, code point for code point, set in Eczar with no fallback. Nothing is cut off, every
  line reads at phone size, every `.art.png` is a complete, calm page, and the five cards read as one hand.
- **The must (C1) and every should (C2–C6) are fixed and right**, in the source and in the render.
- **Coulds:** C7, C8 and C9 are fixed and verified. C10 is declined, and the reason holds.
- **Render:** `render-design.cjs` with PDFs finished at 02:18:29, after the last source edit (02:04:44). It reports
  0 problems. The only warnings are the four box-only title overlaps. The ink does not touch: there are 30 px or more of
  clear board between each title and the line under it.
- **Film:** `make-film.cjs --contact-only` finished at 02:23:50. It gives 63.0 s and 21 bars, with `warnings: []` and no
  warning lines in the log.
- **What remains is three coulds** (section 4), and none of them blocks shipping:
  - V1, for the design: a side effect of the C6 tape change on the wedding, with an exact fix;
  - V2, for the art director: the slate's S09 text no longer describes the build in five places;
  - V3, for the Canva importer: carry the C10 note into `canva.json` at import.

## 1. The findings, checked one by one

| ID | Sev. | Finisher | In the source | In the render | Verdict |
|---|---|---|---|---|---|
| C1 | must | fixed | `KS.PINK.corner: 0.5`. In `KS.pinked`, the valley next to each corner (`i === 0 \|\| i === n - 1`) is cut at half depth. The rng draws in the same order. | All 20 corners at 5× (`corners-full.png`). The ten bottom corners are clean teeth with no whisker or sliver. The ten top corners are under their tapes on all five cards, with no cloth showing at a corner. | **Right.** The rejected alternative (dropping the corner tips) would have bevelled each corner. |
| C2 | should | fixed (14 px option) | `KS.swatch` draws the mount and its shadow outside the `rotate` group. The tapes are anchored on the cloth's turned corners. `KS.FN.sangeet.tape = {dx: [34, 43], dy: [17, 9]}`. | 1.4× crop: the mount lies square to the board and only the cloth turns (1.1°). Both tapes hold the cloth and end on the ivory mount, so neither runs onto the charcoal. The ivory margin round the cloth runs unevenly, as hand-tipped cloth does. | **Right.** It reads as cloth tipped onto a card, not a taped print. The finisher's reading of the slate is the natural one: "tipped onto a mount, and the mount onto the board". |
| C3 | should | fixed | The notes' baselines are 1403 / 1403 / 1419 / 1472. | Note ink: haldi y 1379–1413, mehendi 1379–1406, sangeet 1395–1420, reception 1448–1475. Each sits 23 px under its place line, and nothing on a function card falls below y 1475. | **Right.** The dress codes now sit with the details that a guest acts on, and the wedding's family line stays the suite's one sign-off. |
| C4 | should | fixed | `parents` `data-base` is 1132. | Ink: names 991–1072, parents 1108–1184, rule 1235–1238, date 1254–1297. That leaves 36 px under the names and 51 px to the rule. | **Right.** "son of" now reads as the groom's line, and the rule heads the details. |
| C5 | should | fixed | Wedding hosts are `class="tx"` (roman). The parents are `<i>son of</i><br>Smt. Archana &amp; Shri Devendra Tripathi`. "The Tripathi family" on the reception is roman. | 1:1: people's names are in roman and connectives in italic, on every card. Both families are on one line each, and the italic Et-ampersand is gone. | **Right.** The words are the slate's. Only the line break moved, and the 37-character line fits (516 px). |
| C6 | should | fixed | `.tx.deva.d34` is 34 px. The invocation's baseline is 178. `KS.FN.wedding.tape = {dy: 18}`. | Invocation ink y 145–179, shaped correctly at 2× and on the phone (श्री, नमः with two-dot U+0903, ॥). The air down to the tapes is about 35 px. | **Right**, with one small side effect (V1, a could). 34 px is inside brief §4.3 (28–36 px for a one-line invocation). The departure from the slate's 44 px is recorded for the art director. |
| C7 | could | fixed | `assets/brocade-cma-108090.jpg` is 1200 px, crop (885,176)–(2325,1616). The credit's `use` line is updated. | I rebuilt the crop from the museum master. The levels MAE is 4.2/255 (JPEG-level) and the mean hue shift is −0.1°. It shows at 0.417×, inside the slate's 0.38–0.44× range. On the master, the top edge (y 176) is under the frayed fringe. Every edge is cloth. | **Right.** |
| C8 | could | fixed | `.amp` margins: −.03em on the 104 px names, −.02em on the 80 px names. | Ink gaps either side of the &: wedding 26 / 28 px, haldi 21 / 20, reception 22 / 22. | Right. |
| C9 | could | fixed | `accent2` is set from the five boards (#d1ccc5, #cdceb4, #d9c4bf, #3a393a, #ddd4ca). | Each is about 1.2–1.3:1 against its own board, as quiet as the pilot's. | Right. |
| C10 | could | **declined** (handed to the Canva import) | — | — | **The decline holds.** There is no `canva.json` yet, and the import is made centrally. `tools/CANVA.md` (lines 47–60) keeps `fix_in_canva` for misread characters, and puts spacing differences in the card's `notes`. The finisher's note for the importer gives both margins (`.vis` −0.18em, `.amp`). |

The culture review raised no findings. I checked its claims independently (section 2), and they hold.

## 2. Independent must hunt

- **Facts and weekdays.** I compared every rendered line (QA text) with `slate.json` (`ver/words.cjs`).
  - All five date lines, time lines, venues and addresses are present verbatim, including U+00B7 and the U+2019 in
    "daughter’s".
  - The names, both parents' lines (Smt./Shri, one system) and #IshitaWedsUtkarsh are the slate's.
  - Recomputed weekdays: Thursday 9, Friday 10, Saturday 11, Sunday 12, Monday 13 December 2027. All are before
    Kharmas (16 December 2027).
  - The PDFs carry the same words as live text (`pdftotext`), including the Devanagari.
- **Non-Latin lines, code point by code point.** The rendered DOM text equals each `script_lines` entry exactly, and the
  only non-ASCII code points in the card bodies are U+00B7, U+2019 and the Devanagari block (no NBSP, ZWJ or ZWNJ).
  - ॥ श्री गणेशाय नमः ॥: 0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965
  - शुभ विवाह (9 code points); दर्शनाभिलाषी (12); समस्त राय परिवार (16); हल्दी 0939 0932 094D 0926 0940; मेहंदी
    092E 0947 0939 0902 0926 0940; संगीत संध्या (12); स्वागत समारोह (13).
  - `lang` is `sa` on the invocation and `hi` on the other seven. Every line is untracked, at line-height 1.55.
- **Font fallback.** The five PDFs embed only Eczar (the variable font, as Type 3) and EB Garamond Regular and Italic.
  The QA reports `fontLoaded: true` on every line.
- **Shaping.** At 1:1–2×, all of these are correct, with no dotted circle and no broken conjunct: श्री, गणेशाय, नमः,
  शुभ, विवाह, दर्शनाभिलाषी (reph), समस्त (स्त), राय, परिवार, हल्दी (ल्द), मेहंदी (े, ं), संगीत संध्या (ध्य), स्वागत (स्व)
  and समारोह (रो).
- **Phone legibility.** I looked at the 390 px renders at 1:1 and at 3×.
  - The smallest lines are EB Garamond 34 px (about 12.3 px on the phone): the hosts, the invitations, "son of", the
    parents, "Wear yellow", the hashtag and the dress code. Each reads at 10.5:1 or better in the QA.
  - The invocation at 34 px reads, and its visarga is two dots.
  - The details (date, time, place) are 44 px, at 10.5–13.1:1.
  - The headlines are 4.9–6.9:1 (large text).
  - Figures are lining in Eczar and EB Garamond.
- **Museum art used faithfully (P9, must).** I rebuilt each asset from its museum master with the stated crop and levels
  (`ver/crops.cjs`):

  | Swatch | Levels MAE (/255) | Mean hue shift | Shown at |
  |---|---|---|---|
  | wedding | 4.5 | 1.1° | 0.442× |
  | haldi | 4.2 | −0.1° | 0.417× |
  | mehendi | 4.7 | 0.4° | 0.417× |
  | sangeet | 4.3 | 1.6° | 0.429× |
  | reception | 5.1 | 0.4° | 0.429× |

  So each asset is the stated crop with levels only (no recolouring), and none is upscaled. Each is stored at twice
  its display size. All five crops lie inside the cloth, and none shows a backdrop, label or fringe. The credits match
  `catalog.json` field for field, in the museums' own wording, and no card calls a cloth Banarasi.
- **Culture.**
  - The Ganesh invocation appears once, first, on the wedding card. Its left placement is the slate's grid, as passed by
    the slate-level and culture reviews.
  - The family line दर्शनाभिलाषी / समस्त राय परिवार belongs to the hosting family.
  - The reception lists its own son first ("Utkarsh & Ishita"), as brief §3.0 "Whose card" requires.
  - The functions use "at" for ceremonies and "From" for parties.
  - There is no deity, figure or animal in any cloth.
  - Hashtag: 18 characters, CamelCase, never in a script.
- **Cut off, art, one hand.**
  - The QA reports `clipped: false` on every line.
  - All text ink lies inside x 143–932, y 145–1697.
  - Each `.art.png` is the board with its tipped swatch and a clear page below: calm and complete.
  - One axis (x 144), one swatch module, one label order, one rule and one type ladder (104 / 80 / 44 / 34) run across
    five cloths and five boards.
- **AI look.** A1–A25 pass on my own pass. No glow, gradient or one-hue ramp. The board grain is felt, not seen. The
  boards render within 3 levels of the slate's grounds.

## 3. Film, brief 6.4 sizes and safe areas, design.json

- **Contact sheet** (`films/09-kinkhab-swatchbook/out/contact.png`, 63 frames):
  - The timeline is open 3 bars, mehendi 3, sangeet 3, haldi 3, wedding 4, reception 3, close 2. That is the slate's
    order and the family's dates.
  - Frame 0 is the wedding poster: the swatch, the names and the date.
  - The invocation is in by 1 s and the venue by 4 s.
  - Each page changes by a 0.89 s fade (one transition type), and the cloth never moves.
  - The Devanagari headlines arrive by the engine's line wipe, not letter by letter.
  - The close holds the names and the date to 63 s.
  - The film reads throughout, with nothing cut off outside the cross-fades.
- **§6.4 sizes**, from the film's own text layers (`ver/ink.cjs`, ink extents):

  | Card | Date | Time / place | Names | Rule | All text ink | Names / date inside y 600–1300 |
  |---|---|---|---|---|---|---|
  | wedding | Eczar 44 | EB Garamond 44 | 104 | 3 px | x 143–932, y 145–1697 | 991–1072 / 1254–1297 |
  | haldi | 44 | 44 | 80 (hero: title 104) | 3 px | x 144–801, y 785–1413 | 1040–1103 / 1187–1230 |
  | mehendi | 44 | 44 | 80 (hero: title 104) | 3 px | x 144–749, y 785–1406 | 1040–1103 / 1187–1230 |
  | sangeet | 44 | 44 | 80 (hero: title 104) | 3 px | x 144–754, y 802–1420 | 1056–1119 / 1203–1246 |
  | reception | 44 | 44 | 80 (hero: title 104) | 3 px | x 143–767, y 790–1475 | 1117–1180 / 1256–1299 |

  - Every line is inside x 72–1008 and y 144–1700. The wedding's invocation (145) and family line (1697), and the
    reception's date (1299), are tight but inside.
  - The function cards' 80 px names follow the house reading of the 96–160 px rule (hero names only), as in the S01,
    S05, S07 and S10 verifications.
- **design.json.**
  - All five cards have `site` blocks: lettering `serif`, emphasis `names` on the wedding and `event` on the functions,
    align `left`, backdrop `none`.
  - The site's ink, soft and accent are 5.3–13.4:1 against their boards (soft 5.9–7.4:1).
  - The textZones are `{13, 36, 80, 53}` on the wedding (clear of the swatch, which ends at y 688, and above its family
    line) and `{13, 41, 80, 48}` on the functions. Both are above the importer's floors.
  - The film block is the slate's, field for field: yaman-sitar in E, seed 79, fade, particles `none` on all seven
    scenes, the slate's order, parallax 0, vignette 0, shimmer 0, grain 0.02.
  - There are five credits with museum, id, title, licence field and value, and URL.
  - S09 has no `engine_work`, so no hook layers are needed.

## 4. What remains

**V1 · could · wedding (both tapes) and sangeet (left tape) · the tape edges near their inner ends**

- **Problem.**
  - With C6's `dy: 18`, the 4° tapes sit lower at their inner ends than the cloth's top edge.
  - The tips of three or four teeth show above each wedding tape's top edge, about 1.5 px on the left and up to 3.8 px
    on the right. They read as detached crimson specks: about x 188 / 203, y 218 on the left tape, and x 551–579,
    y 223–224 on the right (8× crop `tape-edges.png`; components of 2–9 px in `specks.cjs`).
  - The sangeet's left tape (`dy` 17) leaves one faint 1 px tip at about x 219, y 146.
  - They are invisible at phone and film size, and are tiny specks at 1:1 in the Canva and print master.
- **Fix.**
  - In `assets/swatchbook.js`, set `KS.FN.wedding.tape = { dy: 12 }`. That is a 6 px lip, still under the other
    cards' 9 px. The tape edges then cover the teeth by about 2 px at their inner ends.
  - Set `KS.FN.sangeet.tape.dy` to `[15, 9]`. The left tape stays about 2.9 px inside the mount's top.
  - Re-render. At 8×, check that no tooth tip shows above either wedding tape, and that the cloth corners stay covered.
  - Confirm that the invocation keeps about 29 px of air above the left tape. The invocation stays at ink y 145–179.

**V2 · could · art director (`slate.json` and `SLATE.md` §S09) · the slate's text against the build**

- **Problem.** The slate text no longer describes the build in five places. None of them is a defect in the design: the
  finisher listed items 1–4 for the art director in `S09-fixes.md` ("For the art director"), the culture review raised
  item 5, and I find each one sound.
  1. The invocation is at 34 px. The slate says 44 px (y 150–200); brief §4.3 says 28–36 px.
  2. The haldi crop is (885,176)–(2325,1616), shown at 0.417×. The slate's own crop, (770,176)–(2370,1776), gave
     0.375×, outside its own 0.38–0.44× rule.
  3. The catalogue voice is 34 px, with the time and place at 44 px. The slate's ladder is 104 / 80 / 44 / 40, but at
     40 px the reception's date would pass y 1300.
  4. On the sangeet, the mount lies square to the board and only the cloth turns (1.1°).
  5. The reception reads "Utkarsh & Ishita". That follows brief §3.0 "Whose card", and the culture review endorsed it.
     The slate's concept says "Ishita & Utkarsh at 80 px" for every function card.
- **Fix.** No change to the design. The art director confirms the five points, or overrules any of them, and brings the
  S09 entry in `slate.json` and `SLATE.md` up to date: the invocation at 34 px; the ladder 104 / 80 / 44 / 34; the
  haldi crop and its scale; "the mount square to the board, the cloth turned on it"; and "(Utkarsh & Ishita on the
  Tripathi family's reception)" after the function cards' names.

**V3 · could · Canva importer (`designs/09-kinkhab-swatchbook/canva.json`, written at import) · wedding invocation and
all five names lines**

- **Problem.** The C10 hand-off, for when the import is made. Two pieces of spacing are CSS, so Canva's re-set text will
  lose them:
  - the `.vis` span's −0.18em right margin (−6 px at 34 px), which closes the hole between नमः and the closing ॥;
  - the `.amp` margins on the names: about 3 px at 104 px and 1.6 px at 80 px.
- **Fix.** At import, record both in each affected card's canva.json `notes`, as `tools/CANVA.md` asks for spacing
  differences. Keep `fix_in_canva` for misread characters only, and check there that the visarga in नमः comes through as
  U+0903, not as a colon. Correct the two gaps in the Canva design only with the user's approval.

## Art director's rulings (7 December 2026)

Verifier of the ruling (adversarial, independent of the finisher), 7 December 2026, 04:24–04:36 UTC. I changed nothing in the
design or film folders except the renders and film files that the two tools regenerate. Scratch scripts, crops and measurements
are in `work/S09/adv/` in the scratch folder: `geom.cjs`, `pdiff.cjs`, `edge.cjs`, `air.cjs`, `words.cjs`, `ink.cjs`, `crops.cjs`
and the crops they wrote. `old0218/` holds the pre-ruling `swatchbook.js` (git 93ac487), and `fin0414/` holds the finisher's renders.

### Verdict: PASS. AD1 is in and done well, and no must remains.

- **In the source, exactly as ruled.** `KS.FN.wedding.tape = { dy: 12 }` and `KS.FN.sangeet.tape = { dx: [34, 43], dy: [15, 9] }`,
  and the two comments above them now state the new measures.
  - It is the only change in the design folder since the verified snapshot. From git 93ac487 to HEAD only `assets/swatchbook.js`
    changed, and the working tree is clean.
- **In the render:**
  - no tooth tip shows above any of the ten tapes;
  - the cloth's corners stay covered;
  - the invocation keeps 29.0 px of air above the left tape;
  - the haldi, mehendi and reception tapes are unchanged.
- **Render.** `render-design.cjs` with PDFs ran 04:24–04:26:51.
  - 0 problems. The only warnings are the four box-only "title and invite/hosts overlap … × 25 px" warnings, as before.
  - `check.json` is identical to the 02:18 one.
  - All 15 PNGs are pixel-identical to the finisher's 04:14 render.
- **Film.** `make-film.cjs --contact-only` finished at 04:32:58: 63.0 s and 21 bars, with `warnings: []` and no warning line in the log.
- **What remains** is two coulds carried over from section 4: V2 for the art director and V3 for the Canva importer. AD1 adds nothing.

### AD1, checked

**Geometry, from the design's own code** (`geom.cjs`).
- The script loads `craft.js` and `swatchbook.js` in node and rebuilds:
  - each card's seeded pinked outline, turned about the swatch centre as the SVG `rotate` turns it;
  - both tape polygons, with their seeded end cuts, at ±4°.
- "Cover" is the least distance from a tape's top edge down to the cloth, over the edge's whole span. A negative cover means
  cloth shows above the tape.
- The script also rasterises the cloth and the tape at 16× around each tape. Any exposed cloth that is not joined to the rest of
  the cloth counts as a detached speck.
- It was run on the pre-ruling script and on today's:

| Tape | dy | Least cover | Tips above the tape | Detached cloth (16×) | Tape's highest point | Corner: under the top edge / above the bottom edge |
|---|---|---|---|---|---|---|
| wedding, left | 18 → 12 | −2.04 → **3.95 px** | 3 → 0 | 3 → 0 | y 213.98 → 207.98 | 0.69 → 6.69 px / 29.31 px |
| wedding, right | 18 → 12 | −3.39 → **2.57 px** | 4 → 0 | 3 → 0 | y 219.99 → 214.00 | 1.07 → 7.04 px / 28.96 px |
| sangeet, left | 17 → 15 | −0.24 → **1.75 px** | 1 → 0 | 2 → 0 | y 140.76 → 138.76 | 2.74 → 4.74 px / 31.26 px |
| the other seven | 9 (unchanged) | 5.08–7.33 px, unchanged | 0 | 0 | unchanged | 9.6–12.9 px under the top edge |

- These numbers agree with the finisher's table to 0.01 px.
- The sangeet's left tape now lies 2.76 px inside the mount's top edge (the ruling says "about 2.9 px") and 8.47 px inside its
  left edge. Both sangeet tapes stay on the ivory.

**In the render.**
- **Pixel diff against the 02:18 renders** (the finisher's copies in `work/S09/ad/before/`):
  - The wedding differs only inside x 110–205, y 207–256 and x 546–642, y 214–262.
  - The sangeet differs only inside x 137–230, y 138–183.
  - Those are the three changed tapes.
  - The haldi, mehendi and reception `.art.png` are pixel-identical, and so are the mehendi and reception `.full.png`.
  - The haldi `.full.png` differs only on the edges of its three Eczar lines, as the finisher recorded. Its art is identical,
    and today's render reproduces the 04:14 render exactly.
- **The band along each tape's top edge** (`edge.cjs`):
  - The band runs from 3.5 px above the edge to 0.5 px below it, over the edge's span.
  - Each pixel is compared with the line between the page colour above (the board, or the sangeet's mount) and the linen.
  - Before: crimson pixels up to 292 and 299 from that line above the two wedding tapes (13 and 36 pixels over 20), and a pink
    pixel at 45 at (219, 146) on the sangeet.
  - Now: the worst pixel on all ten tapes is 9.7 on the light boards and 4.5 on the mount. That is board grain and weave, and no
    pixel is over 20.
- **8× crops of the inner ends of all ten tapes**, with before and after for the three changed ones (`c1-inner-ends-8x.png`):
  - no tip shows above any tape;
  - beside each inner end the teeth are whole and joined to the cloth.
- **4× crops of the three changed tapes, whole** (`c3-changed-tapes-4x.png`): each crosses its corner with linen above the cloth,
  and no cloth shows at a corner.
- **The PDF proofs**, rasterised at 768 dpi (8×) at the three changed inner ends (`c4-pdf-inner-ends-8x.png`): the same result,
  so the print proof is clean too.

**The wedding's invocation.**
- Its ink (the full render minus the art) is rows 145–178, x 144–395.
- The left tape's highest point is its raised outer corner, y 207.98 at x 116.7. The render's first linen row is 208.
- So the air is 29.0 px, as the ruling asks. Directly under the ink (column 146) it is 31.1 px.
- The right tape's top is at y 214, to the right of the invocation's last glyph.
- At 2× in context (`c2-wedding-top-2x.png`), the line has clear air, and the tapes cross the corners with a small lip, as on the
  other pages.

### Must hunt on the changed cards (wedding, sangeet)

What I looked at:
- both full cards (`full-wedding-sangeet-50.png`);
- both phone renders at 390 px (`phone-wedding-sangeet.png`);
- both `.art.png` (`art-wedding-sangeet-40.png`);
- the Devanagari at 2× (`c5-deva-2x.png`);
- the top strip of all five pages at 1:1 (`c6-five-tops-1.5x.png`);
- the crops above.

Findings:
- **Words.** `words.cjs` compares the QA text of all five cards with `slate.json` S09.
  - Every date, time, venue and address line is the slate's, verbatim, with U+00B7 and U+2019 where the slate has them.
  - The weekdays are recomputed: Thursday 9 December to Monday 13 December 2027.
  - The hosts and both parents' lines are the words in the slate's `people` block.
  - The sangeet's dress line is the slate's note.
  - All eight Devanagari lines match `script_lines` code point for code point. For example:
    - the invocation: 0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965;
    - संगीत संध्या: 0938 0902 0917 0940 0924 0020 0938 0902 0927 094D 092F 093E.
- **Fonts.**
  - Every line is Eczar or EB Garamond, with `fontLoaded: true`. No line is tracked.
  - The invocation is `lang="sa"`, and the other Devanagari lines are `lang="hi"`.
  - The two PDFs embed only Eczar, EB Garamond Regular and EB Garamond Italic.
- **Shaping.** At 2× all of these are correct, with no dotted circle: श्री, नमः (two-dot visarga), ॥, शुभ विवाह, दर्शनाभिलाषी
  (reph), समस्त (स्त), राय परिवार and संगीत संध्या (anusvara, ध्य).
  - pdftotext splits संगीत संध्या at the anusvara. That is an extraction quirk of the PDF's Type 3 Eczar. The card's text and
    its shaping are right.
- **Phone.**
  - Every line reads at 390 px, including the 34 px lines (about 12 px on the phone).
  - The tapes read as two small linen strips over the corners.
- **Nothing is cut off.** The QA reports `clipped: false` on every line.
- **Art.** Each `.art.png` is the board with its tipped-on swatch (on the sangeet, the mount) and clear board where the text was:
  complete and calm.
- **One hand.**
  - At 1:1 the five pages carry the same tape, laid the same way at ±4° across each top corner.
  - The wedding's 6 px lip, against 9 px on the other pages, does not read as a difference.
- **AI look.** Nothing looks generated.
  - The change moves two strips of drawn linen, by 6 px and 2 px.
  - The specks it removes were the only detached marks on the pages.

### Film, brief 6.4 and the site block

**Contact sheet** (63 frames, looked at).
- Frame 0 is the wedding poster: the swatch, Ishita & Utkarsh, and Sunday, 12 December 2027.
- The invocation is in at 1 s.
- The pages change by fades, in the slate's order: mehendi, sangeet, haldi, wedding, reception.
- The close holds the names and the date to 62 s.
- Nothing is cut off outside the fades.
- My run's files match the finisher's 04:20 run, which came after the 04:14 source change:
  - `film.json`, `beats.json`, `index.html`, every `layers.json` and every layer PNG are byte-identical;
  - the contact sheet is pixel-identical.
- The film's swatch layers carry the new tapes:
  - on the wedding, the swatch layer starts at row 208 over the left tape and row 214 over the right;
  - the board and swatch layers recompose to each card's `.art.png` within 3 levels.

**§6.4 on the changed cards.** Measured from the film's own text layers, placed by `layers.json` (`ink.cjs`):

| Card | Date | Time / venue | Names | Rule | All text ink | Names / date inside y 600–1300 |
|---|---|---|---|---|---|---|
| wedding | Eczar 44 px | EB Garamond 44 px | 104 px | 3 px | x 143–933, y 145–1697 | 991–1072 / 1254–1297 |
| sangeet | Eczar 44 px | EB Garamond 44 px | 80 px (the hero is the 104 px title) | 3 px | x 144–754, y 802–1420 | 1056–1119 / 1203–1246 |

- All text is inside x 72–1008 and y 144–1700, unchanged by AD1.
- The wedding's invocation (at y 145) and family line (at y 1697) are tight but inside.

**design.json.** The site blocks still fit the art.
- The art changed only at y 207–262 on the wedding and y 138–183 on the sangeet.
- That is far above the text zones:
  - the wedding's zone (`{13, 36, 80, 53}`) starts at y 691;
  - the sangeet's zone (`{13, 41, 80, 48}`) starts at y 787.
- Inside both zones the `.art.png` is clear board. The worst pixels are 12 and 13 from the board colour, which is pulp grain.
- The art above each zone ends at row 685 on the wedding and row 764 on the sangeet (its mount).
- The site palettes are measured against the board, and the board did not change.
- The film block is untouched.

### What remains

AD1 leaves nothing to fix. Two coulds from section 4 are still open, and neither blocks shipping:

**V2 · could · art director (`slate.json` and `SLATE.md` §S09).**
- The S09 entry has not changed in either file since the slate was verified (commit 5e47375, 23:39), so it still differs from
  the build in the five places V2 lists. In V2's order, the slate's words against the build:
  1. the invocation "in Eczar at 44 px (y 150–200)"; the build sets it at 34 px, ink y 145–178;
  2. the haldi crop (770,176)–(2370,1776), "shown at 600 px (0.375×)"; the build crops (885,176)–(2325,1616), at 0.417×;
  3. the ladder "104 / 80 / 44 / 40 px", with EB Garamond "the catalogue voice at 40 px"; the build's catalogue voice is
     34 px, with the time and place at 44 px;
  4. the sangeet's swatch "tipped onto an ivory #efe9dd mount … and the mount onto the board". It never says the mount lies
     square to the board while only the cloth turns 1.1°, as built;
  5. "Ishita & Utkarsh at 80 px" on every function card; the reception reads "Utkarsh & Ishita".
- The Devanagari sizes are otherwise as the slate says: दर्शनाभिलाषी and समस्त राय परिवार are at 44 px.
- It also differs in a sixth place, which the finisher found. The slate breaks the groom's parents as "son of Smt. Archana & /
  Shri Devendra Tripathi", on two lines. The card reads "son of" over "Smt. Archana & Shri Devendra Tripathi".
- AD1 itself needs no slate change.
- **Fix.** As in V2: the art director confirms or overrules each point, and brings the S09 text in `slate.json` and `SLATE.md`
  up to date.

**V3 · could · Canva importer (`canva.json`, written at import).** Unchanged.
- **Fix.** At import:
  - record the `.vis` margin (−0.18em) in the wedding's `notes`;
  - record the `.amp` margins in the `notes` of all five names lines;
  - check that the visarga in नमः arrives as U+0903, not as a colon.

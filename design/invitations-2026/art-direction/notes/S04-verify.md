# S04 Nani’s Phulkari: verifier’s verdict

## Round 1 (7 December 2026, UTC)

Verifier: adversarial, independent of the designer, both reviewers and the finisher. I edited nothing in the design or
film folders. My crops and scripts are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S04/verify/`.

**Read:** PRODUCTION.md and STUDIO.md in full; the S04 entry in `slate.json` and its section in `SLATE.md`; brief
§6.3–6.5; `S04-review-craft.md`, `S04-review-culture.md` and `S04-fixes.md`; the film sections and the suite summary of
`S04-design.md`; the five cards, `assets/phulkari.js`, `assets/phulkari.css` and `design.json`.

**Ran:**
- `render-design.cjs` with PDFs, at 02:42 UTC on the current files: 0 problems, 0 warnings, exit 0.
- `make-film.cjs --contact-only`: 63.0 s, 21 bars at 84 bpm, timeline open 3 / Maiyan 3 / Mehndi 3 / Jaggo 3 /
  Anand Karaj 4 / Reception 3 / close 2, `warnings: []`.

**Looked at:** the sheet, the phone sheet, the five `.art.png` as one strip and the contact sheet, once each. Then
zoomed crops of:
- the band and its stitch (2×), the italic lines (1.5×), the names and the details (1×);
- the bagh (4×, and 4× of the phone render);
- the Maiyan panel (0.6×) and its stitch corners (2×);
- ਮਾਈਆਂ, ਮਹਿੰਦੀ and ਜਾਗੋ (1×);
- the Mehndi corners (2×);
- the gaagar (2.5×; the phone render at 3×; the lamps at 4×);
- the Jaggo strip’s hem ends (2.5×) and its right-edge stitch (2×, and the phone render at 5×);
- the Reception hem (2×);
- the stitch on all five phone renders (3×).

**Measured:**
- every text line against the slate, code point by code point, and the weekdays (computed);
- every QA box against brief §6.4;
- the ink margins of all 43 film text images;
- the new `jaggo-strip.png` against the museum file (a per-channel linear fit);
- each card’s site palette against its `.art.png` inside its declared `textZone`;
- the bagh’s markup, by running `NP.bagh` in node.

## Verdict: not yet. Two musts remain, each a one-line fix

The design is close to shipping and is studio-grade where it matters.
- The cloth is the museum’s own pixels: the new Jaggo strip fits the source at a slope of 0.990–0.996 and an offset
  under 1 level.
- The stitch now reads as thread on every phone render.
- The gaagar is no longer clip-art.
- Every word, weekday and Gurmukhi code point is the slate’s.

Two things still break a written rule, and both are cheap to fix:
- the bagh’s film hook is not in the handbook’s markup (V1);
- the Mehndi’s site accent is under STUDIO’s 4.5:1 floor (V2).

The finisher’s fixes and declines otherwise hold.

## Remaining findings

| id | sev | card | where | problem | fix |
|---|---|---|---|---|---|
| V1 | must | wedding (Anand Karaj) | `NP.bagh` in `assets/phulkari.js` (lines 364, 369, 371); the hook comments in `phulkari.js` (header lines 21–25), `wedding.html` (lines 17–18), and `S04-design.md` §3 | **The bagh’s hook is not in the handbook’s form.** PRODUCTION (“Engine hooks”) asks for each stroked row as its own `<path>` carrying `data-step="1"`, `"2"`, …, with “a stroke drawn as several paths shar[ing] one number”. The finisher’s rewrite (C3) moved the number onto nine wrapper `<g data-step>` elements. Run in node, `NP.bagh(540, 1550)` emits nine `g[data-step]` and **zero** `path[data-step]`. The slate files the stitching as committed central engine work, built to this contract; S03’s alpana carries `data-step` on its paths. Built that way, the engine finds no step on S04’s paths, and the Anand Karaj scene’s one special move, the bagh stitching itself, silently does not happen. `S04-fixes.md` asks the central build to “animate them per group”. That pushes a contract change onto central instead of meeting the contract. The notes also disagree: `S04-design.md` §3 still describes “nine stroked `<path data-step>`, 3 px floats”. | In `NP.bagh`, put the step on the paths and take it off the wrapper. Line 364: `<path class="h" data-step="${m}" d="…"`. Line 369: `<path class="h" data-step="${m}" …/><path class="v" data-step="${m}" …/>`. Line 371: `passes += \`<g class="pass">${inner}</g>\`;` (no `data-step` on the `g`, so a generic `[data-step]` selector cannot match a pass twice). Make the `phulkari.js` header, the `wedding.html` comment and `S04-design.md` §3 say the same thing: nine passes; each pass’s `path.h` and `path.v` share one `data-step` from 1 to 9; pass 5 is a single path. Correct the central-work note in `S04-fixes.md` to match. Re-render (the pixels do not change), re-run `make-film --contact-only`, and check in node that 17 `path[data-step]` and no `g[data-step]` come out. |
| V2 | must | mehendi (Mehndi) | `design.json`, `cards[MEHENDI].site.palette.accent` (#e4a03c) | **The site accent is under the 4.5:1 floor.** STUDIO (design.json) requires the site’s text colours, ink, soft and accent, “each at least 4.5:1 against the art inside the text zone”. Measured on `mehendi.art.png` inside the declared zone {10, 40, 80, 36}, kesri is 4.46:1 against the zone’s mean and 4.27:1 against its lightest 0.5%. The card stock’s light tooth lifts the green ground above the flat #2d4630, where the figure would be 4.63:1. The other 14 site text colours all pass: the lowest are the Maiyan soft at 4.94 and the Reception accent at 5.08. | Set the Mehndi `site.palette.accent` to **#e6a94f**: kesri mixed 12% toward the card’s cream ink. It measures 4.83:1 against the zone’s mean and 4.62:1 against its lightest 0.5%, and it is still the suite’s kesri. #e6a74c (10%; 4.75 and 4.55) is the lightest move that clears the floor. Leave the card itself unchanged: it sets no kesri text on the Mehndi. |
| V3 | could | all (design.json) | `design.json` `concept` | The published concept says “Alegreya italic and roman at one size for everything else”. Since C8 the formal pair also use 32 px for the hosts, invitation and parents, so the sentence is no longer true. | Replace that phrase with “Alegreya italic and roman for everything else (40 px for the date, time and place; 32 px for the formal cards’ hosts, invitation and parents)”. |

## The review findings, checked in source and render

| id | sev | finisher | source | render | verdict |
|---|---|---|---|---|---|
| C1 | must | fixed | `NP.gaagar` rewritten. Horizontal floats 6 px on a 9 px pitch follow the belly’s ellipse, clipped to the silhouette. Vertical floats on the neck and the foot. Two chevron bands. The underlay shows in the valleys. Five diyas: three in front at x 0 and ±38, two behind at ±19 and 0.85×. Each flame is 3–4 satin floats with a core float. The hooks `g.gaagar`, `path.gaagar-body` and `g.diya[data-diya]` > `path.flame` / `path.core` are kept. | At 2.5× it reads as a darned pot. The lamps stand round the rim, two behind and partly hidden, not in a row. On the phone (3×) it reads as a striped brass gaagar with five lamps, not a stock icon. No glow or gradient. | **holds** |
| C2 | should | fixed (madder over gold declined) | `NP.ST`: dashes 14–22, gaps 8–14, 4 px thread, turned 3–5°, sag 0.5–1, inset wander ±3 at 120 px knots, 2–3 ply lines, 40% shadow. | At 2× it is thread: dashes off one track, pinched ends, clean gaps. At phone 3× it is a dotted line on all five cards. On the Jaggo’s gold strip it shows at 2× and at phone 5×. | **holds**. The decline is sound: the gold floss is darker than the kesri, and the stitch shows on it. |
| C3 | should | fixed | Floats 7.5 px thick on a 10 px pitch. Two directions in two tones (#F2C46B, #E6B254). `path#bagh-ground` is kept. Nine passes. | At 4× it is floss, faceted the way bagh darning catches light, not bevelled bars. On the phone it reads as a darned diamond, not a plain rhombus. | **holds as art**. The hook markup is V1. |
| C4 | should | fixed | `NP.bagh(540, 1550)`. | The diamond’s ink runs y 1502–1598, 79 px under the address’s ink, with 322 px of foot below it. | **holds** |
| C5 | should | fixed | `np-g24` on the parents line, `np-g112` on the date. | Parents box y 1017–1099, under the groom (882–1013). The date sits at 1205–1260, as the plan asks. | **holds** |
| C6 | should | fixed (merlot ground declined) | `edge: {crest: 2, crestA: 0.18, shadow: [0.35, 0.3]}`. | At 2× the band’s top reads as a turned hem on the card, and the stitch sits on the cloth. | **holds**. The decline is sound: #6b1b1a is the slate’s per-function ground. |
| C7 | should | fixed | `.np-160`, line-height 1.5. The Maiyan panel is 13 px lower (a listed departure). | ਮਾਈਆਂ, ਮਹਿੰਦੀ and ਜਾਗੋ are 160 px, correctly shaped, and inside their columns. | **holds** |
| C8 | should | fixed | `.np-32` on the hosts, invitation and parents of both formal cards. | 96 : 32 = 3 : 1. 32 px is above §6.4’s 30 px for other details. These lines read on the phone sheet. | **holds** |
| C9 | should | fixed | `"bpm": 84` in the film block. | make-film: 63.0 s, `warnings: []`. | **holds**. Clearing 84 bpm with the music team stays open, as central work. |
| C10 | should | fixed | The asset is `jaggo-strip.png` at 120 × 1890 with an alpha hem, placed at y 14–1904. Its credit names the png and the crop, and the old jpg is gone. | At 2.5× both ends show the shawl’s own hem, with the stitch following the slope. Against the museum file the fit is a slope of 0.990–0.996 and an offset of at most 0.6, with a median residual of 1.7–2.0 levels: levels only, no retouching. | **holds** |
| C11 | could | recorded (Canva note declined) | `print_limit` is in `design.json`. | – | **holds**. The decline is sound: Canva is central. |
| C12 | could | fixed | ੴ’s line box is at y 380–467. | 44 px of clear ground under the band. | **holds** |
| C13 | could | declined | – | At sheet scale I also read the lozenge as a fish. | **The decline is sound.** The slate keeps the lozenge by name. It is the cloth’s own darning, and a fish is not a problem motif for a Punjabi Sikh family. |
| C14 | could | fixed | `NP.panel`: edge wobble, crest, fold and a soft shadow. The Jaggo’s hem ends are exempt. | A shadow, never a glow, on all five cards. | **holds** |
| C15 | could | declined | – | ੴ fades up whole at 1 s and leads the Anand Karaj scene at 35 s. | **The decline is sound.** The engine builds the poster and close layers. |
| W1 | should | fixed | “daughter of Sardarni Rajwinder Kaur & / Sardar Jaspal Singh Dhillon”: the slate’s `people.bride_parents` word for word, `data-role="parents"`, group 3. | It sits in its place under the bride. The film brings it in with the names (contact sheet 47–49 s). | **holds** |
| W2 | could | fixed | `np-kesri` on the invocation. | 5.54 : 1. It reads as type, 51 px under the stitch. | **holds** |
| W3 | could | fixed | – | I re-ran the contact sheet: the same 63.0 s, with no warnings. | **holds** |

## My own hunt for musts

- **Facts and words.**
  - Every line on the five cards is the slate’s or the reviewed English. The date, time and venue lines match
    `events[]` exactly.
  - Both parent lines are `people.*_parents` word for word.
  - The weekdays are right, computed at UTC noon: Thursday 18, Friday 19, Saturday 20, Sunday 21 and Monday 22 November
    2027.
- **Gurmukhi.**
  - All four runs are identical to `script_lines`: ੴ U+0A74; ਮਾਈਆਂ 0A2E 0A3E 0A08 0A06 0A02; ਮਹਿੰਦੀ 0A2E 0A39 0A3F 0A70
    0A26 0A40; ਜਾਗੋ 0A1C 0A3E 0A17 0A4B.
  - Each is `lang="pa"`, in Tiro Gurmukhi (loaded), untracked, at line-height 1.55 or 1.5.
  - In crops: ੲ with its bihari and the bindi on the kanna; the sihari before ਹ with the tippi; the hora on ਗ; ੴ whole.
    No dotted circle and no fallback face.
  - No other non-Latin text.
- **AI look and clip-art.**
  - None. The cloth is photographed museum textile at its own tones.
  - The two drawings, the bagh and the gaagar, are flat floss tones with the card’s tooth.
  - No glow, sparkle, bevel, gradient, Khanda, Golden Temple, Guru or person.
- **Phone.**
  - The smallest text is 32 px (about 11.6 px on a 390 px phone). It is legible on the phone sheet and meets P21.
  - Every line has contrast of 5.0 : 1 or more; the QA’s lowest is the kesri on the Reception.
- **Cut off.** Nothing on the cards, and every film text image keeps 17 px or more of clear margin round its ink.
- **Text-free art.** All five `.art.png` are complete, calm pieces with a clear area where the text was. The site
  `textZone` on each card stays clear of the cloth, the bagh and the gaagar.
- **One hand.**
  - One idea: a real phulkari, cut straight, run off a different edge of each card and tacked.
  - One type system, one stitch, one grain.
- **Brief §6.4, on every card.**
  - Date, time and venue are Latin at 40 px.
  - Other details are 32 px or more, and the small caps are 40 px CSS.
  - Names are 96 px.
  - All text is inside x 72–1008 and y 144–1700.
  - Names and dates are inside y 600–1300: names 738–1013 and dates 1205–1260 on the formal pair; headlines 827–987
    and dates 1119–1174 on the poster cards.
- **design.json** is complete:
  - five cards, each with a `site` block: lettering, emphasis, align, backdrop, a palette with all four keys, and a
    `textZone` that meets the importer’s minimum;
  - the film block (preset, tonic, seed, arch transition with the cusped arch, particles `none` on all seven scenes,
    parallax 0, vignette 0, shimmer 0, grain 0.03, gold, paper, bpm), with no `order` because none is needed;
  - five credits with museum, accession id, title, licence field and value, URL, crop and credit line;
  - `print_limit`.

  Site palette contrast is the one exception (V2).
- **Film.**
  - Frame 0 is the finished poster: band, names, “and”, date and bagh.
  - One transition type, the cusped arch.
  - No particles.
  - Gurmukhi arrives by line.
  - The close holds on the names and the date.

## For the art director (unchanged)

The slate departures listed in `S04-fixes.md` (“For the art director”) are each sound in the render, and each still
needs sign-off. The Maiyan’s madder thread in place of #c98a1f belongs with them. Clearing the 84 bpm tempo with the
music team is still open.

## To ship

Fix V1 and V2; V3 is optional. Then re-render (0 problems), re-run the contact sheet (no warnings), and confirm the bagh
markup in node: 17 `path[data-step]` and no `g[data-step]`. Nothing else stands between this design and release.

## Round 2 (7 December 2026, UTC)

Verifier: adversarial, independent of the designer, both reviewers and the finisher. I edited nothing in the design or
film folders; my render and contact sheet rewrote only tool output, which git ignores. My crops and scripts are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S04/verify2/`.

**Read:**
- round 2 of `S04-fixes.md`, both reviews again, and my round 1;
- the round-2 changes to `assets/phulkari.js`, `design.json` and `wedding.html` (in the 03:16 UTC snapshot; no S04
  design file has changed since 02:55);
- `S04-design.md` §1.3 and §3, the S04 slate entry, and PRODUCTION.md and STUDIO.md in full;
- for the website, `tools/make-site-pack.cjs` (`zone()`), `docs/template-packs.md`, and
  `src/lib/templates/layouts/artwork.tsx` with `shared.tsx`, to see where the site sets its text inside a `textZone`.

**Ran:**
- `render-design.cjs` with PDFs, at 03:05 UTC: 0 problems, 0 warnings, exit 0. All 23 files in `out/` are
  byte-identical to the finisher’s round-2 render, whose 17 PNGs were in turn identical to round 1’s.
- `make-film.cjs --contact-only`, at 03:10 UTC: 63.0 s, 21 bars at 84 bpm, timeline open 3 / Maiyan 3 / Mehndi 3 /
  Jaggo 3 / Anand Karaj 4 / Reception 3 / close 2, holds 6 / 6 / 6 / 8 / 6, `warnings: []`, exit 0.
- `NP.bagh(540, 1550)` in node, with `craft.js` and `phulkari.js` loaded in a vm.
- Every text line against the slate, code point by code point, and the weekdays (computed); every QA box against brief
  §6.4; each card’s site palette against its `.art.png` inside its `textZone`; the five credits against
  `research/museum/catalog.json`.

**Looked at:** the sheet, the phone sheet, the five `.art.png` with their site zones drawn on, and the contact sheet,
once each. Then zoomed crops of: the 32 px lines on the phone renders; the band, its nazar diamond and ੴ; the bagh and
the gaagar; ਮਾਈਆਂ, ਮਹਿੰਦੀ and ਜਾਗੋ.

## Verdict (round 2): not yet. Both musts are fixed; one should remains, one value in design.json

- V1 and V2 are fixed and hold in source, in node and in the render, and V3 is applied.
- The render ends with 0 problems and the film with no warnings. Every word, weekday and Gurmukhi code point is still
  the slate’s, and my own hunt found no must.
- One should remains (V4). On the Anand Karaj card’s website the text zone runs to 4 px above the bagh diamond, so the
  site sets its last line on the closing mark. It is my own round-1 miss: I checked that each zone was clear of the art,
  not where the site’s text lands inside it.
- V5 is a could: the concept’s type sentence still leaves out two uses of the small-caps cut.

## Round 1 findings, checked again

| id | sev | finisher | source | render and measure | verdict |
|---|---|---|---|---|---|
| V1 | must | fixed | `NP.bagh` (lines 346–347, 368, 373): both paths of pass m carry `data-step="${m}"` (pass 5 is one `path.h`), and the wrapper is a plain `g.pass`. The `phulkari.js` header (lines 21–25), the `wedding.html` comment (lines 17–19), `S04-design.md` §3 (§1.3 now points to it) and the central-work note in `S04-fixes.md` (the request to animate per group withdrawn) all say the same. | In node: 17 `path[data-step]`, 0 `g[data-step]`, 9 `g.pass`. In document order the steps run 1h 1v 2h 2v 3h 3v 4h 4v 5h 6h 6v 7h 7v 8h 8v 9h 9v, never decreasing. `path#bagh-ground` and `g#bagh-rows` are kept, and the ink is still x 492–588, y 1502–1598. The PNGs are byte-identical, and the film export still writes `L2-bagh-diamond.png` as its own layer. | **holds**. The hook now meets the handbook; the stitching itself stays central work. |
| V2 | must | fixed | `cards[MEHENDI].site.palette.accent` is #e6a94f, as proposed. | Inside {10, 40, 80, 36} on `mehendi.art.png`: 4.82:1 against the zone’s mean and 4.62:1 against its lightest 0.5%. All 15 site text colours now pass; the lowest are the Maiyan soft (4.94, worst 4.77) and the Reception accent (5.08, worst 4.91). The card sets no kesri text on the Mehndi, so no card pixel moves. | **holds** |
| V3 | could | applied | The type sentence now reads “Alegreya italic and roman for everything else (32 px for the formal cards’ hosts, invitation and parents; 40 px for every other line, the date, time and place among them)”. | True to the QA: every Alegreya italic or roman line on the five cards is 32 or 40 px. | **holds**. The clause before it is still short of the cards (V5). |

The review findings C1–C15 and W1–W3: the round-2 changes touch only the bagh’s markup, the Mehndi accent and the
concept, and the PNGs are byte-identical, so my round-1 table stands as written. The five declines (C2’s madder over
gold, C6’s merlot ground, C11’s Canva note, C13’s lozenge, C15’s ੴ in the film’s poster and close) remain sound for the
reasons given there.

## Remaining findings (round 2)

| id | sev | card | where | problem | fix |
|---|---|---|---|---|---|
| V4 | should | wedding (Anand Karaj) | `design.json`, `cards[WEDDING].site.textZone`, now {x 12, y 19, w 76, h 59} | **The website sets its last line on the bagh.** The site lays out a names card (emphasis `names`, align `center`, backdrop `none`) in a box at the zone’s exact percentages (`artwork.tsx`, `data-text-zone`; with no backdrop the content box is `fill`, inset 0), as `justifyContent: 'space-between'` over three blocks. Block c (the divider, the event title, the date and time, the venue with its Maps pill, any dress line and hashtag) therefore ends flush on the zone’s bottom edge, centred over the bagh. That edge is y 1497.6 px; the bagh’s top point is y 1502, 4.4 px below it, under 2 CSS px on a 390 px phone. At the top the zone starts at y 364.8, 25 px under the band’s edge at y 340, where the card itself leaves 40 px above ੴ. The card is fine: its own address box ends at y 1428, 74 px above the bagh. Contrast is not the issue; all three colours clear 4.5:1 in this zone. | Set the wedding `site.textZone` to `{"x": 12, "y": 20, "w": 76, "h": 54}`: y 384–1421 px, the card’s own text block (y 380–1428), 44 px under the band and 81 px above the bagh. It clears the importer’s 55×45 minimum for a names card. Measured on `wedding.art.png` inside it, ink #f3ead7 is 10.26:1 (lightest 0.5%: 9.78), soft #cdbfa6 6.78 (6.46) and accent #e4a03c 5.49 (5.23). The site sizes its text as the smaller of a share of the zone’s width and of its height, so the text keeps its proportion to the zone and shrinks by at most 8.5% (54/59). No card pixel changes: re-render (0 problems) and re-measure the three colours. |
| V5 | could | all (design.json) | `design.json` `concept`, the type sentence | The concept says “Alegreya in its true small-caps cut for the names, Alegreya italic and roman for everything else”, but the cards also set the cut for the Reception’s head (“Reception”, `.np-head`, Alegreya SC 500 at 56 px) and for the Milni and Anand Karaj labels in the wedding’s time line (`.np-lab`, Alegreya SC 400 at 40 px). | Replace that phrase with “Alegreya in its true small-caps cut for the names, the Reception’s head and the Milni and Anand Karaj labels, Alegreya italic and roman for everything else”. The parenthesis after it stays as it is. |

## My own hunt for musts (round 2): none found

- **Facts and words.**
  - Every line on the five cards is still the slate’s or the reviewed English, character for character. The date, time
    and venue lines match `events[]`, and both parent lines are `people.*_parents` word for word.
  - The weekdays, recomputed: Thursday 18, Friday 19, Saturday 20, Sunday 21 and Monday 22 November 2027.
- **Gurmukhi.**
  - All four runs are identical to `script_lines`: ੴ U+0A74; ਮਾਈਆਂ 0A2E 0A3E 0A08 0A06 0A02; ਮਹਿੰਦੀ 0A2E 0A39 0A3F 0A70
    0A26 0A40; ਜਾਗੋ 0A1C 0A3E 0A17 0A4B.
  - Tiro Gurmukhi is loaded on every run and never tracked. In crops the sihari, tippi, bihari, bindi and hora sit right,
    and ੴ is whole, in kesri and optically centred. No dotted circle and no fallback face.
- **AI look and clip-art.** None.
  - The cloth is the museum’s photographs at their own tones, with the nazar diamond and the pieced seam left in.
  - The bagh and the gaagar read as darned floss with the card’s tooth.
  - No glow, gradient, foil, figures, Khanda or Golden Temple.
  - The Maiyan lozenge still reads a little like a fish at sheet scale; the C13 decline stands.
- **Phone.** The smallest text is 32 px (11.6 px on a 390 px phone) and reads on the phone sheet. The lowest contrast on
  any line is 5.0:1, the Reception’s kesri head and its “and”.
- **Cut off.** Nothing, on the cards or in the film’s text images.
- **Text-free art.** All five `.art.png` are complete, calm pieces. Four site zones sit on plain ground with room to
  spare; the fifth is V4.
- **One hand.** One cloth, one stitch, one type system and one grain across five grounds.
- **Brief §6.4, on every card.** No flags.
  - Date, time and venue are Latin at 40 px; other details are 32 px or more; names are 96 px; the Gurmukhi headlines
    are 160 px.
  - All text is inside x 72–1008 and y 144–1700.
  - Names and dates are inside y 600–1300: names 738–1013 and dates 1205–1260 on the formal pair; headlines 827–987
    and dates 1119–1174 on the poster cards.
- **design.json** is complete:
  - five cards, each with a full `site` block (lettering, emphasis, align, backdrop, a four-key palette, and a
    `textZone` over the importer’s minimum);
  - the film block (`pahadi-bansuri`, D, seed 37, the cusped arch, particles `none` on all seven scenes, parallax 0,
    vignette 0, shimmer 0, grain 0.03, gold, paper, bpm 84);
  - five credits that match the catalogue field for field (1940.595 and 1925.475, CC0, the Cleveland credit line), one
    for each asset image;
  - `print_limit`.

  Site contrast now passes on every card; V4 is placement, not contrast.
- **Film.**
  - Frame 0 is the finished poster.
  - ੴ arrives whole at 1 s.
  - One transition, the cusped arch.
  - No particles.
  - The Gurmukhi headlines ink in by line.
  - The close holds the names and the date.

## For the art director (round 2)

- The slate departures listed in `S04-fixes.md` (“For the art director”) and the Maiyan’s madder thread in place of
  #c98a1f still need sign-off.
- The Mehndi site accent is now #e6a94f (kesri mixed 12% toward the card’s cream ink): a website-only change, worth a
  glance.
- Clearing the 84 bpm tempo with the music team is still open.
- For central only: the film’s `cards/wedding/L1-cloth.png` is not bit-stable between runs.
  - Against the finisher’s run, its rows 0–339 (the band photograph) differ in 13% of pixels, by at most 6 levels
    (mean 1.08): Chromium resampling the 2× band image.
  - Against round 1, `sangeet/T2-date.png` also differs, by anti-aliasing, and the contact sheet by at most 5 levels.

  A byte-level comparison of film layers will flag both. Neither is a design change.

## To ship (round 2)

Apply V4 (one value in `design.json`); V5 is optional. Then re-render (0 problems; no card pixel should move) and
re-measure the wedding site colours inside the new zone. The film engine does not read `textZone`, so the contact sheet
need not be re-run. Nothing else stands between this design and release.

## Round 3 (7 December 2026, UTC)

Verifier: adversarial, independent of the designer, both reviewers and the finisher. I edited nothing in the design or
film folders; my render, contact sheet and site pack rewrote only tool output (the pack went to scratch). My crops and
scripts are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S04/verify3/`.

**Read:**
- PRODUCTION.md and STUDIO.md in full; the S04 entry in `slate.json` and its section in `SLATE.md`;
- both reviews, all three rounds of `S04-fixes.md`, and my rounds 1 and 2;
- the five cards, `assets/phulkari.css` and `assets/phulkari.js` (unchanged since 02:53 UTC);
- `design.json`, and its diff against git HEAD (round 2): the wedding zone’s `y` and `h`, and the concept’s type
  sentence. Nothing else changed: no card, asset, film-block, credit or `file`/`function` line;
- `zone()` in `tools/make-site-pack.cjs`.

**Ran:**
- `render-design.cjs` with PDFs, 03:32–03:33 UTC: 0 problems, 0 warnings, exit 0. All 23 PNG and JSON files in `out/` are
  byte-identical (sha1) to the finisher’s 03:29 render, so no card pixel has moved since my round 1.
- `make-film.cjs --contact-only`, 03:37 UTC: 63.0 s, 21 bars at 84 bpm, timeline open 3 / Maiyan 3 / Mehndi 3 / Jaggo 3 /
  Anand Karaj 4 / Reception 3 / close 2, holds 6 / 6 / 6 / 8 / 6, `warnings: []`, exit 0.
  - Against my round-2 run, 61 of the 63 film files are byte-identical. The other two are `cards/wedding/L1-cloth.png`
    and the contact sheet.
  - That is the band’s resampling noise from round 2: the contact sheet moved by at most 4 levels (mean 0.04), and only in
    the frames that show the band (the open, the Anand Karaj scene and the close).
- `make-site-pack.cjs` for S04, into scratch. It takes all five zones as set (wedding “76x54% at 12,20”) and widens none.
- In node, with `craft.js` and `phulkari.js` in a vm:
  - `NP.bagh(540, 1550)` gives 17 `path[data-step]` and 0 `g[data-step]`, steps 1,1,2,2,3,3,4,4,5,6,6,7,7,8,8,9,9, with
    `path#bagh-ground`, `g#bagh-rows` and nine `g.pass`;
  - `NP.gaagar` keeps `g.gaagar`, `path.gaagar-body` and five `g.diya` each with `path.flame` and `path.core`.
- Scripts:
  - every card line against the slate, and the Gurmukhi code point by code point;
  - the weekdays, computed;
  - every QA box against brief §6.4;
  - each card’s three site text colours against its `.art.png` inside its zone;
  - the five credits against `research/museum/catalog.json`;
  - a grep of the source for gradients, blurs and glows.

**Looked at,** once each: the sheet, the phone sheet, the five `.art.png` with their site zones drawn on, and the contact
sheet. Then zoomed crops of:
- the band, its stitch, the nazar diamond, ੴ and the italic head (1×);
- the names, the parents line, the details and the bagh (1×);
- the bagh at 4×, and on the phone render at 6×;
- ਮਾਈਆਂ, ਮਹਿੰਦੀ, ਜਾਗੋ (1×) and ੴ (2×);
- the gaagar (2.2×), and the Jaggo strip’s hem ends (2.5×);
- the Maiyan panel (0.7×) and its stitch corner (3×);
- the Mehndi and Reception cloth edges (2.4×);
- the 32 px lines and “At 11 in the morning” on the phone renders (3×);
- the function cards’ detail lines and the Reception’s head (0.9×).

## Verdict (round 3): ships

- V4 is fixed and V5 is applied, and both hold in the source, the importer and the render.
- No must remains. Every should from the reviews and from my rounds is fixed, or declined for a reason that holds.
- The render ends with 0 problems and the film with no warnings.
- Brief §6.4 holds on every card, and `design.json` is complete for the website pack and the film.
- My own hunt found no must and no should. One could is left (V6): one phrase of the concept.

## Round 2 findings, checked again

| id | sev | finisher | source | render and measure | verdict |
|---|---|---|---|---|---|
| V4 | should | fixed | `cards[WEDDING].site.textZone` is `{"x": 12, "y": 20, "w": 76, "h": 54}`, as proposed: x 130–951, y 384–1421 px. | The importer takes it as set (“76x54% at 12,20”), with no widening; 76 × 54 clears the 55 × 45 minimum for a names card. On `wedding.art.png` the zone holds plain surmai only: no pixel is more than 40 levels off its median. Its bottom edge, where the site sets its last line, is 81 px above the bagh’s top point (y 1502). Its top is 44 px under the band (y 340). Contrast inside it: ink #f3ead7 10.26:1 (lightest 0.5%: 9.78), soft #cdbfa6 6.78 (6.46), accent #e4a03c 5.49 (5.23). The other four zones also hold plain ground only, and all 15 site colours clear 4.5:1. The lowest are the Mehndi accent at 4.82 (4.62) and the Maiyan soft at 4.94 (4.77). | **holds** |
| V5 | could | applied | The concept now reads “Alegreya in its true small-caps cut for the names, the Reception’s head and the Milni and Anand Karaj labels”. The finisher also changed “Tiro Gurmukhi for ੴ and the function names” to “… for ੴ and the Maiyan, Mehndi and Jaggo headlines”. | True to the QA. Alegreya SC sets the names, “Reception” and the two labels and nothing else. Every Alegreya italic or roman line is 32 or 40 px. Tiro Gurmukhi sets ੴ and the three headlines only. | **holds**; the follow-on is right |

The review findings C1–C15 and W1–W3, and my V1–V3: no card pixel has moved since my round 1. The source is the same
apart from the zone and the concept. So my round-1 and round-2 tables stand. I looked at each fixed item again in fresh
crops, and each still holds:
- the gaagar is a darned pot with three lamps in front and two behind (C1);
- the stitch reads as thread at 3× and as a dotted line on the phone (C2);
- the bagh is darned floss in four lozenges (C3), 79 px under the last line (C4);
- the parents line sits under the groom (C5);
- the Reception band has its turned hem (C6);
- the headlines are 160 px (C7) and the formal secondary lines 32 px (C8);
- the film is 63.0 s at 84 bpm (C9);
- the Jaggo strip ends in the shawl’s hem (C10);
- the Reception carries the bride’s parents (W1), and ੴ is kesri (W2).

The declines remain sound: C2’s madder over gold floss, C6’s merlot ground, C11’s Canva note, C13’s lozenge and C15’s ੴ
in the poster and close. At 0.7× the Maiyan lozenge still reads as a fish. But it is the cloth’s own darning, the slate
keeps it by name, and a fish is no taboo for a Punjabi Sikh family.

## Remaining findings (round 3)

| id | sev | card | where | problem | fix |
|---|---|---|---|---|---|
| V6 | could | all (design.json) | `design.json` `concept`, “the ornament is a documented textile at native resolution” | Three of the five crops are reduced: the Anand Karaj band at 0.5×, the Reception band at 0.49× and the Mehndi panel at 0.86×. So “native resolution” is true of the Maiyan and the Jaggo only, as `print_limit` and the credits themselves say. | Replace “at native resolution” with “at native size or smaller, never enlarged”. Re-run `render-design.cjs` to confirm 0 problems; no card pixel moves. |

## My own hunt for musts (round 3): none found

- **Facts and words.**
  - Every date, time and venue line matches `events[]` exactly. Both parent lines on both formal cards are
    `people.*_parents` word for word. The names are Gurleen Kaur and Harkirat Singh, and the wedding’s last line is the
    slate’s “Ludhiana · Langar to follow”.
  - The weekdays are right, computed at UTC noon: Thursday 18, Friday 19, Saturday 20, Sunday 21 and Monday 22 November
    2027.
  - The only non-ASCII characters are ’ (U+2019), · (U+00B7) and the Gurmukhi.
- **Gurmukhi.**
  - All four runs are identical to `script_lines` and NFC: ੴ U+0A74; ਮਾਈਆਂ 0A2E 0A3E 0A08 0A06 0A02; ਮਹਿੰਦੀ 0A2E 0A39
    0A3F 0A70 0A26 0A40; ਜਾਗੋ 0A1C 0A3E 0A17 0A4B.
  - Each is in Tiro Gurmukhi (loaded), `lang="pa"` and untracked.
  - In crops, ੲ has its bihari and the bindi sits on the kanna; the sihari stands before ਹ with the tippi; the hora sits
    on ਗ; ੴ is whole. No dotted circle and no fallback face.
- **AI look and clip-art: none.**
  - The cloth is the museum’s own photographs, with the nazar diamond and the pieced seam in view.
  - The bagh and the gaagar read as darned floss in one hand.
  - The source has no gradient, blur filter or glow. The only shadow is the cloth’s 1 px dark contact shadow.
  - No Khanda, Golden Temple, Guru, figure or Gurbani.
- **Phone.**
  - The smallest text is 32 px (11.6 px on a 390 px phone). It reads at 3×, and “11” reads as 11.
  - Every line’s contrast is 5.0:1 or more. The lowest are the Reception’s kesri head and “and”.
- **Cut off.** Nothing. The QA reports no clipped box, and the film’s text images are byte-identical to round 2’s.
- **Text-free art.** All five `.art.png` are complete, calm pieces, and each site zone sits on plain ground.
- **One hand.** One cloth family, one stitch, one type system and one grain across five grounds.
- **Brief §6.4, on every card.**
  - Date, time and venue are Latin at 40 px, and the other details are 32 px or more.
  - The names are 96 px and the Gurmukhi headlines 160 px. There are no rules.
  - All text lies inside x 195–928 and y 380–1428, so inside x 72–1008 and y 144–1700.
  - Names and dates are inside y 600–1300. On the formal pair the names run y 738–1013 and the dates 1205–1260; on the
    poster cards the headlines run 827–987 and the dates 1119–1174.
- **design.json** is complete.
  - Five cards, each with a full `site` block: lettering, emphasis, align, backdrop, a four-key palette, and a
    `textZone` the importer takes as set.
  - The film block: `pahadi-bansuri`, D, seed 37, the cusped arch, particles `none` on all seven scenes, parallax 0,
    vignette 0, shimmer 0, grain 0.03, gold, paper and bpm 84. There is no `order` key, and none is needed.
  - Five credits that match the catalogue in title, CC0 and URL, one for each asset file.
  - `print_limit`.
- **Film.**
  - Frame 0 is the finished poster: band, names, “and”, date and bagh. ੴ arrives whole at 1 s.
  - One transition, the cusped arch. No particles.
  - The Gurmukhi headlines and the names ink in.
  - The order is Maiyan, Mehndi, Jaggo, Anand Karaj, Reception, the order of the dates.
  - The close holds the names and the date.

## For the art director (round 3, unchanged)

- The slate departures in `S04-fixes.md` (“For the art director”) and the Maiyan’s madder thread in place of #c98a1f still
  need sign-off. The same goes for the Mehndi site accent #e6a94f, which is website only.
- Clearing the 84 bpm tempo with the music team is still open.
- For central only: the film’s `cards/wedding/L1-cloth.png` is still not bit-stable between runs (band resampling,
  at most a few levels). A byte-level comparison of film layers will flag it. It is not a design change.

## To ship (round 3)

Ships as it stands. V6 is optional: one phrase in `design.json`, then a re-render to confirm 0 problems.

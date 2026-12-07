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

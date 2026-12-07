# D11 Shagun Thaal: verification

## Round 1 (7 December 2026)

I verified this design independently of the designer, both reviewers and the finisher. I rendered the cards and the
film contact sheet again myself and judged them with fresh eyes. I changed nothing in the design folder.

### Verdict

**Ships.** No must remains in the design. Every should from the two reviews is in the source and the render (C3, C4,
C5, C6), or it was declined for a sound reason (W1, W2: slate facts, waiting on the art director).

- **C1**, the one design must (the Roka tray), is fixed. The shagun thaal now reads object by object at 1:1, at 2× and
  at 390 px wide, in colour and in greyscale.
- **C2**, the film's must, is in the shared engine, not in this design. The staged engine in `films-next/` removes its
  cause: zoom 1.0 in every scene and a plain cross-fade. I checked this in the code, and the engine verifier passes P5
  at engine level.

Two film items belong to the central film pass, in one step:
- promote the staged engine, which removes C2's ghost;
- apply the engine verifier's VP4 to this design's `film.bars`.

VP4 is a should on this design. Its fix is wrong for the engine that renders today, so it cannot be applied before the
promotion (see "Deferred to the central film pass").

Two coulds (V1, V2) are noted for the website pack.

### What I ran and looked at

- `render-design.cjs designs/11-shagun-thaal` (with PDFs): **0 problems**, 6 warnings. All six are "text boxes
  overlap", 7–9 px of empty box between paired 40 px lines on the 52 px pitch that C4 asked for.
- `make-film.cjs … --contact-only`: 33.0 s, 13 bars at 104 bpm (open 3, engagement 4, wedding 4, close 2),
  `"warnings": []`.
- `tools/make-site-pack.cjs` for D11 alone, written to scratch: 1 design, 2 scenes, no notes.
  `npm run templates:import -- <pack> --dry-run`: **1 added, 0 skipped with errors, 0 imported with warnings**.
  Nothing was written to `public/` or `src/`.
- A read-only replay of the staged `films-next/make-film.cjs` timing for D11. It used the staged engine's own
  `planScene`, `readingOrder` and `inkBox` on the layers the live make-film exported (the same shared
  `export-layers.cjs`). I did not run the staged make-film, because it writes to `films-next/`.
- Looked at:
  - `out/sheet-phone.png`, and both trays at 1:1;
  - both trays at phone size (the 390 px renders enlarged 2× without resampling), in colour and in greyscale;
  - both `.art.png` side by side, and the film contact sheet;
  - crops: the four Devanagari lines (invocations at 3×, titles at 2×); both names lines at 1:1; both detail blocks
    at 1.5×; one kangan and kalira, the coconut with its moli and coir, the chhuhare, the katli pile and the coin at 2×.
- Measured with sharp:
  - every line's ink rows (full render minus text-free art);
  - the nearest text ink to the tray;
  - the share of each thaal in frame;
  - every text line and the four script lines against `slate.json`, code point by code point.
- Scratch: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D11/vf/`.

### The reviewers' findings, checked in the source and in the render

| id | sev | finisher | verified |
|---|---|---|---|
| C1 | must | fixed | **Yes.** In the source: coconut `s: 1.5` (shell 234 px long); katli `a: 42, b: 24` (84 × 48 px); coin `r: 33` with a 4 px `#9b9ea4` rim ring and a raised centre at 60% of the radius; chunni 420 × 320 at −12° with a 13 px gota and a 100 px fold; eight coir strands swept to one side. The betel leaves are gone. In the render the Roka tray is at the wedding's scale. The chunni with its gota and turned corner, a loose pile of six katli at varied angles with torn varq, a rimmed silver coin, the coconut tied with moli and the three dates can each be named on the phone render, and the greyscale copy keeps them apart. Every red piece lies on the silver: at x 0 the disc covers y 1405–1920, and the chunni's off-card corner sits inside it. |
| C2 | must | passed to central | **Sound.** The ghost is still in the live engine's contact sheet at 25.00 s. Nothing in the design can change it: the close must be the wedding (brief 6.3), and the zoom and the fade's push are engine code. In `films-next/_engine/invite.js`, `drawCard` draws every layer at 0, 0, W × H, with no zoom in any scene, and `transition('fade')` is a plain cross-fade with no 1.04 push. The remaining `lerp(1.025, 1, …)` is a text line's own ink reveal, not the camera. With that engine, the wedding-to-close fade lays the card over itself in register. |
| C3 | should | fixed | **Yes.** `ST.SHADOW` is {2, 2, 0.35}, `ST.SHADOW_THAAL` {2.5, 2.5, 0.30} and `ST.SOFT` 0.8. Beads and leaves cast 1.4 px; the varq and the dates' crease cast 1 px at 18%. A ±1.4 px drift (knots 25–45 px apart) is on every `ST.cloth` piece and on the coconut shell; the rings, the disc and the coin stay true. At 1:1 and 2× every overlap shows a thin dark lower-right edge (ring on ring, kalira on cloth, katli on katli, coin on chunni, thaal on ground). The long cloth and chunni edges wander like scissor cuts, not like wobble. |
| C4 | should | fixed | **Yes.** My ink rows match the finisher's to the pixel. Wedding: a 52 px pitch in every pair (443 / 495 / 547, 869 / 921, 1053 / 1105, 1171 / 1223). The 94 px names have 95 px of air above and 95 below. The parents sit 95 px under the names and 102 px above the date; the italic also ties them to the family lines. Roka: 604 / 656, 918 / 970, 1036 / 1088, with 73 / 81 px round the 70 px names. The six QA warnings are empty box overlap only. `export-layers.cjs` shoots each `.tx` with everything else hidden, so no film text crop carries a neighbour's sliver. |
| C5 | should | fixed | **Yes.** `kalira-left` is at `rot: -15`. Its strings fan down and to the right across the red cloth and stay clear of the right kalira. Both kalire read in the greyscale phone crop. |
| C6 | should | fixed | **Yes.** The leaves and `ST.paan` are gone. Six colour families remain (rose, silver, red, ivory, marigold, brown), the reviewer's own target. Marigold is only on the gota and the moli's thread. `#7fa36b` is unused, and `design.json` says why. |
| C7 | could | applied | **Yes.** `parallax: 0` (inert in the staged engine anyway). |
| C8 | could | applied | **Yes.** The invocation's ink top is y 170 (it was 156). |
| C9 | could | applied | **Yes.** `ST.FIBRE_THAAL` 0.02 is on both thaal layers. The silver's fibre is faint at 1:1. |
| C10 | could | applied | **Yes.** "son of Mrs. Monika" / "& Mr. Ashwani Bhatia". The characters are the slate's; only the break moved. |
| C11 | could | applied | **Yes.** `.amp` is Spectral italic at 44 px on the baseline, a true italic at 1:1. |
| W1 | should | declined | **Sound.** Ground rule 2: a slate fact is used verbatim and reported. `slate.json` D11 `events[0].address` still reads "Chhattarpur, New Delhi" (checked today). For the art director. |
| W2 | should | declined | **Sound.** A function name is a slate fact (ground rule 2). `make-site-pack.cjs` takes the scene's function from the file name, so nothing inside the design can file the card as ROKA without renaming it. For the art director, or central (below). |
| W3 | could | applied in part | **Yes.** Three chhuhare lie on the silver (x 40–115, y 1480–1580). They read as dates at 1:1 and on the phone, not as stray marks. Moving them off the reviewer's spot is right: after C1 that spot is under the katli. |

The finisher's departures from the slate's craft and film text (2 px shadows at 35%, the drift, parallax 0, no leaf
green, the chhuhare) are reasoned and reported. None touches a fact or a script line. I accept them.

### Independent hunt for musts: none found

- **Facts.** I compared every line on both cards with the slate in code:
  - names, both parents' pairs, both date lines, both time lines, both venues and addresses;
  - the slate's own English lines (hosts, invitations, connectives).
  The weekdays are computed: 9 May 2027 is a Sunday and 3 February 2027 a Wednesday. Nothing is added and nothing is
  missing. The hashtag stays in `design.json` (twelve lines on the wedding, nine on the Roka). `design.json` `people`,
  `events`, `script_lines` and `hashtag` are identical to the slate.
- **Devanagari, code point by code point.** Both invocations are `0965 0020 0936 094d 0930 0940 0020 0917 0923 0947
  0936 093e 092f 0020 0928 092e 0903 0020 0965`, शुभ विवाह is `0936 0941 092d 0020 0935 093f 0935 093e 0939` and रोका
  is `0930 094b 0915 093e`, all identical to `script_lines`. They are set in Yatra One with `lang` sa / hi,
  line-height 1.5 and no tracking. At 3× and 2×: श्र with its ी, गणेशाय clean, the visarga in नमः, the font's own
  double dandas, शु's u-matra, वि's i-matra and रो's o-matra. No dotted circle, no fallback glyph (QA: every font
  loaded).
- **AI look (A1–A25).** No item fails.
  - One flat ground per card, with flat paper inks and fibre felt rather than seen.
  - No glow, gradient, sheen, sparkle, figure, deity or lettering in the art.
  - Every object is a few countable flat pieces with one shadow direction.
  - The two chooda sets and the two kalire are matched pairs, as real ones are, not clones of a motif.
- **Phone.** The smallest line is 40 px (14 px on a 390 px phone). Ivory reaches 7.5:1 on the bridal red and 5.3:1
  on the rose. Both phone renders read top to bottom, and both trays read at that size.
- **Cut off.** Nothing is cut off. The tray's crop by the card's corner is the design (61.6% of each thaal is in frame;
  the slate says about 65%). Text ink stays 146 px or more from either side.
- **The text-free art.** Both `.art.png` are complete and calm: a flat ground with the tray in one corner and the
  whole text area clear.
- **One hand.** The pair shares one hand: the same thaal at the same size, one cutter, shadow and fibre, one type
  ladder (130 / 96 / 44 / 40) and one connective device.
- **Culture.**
  - The invocation is right for a Punjabi Hindu family and appears once per card, at the top.
  - Shubh Vivah, Roka, Baraat and Pheras are the community's own words.
  - The chooda with the kalire tied to it belongs to the bride's side, which hosts this card.
  - The shagun thaal's chunni, mithai, coin, coconut with moli and chhuhare are a Punjabi Roka's.
  - No swastika, Om, currency, florals, rings or hearts.

### Film

- **Contact sheet** (live engine).
  - Frame 0 is the poster: "Mehak with Sahil" and "Sunday, 9 May 2027" over the tray.
  - Text arrives by group. The Roka is complete from 9 s to 15 s and the wedding from 18 s to 24 s.
  - The close holds the names and the date to the last frame.
  - No Devanagari is revealed letter by letter. The only fault is C2's ghost at 25.00 s.
- **Brief 6.4, measured on the cards:**

| card | Latin details | Devanagari | names | essential text (x / y) | names / date (y) |
|---|---|---|---|---|---|
| wedding | 40 px | 44, 96 px | 130 px | 146–933 / 170–1262 | 681–774 / 1053–1092 |
| Roka | 40 px | 44, 130 px | 96 px | 259–821 / 298–1126 | 768–837 / 918–957 |

  - All inside x 72–1008 and y 144–1700, with the names and the date inside y 600–1300.
  - There are no rules.
  - Nearest text ink to the tray: 106.5 px on the wedding (the address's right end to the rim) and 233.6 px on the
    Roka, against the slate's 96.
- **Film block.** Everything matches the slate, or departs with a reason:
  - preset kafi-dholak, tonic G, seed 113, transition fade;
  - particles `none` on all four scenes, vignette 0, shimmer 0, grain 0.03;
  - parallax 0 (C7);
  - `bars` set, so the film runs 33 s (inside 25–35 s);
  - no `beds`;
  - `engine_work` is a central decision; every object is its own `<g id>` for it.

### Deferred to the central film pass

**VP4 · should · film block (`design.json` `film.bars`).** Raised by the engine picture verifier
(`engine-verify-picture.md`, VP4). It is not in `D11-fixes.md`.

My read-only replay of the staged make-film for D11, with the current bars (3 / 4 / 4 / 2):
- the open holds its still poster (names and date) for 6.2 s;
- the Roka keeps 5.96 s of still, complete text;
- the wedding keeps 5.30 s against the 8 s its 233 detail characters ask (hold rule `min(8, chars/17 + 0.5)`).

On the staged engine the open no longer shows the wedding's details, so the wedding scene is the only time they are
read. The staged make-film prints no warning (its floor is 4 s).

**Fix.** Set `film.bars.open` to 2 and `film.bars.wedding` to 5, in the same step that replaces `films/` with
`films-next/`. Replayed: poster 3.89 s, Roka still 5.96 s, wedding still 7.61 s, still 13 bars (30 s plus the
engine's tail, 33 s).

Do not apply it before the promotion. On the live engine the open's details land at about 4 s, and a 2-bar open hands
over to the Roka at 3.9 s, so they would never be fully on screen (the D12 verifier's V1). Until then 3 / 4 / 4 / 2 is
right.

When the D11 film is rendered centrally, check that the wedding-to-close fade shows one registered card (C2).

### design.json and the website pack

- **Complete.**
  - slug, title, kind, a concept paragraph that matches the build, style, traditions, community, region;
  - three fonts and the palette (with `per_function.engagement`);
  - both cards with headline and `site` blocks (lettering, emphasis, align, backdrop, palette);
  - the film block, the signature device, `art_source`, people, hashtag, events and script_lines;
  - `credits: []`, which is right because there is no museum art.
- **Site text colours** against the grounds:
  - wedding: ink 7.49:1, soft and accent `#e2c27a` 5.22:1;
  - Roka: ink 5.30:1, soft and accent `#f5d9a8` 4.65:1.
  All are at least 4.5:1, and the importer raised no contrast warning.

#### V1 · could · wedding · `design.json` `cards[0].site` (no `textZone`)

**Problem.** The measured zone {11, 7, 77, 62} ends at y 1325, 20 px above the thaal's top (y 1345 at x 848). The site's
names layout spreads its groups to the zone's bottom (`justify-content: space-between` in `artwork.tsx`). Its last line
or its Maps pill (centred, about 340–520 px wide at the site's own `z()` sizes) would end about 25–55 px from the rim.
The card itself keeps 106 px, and the slate asks 96.

**Fix.** Add `"textZone": {"x": 11, "y": 7, "w": 77, "h": 58}` to `cards[0].site`. The zone's bottom becomes 65%
(y 1248), 97 px above the thaal, and the zone stays above the 55 × 45 minimum. The Roka's event layout is centred in
its zone and is 174 px clear; it needs nothing.

#### V2 · could · both · `design.json` `site.palette.accent2`

**Problem.** `accent2` is each card's own ground (`#8e1b2c`, `#8f4a5e`). The website's couple-photo placeholder filled
with it would show only as its gold border. The pack sets `photoZone: null`, so nothing is drawn with it today. This is
the D12 verifier's V2 in a stronger form.

**Fix.** Set `accent2` to the thaal's silver `#c7c9cc` on both cards: a quiet colour from both cards' own art.

### For other roles

- **Art director (the slate).**
  - **W1:** "Chhattarpur" → "Chhatarpur" in `events[0].address`. Then the address line and `design.json` follow, and
    the wedding is re-rendered.
  - **W2:** file the companion as `roka.html` / ROKA, with the steps in `D11-review-culture.md` W2 and
    `D11-fixes.md`. If the slate keeps ENGAGEMENT, central can instead list this design's second scene as
    `"functions": ["ENGAGEMENT", "ROKA"]` in the pack. One scene may serve both, and no function then appears in two
    scenes. A customer's Roka would then get the shagun thaal, not the wedding's chooda.
  - The craft and film text updates are listed at the end of `D11-fixes.md`.
- **Central film pass.** Promote `films-next/` (removes C2), apply VP4 in the same step, then render D11's film.
- **Canva import.** DM Serif Display and Yatra One are outside brief §4.1's approved list (the slate's own note):
  confirm both, or upload the OFL files to the Brand Kit.

## Art director's rulings (7 December 2026)

I verified the three rulings independently of the finisher. I rendered both cards and the film contact sheet again
myself, rebuilt the site pack with the current `make-site-pack.cjs`, simulated the website's own text on the wedding
art, and judged the changed card with fresh eyes. I changed nothing in the design or film folders: the two film stills
I made for this check were moved to scratch and their folder removed.

### Verdict

**Ships.** All three rulings are in the source and in the render, as worded, and done well. No must remains in the
design.

- **AD1** closes W1. "Chhatarpur, New Delhi" is on the card, in its PDF, in `design.json` and in the film, code point
  for code point the slate's. Nothing else on the card moved.
- **AD2** closes V1. The wedding's website zone ends 97 px above the thaal. The website's own text, simulated over the
  art, now ends 121–126 px from the rim (44–49 px with the measured zone).
- **AD3** closes V2. Both site blocks carry the thaal's silver `#c7c9cc` as `accent2`.

Only the wedding card's render changed. The Roka changed only in its site block; its render is pixel-identical. The
items still open from round 1 belong to other roles and are unchanged (listed at the end).

### What I ran and looked at

- `render-design.cjs designs/11-shagun-thaal` (with PDFs): **0 problems**, 6 warnings. They are round 1's six empty-box
  "text boxes overlap" warnings (wedding 485 × 7, 356 × 9 and 413 × 9 px; Roka 497 × 9, 514 × 9 and 292 × 9 px). The
  wedding's venue/address overlap is 413 px wide now because the address is one letter shorter.
- Pixel diffs against the finisher's copies from before the rulings: `wedding.full.png` differs only in the address
  line's band; `wedding.art.png` (the website's art) and `engagement.full.png` are identical.
- `make-film.cjs … --contact-only`: 33.0 s, 13 bars at 104 bpm (open 3, Roka 4, wedding 4, close 2),
  `"warnings": []`. Then `render.cjs --at` for full-size stills at 6 s (the open) and 22 s (the wedding).
- `tools/make-site-pack.cjs` for D11 alone, to scratch, with the current version (it has the new optional `site_main`
  and `site.functions` keys, which D11 does not use), then `npm run templates:import -- <pack> --dry-run`:
  **1 added, 0 updated, 0 skipped with errors, 0 imported with warnings**. Nothing was written to `public/` or `src/`.
- A simulation of the website's names layout (`artwork.tsx`, serif lettering, its own `z()` sizes, fonts and Maps
  pill) drawn over `wedding.art.png`, in the ruled zone and in the measured one, with three contents: the gallery's
  Hindu sample; a heavy Hindu card with this design's facts and a dress code; and the longest sample (the Christian
  card, both families hosting, a long venue).
- Looked at: `wedding.full.png`, `wedding.phone.png` and `sheet.png` once each; crops of the venue and address at 2×,
  the Devanagari at 2× and the names at 1:1; the three site simulations; the film contact sheet; the address in both
  stills at 2×.
- Measured with sharp: the address line's ink from the row profile (so no neighbour's descenders), its distance to
  the tray and its centring, on the card and in the stills; every line on both cards against `slate.json`, code point
  by code point.
- Scratch: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D11/av/`.

### The rulings, checked in the source and in the render

| id | ruling | finisher | verified |
|---|---|---|---|
| AD1 | the wedding's address line and `events[0].address` to "Chhatarpur, New Delhi"; same face, size, colour and centring | applied | **Yes.** `wedding.html` `data-role="address"` (top 1210.5 px) reads "Chhatarpur, New Delhi"; the element, class and style are unchanged (Spectral 400 at 40 px, ivory `#f6e9d6`, centred). Its code points, `0043 0068 0068 0061 0074 0061 0072 0070 0075 0072 002c 0020 004e 0065 0077 0020 0044 0065 006c 0068 0069`, are identical to `slate.json` and to `design.json` `events[0].address`. In the render the ink is on the same rows as before (y 1223–1262), x 336–744, centred on x 540.0, 108 px from the tray (the slate asks 96), at 7.58:1. At 2× the line sets evenly under the venue. The PDF carries the new spelling as text. The film's `T9-address` layer reads the same, and the stills at 6 s and 22 s show it once, whole and centred. The old spelling is left only in the notes, as history. |
| AD2 | the wedding's `site.textZone` {11, 7, 77, 58}; zone ends at about y 1248, about 97 px above the thaal, above the 55 × 45 minimum | applied | **Yes.** `cards[0].site.textZone` is `{"x": 11, "y": 7, "w": 77, "h": 58}`. The pack reports "text zone set by design.json: 77x58% at 11,7 (the render measured 77x62% at 11,7)" and does not widen it: 77 × 58 is above the names minimum of 55 × 45. Cut as the importer cuts it, the zone is x 119–951, y 134–1248, and it ends **97 px** above the thaal's top (y 1345 at x 848). In the simulation nothing overflows the zone with any of the three contents. The last box is the hashtag at y 1205–1248, and the nearest box to the tray is 125.5 px (Hindu sample), 120.6 px (heavy) and 122.7 px (longest); with the measured zone they were 49.4, 44.2 and 46.8 px. The Roka scene keeps its measured zone {22, 13, 56, 48}. |
| AD3 | the site `accent2` `#c7c9cc` on both cards | applied | **Yes.** Both `site.palette` blocks and the pack's manifest (main entry and Roka scene) carry `#c7c9cc`. Imported templates always use the artwork layout, where `accent2` is only the couple-photo placeholder's fill (`artwork.tsx`), drawn only when a scene has a `photoZone`. The pack sets `photoZone: null`, so nothing shows it today. If a photo zone is added, the silver panel is 5.40:1 on the bridal red and 3.82:1 on the rose, inside its gold border, and its label resolves to `#22160c` (10.65:1 on the silver). It is the thaal's own colour: quiet, and taken from both cards' art. |

### Independent hunt for musts on the changed card: none found

- **Facts and script lines.** Every line on both cards matches the slate code point by code point; nothing is added
  or missing. `design.json` `people`, `events`, `script_lines` and `hashtag` are identical to the slate. The four
  Devanagari lines are unchanged and identical to `script_lines`.
- **Shaping and fallback.** Yatra One sets the invocation and शुभ विवाह with no dotted circle or fallback glyph at 2×;
  the address is Latin in Spectral. QA: every font loaded, nothing clipped.
- **Small text.** The smallest line is still 40 px (14 px on a 390 px phone). The phone render reads top to bottom.
- **Cut off.** Nothing; text ink stays 146 px or more from either side.
- **The text-free art.** `wedding.art.png` is pixel-identical to the one before the rulings, and complete: one flat
  ground, the tray in its corner, the text area clear.
- **AI look and one hand.** One letter changed in one line. The card and the pair read exactly as in round 1.

### Film

- The contact sheet reads and make-film printed no warnings. It is identical to the finisher's.
- Tile by tile against the contact sheet made before the rulings, only the frames that show the address differ (4–6 s
  in the open, 18–25 s in the wedding and its fade), and only in the address line's band. Frame 0, the Roka scene and
  the close are identical.
- In the stills at 6 s and 22 s the four detail lines are centred within half a pixel of x 540, and the address reads
  once, whole, under the venue.
- C2's ghost at 25 s is unchanged (the central film pass, as in round 1).

### Brief 6.4 on the changed card

| check | brief | wedding |
|---|---|---|
| Latin details | 40 px or more | 40 px |
| Devanagari | 44 px or more | 44 px (invocation), 96 px (title) |
| Names | 96–160 px | 130 px |
| Essential text | x 72–1008, y 144–1700 | x 146–933, y 170–1262 |
| Names and date | y 600–1300 | names y 681–774, date y 1053–1092 |

The Roka is unchanged: x 259–821, y 298–1126; names y 768–837, date y 918–957.

### Observations (no action in this design)

- The ruled zone's centre is x 534.6, 5.4 px left of the card's axis (11% + 77% leaves 12% on the right). The ground
  is flat and the tray is in the corner, so nothing shows the offset. The ruling and the render's measured zone have
  the same x.
- `make-site-pack.cjs` now supports `site.functions`. W2 could be solved without renaming the file by adding
  `"functions": ["ROKA", "ENGAGEMENT"]` to `cards[1].site`, if the art director chooses it.
- The website sets every artwork template's invocation with `letterSpacing: '0.04em'` (`artwork.tsx` line 146).
  `STUDIO.md` says never to letter-space Devanagari, because tracking breaks the headline bar. This is site code, not
  D11's.

### Still open (unchanged by this round)

- **C2 · the central film pass.** Promote `films-next/`, which removes the ghost.
- **VP4 · should · the film block.** In the same step as the promotion, and not before: `film.bars.open` 2 and
  `film.bars.wedding` 5.
- **W2 · should · the art director.** The Roka is filed as ENGAGEMENT. Either follow W2's steps (rename to
  `roka.html`, ROKA) or set `cards[1].site.functions` as above, then rebuild the pack and dry-run it.
- **The Canva import.** DM Serif Display and Yatra One are outside brief §4.1's approved list: confirm both, or upload
  the OFL files to the Brand Kit.
- **Central, site code.** Drop the invocation's `letterSpacing` in `artwork.tsx` (or set it to `normal`).

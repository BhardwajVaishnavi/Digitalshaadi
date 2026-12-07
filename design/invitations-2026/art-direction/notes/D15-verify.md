# D15 Two Scripts: verification

Verifier: adversarial, independent of the designer, both reviewers and the finisher. 6 December 2026 (file times
7 December UTC). Read against PRODUCTION.md, studio/STUDIO.md, research/brief.md §2, §3.0, §3.3 and §6.3–6.5, slate.json
id D15 and SLATE.md §D15, D15-review-craft.md, D15-review-culture.md and D15-fixes.md. Scratch work is in
`scratchpad/work/D15/ver/`. Nothing in the repository was edited except this file and the renders below.

## Verdict

**Ships.** No must remains. Every should is fixed, or declined with a reason that holds (C4 and C5 can only be fixed in
the film engine, which I confirmed in the code).

- **Check:** `render-design.cjs` (01:38 UTC) exits 0 with 0 problems. Its 6 warnings are overlapping line boxes of
  40 px lines on 48 px leading; there are at least 8 px of clear paper between the ink of any two lines. Its outputs
  are byte-identical to the finisher's 01:32 render, so the build is deterministic.
- **Film:** `make-film.cjs --contact-only` (01:43 UTC) gives 33.0 s and 11 bars, in the order open → engagement →
  wedding → close, with `"warnings":[]`.

The design as it stands: a two-card type specimen set entirely in Arima on cool white stock. சுப முகூர்த்தம் and
ശുഭമുഹൂർത്തം stand at 120 px between their own terracotta metric rules, above the stacked names at 132 px, the 40 px
details and a two-column family colophon. The Nischayathartham card moves the scripts apart: the Tamil word at the
head, the Malayalam welcome in its own band at the foot. The only ornament is the four registration targets, printed
by both plates.

## The reviewers' findings, checked in the source and in the render

| ID | Sev. | Finisher | What I checked | Verdict |
|---|---|---|---|---|
| C1 | must | fixed (metric pairs) | Source: wedding `rules: [240, 336, 432, 528, 1728]`, engagement `[240, 336, 1632, 1728]`. Render: the `.art.png` files show 4 + 1 and 2 + 2 rules. Each word's ink stays under its top rule: Tamil 243–370 under rows 239–241, Malayalam 435–557 under 431–433, the engagement word 245–367. Descenders cross the baseline rule, as on a specimen. Nothing strikes through a letter body at 1:1 or at 390 px. | **Holds** |
| C2 | must (AD) | not changed: slate fact | The finisher may not change `people.*`, so the decline is right. No must remains either. The slate already records the two-system colophon as deliberate. `why_not_ai` says: "each family keeps its own conventions (Thiru./Tmt. with initials; Mr./Mrs. with the house name)". That is the craft review's own "nothing changes" condition. The slate-level culture review lists the house names on the Malayali side of D15 as checked and right, and the culture reviewer keeps it. Each column is one family and is consistent within itself, so P17's target, a careless mix, is not met. | **Holds**; not a remaining must |
| C3 | should | fixed as written | Source: `data-base="1688"`, and there is no 1680 rule. Render: welcome ink runs y 1652–1698, x 90–785. That leaves 18 clear rows under the 1632 rule and 28 over the 1728 rule, inside the film's y 1700. At 4x the ു loops hang free. | **Holds** |
| C4 | should (central) | declined: engine | `invite.js` line 309 picks frame 0's lines by role only, and takes a `title` only on a card with no names. Nothing in design.json reaches it. | **Holds**; central |
| C5 | should (central) | declined: engine | `make-film.cjs` line 129 sets `close_full` only for `--cut` runs. The engine's `film` object takes no `close_full` from design.json, and `invite.js` line 251 starts the close at zoom 1.025. Frame 24 s still shows every rule and target twice for the 0.85 s fade. | **Holds**; central (see Remaining) |
| C6 | could | fixed by C1 | The text-free art has a calm, clear middle (P22). | Holds |
| C7 | could | fixed | Source: `TS.plate` prints a pine copy of each target at (−0.5, −0.5), with multiply. Render at 4x: a dark overprint core with a 1 px terracotta edge, at all four corners. | Holds |
| C8 | could | fixed | `film.bars` is 2 / 3 / 4 / 2. Timeline: the wedding scene runs 13.64–24.55 s, and the colophon is on screen from about 16 s to 24 s. | Holds |
| W1 | should | fixed at 192, not 176 | The reviewer chose 176 because of the 192 rule, and C1 removed that rule. My own scratch render with the line uncommented: Arima, `lang="ta"`, 0 problems. Ink runs x 90–130, y 167–192: about 46 px under the corner target's arm, 47 px over the 240 rule, and inside y 144. The comment in `wedding.html` describes this correctly. | **Holds** |
| W2 | could | declined: AD | The finding itself asks for no change unless the art director agrees. | Holds |
| W3 | could | fixed | There is no U+0027 in `concept` or `palette.notes`, and no "video.md". | Holds |
| W4 | could | fixed | The sheet was re-run after every edit, and again by me at 01:43. | Holds |

## Independent hunt: no must found

- **Facts.** Every Latin line equals the slate's string, character for character:
  - both cards' date, time, venue and address;
  - the parents, with the concept's line breaks;
  - both headlines.

  The weekdays are right by computation: 2027-12-09 is a Thursday and 2027-10-20 a Wednesday. There are no straight
  quotes or apostrophes on either card. The only non-ASCII punctuation is U+00B7, the slate's middle dot.
- **Script lines, code point by code point** against `script_lines`, all identical, with no ZWJ or ZWNJ:
  - உ: U+0B89;
  - சுப முகூர்த்தம்: 15 code points;
  - ശുഭമുഹൂർത്തം: 12 code points, with the atomic chillu U+0D7C;
  - நிச்சயதார்த்தம்: 15 code points;
  - ഏവരെയും സാദരം ക്ഷണിക്കുന്നു: 27 code points.
- **Shaping.** I shaped all five strings with HarfBuzz (uharfbuzz in scratch) and the Arima.ttf from research, at
  weight 500. HarfBuzz reported Mlym and Taml, so the run is the right script.
  - Malayalam: the pre-base െ is reordered before ര. ക്ഷ, ക്ക, ന്ന and ത്ത are conjunct ligatures, and ർ is atomic.
  - Tamil: சு, மு and கூ are ligatures, with the pulli on ர், த், ம் and ச்.
  - No .notdef and no dotted circle anywhere.
  - The render matches at 2–4x (Arima's own த swash, its ത്ത ligature). The QA reports Arima loaded on every run, no
    tracking, and line-height 1.7.
- **Phone.** Every line reads at 390 px. The smallest text is 40 px (14.4 px on the phone), and the worst contrast is
  8.5:1.
- **Cut off.** Nothing is cut off. The QA reports `clipped: false` on all 24 runs, and the longest line ends at x 982
  inside the 990 measure.
- **AI look.** None. The cards are type and 3 px rules only, in flat inks.
  - The paper renders as #f2f2ee and #ebefec, against nominal #f5f5f1 and #eef2ef.
  - The large-scale mottle is about 2% luminance, felt rather than seen.
  - The corners equal the centre: no vignette (A2).
  - The 0.3 px ink spread is invisible at 300% (A19).
- **One hand.** Both cards share the same plate, targets, grid and type system. The engagement changes the ground and
  where the scripts stand (A24).
- **Text-free art.** Each `.art.png` is complete and calm: the rules, the two-plate targets and the paper.
- **Brief 6.4, measured on the ink.**
  - Sizes: Latin details 40 px, the Malayalam welcome 44 px, names 132 px, rules and targets 3 px.
  - Ink runs x 89–982 and y 243–1698 (y 167 with the opt-in).
  - Names and date run y 671–1161 on the wedding and y 815–1209 on the engagement, inside 600–1300.
- **Film.** The contact sheet reads.
  - Frame 0 has the names and the date.
  - The scripts arrive whole, by fade or by a soft left-to-right ink wipe, never letter by letter.
  - The engagement shows its welcome in its band, and the wedding holds the colophon for about 8 s.
  - It ends on a held frame of the two words, the names, the invite line and the date.
  - Particles are none everywhere, vignette 0, parallax 0, shimmer 0, grain 0.01, fade transitions and no `order`,
    all as the slate gives them.
- **design.json.** Every field the site pack and the film need is present.
  - Each site block is valid: serif, names or event, left, none.
  - Text zones are 84×57 and 84×61. Both are above the importer's floors and clear of every rule and target (the
    darkest pixel in each zone has luminance 0.84 and 0.81).
  - The site's ink, soft and accent colours are 8.2, 5.0 and 5.5:1 against the darkest art pixel in the engagement
    zone, and higher on the wedding.
  - accent2 is blush.
  - The film block is the slate's, plus `bars`, `paper` and `gold`.
  - `credits: []` is right, because there is no museum art.

## Remaining (none blocks this design)

1. **C5, should, central (`films/_engine/invite.js`).** The plate doubles in the wedding → close crossfade
   (24.0–24.9 s).
   - Fix: when the close's card is the card of the scene before it, start the close at zoom 1.0 (line 251), as
     `close_full` does for cuts; or crossfade only the text when both scenes share a card.
   - Then re-run this contact sheet and check that frame 24 shows one plate.
   - Fix it before the central film render. It probably affects every film whose close repeats its last card.
2. **C4, should, central.** The poster lacks the specimen words.
   - Fix: add a poster hook to `textPlan`, for example honour `data-poster` on a `.tx`, or a `film.poster_roles` list.
   - Then set `data-poster` on the two title divs in `wedding.html` (baselines 336 and 528) and re-run the contact
     sheet.
3. **The slate text, could, art director.** slate.json and SLATE.md D15 no longer describe the build:
   - names are 132 px, not 110;
   - margins are 90 px and the measure 900 px, not 72 and 936;
   - the targets sit at (54, 96), (1026, 96), (54, 1824) and (1026, 1824);
   - the rules are each word's metric pair plus the foot rules, not one every 48 px;
   - both plates print the targets;
   - the sage and blush band tints are unused.

   Update the slate text and regenerate SLATE.md with `tools/slate-to-md.cjs`.
4. **Optional art-director choices, could. None is needed to ship.**
   - **W2:** name Nikhil's parents on the Nischayathartham card. Add "son of Mr. Gopakumar Pillai &" and "Mrs.
     Sreelatha, Palakkad" on baselines 1104 and 1152 (`data-role="parents"`, group 3, `data-ink`), and move the date,
     time, venue and address to 1248, 1296, 1392 and 1440.
   - **The opt-in உ on the engagement card:** this needs a slate script line first.
   - **C2:** one honorific system only if the art director wants it. Culture's choice is Mr./Mrs. on both sides ("Mr.
     N. Sundaram & / Mrs. S. Revathi") in slate.json `people.bride_parents`, the wedding's left colophon column and the
     engagement's two host lines.
5. **Release conditions, from the culture review.**
   - A native Tamil reader and a native Malayalam reader proof the four live strings in the render.
   - The families confirm the muhurtham with their own panchangams.
   - If Arima is missing from Canva, upload it to the Brand Kit, then check that ർ, ത്ത, ക്ഷ, ക്ക, ന്ന, രെ and the
     Tamil pulli arrive shaped.

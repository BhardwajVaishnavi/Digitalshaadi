# S10 Marine Drive Deco: verification

Verifier (adversarial, independent of the designer, the reviewers and the finisher), 7 December 2026 (file times UTC).
I changed nothing in the design or film folders except the renders that the two tools regenerate. Scratch scripts,
crops and measurements are in `work/S10/verify/` in the scratch folder.

## Verdict: PASS. It ships.

- **No must remains.** Nothing looks generated or clip-art. Every fact and weekday is the slate's, code point for code
  point. There is no non-Latin text and no font fallback, nothing is cut off, every line reads at phone size, and the
  five cards read as one hand.
- **Every should is fixed and right**, in the source and in the render: C1–C7, W1 and W2.
- **Of the nine coulds**, eight are fixed and verified. C11 is declined, and the reason holds.
- **Render** (`render-design.cjs`, with PDFs, finished 01:45:33, after the last source edit at 01:33:30): 0 problems, 0
  warnings on all five cards.
- **Film** (`make-film.cjs --contact-only`, 01:49:03): 64.538 s, 20 bars, `warnings: []`, and no warning lines on stderr.
- What remains is three coulds for other hands: central, the Canva importer and the art director (below). None of them
  touches the cards.

## 1. The findings, checked one by one

| ID | Sev. | Finisher | In the source | In the render | Verdict |
|---|---|---|---|---|---|
| C1 | should | fixed (variant) | `reception.html`: `MD.seaLine(P, {y: 17 * MD.M})` (y 1530–1533). `PAL.reception.sea` = ROSE `#b0736a`. `site.textZone` `{12, 24, 76, 52}`. | Phone ×2: a thin rose horizon midway between the hashtag (box ends 1429) and the grooves (1624). It is no longer an underline and touches no letter. The plate stands free on baseline 630. | **Right.** Both departures from the reviewer's numbers are sound. At 1488 the line would underline W2's hashtag. A 35 % zone existed only to clear the old line under the plate. |
| C2 | should | fixed | `PAL.sangeet`: cement, chips and sand `MD.mix(…, NIGHT, 0.5)`. The strips keep `#c9a25a`. | 1:1: a grey-blue night floor with muted chips. The porthole glass is the lightest thing on the card. Plinth SD at phone scale is 17.6. | **Right.** |
| C3 | should | fixed (variant) | `CHIPS` black `[INK, 0.06, 5]`. `MD.SIEVE` 165 / 500 / 300. | Plinth SD at phone scale (my own measure): 35.4 on the Wedding, Haldi and Mehendi, against a text-block SD of 47.8–52.5. Reception 30.2. At 1:1 the black is fine pepper and the floor is still packed. | **Right.** The literal `max 3000 → 1600` was a no-op (the tries ran out at 520), so re-balancing the sieve is the correct reading. |
| C4 | should | fixed (variant) | `MD.fronds`: clipPath `hr-wall` (y 207–1624), crown (−50, 110), five fronds. | Measured from the film's own hour layer (`cards/mehendi/L1-hour.png`, alpha): the shadow spans y 207–789 and x 0–757. The nearest text is the plate at **52 px**. **0 px** fall in the site zone `{10, 36, 80, 45}`. At 1:1 the rail and the sky band are clean. | **Right.** (−60, 60) would have touched the plate. |
| C5 | should | fixed | Haldi and Mehendi: `venue` "SEA BREEZE COURT" over `address` "The terrace, / The verandah, Marine Drive, Mumbai". | The venue is 444 px, under the names (611) and the plates. One clean line each. | **Right.** The slate's words keep their order. Only the comma becomes a line break and "the" takes a capital at the line start. A guest reads the whole fact, and the site manifest carries no card text. The art-director note in the fixes file stands. |
| C6 | should | fixed | `film.bars` `{"wedding": 3}` | 64.538 s: open 3, Haldi 3, Mehendi 3, Sangeet 3, Wedding 3, Reception 3, close 2 bars. | **Right.** It is inside 45–65 s. |
| C7 | should | fixed | `site.lettering` `"bold"` on all five cards. | `artwork.tsx`: `bold` sets Playfair Display italic names joined by "&" and Abril Fatface titles. No script. | **Right.** |
| C8 | could | fixed | `MD.G.rail`: bends at 60 and 1020, nine stanchions 60…1020. | 2× at both edges: the top tube leaves the card mid-bend and the lower tubes run off the card. The joints resolve. | Right. |
| C9 | could | fixed | `floatFilter` `k = 0.1 × amount` | Text-free art at 39 px wide, peak to peak over the mean: 2.3 / 2.2 / 2.3 / 2.4 % (Wedding, Haldi, Mehendi, Reception). | Right. |
| C10 | could | fixed | The dress lines are class `tx` (400). | 1:1: "Dress code: Deco glamour" is visibly heavier than the Light invitation line. | Right. |
| C11 | could | **declined** | — | Phone ×3: Limelight's hairline right stem is visible, and the word reads "Haldi". It is 4.49:1 at 140 px. | **The decline holds.** One brass ink is the suite's constant (plates, rail, strips, rims) over a façade that does not move between fades, and the H is the face's own drawing. |
| C12 | could | fixed | "request the honour of your presence / at the marriage of" | Present in the render and the PDF text. | Right. Correct formal English for a joint parental invitation. |
| C13 | could | fixed | Haldi `accent2` `#e6d798` | — | Right. It is the wall's tint. |
| C14 / W4 | could | fixed | No `order` key. | The film log's timeline is Haldi, Mehendi, Sangeet, Wedding, Reception (the engine default, the slate's dates). | Right. |
| W1 | should | fixed | `sangeet.html` `bars: 1`. `MD.porthole` defaults to one upright bar and has no cross option at all. | 1:1 and phone ×3: three cream round windows, each with one upright brass glazing bar. They read as windows, not ⊕, not a gun sight and not Φ. | **Right.** |
| W2 | should | fixed (Jost 400, not Light) | `reception.html`: `data-role="hashtag"`, top 1373. | Box 378–703 × 1371–1429, 40 px, 11.05:1. It is in the PDF text and on screen in the film from about 48 s. | **Right.** 400 is the better weight for a line guests type, by C10's own reasoning. |
| W3 | could | fixed | Sangeet: "An evening of music and dance for" (33). Mehendi: "Join us for henna with" (22). | Clean at 1:1. | Right. |

## 2. Independent must hunt

- **Facts and weekdays.** Every `.tx` line was extracted from the HTML and compared with `slate.json` (script
  `verify/words.cjs`).
  - Every date, time and address is identical to the slate, code point for code point, including U+00B7 in the three
    time lines. The only deviation is C5's split (judged above).
  - Venues are in the suite's capitals, which the slate prescribes for the wedding.
  - Weekdays recomputed: Wed 9, Thu 10, Fri 11, Sat 12, Sun 13 February 2028.
  - Names, parents, honorifics and the hashtag are verbatim.
- **Non-Latin text.** The slate has no `script_lines` and the cards carry none. The only non-ASCII character on any
  card is U+00B7.
- **Font fallback.** The five PDFs embed only Limelight-Regular and Jost (its three weights). No other face supplied a
  glyph.
- **Phone legibility.**
  - Every detail line is Jost 40 px (about 14.4 px on a 390 px phone), at 10.93–13.11:1 in the render's own QA.
  - The plates are Limelight at 80 / 140 px, at 3.79–5.89:1. Limelight is never set below 80 px and never used for a
    figure.
  - The figures are lining, and the tracking is 0.12em (under Canva's 0.16em).
- **Cultural.**
  - There is no invocation, which is right for a universal, interfaith card (culture-type §5.4).
  - Both families are named in one honorific system. The rite is unnamed. "Honour of your presence" is used for the
    wedding and "pleasure of your company" for the Reception.
  - The grounds are pastel, plus an urban night Sangeet (allowed, §5.2). Black appears only as ink and pepper.
  - There are no figures, deities or religious marks. The porthole cross is gone from the script.
- **Cut off.** The QA reports `clipped: false` for every element. The only crops are intended: the sun by the top
  edge, the rail bends and the palm by the side edges, and the chips running off the plinth.
- **Text-free art.** Each `.art.png` is a complete, calm façade. Every site text zone was overlaid on its art and is
  clear (Mehendi 0 shadow pixels, Sangeet ends above the portholes, Reception above the rose line). The site pack
  builds: `make-site-pack.cjs` into scratch gives 1 design, 5 scenes, and notes only for the two hand-set zones.
- **AI look.**
  - Flat ink, no gradient, glow, foil, perspective or ink filter on geometry.
  - The rail joints, chip gaps and module hold at 2× and 1:1.
  - The palm shadow is flat at 8 % and hard-edged, the slate's own device, now clipped to the wall.
  - Nothing reads as generated "art deco" (no fans, no sunburst glow, no black and gold).
- **One hand.** One rail, one groove rhythm, one plinth system re-timed, one type ladder (140 / 80 / 40) across all five.

## 3. Film, brief 6.4 and design.json

- **6.4 sizes and safe areas, every card** (the render's QA boxes):

| Card | Names | Date | Text extent |
|---|---|---|---|
| Wedding | 140 px, y 848–1158 | y 1202–1260 | x 201–879, y 347–1452 |
| Haldi, Mehendi, Sangeet | 80 px (secondary line under the 140 px plate, as the slate sets it), y 837–935 | y 987–1045 | x 206–874 at most (the Mehendi plate), y 503–1321 |
| Reception | 80 px, y 945–1043 | y 1095–1153 | x 155–925, y 503–1429 |

  - Date, time and venue are 40 px Latin on all five cards.
  - All text sits inside x 72–1008 and y 144–1700. Names and dates sit inside y 600–1300.
  - Rules beside the text: grooves, strips and the sea line are 3 px. The rails and rims are 5 px flat brass, not foil.
  - The 96–160 px names rule governs hero names. The pilot that holds this rule sets its function-card names at 40 px.
- **Film block against the slate:** `charukeshi-santoor`, Bb, seed 88, fade, particles `none` on all seven scenes,
  parallax 0, vignette 0, shimmer 0, grain 0.02. `bars.wedding` 3 (C6). No arch (the slate has none) and no `order`.
- **Contact sheet.**
  - Frame 0 is the rose poster with "Zenobia & Neil" and "Saturday, 12 February 2028", the façade complete. The plate,
    hosts and details arrive by group.
  - Then Haldi (9.2 s), Mehendi (18.5), Sangeet (27.7), Wedding (36.9) and Reception (46.2, hashtag on screen). The
    close (55.4–64.5) holds the names and date.
  - One transition type, no particles. Nothing is doubled or torn.
- **design.json.** It is complete for the site pack and the film.
  - Every card has a `site` block. Measured against the lightest and darkest pixel in each zone, ink is 10.1–12.1:1,
    soft 4.83–7.31:1 and accent 5.06–6.04:1, all at 4.5:1 or more.
  - Each `accent2` is a quiet colour from the card's own art.
  - There is a film block. `credits` is empty, which is correct (all vector, no museum piece). The concept and
    palette notes match the source.
- **Engine hooks.** The slate's `engine_work` is "Central decision", so nothing is needed from the design.

## Remaining (coulds for other hands; nothing for the finisher)

- **V1 · could · film (central).** The engine's title wipe shows half-words ("Sa" at 28 s). The wedding and close scenes
  open on the bare façade for about a second (37 s, 56 s). Fix in the engine: a whole-word fade-and-rise for titles,
  and text arriving from the scene's first frame. This repeats the craft reviewer's note for central.
- **V2 · could · all cards (Canva importer).** Limelight is outside brief §4.1's approved list and is not yet confirmed
  in Canva's font menu. Confirm it before import, or upload the OFL Limelight to the Brand Kit. If it cannot be had, use
  the slate's fallback, Italiana.
- **V3 · could · slate (art director).**
  - The slate's concept text still quotes the wedding invitation as "…at the wedding of"; the card says "…at the
    marriage of" (C12).
  - The Haldi and Mehendi `venue` fields now print over two lines (C5). Either set the slate's venue to "Sea Breeze
    Court" with "The terrace / The verandah, Marine Drive, Mumbai" as the address, or accept the split.
  - "From 8 at night" reads as a calque. "From 8 in the evening" is the idiomatic line, if the art director changes the
    slate.

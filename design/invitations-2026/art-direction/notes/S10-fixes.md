# S10 Marine Drive Deco: finisher's record

## Round 1 (7 December 2026; file times UTC)

The findings come from `S10-review-craft.md` (C1–C14: seven should, seven could) and `S10-review-culture.md` (W1–W4:
two should, two could). There was no must. Every should is fixed, and every could except C11, which is declined.

Files changed:
- `designs/10-marine-drive-deco/assets/marine.js`: rail, wall clip, chips and sieve, night plinth, Reception sea
  colour, float, porthole, fronds, and the comments on each.
- `wedding.html`, `haldi.html`, `mehendi.html`, `sangeet.html`, `reception.html`.
- `design.json`: site blocks, film block, concept, palette notes.
- `art-direction/notes/S10-design.md`: four bracketed W1 amendments where it said "glazed with a 3 px brass cross".
  Nothing else in the plan is rewritten.

The last source edit was at 01:33. The final render with PDFs (`out/`) and the film contact sheet
(`films/10-marine-drive-deco/out/contact.png`) both ran at 01:37, after it. Scratch tests, measurements and crops are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S10/fin/`.

### Findings

| ID | Severity | Outcome | What changed, or why not |
|---|---|---|---|
| C1 | should | **Fixed**, with the line at y 1530 (not 1488), the zone from y 24 % (not 35 %) and the line in dusty rose | The sea line is off the type. `reception.html` draws `MD.seaLine(P, { y: 17 * MD.M })`: 3 px, full width, y 1530–1533. The plate stands free on baseline 630, like the other three. W2's hashtag now stands just above 1488 (its box ends at 1429), and a line there read as the hashtag's underline, so the line takes the middle of the wall left between the hashtag and the grooves. In brass it read as one more brass rule (the reviewer's own condition), so it is the dusty rose `#b0736a` (`sea: ROSE` in `MD.palette().reception`). `site.textZone` is `{x 12, y 24, w 76, h 52}`: it ends at the reviewer's 76 % (y 1459). |
| C2 | should | **Fixed as written** | `MD.palette().sangeet` mixes the cement, chips and sand 50 % toward `#1d2a48`: cement `#838792`, grey `#5d5d67`, rose `#674f59`, black `#1d2333`. The strips keep `#c9a25a`. Plinth Y went from 0.59 to 0.205. The porthole glass (0.776) is now the lightest thing on the card. |
| C3 | should | **Fixed**: black as written; the sieve re-balanced instead of the literal 3000 → 1600, which changes nothing | Black is `[INK, 0.06, 5]`. Only 520 small chips were ever placed: the tries run out long before `max: 3000`, so `max: 1600` is a no-op. `MD.SIEVE` now throws 165 / 500 / 300 stones (260 / 497 / 520 were placed before), with 30 000 tries for the medium sieve. Cover is 29 % (was 38 %). Plinth SD at phone scale is 35.8 on the Wedding, Haldi and Mehendi (was 41.8; the target was 36 or less). |
| C4 | should | **Fixed**: the clip as written; the crown at (−50, 110) with re-drawn fronds, because (−60, 60) touches the plate | The `#hour` fronds are clipped to `MD.G.wall` (rect x 0–1080, y 207–1624), so the rail and the sky above it stay clean. The re-check the reviewer asked for showed 0 px between the leaflets and the plate with the crown at (−60, 60). The crown now stands at (−50, 110), level with the rail, with five fronds. Every leaflet is 51 px or more from every text box (38 asked). |
| C5 | should | **Fixed as written** | Haldi: "SEA BREEZE COURT" over "The terrace, Marine Drive, Mumbai". Mehendi: "SEA BREEZE COURT" over "The verandah, Marine Drive, Mumbai". The venue is 444 px wide (was 779 and 834) and the address lines are 589 and 629 px, in Jost 400. The line count is unchanged. The slate's words keep the slate's order (see "For the art director"). |
| C6 | should | **Fixed as written** | `film.bars` is `{"wedding": 3}`. The film is 64.54 s (was 67.6) and 20 bars: open 3, Haldi 3, Mehendi 3, Sangeet 3, Wedding 3, Reception 3, close 2. |
| C7 | should | **Fixed as written** | `site.lettering` is `"bold"` on all five cards (was `"royal"`). |
| C8 | could | **Fixed as written** | In `MD.G.rail` the straight run is x 60–1020, with nine stanchions at 60, 180 … 1020. The card edges crop the bends, so the rail reads as the roof parapet. The old stanchions keep their x, so the Haldi sun's crossings (top tube at x 365 / 715, stanchions 420 / 660) are unchanged. The concept text says so. |
| C9 | could | **Fixed as written** | In `floatFilter` the cloud is `k = 0.1 × amount` (was 0.2). The sand is unchanged. Float by the reviewer's method: Wedding 2.3 %, Haldi 2.2 %, Mehendi 2.3 %, Reception 2.4 % (was 4–5 %; the target was 2.5 % or less). |
| C10 | could | **Fixed as written** | "Wear yellow" and "Dress code: Deco glamour" are Jost 400 (class `tx`, was `tx light`). Light is now only for the invitation connectives. |
| C11 | could | **Declined** | The brass `#8a5a26` plate is the suite's constant: every light-wall plate, the rail, the strips and the rims share that ink, and the film fades from card to card over a façade that does not move. Tested in scratch (`fin/var1.png`): `#6a4419` on lemon reads as a different, browner metal on this one card. Of the four brass plates on light walls, the Haldi's already has the best contrast, 4.49:1 (Wedding 4.14, Mehendi 4.30, Reception 3.79). The H's hairline right stem is Limelight's character, the reviewer's own alternative, and the word reads "Haldi" on the phone sheet and in every film frame. `#6a4419` stays the tubes' lower-edge tone. |
| C12 | could | **Fixed as written** | Wedding: "request the honour of your presence / at the marriage of". |
| C13 | could | **Fixed as written** | Haldi `site.palette.accent2` is `#e6d798`, the wall's tint (was the sun's `#e9b949`). |
| C14 | could | **Fixed as written** (the same edit as W4) | `film.order` is removed. The engine's default gives the same order, and the timeline above confirms it. |
| W1 | should | **Fixed as written**, and the cross removed from the script | `sangeet.html` passes `bars: 1`. `MD.porthole` now defaults to `bars = 1` and draws only one upright bar or plain glass, never a cross. The comments in `sangeet.html` and `marine.js` and the four places in `S10-design.md` are updated. At phone size and at 1:1 the three read as lit windows with one glazing bar, not as Φ. The plain glass with a d 92 inner ring was tried (`fin/var1.png`) and read as buttons, so it is not used. |
| W2 | should | **Fixed**, in Jost 400 rather than Light | `reception.html` has `<div class="tx" data-role="hashtag" data-group="4" style="top:1373px">#ZenobiaWedsNeil</div>`, on baseline 1414. It is 400 for C10's reason: it is a line guests read and type, not a connective, and Light has 0.9 px stems on the phone. 400 also matches the suite's other optional lines. Its box is y 1371–1429 and 325 px wide, at 11.05:1, inside the text zone. It is on screen in the film's Reception scene from about 48 s. |
| W3 | could | **Fixed as written** | Sangeet: "An evening of music and dance for" (33 characters). Mehendi: "Join us for henna with" (22). Both are Jost Light 40 at top 709. |
| W4 | could | **Fixed as written** (the same edit as C14) | `film.order` is gone, and the film's order and length are unchanged by it. |

### Evidence (measured on the final renders, and looked at)

- **C1.** Why the three changes from the reviewer's numbers:
  - **The line's y.** At y 1488 it sat 59 px under the hashtag, and, tried in scratch (`fin/var1.png`), it read as the
    hashtag's underline. At 1530 it has 101 px of plaster above it (to the hashtag's box at 1429) and 91 px below it
    (to the grooves at 1624).
  - **The zone's top.** 35 % existed only to clear the old line under the plate. With 35 %, the website's title would
    start 211 px lower than on the other function cards, whose zones start at 24 %, where the plate is.
  - **Measured.** The render's text zone is {12, 24, 75, 52}.
  - **Looked at.** At 1:1 and at phone ×2 (`fin/crops3a.png`) the rose line is a thin horizon low on the wall. It
    reads neither as an underline nor as a brass rule, and no letter touches it.
- **C2.** Mean relative luminance on the Sangeet: wall 0.025, plinth 0.205, porthole glass 0.776. At 1:1 the night
  terrazzo reads as the same stone at night: grey-blue cement, muted rose and grey chips. Its SD at phone scale is 17.7.
- **C3.**
  - Plinth SD at phone scale: 35.8 on the Wedding, Haldi and Mehendi (the three share the plinth); Reception 30.2,
    whose white terrazzo, the reviewer's model, is unchanged; Sangeet 17.7.
  - The black change alone gave 38.0.
  - A plain thinning of all three sieves reached 36.6 at 33 % cover and 35.9 at 30 %, but read at 1:1 as scattered
    chips on cement rather than a poured floor. The chosen mix keeps the floor packed: `fin/plinth-compare.png`, and
    the 1:1 crops in `fin/crops3b.png`.
  - Grey and rose are kept. The black is now pepper only, at most 10 px across.
- **C4.**
  - **Clearance.** Leaflet points were sampled with `getPointAtLength` / `getCTM` and measured against every text box's
    client rects. The nearest is the plate, at 51 px.
  - **Shadow.** 118 000 px² of shadow lies on the wall (the first palm put 73 000 there), so the same leaf mass still
    enters the wall's top left.
  - **The cut.** The fronds cross the groove line at an angle (235 px of cut edge), not as a comb of leaflets sliced
    along it.
  - **The text zone.** The Mehendi's `textZone` {10, 36, 80, 45} holds 0 shadow pixels.
  - **Looked at.** At 1:1 (`fin/crops3b.png`) the shadow starts under the last groove, and the rail and the band above
    it are clean.
- **C5, C10, C12, W2, W3.** Looked at every changed line at 1:1 (`fin/crops3a.png`): the venue, address and dress lines
  on the Haldi and Mehendi, the Wedding's invitation, the Sangeet's invitation and dress line, and the Reception's
  hashtag. Each is one clean line with no collisions.
- **C8.** At 1:1 at both edges (`fin/crops3b.png`), the top tube starts to bend just inside the edge and leaves the card
  mid-curve. The first and last stanchions stand at x 60 and 1020.
- **C9.** The reviewer's method (`float.cjs`): the text-free art resized to 39 px wide, in greyscale, range over mean.
  It was measured on wall with no hour detail in it: Mehendi y 900–1560, below the fronds; Reception y 260–1500,
  above the sea line. Every card measured 5 grey levels. Script: `fin/float-wall.cjs`.

### Checks

- **Render** (`tools/render-design.cjs`, with PDFs, 01:37): 0 problems and 0 warnings on all five cards.
  - Text zones: wedding {17, 16, 67, 62}, haldi {18, 24, 65, 47}, mehendi {17, 24, 66, 42}, sangeet {20, 24, 61, 47},
    reception {12, 24, 75, 52}.
  - Each PDF is one page of 810 × 1440 pt with live text. `pdftotext` lists every line of the Reception, the hashtag
    included.
- **Looked at** the whole sheet once, then two crop sheets of everything changed (`fin/crops3a.png`,
  `fin/crops3b.png`). The suite still reads as one façade re-timed. No new collision, no orphaned detail, no element
  louder than the names.
- **Film** (`films/make-film.cjs --contact-only`, 01:37): 64.538 s, 20 bars, 78 bpm, warnings `[]`.
  - The order is Haldi, Mehendi, Sangeet, Wedding, Reception, from the engine's default.
  - On the contact sheet the rail runs full width in every frame, and the Mehendi's shadow stays under the grooves.
  - The Sangeet's night plinth sits dark under the lit portholes. The Wedding scene now runs 36.9–46.2 s.
  - The Reception shows #ZenobiaWedsNeil and the rose line, and the close holds the names and date.
- **Words** (`words.cjs`, read-only): every date, time and address matches the slate verbatim on all five cards. The
  Wedding, Sangeet and Reception venues are present in capitals. On the Haldi and Mehendi the venue is split over two
  lines by C5, with the words unchanged.

### For the art director (slate wording kept verbatim; no change made)

- **"From 8 at night"** (Sangeet and Reception). It leans toward a calque of "raat 8 baje se"; "From 8 in the
  evening" is the more idiomatic English for an 8 pm start. This is the culture reviewer's note, and the cards use the
  slate's line.
- **The slate's layout text** quotes the Wedding's invitation as "request the honour of your presence / at the wedding
  of". The card now says "at the marriage of" (C12; PRODUCTION, "The words": the English lines are the designer's).
  The slate's description is untouched and now differs from the card.
- **The Haldi and Mehendi `venue` fields** are "Sea Breeze Court, the terrace" and "Sea Breeze Court, the verandah".
  After C5 the card sets "SEA BREEZE COURT" as the venue, and "The terrace" / "The verandah" leads the address line.
  Every word keeps the slate's order, so the reader still gets "Sea Breeze Court, the terrace, Marine Drive, Mumbai",
  but no single line holds the whole venue field. If the site or Canva matches venues by field, the slate could carry
  "Sea Breeze Court" as the venue and "The terrace, Marine Drive, Mumbai" as the address.

## Art director's rulings (7 December 2026)

One ruling, AD1 (must). It follows the art director's slate change at 02:07 UTC (commit 26e9441): both events'
`time_line` in `slate.json` is now "From 8 in the evening", and `SLATE.md` and `notes/slate-changes.md` say the same.
It is applied as written, and nothing else on the cards changed.

Files changed: `sangeet.html` and `reception.html`, one line each. `design.json`, `assets/marine.js`,
`assets/marine.css` and the other three cards are untouched. The edits were made at 02:08:15–16. The render with PDFs
(02:08:35–02:09:23) and the film contact sheet (02:10:34–02:11:30) both ran after them. Scratch scripts, crops and the
previous renders (`before/`) are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S10/ad/`.

### The ruling

| ID | Severity | Card | Outcome | Before → after |
|---|---|---|---|---|
| AD1 | must | Sangeet, Reception | **Applied as written** | `data-role="time"`: "From 8 at night" → "From 8 in the evening". This is the slate's text code point for code point: 21 characters, plain ASCII with ordinary spaces. The element and its style are unchanged: class `tx` (Jost 400, 40 px, ink, lining figures, untracked), group 4, top 1043 px on the Sangeet (baseline 1084) and 1151 px on the Reception (baseline 1192). |

The ruling calls the new line five characters longer. It is six (15 → 21), and nothing depends on that.

### Evidence (measured on the new renders, and looked at)

- **The line.** On both cards its box is now 371 px wide, x 355–726 (it was 257 px, x 412–669). Its height and y
  are unchanged (Sangeet 1041–1099, Reception 1149–1207). Contrast is 11.67:1 on the Sangeet (unchanged) and 10.93:1
  on the Reception (was 10.96:1).
- **The column.**
  - Sangeet details, in px wide: date 445, time 371, venue 342, address 354, dress 453. Before, the 257 px time line
    was a notch under the date. Now the block narrows evenly from the date through the time to the venue.
  - Reception: date 470, time 371, venue 562, address 414, hashtag 325. The time line now steps between the date and
    the tracked venue instead of dropping to a notch.
  - The plate, the invitation and the names (582–770 px) still set the column. The new line sits well inside x
    72–1008.
- **The rhythm.** No line moved: 54 px from the date to the time and 84 px from the time to the venue, as before. The
  Sangeet keeps eight lines and the Reception ten.
- **Nothing else changed.** A pixel diff against the previous renders shows the change on each card is a 366 × 42 px
  strip (x 357–722; Sangeet y 1052–1093, Reception y 1160–1201). On the phone renders only the same line changed.
  Both `.art.png` files are byte-identical, so the website's text-free art is unchanged. The Wedding, Haldi and
  Mehendi re-rendered to files of identical size.
- **Looked at.** Both whole cards and both phone renders (`ad/cards.png`, `ad/phones.png`). Then 1:1 before/after
  crops of the date, time and venue block (`ad/crops1.png`), and the new line at 2× and at phone ×3 (`ad/crops2.png`).
  It is one calm line in the same weight under the Medium date, clear of the tracked venue capitals. It reads easily
  at phone size, and the 8 is a lining figure.
- **Site text zones.** The render measures the Sangeet at {20, 24, 61, 47} and the Reception at {12, 24, 75, 52},
  the same as before: the widest lines set the zones, and the art inside them is unchanged. The site blocks in
  `design.json` stay as they are, the Reception's `textZone` {12, 24, 76, 52} included.
- **Text and words.** `pdftotext` lists "From 8 in the evening" in both new PDFs. The read-only `words.cjs` check
  finds every date, time and address on the five cards verbatim from the slate, both new time lines included. The
  Haldi and Mehendi venues keep C5's two-line split.

### Checks

- **Render** (`tools/render-design.cjs`, all five cards with PDFs, 02:08:35–02:09:23): 0 problems and 0 warnings on
  every card.
- **Film** (`films/make-film.cjs --contact-only`, 02:10:34–02:11:30): 64.538 s, 20 bars, 78 bpm, `warnings: []`, and
  nothing on stderr.
  - The exported layers (`films/10-marine-drive-deco/cards/sangeet/` and `cards/reception/`, `layers.json`) carry
    the new line. The text counts went from 126 to 132 characters (Sangeet) and from 174 to 180 (Reception). Both
    holds stay at 6 s, so the scenes keep their windows: Sangeet 27.7–36.9 s, Reception 46.2–55.4 s.
  - Frame 0 is the rose poster with "Zenobia & Neil" and "Saturday, 12 February 2028". Zoomed, the 32 s and 50 s
    frames show "From 8 in the evening" as one whole line under the date, neither doubled nor cut off.
  - The half-word "Sa" at 28 s is the engine's title wipe (V1, central), unchanged.

### For the art director (no change made)

- **The Sangeet's echo is back.** W3 changed the Sangeet invitation from "A night of music and dance for" to "An
  evening of music and dance for" so that it would stop echoing the time line "From 8 at night". With the time line
  now "From 8 in the evening", the card says "evening" twice, three lines apart: "An evening of music and dance for"
  over the names, and "From 8 in the evening" under the date.
  - The ruling allows no other change, and the echo breaks no fact, script line or brief rule, so the invitation
    line is unchanged.
  - If the echo should go, the smallest fix is to restore the designer's first line, "A night of music and dance
    for": 30 characters, shorter than today's 33, Jost Light 40 at top 709. It now echoes nothing on the card.
  - The Reception has no echo.
- **Still open from V3**, untouched by this ruling:
  - The slate's concept still quotes the wedding invitation as "…at the wedding of"; the card says "…at the marriage
    of" (C12).
  - The Haldi and Mehendi `venue` fields still print over two lines (C5).
- `S10-design.md` (§6.2 "The four cards" and §6.3 "Words") still quotes "From 8 at night" as the slate's line at the
  time of the plan. It is left as the record of the plan, and this section supersedes it.

## Art director, after the AD verify (7 December 2026)

- **V4 applied.** The Sangeet's invitation line is "A night of music and dance for" again (30 characters, the
  designer's first line), so the card no longer says "evening" twice above "From 8 in the evening". Same element:
  class "tx light", data-role invite, data-group 2, top 709 px.
- **Render.** `render-card.cjs` on the Sangeet: 0 problems, 0 warnings. Looked at the phone render and a 1:1 crop of
  the text block: the line centres under the plate as before, and the block reads "Sangeet / A night of music and
  dance for / Zenobia & Neil / Friday, 11 February 2028 / From 8 in the evening".
- **Film.** Not re-run here: every film is re-rendered on the fixed engine, and the line's only change is its words.

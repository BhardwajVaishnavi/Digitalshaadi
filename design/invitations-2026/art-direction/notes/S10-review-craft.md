# S10 Marine Drive Deco: craft review

Reviewer: craft (independent, adversarial), 7 December 2026. I did not make this design and changed nothing in the
repository; crops and measurements are in the scratch folder `work/S10/`.

**Verdict: ship after the shoulds.** No musts. Nothing here looks generated. There are no glows, gradients, foil,
perspective or melted ornament. The rail joints resolve, the chips keep an exact gap, and the type is set with real
care (Jost lining figures, a spaced middle dot, capitals tracked 0.12em with re-centring padding, well-spaced Limelight
names with a real Deco ampersand). Every fact and weekday is right, and every detail line is 40 px at 10.5:1 or more.
What keeps it from shipping today:
- the Reception's sea line reads as an underline;
- the night card keeps a daylight pavement;
- the terrazzo out-shouts the type on the function cards;
- the Mehendi's palm shadow contradicts the Haldi's sky and reads as the stock shadow overlay;
- two venue lines are wider than the names and the plates;
- the film runs 2.6 s over the suite limit;
- the website would set the names in Great Vibes.

All of these are fixable inside the slate.

## What I looked at

- `out/sheet.png`, `out/sheet-phone.png`, every card through the sheets and zoomed crops (rail at 2× and 4×, plates at
  1× and 3×, names, every 40 px line at 1.5×, terrazzo at 2×, fronds at 0.8× and 1.5×, porthole at 3×, the Reception
  plate and sea line at 3×), the phone renders zoomed 3× at the plates, fronds and portholes, a text-free art sheet and
  a greyscale sheet of all five, a contrast-stretched copy of the plaster, and the film contact sheet with frames 0, 9,
  10, 28, 37, 59 and 67 enlarged.
- Measured: the QA text boxes (widths, positions, contrast), the plaster's spread at phone scale, plinth against wall
  luminance, and plinth against text-block contrast at phone scale.
- Files are current: HTML at 00:04 (wedding) and 00:31 (functions), `marine.js` 00:44, `design.json` 00:52; renders
  00:52–00:53; `contact.png` 00:52. `check.json`: 0 problems, 0 warnings.
- Read: PRODUCTION.md, STUDIO.md, brief §2, §4, §6.3–6.5 and AD26, the S10 slate entry and SLATE.md section, the
  designer's notes, `marine.js`, `marine.css`, the five cards, `design.json`, `films/10-marine-drive-deco/film.json`,
  `make-film.cjs` (timing), and the site's lettering table (`src/lib/templates/layouts/artwork.tsx`, `shared.tsx`).

## Findings

### C1 (should): Reception, the plate and the sea line (y 630–633, x 0–1080)

**Problem.** The 3 px brass sea line runs along the plate's baseline, edge to edge. At phone size it reads as
"Reception" underlined: the overshoots of e, c and o fuse into it, and the p's descender is cut through. It reads
neither as a sea nor as a sign bar, so the card loses its only hour detail and becomes the Haldi layout in grey (P5,
P20; A24 risk).

**Fix.** Take the line off the type.
- Move it to y 1488, centred in the free wall between the address (its box ends at y 1345) and the plinth grooves
  (1624). Keep it full width and 3 px.
- Leave the plate standing free at baseline 630, like the other three plates.
- Shrink the Reception's `site.textZone` to `{x 12, y 35, w 76, h 41}`, so the website's text ends at y 1459, above
  the line.
- If the low line then reads as one more brass rule, colour it the suite's dusty rose `#b0736a`, the dusk, not brass.

### C2 (should): Sangeet, the terrazzo plinth (y 1660–1920)

**Problem.** The plinth keeps its daylight values on the night card.
- Measured luminance: plinth Y 0.59, wall 0.025 (8.5 times), porthole glass 0.77.
- So the brightest large area of the night card is the pavement. A daylight band 260 px tall competes with the lit
  portholes, which should be the card's only light (STUDIO's Sangeet mood: night, drama and contrast; P3 colour
  balance).
- The Reception already re-times its terrazzo (white), so the plinth is one of the hour's variables.

**Fix.** Re-time the plinth for night: mix the cement and the chip colours 50% toward the wall `#1d2a48`.

| Colour | Day | Night |
|---|---|---|
| Cement | `#e9e4dc` | `#838792` |
| Grey | `#9c8f86` | `#5d5d67` |
| Rose | `#b0736a` | `#674f59` |
| Black | `#1d1b1e` | `#1d2233` |

Keep the brass strips at the night brass `#c9a25a`. Check that the porthole glass is then the lightest thing on the
card (plinth Y about 0.2).

### C3 (should): Haldi, Mehendi, Sangeet (and the Wedding), the terrazzo plinth

**Problem.** At phone size the plinth is the loudest element on the card.

| Card | Plinth SD (phone scale) | Text block SD |
|---|---|---|
| Haldi | 41.8 | 38.3 |
| Mehendi | 41.8 | 38.8 |
| Sangeet | 41.4 | 36.5 |
| Wedding | 41.8 | 45.2 |
| Reception (white terrazzo) | 33.0 | 36.6 |

- The black pepper (18% of the chips, up to 16 px, black on near-white cement) is the highest local contrast on the
  card, so the eye drops to the bottom band before it reaches the plate and the names.
- Three chip colours on white cement also take each card to 7–9 colours, where P3 asks for 3–5 (A10's "uniform
  micro-detail" in a band).

**Fix.** Calm it toward the Reception's white terrazzo.
- In `marine.js`, set black to `[INK, 0.06, 5]`: 6% of the chips, and only in the smallest sieve.
- Thin the smallest sieve from `max: 3000` to about `1600`.
- Keep the grey and the slate's rose.
- Target a plinth SD at phone scale at or below the text block's (36 or less) on every light card.

### C4 (should): Mehendi, the frond shadows (top-left, x 0–840, y 0–650)

**Problem.**
- (a) The shadow falls on the band above the rail. The Haldi makes that band sky: its sun stands there ("the sun is in
  the sky above the terrace", designer's notes). So the same façade has wall above the rail on one card and sky on the
  next.
- (b) The shadow passes behind the rail without darkening it, though the rail stands between the palm and the wall
  (A9).
- (c) Sweeping across the card's corner and over the crown, it reads at phone size as the stock palm-shadow overlay of
  Instagram mock-ups (A23 lists palm shadows among the mock-up tells; Pinterest-saturated).

**Fix.**
- Clip the `#hour` fronds to the wall below the deck grooves, with a clipPath rect x 0–1080, y 207–1624.
- Move the crown down, from (−60, −140) to about (−60, 60), so the same leaf mass still enters the wall's top-left.
- Re-check the 38 px clearance to the plate.

The shadow then lies on this wall only, as a cast shadow does, and the rail and the sky stay clean.

### C5 (should): Haldi and Mehendi, the venue line (y 1125–1183)

**Problem.** "SEA BREEZE COURT, THE TERRACE" (779 px) and "SEA BREEZE COURT, THE VERANDAH" (834 px), in tracked Medium
capitals, are the widest and heaviest detail lines on their cards. They are wider than the names (611 px) and than
both plates (Haldi 402, Mehendi 668), so the bottom of the block outweighs the hero (P11). For comparison, the
wedding's venue is 486 px and the Sangeet's 342.

**Fix.** Set only "SEA BREEZE COURT" in the tracked capitals (about 430 px, in line with THE SEAFACE LAWNS). Move the
rest to the address line in Jost 400: "The terrace, Marine Drive, Mumbai" and "The verandah, Marine Drive, Mumbai"
(about 620–640 px). The slate's words are unchanged and the line count stays the same.

### C6 (should): the film, its length (`design.json` film block)

**Problem.** The suite film runs 67.6 s, over brief 6.3's 45–65 s for five cards.
- Timeline at 78 bpm: open 3 bars, four function scenes of 3 bars, wedding 4 bars, close 2, plus a 3 s tail.
- The wedding card is also held in full twice: the open (0–9.2 s) and its own scene (36.9–49.2 s).

**Fix.** Add `"bars": {"wedding": 3}` to the film block. The wedding scene goes from 12.3 s to 9.2 s and the film to
about 64.5 s. Re-run the contact sheet.

### C7 (should): all five cards, `design.json` site blocks

**Problem.** `"lettering": "royal"` makes the website set:
- the names in Great Vibes, joined by "weds";
- the title in Cinzel Decorative (the `LETTERING.royal` and `FONT` tables in `src/lib/templates/layouts/`).

That puts a script the brief bans as a template tell (A20) on a design that has no script, and Roman inscriptional
capitals where the card has Deco display.

**Fix.** Set `"lettering": "bold"` on all five: Abril Fatface titles, Playfair Display italic names and "&" as the
joiner. It is the nearest the site has to Limelight's heavy high-contrast display, with no script.

### C8 (could): all cards, the ship-rail (y 90–180)

**Problem.** The rail is a free-standing 900 px emblem: the bends land at x 90 and 990, with plaster on both sides and
above. At phone size it reads as an object on the wall (a bed-end or towel rail) more than as the crown of a building.
The signature device is present, flat and measured, but timid next to the terrazzo.

**Fix.** Widen the rail to the full façade.
- Straight run x 60–1020: eight 120 px bays, adding stanchions at 60 and 1020 to the existing 180…900.
- The one-module bends are then cropped by the card edges, and the rail reads as a continuous roof parapet.
- The Haldi sun's crossings are unchanged, because the existing stanchions keep their x.

### C9 (could): Wedding, Haldi, Mehendi, Reception, the plaster float

**Problem.** The wall's low-frequency cloud measures 9–10 grey levels peak to peak at phone scale (about 4–5%, SD 1.8)
on rose and lemon. That is more than the slate's 3%, and in the text-free art it shows as the horizontal smoke of a
fractal-noise clouds filter (A22: felt, not seen).

**Fix.** In `floatFilter`, halve the cloud component (`k = 0.2 * amount` to `0.1 * amount`) and keep the sand (`s`) as
it is. Target 2.5% peak to peak or less at phone scale.

### C10 (could): Haldi and Sangeet, the dress lines (y 1263–1321)

**Problem.** "Wear yellow" and "Dress code: Deco glamour" are instructions, but they are set in Jost Light 300, the
faintest weight on the card: about 0.9 px stems on the phone and about 1 px in the 480p film.

**Fix.** Set the dress lines in Jost 400. Keep Light for the invitation connectives only.

### C11 (could): Haldi, the plate "Haldi"

**Problem.** Limelight's H has a hairline right stem and crossbar: about 4 px at 140 px, 1.4 px on the phone, in brass
at 4.36:1. At a glance the word reads "Ⱶaldi".

**Fix.** Set the Haldi plate in the suite's darker brass `#6a4419` (6.6:1 on lemon; it is already in the palette, as
the tubes' lower-edge tone). Or accept it as the face's character.

### C12 (could): Wedding, the copy (y 356–795)

**Problem.** The plate "The Wedding" is followed four lines later by "at the wedding of": the same word twice in the
first six lines.

**Fix.** Use "request the honour of your presence / at the marriage of", the formal formula. The English lines are the
designer's to write (PRODUCTION, "The words").

### C13 (could): Haldi, `site.palette.accent2`

**Problem.** It is `#e9b949`, the sun's saturated yellow, and the website fills the couple-photo placeholder with it.
STUDIO asks for a quiet colour from the card's own art.

**Fix.** Use the wall's tint `#e6d798` (wall × 0.95), or the cement `#e9e4dc` as on the wedding.

### C14 (could): the film block, `order`

**Problem.** `order` restates the engine's default (haldi, mehendi, sangeet, wedding, reception). PRODUCTION says to
set it only when the community holds its functions in another order.

**Fix.** Remove `order`.

## Checklists (brief §2), item by item

### A-items (any yes is a must): none failed

- **A1, colour ramp.** Each card is one flat ground plus unrelated inks.
- **A2, light.** None: the sun is a flat disc, the portholes are lit by being cream, vignette 0.
- **A3, metal.** Brass is flat ochre with a printed darker lower edge, no gradient.
- **A4, AI palettes.** The Haldi has 85% in one warm hue against the AI wash's 95–97%; no pure white or black.
- **A5, near-repeats.** The rail is exact and mirrored, the three portholes are one drawing, the strips are on pitch.
- **A6, geometry.** The joints resolve and the chip gap is at least 3 px (seen at 4×).
- **A7, mush.** At 3–4× the rail, rims, chips and leaflets are crisp.
- **A8, hand.** One family of 5 px and 3 px; no ink filter.
- **A9, structure.** No hard fail, but see C4: the shadow passes behind the rail, and the band above the rail is sky
  on one card and wall on the next.
- **A10, motif soup.** The façade plus one hour detail; nothing in the text zone. See C3 for the plinth's
  micro-detail.
- **A11 to A15.** No figures, no mash-up, no Western stand-ins, no pseudo-text, no blank arch.
- **A16, facts.** Weekdays computed: 9, 10, 11, 12 and 13 February 2028 are Wednesday to Sunday. Slate facts are
  verbatim and "onwards" appears nowhere.
- **A17 to A20.** No boilerplate, no template furniture, no type effects. Two families and three sizes per card on the
  cards themselves; see C7 for the website.
- **A21 to A23.** All vector. One print grain. No mock-up; see C4 for the palm-shadow trend.
- **A24, one image.** Each function changes the wall, its hour detail and its sentence. C1 matters here: the
  Reception's detail currently reads as typography.
- **A25, film.** Fade only, no particles, held last frame. For the engine's title wipe, see the notes for central
  below.

### P-items (any no is a should unless marked must)

- **P1, one idea.** Yes.
- **P2, empty paper.** Yes: 73–80% calm ground; text zones measured.
- **P3, flat-ink economy.** No: 7–9 colours a card, from the terrazzo (C3).
- **P4, grounds.** Yes.
- **P5, construction.** Yes in the geometry, no in the Reception's line (C1).
- **P6, one hand.** Yes.
- **P7, imperfection.** Yes. The 1 px plate offsets are barely felt; the human note comes from the chips and the
  plaster.
- **P8, named tradition.** Yes: Marine Drive Deco.
- **P9, museum art.** n/a.
- **P10, metal.** Yes.
- **P11, hierarchy.** Yes on the wedding, Sangeet and Reception; no on the Haldi and Mehendi (C5).
- **P12, typographic detail.** Yes: lining figures, the Deco ampersand, spaced middle dot, typed capitals. No small
  caps are used, so none are faked.
- **P13, date unit.** Yes.
- **P14, scripts (must).** n/a.
- **P15, bilingual balance.** n/a.
- **P16, air around the names.** Yes: about one cap height on the wedding (97 and 102 px), 104 and 92 px on the
  function cards; margins 126 px or more.
- **P17, cultural precision (must).** Yes for craft: one honorific system, no invocation per the slate. The culture
  review owns this item.
- **P18, specificity.** Yes.
- **P19, completeness.** Yes. Three lines run 36–39 characters (slate wording).
- **P20, suite logic.** Yes.
- **P21, phone legibility (must).** Yes: every line reads at 390 px wide; details 10.5:1 or more; plates 3.65:1 or
  more at 140 px; the greyscale sheet reads.
- **P22, text-free art.** Yes: each façade is calm and complete with a clear wall.
- **P23, Canva.** Yes: live text, two families, tracking 0.12em, no small low-contrast lines. Limelight is still
  unconfirmed in Canva (slate).
- **P24, print.** Yes: vector, with the brass as its own plate.
- **P25, film frames.** Yes: frame 0 is the poster and the last frame holds.

## Film (brief 6.3–6.5)

- **Sizes and safe areas (6.4).**
  - Date, time and venue are 40 px Latin on every card.
  - Wedding names are 140 px. The function cards' names are 80 px as secondary lines, as the slate sets them; the
    pilot's function cards set theirs at 40 px, so the 96–160 px rule is read for the hero names. Not a finding.
  - All text sits inside x 126–960 and y 347–1452.
  - Names and dates sit inside y 600–1300 on all five: wedding names 848–1158 and date 1202–1260; function names
    837–935 (Reception 945–1043) and dates 987–1045 (Reception 1095–1153).
- **Film block (6.5).** Particles none on every scene, vignette 0, parallax 0 (architecture), shimmer 0, transition
  fade, no doors. `make-film` gives no warnings.
- **Contact sheet.** Frame 0 is the rose façade with Zenobia & Neil and the date. The layers are clean, nothing is
  doubled or cut, there is one transition type, and the film ends on a held frame with names and date. The only
  failure is the length (C6).

## Notes for central (not for the finisher)

- The engine's plate wipe runs left to right, so mid-frames show half-words ("Sa" at 28 s). That is close to A25's
  "text types on". A whole-word fade-and-rise for titles would avoid it.
- Each scene opens on the bare façade for about 0.6 s (37 s, 59 s) before its text arrives. This is engine pacing, but
  noticeable on a type-only film (T3).
- Limelight still needs confirming in Canva's font menu, or uploading to the Brand Kit (fallback Italiana, per the
  slate). This is for the Canva importer.

## Keep

- The measured system: the module, the rail joints, the chip gap and the 5 px / 3 px family.
- The plate on one baseline (630) across the function cards, so the fades only re-time the wall.
- The Sangeet as a whole (once C2 is done).
- The Haldi's sun behind the rail.
- The wedding's type: the names lead clearly, and the twelve lines group well.

# S06 Kanchi Korvai: finisher's record

## Round 1 (7 December 2026, UTC)

Inputs: `S06-review-craft.md` (C1-C14) and `S06-review-culture.md` (W1-W5). Outcome: every should is fixed except
the wedding half of C5, which the culture reviewer kept (see C5). The coulds C9, C10, C12, C13, W3, W4 and W5 are applied.
C8, C11 and W2 are declined, and C14 is central. The renders and the contact sheet are current (see Checks).

Files changed: `assets/korvai.js` (geometry, rules, sheen, zari shift), `assets/korvai.css` (`.tx.ta.mark`),
`wedding.html`, `reception.html`, `design.json` (film `bars`, the concept's geometry). `haldi.html`, `mehendi.html`
and `sangeet.html` are unchanged; they change only through the shared script.

### Fixed

**C2 (should) and C1 (should): the korvai at the temple's own scale, with 48 px of air for the column.**
The C2 geometry, the temple scaled by 5/3 (`KK.G` in `assets/korvai.js`):

| Element | Before | Now |
|---|---|---|
| Border field | x 0-238 | x 0-190 |
| Zari pair (3 px lines) | x 228-231, 235-238 | x 180-183, 187-190 |
| Korvai gap (body colour) | x 238-240 | x 190-192 |
| Teeth | x 240-276: 40 teeth, pitch 48, 4 tiers 9 px deep (42/30/18/6) | x 192-252: 24 teeth, pitch 80, 4 tiers 15 px deep (70/50/30/10) |
| Text column | x 300-1000 | unchanged |

- The interlock is still exact (70 + 10 = 50 + 30 = 80), and each border tooth is the body's tooth turned round.
- The repeat is exact: 24 × 80 = 1920.
- The row closes on half a body tooth at both edges (A6). There is 5 px of body colour at y 0-5 and y 1915-1920, checked
  at 300% on the wedding and by pixel on all five cards.
- Phone (0.36): each tooth is 22 px deep on a 29 px pitch, with steps of about 5 × 4 px. At 400% on all five phone
  renders the four steps of every tooth stay visible, so the row reads as temples, not as pinking.
- Air between the teeth and the type: the tips end at x 252. Measured ink starts at x 299-303 on every stem, so there
  are 47-51 px of air (17-18 px on the phone), against 24 px before. Two letters reach further left: the A of
  “Alwarpet” at x 298 (46 px) and the tail of the J in “Janavasam” at x 296 (44 px), as a diagonal and a descender may.
- No text moved.

**Deviation from the slate (recorded as C2 asks).** The slate's craft system gives a 238 px field (22% of 1080) and teeth
“36 px tall on a 48 px pitch”. The card now has a 190 px field. The band reads 222 px to the middle of the teeth (20.6%)
and 252 px to their tips (23.3%). The teeth are 60 px deep on an 80 px pitch. This answers the slate's own risk 1: at the
slate's size the teeth closed up into a zigzag on the phone. The zari's 3 px lines, 4 px apart, the 2 px gap and the pick
breaks every 120-180 px on the border are as the slate gives them. `design.json`'s concept and the comments in
`korvai.js` now describe the new geometry.

**C3 (should): the body rules are unbroken.** `KK.rule` draws both lines of every divider with no pick break:
`zariRun(..., [])`. The rule seeds (`KK.SEED.rule`, `PAL[x].seed.rule`) and the rule stream in `KK.dress` are removed.
Checked at 100%: the wedding's two muhurtham rules (y 1256, y 1437) and the Kutcheri's two programme rules (y 1024,
y 1180) are whole and identical. The pick breaks stay on the border's long zari only, where they read as weaving.

**C4 (should): film length.** `design.json` `film.bars = {"card": 3, "wedding": 4}`. The timeline is open 4, Mehendi 3,
Kutcheri 3, Varaverpu 3, Mangala Snanam 3, Muhurtham 4 and close 2: 22 bars, 63.0 s with the cadence (it was 73.9 s).
Each function card's scene is 8.18 s, so it holds 5.7 s once its text is in (1.6 s of reveal, 0.85 s of transition).
`make-film` gives no warnings. The contact sheet was re-run.

**C5 (should), the Varaverpu half, with W1 (should): “Janani *with* Aravind”.**
- `reception.html` names line: `Janani <span class="amp">with</span> Aravind`. It is Bodoni Moda SemiBold 64 px, with
  “with” in its italic, as the ampersand was.
- Measured ink: x 301-909 (609 px; it was 537 px with “&”), inside the 700 px column.
- The Kutcheri's “in honour of / Janani & Aravind” keeps its “&”: no possessive comes before it (both reviewers agree).

**C6 (should) with W3 (could): the parentage break.** “son of Sri R. Krishnan” / “& Smt. K. Kalyani”. The words are
the same, the lines are 22 and 17 characters, and the block keeps its height. The connector now heads the second line,
as in the hero's “& Aravind” above it. Ink: x 300-680, y 1002-1095.

**C7 (should) with W5 (could): the wedding's address.**
- The address is now “T. Nagar, Chennai”: the slate's own address fact, the same as the Mangala Snanam's and the
  Varaverpu's under the same mandapam. Ink: x 300-621.
- The card stays at 13 lines.
- This is a consistency fix against the slate's event note, which asked for “Chennai”. The note's 34-character worry
  applied only to the venue and the address joined on one line.

**C9 (could) with W4 (could): the pillaiyar suzhi as the card's first mark.**
- New class `.tx.ta.mark` (Tiro Tamil 64 px, `color: var(--zari)`, flat, no foil). `lang="ta"` and the character
  U+0B89 are unchanged.
- Top 258 px, with left nudged to 297 px for the glyph's side bearing.
- Measured ink: x 301-359, y 291-325. The ink top is still y 291, the ink is 35 px tall (it was 26 px), and the left edge
  sits on the column.
- Colour: #d1aa55, 4.77:1 at the worst pixel on the arakku (QA).
- The wedding now uses four sizes (130/64/48/40), all from the slate's ladder (A20). On the phone the mark is about
  13 px tall, in gold.
- Applied because it was cheap and clearly better: the auspicious mark is no longer smaller than the details below it,
  and it is in the accent ink, as culture-type §2 sets an invocation.

**C10 (could): one sheen lift for the five silks.** `KK.PAL[x].sheen` is the band's peak per colourway (haldi 0.03,
wedding 0.019, sangeet 0.017, mehendi 0.016, reception 0.014), and `KK.dress` passes it to `KK.sheen`. Measured along
y 1700 as 24 × 24 px block means of L*, which smooths out the dither:

| Card | ΔL* before | ΔL* now |
|---|---|---|
| Mangala Snanam | 0.73 | 0.73 |
| Muhurtham | 1.79 | 1.03 |
| Kutcheri | 2.08 | 1.18 |
| Mehendi | 2.05 | 1.08 |
| Varaverpu | 2.24 | 1.01 |

The reviewer's single-row method reads up to about 20% higher (their before figures: 0.9, 1.9, 2.1, 2.2, 2.5). The night cards no longer show a diagonal streak on the
sheet or the phone sheet. The WhatsApp encode (CRF 24) on the dark grounds is still to be checked in the central render,
as the finding says.

**C12 (could): air under வரவேற்பு.** The heading is at top 479 (it was 489), and every line under it moved down 10 px
(hosts 733, invitation 785, names 933, date 1064, times 1121, venue 1277, address 1329). Measured: 83 px from the
heading's ink (bottom y 656) to the hosts line (top y 739); it was 62. The block's ink is y 507-1375, still centred on
y 941.

**C13 (could): two zari lines on the mustard and the vadamalli.** `zariShift: -2` on the haldi and reception
colourways (`KK.korvai` applies it). On those two cards the lines sit at x 178-181 and 185-188. A 2 px strip of border
colour (x 188-190) now parts the inner line from the 2 px gap (x 190-192), so the pair reads as two 3 px lines, as on
the other three cards (checked at 300%). The wedding, Mehendi and Kutcheri are unchanged.

### Declined, or not for the finisher

**C5 (should), the wedding half (“*with* Aravind” on the Muhurtham): declined.**
- C5 makes this conditional: “The slate wrote ‘&’, so the culture reviewer should confirm the convention.”
- The culture reviewer considered exactly this and kept it (S06-review-culture, “Considered and left” 1). Their reason:
  the slate's hero is “Janani” over “& Aravind”, and the parentage line under it (“son of Sri R. Krishnan / & Smt. K.
  Kalyani”) makes Aravind someone else's son, which resolves “their daughter”. The Varaverpu has no such line, so it
  takes “with” (W1, done).
- C6 also argues from the hero's “& Aravind”: the parentage now heads its second line with “&” to match it.
- The art director may still choose the research's “their daughter Ananya with Vihaan, son of …” convention (brief
  3.0). See “For the art director” below.

**C8 (could): Latin function titles at 156 px: declined.**
- The slate fixes one ladder for the suite, 130 / 64 / 48 / 40, with the function titles at 130 px, the same size as
  the wedding's names.
- At 156 px the three Bodoni function titles would outsize the wedding's names on the suite's main card and add a fifth
  size to the suite.
- Hero to detail is 3.25:1, inside P11's range, and on the sheet and the phone sheet each title leads its card.
- வரவேற்பு carries more ink at the same size because Tamil letters are taller at a given size. That is the slate's
  pairing (one Indian-script hero among four Bodoni ones), not a hierarchy fault.
- The finding is polish, and it would undo a stated art-direction choice.

**C11 (could): deepen the Kutcheri's border to #3a1434: declined.**
- The finding leaves the choice open (“decide which matters more”).
- The slate's vadamalli is #5a2350: it is the Varaverpu's ground. The Kutcheri's border is that same cloth, the link
  between the two evening cards (the film crossfades from one to the other).
- #3a1434 (L* 13.5) reads as a near-black aubergine, not vadamalli, and the suite would then have two vadamallis.
- In greyscale, and for many colour-blind guests, the join is still drawn by the gold zari pair: 5.36:1 on vadamalli
  and 4.41:1 on peacock.
- With C2 the teeth are now large blocks of contrasting hue for everyone else.
- This is reported for the art director under the colour pair: the teeth themselves stay 1.21:1 in luminance.

**W2 (could): replace the Mehendi note with “For the women of both families”: declined.**
- The finding assumes the note adds only who is invited. “Henna for Janani and the women of both families” also tells
  the women guests that henna will be applied for them too, so they come with time and bare hands. That is practical
  information, and the proposed line drops it.
- The line is the slate's own note for this card, printed word for word, as the Mangala Snanam's note is.
- The finding itself allows keeping it if the slate's note stands word for word.
- The repetition of “Janani” was weighed at design time (S06-design.md, stage-2 risk 5) and kept.

**C14 (could, central): nothing for the finisher.** `film.shimmer` stays 0 until the engine can give the light pass to
one scene or to `.foil` elements only. Then this design's wedding scene can take 0.3, as the slate's treatment asks.
This is on the central engine list.

### Checks

- `render-design.cjs` (with PDFs): 0 problems, 0 warnings on all five cards (`out/check.json`).
- The PDFs embed only Tiro Tamil (Regular, Italic) and Bodoni Moda 11pt (SemiBold, SemiBold Italic).
- The wedding's text, extracted from its PDF, reads in order: உ, hosts, invitation, Janani / & Aravind, the new
  parentage, date, சுப முகூர்த்தம், time, the mandapam / T. Nagar, Chennai.
- Weekdays recomputed: 3, 4 and 5 November 2027 are a Wednesday, Thursday and Friday.
- Looked at: the sheet and the phone sheet; the five korvai joins at 300% (card) and 400% (phone); the wedding's top
  lines, parentage, muhurtham block and address at 100%; the Varaverpu's heading, hosts, invitation and names line at
  100%; the Kutcheri's programme rules at 100%; the top and bottom ends of the row at 300%.
- Measured every line's ink (full.png minus art.png):
  - The four function blocks are centred on y 940.5-941.5.
  - Nothing is within 80 px of the right edge: the largest x is 979, the end of வரவேற்பு.
  - Names and dates are inside y 600-1300.
- `make-film.cjs --contact-only`: 63.0 s, 22 bars, no warnings.
  - Frame 0 is the poster (names and date). The gold உ arrives at 1 s, and the venue is on screen by 5 s.
  - The function scenes run Mehendi 10.9-19.1 s, Kutcheri 19.1-27.3 s, Varaverpu 27.3-35.5 s and Mangala Snanam
    35.5-43.6 s. The Muhurtham runs 43.6-54.5 s and the held close 54.5-63 s.
  - The silk, korvai and sheen stay whole and still in every frame. The new teeth read as temples at 200% of the
    contact frames, and “Janani *with* Aravind” holds on the Varaverpu.
  - The empty silk for about 1 s between the wedding scene and the close (now at 55 s) is engine behaviour, as the
    craft review noted.

### For the art director (slate points, not changed by me)

1. **Korvai geometry**: the slate's 238 px field and 36 px teeth on a 48 px pitch read as a zigzag on the phone. They are
   now a 190 px field and 60 px teeth on an 80 px pitch (C2). Please accept this deviation or say otherwise.
2. **Wedding address**: the slate's event note asks for “Chennai” alone. The card now prints the slate's address field,
   “T. Nagar, Chennai” (C7, W5), as the other two cards at the same hall do.
3. **“& Aravind” on the Muhurtham**: kept as the slate writes it (see C5). The research's convention for the bride's
   parents' card is “their daughter … with …, son of …”. If the art director prefers it, the change is one span in
   `wedding.html`, on the line “with Aravind”, at 64 px italic on Aravind's baseline (about 650 px).
4. **Film shimmer**: the slate's 0.3 for the foil names needs the engine change in C14 before it can be used.
5. **Muhurtham window** (from the culture review, still open): Friday's Rahu kalam begins at about 10.25 by Chennai's
   sunrise, against the printed 10.30. The family's purohit should confirm the window. Before release, a native Tamil
   reader should sign off சுப முகூர்த்தம் (draft-native in the deck).

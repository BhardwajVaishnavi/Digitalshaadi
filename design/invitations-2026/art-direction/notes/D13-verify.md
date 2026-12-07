# D13 Paithani Shot Silk: verifier's verdict

Verifier: adversarial, independent of the designer, both reviewers and the finisher. 7 December 2026, 01:40–02:00 UTC.
Judged against `slate.json` D13, `SLATE.md` § D13, PRODUCTION.md, STUDIO.md and `research/brief.md` §2 and §6.

## Verdict: PASS (ships)

No must remains. Every must and should in `D13-review-craft.md` and `D13-review-culture.md` is in the source and in my
own render, and each fix is right. The declined parts hold:
- C2's three-cell ring;
- C6's Yeseva muhurt;
- C10's tempo change, which the finding itself reserves for the film lead. I checked that no in-lane change gets the
  film under 35 s without reshaping the score (see C10).

The film's last 1.85 s over brief 6.3 is therefore a central decision, listed below for the film lead. One could is
new (V1), and four central notes are at the end.

## What I ran and looked at

- **Render** (`tools/render-design.cjs`, 01:40 UTC):
  - 0 problems, 0 warnings, no design problems;
  - text zones: wedding 9 / 9 / 82 / 52, Sakharpuda 9 / 17 / 82 / 42;
  - every output is byte-for-byte the size of the finisher's 01:14 render (deterministic).
- **Film** (`films/make-film.cjs --contact-only`, 01:45 UTC):
  - `"warnings": []`;
  - timeline open 3, engagement 3, wedding 3, close 2 bars at 78 bpm: 36.846 s.
- **Looked at:**
  - `sheet.png`, `sheet-phone.png`, both `.art.png` and the contact sheet;
  - the middle bangdi mor at 2× in both colourways and in greyscale;
  - every Devanagari run at 3×, and every Latin line at 1–1.4×;
  - the narali and zari line at 3×, the asawali where it leaves the card at 2.5×, and the card's foot at 3×;
  - the Sakharpuda's narali-to-bangle junction at 2×.
- **My scripts** (scratch, `work/D13/verify/`, none in the repository):
  - `ident.cjs`: repeats and registration, built from the live `paithani.js`;
  - `words.cjs`: every line against the slate, by code point;
  - `ink.cjs`: ink boxes, from full minus art;
  - `contrast.cjs`;
  - `kmeans.cjs`: 6 clusters, 64 × 64 of the whole card, k-means++.

## The findings, one by one

**C1 · must · fixed, verified.** The source has no `faults()`, no locked-cell bookkeeping and no seed in `PS.narali`.
My own check, built from the live script:
- **Peacocks.** On both cards the three 34 × 34 peacock boxes are identical, and the bird is not mirror-symmetric, so
  every one faces right.
- **Repeats.** The mor row repeats on 60 cells and each asawali band on 30. The only exception is 25 cells a band: the
  footprint of the two edge flowers, left off at x 0 and x 180 on both sides alike. That is a deliberate edge
  treatment, which P5 allows.
- **Narali.** It is deterministic: one tooth of 28 / 20 / 12 / 4 px picks on a 32 px pitch, with a tooth on the axis,
  and every tooth whole at 3×.
- **The hand that remains.** The per-pick zari strength and the weft slubs vary only by row, so every unit in a row
  stays identical (P7 holds).
- **The slate.** It still asks for weaving faults. Removing them is right, because A5 forbids drift in a woven repeat on
  every design.

**C2 · should · fixed, verified.** The naksha is redrawn in the same 34 × 34 box. It reads as a peacock at 2×, at phone
size and in greyscale:
- a crest of three stalks;
- a head with a zari eye and a rani beak;
- a stepped neck and a blue teardrop body;
- a wing in warp silk edged in rani;
- two-pick legs, with both feet on the ring;
- a five-cell train following the bangle, with four diamond eyes.

The three-cell ring was **declined, and the reason holds**: its zari middle cell is the ground's own colour, and its
inner rani cell would overwrite the feet.

**C3 and C4 · should · fixed, verified.**
- **Threads.** The creeper, the wing and the train are woven in each card's warp: 4.63 : 1 (wedding) and 6.04 : 1
  (Sakharpuda) on the zari, against parrot green's 1.75 : 1. `PS.COL` and `design.json` no longer carry #4c9a3c.
- **k-means, whole card.**
  - Wedding: ground #265230 56 %, zari #d4a549 15 % (hue 39), pallu mix #b18052 13 % (hue 29).
  - Sakharpuda: ground #5f1f46 65 %, zari #d9aa4f 9 % and #bc8a55 9 %.
- **Result.** There is no one-hue ramp (A1), and each card has five colours (P3).

**C5 · should · fixed, verified.**
- The names are 108 px on one line, ink x 123–961. The italic lines are 36 px, so the hero ratio is 3.0 : 1.
- The honorifics' ink centres are x 293 over Ketaki (293.5) and x 786 over Omkar (783.5).

**C6 · should · fixed, verified.** Every date, time, venue and address line is 44 px.
- The Yeseva muhurt was **declined, and the reason holds**. The slate's own type spec sets the muhurt in the details'
  roman, and it gets its emphasis by arriving last. In the contact sheet it arrives last, at 5 s.

**C7 · should · fixed, verified.**
- "Sakharpuda" is Yeseva One in zari inside the italic line. It holds by weight in greyscale, at 5.4 : 1 at worst on the
  weft.
- Whether the mixed line survives Canva is the importer's check. Under `tools/CANVA.md`, a style lost in the import is
  a notes item, not a failure.

**C8 · should · fixed, verified.** The lines read "son of Sau. Manisha" / "& Shri. Shrikant Patwardhan". The characters
are verbatim; only the break moved.

**C9 · should · fixed, verified.**
- The wedding and Sakharpuda grids are identical below y 1524: 11,880 cells, 0 differ.
- Their zari pick strengths are identical: 66 picks, 0 differ.
- The peacock row sits at y 1524 and the lower asawali at y 1758 on both.
- The ghost that remains mid-dissolve comes from the engine's fade push-in (central note 1).

**C10 · should · fixed in part; the declined part holds.**
- `film.bars` is present, and the film is 36.85 s against brief 6.3's 25–35 s.
- I checked whether a change in the design's own lane reaches 35 s at the preset's 78 bpm. It needs 10 bars:
  - **`"close": 1`.** `score.py` plays only the last bar of charukeshi's two-bar ending. The approach,
    "G m P d P m G R", is dropped before the final Sa.
  - **`"open": 2`.** The dissolve would begin about 5.3 s in, just as the muhurt lands, so the complete poster would
    barely hold.
  - **`"engagement": 2`.** Under the engine's 4 s minimum hold, so it is not an option.
- Every route reshapes the score or the reading time, and the finding reserves that for the film lead. The issue is
  listed below for the film lead.

**W1 · could · fixed.** The concept now carries the given parenthesis. The other sentences the finisher changed are
true of the cards. Its Devanagari matches the slate by code point, and it has no straight quotes.

**C11–C15 · could · fixed, verified.**
- C11: the invocation's ink centre is x 539.5 on both cards.
- C12 and C13: the O–m and "Sunil Joshi" gaps look right at 1.4×.
- C14: `RX` is 0.7, and the narali shares it.
- C15: the wedding column's ink runs y 208–1144, and the venue sits 141 px above the zari line.

## Independent hunt: no must found

- **Facts.**
  - Wedding: all 11 lines match the slate character for character.
  - Sakharpuda: all 10 elements match.
  - The five Devanagari runs are identical by code point (dandas U+0965, कां = 0915 093E 0902).
  - 22 May 2027 is a Saturday and 14 March 2027 a Sunday (computed).
  - Both ceremony times take "at", and "onwards" appears nowhere.
- **Shaping at 3×.**
  - It is all correct: the श्र of श्री, the Marathi श in गणेश and शुभविवाह, प्र's ra-phala, न्न, the u, i and au matras,
    the anusvara of कां.
  - There are no dotted circles and no fallback glyphs.
  - Every run is in Tiro Devanagari Marathi with `lang="mr"`, line-height 1.55 and no tracking.
- **Type.**
  - Every font loaded; each card uses two families.
  - Tiro's italic is real, with its own ampersand, and Yeseva has a roman ampersand.
  - Lining figures were confirmed at zoom: 22, 2027, 11:35, 14, 11.
- **Phone.**
  - The smallest text is the 36 px italic, about 13 px on a 390 px screen, and it reads in the phone sheet.
  - Cream is 7.0–7.8 : 1 on the wedding and 9.0–10.0 : 1 on the Sakharpuda. शुभविवाह is 4.2–4.6 : 1 at 80 px.
- **Nothing cut off.**
  - The text's ink is at least 118 px from each side.
  - Every peacock, bangle and flower inside the card is whole.
  - The cloth runs off the sides and foot as a length of cloth would.
- **AI look and clip art.** I found none:
  - no glow, gradient, sparkle or figure;
  - every motif steps on a true 6 px grid, and every peacock is one naksha facing one way;
  - it reads as a woven Paithani, not an illustration.
- **Text-free art.** Both `.art.png` are complete, calm lengths of cloth. Inside the text zone the luminance varies by
  only 7 levels on the wedding and 6 on the Sakharpuda: the weft stripe, nothing else.
- **One hand.** The two cards share one loom script, one type system and registered pallus. The Sakharpuda is lighter:
  nine lines and a narrower pallu.
- **Culture.**
  - ॥ श्री गणेश प्रसन्न ॥ appears once, at the top of each card, and there is no kuldevata line.
  - Sau. and Shri. are one honorific system; चि. सौ. कां. and चि. appear on the Sakharpuda only, as the slate has them.
  - Hirva green suits the Shubhvivah, and nothing figurative appears but the Paithani's own peacock.
  - "Shubhmuhurt at 11:35 am" matches the Marathi शुभमुहूर्त convention in `culture-type.md`.

## Brief 6.4: sizes and safe areas, every card

| | Wedding | Sakharpuda | Rule |
|---|---|---|---|
| Date, time, venue (Latin) | 44 px | 44 px (with the address) | ≥ 40 px |
| Devanagari | 44 and 80 px | 44 px | ≥ 44 px |
| Other lines | 36 px italic | 36 px italic | ≥ 30 px |
| Names | Yeseva One 108 px | 108 px | 96–160 px |
| Rule | zari line 3 px (not foil) | 3 px | 3 px |
| Text, ink extent | x 123–961, y 208–1144 | x 123–961, y 356–1085 | x 72–1008, y 144–1700 |
| Names, ink | y 666–745 | y 712–791 | inside y 600–1300 |
| Date, ink | y 985–1030 | y 873–918 | inside y 600–1300 |

Every line passes.

## design.json: complete for the website pack and the film

- **Top-level keys.** Every one is present. The headlines, Shubhvivah and Sakharpuda, are the slate's.
- **`site` blocks.** Both cards carry lettering `bold`, emphasis `names`, align `center`, backdrop `none`, and ink, soft,
  accent and accent2.
  - On the lighter weft, the wedding's colours score 7.02, 5.52 and 4.67 : 1, and the Sakharpuda's 9.02, 7.18 and
    5.44 : 1. All clear 4.5 : 1.
  - `accent2` is each card's own weft.
  - No `textZone` is needed: the body is plain from the top down to the narali.
- **`film`.** It matches the slate: charukeshi-santoor in E, seed 91, fade, particles `none` on all four scenes,
  parallax 0, vignette 0, shimmer 0 and grain 0.02, plus `bars` (C10). It has no `order` key, so the engine runs
  open → engagement → wedding → close, the Sakharpuda first, as in life.
- **`credits`.** None, because there is no museum art.
- **Engine work.** It is a central decision, and the designer's notes record it; the body and the pallu are separate
  layers.

## Film (contact sheet, 37 frames)

- **Frame 0.** The wedding poster: the names and the date over the complete cloth.
- **Open.** The invocation and शुभविवाह arrive at 1 s, the hosts at 2 s, the invitation at 3 s, then the parents and
  the venue. The muhurt arrives last, at 5 s.
- **Sakharpuda, 9.2–18.5 s.** It arrives line by line; the honorifics come about 1 s before the names, in reading order.
- **Wedding, 18.5–27.7 s.** Then the close: the names and the date, held to the end.
- **Motion.** One transition type and no particles. The cloth is still between the dissolves.
- **No other A25 or P25 tells.**

## Remaining issues

1. **C10 (the rest of it) · should, central · film.**
   - **Where:** `design.json` → `film`.
   - **Problem:** the film is 36.85 s, against brief 6.3's 25–35 s for a single with an engagement card.
   - **Fix:** the film lead sets one of these:
     - `"bpm": 84` (34.4 s; keeps the composed two-bar cadence and every scene's proportion; the finding's route,
       which I recommend);
     - or, if the tempo must stay, `"bars": {"open": 3, "engagement": 3, "wedding": 3, "close": 1}` (33.77 s; drops
       the cadence's approach bar, while the final Sa still rings through the 3 s tail).
   - **Then:** re-run `--contact-only`.

2. **V1 · could · both cards · the pallu `bands` in `wedding.html` and `engagement.html`.**
   - **Problem:** each list asks for one pick more than the grid holds: the wedding's for 97 against 96 rows, the
     Sakharpuda's for 71 against 70. The closing `{ pick: 'rani' }` is silently dropped, so both feet end blue, zari,
     zari (y 1902–1920). It is invisible at any size, but the source does not say what is woven.
   - **Fix:** delete the trailing `{ pick: 'rani' }` from both `bands` arrays. There is no visual change.
   - **Optional:** in `PS.pallu` (`assets/paithani.js`), throw when the bands need more picks than `rows`, as it already
     does for an off-grid `y0`.

## Central notes (not design defects)

1. **The fade's push-in.** The engine pushes the incoming card in from 1.04× while it fades. Even with registered pallus,
   the peacock row ghosts by about 5 px mid-dissolve (9 s and 18 s), and the close's 1.025× start does the same at
   about 28 s. A no-push fade would keep the cloth still, as the slate's treatment asks.
2. **The crossfade's midpoint.** The green-to-purple crossfade passes through a grey-brown (about #40383a); a colour dip
   would keep it alive.
3. **Canva.** Yeseva One is still unconfirmed in Canva's menu: upload the OFL file to the Brand Kit, or fall back to
   Bodoni Moda Black, as the slate says. Check that the Sakharpuda's italic line keeps "Sakharpuda" in Yeseva zari.
4. **The honorifics' roles.** They carry `data-role` `bride` and `groom` (the slate's roles), so the engine gives them the
   names' ink reveal. That is harmless here.

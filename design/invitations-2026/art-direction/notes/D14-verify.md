# D14 Kalam & Madder: verifier's verdict

## Round 1 (7 December 2026)

Verifier: adversarial, independent of the designer, both reviewers and the finisher. I checked every finding in
`D14-review-craft.md` (C1–C11) and `D14-review-culture.md` (W1–W2) against `D14-fixes.md`, in the source and in my own
render. I then hunted for musts on my own, ran the film contact sheet and checked brief 6.4 and `design.json`.

What I judged:
- Sources: `wedding.html` 01:29, `engagement.html` 01:34, `design.json` 01:40, `assets/kalam.js` 01:46 UTC.
- My render with PDFs: `out/` at 01:54 UTC.
- My film contact sheet: `films/14-kalam-and-madder/out/contact.png` at 01:58 UTC.

Both renders are newer than every source edit. Scratch scripts and crops are in the session scratchpad, under
`work/D14/ver/`.

### Verdict: PASS. Ship.

No must remains. All seven shoulds (C1–C6, W1) are in the source and in the render, and each fix is right. The three
declined coulds (C9, C10, C11) are declined for sound reasons. The coulds that were applied (C7, C8, W2) are in place.

The card looks made by hand, not generated:
- The tree is a real Madras palampore, levelled only and shown below native size.
- The frames are ruled the way a kalam rules them.
- The type is one system on both cards, and the Telugu shapes correctly.
- Every fact matches the slate character for character.

What is left is for the central team or the import (see "Remaining").

### Render and checks

- `render-design.cjs` (with PDFs): **0 problems**, 0 design problems, 0 design warnings. There is one card warning on
  the wedding: "text boxes overlap: title and hosts (236x21px)".
  - It comes from Ramaraja's 1.65 line box under శుభలేఖ, which is the slate's Telugu line-height.
  - The ink gap is 39 px and nothing touches. I accept it as look-and-decide.
- `make-film.cjs --contact-only`: **no warnings**.
  - Timeline: open 3 bars, Nischitartham 4, wedding 3, close 2. That is 12 bars at 92 bpm, **34.304 s**, inside brief
    6.3's 25–35 s for a single with an engagement card.
- `make-site-pack.cjs` (run into scratch): it takes both cards' textZones as set (72×50% at 14,23 and 72×46% at
  14,24). Both are at or above the importer's 55×45% minimum.
- Code scan: `kalam.js` and both cards have no `feDisplacementMap`, no `Math.random`, no `Date.now` and no remote files
  except Google Fonts.

### Every finding, checked

| ID | Sev | Finisher | Verified in source | Verified in render | Fix right? |
|---|---|---|---|---|---|
| C1 | should | Fixed | `wedding.html`: layer `#mound` (depth 1, after the panel), `K.crop({x0:108,x1:972,y0:1490.5})` with `palampore-mound.jpg` | The mound frame's lines are at y 1490–1492 and 1500–1503 (at x 540). About 417 px of trunk and mound run off the foot. `wedding.art.png` is a complete piece: crown, calm madder panel, mound. | **Yes.** The wedding is now abundant and complete. The Nischitartham stays the quieter card: no crown, indigo, and an empty cotton head. A24 still passes (the crown, the dye and the words change). The departure from the slate is reported in D14-fixes §"Slate facts". |
| C2 | should | Fixed as written | Wedding panel `{y0:391, y1:1455}`. Nischitartham panel `{y0:408, y1:1386}`. Every `top` moved as listed. | **Wedding ink gaps:** rule to invocation 48, శుభలేఖ to hosts 39, parents to date 35, venue to rule 47. Date ink ends at 1282. **Nischitartham ink gaps:** rule to invocation 49, address to rule 47. No type size or rule width changed. | **Yes.** The date now reads as its own group. The text block is centred in each panel: 923 against 923 on the wedding, 897 against 897 on the Nischitartham. |
| C3 | should | Fixed as written | `kalam.js`: no `corner()`, eye paths or `K.EYES`. The outer line is ruled side by side, with a 6–9 px overshoot, a lift blot and a fresh-ink start (`rule()`, `pen()`). | At 4×, every corner type is a cross with the ink pooled where the lines meet, and the inner line turns on 3.5 px. The overshoots end in lopsided drops, not balls. Facing arms across the 35.5 px gaps stay clearly apart. | **Yes.** They read as a hand-ruled frame at 1×. At phone size they are small ticks, and no reader would take them for detached trim marks. A5 passes: the corners are resolved. A6 passes: the drops are the pen's, as the slate's "blots where the kalam stopped" asks. |
| C4 | should | Fixed | `drift()` ±1.0/±0.25 px shared, plus `unsteady()` ±0.5/±0.3/±0.2 px. Joints with a 0.6–0.9 px jog eased over 40–60 px. Fresh ink 1.5–2.2 px over 5–8 px. `sideRuns()` creep and short runs. Width `max(3.32,…)` ±0.16 edge, so 3.0 px minimum by construction. | 1.5× strips of all four sides of the wedding panel's rule: a visible slow wander, joints with drops, uneven ochre, crossed ends. No stair-steps, no hairline gaps, no sketch effect. | **Yes.** It reads as a steady hand. The rules stay at 3 px or more, as brief 6.4 asks. |
| C5 / W1 | should | Fixed | `engagement.html`: చి॥ gets `right:auto`, `left = x0+wc+sp+3`, `width = wn` from `K.pair`. | చి॥ ink x 612–654, centre **633.0**. Phanindra ink x 386–880, centre **633.0**. It sits 20 px above its name, with a 41 px gap above it. The film's `T5-groom.png` moved with it (x 587–684). | **Yes.** The stack reads చి॥ల॥సౌ॥ / Bhavya / *with* + చి॥ Phanindra, as the slate's "each set above its name" asks. |
| C6 | should | Fixed as written | `design.json` film block has `"bars": {"open": 3, "wedding": 3}`. | 34.304 s, no warnings. | **Yes.** Every line is in by about 4 s (open), about 11 s (Nischitartham) and about 21 s (wedding). The close holds the names and date from 28 s to the end. |
| C7 | could | Applied | `.conn{font-size:88px}` on both cards. `K.pair` moves "with" onto Phanindra's baseline. | "with" shares Phanindra's baseline. The line's ink is x 203–880, centred at 541.5 like Bhavya. | Yes. |
| C8 | could | Applied | `K.CLOTH = {fd:.05, fl:.035, mid:.02, coarse:.018}` | L* after an 8 px blur: cotton sd 0.36 (range 1.4), madder sd 0.36 (1.6), indigo sd 0.26 (0.9). | Yes. A22 ("one grain") holds across the cotton and both dye fields. |
| C9 | could | Declined | n/a | Nischitartham head: 408 px of quiet cotton. | **Sound.** Raising the mound needs a new crop above the slate's bird-and-animal-checked window. The head reads as a deliberate margin, and the text block sits at the card's optical centre. |
| C10 | could | Central | n/a | The close and the poster carry the names and date only. | **Sound.** `close_full` is set by `make-film.cjs` for cuts only. The design's film block cannot set it. |
| C11 | could | At import | `design.json` `fonts` lists all four. చి॥ and చి॥ల॥సౌ॥ are separate live `.tx` elements at 44 px with `lang="te"`. | n/a | **Sound.** `canva-textcheck.cjs` needs the imported design. |
| W2 | could | Applied | `concept` has all three replacements, word for word, plus the C4c sentence. `credits[0].crop` and `credits[1].crop` describe the crops as built (crown 846×375, about 840×343 inside the rule; mound 846×486, about 840×483 on the Nischitartham and 840×417 on the wedding). | I re-derived 343, 483 and 417 px from the frames: they are right. | Yes. |

### Independent hunt for musts (none found)

- **Facts.** Every line on both cards is identical to the slate. I parsed the HTML and compared each string exactly:
  - hosts, invitation and parents;
  - "Wednesday, 10 March 2027" and "Jeelakarra Bellam at 10.32 am";
  - "Sri Satya Convention, Vijayawada";
  - "Wednesday, 10 February 2027" and "At 7 pm · Dinner to follow" (U+00B7);
  - "Krishnaveni Function Hall" and "Benz Circle, Vijayawada" (the slate's venue and address fields).

  No straight quotes appear in any `.tx`. Both headlines match the slate.
- **Weekdays.** Recomputed: 10 March 2027 and 10 February 2027 are both Wednesdays.
- **Telugu, code point by code point.** All five runs are identical to `script_lines`, NFC, `lang="te"`, Ramaraja 44/88
  px, line-height 1.65, never tracked:
  - invocation: 0c36 0c4d 0c30 0c40 0c30 0c38 0c4d 0c24 0c41 0020 0c36 0c41 0c2d 0c2e 0c38 0c4d 0c24 0c41 0020 0c05 0c35
    0c3f 0c18 0c4d 0c28 0c2e 0c38 0c4d 0c24 0c41;
  - శుభలేఖ: 0c36 0c41 0c2d 0c32 0c47 0c16;
  - చి॥ల॥సౌ॥: 0c1a 0c3f 0965 0c32 0965 0c38 0c4c 0965;
  - చి॥: 0c1a 0c3f 0965.

  No other non-Latin text appears on either card.
- **Shaping**, at 3× on the cards and 1.5× in the film's exported text images:
  - శ్రీ takes its ra-vattu and dheergam;
  - every స్తు takes the ta-vattu and u-sign;
  - ఘ్న takes the na-vattu, with no visible virama;
  - లే takes the e-sign and సౌ the au-sign;
  - the dandas are Ramaraja's own.

  No dotted circle and no fallback glyph appear. The QA reports every font as loaded.
- **Phone.** At 390 px every line reads, including the invocation and both honorifics. Contrast is 6.0–6.3:1 on
  madder and 8.9–9.3:1 on indigo. Details are 40 px, small caps 40 px (seen at about 29), the date 44.
- **Culture.** The Andhra invocation appears once, at the top. శుభలేఖ, Jeelakarra Bellam and Nischitartham are the
  community's own words. Sri/Smt. and చి॥/చి॥ల॥సౌ॥ form one system. Madder, indigo and ochre are kalamkari's dyes. The
  community's order holds (Nischitartham before the wedding in the film).
- **Figures in the art.** The slate says neither crop holds a bird or an animal. I zoomed 2× on the two shapes that
  could have been one: the dark form at the top right of the mound is a brown chintz bloom with a leaf, and the red
  shape low in the crown is a large stylised flower. Neither is a figure.
- **AI tells.**
  - The palampore is sharp at 2× with no halo. The crop edges lie under the inner line with no cotton hairline (4× at
    the crown's and the mound's corners).
  - A4: 45.7% of the wedding's pixels and 42.9% of the Nischitartham's lie outside hue 20–60°, against the 25%
    required.
  - No glow, gradient metal or particles.
  - The pale top of the crown is the cloth's own fading where the slate's tide mark is. It is not a haze.
- **Cut off.** Nothing. All text is unclipped and inside its panel. The crops run off the card's edges by design.
- **art.png.** Both are complete, calm pieces with a clear dyed panel where the text was. The site palette inside each
  textZone is at least 5.03:1 (soft on madder, 99.5th percentile). accent2 is the cotton, used as the photo
  placeholder fill.
- **One hand.** One rule, one grid (x 108–972), one type system and one grain on both cards.

### Film and brief 6.4 (both cards)

| Check | Wedding | Nischitartham | Limit |
|---|---|---|---|
| Date / time / venue (Latin) | 44 / 40 / 40 px | 44 / 40 / 40 (+ address 40) px | 40 px or more |
| Telugu | 44 and 88 px | 44 px | 44 px or more |
| Names | 110 px ("with" 88 px, a connector) | 110 px | 96–160 px |
| Rules beside the text | kalam lines 3.0 px minimum by construction (3.35–4.15 px) | same | 3 px |
| Essential text | x 203–880, y 453–1393 | x 203–880, y 470–1324 | x 72–1008, y 144–1700 |
| Names and date | y 887–1282 | y 747–1159 | y 600–1300 |

- **Film block (brief 6.5).** hamsadhwani-veena in G, seed 103, fade, particles "none" on all four scenes, parallax 0
  (a textile), vignette 0, shimmer 0, text_blur 4, grain 0.025. There are no `order` and no `beds`, which is right: the
  community holds the Nischitartham first.
- **Contact sheet.**
  - Frame 0 is the poster: crown, panel, mound, the names and the date.
  - Text arrives by group in each scene. Nothing is cut off. The only doubling is inside the two cross-fades.
  - The film ends on a held frame.
  - The engine's soft wipe falls on శుభలేఖ and the honorifics as whole words in the script's direction. A25 fails
    only a letter-by-letter reveal, and rule 6.5.2 allows "by line or word", so this passes.
- **design.json** is complete for the website pack and the film:
  - both `site` blocks (lettering, emphasis, align, backdrop, a four-colour palette, textZone);
  - a full film block;
  - credits for both assets, matching `catalog.json` met:446817: id, accession 15.101, title, date, place,
    `isPublicDomain` true, URL, crop, credit line.

### Remaining (none blocks shipping)

1. **C10 (could, central film team).** The poster at frame 0 and the held close (28–34 s) carry only the names and the
   date, in the lower half of the madder panel; the panel's upper 480 px is empty madder. Fix: let the design's film
   block set `close_full` in `make-film.cjs`, and turn it on for D14, so that the close holds the whole card.
2. **C11 (could, Canva import).**
   - Confirm IM Fell French Canon, IM Fell French Canon SC and Sorts Mill Goudy in Canva's font menu, or upload the OFL
     files to the Brand Kit.
   - Run `canva-textcheck.cjs` on both cards and confirm that చి॥ (42 px of ink) and చి॥ల॥సౌ॥ arrive as text.
   - Use the slate's fallback (Libre Caslon Display / EB Garamond) only if the families cannot be had.
3. **Slate record (could, art director).** Bring `slate.json` D14 in line with what shipped, or accept the record in
   D14-fixes.md. The differences:
   - the wedding shows the whole tree (crown and mound);
   - the corners are crossed, not knotted;
   - the wobble is about ±1.1 px RMS, not ±0.5 px;
   - the crown shows 343 px, and the wedding panel is y 391–1455.

   The culture review's two notes for the art director still stand: honorifics on the Subhalekha, and the groom's
   family on the Nischitartham.

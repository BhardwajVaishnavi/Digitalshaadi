# D19 Calendar Leaf: verifier's verdict

## Round 1 (7 December 2026)

I am the verifier, independent of the designer, the reviewers and the finisher. I changed nothing in the design or film
folders. The only exceptions are the outputs that my render and my two contact-sheet runs rewrite. My full render also
wrote the two PDF proofs into `out/`, which is gitignored. Crops, measurements and scripts are in the scratch folder
`work/D19/ver/`, outside the repository.

### Verdict

**Ships. No must remains, and every should is either fixed or declined for a sound reason.**

Every fix that C1, C2, C3 and C5 claim is in the source and in the render, and each one is right:
- the stubs tear along their own slot rows;
- there is one rip and one tongue;
- the pad starts at y 250;
- "Save the date" leads its card;
- the names have their air.

The facts and both Devanagari lines match the slate code point for code point. Every glyph comes from the web fonts.

One open item matters, and it lies outside this design's files: V1 below. The main film still empties the leaf at its
two same-card scene changes. It needs the central fix before the final film render. It does not hold back the cards,
the site pack or the save-the-date cut.

### What I ran and looked at

**Runs**

- `render-design.cjs`, with PDFs: **0 problems and 9 warnings**.
  - All nine warnings are font-box overlaps. The smallest ink gap is 14 px.
  - Every PNG is the same size as in the finisher's 01:32 render.
  - Both `.art.png` files are byte-identical (md5 `7a0ab90f…`).
- `make-film.cjs --contact-only`: **28.385 s**, open 3, wedding 5 and close 3 bars at 104 BPM. `warnings: []`.
- `make-film.cjs --cut save-the-date --contact-only`: **12.231 s**, open 2 and close 2 bars. `warnings: []`.

**Looked at**, each image once:

- `sheet-phone.png`, both contact sheets, and film frames 0, 7, 18 and 19 s at the contact sheet's full size.
- Crops:
  - the stub zone at 1×;
  - the left staple at 4×;
  - the tongue, the perforation and the band's edge at 3×;
  - the rip's far end, both band ends and both pad corners at 3×;
  - the weekday line at 2× and शुभ विवाह at 2.8×;
  - the names and the small print at 1×;
  - the save-the-date's message block at 1× and its foot;
  - the text-free art beside a greyscale copy, at quarter size;
  - the phone render's stub zone at 3×.

**Measured**

- The code points of every line, against the slate.
- The ink extents of every line, from the difference between `.full.png` and `.art.png`.
- The font that drew every text node (Chromium `CSS.getPlatformFontsForNode`).
- The site pack: `make-site-pack.cjs` built into scratch.

### Facts, code point by code point

**The wedding card** (ten lines) matches the slate exactly:

- JUNE 2027 and 13;
- the names;
- both parent lines, with "and" before the second;
- "request the honour of your presence";
- "Baraat at 8 pm · Pheras at 11 pm" (U+00B7, as the slate writes it);
- "Aamrai Lawns, Civil Lines, Kanpur".

**The save-the-date** adds "Save the date", "Kanpur, Uttar Pradesh" and "Invitation to follow", all verbatim.

**The Devanagari**

| Line | Code points | Against `script_lines` |
|---|---|---|
| रविवार (both cards) | 0930 0935 093F 0935 093E 0930 | identical |
| शुभ विवाह | 0936 0941 092D 0020 0935 093F 0935 093E 0939 | identical |

Neither line contains a ZWJ, a ZWNJ or an NBSP.

**The weekday.** 13 June 2027 is a Sunday by JavaScript `Date` (UTC). `Intl` `hi-IN` gives रविवार with the same code
points. `Leaf.checkDate()` logged no error on either card.

**`design.json`.** The headlines are "13 · Shubh Vivah" and "13 · Save the Date", as the slate gives them. The file
contains no straight apostrophe.

### The reviewers' findings, checked

| ID | sev. | claimed | in the source | in the render | judgement |
|---|---|---|---|---|---|
| C1 | should | fixed | `L.STUBS`: five stubs, front to back. Rows at 569.5 / 573.5 / 577 / 580; tabs 1.7–2.2 px. The rip runs in five straight runs from under the left staple to (990, 557). The tongue spans x 178–250 and hangs to y ≈ 594. Tones run #dcd6c8 → #f3f1eb. The fibre margin is 2.75 px. There is no offset copy. | On the phone render at 3×, the rip, the tongue and the toothed stack over the slots all show: three torn edges, the reviewer's own test. At 3–4× they are torn paper in flat tones, not lines with drop shadows. | **Holds.** The mean row (575) is 1 px above the reviewer's window for a stated reason: the teeth of neighbouring leaves would merge. Each stub still ends on its own slot row. |
| C2 | should | fixed | `L.G.pad.y` = 250; staples at y 286 | The board's head is 250 px; the leaf fills the card from there | **Holds.** The optional invocation (y 150–200) now has the board to itself. |
| C3 | should | fixed | "Save the date": Hind 600, 64 px, top 1309 | Ink 1327–1373. The city follows at 1401–1437 and the note at 1453–1482. The foot is 318 px of leaf. | **Holds.** On the phone it reads as the card's message. The 64 px size needs the art director's nod (V4). |
| C4 | should | fixed in part | `film.bars` {open: 3} | 28.385 s. The leaf is still blank at 7 s, a double exposure at 18 s, and the 13 re-rises at 19 s. | **Holds as far as this design reaches.** The dips are central (V1). Declining `order: []` is sound: PRODUCTION.md allows `order` only for a community's own function order, and brief 6.3 writes `order: ["wedding"]`. |
| C5 | should | fixed | tops 1173 / 1317 / 1422 / 1474 / 1526 / 1600 / 1652 | Numeral to names 35 px; request to time 37 px; the venue's ink ends at 1695 | **Holds.** It is inside the film's 1700 limit. The slate's 1680 is in V4. |
| C6 | could | in part | Leg bites, 3 × 5 px of #5e5d5a, at y 287–292; the crown stays 3 px | At 4× each staple is a flat crown biting at both ends | **Holds.** The 4 px crown is the art director's call. |
| C7 | could | fixed | Band at x 132–952; `.band` translated 2 px | Band ink x 132–951; JUNE 2027's centre is at 541.5 | **Holds.** It is invisible at 1×, as a print register should be. |
| C8 | could | fixed | U+2022 in Big Shoulders 900, with `padding-right: 9px` | The weekday's ink centre is 538.0 against the numeral's 538.5. The bullet is drawn by the web font. | **Holds.** The slate's "·" is in V4. |
| C9 | could | declined | — | — | **Holds.** `tools/CANVA.md` imports the full PNG through layer separation, so splitting the HTML element changes nothing Canva receives. |
| C10 | could | declined | the weekday keeps `data-role="day"` | Frame 0 shows the band, the 13 and the names. The weekday arrives at 1 s. | **Holds.** The slate's film treatment has the weekday arrive. The central option is in V2. |
| C11 | could | declined | — | Both `.art.png` files are identical, with an empty band | **Holds.** The month cannot leave the art without failing the QA's contrast check. The options are in V3. |
| W1 | could | fixed | U+2019 throughout `concept`; "everyday print" | — | **Holds.** |

### My own hunt: no must found

- **AI look, clip-art, generic.**
  - Nothing glows, shines or carries a gradient. The card uses flat tones and one grain.
  - The object is a specific Indian print object drawn to its own rules. The slots sit on a 12 px pitch, symmetric
    about x 540. The staples go through the stubs, and the oldest stub lies in front and is the most aged.
  - On the phone it reads as a torn-off day calendar, not a calendar icon (A18).
  - No data is invented: no publisher, panchang, tithi or deity.
- **Shaping and fonts.**
  - Every text node is drawn by a web font: Big Shoulders Display (variable) for the band, SUNDAY, the bullet, the 13
    and the names, and Hind 400/600 for the rest.
  - रविवार and शुभ विवाह are drawn by Hind SemiBold. There is no system fallback and no console error.
  - At 2–2.8×: ि sits before व, ु sits under श, and the headline bar is unbroken.
- **Phone.**
  - The smallest line is 40 px, about 14 px on a 390 px phone. Every line reads on `sheet-phone.png`.
  - The greyscale copy reads. The red 13 turns mid-grey but stays the largest mark.
- **Culture.**
  - This is the universal sample, so it prints no invocation (slate risk 7).
  - Both ceremony times take "at". The card uses one honorific system (Smt./Shri).
  - A red numeral for a Sunday is the Indian wall calendar's own convention.
  - On slate risk 6 I agree with the culture review: keep 13 June 2027. Sunday, 16 May 2027 is the slate's own fallback
    if the art director wants the sample clear of Jyeshtha and of the 13.
- **Cut off and edges.** Nothing is clipped (per the QA). The text runs within x 215–863, far from the edges.
- **Text-free art.** It is a calm, blank leaf with its band, stubs and staples. The site's zone (x 140–940,
  y 691–1747) is plain newsprint. The empty band is C11.
- **One hand.**
  - One script (`assets/leaf.js`) draws both cards.
  - The band, weekday, numeral and names have identical ink rows on both cards (609–1279).
  - The save-the-date changes only the small print.

### Brief 6.4, on both cards

| Check | Rule | Wedding | Save-the-date |
|---|---|---|---|
| Latin date, time and venue | 40 px or more | band 64, numeral 460, time and venue 40 | band 64, numeral 460, city 40 |
| Devanagari | 44 px or more | रविवार 64, शुभ विवाह 64 | रविवार 64 |
| Names | 96–160 px | 120 | 120 |
| Other lines | 30 px or more | hosts and request 40 | title 64, note 40 |
| Rules beside the text | 3 px | none (the slots and staples are art) | none |
| Essential text | x 72–1008, y 144–1700 | ink x 215–863, y 609–1695 | ink x 215–863, y 609–1482 |
| Names and date | y 600–1300 | ink y 609–1279 | ink y 609–1279 |

### The films

**Main film** (`films/19-calendar-leaf/out/contact.png`):
- Frame 0 is the poster: JUNE 2027, the 13 and the names.
- The weekday, शुभ विवाह and the small print arrive by 2 s.
- The leaf holds complete at 2–6 s, at 8–17 s and from 21 s to the end (28.4 s). The end is a held frame.
- The two same-card changes still show:
  - at 7 s the leaf is blank except for an empty blue band;
  - at 18 s the same card shows twice at two scales: the close starts at zoom 1.025 and crossfades over the card
    scene's 1.0;
  - at 19 s the 13 has re-risen, with no names yet. (V1)

**Save-the-date cut** (`films/19-calendar-leaf-save-the-date/out/contact.png`):
- Frame 0 is the poster.
- The weekday, "Save the date" and the city arrive at 1 s, and everything is in by 2 s.
- It then holds still to 12.2 s.

**Film block.**
- It is the slate's, plus `bars`: particles none on all four scenes, vignette 0, parallax 0, shimmer 0, fade only,
  grain 0.02.
- `gold` (#8a8985) is painted only by particles and by the doors and arch transitions. This film uses none of them.

**Engine hook.** The stubs stirring in a draught is a central decision. `#stubs` is already its own `.layer`, so
nothing more is needed from the design.

### design.json

**It is complete for the website pack.**
- Both cards carry a `site` block: `lettering` bold, `emphasis` names, `align` center, `backdrop` none, a palette with
  ink, soft, accent and accent2, and `textZone` {13, 36, 74, 55}.
- `style` MODERN and `traditions` ["UNIVERSAL"] are valid values in `docs/template-packs.md`.
- The site colours meet 4.5:1 on newsprint: ink 15.9:1, soft (blue) 8.7:1, accent (red) 5.0:1. accent2 is the quiet
  slot grey, #c9c6bd.
- `make-site-pack.cjs` built the pack in scratch with no problems. Its only notes are the two zones set by
  `design.json`.

**It is complete for the film.** The block has preset, tonic, seed, bars, transition, arch, paper, gold, particles on
every scene, parallax, vignette, shimmer and grain.

**Credits** is `[]`, which is right: the art is all vector, and `assets/` holds only `leaf.js`. `fonts` lists both
families.

### Remaining (none of these holds back the design)

**V1 · should · main film · central (`films/make-film.cjs` or `films/_engine/invite.js`).** This is C4's remainder.

- **The problem.** At the open → card change (about 7 s) and the card → close change (about 18.5 s), the engine
  crossfades the complete leaf into a scene that re-reveals every line.
  - At 7 s the leaf is blank and its band empty.
  - At 18 s the card is doubled at two scales.
  - The 13 rises 12 px again in the card scene and in the close, against the slate's "the numeral never moves".
  - The names ink in three times, against rule 6.5.7.
  - The design cannot fix this within its own files: `order` is reserved, and `close_full` is set only for cuts.
- **The fix.** Choose one:
  - In `make-film.cjs`, when the main film's `order` is the open card alone (a single with a save-the-date), drop the
    card scene and give its bars to the open (open 8, close 3: still about 28.4 s). Write `close_full: true` into
    `film.json`. `invite.js` lines 251, 302 and 493 already hold the close still, complete and without a transition
    when that flag is set. Every D19 line is in group 3, so the open sets the whole leaf.
  - Or, in `invite.js`, when two consecutive scenes show the same card, skip the transition and plan every line as
    poster (`at: -1e9`).
- **The check.** Re-run `make-film.cjs … --contact-only`. Frames 7, 18 and 19 s must show the complete leaf, and the 13
  must not move.

**V2 · could · both films · central, the art director decides.** Two points:

- The weekday is not on frame 0 (C10).
- The card scene ink-wipes शुभ विवाह, so for a moment it shows as "शुभ वि".

The fix: if the art director wants the full date unit on the poster, add `x.role === 'day'` to the poster filter in
`textPlan()` in `invite.js`. Reveal Indic `title` lines with a fade instead of the wipe. V1's first fix removes the card
scene, and with it the wipe.

**V3 · could · website · the site team and the art director (C11).** Both site templates show the same art, with a
blank blue band above the site's text. The fix is one of:

- The site pack gains a month slot on the band: x 132–952, y 596–676; newsprint #f3f1eb; Big Shoulders Display Bold,
  64 px, tracking 0.12em.
- Only the wedding art is listed as a site template.

**V4 · could · slate text · the art director.** The finished design departs from the slate's wording in six places,
each for a reviewed reason. Either approve them and bring slate.json and SLATE.md (D19) into line, or reject one and
take its revert:

1. The small print ends by y 1700, not by 1680.
2. The stubs and staples occupy y 250–580, not 144–560.
3. Each staple has two 3 × 5 px leg bites in #5e5d5a, not a 2 px shadow strip along its lower edge.
4. The rip and the tongue carry a fibre margin of 2.75 px, not 0.5 px.
5. "Save the date" is set in Hind SemiBold at 64 px, not in the 40 px small print.
   - Revert: Hind 600 at 40 px, first line at top 1335, then the city and the note at a 52 px pitch.
6. The weekday's joint is • (U+2022), not · (U+00B7).
   - The time line keeps the slate's · as a verbatim fact, so the card now carries two different joints. They are
     900 px apart and at different sizes, so this is acceptable.
   - Revert: if one joint is wanted, put U+00B7 back on the weekday in its own span at about 1.6em with
     `line-height: 0`, and re-centre the line on the numeral (ink centre 538 ± 1).

**V5 · could · Canva · the importer.**

- After layer separation, check that SUNDAY stays in Big Shoulders Display and रविवार in Hind. Record any merge under
  `fix_in_canva` in `canva.json`.
- Confirm Big Shoulders Display and Hind in Canva's font menu, or upload their OFL files to the Brand Kit.
- Note in `canva.json` that the date is printed in four places (the band, the numeral, SUNDAY and रविवार), and that all
  four must be edited together.

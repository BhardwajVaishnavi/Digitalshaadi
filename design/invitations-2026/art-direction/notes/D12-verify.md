# D12 Kasavu & Cross: verification

## Round 1 (7 December 2026)

I verified this design independently of the designer, both reviewers and the finisher. I rendered the cards and the film
contact sheet again myself and judged them with fresh eyes. I changed nothing in the design folder.

### Verdict

**Not yet: one should remains (V1, the film's opening). The fix is one line in `design.json`; once it is in, the design
ships.** No must remains. Every reviewer finding marked fixed is in the source and in the render, and on the cards each
fix is right.

C6 is the exception. It is right in its result: the film now runs 34.43 s. It is wrong in its method. The 2-bar open
that the fix introduced ends the opening poster at the moment the poster's last line lands. The wedding's time and
venue lines are fully on screen for an instant, and they are gone by 5.7 s. The pilot's open, the minimum bar, holds
its finished poster for 2.7–2.9 s (`S01-film-verify.md`, Reading time).

One could (V2) is noted for the website pack.

### What I ran and looked at

- `render-design.cjs designs/12-kasavu-and-cross` (with PDFs): **0 problems, 0 warnings**.
- `make-film.cjs … --contact-only`: 34.43 s, 11 bars at 84 bpm (open 2, engagement 3, wedding 4, close 2),
  `"warnings": []`.
- `films/render.cjs films/12-kasavu-and-cross --at 4.3,4.8,5.1,5.4,5.7`: five full-size stills of the open's last
  second. This is not a full render. I moved the stills to scratch afterwards, so the film's `out/` holds only
  `contact.png`.
- `tools/make-site-pack.cjs` for D12 alone, written to scratch, then `npm run templates:import -- <pack> --dry-run`:
  **1 added, 0 skipped with errors, 0 imported with warnings**.
- Looked at:
  - `out/sheet.png`, `out/sheet-phone.png`, both `.art.png` side by side, the film contact sheet.
  - Crops: the emblem at 4×; the head slice at 3×; both foot cloths at 2×; the names at 1.2×; the 36 px house lines
    at 2×; the date block at 1.5×; the wedding's upper block at 1:1; the engagement's title, families, names and
    details at 1–1.3×; മനസ്സമ്മതം at 3×; a strip of the open's last second.
- Measured with sharp:
  - paper, cloth and kara tones and texture, and paper mottle;
  - k-means (6 clusters, 64 × 64) and ink rows;
  - the wedding venue line's strength in each still;
  - every text line against `slate.json`.
- Scratch: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D12/ver/`.

### The reviewers' findings, checked in the source and in the render

| id | sev | finisher | verified |
|---|---|---|---|
| C1 | should | fixed | **Yes.** Printed paper L\* 93.45, cloth L\* 89.08: ΔL\* 4.4 (was 1.6). The cloth carries more texture than the paper (sd 0.78 against 0.55 L\*). The foot edge is where the notes say: edge line at y 1659 (L\* 85.1), hem 1660–1664 (L\* 92), fold 1665. Head slice: band to y 39, line 48–50, cloth to 69, hem 70–74, edge 75, paper from 76. The kara is flat: L\* 62.5–62.7 in every row and every column, so there is no gradient, sheen or lighter top edge. At 2× and on the phone it reads as cloth with a plain flat kara; the weave is noise, so there is no moiré. |
| C2 | should | fixed | **Yes.** No `#field` layer. The title sits on the paper in #8e6a2e (QA 4.2:1 at 120 px). The sandal foot cloth renders #e7d4c2 (L\* 85.9). `engagement.art.png` is complete. `textZone` is {12, 15, 76, 61}. The finisher asked me to confirm the sandal-bodied kasavu for a Manasammatham: it is culturally sound. Coloured and sandal-bodied kasavu saris with a plain gold kara are an established Kerala weave, and a pastel or coloured sari is usual at the betrothal. The off-white kasavu stays with the wedding, where culture-type §5.2 puts white. |
| C3 | should | fixed | **Yes.** The shaft and arms are single strokes. Each end is a three-lobed bud whose counter is open at 1×. The lotus is open: five petals, the outer pair turning up, the front petal stopping below the foot. Ink y 150–261. It reads as the Nasrani cross at 1×, at phone width and at 4×. The ink filter is on the emblem only, and the shaft shows no stair-steps. The departures (110 px rather than 90, and strokes rather than one line) are sound: a cross with three free ends cannot be one unbroken line without retracing. |
| C4 | should | fixed | **Yes.** The invitation lines are Cormorant Upright 600 at 40 px; the house names are Forum at 36 px. Sizes: wedding 120 / 72 / 40 / 36, engagement 120 / 96 / 40. No line is tracked. |
| C5 | should | fixed | **Yes.** My ink rows match the finisher's numbers exactly. Wedding: 150–261, 294–333, 408–542, 610–701, 803–891, 1009–1143, divider 1197–1199, date 1256–1291, venue to 1415. Engagement: title 463–569, families 659–746, invitation 803–842, names 955–1025, venue to 1439. Paper above the cloth: 244 px (wedding) and 220 px (engagement). The block now sits balanced by eye. |
| C6 | should | fixed | **Length yes (34.43 s); method no: see V1.** |
| W1 | could | fixed through C2 | **Yes.** Families to invitation is 57 px; invitation to names is 113 px. The invitation now reads as the families' verb. |

Nothing was declined. The seven departures from the slate's craft text listed in `D12-fixes.md` are all reasoned, and I
accept them. None touches a fact or a script line.

### Independent hunt for musts: none found

- **Facts.** Every line on both cards equals the slate, compared in code: both parents' pairs and house names, both
  date lines, both time lines (the engagement's on two lines, as the slate asks), both venues with their towns, and
  the slate's own English lines. Both weekdays are computed Saturdays (16 October 2027, 11 September 2027). The only
  non-ASCII characters on the cards are U+2019 in “St. Ephrem’s” and the Malayalam word. Nothing is added and nothing
  is missing; the hashtag and the lunch line are correctly left to the message.
- **Malayalam, code point by code point.** The card has 0D2E 0D28 0D38 0D4D 0D38 0D2E 0D4D 0D2E 0D24 0D02, identical
  to `script_lines[0]`. It is NFC and has no ZWJ or ZWNJ (the word has no chillu). At 3×, സ്സ is stacked, മ്മ is the
  ligature and ം sits on the line, with no dotted circle and no visible chandrakkala. It is set in Noto Serif Malayalam
  500 with `lang="ml"`, line-height 1.65, untracked. Every font loaded (QA).
- **AI look (A1–A25).** No item fails.
  - One flat ground of about 80% (paper mottle 0.83 L\* across 60 px blocks: felt, not seen), with flat ink, flat
    zari and no ramp.
  - No glow, sheen or gradient.
  - Three motifs: kasavu, cross, lotus.
  - The emblem is a drawn line, not clip-art.
- **Phone.** The smallest line is 36 px. Body contrast is 10.4:1 or better, and the title is 4.2:1 at 120 px. Both
  phone renders read.
- **Culture.**
  - The invocation appears once, under a drawn cross.
  - Function names: Holy Matrimony, Holy Qurbana and Manasammatham, with “at” for both ceremonies and “to follow”.
  - Honorifics: Mr./Mrs. throughout, with a house name under each pair.
  - Parishes: the betrothal is in the bride's parish and the wedding in the groom's (the Eastern Catholic norm).
  - Both dates are clear of Lent, Advent and the Ettu Nombu.
  - Off-white and white with one gold; no dove, lily, ray or glow.
- **Cut off.** Nothing: QA reports nothing clipped, and the stacked conjunct's ink ends at y 569, inside the title's
  402–600 line box.
- **Text-free art.** Both `.art.png` files are complete, calm pieces (paper, cross, kasavu) with a clear text area.
- **One hand.** Both cards share the same emblem, the same kasavu drawing (translated, never mirrored) and the same
  type system. The engagement changes the cloth's colour and leads with its Malayalam title.

### Film (brief 6.3–6.5) and design.json

- **Sizes (6.4), on both cards:**
  - date, time and venue: Forum 40 px;
  - names: 120 px (wedding) and 96 px (engagement). Cormorant Upright is brief §4.1's calligraphic upright, not a name
    script, so 96 px is inside 96–160;
  - title: 120 px; house lines: 36 px (other details need 30);
  - rules: 3 px; there is no foil.
- **Safe areas.** All text is inside x 212–868 and y 286–1442. The names (wedding 779–924, engagement 936–1053) and the
  dates (wedding 1249–1293, engagement 1196–1240) are inside y 600–1300.
- **Film block.** Particles `none` on all four scenes; vignette 0, parallax 0, shimmer 0; transition fade; grain
  0.015; no `order`. make-film printed no warnings.
- **Contact sheet.** It reads. Frame 0 is the wedding poster with the names and the date. The order runs open →
  engagement → wedding → close, groups arrive in reading order, and the close holds the names and the date. The engine
  hook is a central decision, so nothing is owed.
- **design.json** is complete.
  - Site blocks on both cards. Text colours on the printed paper: ink 10.55, soft 6.06, accent 6.04, all at least
    4.5:1. Both `textZone`s clear the lotus by 27 px and the cloth by 200 px or more.
  - The film block and `credits: []`, which is correct: there is no museum art, and `assets/` holds only `kasavu.js`.

### Remaining

#### V1 · should · film (design.json film block) · the open, 4.1–5.7 s

**Problem.** `"bars": {"open": 2}` cuts the open below the engine's own floor of 3 bars (`make-film.cjs`:
`barsFor(8.5, 3)`).

- At 84 bpm the open's lines arrive on the engine's beat plan. The venue starts at 5.75 beats and lands at 6.75
  beats: 4.82 s.
- The crossfade to the engagement starts 1.25 beats (0.893 s) before the scene ends: at 4.82 s as well.
- Measured on the stills, the venue line's strength against the finished card is:

| t (s) | venue line |
|---|---|
| 4.30 | 44% |
| 4.80 | 100% |
| 5.10 | 78% (the whole card is fading) |
| 5.40 | 28% |
| 5.70 | 1% |

So the finished poster is held for 0.0 s, and “Holy Matrimony at 11 am / St. Ephrem’s Church, Changanassery”
flashes in and out in under a second. That breaks brief 6.3 (the names, date and venue read in the first 10 s; the
open scene does this), and it falls below the pilot's 2.7–2.9 s window. At 84 bpm or faster a 2-bar open always holds
0 s, because the crossfade is 1.25 beats and the last line lands 1.25 beats before the bar line.

**Fix.** In `design.json` `film`, replace `"bars": {"open": 2}` with `"bars": {"open": 3, "wedding": 3}`, and keep
`"bpm": 84`. The film stays 34.43 s (11 bars). Planned holds, computed from the engine's text plan:

| scene | finished card held for |
|---|---|
| open poster | 2.86 s (as the pilot) |
| engagement | 5.62 s |
| wedding | 5.36 s (within STUDIO's “the wedding up to 8 s”, and the same card is also held in the open) |
| close | unchanged |

Re-run `make-film.cjs … --contact-only`. Check for no warnings, the finished wedding card in frames 5–7 s, the
engagement complete at 11–16 s and the wedding complete at 20–24 s.

An alternative if the art director wants the wedding's longer hold: `"bpm": 90` with `bars` removed. That gives 35.00 s,
at 6.3's ceiling, with holds of open 2.67 s, engagement 5.24 s and wedding 7.67 s. It runs bilawal-chimes 25% over its
72 bpm, so judge the score by ear.

#### V2 · could · wedding · design.json `cards[0].site.palette.accent2`

**Problem.** `#efe8d8` (the slate's unwoven cloth) is only ΔL\* 1.3 from the printed paper (#f1ecdf). The website's
couple-photo placeholder filled with it would barely show; this is the same invisibility C1 fixed in the cloth itself.

**Fix.** Set it to `#e9e1cf`, the cloth as printed (`KC.C.woven`, ΔL\* 3.75). It is still a quiet colour from the
card's own art, and it matches the engagement's `#e9d5c3`, its own printed cloth.

### For other roles

- **Canva importer:**
  - Forum is outside brief §4.1's list. Confirm it in Canva's font menu, or upload the OFL file to the Brand Kit; the
    slate's fallback is EB Garamond.
  - Cormorant Upright and Noto Serif Malayalam also need the menu check.
- **Art director:** the slate's risks 2 (offer a plain Latin cross), 7 (which parish holds which rite) and 8 (the
  Orthodox, Jacobite and Marthoma betrothal words) stand. The note on the 11 September sample date stands as well.
- **Engine (central):** the ink reveal falls on the title and the names in every scene, against 6.5 rule 7. The
  culture reviewer already recorded this.

## Round 2 (7 December 2026)

I checked the finisher's round 2 (V1 and V2) in the source and in the outputs. Then I hunted again for musts, with fresh
eyes and new checks. I changed nothing in the design folder.

Scratch: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D12/ver2/`
(`facts.cjs`, `fonts.cjs`, `rows.cjs`, `crops.cjs`, the crop sheets, `sitepack/`, the logs).

### Verdict

**Ships. No must, should or could remains.**

- Both round-1 findings are fixed, in `design.json` and in what the tools build from it, and both fixes are right.
- The finisher declined nothing. The one thing they did not apply was my own alternative for V1, and they were right
  not to: I had miscomputed it (see the correction below).

### What I ran and looked at

- `render-design.cjs designs/12-kasavu-and-cross` (with PDFs): **0 problems, 0 warnings**.
  - Every output has the same byte size as the finisher's round-2 render.
  - The cards and `kasavu.js` were last changed at 01:10, before my round 1.
- `make-film.cjs … --contact-only`:
  - open 3, engagement 3, wedding 3, close 2 at 84 bpm;
  - 34.43 s;
  - `"warnings": []`;
  - contact sheet read in full.
- `make-site-pack.cjs` for D12 alone, written to scratch, then `npm run templates:import -- <pack> --dry-run`:
  **1 added, 0 skipped with errors, 0 imported with warnings**.
- Looked at:
  - `out/sheet.png` and `out/sheet-phone.png`;
  - both `.art.png` beside greyscale copies of both cards;
  - the contact sheet;
  - crops: the emblem at 4×; the head slice and both foot edges at 3×; both karas at 2×; മനസ്സമ്മതം at 1× and
    സ്സ at 2.5×; the names at 1×; a house line, and the engagement's time and venue, at 1.5–2×.
- Measured in code:
  - every line against `slate.json`, the code points and the weekdays;
  - the fonts Chromium actually used for each text node (CDP `CSS.getPlatformFontsForNode`);
  - the emblem's ink box, and the head and foot rows;
  - the film's exported text images, for clipping;
  - the engine's text plan, for the holds;
  - the score's loudness, second by second.

### The round-1 findings, checked

| id | sev | finisher | verified |
|---|---|---|---|
| V1 | should | fixed | **Yes.** `film.bars` is `{"open": 3, "engagement": 3, "wedding": 3}` with `"bpm": 84`. make-film times open 3, engagement 3, wedding 3 and close 2: 11 bars plus the 3 s tail, 34.43 s. The holds are below. |
| V2 | could | fixed | **Yes.** `cards[0].site.palette.accent2` is #e9e1cf, the cloth as it prints (the render measures #e7dfcd–#e8e0ce in the cloth). The rebuilt pack's manifest carries #e9e1cf for the wedding and #e9d5c3 for the engagement. |
| C1–C6, W1 | should, could | fixed in round 1 | **Still hold.** Nothing on the cards changed this round. The measurements are below. |

**V1, the holds.** I recomputed them from `_engine/invite.js` `textPlan`:

- Settings: the open's pace is 0.7 / 1.35 / 0.35 beats, a card's is 0.15 / 0.42 / 0.12, and the transition is 1.25
  beats (0.893 s).

| scene | complete at | crossfade out | finished card held |
|---|---|---|---|
| open poster | 6.75 beats (4.82 s), when the venue lands | 7.68 s | 2.86 s, the pilot's 2.7–2.9 s |
| engagement | 10.63 s | 16.25 s | 5.62 s |
| wedding | 19.46 s | 24.82 s | 5.36 s |
| close | 27.41 s | end | held to the end |

- The wedding's 5.36 s is inside STUDIO's 4–6 s, and the same card is also held 2.86 s as the poster.
- The contact sheet agrees:
  - frames 5–7 are the finished poster, and frame 8 is fading;
  - the engagement is complete in frames 11–16, and the wedding in 20–25.
- The engagement pin changes nothing under the live engine: at 84 bpm its own `cardBars` is at most 3. The finisher
  reports that the block also keeps the film at 34.43 s under the staged engine (`films-next`). I did not re-check
  that, because nothing in it is live.
- The score ends; it is not cut off.
  - It holds −15 to −18 dB RMS a second up to 32 s.
  - Then it rings out: −22 dB at 33 s, −43 dB at 34 s, and −53 dB in the last 0.25 s.

**C1–C6 and W1, re-measured.**

- Tones: paper #f1ecdf, L\* 93.5; cloth L\* 88.9–89.2; sandal L\* 85.7–86.0.
- The kara is L\* 62.6 with a row sd of 0.3–0.4: flat.
- The strips between the zari lines and the band measure the cloth's own tone; on screen they look paler only by
  contrast with the gold.
- Head slice: band to y 39, line 48–50, cloth to 69, hem 70–74, edge 75, paper from 76.
- Foot: edge 1659, hem 1660–1664, fold 1665.
- On the film's exported text images, the ink rows are exactly the finisher's: wedding 294 to 1415, engagement 294 to
  1440.

**A correction to my round 1.** My alternative for V1 ("`bpm` 90 with `bars` removed: 35.00 s") was wrong, as the
finisher found.

- At 90 bpm make-film's `barsFor(8.5, 3)` gives the open 4 bars, and `cardBars` gives the engagement and the wedding 4
  bars each.
- That film would run 14 bars, 40.33 s.
- The holds I quoted belong to `"bpm": 90` with `"bars": {"open": 3, "engagement": 3}`.

The finisher applied the main fix, which is the better one.

### Independent hunt for musts: none found

- **Facts.** All 13 lines on the wedding card and all 10 on the engagement card equal the slate. I built the expected
  lines in code from `people`, `events` and the concept's own wording. They cover:
  - the names, both parents' pairs and their house names;
  - both date lines, and both time lines (the engagement's on two lines);
  - both venues with their towns;
  - the blessing and the invitation lines.

  16 October 2027 and 11 September 2027 are both Saturdays. The only non-ASCII character on the wedding card is U+2019
  in “St. Ephrem’s”.
- **Malayalam.**
  - The slate, the source and the rendered DOM all read 0D2E 0D28 0D38 0D4D 0D38 0D2E 0D4D 0D2E 0D24 0D02. The word is
    NFC, with no ZWJ or ZWNJ.
  - Chromium sets it in Noto Serif Malayalam Medium as 6 glyphs, so സ്സ and മ്മ each formed a single glyph.
  - At 2.5×, സ്സ is stacked, മ്മ is the ligature and ം sits on the line.
  - It has `lang="ml"`, line-height 1.65 and no tracking.
- **Font fallback.** Every text node on both cards is drawn only in its own web font: Cormorant Upright SemiBold,
  Forum or Noto Serif Malayalam Medium. No glyph falls back to a system font, including Forum's ’, & and Q.
- **Cut off.**
  - QA reports nothing clipped.
  - In the film's exported text images, every ink edge is at least 12 px from the image edge (the names 49–83 px, the
    title 56–89 px). So the stacked conjunct and the ascenders survive in the film.
  - The emblem's ink spans x 505–574 and y 150–261. That is the whole 4 px stroke beyond the path's ±33 and 2–109.8,
    so no filter region shaves it.
- **One hand.**
  - The emblem is pixel-identical on both cards and in the art.
  - The kara and both zari lines differ by at most 1 in any channel between the two cards.
  - The head slice is the same drawing, moved up.
- **AI look and craft (A1–A25, P1–P25).** No A item fails and no P item is a no.
  - The card is one flat paper, with flat ink and flat zari.
  - There is no glow, sheen or gradient, and no dove, lily or ray.
  - It has three motifs.
  - At 4× the emblem is a drawn line with its own slight wobble, not an outline from an icon set.
  - The kasavu reads as a second material at phone width and in greyscale.
- **Phone.**
  - The smallest line is 36 px (the house names).
  - Body contrast is 10.36:1 or better (the QA's worst case), and the title is 4.2:1 at 120 px.
  - Both phone renders read.
- **Culture.** Unchanged since round 1, and still right:
  - one invocation, under a drawn Nasrani cross;
  - the function names Holy Matrimony, Holy Qurbana and Manasammatham;
  - Mr./Mrs. throughout, with a house name under each pair;
  - the betrothal in the bride's parish and the wedding in the groom's;
  - both dates clear of Lent, Advent and the Ettu Nombu;
  - white and off-white with one gold, and sandal for the betrothal.
- **Text-free art.** Both `.art.png` files are complete, calm pieces with a clear text area: the cross, the paper and
  the kasavu, plus the head slice on the wedding.

### Film (brief 6.3–6.5) and design.json

- **Sizes (6.4):**
  - date, time and venue: Forum 40 px on both cards;
  - names: 120 px on the wedding and 96 px on the engagement (Cormorant Upright, not a script face);
  - title: 120 px; house lines: 36 px;
  - divider: 3 px; there is no foil.
- **Safe areas:**
  - all text lies inside x 177–903 and y 286–1442;
  - the names (wedding 779–924, engagement 936–1053) and the dates (1249–1293 and 1196–1240) lie inside y 600–1300.
- **Film block:**
  - particles `none` on all four scenes; vignette 0, parallax 0, shimmer 0; transition fade; grain 0.015;
  - no `order`; bpm 84, with the bars above;
  - make-film printed no warnings;
  - the engine hook is a central decision, so nothing is owed.
- **design.json is complete:**
  - both site blocks: lettering, emphasis, align, backdrop, the palette (ink, soft, accent, accent2) and `textZone`;
  - the film block, `fonts` and `palette`;
  - `credits: []`, which is right: there is no museum art, and `assets/` holds only `kasavu.js`.

### Remaining

Nothing: no must, no should, no could.

### For other roles

- **Canva importer:** confirm Forum, Cormorant Upright and Noto Serif Malayalam in Canva's font menu, or upload their
  OFL files to the Brand Kit. The slate's fallback for Forum is EB Garamond.
- **Art director:** the slate's risks 2, 7 and 8 stand, and so does the note on the 11 September sample date.
- **Engine owner:**
  - The ink reveal on the title and the names in every scene (brief 6.5, rule 7) is a central matter.
  - The film block pins the scenes at 3 / 3 / 3 / 2 bars for the live engine. When `films-next` goes live, revisit
    the split as the finisher's round-2 note describes.

## Art director's rulings (7 December 2026)

I checked the finisher's AD1 independently. I rendered the cards and the film contact sheet again myself, and hunted
for musts on the changed card with fresh eyes. I changed nothing in the design folder or the film folder: my runs
rewrote their outputs byte for byte, apart from the PDFs' timestamps.

Scratch: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D12/adver/`.
- Scripts: `facts.cjs`, `ink.cjs`, `diff.cjs`, `crops.cjs`, `contact-diff.cjs`.
- Views: `look-date.png`, `look-card.png`, `look-contact-dates.png`.
- Outputs: the logs, `facts.json` and `sitepack/`.
- The state before my runs: `before-out/` and `before-film/`.

### Verdict

**Ships. AD1 is in the source, the render, the proof, the film and the notes, and it is done well. No must, should
or could remains.**

### What I ran and looked at

- `render-design.cjs designs/12-kasavu-and-cross` (with PDFs): **0 problems, 0 warnings**.
  - Every PNG, both QA files and `check.json` are byte-identical to the finisher's AD1 render.
  - The PDFs differ only in their CreationDate and ModDate (8 bytes).
- The live `films/make-film.cjs … --contact-only`:
  - open 3, engagement 3, wedding 3, close 2 at 84 bpm: 11 bars, 34.43 s;
  - `"warnings": []`, and nothing on stderr;
  - every film file came out byte-identical to the finisher's, and `music.wav` is unchanged.
- `make-site-pack.cjs` for D12 alone, into scratch, then `npm run templates:import -- <pack> --dry-run`: **1 added,
  0 skipped with errors, 0 imported with warnings**.
- Looked at:
  - `engagement.full.png` in full, `engagement.phone.png`, and `sheet.png` (the pair);
  - the date line before and after at 3×, the phone date at 4×, and the date block at 1:1;
  - the title and the names at 1×, and the emblem at 3×;
  - the contact sheet in full, and the date line of frames 9–17 of the old and new sheets at 5×.
- Measured in code:
  - every line against `slate.json`, and the code points;
  - the computed style and the platform fonts (CDP) of every text node;
  - the date line's glyph boxes and ink centre;
  - pixel diffs against the pre-ruling renders and contact sheet;
  - the 6.4 boxes from the QA, and the art's text area.

### AD1, checked

| check | result |
|---|---|
| source | `engagement.html` differs from the pre-ruling copy, and from snapshot c02b172, in one line: the date element's text, "Saturday, 11 September 2027" → "Saturday, 18 September 2027". Its class, `data-role` date, `data-group` 4 and `top:1192px` are unchanged. `wedding.html`, `kasavu.js` and `design.json` are untouched. |
| fact | Python's datetime gives 2027-09-18 as a Saturday. The line equals `slate.json` `events[engagement].date_line` character for character (`iso` 2027-09-18), and it is ASCII only. SLATE.md's events table and craft text read the same, and `slate.json` holds no "11 September". |
| figures | The computed style is `font-variant-numeric: lining-nums`, and CDP draws all 27 glyphs in Forum, with no fallback. Glyph ink: the 1 and the 8 run y 1205–1229 and the figures of 2027 1205–1229/1230, against the capital S at 1203–1229 and the lowercase from 1213; the 7 does not descend. So the figures are lining, at the same height as the wedding date's (1258–1282, against its S at 1256–1282). |
| centring | Ink x 315–764, centre **540.0**; the text box also centres on 540.0. The film's text image (`T6-date.png`, 482 × 74 at x 299) centres on 540.0 too. All inside 540 ± 2.5. |
| nothing else | Pixel diff of `engagement.full.png` against the pre-ruling render: 6,003 px, all inside x 315–765, y 1203–1238, the date's own ink. The phone render changes only inside x 111–278, y 432–449, and `engagement.art.png` not at all. The QA changes only in the date's text, x 317 → 314, w 445 → 452 and contrastWorst 10.38 → 10.36. `check.json` is identical. |
| proof | The text layer of `engagement.pdf` reads "Saturday, 18 September 2027". |
| notes | `D12-design.md`'s A16 line now names 18 September 2027 and records the ruling. No other line in it states the Manasammatham's date. `D12-fixes.md` records AD1. The two review notes and this file's rounds 1 and 2 are as written: their last changes are at 00:46, 00:52 and 01:52, and since snapshot c02b172 the notes have only been added to. |

The finisher's figures all match mine: ink 315–764, 6,003 px, `T6-date.png` 475 → 482 px, and the date in frames
11–16 (fading in 17).

The ruling's reasons hold where they can be checked:
- 19 and 26 September and 3 and 10 October 2027 are Sundays: four banns Sundays before Saturday 16 October.
- The date comes after the Ettu Nombu (1–8 September).
- 12 September 2027 is a Sunday. Most calendars put Thiruvonam on it ([Prokerala](https://www.prokerala.com/festivals/onam.html),
  [Calendarific](https://www.calendarific.com/holiday/india/thiruvonam),
  [Office Holidays](https://www.officeholidays.com/holidays/india/kerala/thiruvonam)); one site gives 13 September.
  Either way 18 September is clear of the Onam days. The research calendar puts Kanni 1, the month after Chingam, on
  17 or 18 September 2027.
- The research calendar has no Christian avoid window between Lent and Advent 2027.

### Independent hunt for musts on the changed card: none found

- **Facts.** All 10 lines of the engagement card, and all 13 of the wedding card, equal lines built in code from the
  slate's `people`, `events`, `script_lines` and the concept's wording.
- **Malayalam.**
  - മനസ്സമ്മതം is 0D2E 0D28 0D38 0D4D 0D38 0D2E 0D4D 0D2E 0D24 0D02 in the slate and in the DOM, and it is NFC.
  - Noto Serif Malayalam Medium sets it as 6 glyphs. At 1× സ്സ stacks, മ്മ is the ligature and ം sits on the line.
  - It has `lang="ml"` and no tracking.
- **Fonts.** Every text node is drawn only in its own web font (Cormorant Upright SemiBold, Forum, Noto Serif Malayalam
  Medium). Nothing falls back to a system font.
- **Phone.** The new date reads at phone width (checked at 4×). The card's smallest line is 40 px, and its body
  contrast is 10.36:1 or better.
- **Cut off.** The QA clips nothing. The film's date image keeps 16 px of clear margin at each side, 22 px above and
  16 px below.
- **Text-free art.** `engagement.art.png` is pixel-identical to the verified one. Between y 270 and 1650 it is plain
  paper (no pixel darker than luminance 215 of 255), so the site's text area is clear.
- **One hand.** Side by side with the wedding card, it keeps the same emblem, blessing, type system, divider and
  kasavu. Both dates are Forum at 40 px with lining figures, so nothing marks the line as changed.
- **AI look.** Nothing new: the line is set exactly like its neighbours.

### Film (brief 6.3–6.5)

- **Contact sheet, read in full.**
  - Frame 0 is the wedding poster with the names and 16 October 2027, and the open is complete in frames 5–7.
  - The engagement is complete in frames 11–16 with "Saturday, 18 September 2027", and fades in frame 17.
  - The wedding is complete in frames 20–25, and the close holds the names and 16 October to the end.
  - Nothing is doubled or cut off.
- **Against the pre-ruling contact sheet.** Only frames 11–17 differ, each only inside the date line's box (card
  x 300–779, y 1185–1249). At 5×, frames 11–16 read "18" where the old sheet read "11", and frame 17 fades the new date.
  So the new date appears wherever the old one did, and nothing else changed.
- **Film files.**
  - Of the pre-ruling export, only the engagement's `T6-date.png` and `layers.json` changed, and `layers.json` reads
    "Saturday, 18 September 2027".
  - No file in `films/12-kasavu-and-cross/` holds "11 September". Git tracks only `film.json` there, which carries no
    date; `cards/` and `out/` are ignored.
  - No rendered film, frame folder, `films/_test` copy or `films-next` copy of D12 exists, by name or by content. I ran
    nothing in `films-next/`.
- **Film block.** Unchanged: particles `none` on all four scenes, vignette 0, parallax 0, shimmer 0, fade, bpm 84 and
  bars 3 / 3 / 3. make-film printed no warnings.

### 6.4 sizes, safe areas and the site block

- **Engagement.**
  - Date, time and venue: Forum 40 px. Names: 96 px, in Cormorant Upright, which is not a script face. Title: 120 px.
  - The divider is 3 px, and there is no foil.
  - All text lies inside x 212–868 and y 286–1442.
  - The names (y 936–1053) and the date (y 1196–1240) lie inside y 600–1300.
- **Wedding.** Byte-identical renders: all text lies inside x 177–903 and y 286–1417, the names at 779–924 and the date
  at 1249–1293.
- **Site block.** Unchanged, and still right for the art.
  - The measured zone did not move (`check.json` identical: engagement {18, 13, 65, 64}).
  - The `textZone` override {12, 15, 76, 61} (x 130–950, y 288–1459) holds the new date line (x 314–766,
    y 1196–1240), and in the art it is plain paper.
  - The pack carries only the text-free art and a manifest with no card text, so the website shows no date of its own.

### Remaining

Nothing: no must, no should, no could.

### For other roles

- **Art director:**
  - AD1 closes the note on the 11 September sample date (the culture review, and verify rounds 1 and 2).
  - The slate's risks 2, 7 and 8 stand.
  - `slate-changes.md` (R2-1) and `slate-review-culture-part1.md` still quote 11 September, as history. Nothing in
    the live slate does.
- **Canva importer:**
  - Import the engagement card from the current render, which carries 18 September. No Canva copy of D12 exists yet:
    there is no `canva.json`.
  - The font check from round 2 stands: confirm Forum, Cormorant Upright and Noto Serif Malayalam in the font menu, or
    upload their OFL files.
- **Engine owner:** unchanged from round 2.

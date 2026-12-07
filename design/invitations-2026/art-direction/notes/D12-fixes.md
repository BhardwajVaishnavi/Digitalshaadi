# D12 Kasavu & Cross: finisher's record

## Round 1 (7 December 2026): the craft review (C1–C6) and the culture review (W1)

Every finding was applied; none was declined. Files changed: `designs/12-kasavu-and-cross/assets/kasavu.js`,
`wedding.html`, `engagement.html`, `design.json` (and, by the contact-sheet run, `films/12-kasavu-and-cross/`). No slate
fact or script line was touched: every name, date, time, venue, house name and മനസ്സമ്മതം is as before, character for
character (both weekdays re-checked: 16 October 2027 and 11 September 2027 are Saturdays).

### C1 · should · both · the kasavu does not read: fixed
- **Tone.** The cloth is now woven from the slate's own two cloth tones, the cloth #efe8d8 and its shade side #e6decb,
  one thread to two (`KC.C.woven` = #e9e1cf, the reviewer's suggested tone exactly). Measured on the render: paper
  #f1ecdf L* 93.5, cloth #e7dfcd L* 89.1, **ΔL* 4.4** (was 1.6).
- **Weave.** `KC.WEAVE.k` 0.022 → 0.05 (2.3×); slubs 3.0–4.6% (were 2.2–3.8%). The kara keeps its own, quieter weft
  strength (`KC.WEAVE.kara` 0.0264, the old value), so the zari stays flat and never becomes a sheen. Cloth luminance
  sd **2.19%** against the paper's 1.51%: the cloth now carries more texture than the paper (it carried less: 0.95–1.22%).
- **Edge.** The 0.5 px shadow is gone. The finished edge is drawn as cloth: a 1.25 px edge line in the cloth's own
  shade (#dcd4c2, L* 85.1; the reviewer's #ddd3bd), a 5 px turned hem, lighter (L* 92.1) with its weave quieter (a
  double layer), and a 1 px fold line where the hem ends. The edge stays straight, as the slate asks of a woven edge
  (a turned hem, not a fray, for that reason). One `edge` drawing serves both cuts, never mirrored.
- **Head slice.** The wedding's slice now shows 24 px of cloth under the zari line and ends in the same hemmed edge
  (the band off the top edge, the line at y 48–51, cloth to y 76; it was cloth to 64, 13 px, reading as a stray strip).
- **Checked.** At 3× (head slice, foot edge on both cards), at 1:1 (the whole foot), in the phone render and in
  greyscale (the strip and the head slice both read; they had vanished), and in the film contact sheet (the cloth reads
  in every frame). No moiré in the phone render or the contact sheet: the weave is noise, not a grid.

### C2 · should · engagement · the sandal plate reads as a web banner: fixed
- The `#field` layer is removed (and `KC.field` with it). മനസ്സമ്മതം sits on the paper in #8e6a2e: QA contrast
  **4.2:1** at 120 px (was 3.4:1 on the plate).
- The families' line now runs straight on into the invitation line (57 px ink to ink, the invitation set in the
  calligraphic voice, C4), and the card is re-spaced (C5).
- The sandal touch moved into this card's foot cloth, as the finding offers: the same kasavu and the same plain gold kara
  with a sandal body (`body: KC.C.sandal`), cloth L* 85.9 (ΔL* 7.6). The betrothal card changes one deliberate variable,
  its cloth's colour, a betrothal sari in sandal with a gold kara. The card has five colours (paper, ink, zari, deep gold,
  sandal cloth), down from six.
- `engagement.art.png` is now a complete, calm piece (the cross, the paper, the sandal kasavu) with no empty band (P22),
  and in the film the engagement no longer arrives with an empty bar.
- Site text zone: the old override stepped round the plate; it is now the new clear area, `{x 12, y 15, w 76, h 61}`,
  starting 27 px under the lotus. (The renderer's own measurement starts at y 13%, which would cut the lotus, so an
  override is still needed. The wedding's is `{12, 15, 76, 60}` for the same reason.)
- **For the culture reviewer/verifier:** the finding asks that the sandal-bodied kasavu be confirmed. My reasoning:
  sandal (chandana) kasavu saris with a plain gold kara are an established Kerala weave and a common choice for a
  betrothal, and the wedding card keeps the off-white kasavu of the church wedding. Please confirm.

### C3 · should · both · the cross reads as an outline icon: fixed
Redrawn and frozen as path data in `kasavu.js` (construction script in scratch, below):
- **The cross:** the shaft and the arms are single 4 px strokes, each of the three ends one three-lobed loop (lobes of
  4.6 px radius on the line's centre; the side lobes 0.8 r off the axis). It is no longer the outline of a solid cross.
- **The lotus, open:** five petals laid back to front with their hidden lines removed. The outer pair sits low and turns
  up at the tips. The inner pair rises at **31°** from the vertical, either side of the cross's foot. A drop-shaped
  front petal **stops below the cross's foot** (its tip 8 px under the foot's centre line) and hides the other petals'
  bases. (An earlier state let all five bases meet in one point; the lines knotted there, so the front petal now covers
  them.) The front petal is drawn last as one loop from the lotus foot, and the pen runs 2 px past its start.
  Rejected after trials: the front petal touching the foot (read as a plant stalk) and a cleft centre with a back petal
  (read as a cross growing from a bulb).
- **Size:** the finding's first option, **110 px tall with the 4 px line** (y 150 to about 261, 66 px across), so the
  bud counters are about 5 px at 1× (they were 2–3 px). The blessing moved down 20 px (its line box from y 284).
  The 4 px line was kept, not 3 px, so that the emblem stays the slate's weight. At phone width the emblem is now 40 px
  (was 32).
- The ink edge filter (0.7) and the 4% grain are unchanged; the emblem is still the only organic line art.
- **Checked** at 4×, at 1× and at phone width, on both cards.

### C4 · should · both · flat hierarchy: fixed
- The invitation lines ("request the honour of your presence / at the marriage of their daughter"; "invite you to the
  betrothal of") are now in Cormorant Upright 600 at 40 px, like the blessing. This adds no family and no size.
- The two house-name lines (Kalarickal House, Kottayam; Pallathussery House, Changanassery) are Forum at 36 px
  (class `house`).
- Date, time and venue stay Forum 40 under the rule. Wedding sizes are now 120 / 72 / 40 / 36 (four, A20's limit), and
  the engagement's 120 / 96 / 40. Every line is 36 px or more (film 30 px, Canva 34 px), and no line is tracked.

### C5 · should · both · the text sits high over a dead band: fixed (judged by eye once C1 read)
- **Wedding**, final ink: blessing 294–334, hosts 408–542, invitation 610–702, names 803–891 (+15), parents
  1009–1143 (+30), divider 1197–1199, date 1256–1291 (+40; its line box 1245–1297, inside the film's 600–1300), time
  and venue 1328–1415 (+40). The paper above the cloth is now 244 px (was 284). The divider is set optically midway,
  54 px under the house line and 56 px over the date.
- **Engagement**, final ink: blessing 294–334, title 462–569, families 659–746, invitation 803–843, names 955–1026,
  divider 1112–1114, date 1203–1238 (line box 1192–1244), time 1275–1354, venue 1405–1440. The paper above the cloth
  is 219 px (the finding asked about 200 px). The date sits 17 px higher than the finding's y 1255 because the
  families-to-invitation gap was closed (W1); by eye the block now centres between the 150 px of paper above the cross
  and the sandal cloth.

### C6 · should · film · 43 s: fixed
`design.json` film block: `"bpm": 84` and `"bars": {"open": 2}`. `make-film.cjs --contact-only` now times open 2,
engagement 3, wedding 4, close 2 at 2.86 s a bar: **34.4 s** (was 43.0). The engagement holds 6 s (scene 5.71–14.29 s)
and the wedding 8 s (14.29–25.71 s). The open's lines are all in by about 5 s of its 5.7 s. The score's grid is whole
bars (`music_end` 31.43 s, the close's last bar line, then the 3 s tail), so it ends on its cadence. make-film printed
no warnings. Contact sheet: frame 0 is the wedding poster with the names and the date, the groups arrive in reading
order, there is no empty bar on the engagement, and the close holds the names and the date.

### W1 · could · engagement · the invitation sentence is split by the plate: fixed (through C2)
With the plate gone, the families' line and "invite you to the betrothal of" form one group: 57 px ink to ink (the
finding asked the invitation to sit closer to the families than to the names). It is 112 px over "Aleena & Abin", so
the line reads as the families' verb. The finding's exact move (`top:789px` → `765px`) no longer applies, because the
whole card was re-spaced; its aim is met. The words are unchanged.

### Where the cards now depart from the slate's craft text (not its facts), and why
1. The emblem is 110 px tall, not 90 (C3, the finding's first option: open counters at 1×), so the blessing's line box
   starts at y 284, not 264.
2. "One continuous 4 px line": the cross is now drawn as a pen draws it, in strokes (the shaft, the arms, a loop at
   each end, the petals). A cross with three single-stroke arms, each ending in a loop, cannot be one unbroken line
   without retracing (it has three free ends). The 4 px line, the gold, the hand and the pen's overlap stay.
3. The cloth's printed tone is #e9e1cf, woven from the slate's #efe8d8 and #e6decb (C1); #efe8d8 alone sits ΔL* 1.6
   from the printed paper and does not read.
4. The cloth's edge is a turned hem with an edge line, not a 0.5 px shadow (C1). The head slice is 76 px, not 64.
5. Sandal is the Manasammatham's foot cloth, not "a soft field behind the title and under the families' line" (C2).
6. House names at 36 px and the invitation in Cormorant Upright, not "everything else at 40 px in Forum" (C4, P11).
7. The film runs at 84 bpm, not bilawal-chimes' default 72 (C6).

### Check
- `render-design.cjs designs/12-kasavu-and-cross` (with PDFs): **0 problems, 0 warnings**. QA body contrast is 10.5:1
  or better; the title is 4.2:1 at 120 px; the smallest line is 36 px.
- `make-film.cjs … --contact-only`: 34.4 s, no warnings; `films/12-kasavu-and-cross/out/contact.png` read in full.
- Looked at: `out/sheet.png`, `out/sheet-phone.png`, both `.art.png`, phone and greyscale copies of both cards, and
  zoomed crops of everything changed (emblem at 1×, 4× and phone; head slice and both foot edges at 3×; the foot at
  1:1; the invitation and house lines at 1.5×; both dividers; the engagement's title block at 1×; സ്സ at 3×).
- Scratch (not in the repository):
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D12/fin/` holds the
  emblem construction (`emblem.cjs`, `final-emblem.cjs`, variant sheets `et-sheet.png`, `e2-sheet.png`,
  `e3-sheet.png`), the measuring scripts (`ink.cjs`, `stats.cjs`) and copies of the four files as they were before this
  round (`*.before.*`).

### For the art director (slate level, not findings)
- No slate fact looks wrong.
- The slate's craft text has two specs that cannot work as written, and later designs should not inherit them. First,
  the cloth #efe8d8 is only ΔL* 1.6 from the printed paper, so it is invisible on a phone. Second, "one continuous line"
  conflicts with a budded cross drawn in single strokes.
- The culture reviewer's note stands: the sample betrothal date, 11 September, is the 9/11 anniversary. Some US-diaspora
  guests may notice it; Saturday 18 September 2027 is a neutral alternative for marketing.

## Round 2 (7 December 2026): the verifier's V1 and V2

Both findings were applied; none was declined. Only `designs/12-kasavu-and-cross/design.json` changed (and, through the
contact-sheet run, `films/12-kasavu-and-cross/`). The cards, `kasavu.js`, every slate fact and മനസ്സമ്മതം are untouched.

### V1 · should · film · the open poster was held 0 s: fixed
- `film.bars` `{"open": 2}` → `{"open": 3, "engagement": 3, "wedding": 3}`; `"bpm": 84` kept. This is the finding's fix,
  with the engagement pinned at the 3 bars the live make-film already gives it (why: below).
- Timeline (make-film): open 3, engagement 3, wedding 3, close 2 = 11 bars of 2.857 s + the 3 s tail = **34.43 s**, as
  before. Scenes start at 0 / 8.57 / 17.14 / 25.71 s; `music_end` is 31.43 s, the close's last bar line, so the score
  still ends on its cadence.
- Holds, from the engine's own text plan (scratch `holds.cjs` reproduces make-film's bar plan and `invite.js`'s
  `textPlan`, and gives the verifier's figures for both the old block and the new one):

| scene | complete at | crossfade out | finished card held |
|---|---|---|---|
| open poster | 4.82 s | 7.68 s | **2.86 s** (was 0.00 s) |
| engagement | 10.63 s | 16.25 s | 5.62 s |
| wedding | 19.46 s | 24.82 s | 5.36 s (was 8.22 s) |
| close | 27.41 s | end | 7.02 s |

  The finished wedding card is on screen for 2.86 + 5.36 = 8.22 s in all, as before (0 + 8.22). The time moved from
  the wedding scene to the poster, which now holds like the pilot's (2.7–2.9 s).
- Measured on full-size stills (`render.cjs --at`; moved to scratch at once, so the film's `out/` holds only
  `contact.png`): each line's strength against `wedding.full.png`.

| t (s) | names | date | time | venue |
|---|---|---|---|---|
| 4.30 | 100% | 100% | 100% | 45% |
| 4.82 | 99% | 100% | 100% | 100% |
| 5.50, 6.50, 7.60, 7.68 | 100% | 100% | 100% | 100% |
| 7.90 | 87% | 87% | 87% | 86% |
| 8.20 | 41% | 41% | 40% | 39% |

- Contact sheet, read in full:
  - Frame 0 is the poster with the names and the date, and the open's lines arrive by group over 1–4 s.
  - Frames 5, 6 and 7 are the finished wedding card, and the fade begins in frame 8.
  - The engagement is complete in frames 11–16 and the wedding in frames 20–24.
  - The close holds the names and the date to the end.
  - make-film printed `"warnings": []`.
- Score: the loudness is steady from 0 to 32 s (−15 to −18 dB RMS a second) with no gap, and the chimes ring out in the
  tail (−21 dB at 33 s, −42 dB at 34 s).
- **Why the engagement is pinned.** Under the live engine the pin changes nothing. make-film computes 3 bars for the
  engagement itself, and stills at 4.82, 7.68 and 8.20 s re-rendered after the pin are pixel-identical to the ones
  above. The engine fix staged in `films-next/` (not yet live; `engine-fix-picture.md`) is different: its make-film
  times card scenes from the engine's real arrivals. The engagement's text is in at 2.55 s there, not the old fixed
  1.6 s, so without the pin:
  - the engagement would take 4 bars;
  - the film would run 12 bars, 37.29 s, over brief 6.3's 35 s ceiling;
  - the staged make-film does not warn on length.

  With the pin it stays 34.43 s there, with no warning (poster 7.68 s still; engagement 5.13 s and wedding 4.23 s of
  still, complete text). I computed this read-only with the staged engine's own `planScene` (scratch
  `staged-timing.cjs`); nothing was run or written in `films-next/`.
- **The verifier's alternative is wrong as written, and was not applied.** `"bpm": 90` with `bars` removed does not
  give 35.00 s. At 90 bpm, make-film's `barsFor(8.5, 3)` is 4 (8.5 s is 3.19 bars), and the engagement's `cardBars` is
  also 4 (1.6 + 6 + 0.83 s is 3.16 bars). The film would then be open 4, engagement 4, wedding 4, close 2: 14 bars,
  40.33 s. The holds it quotes (2.67 / 5.24 / 7.67 s, 35.00 s) belong to `"bpm": 90` with
  `"bars": {"open": 3, "engagement": 3}`. The main fix is the better one: it leaves the film 0.57 s under the ceiling
  and keeps the tempo already heard in round 1.

### V2 · could · wedding · the site's photo-placeholder fill: fixed
- `cards[0].site.palette.accent2` #efe8d8 → **#e9e1cf**, the cloth as printed (`KC.C.woven`: the slate's #efe8d8 and
  #e6decb, one thread to two, which `kasavu.js` computes as #e9e1cf exactly).
  - L\*: the printed paper #f1ecdf is 93.46; #efe8d8 is 92.14 (ΔL\* 1.32); #e9e1cf is 89.71 (**ΔL\* 3.75**).
  - The engagement's #e9d5c3 (ΔL\* 7.0) is unchanged, and so is the `palette` block (the slate's colours).
- Looked at: a mock of the website's placeholder as `src/lib/templates/layouts/artwork.tsx` draws it, on
  `wedding.art.png`. It has a 0.5cqw border in `accent` #70531f, an `accent2` fill and "Your photo here" in #22160c.
  With #efe8d8 the circle reads as an empty ring on the paper; with #e9e1cf it reads as a quiet linen fill in the tone
  of the printed cloth.
- I rebuilt the site pack in scratch (`make-site-pack.cjs`) and ran `npm run templates:import -- <pack> --dry-run`:
  1 added, 0 skipped with errors, 0 imported with warnings. The manifest carries #e9e1cf.
- For the site team: make-site-pack writes `photoZone: null` for every design, and accent2 is used only for the
  placeholder. So the fill shows only once a photo zone is set for this pack.

### Check
- `render-design.cjs designs/12-kasavu-and-cross` (with PDFs), after the last edit: **0 problems, 0 warnings**. The
  cards are the verified ones: `wedding.html`, `engagement.html` and `kasavu.js` were not touched this round, and no
  card reads design.json.
- `make-film.cjs … --contact-only`, after the last edit: open 3, engagement 3, wedding 3, close 2; 34.43 s;
  `"warnings": []`.
- Looked at:
  - `films/12-kasavu-and-cross/out/contact.png`, in full;
  - a strip of the date, time and venue at 4.30, 4.82, 6.50, 7.60, 7.68, 7.90 and 8.20 s;
  - `out/sheet.png` with the placeholder mock.
- Scratch: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D12/fin2/`.
  - Scripts: `holds.cjs`, `staged-timing.cjs`, `strength.cjs`, `mock.cjs`.
  - Stills: `stills/`, `stills2/`.
  - Views: `open-end-strip.png`, `look-set-and-v2.png`.
  - The pack: `sitepack/`.
  - The state before this round: `design.before.json`, `contact.before.png`.

### For the art director and the engine owner
- No slate fact looks wrong. The round-1 notes stand: the slate's cloth tone and its "one continuous line", and the
  11 September sample date.
- Departure 7 in round 1 now reads: the film runs at 84 bpm, not bilawal-chimes' 72, with its scenes pinned at
  3 / 3 / 3 / 2 bars.
- When `films-next` goes live, D12's better split is `"bars": {"open": 2, "engagement": 3, "wedding": 4}`, as S01's open
  went from 3 bars to 2. Computed with the staged plan, that gives:
  - a still poster of 4.82 s;
  - 5.13 s of still, complete text on the engagement and 7.09 s on the wedding;
  - 34.43 s, with no warning.

  Under the live engine that block holds the poster 0 s, which is why it is not set now.
- The live make-film accepts a `bars.open` below its own 3-bar floor without a warning. That is how round 1's 2-bar
  open got through. A read-only scan of the other designs, with the live plan, finds open posters held under 2.5 s in
  four of them. None is mine to change; they are reported here:
  - 01-rajwada-dusk: 0.19 s. Its design.json now asks for the staged 2-bar open, which the live engine cannot hold; its
    rendered film predates that change.
  - 15-two-scripts: 2.05 s (open 2 at 88 bpm).
  - 16-postmark-edition: 2.18 s (the default 3 bars at 76 bpm).
  - 11-shagun-thaal: 2.48 s.

## Art director's rulings (7 December 2026)

One ruling, AD1. It was applied as written; nothing was declined.

- Changed by hand: `designs/12-kasavu-and-cross/engagement.html` (one line) and, in the notes, the A16 line of
  `D12-design.md`, which now names 18 September 2027.
- Regenerated by the tools: the design's `out/` and, through the contact-sheet run, `films/12-kasavu-and-cross/`.
- Untouched: `wedding.html`, `assets/kasavu.js` and `design.json`. The history in the review notes, the rounds above and
  the verify notes is left as written.

### AD1 · engagement · the date line: applied
- **Before:** `<div class="tx" data-role="date" data-group="4" style="top:1192px">Saturday, 11 September 2027</div>`.
- **After:** the same element reading `Saturday, 18 September 2027`. Only the figures "11" became "18"; the class, role,
  group, `top` and styles are unchanged, and nothing else on the card changed.
- **The fact.**
  - Python's datetime gives 2027-09-18 as a Saturday.
  - The line equals `slate.json` `events[engagement].date_line` character for character (`iso` 2027-09-18). SLATE.md's
    events table and craft text read the same.
  - The ruling's reasons hold where they can be computed. 19 and 26 September and 3 and 10 October 2027 are Sundays:
    four banns Sundays before Saturday 16 October. The date comes after the Ettu Nombu (1–8 September). 12 September
    2027 is a Sunday; that it is Thiruvonam is the ruling's statement, which I did not check against a Malayalam
    calendar.
- **Render** (`render-design.cjs`, with PDFs): 0 problems, 0 warnings.
- **Lining figures.**
  - The computed style is `font-variant-numeric: lining-nums`.
  - CDP shows the line drawn only in the Forum web font, with no fallback.
  - Every figure's ink runs from y 1205 to 1229–1230: cap height, on the baseline, like the capitals (S 1203–1230),
    while the lowercase starts at 1212–1213. So the "1" is Forum's flagged figure, not an x-height stroke, and the "8"
    neither rises nor drops.
- **Centring.**
  - Text box x 313.8–766.2, centre 540.0.
  - Ink x 315–764, centre **540.0**, inside 540 ± 2.5 (with "11" it was 319–761, centre 540.5).
  - The line is 7 px wider (450 px of ink against 443). Its height is unchanged: ink y 1203–1238.
- **Nothing else moved.**
  - Pixel diff of `engagement.full.png`, before against after: 6,003 pixels changed, all inside x 315–765, y 1203–1238,
    the date's own ink box.
  - `engagement.phone.png`: every change inside x 111–278, y 432–449.
  - `engagement.art.png` and the wedding's full, art and phone renders are byte-identical to before.
  - `engagement.qa.json` changes only in the line's text, its x (317 → 314) and width (445 → 452), and the card's worst
    body contrast (10.38 → 10.36:1).
  - The PDF proof's text reads "Saturday, 18 September 2027".
- **Site block.** `check.json` is identical to before, so the measured text zone did not move (engagement
  {18, 13, 65, 64}). The site block stays as it is: its `textZone` {12, 15, 76, 61} (x 130–950, y 288–1459) still
  holds the line (x 314–766, y 1196–1240).
- **Looked at:**
  - `engagement.full.png` in full, and `engagement.phone.png`;
  - the date line before and after at 3×;
  - the date block (rule, date, times, church) at 1:1;
  - the date at phone size, enlarged 3×.

### Film
- Live `films/make-film.cjs … --contact-only`; nothing was run in `films-next/`.
  - Open 3, engagement 3, wedding 3, close 2 at 84 bpm: 11 bars, 34.43 s, as before.
  - `"warnings": []`, and nothing on stderr.
- The export re-made every engagement layer, and only `T6-date.png` differs: 475 → 482 × 74 px, placed at x 299, so
  centred on 540 (it was 539.5). `cards/engagement/layers.json` reads "Saturday, 18 September 2027"; `film.json`,
  `beats.json` and `index.html` are unchanged.
- Contact sheet, read in full:
  - frame 0 is the wedding poster with "Aleena with Abin" and "Saturday, 16 October 2027";
  - the engagement is complete with its date in frames 11–16 and fades in frame 17. Enlarged 5×, every one of those
    frames reads "Saturday, 18 September 2027", where the same frames of the old sheet read "11 September";
  - nothing is doubled or cut off, and the close holds the names and the wedding date.
- No file in `films/12-kasavu-and-cross/` contains "11 September". No rendered film, frame folder or `films-next/` copy
  of D12 exists in the repository, so no frame or film file shows the old date.

### Check
- `render-design.cjs designs/12-kasavu-and-cross` (with PDFs): **0 problems, 0 warnings**.
- `make-film.cjs … --contact-only`: 34.43 s, `"warnings": []`.
- Scratch: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D12/ad/`.
  - Scripts: `dateline.cjs`, `diffbox.cjs`, `crops.cjs`, `contact-dates.cjs`.
  - Views: `look-date.png`, `look-contact-dates.png`.
  - The state before this round: `before/`.

### For the art director
- No slate fact looks wrong. `slate.json` and SLATE.md read 18 September 2027 in the events and in the craft text, and
  the wedding is still Saturday 16 October 2027.
- `art-direction/notes/slate-changes.md` (R2-1) still quotes the old craft text with "Saturday, 11 September 2027". It
  records a past change and is not mine to edit; the live slate is right.

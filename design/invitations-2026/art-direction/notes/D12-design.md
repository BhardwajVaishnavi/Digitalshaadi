# D12 Kasavu & Cross: designer's notes

Single: `wedding.html` (WEDDING, Holy Matrimony) and `engagement.html` (ENGAGEMENT, Manasammatham), Kerala Syrian
Christian (Syro-Malabar Catholic). Design folder `designs/12-kasavu-and-cross/`, film folder `films/12-kasavu-and-cross/`.

## 1. Plan (written before building)

### The idea in one sentence
A white letterpress card on cotton paper with a strip of the bride's kasavu laid across its foot, an off-white cloth
with one plain flat gold kara, and one hand-drawn Nasrani cross on a lotus at its head: white on white with one gold.

### Measured before planning (scratch specimen, Chromium, the three Google Fonts)
- Cormorant Upright 500 at 120 px: "Aleena with Abin" is 804 px (slate: about 805); 600 is 810 px. At 96 px,
  "Aleena & Abin" is 550 px. "With the blessings of the Lord" at 40 px is 448–452 px.
- Forum 400 at 40 px: the longest lines are "Mr. Cherian Thomas &" (≈ 350 px), "Pallathussery House, Changanassery"
  583 px, "St. Ephrem’s Church, Changanassery" 588 px, "request the honour of your presence" 596 px, "Infant Jesus
  Church, Thiruvathukkal" 568 px. Forum's figures are lining by default (`lining-nums` set anyway), its "1" carries a
  flag so "11 am" never reads "II", its "0" is narrower than its "O", and its ampersand is a classical roman "&".
- Noto Serif Malayalam at 120 px: മനസ്സമ്മതം is 645 px (400) to 670 px (600); സ്സ and മ്മ shape as stacked
  conjuncts and the anusvara ം sits on the line. The word has no chillu, so the chillu check is moot.

### Grid and margins (px on the 1080 × 1920 card)
- One centred column, 72 px from each side (x 72–1008, 936 px). The widest line is the names (804 px, x 138–942), so
  every line keeps at least 138 px of paper at the sides (P16 asks 80).
- The emblem: the cross on its lotus at y 150–240, centred on x 540 (as the slate fixes it). The blessing's line box
  starts 24 px under the lotus, at y 264.
- Line-heights: Latin text 1.3 (52 px per 40 px line), the names 1.1, the Malayalam title 1.65.
- **Group gaps.** The slate's 12 px between groups (an extra 12 px on a 52 px pitch) is too faint a separation when
  every text line is one face at one size and space is the only thing that groups them, and it leaves 38 px over and
  50 px under the names, under P16's one name-height (the names' cap height is about 76 px). I keep the slate's cross,
  blessing, sizes and line-heights and open the gaps instead, on a 13 px quarter-line module: 52 between the blessing
  and the hosts, 39 between hosts and invitation, 65 above the names, 52 under them, 26 above and below the divider,
  13 between the date and the time. Planned line boxes on the wedding card:

  | element | y (line box) |
  |---|---|
  | head slice (band off the top edge, line, cloth) | 0–64 |
  | cross on lotus | 150–240 |
  | blessing | 264–316 |
  | hosts (3 lines, with Kalarickal House, Kottayam) | 368–524 |
  | invitation (2 lines) | 563–667 |
  | names "Aleena with Abin" | 732–864 |
  | parents (3 lines, with Pallathussery House, Changanassery) | 916–1072 |
  | divider (3 px rule) | 1098–1101 |
  | date | 1127–1179 |
  | time, venue | 1192–1296 |
  | kasavu at the foot | 1659–1920 |

  The names (732–864) and the date (1127–1179) stay inside the film's poster band (y 600–1300); every line stays
  inside x 72–1008 and y 144–1700. The gaps get settled by eye (optical spacing, not arithmetic) in the render rounds.
- Manasammatham card, planned: cross 150–240, blessing 264–316, the sandal field with the title and the families'
  line from about y 356 to 716, the invitation, the names at 96 px near y 840–945, divider, date, the two time lines
  and the church, ending near y 1235; the kasavu at the foot as on the wedding card.

### Stroke family (one hand, one gold)
- **The drawn line**: the cross and its lotus are one continuous 4 px line in zari gold #b8913a, round caps and joins.
  It is the only organic line art, so it alone takes Craft's `ink` edge filter (scale ≤ 1.0), plus the shared grain.
- **Rules**: 3 px. The kara's two zari lines (3 px) and the divider (3 px × 120 px) are geometry: grain only, never
  the ink filter, never a gradient.
- **The band**: the kara itself, a flat 44 px zari band #b8913a with 4% grain.
- **The cloth's edge**: a 0.5 px shadow along the cloth's straight edge, the only depth on the card.
- No other weights: no hairlines, no outlines, no frames.

### Motif vocabulary and how it is drawn (`assets/kasavu.js`, namespace `KC`, loaded by both cards)
Three things only: the kasavu, the cross on the lotus, the divider. No doves, bells, lilies, rings, rays or glow.
- `KC.paper(seed)`: the sheet, #f4efe2, with a cotton-paper tooth at about 1.5% contrast (felt, not seen), clipped to
  the sheet so the film's layer export does not repeat it.
- `KC.kasavu(...)`: the cloth drawn once, in its own coordinates (0 = the top of the kara band), and placed twice by
  translation only, never mirrored: at the foot the cloth #efe8d8 runs from y 1659 to the bottom edge with the kara near
  its lower edge (band y 1838–1882, lines y 1827–1830 and 1890–1893); on the wedding card the same drawing, moved up by
  1842 px and cut at y 64, gives the head slice (band running off the top edge at y 0–40, line at 48–51, cloth to 64).
  The cloth carries a handloom weave (warp and weft threads and a few seeded slub threads) at 3% contrast or less,
  continuing faintly across the zari, so it reads woven rather than printed. The kara is plain: no lozenges, butis,
  temple teeth or sheen. Straight woven edges (no ink filter), a 0.5 px shadow at the cloth's edge.
- `KC.emblem(...)`: the Nasrani cross on a five-petal lotus as one closed, continuous 4 px line. It is built as the
  outline of one shape (a union of the cross's slightly flaring arms, three trefoil buds at the top and side ends, and
  five lens-shaped lotus petals, the centre petal rising into the foot of the cross), traced once as a single path that
  starts and ends at the foot of the lotus, the end running about 4 px past the start with a slight offset, as a pen's
  would. 90 px tall (outer edge to outer edge), about 60 px across the arms and 66 px across the lotus.
- `KC.divider()`: the one gold divider, a 3 px × 120 px rule with grain, set inside the text layer
  (`data-role="divider"`) so the film draws it outward and the site art drops it.
- Every random choice is `Craft.rng(seed)`; every layer gets its own id prefix.

### Type scale (three families, one ladder: 120 / 96 / 40)
| role | family | size | line-height | tracking | card |
|---|---|---|---|---|---|
| names "Aleena with Abin" | Cormorant Upright 600 (or 500, decided by eye) | 120 px | 1.1 | 0 | wedding |
| title മനസ്സമ്മതം | Noto Serif Malayalam (weight by eye), `lang="ml"` | 120 px | 1.65 | never | engagement |
| names "Aleena & Abin" | Cormorant Upright, its own italic-form ampersand | 96 px | 1.1 | 0 | engagement |
| blessing "With the blessings of the Lord" | Cormorant Upright 600 | 40 px | 1.3 | 0 | both |
| hosts, house names, invitation, parents | Forum 400 | 40 px | 1.3 | 0 | both |
| date, time, venue, "Manasammatham to follow" | Forum 400, `lining-nums` | 40 px | 1.3 | 0 | both |

No capitals lines and no small caps (the slate has no SC cut), so nothing is tracked. Real apostrophe in
"St. Ephrem’s"; Forum's "&" in the parents' lines; the dates as the slate writes them. English only on the wedding card;
the one Malayalam line is the slate's, verbatim, on the engagement.

### Colour on each card
- Wedding: paper #f4efe2 (ground, about 80%), ink #3b3326 for every word (10.8:1), zari gold #b8913a for the kara,
  its lines, the cross and lotus and the divider only (never text), cloth #efe8d8 and its shadow tone #e6decb. Four
  colours plus the cloth tint; nothing is a gradient.
- Manasammatham: the same, plus sandal #e9d5c3 as one flat, square-cornered field behind the title and the families'
  line (opaque, printed as a second plate: not a translucent or rounded box). The deeper gold #8e6a2e is held in reserve
  for the Malayalam title only if it reads better than ink at 120 px (it is 3.4:1 on sandal, 4.3:1 on paper); ink is
  the default.

### How the engagement card varies the wedding card
Same column, same cross, same blessing, same kasavu at the foot, same type system and divider. It changes one
variable deliberately: the warm sandal field (the colour of a betrothal sari) carrying a Malayalam title as the hero,
where the wedding card carries the couple's names. It drops the head slice (the kasavu at the foot only), names the
two families by their houses instead of four parents, sets the names smaller (96 px, "&"), and has ten lines against
the wedding's thirteen, so it is lighter and quicker to read and stands alone months before the wedding card.

### The film block (from the slate)
`preset` bilawal-chimes, `tonic` D, `seed` 127, `transition` fade, `arch` null, `particles` none on open, engagement,
wedding and close, `parallax` 0 (a textile and a drawn emblem), `vignette` 0, `shimmer` 0, `grain` 0.015, `paper`
#f4efe2, `gold` #b8913a. Default order: open (the wedding card as poster) → engagement → wedding → close.
Layers: `#bg` (paper, depth 0), `#kasavu` (cloth and kara, depth 1), `#emblem` (cross on lotus, depth 1), and on the
engagement `#field` (sandal, depth 0) under the text. `data-group`: 1 blessing, 2 hosts and invitation, 3 names, title
and parents, 4 divider, date, time, note, venue. The engine item (window light with mullion shadows over the kasavu) is
a central decision; the kasavu is kept in its own layer so a light pass can be masked to it later.

### Risks I will watch
1. The kara stays a plain flat band with grain: no motif, no gradient, no lighter top edge (S8), no sheen.
2. The cross reads as the Nasrani cross (budded three-lobed ends, standing on a lotus), never a Latin cross with rays;
   no dove. At 4 px on a 90 px emblem the lobes' counters are small: check at 300% that they stay open and the line
   never ends in a blob; check the ink filter makes no stair-steps on the straight arm edges.
3. White on white can look empty or washed out: ink at full strength, check the greyscale copy and the phone render.
4. The head slice and the foot strip are one drawing translated, never mirrored; the weave stays ≤ 3% so it neither
   moirés on a phone nor boils in the film (S7).
5. Thirteen lines on the wedding card: the names on one line, venue and town on one line, house names never dropped.
6. The empty paper between the details and the cloth must read as calm ground, not as a missing block; balance by eye.
7. The divider's 16 px clearances are measured from line boxes; set it optically so the space over and under it looks
   equal.
8. Malayalam: shaping of സ്സ and മ്മ and the anusvara at 300%, `lang="ml"`, no tracking, line-height 1.65.
9. The sandal field must look printed and intentional, not like a text box (A19); judge it in the full card and in the
   text-free art.
10. Canva: Forum is outside the approved list (fallback EB Garamond); Cormorant Upright and Noto Serif Malayalam need the
    menu check. Thin Forum strokes must survive the phone render.
11. Culture: the parish custom (betrothal in the bride's parish, wedding in the groom's) and the Orthodox, Jacobite and
    Marthoma variants (risk 7 and 8 of the slate) are for the family to confirm; the cross may be swapped for a plain
    Latin cross on request.

## 2. What was built

- `assets/kasavu.js` (window.KC), loaded by both cards: `KC.paper` (the sheet #f4efe2 with a cotton tooth, fibre and
  faint mottle, clipped to the sheet so the film's layer export never repeats it), `KC.field` (a flat plate carrying the
  paper's own tooth), `KC.kasavu` (the cloth in its own coordinates, placed by translation and cut by a clip),
  `KC.emblem` (the cross on the lotus) and `KC.divider` (3 × 120 px zari rule). One grain for every piece of zari
  (`KC.GRAIN` 0.04: the kara, its lines, the cross, the divider); the ink edge filter (scale 0.7) on the drawn line only.
- The cross on the lotus was constructed, then frozen as path data in `kasavu.js` (the construction script stayed in
  scratch). First attempt: the outline of one united shape (cross + five lens petals) traced as a single loop; it read
  as an anchor, then as a bowl with spikes, at every proportion tried. Second approach, kept: the cross and the five
  petals are separate outlines laid back to front (outer petals, inner petals, cross, front petal) with the hidden part
  of each outline removed, so the line reads as a pen drawing of overlapping petals and the cross stands *in* the lotus
  (its stem passes behind the front petal). The outer petals have a flat lower side and a full upper side, so the lotus
  opens like a cup instead of sagging like a boat. The front petal is drawn as one loop from the lotus foot and the pen
  runs 2.2 px on past its start there (a retraced overlap and an overlap on the petal's side were tried and read as
  glitches). 90 px tall, 66 px across the lotus, 56 px across the arms. Checked at 1×, 3× and 4×.
- `wedding.html` (WEDDING, 13 lines), `engagement.html` (ENGAGEMENT, 10 lines in 9 elements), `design.json`.

## 3. Render rounds

Every round: `render-design.cjs` with 0 problems and 0 warnings; I looked at `sheet.png` and `sheet-phone.png`, then at
crops (1:1, 2:1, 3:1) of what had changed. Text ink bounds were measured per line in scratch (`inkbounds.cjs`).

- **Round 1.** Looked also at the text-free art, greyscale copies, 3× crops of the cross, head slice, cloth edge, kara,
  names, small lines and the Malayalam title. Found: the weave darkened the cloth (mean #ece5d5 against #efe8d8, sd
  2%); fixed by shading each thread a little darker or a little lighter (cloth mean #eee7d7, sd 1.2%, the paper sd 1.5%).
  The text block sat high (the venue ended at y 1296, 363 px above the cloth, against 86 px of paper above the cross);
  fixed by opening the group gaps (ink to ink now 79 / 69 / 101 / 103 / 45 / 51 / 37). The sandal plate held its text
  unevenly (84 px over the title, 45 px under the families' line).
- **Round 2.** The Malayalam title in ink, in #8e6a2e at 500 and at 600 compared side by side: #8e6a2e at 500 chosen
  (the event word as the one accent with one job; the palette note allows it for one display word of 48 px or more;
  3.4:1 on sandal). The plate moved to y 376–737 so the title and the families' line sit 64 px from each edge.
- **Round 3.** More air round "Aleena & Abin" (74 px over, 64 px to the divider, 131 px to the date); the divider set
  optically midway between the names' baseline and the date's cap height. The engagement's site text zone moved below
  the plate.
- **Round 4.** One gold grain for all zari (it had been 0.04 / 0.06 / 0.05). On the wedding card "with" set at 72 px
  between the 120 px names (Aleena and Abin now read as the names, and the card gets its third size); the word spaces
  stay at the 120 px size (with 72 px spaces the "h" touches the "A"). Final run with the PDFs: 0 problems, 0 warnings.

Final positions (ink, wedding): cross 150–240, blessing 274–313, hosts 392–531, invitation 600–687, names 788–876
(x 175–903), parents 979–1118, divider 1163–1165, date 1216–1251, time and venue 1288–1375, cloth from 1659.
Engagement: blessing 274–313, plate 376–737, title 440–547, families 595–682, invitation 800–835, names 909–979,
divider 1043–1045, date 1110–1145, time 1182–1260, venue 1312–1346. k-means (6 clusters, 64 × 64): wedding paper 69%,
cloth 15%, gold 5%; engagement paper 60%, sandal 21%, cloth 14%, gold 5%.

## 4. Where the cards depart from the slate, and why

1. Group gaps opened (P16): the names' box starts at y 771 (slate: about 612) and the date ends at 1257 (slate: about
   999); the divider has 39 px of line box above and below (about 50 px optically) instead of 16.
2. "with" at 72 px inside the 120 px names line (P11, P12); the line is 728 px wide, not about 805.
3. The Manasammatham title in #8e6a2e, not ink (allowed by the palette note).
4. The sandal "field" is one flat, square, full-bleed plate behind the title and the families' line.
5. "Holy Qurbana at 10.30 am / Manasammatham to follow" is one `time` element with a line break (two lines, as the
   slate says); the title is `data-group` 2 so the engagement arrives top to bottom in the film.

## 5. Film contact sheet

`make-film.cjs … --contact-only`: 43 s at 72 bpm (open 3 bars, engagement 3, wedding 4, close 2), warnings: none.
Frame 0 is the wedding poster with "Aleena with Abin" and "Saturday, 16 October 2027". The art layers export cleanly
(kasavu 17% of the frame: head slice and foot only; cross 0.1%; sandal plate 18.8%; no paper noise in any of them).
Text arrives by group: the blessing, then hosts and invitation (on the engagement the title and families' line first),
then names and parents, then the divider drawing outward with the date, time and venue. Nothing is cut off or doubled.
The close holds the names and the date. The window-light pass over the kasavu (slate engine work) is a central decision;
the kasavu has its own layer for it.

## 6. Self-review (brief §2), wedding (W) and Manasammatham (E)

**A1–A25 (any "yes" is a must-fix): no failures.**
- A1 one-hue ramp: pass W/E. Flat paper (69% / 60%), flat cloth, flat zari, flat sandal; no smooth mid-tones. The
  palette is deliberately warm-neutral (white on white with one gold); gold and ink are separate flat inks.
- A2 impossible light: pass W/E (no glow, halo, vignette or sheen; film vignette 0, shimmer 0).
- A3 gradient metal: pass W/E (zari #b8913a flat with 4% grain; no gradient, no lighter top edge).
- A4 AI palettes: pass W/E. Note: sandal #e9d5c3 is close to the AI flatlay's parchment #EAD6C2, but without that set's
  #D5B690 gold and maroon, and only on the engagement's plate.
- A5 near-repeats: pass W/E. Nothing repeats; the head slice is the same cloth translated (same weft noise and slubs in
  cloth coordinates), not a second drawing; the slubs are random by nature, not a drifting repeat.
- A6 broken geometry: pass W/E. Every line of the emblem closes or ends on another line; no blobs; the one overlap at
  the lotus foot is the deliberate pen join (checked at 300%).
- A7 mush at zoom: pass W/E (the buds' counters stay open at 300%; the weave reads as threads).
- A8 inconsistent hand: pass W/E (4 px drawn line, 3 px rules, one gold grain; the ink filter on the drawn line only).
- A9 structural nonsense: pass W/E (the cross stands in the lotus; the cloth lies flat across the card).
- A10 motif soup: pass W/E (kasavu, cross on lotus, divider; nothing in the text zone).
- A11 figures: pass W/E. A12 mash-up: pass W/E (both motifs are Kerala Syrian Christian). A13 Western stand-ins:
  pass W/E (no doves, lilies, rings, bells). A14 pseudo-text: pass W/E (the Malayalam is live text).
- A15 background blank: pass W/E (no arch, no four-sided ornament).
- A16 wrong facts: pass W/E (16 October 2027 and 18 September 2027 are Saturdays, computed; "at 11 am", "at 10.30 am";
  no numeric dates, no "onwards"). The Manasammatham's date is 18 September 2027 by the art director's ruling AD1 of
  7 December 2026 (`D12-fixes.md`); the card was built with 11 September 2027.
- A17 boilerplate: pass W/E. A18 template furniture: pass W/E.
- A19 type effects: pass W/E (no shadow, outline or glow; the sandal plate is opaque, square, full-bleed and carries the
  paper's tooth: a printed plate, not a translucent rounded box).
- A20 type sprawl: pass W/E (three families; W 120/72/40, E 120/96/40; Cormorant Upright is the calligraphic upright
  brief §4.1 names for Christian names and verse, used for the names and the one invocation line, not a script).
- A21 upscale artefacts: pass W/E (all vector). A22 material: pass W/E (one paper tooth, 1.5%; one zari grain, 4%; the
  cloth's weave is the cloth's own, at most 3% per thread). A23 flatlay: pass W/E.
- A24 one image, many functions: pass (the engagement changes one deliberate variable: the sandal plate with the
  Malayalam title as hero; also no head slice, families by house, names at 96 px).
- A25 film tells: pass at contact-sheet level (one transition, fade; no particles; parallax 0; held last frame).

**P1–P25 (any "no" is a should-fix; (must) items must pass): two borderline items, both from the slate.**
- P1 one idea: yes W/E (a letterpress card with the bride's kasavu at its foot and one drawn Nasrani cross).
- P2 empty paper: yes W/E (paper 69% / 60%; W text zone 76 × 60%, E 76 × 45% below the plate).
- P3 flat-ink economy: yes W (paper, ink, zari, the cloth tint). E at the limit: paper, ink, zari, sandal, deep gold and
  the cloth tint; the deep gold has one job (the event word), the cloth tint belongs to the textile drawing.
- P4 honest grounds: yes W/E (#f4efe2; ink #3b3326, never black).
- P5 construction logic: yes W/E (the kasavu drawn once and translated; the emblem symmetric by construction, its one
  asymmetry the pen join at the foot).
- P6 one hand: yes W/E. P7 consistent imperfection: yes W/E (ink filter 0.7 on the drawn line, the pen join, slubs; all
  seeded). P8 named tradition: yes W/E (the St Thomas cross with budded arms on a lotus; the kasavu with a plain kara).
- P9 museum art: not used (credits []).
- P10 restrained metal: yes W/E with a note: no foil; flat printed zari on the kara, the cross and the divider, never on
  text; the divider and the kara lines are the slate's 3 px (P10 asks 5 px of foil rules); they read in the phone render.
- P11 hierarchy: yes W/E (W 120/72/40, E 120/96/40, hero to body 3:1; built from size and space).
- P12 typographic detail: yes W/E (lining figures, a curly apostrophe in St. Ephrem’s, Forum's classical "&",
  Cormorant's "&", the connective smaller; no small caps used, so none faked).
- P13 date as one unit: yes W/E.
- P14 scripts (must): yes E (Noto Serif Malayalam, `lang="ml"`, no letter-spacing, line-height 1.65; at 300% the
  stacked സ്സ, the മ്മ ligature and the anusvara ം are correct; the word has no chillu). W has no Indic text.
- P15 bilingual balance: yes E (the Malayalam word is the card's hero, 120 px, in its accent). W is English by the slate.
- P16 air round the names: yes W (101 px over, 103 px under; cap height about 76); E yes, narrowly (74 px over, 64 px
  to the divider, 131 px to the date; cap height about 60). Side margins: nearest text 175 px (W), 217 px (E).
- P17 cultural precision (must): yes W/E (the invocation once, top centre; Mr./Mrs. throughout; Holy Matrimony, Holy
  Qurbana and Manasammatham as the community writes them; the house names kept).
- P18 specificity: yes W/E (Nasrani cross, kasavu, house names, the two parishes).
- P19 practical completeness: W borderline: thirteen lines (the slate's) against about twelve; all lines are at most
  35 characters. E yes (ten lines).
- P20 suite logic: yes. P21 phone legibility (must): yes W/E (every line 40 px; worst body contrast 10.4:1; the title
  3.4:1 as large text; the families' line 8.5:1 on sandal; the phone renders and greyscale copies read).
- P22 text-free art: yes W/E (E's art keeps an empty sandal plate; the site text zone is set below it).
- P23 Canva-safe: yes W/E (live text with roles, three families, no tracking); Forum needs the Canva menu check
  (fallback EB Garamond), as do Cormorant Upright and Noto Serif Malayalam.
- P24 print-ready: yes W/E (vector; the zari is one flat colour that could be one gold plate or foil).
- P25 first and last frame: yes at contact-sheet level (frame 0 the poster; a held close; one transition type).

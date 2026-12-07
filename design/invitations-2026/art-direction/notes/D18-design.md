# D18 Godhuli Bela: designer's notes

A single: `wedding.html` and `save-the-date.html` for Marwari and Rajasthani Vaishnav Hindu families. Slate entry D18
(cd-b-12, brief AD12). Folder `designs/18-godhuli-bela/`, film folders `films/18-godhuli-bela/` and
`films/18-godhuli-bela-save-the-date/`.

## 1. Plan (written before building)

### The idea in one sentence

The cows come home at dusk: a frieze of whole gold-leaf and silver cows, cropped from the Met's late-18th-century
"Pichhwai for the Festival of Cows" (CC0), walks across the foot of a deep pichhwai-indigo card, under the painting's
own vine border and twelve quiet lines of type that end on the evening pheras time.

### The two museum crops (measured and prepared before this plan)

Source: `research/museum/met/65576.jpg`, 3893 × 3749 px. One levels move on every painting pixel, nothing else:
R × 1.032 − 8, G × 0.968 + 8, B × 0.763 + 40.5. Gold lands near #c99f62, silver near #8f959f (checked at 100%: they
still read as gold and silver leaf).

**Herd frieze** (`assets/herd-met-65576.webp`, 1840 × 745 px, RGBA, shown at 0.587×: 1080 × 437 px).

- Columns x 1000–2840 (the slate's 1840 px). Rows 2079–2824.
  - The top is set by the highest whole cow kept (the silver cow's head at y 2082, 3 px margin), so the frieze is
    745 px of source, not the slate's ~726.
- Cows were segmented by a leaf threshold (gaussian luminance > 68), split where two touched, and chosen by eye.
  - **Kept (whole):** about two dozen cows and calves (21 labelled pieces, two of them pairs or trios standing
    together), plus the rosette row at the foot.
  - **Removed, row above:** 10 animals of the row above the crop.
  - **Removed, cut by an edge:** 9 animals cut by the crop's left or right edge.
- **Top contour.** A ball of radius 40 master px is rolled along the tops of the kept cows, 3 px out.
  - It hugs every back and head and spans a dip between two cows with an arc, like a hand-cut line.
  - Where the regrowth had given hooves and legs of the row above to a kept cow below, I traced the back by hand
    and cut along it (four places, listed in `scratch/frieze-cfg.json`). Silver pieces above the cut go to the
    removed cow; gold pieces are star-flowers and stay ground ornament.
  - The silver cow at the top centre is shown hornless. Its forehead touches the hind leg of the cow above, and at
    100% the horn cannot be told from the leg, so the cut runs along the forehead.
- **Removed cows.**
  - A removed cow of the row above that reaches into the herd region (a hoof, a leg) is filled with ground, never
    cut out, so the contour has no straight-sided slots.
  - A cow cut by the crop's sides leaves an open bay of the card's ground, 30 px round it, so no ghost cow outline
    and no half animal appears.
- **Star-flowers** on the contour are kept or dropped whole.
- **Bottom.** The painting's own line above the mauve pond band, traced per column (y 2814–2826, 3 px above the
  band), so the rosette row stays whole and no mauve shows.
- **Fills.** 61 small fills, the largest 500 master px.
  - Each fill is the median of a ring of levelled ground 3–14 px beside it, plus grain matched to a clear patch of
    the painting's ground (high-pass std 2.8 / 2.5 / 2.2 levels at source).
  - The 1 px soft edge of the mask is backed with the local ground colour, so nothing outside the mask bleeds into
    it.
  - Seams checked at 2–5× source.

**Vine border** (`assets/vine-met-65576.webp`, 2160 × 187 px, RGBA, shown 1080 × 94 px; wedding only).

- Columns x 600–3250 (the slate's 2650 px, 0.4075×).
- The two gold rules waver ±6 px, so the slate's straight 260–497 crop would show part of the rosette border above
  the upper rule in the middle and up to 10 px of dark gap under the lower rule at the ends. Instead:
  - **Top:** y 270, just below the upper rule's highest top edge (95th percentile 269), so the upper rule always bleeds
    off the card's top edge (2–5 px of gold at card scale).
  - **Bottom:** the lower rule's own bottom edge, traced per column (y 487–499); below it the strip is transparent and
    the card's ground meets the gold rule directly.
- Flowers, leaves and rules only: no figure, checked at 100%.

### Grid and margins (px on the 1080 × 1920 card)

- **Text column:** x 72–1008, centred on x 540; every line is centred.
  - The longest line, the parents line at 663 px, runs x 208–872, so the working side margin is over 200 px.
  - The 72 px column edge is the film's safe area, not a target.
- **Wedding, vertical.**
  - Vine border y 0–94.
  - Text from the invocation's top at 185 to the rule at 1252–1255.
  - Herd from y 1489: its highest point is the silver head at about 1490, and most of its top edge lies at 1500–1560.
  - The herd bleeds 6 px past the bottom edge, so the rosette row is cut by the card's edge as by a trim.
  - Air: 91 px between the border and the invocation, about 235 px between the rule and the herd. The heavy art
    gets the larger margin, the evening sky between the words and the cows.
- **Wedding, baselines.** Positions are set by baseline (the CSS top follows from each line-height):
  - Invocation 222.
  - शुभ विवाह 354.
  - Hosts 470, then invite 524 and 578.
  - Names 738, parents 822.
  - Date 930, then time 990 and 1050.
  - Venue 1128, address 1182.
  - Rule top 1252.
- **Wedding, spacing.**
  - Inside a block the pitch is 54 px (40 px lines) or 60 px (44 px lines).
  - Between blocks the ink-to-ink gap is 60–66 px.
  - A smaller break (78 px pitch) separates the time block from the venue block.
- **Save-the-date, vertical.**
  - No border.
  - Text from the title's top at about 300 to "Invitation to follow" at about 1101.
  - Herd at y 1319–1756 (centre-low, as the slate places it). Its bottom is the painting's own line, with 164 px of
    ground below it.
- **Save-the-date, baselines.**
  - Title 374, "Save the Date" 470.
  - Names 712.
  - "Sunday" 852, "23 May 2027" 952.
  - "Bikaner, Rajasthan" 1046, "Invitation to follow" 1100.
- **Film safe areas.** On both cards the names and date sit inside y 600–1300, and essential text inside x 72–1008
  and y 144–1700.

### Stroke family

- **The one drawn stroke:** a 3 px flat gold #c99b4f rule, 360 px long, with square ends and no foil or gradient.
- **The painting's strokes:** its own gold rules in the border (about 5.5 px at card scale) and the painted outlines
  of the cows.
- The drawn rule is deliberately lighter than the painting's rules: it is a typographic divider, not a frame.
- No other line is drawn. There is no ink filter (it would stair-step a straight rule) and no outline round the
  text.

### Motif vocabulary and the shared script

The motifs are the painter's, never redrawn:

- gold-leaf and silver-leaf cows and calves, with their bead collars;
- the six-petalled gold star-flowers that scatter the ground;
- the rosette row at the herd's foot;
- the vine scroll (open roses and leaves on a dark ground) between two gold rules.

What I draw: the flat indigo ground with its grain, and the one rule.

`assets/godhuli.js` (namespace `GB`, deterministic, no `Math.random`) is called by both cards:

- `GB.ground(svg, {seed})` fills the `#bg` layer.
  - #1f2a44 with a fine grain: a seeded `feTurbulence` filter added and subtracted around the ground colour.
  - Its strength is matched to the painting's own ground at card scale (high-pass std about 2 levels; the slate's
    "2% grain").
  - The grain therefore continues without a seam into the herd's ground.
- `GB.plate(el, {src, top, width})` places a museum crop as an `<img>` inside its own `.layer`.
  - It is used for the herd on both cards and for the vine border on the wedding.
  - It sets `decoding="sync"` and resolves `window.ready` only when every image has decoded.
- `GB.rule(el)` draws the divider: a 360 × 3 px flat gold bar centred in its `.tx` element (role `divider`).
- `GB.ready()` returns the promise the page assigns to `window.ready`.

### Type scale

Two families, Google Fonts, `display=block`:

- **Gilda Display 400** for the names only.
- **Vesper Libre 400 and 500** for everything else, Devanagari and Latin, figures included.

One ladder of four sizes: 120 / 88 / 44 / 40 px. General settings:

- Lining figures are requested everywhere (`font-variant-numeric: lining-nums`). Vesper Libre has one figure style:
  figures stand 86% of cap height, and 3, 4, 5, 7 and 9 dip about 5% below the baseline.
- Latin lines are not tracked.
- Devanagari is never tracked, has line-height 1.55, and carries its own `lang`.

| Card | Role (group) | Text | Face, size | Line-height | Colour |
|---|---|---|---|---|---|
| W | invocation (1) | ॥ श्री गणेशाय नमः ॥ (`lang="sa"`) | Vesper Libre 400, 44 | 68 (1.55) | gold #c99b4f |
| W | title (1, override) | शुभ विवाह (`lang="hi"`), 331 px wide | Vesper Libre 500, 88 | 136 (1.55) | #f0e4c7 |
| W | hosts (2) | Smt. Sarita & Shri Pawan Rathi | Vesper Libre 400, 40 | 54 | #e8e1d0 |
| W | invite (2) | request the honour of your presence / at the wedding of their daughter | Vesper Libre 400, 40 | 54 | #e8e1d0 |
| W | names (3) | Megha & Ankit, 822 px wide | Gilda Display 400, 120 | 140 | #f0e4c7 |
| W | parents (3) | son of Smt. Manju & Shri Suresh Daga | Vesper Libre 400, 40 | 54 | #e8e1d0 |
| W | date (4) | Sunday, 23 May 2027 | Vesper Libre 400, 44 | 60 | #f0e4c7 |
| W | time (4) | Pheras at godhuli, 7:15 pm / Dinner to follow | Vesper Libre 400, 44 | 60 | #f0e4c7 |
| W | venue (4) | Ratan Bagh Haveli, Jaipur Road | Vesper Libre 400, 40 | 54 | #f0e4c7 |
| W | address (4) | Bikaner, Rajasthan | Vesper Libre 400, 40 | 54 | #f0e4c7 |
| W | divider (4) | the 360 × 3 px rule | — | — | gold #c99b4f |
| S | title (1, override) | शुभ विवाह की तिथि (`lang="hi"`) | Vesper Libre 500, 88 | 136 (1.55) | #f0e4c7 |
| S | subtitle (1) | Save the Date | Vesper Libre 400, 40 | 54 | ochre #b58a55 |
| S | names (3) | Megha & Ankit | Gilda Display 400, 120 | 140 | #f0e4c7 |
| S | day (4) | Sunday | Vesper Libre 400, 44 | 60 | #f0e4c7 |
| S | date (4) | 23 May 2027, 499 px wide | Vesper Libre 400, 88 | 110 | #f0e4c7 |
| S | venue (4) | Bikaner, Rajasthan | Vesper Libre 400, 40 | 54 | #f0e4c7 |
| S | note (4) | Invitation to follow | Vesper Libre 400, 40 | 54 | #e8e1d0 |

- **Measured widths** (Chromium, the fonts loaded) agree with the slate: names 821.8 px, शुभ विवाह 319.5 px at 400
  and 331.4 px at 500, शुभ विवाह की तिथि 603.8 px at 400, "23 May 2027" 498.5 px. The Devanagari titles take 500 so
  the headline holds its own beside the 120 px names; I will judge it in the first round against 400.
- **Groups.** The Devanagari titles are put in group 1 so the film reads top to bottom: the blessing and the
  headline, then the hosts, then the couple.
- **Wording.** The slate's wording is used verbatim. "Dinner to follow" stacks under the pheras time as the slate
  asks. Twelve lines on the wedding card, seven on the save-the-date.

### Colour use

- **Wedding.** Pichhwai indigo #1f2a44 ground.
  - Cow-white #f0e4c7 (11.3:1) for the headline, names, date, times, venue and city.
  - The cooler #e8e1d0 (10.9:1) for the hosts, request and parents.
  - Gold #c99b4f (5.6:1) for the invocation and the rule only.
  - The painting brings its own gold leaf, silver leaf and the few vermilion and green accents inside the flowers.
    Silver #8e9095 sets no type.
  - Four inks of type and rule, plus the painting.
- **Save-the-date.** The same ground and the same two creams. Godhuli ochre #b58a55 (4.6:1) for "Save the Date" alone.
  No gold type and no rule: the herd is the only gold.
- **Web site.** `site` palettes:
  - Wedding: ink #f0e4c7, soft #e8e1d0, accent #c99b4f, accent2 silver #8e9095 (the photo placeholder in the
    painting's own silver).
  - Save-the-date: accent #b58a55, the rest the same.

### How the save-the-date varies the wedding card

It is the same sheet, with the evening reduced to the promise:

- no vine border, no invocation, no rule and no families;
- शुभ विवाह की तिथि with "Save the Date" under it in ochre;
- the names at the same 120 px;
- the date made large: "Sunday" at 44 over "23 May 2027" at 88;
- the city and "Invitation to follow";
- the herd lifted off the foot to centre-low (y 1319–1756), so it reads as the painting's band walking across the
  middle of the card rather than the ground the text stands on.

The same type, inks and herd crop make the two a pair. The save-the-date is quieter and emptier, with more ground
above (300 px) and a strip of ground below the herd.

### The film block (from the slate)

The film block, from the slate:

```json
"film": { "preset": "pahadi-bansuri", "tonic": "A", "seed": 131, "transition": "fade", "arch": null,
          "particles": { "open": "none", "wedding": "none", "save-the-date": "none", "close": "none" },
          "parallax": 0, "vignette": 0, "shimmer": 0, "grain": 0.02, "paper": "#1f2a44", "gold": "#c99b4f" }
```

- **Layers:**
  - `#bg`: the ground and grain, depth 0.
  - `#vine`: the border, depth 1, wedding only.
  - `#herd`: depth 1.
- **What moves.** The herd is one layer, complete at frame 0 and still (parallax 0, no particles). The Devanagari
  headline and the names ink in, and the details fade up in group order.
- **Poster.** Names and date are on the open poster from frame 0.
- **Films.**
  - The main film is open → wedding → close.
  - The save-the-date has its own cut (`--cut save-the-date`).
- **Not mine.** Engine work (a low band of evening light across the gold leaf) is a central decision; I add no hook
  layers for it.

### Risks I will watch

1. **Figures.** No figure part may enter a crop. The herders and gopis lie outside x 1000–2840 above y 2079, and the
   border is flowers only. Check at 100% once the cards are built.
2. **Provenance.** Wording in credits and notes: "India, Deccan, Aurangabad (?)", never Nathdwara or Rajasthani.
3. **A temple cloth, cut.** A pichhwai is a temple hanging; cutting it is for the culture review to accept.
4. **The pheras time.** 7:15 pm is a draft muhurat from the slate; the family's pandit confirms it.
5. **Vesper Libre's figures.** They dip below the baseline (3, 4, 5, 7, 9). Check "23 May 2027" at 88 px and the
   time line at 300%, and never switch face for the figures.
6. **Twelve lines** on the wedding card: no line may be added. A grandparents' line would replace the second request
   line.
7. **The month.** 23 May 2027 falls in Jyeshtha; for the family's pandit.
8. **The herd's top contour.** Look at every hand cut at card scale and 2× for stubs, slots and faint rims:
   - the hornless silver head;
   - the calf at the top-left, standing above the left bay;
   - the hooves cut from four backs.
   If the calf reads as a sticker floating in the air above the text, remove it whole.
9. **Seam between ground and painting.** The painting's levelled ground at card scale (median #1c2944) and the card's
   #1f2a44 with grain must meet without a visible edge or halo. Check at 2× along the herd's top.
10. **Phone legibility.** 40 px #e8e1d0 lines on indigo; the 3 px rule must still read as a line on a phone.
11. **Weight balance.** The empty band (about 235 px) between the rule and the herd must read as sky, not as a gap.
    If it reads as a gap, lower the text block rather than enlarging anything.
12. **Format and sources.**
    - The crops are WebP with alpha: PNG at source resolution would be 3.5 MB, and JPEG has no alpha.
    - Both crops are credited in `design.json`.
    - Canva: Vesper Libre's availability is unconfirmed; the fallback is Tiro Devanagari Hindi.
13. **Slate facts that measure differently, used as given and reported in the handover:**
    - the frieze is 745 px of source, not ~726;
    - the bottom of the frieze is a per-column line, not a straight 2826;
    - the border crop is y 270 to the traced lower rule, not 260–497;
    - the ground's #262324 is the bottom rows only (the crop's median is #282323);
    - the parents line is 36 characters.

## 2. Build and look rounds

Each round: `render-design.cjs`, then out/sheet.png and out/sheet-phone.png once, then zoomed crops (1:1 of every
text line, 2–3× of the Devanagari and the figures, 1:1 and 2× of the herd's contour and foot), with ink rows and gaps
measured from `full.png` minus `art.png`. Scratch scripts and crops: `scratch/work/D18/` (scripts/crops.py,
inkrows.py, inkgaps.py, groundstat.py, rowprof.py; r1/, r2/, r3/, film/). The master image is the catalog's download
of met:65576 in the scratch research folder (the plan's `research/museum/met/65576.jpg` is its catalog name).

**Round 1.** 0 problems, 6 warnings.

- The warnings are overlapping text boxes: hosts and invite, date and time, venue and address; on the save-the-date,
  day and date, date and venue, venue and note.
  - Vesper Libre's content box is 1.9 em tall (Devanagari-ready vertical metrics), so any two lines at a 54 or 60 px
    pitch overlap as boxes.
  - The ink never touches: the tightest ink gaps are 15–17 px.
  - Kept, as D17 and D19 keep theirs.
- **Grain.** The k = 0.12 guess holds.
  - High-pass std (σ 3, card scale): the card's ground 2.04 against the painting's ground inside the herd 2.05–2.06.
  - Means: (31, 42, 68) against (29.8, 41.6, 67.8) on the wedding and (30.6, 41.9, 68.0) on the save-the-date.
  - No seam along the herd's top at 2×.
- **Devanagari at 3×.**
  - श्री, गणेशाय, शुभ, विवाह, की and तिथि are shaped correctly.
  - The visarga is U+0903 and the dandas are U+0965.
- **Found.**
  1. The invocation's closing gap. Visarga to ॥ is 25 px of ink against 21 px for ॥ to श्री, and the visarga's two
     light dots leave an optical hole. The closing ॥ now sits in `<span class="dd">` with margin-left −6 px; the
     text is unchanged and the gaps are now 21 and 19 px.
  2. **P16 fail.** The names had 60 px of ink space above and 22 px below (to the g's descender).
  3. **The save-the-date's foot.**
     - The painter laid the mauve pond band over the printed rosettes, so the frieze's bottom line (3 px above the
       band) cut the lowest row of rosettes.
     - On the wedding card the card's edge hid this. On the save-the-date it showed as a row of half-rosettes along a
       straight line in open ground (P5).
     - The segmentation had taken the whole rosette row together with the band as one piece (#38).
  4. **The calf at the herd's top-left, above the left bay.**
     - Judged at 1:1 and 2×: it walks nose to the silver cow's rump, like the leaping calves of the painting.
     - Kept. It can be removed whole if a reviewer reads it as floating.
- **Fixes.**
  - `frieze.py` now splits #38 above the bottom line into 56 single rosettes.
    - The 55 that reach the line (within 2 px) are taken out whole and filled like the removed cows: the ring median
      plus the matched grain.
    - The herd now ends on a row of whole rosettes, and the asset's bottom edge is ground meeting ground: row medians
      across it agree within 1–2 levels.
    - New `herd-met-65576.webp`: 488,928 bytes (WebP q90, alpha 100).
  - **Wedding.**
    - The herd moved down from 1489 to 1505, so the card's edge trims the last row of rosettes through their middle
      rather than leaving an 8 px sliver of ground.
    - The names moved down 30 px.
  - **Save-the-date.** Sunday, the date, the city and the note moved down 16 px.

**Round 2.** 0 problems, the same 6 warnings.

- The names now have 90 px of ink space above and below on the wedding card.
- **Found.** The parents line sat 90 px under the names and 65 px over the date, so it read as part of the date block
  (proximity), not as the groom's parentage.
- **The herd's foot at 2×.**
  - Save-the-date: whole rosettes, no cut line, no tonal edge.
  - Wedding: the card's edge trims the rosettes like a printed sheet.
- **Fix.** The parents line moved up to 59 px of ink below the g's descender: 92 px from the names' baseline, one
  cap-height (89.5 px). It now sits 79 px above the date, and the details block followed it up 17 px.

**Round 3.** 0 problems, the same 6 warnings. Final positions:

| Card | Line | Ink, px |
|---|---|---|
| Wedding | border | 0–94 |
| Wedding | invocation | 185–226 |
| Wedding | शुभ विवाह | 279–376 |
| Wedding | hosts | 442–471 |
| Wedding | request | 496–588 |
| Wedding | names | 679–801 |
| Wedding | parents | 861–899 |
| Wedding | date | 979–1021 |
| Wedding | times | 1039–1131 |
| Wedding | venue and city | 1181–1273 |
| Wedding | rule | 1333–1335 |
| Wedding | herd | from 1505 (the silver head about 1507; most of its top edge 1515–1580) |
| Save-the-date | title | 299–396 |
| Save-the-date | Save the Date | 442–471 |
| Save-the-date | names | 623–745 |
| Save-the-date | Sunday | 836–878 |
| Save-the-date | 23 May 2027 | 907–988 |
| Save-the-date | city and note | 1034–1117 |
| Save-the-date | herd | 1319–1741 (gold), then ground to 1920 |

- About 170 px of sky lies between the rule and the herd.
- **Looked at.**
  - The sheets and the 1:1 text columns of both cards.
  - The figures at 3× and 2×: Vesper Libre's 3, 5 and 7 dip about 4 px at 88 px, a pen touch, kept as the slate asks.
  - The text-free art: calm, a complete piece.
  - Greyscale copies: every line reads, and the ochre still reads.
- No card changes were needed.

**Fixed after the first film contact sheet.** The grain filter's arithmetic composite also adds k/2 (6%) to alpha.

- When `export-layers.cjs` hid the ground to shoot each text line, the hidden filter still painted a 6% near-black
  veil, so every text image carried a dark box and every art layer the veil (the export reported `rest: true`).
- `godhuli.js` now follows the arithmetic step with `feComposite operator="in" in2="SourceGraphic"`.
- The card renders are pixel-identical (max difference 0), the text images are transparent outside their ink, and no
  rest layer is exported.

**Last.** The wedding's `site.textZone` was widened to {7, 8, 86, 64}, the clear area between the border and the herd.
The final check is 0 problems and 6 warnings (the overlapping boxes above).

## 3. Film contact sheets

**Main film** (`films/18-godhuli-bela/out/contact.png`): 31.4 s.

- Timeline: open, 3 bars; wedding, 4 bars; close, 2 bars.
- Music: pahadi-bansuri in A, 76 bpm, seed 131. Fade transitions, no particles, parallax 0. 0 warnings.
- **Frame 0:** the names and the date over the border and the herd.
- **Text arrives in data-group order.**
  - 1 s: the invocation and शुभ विवाह.
  - 2 s: the hosts and the request.
  - 3 s: the parents.
  - 4–5 s: the times, the venue, the city and the rule.
  - From 10 s the wedding scene runs groups 1 to 4 again.
  - The close keeps the names and the date, and the names ink in.
- **Art and text separate cleanly.** The first sheet showed dark boxes behind every line; fixed as above.
- **Cut off.** The open poster's 1.03 settle trims about 26 px of the border's top and 31 px of the herd's foot at
  frame 0; both are bleeds.
- **Doubled.** Frame 9.00 s, in the middle of the open-to-wedding fade, shows the herd twice.
  - The engine's fade scales the incoming frame from 1.04 to 1.0, and both scenes are the same card.
  - It lasts about half a second.
  - Engine behaviour, reported; the slate's transition is kept.

**Save-the-date cut** (`films/18-godhuli-bela-save-the-date/out/contact.png`): 15.6 s.

- Timeline: open, 2 bars; close, 2 bars. 0 warnings.
- **Frame 0:** the names and "23 May 2027".
- **Text order.**
  - 1 s: शुभ विवाह की तिथि and "Save the Date" (group 1).
  - 2–3 s: Sunday, the city and the note (group 4).
  - Then the held close.
- Art and text separate cleanly; nothing is cut off.
- The same fade zoom applies at 6.3 s; the sheet does not sample that moment.

## 4. Self-review against brief §2 (W = wedding, S = save-the-date)

| Item | W | S | Evidence; what was done about a fail |
|---|---|---|---|
| A1 One-hue ramp | pass | pass | k-means, 6 clusters on 64×64. W: #1f2a44 62%, #373d4f 12%, #50515a 10%, #6a6564 7%, #8a7660 6%, #ba9a6b 2%. S: #1f2a44 72%. One flat indigo field plus the painting's silver greys and gold ochres. |
| A2 Light paper cannot have | pass | pass | No glow, bloom or sparkle; vignette 0; the leaf has no added highlight. |
| A3 Gradient metal | pass | pass | The gold is the painting's own leaf (about #c99f62) with its craquelure; the rule is flat #c99b4f. |
| A4 Known AI palettes | pass | pass | Pichhwai indigo ground, cream and ochre inks; no pure black. |
| A5 Near-repeats | pass | pass | Nothing repeated by me. The vine and the rosettes are the painter's hand repeats, shown as painted. |
| A6 Broken geometry | pass | pass | No pattern drawn; one straight rule. |
| A7 Mush at zoom | pass | pass | Herd and border at 2× card: outlines, bead collars and craquelure crisp; nothing enlarged. |
| A8 Inconsistent hand | pass | pass | One drawn stroke, with no ink filter. |
| A9 Structural nonsense | pass | pass | Nothing hangs; the painter's scale. The top-left calf is kept (§2, round 1). |
| A10 Motif soup | pass | pass | One painting's vocabulary: cows, its flowers (star-flowers, rosettes) and its vine band. Nothing in the text zone. |
| A11 Figures and faces | pass | pass | No herder, gopi or deity in either crop (checked at 100% of source). |
| A12 Cultural mash-up | pass | pass | A cow-festival pichhwai for Vaishnav Marwari families. The provenance is the Met's: Deccan, Aurangabad (?). |
| A13 Western stand-ins | pass | pass | None. |
| A14 Pseudo-text | pass | pass | No inscription in the crops; all Devanagari is live text. |
| A15 Background blank | pass | pass | No arch, no four-sided frame. |
| A16 Wrong facts | pass | pass | 23 May 2027 is a Sunday (computed). No numeric date; "at" on the pheras time. |
| A17 Boilerplate | pass | pass | Slate wording only. |
| A18 Template furniture | pass | pass | None. |
| A19 Type effects | pass | pass | None. |
| A20 Type sprawl | pass | pass | Two families; four sizes on each card (120/88/44/40). |
| A21 Upscale and fill artefacts | pass | pass | Crops shown at 0.587× and 0.4075×. Extended only with ground sampled beside each cut, plus grain matched to the painting's ground, as the slate prescribes. No clone stamp, no sharpening. |
| A22 Material | pass | pass | One grain: high-pass 2.04 on the card against 2.05–2.06 in the painting's ground. |
| A23 Flatlay mock-up | pass | pass | None. |
| A24 One image, many functions | pass | pass | The save-the-date drops the border, invocation, families and rule, lifts the herd to centre-low and sets the date large. |
| A25 Film tells | pass, with a note | pass, with a note | No particles, no drift, one transition type, no letter-by-letter Devanagari; ends on a held frame. The engine's fade shows the herd twice for about half a second between two scenes of the same card; reported as a tool issue, not fixable from the card. |
| P1 One idea | pass | pass | The cows come home at dusk. |
| P2 Empty paper | pass | pass | Flat ground 62% (W) and 72% (S), about 80% and 85% counting the painting's own ground. The wedding's clear zone is 86% × 64%. |
| P3 Flat-ink economy | pass | pass | Ground plus cream, soft cream and one accent with one job: gold for the invocation and rule (W), ochre for "Save the Date" (S). |
| P4 Honest grounds | pass | pass | #1f2a44, the brief's indigo anchor. |
| P5 Construction logic | pass | pass | Only the two bands bleed off the card's edges. Since round 1, no motif is cut inside the card. |
| P6 One hand | pass | pass | The painter's hand plus one rule. |
| P7 Deliberate imperfection | pass | pass | The painter's own. The grain is a seeded feTurbulence (seed 131), the same in every render. |
| P8 Named tradition | pass | pass | Pichhwai of the festival of cows, by its own painter. |
| P9 Museum art used faithfully (must) | pass | pass | CC0 (isPublicDomain true), below native size, one levels move within the cloth's indigo, grain kept, no labels, both crops credited. |
| P10 Restrained metal | **no** (should-fix) | pass | No foil anywhere. The wedding's rule is 3 px against P10's 5 px floor. Kept: it is the slate's value, flat ink matched to the 40 px text's stems, and it reads on the phone render. Flagged for review; `GB.rule` takes a thickness. |
| P11 Hierarchy from size and space | pass | pass | 120/88/44/40; hero to body 3:1. The Devanagari titles at 500 are for optical balance (P15). |
| P12 Typographic detail | pass, with a note | pass, with a note | lnum requested. Vesper Libre has one figure set: 86% of cap height, with 3, 5, 7 and 9 dipping about 5%. Checked at 300% and kept as the slate asks. Good ampersands. |
| P13 Date as one unit | pass | pass | "Sunday, 23 May 2027"; on S, Sunday over the date in one family. |
| P14 Scripts set properly (must) | pass | pass | Vesper Libre, lang sa/hi, no tracking, line-height 1.55. Shaping checked at 300%: U+0903 and U+0965; the closing ॥ closed optically by 6 px without changing the text. |
| P15 Bilingual balance | pass | pass | Devanagari headline at 88 px, weight 500. |
| P16 Air around the names | pass (failed in round 1, fixed) | pass | W: 90 px of ink space above; 92 px below from the baseline (59 px from the g's descender). S: 151 px above, 90 px below. Margins over 200 px. |
| P17 Cultural precision (must) | pass | pass | One invocation, top centre, in Devanagari. Smt. and Shri throughout. |
| P18 Specificity | pass | pass | Godhuli, the pheras time, the cow-festival pichhwai, Bikaner. |
| P19 Practical completeness | **no** (should-fix, line length only) | pass | The parents line is 36 characters against P19's guide of about 34; the slate's wording is used verbatim and reported. Twelve lines; weekday, "at", "Dinner to follow", venue and city are all there. |
| P20 Suite logic | pass | pass | Same grid, type, inks and herd. |
| P21 Phone legibility (must) | pass | pass | Smallest text 40 px. Contrast 11.3, 10.9, 5.6 (gold) and 4.6 (ochre) to 1. Phone sheet and greyscale checked. |
| P22 Text-free art | pass | pass | The art renders are calm and complete. |
| P23 Canva-safe | pass | pass | Every word is live `.tx` with a data-role; two families; no tracking. Vesper Libre in Canva is unconfirmed (slate). |
| P24 Print-ready | pass | pass | The rule is CSS. The herd asset is 1.7× the card's width. |
| P25 First and last frame | pass | pass | Frame 0 is the poster with names and date; a held last frame; one transition type. The cadence was not heard (contact sheets only). |

## 5. Handover

**Files.**

- `designs/18-godhuli-bela/`:
  - `wedding.html`, `save-the-date.html`, `design.json`;
  - `assets/godhuli.js`;
  - `assets/herd-met-65576.webp` (1840 × 745);
  - `assets/vine-met-65576.webp` (2160 × 187).
- Films: `films/18-godhuli-bela/` and `films/18-godhuli-bela-save-the-date/` (contact sheets only).

**Checks.**

- `render-design.cjs`: 0 problems, 6 warnings. All six are overlapping text boxes from Vesper Libre's 1.9 em content
  box; no ink touches.
- Both films: 0 warnings.

**For the reviewers.**

- **P10.** The 3 px rule.
- **P19.** The 36-character parents line.
- **The top-left calf.** It can be removed whole by adding its label to `remove` in `scratch/work/D18/frieze-cfg.json`
  and re-running `frieze.py`.
- **The engine's same-card fade.**

**For the culture review.**

- Cutting a temple hanging.
- Jyeshtha.
- The draft 7:15 pm muhurat.
- **The invocation.** Some Pushtimarg Vaishnav families head a card with ॥ श्री कृष्णः शरणं मम ॥ or a Shrinathji line
  instead of the Ganesh invocation the slate gives. Only one invocation is ever used.

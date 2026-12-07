# S09 Kinkhab Swatchbook: design notes

Designer, stage 1 of 2 (the system and the wedding card), 6 December 2026. The second designer builds the haldi,
mehendi, sangeet and reception cards on this system (see "Handover" at the end).

## 1. Plan (written before building)

**The idea in one sentence.** Each card is a page of a weaver's sample book: one pinked swatch of real
eighteenth- or nineteenth-century brocade (Cleveland and the Met, CC0) tipped onto a plain board with two linen
hinge tapes, set just off square, with the text set beneath it as the page's label. The brocade is the only
ornament; everything else is paper logic.

### 1.1 Grid and margins (px on the 1080 × 1920 card)

- **One axis.** Everything is ranged left on x 144, the swatch's left edge. Text may run to x 1008 (a 72 px right
  margin; the longest line, the wedding names, ends at x 935). Each line is nudged by its own side bearing so its
  ink, not its box, sits on x 144 (the double danda of the invocation carries 9 px of bearing at 44 px).
- **Vertical.** Essential text between y 144 and 1700 (film safe area); names and date inside y 600–1300.
- **Wedding.** Invocation ink at y 150–195; swatch 460 px square at x 144–604, y 220–680 (0.8°); the label from
  y ~720: शुभ विवाह, hosts, invitation, names, parents, the label rule, date (ending above y 1300), time, venue;
  the family line (दर्शनाभिलाषी over समस्त राय परिवार) at the foot, ending by y 1700. Planned baselines:
  invocation 192, शुभ विवाह 794, hosts 889, invite 937, names 1066, parents 1153 and 1201, rule 1232–1235,
  date 1288, time 1352, venue 1400, family lines about 1627 and 1695 (to be tuned by eye).
- **Function cards.** Swatch 600 px square at x 144–744, y 150–750; Devanagari title, one invitation line,
  names at 80 px, rule, date, time, place, one optional note, all inside the same axis and the same rhythm.
- **Air.** About one name-height (60–69 px) between the names and the lines above and below them; ≥ 40 px
  between the swatch and the label; the right half of the page beside the swatch is empty board.

### 1.2 Stroke family (the only drawn things)

There are no ornament strokes. The drawn paper has one family of measures, shared by all five cards:
- the **label rule**: 3 px, 120 px long, in the card's accent, from x 144 (the only rule on a card);
- the **pinked edge**: 14 px pitch (33 teeth per side on the wedding swatch, so each corner is a tip), 7 px deep,
  each tip and valley varied ±1 px by `Craft.rng(79 + card)`;
- the **contact shadow**: the swatch's own pinked outline in ink at 20 %, offset 2 px down, blurred 1.5 px
  standard deviation (a 3 px soft edge): a shadow of contact, never a drop shadow;
- the **hinge tapes**: two strips 90 × 36 px of linen #e9e2d0 with a 4 % weave, across the two top corners at
  −4° and +4°, each with a hairline contact shadow (ink 12 %, 1 px);
- the **mount** (sangeet only): ivory #efe9dd, 14 px larger than the swatch on every side, straight-cut, with the
  same contact shadow.

### 1.3 Motif vocabulary and the shared script

Vocabulary: the board, the swatch (museum brocade, one per card), its pinked edge, its contact shadow, two hinge
tapes, the label rule, and on the sangeet the mount. No drawn florals, frames, bells, arches or butis: the cloth is
the ornament.

`assets/swatchbook.js` (loaded by every card after `studio/lib/craft.js`) exposes `window.KS`:
- `KS.FN`: the per-function board, ink and accent (from the slate), and the swatch boxes and angles;
- `KS.board(color, {seed, grain})`: the `#bg` layer content: a flat board with a 2 % pulp grain clipped to it;
- `KS.pinked(box, {pitch, depth, jitter, seed})`: the pinked outline (path d) of a square swatch;
- `KS.tape(prefix, cx, cy, angle, {seed})`: one linen hinge tape;
- `KS.swatch({prefix, src, x, y, size, angle, seed, mount})`: the `#swatch` layer content: contact shadow, the
  optional mount, the clipped brocade, the two tapes, all turned together about the swatch's centre;
- `KS.rule(color)`: the 120 × 3 px label rule as inline SVG, for the `divider` text element;
- `KS.page({fn, src, seed})`: fills `#bg`, `#swatch` and the divider for a card and returns a promise that resolves
  when the brocade has decoded (`window.ready = KS.page(...)`).

`assets/swatchbook.css` holds the type system (below) as classes, so the five cards share one hand.
The brocade crops are prepared once with sharp (crop inside the cloth, levels only, resized to twice the display
size so the 2× PDF proof is native and the card shows it below native size) and kept as `assets/brocade-*.jpg`.

### 1.4 Type scale (one ladder: 104 / 80 / 44 / 40 px; two families; no tracking anywhere)

| Role | Family and weight | Size | Line-height | Colour | Notes |
|---|---|---|---|---|---|
| names (wedding) | Eczar 600 | 104 px | 1.1 | ink | one line, 791 px |
| title, शुभ विवाह (wedding) | Eczar 600, `lang="hi"` | 80 px | 1.55 | accent | 331 px |
| title (function cards) | Eczar 600, `lang="hi"` | 104 px | 1.55 | accent | the hero of a function card |
| names (function cards) | Eczar 600 | 80 px | 1.1 | ink | |
| invocation | Eczar 500, `lang="sa"` | 44 px | 1.55 | ink | exact slate Unicode, once, first line |
| date | Eczar 500, lining (default) | 44 px | 1.3 | ink | "Sunday, 12 December 2027" |
| compliments (family line) | Eczar 500, `lang="hi"` | 44 px | 1.55 | ink | two lines at the foot |
| hosts, invite | EB Garamond italic 400 | 40 px | 1.25 | ink | the catalogue voice |
| parents, time, venue, note | EB Garamond 400 (italic "son of") | 40 px | 1.25 | ink | lining figures |

Tracking is 0 on every line (no capitals or small caps lines; EB Garamond has no SC cut; Devanagari is never
tracked). Every date and time line also carries `font-variant-numeric: lining-nums`.

### 1.5 Colour per function (from the slate; contrast against the board)

| Card | Board | Ink | Accent (title + rule) | Swatch |
|---|---|---|---|---|
| wedding | stone grey #e3e0d8 | #2b1416 (13.11:1) | crimson #8a1832 (7.05:1) | cleveland:107863, crimson silk, gold plants |
| haldi | pale leaf green #dfe3c6 | #2b1416 (13.13:1) | rani #a8234f (5.28:1) | cleveland:108090, saffron with ivory sprays |
| mehendi | blush #ecd6d0 | #2b2224 (11.12:1) | bottle green #2f5a3b (5.70:1) | met:698602, bottle green, pink bouquet |
| sangeet | charcoal #262629 | #efe6d6 (12.19:1) | #6c9fbf (5.28:1) | cleveland:108099, peacock blue, on an ivory #efe9dd mount |
| reception | ivory #efe9dd | #3a1420 (13.35:1) | magenta #a0275e (5.89:1) | cleveland:108171, sun-over-water fans |

The tapes are linen #e9e2d0 on every card. Old gold #b48a3c (2.40:1) is never text; the slate allows it only for
tape stitching, and I will leave the tapes unstitched (plain gummed linen) unless the page needs it, so the device
stays clear of S04's visible running stitch.

### 1.6 How the four function cards vary the system

Same page, same axis, same rhythm, same type roles; each function changes the cloth, the board and the accent:
- the swatch grows to 600 px (x 144–744, y 150–750), turned by the slate's angle (haldi −1.0°, mehendi 0.6°,
  sangeet 1.1°, reception −0.7°); no invocation (the wedding card carries it);
- the Devanagari function name (slate script line) becomes the hero at 104 px in the accent; Ishita & Utkarsh drop
  to 80 px; one English invitation line names the function; then the rule, date, time, place, one note;
- sangeet only: the ivory mount under the swatch (never drop it: the blue cloth vanishes on charcoal);
- reception only: hosted by the Tripathi family ("The Tripathi family / request the pleasure of your company").

### 1.7 Film block

From the slate: `preset` yaman-sitar, `tonic` E, `seed` 79, `transition` fade, `arch` null, `particles` none on
every scene (open, wedding, haldi, mehendi, sangeet, reception, close), `order` mehendi → sangeet → haldi →
wedding → reception (the family's own dates, 9 to 13 December), `parallax` 0 (a textile), `vignette` 0,
`shimmer` 0, `grain` 0.02. Layers: `#bg` (depth 0) and `#swatch` (depth 1: the cloth, its shadow and its tapes are
one physical object). Text groups: invocation 1; शुभ विवाह 2 (set explicitly, so it arrives before the hosts
beneath it, in reading order); hosts and invite 2; names (poster) and parents 3; divider, date, time, venue 4;
compliments 4 (set explicitly: the engine's default for compliments is 2, which would bring the foot line in with
the hosts). No engine hooks: S09 has no `engine_work`.

### 1.8 Risks I will watch

1. Upscaling or fill: the crop is 1040 px shown at 460 (0.44×); the asset is 920 px; nothing is extended.
2. Moiré or ringing in the gold twill at 0.44× (check 1:1, 2:1 and the phone render).
3. The tilt and the pinking: 0.8°, teeth regular, ±1 px only; a ragged edge reads as a torn photograph.
4. The tapes must read as linen hinge tape, not washi tape or scrapbook corners; the contact shadow must stay 2 px.
5. Provenance: never "Banarasi" on a card; the credit quotes the museum ("India, Benares ?, 18th–19th century").
6. The vertical budget: names and date inside y 600–1300 with air around the names (P16) and a date that ends
   above y 1300; the invocation sits only about 25 px above the swatch by the slate's numbers.
7. P17 says the invocation is "top centre"; the slate ranges it left on the page's axis. I follow the slate (it is
   first and on top, on the only axis of the page) and flag it for the culture review.
8. A grey board can read cold or drab: the crimson and gold cloth must carry the warmth.
9. Eczar's figures (date) beside EB Garamond's (time): check that the two sets do not clash.
10. Film: the swatch is on screen at frame 0 (the engine has no layer fade-in); the text arrives in reading order.

## 2. Build and look rounds

Every render: `node design/invitations-2026/tools/render-design.cjs design/invitations-2026/designs/09-kinkhab-swatchbook --only wedding`.
Ink extents below are measured from `out/wedding.full.png` (rows with pixels darker than the board), not estimated.

1. **Round 1** (body 40 px; tapes centred 8 px outside the top corners). 0 problems, 0 warnings. Looked at the full card,
   the phone render, 2:1 crops of the invocation, tapes and pinked edges, and 2:1 crops of every text line. Found: the
   tapes' weave printed as a dark, blotchy crosshatch (scrapbook washi, not linen); the left tape ran 53 px left of the
   page's one axis and sat 15 px under the invocation; a hole between नमः and the closing ॥ (the visarga's dots plus the
   danda's 9 px side bearing: 23 px ink to ink against 17 px at the opening ॥). Shaping of every Devanagari line correct.
2. **Round 2.** Tapes re-laid across the corners (centre 12 px in from the side, 9 px of lip above the top edge in the
   end, about a third of the length on the board beside the corner), outer ends raised (left +4°, right −4°) so the inner
   ends stay low under the invocation; weave alpha cut from `0.36n − 0.17` to `0.16n − 0.07` per thread layer (slubs up
   to about 5 %); invocation baseline 192 → 187 (ink 145–189, still inside the 144 px safe line); the visarga's word
   wrapped in `<span class="vis">` (margin-right −0.18 em; the text is unchanged). Weave and gap fixed.
3. **Round 3** (with PDF). Tape lip 12 → 9 px: 22–26 px of air between the invocation and the tapes, 29 px to the
   cloth. Phone render: every line reads at 390 px. First film contact sheet (below). Measured the label: only 39 px of
   air above the names and 57 px below (P16 wants a name-height).
4. **Round 4.** Label rebalanced on the same slate budget: शुभ विवाह 786 (26 px under the swatch: the page's label sits
   close under its swatch), hosts 875, invite 923, names 1071, parents 1159, rule 1235: 58 px above and below the names.
   3:1 crops of the invocation, शुभ विवाह and the family line: श्री, गणेशाय, नमः (U+0903), ॥ (U+0965), शुभ, विवाह,
   दर्शनाभिलाषी (reph), समस्त (स्त), राय, परिवार all shape correctly in Eczar.
5. **Round 5** (final, with PDF). The catalogue voice (EB Garamond) 40 → 34 px: hero-to-body 104:34 = 3.06:1 (was
   2.6:1, under P11's 3:1), and the two saved line pairs go to the names: hosts 871, invite 913.5, names 1070, parents
   1166 (+42.5), rule 1235, date 1288, time 1349, venue 1391.5, family line 1627 (+68.2). Ink: invocation 145–189, cloth
   219–682, शुभ विवाह 709–817, hosts 846–871, invite 889–922, names 992–1071 (69 px of air above, 70 below = the names'
   cap height), parents 1142–1217, rule 1235–1237, date 1255–1295 (ends above 1300), time 1325–1358, venue 1367–1400,
   family line 1585–1696. Looked at the full card, the phone render and 2:1 crops of every 34 px line: all read; lining
   figures in 10:30. `out/check.json`: 0 problems, 0 warnings. Contrast (QA, worst case): ink 12.5:1, crimson 6.72:1.

**Film contact sheet.** `make-film.cjs` exports every card named in `film.order` and stops on a missing one, so for
this stage I ran it with a temporary `"order": ["wedding"]` and restored the slate's order (mehendi, sangeet, haldi,
wedding, reception) straight after; the second designer re-runs it unchanged once the five cards exist. Final sheet
(`films/09-kinkhab-swatchbook/out/contact.png`, 29 frames, 28.7 s, no warnings): frame 0 is the poster (swatch,
Ishita & Utkarsh, Sunday, 12 December 2027); then ॥ श्री गणेशाय नमः ॥ (group 1, 1 s), शुभ विवाह and the hosts (2 s),
the invitation and parents (3 s), the rule, time and venue (4 s); the card scene adds the family line; the close holds
the names and the date to the end. Layers are the board and the swatch (no text in the art), nothing cut off, parallax 0
so nothing moves in the cloth. One artefact of the one-card cut only: the fade from the open to the wedding scene
crossfades the same card while the engine zooms the incoming frame 1.04 → 1, so for 0.9 s (8.0 s) the swatch shows a
ghost; in the five-card film that transition goes to the mehendi page. No engine hooks (no `engine_work`).

## 3. Self-review against brief §2

**A1–A25 (does it look AI-made?)**
- A1 One-hue ramp: pass. k-means (6 clusters, 64×64): board #e1ded6 72.1 %, crimson silk #910827 6.6 %, and mixed
  text/board and gold/cloth clusters (#b6a6a2 6.9, #cec6c0 6.7, #a57c79 4.4, #905250 3.2): one flat neutral ground plus
  unrelated inks, not a light-to-dark hue line.
- A2 Light paper cannot have: pass. No glow, bloom, sparkle or vignette (film vignette 0); the only shading is the 2 px
  contact shadow (20 %, 1.5 px blur) and the tapes' 1 px shadow.
- A3 Gradient metal: pass. No drawn gold at all; the only gold is the woven zari in the museum photograph, levels only.
- A4 Known AI palettes: pass. Stone grey #e3e0d8, ink #2b1416, crimson #8a1832; no pure white or black.
- A5 Near-repeats: pass. The butas are the museum's own weave, never redrawn or repeated by me; pinking teeth are one
  shape, moved ±1 px per bite of the shears (8–11 teeth), as the slate asks; the tapes are mirrored on purpose and cut
  differently at their ends (seeded).
- A6 Broken geometry: pass (no geometric pattern drawn); the pinked outline closes with a tip at every corner.
- A7 Mush at zoom: pass. The cloth is shown at 0.44× of the capture; floats, slubs and the gold twill are sharp at 2:1.
- A8 Inconsistent hand: pass. One family of drawn measures (3 px rule, 14 px pinking, 2 px shadow, 90 × 36 tapes); no
  ink-wobble filter anywhere.
- A9 Structural nonsense: pass. Each tape crosses its corner with board beside and above it, so it holds; the shadow
  lies only under the cloth.
- A10 Motif soup: pass. One motif (the cloth's flowering plant); nothing in the text zone.
- A11 Figures and faces: pass. None; no deity image (the invocation is text).
- A12 Cultural mash-up: pass. Kinkhab catalogued "India, Benares ?" for a Varanasi wedding, Hindu invocation, nothing else.
- A13 Western stand-ins: pass. None.
- A14 Pseudo-text in the art: pass. The crop is inside the cloth (no labels or numbers); every word is live text.
- A15 Background blank: pass. A ranged-left page with a real swatch, no arch, no frame.
- A16 Wrong facts: pass. 12 December 2027 is a Sunday (computed); "at" for both ceremony times; no numeric dates; every
  line verbatim from the slate.
- A17 Boilerplate copy: pass. None of the listed phrases; no exclamation marks or emoji.
- A18 Template furniture: pass. No icons, QR, badges or buttons.
- A19 Type effects: pass. No shadows, outlines or glows on type; real EB Garamond Italic 400 and Eczar 500/600 loaded.
- A20 Type sprawl: pass. Two families, four sizes (104/80/44/34), no script face.
- A21 Upscale and fill artefacts: pass. 1040 px crop stored at 920 px (Lanczos) and shown at 460 px; JPEG q85 4:4:4,
  no ringing at 2:1; no fill, no extension, no clone edges.
- A22 Material that is not material: pass. One 2 % pulp grain on the board only (film grain 0.02 to match); the tapes
  are a second material (linen weave), not a second grain on the same paper.
- A23 Flatlay mock-up: pass. The cloth is the subject on the page, flat and frontal; the card is not staged on anything.
- A24 One image, many functions: pass by construction (stage 2): each function changes the cloth (a different museum
  object), the board and the accent (`KS.FN`).
- A25 Film tells: pass. Nothing moves in the cloth (parallax 0), no particles, one transition type (fade), the title
  inks in with the engine's soft left-to-right wipe (a 22 % soft edge, not letter by letter), the film ends on a held
  frame; see the same-card ghost note above (one-card cut only).

**P1–P25 (premium craft)**
- P1 One idea: pass. A page of a weaver's sample book; the swatch is the one hero.
- P2 Empty paper: pass. Board 72 % (k-means) and 86 % of full-size pixels; the site text zone {x 13, y 36, w 80, h 53}
  is clear board, above the importer's 55 × 45 % floor (lower than the ideal 60 % H because the swatch takes the top
  third, as the slate places it).
- P3 Flat-ink economy: pass. One ground (72 % by the brief's k-means; 86 % at full size, deliberately quiet), ink
  #2b1416 and one hot accent #8a1832 with one job (शुभ विवाह and the label rule, about 0.4 % of the card); the cloth
  brings its own crimson and gold.
- P4 Honest grounds: pass. The direction's stone-grey board, tinted dark ink.
- P5 Construction logic: pass. Pinking on a stated pitch (33 teeth of 13.94 px on 460 px; 43 of 13.95 px on 600 px),
  tip at every corner; the tilt (0.8°) and the tapes' mirror are deliberate and appear once.
- P6 One hand: pass. The same `KS` measures on every card of the suite.
- P7 Deliberate, consistent imperfection: pass. Seeded `Craft.rng(79 + card)`: ±1 px bites, ±1.5 px tape ends, ±4°
  tapes, the slate's turn; identical on every render.
- P8 A named tradition: pass. Kimkhwab brocade, photographed, never imitated by drawing.
- P9 Museum art used faithfully: pass. cleveland:107863 (1925.492, "Brocade", CC0, `share_license_status`), 0.44× of
  native, cropped inside the cloth on one whole buta with halves at the edges, levels only on all channels (slate: black
  10, white 225, gamma 1.0), credited in design.json with the museum's own culture line. The suite's source family is
  Indian brocade (four Cleveland, one Met), as the slate sets it.
- P10 Restrained metal: pass. No foil; the label rule is 3 px ink (the slate's), not foil, and reads on the phone.
- P11 Hierarchy from size and space: pass after round 5. 104/80/44/34 px, hero to body 3.06:1, one serif family in
  roman and italic plus Eczar for Devanagari, names and date; colour only on the event word.
- P12 Real typographic detail: pass. Real italics, lining figures on every line (`lnum`), curly apostrophe in
  daughter’s, Eczar's and Garamond's own ampersands, italic "son of" as the connective, interpunct in the time line; no
  small caps needed (none set).
- P13 Date as one unit: pass. "Sunday, 12 December 2027" in Eczar 500, one line.
- P14 Scripts set properly: pass. Eczar (made for Devanagari), `lang="sa"`/`"hi"`, no tracking, line-height 1.55,
  U+0903 and U+0965 (no colons or pipes), shaping checked at 3:1.
- P15 Bilingual balance: pass. शुभ विवाह is the crimson headline at 80 px in the same family as the names; the family
  line is set at 44 px like the invocation.
- P16 Air around the names: pass on the cap-height reading. 69 px above and 70 px below = the names' cap height (69 px);
  the ascender height is 80 px, so on that stricter reading it is 0.87 of a name-height, the most the slate's twelve
  lines between y 680 and 1300 allow. Margins: text from x 144 to 930, ink from y 145 to 1696.
- P17 Cultural precision: pass with one flagged deviation. The right invocation (॥ श्री गणेशाय नमः ॥) once, first, in
  Eczar; one honorific system (Smt./Shri). It is ranged left on the page's axis as the slate places it, not top centre.
- P18 Specificity: pass. The region's own cloth (kinkhab from Benares, as catalogued) for a Varanasi wedding.
- P19 Practical completeness: pass. Weekday, "at" for Baraat and Pheras, venue and city on one line; twelve lines.
  The invitation line is 38 characters and the time line 35 (verbatim slate copy, slightly over "about 34").
- P20 Suite logic: pass (system). One axis, one type sheet (`swatchbook.css`), one date block, one paper hand (`KS`);
  each function changes the cloth, its board and the accent (`KS.FN`); the wedding card works alone.
- P21 Phone legibility: pass. Smallest text 34 px; worst contrast 12.5:1 (ink), 6.72:1 (crimson, large); every line
  read on the 390 px render; the crimson title keeps 6.9:1 in greyscale.
- P22 Text-free art: pass. `wedding.art.png` is the board with the tipped-on swatch, calm, the label area empty.
- P23 Canva-safe: pass. 11 live text elements with `data-role`, two families, tracking 0, no faint small lines.
- P24 Print-ready: pass. Clip, tapes and rule are vector; the cloth is stored at 2× its display size (432 ppi at a
  5-inch card width); no Canva elements, no foil.
- P25 First and last frame: pass. Frame 0 is the poster with names and date; the close holds; one transition type;
  every motion is text inking in or fading up.

## 4. Handover (for the haldi, mehendi, sangeet and reception cards)

- Files: `assets/swatchbook.js` (`window.KS`, after `../../studio/lib/craft.js`), `assets/swatchbook.css` (type), one
  `assets/brocade-*.jpg` per card, `wedding.html` (the model), `design.json`. Layers: `#bg` (depth 0), `#swatch` (depth 1) only.
- A card = `wedding.html` with its `data-function`, `:root` colours, lines and `window.ready = KS.page({ fn: 'haldi' })`;
  each line gets `data-base` (its baseline) and `KS.place()` sets its ink on x 144. Text may run to x 1008.
- Classes: `.tx` EB Garamond 34 px/1.25, `.it` italic, `.deva` Eczar 500 44 px/1.55, `.date` Eczar 500 44 px,
  `.title.t104` Eczar 600 104 px in the accent (`lang="hi"`), `.names.n80` Eczar 600 80 px. Tracking 0, four sizes.
- Function layout (tested in scratch with हल्दी): swatch 600 px at x 144, y 150; baselines headline 888, invitation 963
  (reception: two lines, +42.5 for all below), names 1084, rule top 1138, date 1191, time 1251, place 1293.5, note 1361.
  Air: 31 px swatch to headline, 30 to the invitation, 52 above and below the names, 17 each side of the rule. Headline
  ink at 104 px: 99–103 px up, 7–22 px down (हल्दी, मेहंदी 22; संगीत संध्या 7; स्वागत समारोह 20). Names and date in y 600–1300.
- Groups: headline 2 (set it; the engine's default is 3), invitation 2, names 3, rule, date, time, place, note 4.
- Same on every card: `KS.PINK` (14 px pitch, 7 deep, ±1 px per bite of 8–11 teeth), `KS.SHADOW` (2 px, 1.5 px blur,
  #2b1416 at 20 %), `KS.TAPE` (90 × 36 #e9e2d0, 4 % weave, across the top corners at +4°/−4°, 12 px in, 9 px lip, no
  stitching), `KS.RULE` (120 × 3 px, accent), 2 % board grain, the type sheet, the film block.
- Each card changes (all set in `KS.FN`): cloth, board/ink/accent, turn and seed. Haldi #dfe3c6/#2b1416/#a8234f −1.0°;
  mehendi #ecd6d0/#2b2224/#2f5a3b 0.6°; sangeet #262629/#efe6d6/#6c9fbf 1.1° on the #efe9dd mount (`mount: true`);
  reception #efe9dd/#3a1420/#a0275e −0.7°; seeds 80–83. Plus its headline, invitation line and details.
- Cloth recipe: the slate's square crop; levels only, one LUT on all channels, `255·((v − black)/(white − black))^(1/gamma)`
  (not sharp's `.gamma()`); Lanczos to 1200 px (2× display, never upscale); JPEG q85 4:4:4; file names as in `KS.FN`.
  My script (not in the repo): `scratchpad/work/S09/make-swatch.cjs <src> <x0,y0,x1,y1> <black> <white> <gamma> <displayPx> <out>`.
- design.json: add each card (file, function, headline, `site` with its own textZone) and a credit per cloth in the
  wedding's form (the museum's own culture line); keep `film` unchanged and re-run the contact sheet once all five exist.

---

# Stage 2: the haldi, mehendi, sangeet and reception cards

Designer, stage 2 of 2, 7 December 2026. Built on the stage 1 system above (`KS`, `swatchbook.css`, the wedding card as
the model). The wedding card is not changed unless a real fault turns up (none known at the start).

## 5. Plan for the four function cards (written before building)

### 5.1 What every function card shares (the page)

- **The swatch.** 600 px square at x 144–744, y 150–750, turned by the slate's angle about its centre; the same
  pinking, contact shadow and two linen tapes as the wedding (`KS.PINK`, `KS.SHADOW`, `KS.TAPE`); the cloth cut with the
  stage 1 recipe (slate crop, levels only, Lanczos to 1200 px, q85 4:4:4). Crops checked against the photographs: all
  four sit inside the cloth with clean edges (no fringe, no black backdrop), each shown at 0.375–0.43 of native.
- **The label**, ranged left on x 144 under the swatch, in one order on every card:
  Devanagari name (Eczar 600, 104 px, accent, group 2) → the English invitation (EB Garamond italic 34 px, group 2)
  → the names (Eczar 600, 80 px, ink, group 3) → the 120 × 3 px label rule (accent, group 4) → the date (Eczar 500,
  44 px) → the time → the place (EB Garamond 34 px) (group 4).
- **The foot.** Each function card's one optional line sits at the foot of the page, where the wedding's family line
  ends (baseline about 1689, so a descender stays inside the film's y 1700), in EB Garamond 34 px, group 4. Every page
  of the book then has the same three zones: the cloth, its label, and one line at the foot.
- **Baselines** (from the stage 1 scratch test, to be re-measured per cloth, because each turn lowers a different
  corner and each headline has its own matras): headline 888, invitation 963, names 1084, rule top 1138, date 1191,
  time 1251, place 1293.5, foot ≈ 1689. Air to keep equal on all four: about 30 px from the lowest point of the cloth
  (or mount) above the headline to the headline's highest matra; about one cap height (52 px) above and below the names.
- **Type:** the same four sizes as the stage 1 function layout (104 / 80 / 44 / 34), two families, tracking 0, lining
  figures; italic for the invitation and for a label word ("Dress code:"); roman for the details.

### 5.2 Card by card

**Haldi: the daylight page.** Board pale leaf green #dfe3c6, ink #2b1416, rani accent #a8234f; swatch
cleveland:108090, saffron silk with ivory-and-gold sprays outlined in purple (the turmeric of the card), turned −1.0°.
Mood: warm and bright, the only page whose cloth is a hot colour on a cool, pale ground. Hierarchy:
हल्दी / *Please join us for the Haldi* / Ishita & Utkarsh / rule / Saturday, 11 December 2027 /
At 11 in the morning · Lunch to follow / Rai Niwas, Mahmoorganj, Varanasi. Optional line (foot): Wear yellow.

**Mehendi: a garden afternoon.** Board blush #ecd6d0, ink #2b2224, bottle-green accent #2f5a3b; swatch met:698602, one
crimson-pink bouquet with blue and yellow leaves alone on bottle-green silk, turned 0.6°. Mood: the calmest cloth
(one flower, much plain silk), the dark green square on a soft pink page. Hierarchy: मेहंदी / *Do come for the
Mehendi* / Ishita & Utkarsh / rule / Thursday, 9 December 2027 / From 3 in the afternoon · Hi-tea / Rai Niwas,
Mahmoorganj, Varanasi. Optional line (foot): #IshitaWedsUtkarsh (the slate's hashtag; the slate gives the mehendi no
note, and I invent no dress code). If the foot reads forced on this card, it goes.

**Sangeet: evening music, the one night page.** Board charcoal #262629, light ink #efe6d6, accent #6c9fbf; swatch
cleveland:108099, a cream-and-pink flowering plant on peacock blue with its fold, turned 1.1°, tipped onto the ivory
#efe9dd mount (14 px larger on every side, never dropped). The tapes hold the mount's corners. Mood: the only dark
board, the most contrast in the set. The mount reaches 14 px lower and its right corner drops about 12 px at 1.1°, so
the label moves down by what it takes to keep the same air under the mount as the other cards have under the cloth.
Hierarchy: संगीत संध्या / *Sing with us at the Sangeet* / Ishita & Utkarsh / rule / Friday, 10 December 2027 /
From 7:30 in the evening · Dinner / Resham Bagh Lawns, Sigra, Varanasi. Optional line (foot): *Dress code:* Banarasi
or Indo-western.

**Reception: the welcome evening, hosted by the groom's family.** Board ivory #efe9dd, ink #3a1420, magenta accent
#a0275e; swatch cleveland:108171, about five half-drop rows of sun-over-water fans, turned −0.7°. Mood: the formal page
after the wedding; the busiest cloth (a small allover repeat) on the plainest, lightest board. The formal register:
स्वागत समारोह / *The Tripathi family* / *request the pleasure of your company* / *at the reception of* /
Utkarsh & Ishita / rule / Monday, 13 December 2027 / From 7:30 in the evening / Mrigdav Banquets, Sarnath, Varanasi.
The first two invitation lines are the slate's own words; the third names the function in English, as the slate asks
of every function card. The hosting family lists its own child first (brief §3.0 "Whose card", §3.9), so on the
Tripathi family's card the names read **Utkarsh & Ishita**; flagged for the culture review. Everything below the
invitation moves down two lines (85 px); the date still ends above y 1300. Optional line (foot): #IshitaWedsUtkarsh.

### 5.3 Wording rules kept

One invitation sentence per card (the reception's is one sentence over three lines); every fact verbatim from the
slate (dates and weekdays, times, venues, hashtag, the reception's host line); "At" for the haldi's ceremony time and
"From" for the open-ended functions, as the slate writes them; no exclamation marks, no clichés. Lines over about 34
characters, all verbatim slate copy: "At 11 in the morning · Lunch to follow" (38), "request the pleasure of your company"
(36), "Dress code: Banarasi or Indo-western" (36), "Mrigdav Banquets, Sarnath, Varanasi" (35).

### 5.4 Shared script, design.json and film

- `KS.page` already builds a function page from `KS.FN`; nothing new is needed unless the renders show otherwise. One
  thing to check by eye: on the charcoal board the contact shadow (#2b1416 at 20–30 %) is about the board's own value,
  so it may vanish; if the mount floats, the shadow takes a darker colour on dark boards only (same 2 px, same blur).
- design.json: four cards (file, function, headline, `site` with `emphasis: "event"`, `lettering: "serif"`,
  `align: "left"`, its own palette from the board and a quiet `accent2` from its cloth, and a `textZone` of the clear
  board under the swatch), four credits in the wedding's form, the museum's own wording. The film block stays as the
  slate sets it (order mehendi, sangeet, haldi, wedding, reception: the family's own dates, 9–13 December).
- Film: re-run `make-film --contact-only` once all five cards exist; check frame 0 (the wedding poster), the order of
  the pages, that the cloth layer and the text separate, and that every scene reads.

## 6. Render rounds (stage 2)

Every render: `node design/invitations-2026/tools/render-design.cjs design/invitations-2026/designs/09-kinkhab-swatchbook`
(all five cards; `--no-pdf` until the last round). Ink measured from each `out/<card>.full.png` against its board.

1. **Round 1** (the plan's baselines: headline 888, invitation 963, names 1084, rule 1138, date 1191, time 1251, place
   1293.5, foot 1689). 0 problems; four warnings, one per function card: "text boxes overlap: title and invite (or
   hosts), … × 25 px". The headline's highest matra sat 31–37 px under the cloth (33 under the sangeet's mount); हल्दी
   and स्वागत समारोह descend about 20 px below their baseline, संगीत संध्या about 5. Looked at the sheet, the phone sheet
   and crops: the label was cramped under the names (52 px of air) while the foot line hung alone far below. Tested four
   variants in scratch (the note moved up into the label; a more open label; both): kept the foot at the foot and opened
   the label (names +16, rule +28, date, time and place +30), so every page keeps the same three zones: cloth, label,
   foot. The warnings are box-only: the QA box of a line is the font's content area (Eczar at 104 px is 185 px tall, 66 px
   of it below the baseline against about 20 px of ink), so the 30 px ink gap under the headline always overlaps the next
   line's box by 25 px; line-height 1.3, 1.2 and 1.1 on `.t104` change nothing. I kept the 30 px ink gap (the wedding's
   own gap between शुभ विवाह and the hosts) and record the four warnings as box-only.
2. **Round 2** (the open label: haldi and mehendi headline 888, invitation 963, names 1100, rule 1166, date 1221, time
   1281, place 1323.5, foot 1689; the sangeet the same +16 under its mount; the reception 888, 963, 1005.5, 1177, 1235,
   1290, 1350, 1392.5, 1689). 0 problems, the same four box-only warnings. Ink, haldi: cloth to 754; हल्दी 786–908 (31 px
   under the cloth); invitation 939–972 (30); names 1041–1101 (68 px of air above); rule 1166–1168 (64 below); date
   1188–1229; time 1257–1290; place 1299–1332; foot 1665–1698. Mehendi the same rhythm. Sangeet: mount to 769; संगीत
   संध्या 803–909 (33 under the mount); invitation 955–988; names 1056–1118 (67); rule 1182 (63); date 1204–1245.
   Reception: स्वागत समारोह 790–907; hosts 939–972; invitation 981–1014 and 1024–1057; names 1117–1178 (59); rule 1235
   (56); date 1257–1298, inside y 1300. Looked at the sheet, the phone sheet, 2:1 crops of the four headlines (ल्द, the े
   and ं of मेहंदी, ध्य, स्व, ो: all shaped, no dotted circles), 1:1 crops of every label line and foot (all read), and
   2:1 crops of the pinking and the tapes on each board (teeth crisp; tapes visible on every board, faint but edged on the
   ivory). Two faults: (a) the time and the place were 34 px, under the brief's film size for the details people act on
   (§6.4: date, time and venue in Latin 40 px or more, held on every card; §7.1.8: the film sizes win every argument). The
   wedding has the same fault: stage 1 set them at 34 px to reach P11's 3:1, and every other suite holds them at 40.
   (b) On the charcoal board the mount's warm contact shadow (#2b1416 at 30 %) is the board's own value and vanishes.
3. **Round 3** (the fixes). (a) The time and the place move up to the 44 px step in EB Garamond (`.tx.detail`,
   line-height 1.25): date, time and place now share one size, the ladder stays at four sizes (104 / 80 / 44 / 34), and
   hero to body stays 104 : 34 (3.06 : 1), because the invitation, hosts, parents and foot stay at 34. Applied to all five
   cards. **This changes the wedding** to fix that fault and keep the suite's detail block one block: time 1349 → 1356 and
   venue 1391.5 → 1411, both `class="tx detail"`; nothing else on the wedding moves. (b) `KS.swatch` takes `mountShadow`
   ({color, alpha}) for the mount's own shadow only: the sangeet's is #0b0b0c at 45 %, the same 2 px drop and blur; the
   cloth's shadow on the mount and every other card are unchanged. Baselines, time/place: haldi and mehendi 1288/1343,
   sangeet 1304/1359, reception 1357/1412. 0 problems, the four box-only warnings. Ink: wedding date 1254–1296, time
   1325–1368, venue 1380–1423, family line 1585–1696; haldi date 1188–1229, time 1257–1300, place 1312–1355 (the widest
   line, 654 px, ends at x 799); sangeet 1204–1245, 1273–1316, 1328–1371; reception 1257–1298, 1326–1369, 1381–1424.
   Looked at the sheet, the phone sheet, 1:1 crops of all five detail blocks (lining figures in 10:30 and 7:30; the date
   still leads by weight and x-height) and a 3:1 crop of the mount's lower edge (a soft dark lip on the charcoal now).
4. **Round 4** (final, with PDF). Same layout. The sangeet's `textZone` in design.json goes from y 42 / h 47 to y 41 /
   h 48 like the other three, so it holds the headline's ink (from y 803; the zone starts at 787, the mount ends at 769).
   `out/check.json`: 0 problems; the only warnings are the four box-only overlaps. 3:1 crops of हल्दी, मेहंदी, संध्या,
   स्वागत and रोह: every conjunct and matra as in round 2. All five cards: two families, four sizes (104/80/44/34); worst
   contrast 10.5 : 1 for the body (mehendi), 4.88 : 1 for an accent headline (sangeet, large text); weekdays computed
   (9–13 December 2027 = Thursday to Monday); the board covers 78.0–80.8 % of each function card (wedding 86.3 %).

## 7. Film contact sheet (stage 2)

`node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/09-kinkhab-swatchbook --contact-only`:
warnings []. 63 s, 21 bars at 84 bpm (yaman-sitar in E): open (wedding) 3 bars, mehendi 3, sangeet 3, haldi 3, wedding
4, reception 3, close 2; each function card holds 6 s, the wedding 8. Frame 0 is the wedding poster (swatch, Ishita &
Utkarsh, Sunday, 12 December 2027). In every card scene the board and the cloth arrive first, then the headline and the
invitation (group 2), the names (3), and the rule, date, time, place and foot (4). The pages cross in 0.9 s fades; outside
those, nothing is cut off or doubled (inside a fade the incoming swatch ghosts for a frame while the engine zooms it
1.04 → 1). The layers are the board and the swatch only, parallax 0, so the cloth never moves within itself. The close
holds the swatch, the names and the date from 55 s to the end. `film.json` records `"arch": "pointed"` because
make-film fills in its default when design.json says null; with `"fade"` the engine never draws an arch. No engine hooks.

## 8. Self-review (stage 2): the four function cards, and the suite

**A1–A25**
- A1 One-hue ramp: pass. Each page is a flat board (78–81 %) plus a many-coloured woven cloth, ink and one accent.
- A2 Light paper cannot have: pass. No glow, bloom or vignette; the only shadows are the 2 px contact shadows.
- A3 Gradient metal: pass. No drawn gold; the zari is photographed thread in the cloth.
- A4 Known AI palettes: pass. The haldi is saffron cloth on a pale leaf-green board, not a yellow wash; no card is
  beige-gold.
- A5 Near-repeats: pass. Nothing is drawn in repeat; the cloth's own repeats are woven and photographed.
- A6 Broken geometry: pass. No drawn pattern; the pinking is a seeded 14 px tooth, closed on all four sides.
- A7 Mush at zoom: pass. The cloths are shown at 0.375–0.43 of the capture; floats, slubs and twill are sharp at 2:1.
- A8 Inconsistent hand: pass. One set of measures for all five pages (pinking, tapes, 3 px rule, 2 px shadow).
- A9 Structural nonsense: pass. Two tapes hold each swatch (on the sangeet, the mount) at its top corners; nothing hangs.
- A10 Motif soup: pass. One motif per page, the cloth's own (sprays, a bouquet, a flowering plant, fans).
- A11 Figures and faces: pass. None in any cloth.
- A12 Cultural mash-up: pass. Indian brocades of the 18th–19th century, Devanagari, Varanasi venues.
- A13 Western stand-ins: pass. None.
- A14 Pseudo-text: pass. The only letters are live text.
- A15 Background blank: pass. No arch, no centred frame; the page is a labelled swatch ranged left.
- A16 Wrong facts: pass. Weekdays computed for 9, 10, 11 and 13 December 2027; dates, times, venues, hashtag and the host
  line verbatim from the slate.
- A17 Boilerplate copy: pass. One plain invitation sentence per card, no clichés, no exclamation marks.
- A18 Template furniture: pass. No icons, QR codes or DATE | DAY | TIME rows.
- A19 Type effects: pass. Flat type, no shadows or outlines.
- A20 Type sprawl: pass. Two families (Eczar, EB Garamond), four sizes (104/80/44/34) on every card.
- A21 Upscale and fill artefacts: pass. Every cloth is a crop inside the photograph, stored at 2× its display size and
  shown below its native size; JPEG q85 4:4:4, no sharpening.
- A22 Material that is not material: pass. A 2 % pulp grain on the board and a 4 % weave on the tapes; nothing else.
- A23 Flatlay mock-up: pass. The card is the page itself; the silk is its content, not a prop under it.
- A24 One image, many functions: pass. Four different cloths, boards and accents.
- A25 Film tells: pass. Parallax 0, no particles, no shimmer; the cloth never moves within itself.

**P1–P25**
- P1 One idea: pass. Each card is one page of a weaver's sample book; the cloth leads and the label names the page.
- P2 Empty paper: pass. 78–81 % of each function card is calm board; the text zone (x 13 %, y 41 %, 80 × 48 %) is clear.
- P3 Flat-ink economy: near pass. One board plus ink and one accent (headline and rule), 3–4 colours besides the cloth;
  the board is 78–81 %, a little over the 77 % the brief names, because the restraint is the concept (the stage 1 wedding
  is 86 %).
- P4 Honest grounds: pass. Tinted boards (leaf green, blush, charcoal #262629, ivory); no pure white or black.
- P5 Construction logic: pass. One square on one module (600 px at x 144, y 150); each page turns it once, deliberately.
- P6 One hand: pass. One rule (120 × 3 px), one tooth, one tape, one shadow across the suite.
- P7 Deliberate imperfection: pass. Seeded tooth jitter (±1 px, a new bite every 8–11 teeth), tapes at ±4°, turns of
  −1.0° to 1.1°; identical on every render (Craft.rng, seeds 80–83).
- P8 A named tradition: pass. Kimkhwab brocades (India, "Benares ?" in the museums' own words; the cards never call a
  swatch Banarasi, as the slate asks), shown as cloth, never redrawn.
- P9 Museum art used faithfully: pass. Four named open-access objects (Cleveland 1925.708, 1925.716, 1925.793; the Met
  2015.796.11), each a square crop inside the cloth, levels only, below native size, credited in design.json with the
  museum's own wording. One source family (Indian silk brocades), from the two museums the slate names.
- P10 Restrained metal: pass. No foil anywhere.
- P11 Hierarchy from size and space: pass. Four sizes; hero to body 104 : 34 (3.06 : 1); hierarchy from size and space,
  the accent only on the headline and the rule; one serif in roman and italic, plus Eczar for Devanagari and display.
- P12 Real typographic detail: pass. Lining figures in every date and time; Eczar's ampersand; italic for the
  invitation and the label word "Dress code:"; no faux small caps.
- P13 The date as one unit: pass. "Saturday, 11 December 2027" and the rest in Eczar 500.
- P14 Scripts set properly: pass. Eczar for every Devanagari line, `lang="hi"`, no tracking, line-height 1.55; shaping
  checked at 3:1 (ल्द, मेहंदी's े and ं, ध्य, स्व, ो).
- P15 Bilingual balance: pass. The Devanagari headline is the hero of each card, set as carefully as the English.
- P16 Air around the names: pass. 68/64 px of air above and below the names on haldi and mehendi, 67/63 on the sangeet,
  59/56 on the reception (the names are about 56 px tall); margins 144 px left, text inside x 144–799, y 786–1698.
- P17 Cultural precision: pass. No invocation on the function cards (the wedding carries it once); the slate's own
  function names in Devanagari; the reception is the Tripathi family's card, so their son is named first (flagged).
- P18 Specificity: pass. Museum kimkhwab, Varanasi venues, the sample book a family turns before buying a trousseau.
- P19 Practical completeness: pass with a note. Weekday, time, venue and city on every card; "Lunch to follow"; the
  haldi's dress note and the sangeet's dress code; "From …" is the slate's own wording where P19 suggests "onwards".
- P20 Suite logic: pass. One grid, one type ladder, one date block and one hand; each page changes its cloth (with its
  board and accent) and its headline; the sangeet's mount is the night page's one extra.
- P21 Phone legibility: pass. Smallest line 34 px, details 44 px; body contrast 10.5 : 1 or more, headlines 4.88 : 1 or
  more (large text); every line reads on the phone sheet.
- P22 Text-free art is still art: pass. `<card>.art.png` is the board with its swatch and a clear board beneath.
- P23 Canva-safe: pass. Every word is live text with a `data-role`; two families; tracking 0; no faint small lines.
- P24 Print-ready: pass. Pinking, tapes, rule and mount are vector; each cloth is stored at 2× its display size.
- P25 First and last frame: pass. Frame 0 is the wedding poster with the names and the date; the close holds them.

**The suite as a whole.** The five pages share the axis (x 144), the swatch module, the label order (headline,
invitation, names, rule, date, time, place, foot), the type ladder (104/80/44/34: on the wedding the names take 104 and
the headline 80, on a function card the reverse), the tapes, the rule and the foot line at y 1689. Each has its own mood:
the crimson wedding on stone grey, the hot saffron haldi on a cool pale green, the calm bottle-green mehendi with one
bouquet on blush, the night sangeet on charcoal with its ivory mount, the formal reception with its busy fans on the
plainest ivory board. In the film they run in the family's date order, 9 to 13 December.

## 9. Handover (stage 2)

The suite is complete: `wedding.html` (stage 1), `haldi.html`, `mehendi.html`, `sangeet.html`, `reception.html`, four new
cloths in `assets/` (`brocade-cma-108090.jpg`, `brocade-met-698602.jpg`, `brocade-cma-108099.jpg`,
`brocade-cma-108171.jpg`), design.json with five cards, five credits and the slate's film block, and `out/` rendered
with PDFs (0 problems; four box-only overlap warnings, §6 round 1). Changes to stage 1's files: `swatchbook.css` gains
`.tx.detail` (EB Garamond 44 px) for the time and the place on every card, which supersedes the 34 px of §1.4 and §4;
the wedding's time and venue take it (a real fault against §6.4); `swatchbook.js` gains `mountShadow` (sangeet only).
The slate's ladder is 104 / 80 / 44 / 40 with the whole catalogue voice at 40 px; stage 1 set that voice at 34 px for
P11's 3 : 1, and at 40 px the reception's three-line invitation would push its date past y 1300, so stage 2 keeps 34 px
for the hosts, invitation, parents and foot and gives the time and the place the 44 px step.
For the culture review: "Utkarsh & Ishita" on the Tripathi family's reception card; "at the reception of" is mine, so
the English names the function; "From" where P19 suggests "onwards". The full film is rendered centrally from the
slate's order (mehendi, sangeet, haldi, wedding, reception).

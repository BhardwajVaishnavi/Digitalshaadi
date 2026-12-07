# D16 Postmark Edition: designer's notes

Single: `wedding.html` + `save-the-date.html`, folder `designs/16-postmark-edition/`, film folder
`films/16-postmark-edition/` (and `films/16-postmark-edition-save-the-date/` for the cut).
Brief: slate.json D16 and SLATE.md § D16. Written 6–7 December 2026.

## 1. The plan (written before building)

**One idea.** The weekend is a commemorative stamp issue. The wedding card is a strip of four event stamps
(Mehendi, Sangeet, Wedding, Brunch) with the Wedding stamp cancelled by a JAISALMER 2028 postmark; the
save-the-date is one big engraved stamp of Sam's dunes, cancelled the same way, with killer bars. Nothing
imitates a real postal issue: no emblem, no "India", no "Postage", no face value.

### 1.1 Grid and margins (px on the 1080 × 1920 card)

Both cards hang from one rule: **the text column is ranged left, flush with the perforated edge of the stamp
paper above it** (the notch line, where the eye reads the paper's edge), and the stamp paper starts 136 px from
the top of the card.

**Wedding card**

| element | x | y | notes |
|---|---|---|---|
| strip of four stamps (teeth tips) | 72–1008 | 136–480 | 936 × 344 (slate: 320 tall; see 1.9) |
| perforation centre lines | x 72, 306, 540, 774, 1008 | y 136, 480 | 234 px a stamp; outer edges torn, inner rows whole holes |
| each stamp's intact paper | 220 wide | 143–473 | 7 px notches all round |
| vermilion frame (outer edge) | 8 px inside the intact paper | 151–465 | 4 px |
| vignette | 18 px inside the intact paper (184 wide) | 161–405 | flat tints |
| stamp label (baseline) | centred in its stamp | 446 | cap top 417 |
| postmark ring centre | 665 (Wedding stamp centre 657 + 8) | 279 | outer ring 260, inner 236; bottom edge 411, 6 px above the label caps |
| text column | x 80 (notch line 79) | 516–1470 | right edge free; longest line 761 px (the names) |

Vertical rhythm of the text (baselines): weekend line 549 · killer bars 576–629 · "The Wedding Weekend" 696 ·
hosts 780 / 828 / 876 · request 936 / 984 · names 1167 (cap top 1077) · date 1281 · time 1345 / 1393 ·
venue 1457. Lines in a group sit on a 48 px pitch; about 84 px of clear air above and below the names (one
cap height of the 120 px Gloock is 90 px, so a little under P16's full name-height: the date must stay above
y 1300 for the film's square crop, and the slate's twelve lines must all sit above it). The names and date
sit inside y 600–1300. The foot of the card (y 1470–1920) is calm violet ground.

**Save-the-date**

| element | x | y | notes |
|---|---|---|---|
| the stamp (teeth tips) | 240–840 | 136–856 | 600 × 720, set square, centred on the card |
| intact paper | 247–833 | 143–849 | |
| vermilion frame (outer edge) | 257–823 | 153–839 | 6 px (the big stamp's frame) |
| engraving | 271–809 | 167–825 | 538 × 658 line engraving |
| postmark ring centre | 650 | 680 | lower right; five killer bars run left from the ring and are cut at the stamp's edge |
| text column | x 248 (notch line 247) | 936–1440 | flush with the stamp's left edge |

Baselines: names 1011 (cap top 936) · SAVE THE DATE 1077 · Saturday 1159 · 5 February 2028 1271 (descender
1294) · Jaisalmer, Rajasthan 1373 · Invitation to follow 1429.

### 1.2 Stroke family (one hand across both cards)

- **4 px**: the postmark's outer ring; the small stamps' vermilion frames.
- **3 px**: the inner ring; every killer bar; any keyline.
- **6 px**: the big stamp's vermilion frame (the frame scales with its stamp: 600 px wide against 220).
- **3–6 px** engraved lines on the save-the-date (swelling with the tone), on a 10 px pitch.
- Perforation: 14 px holes, pitch 21.2–21.5 px (the side's length divided into whole intervals, so a true hole
  lands on every corner; the slate's 22 px cannot do that on 234, 344, 600 or 720 px sides).
- Flat tints on the small vignettes carry no strokes at all. No hairlines anywhere: nothing finer than 3 px,
  nothing repeating finer than 10 px.

### 1.3 Motif vocabulary and how it is drawn

One shared script, `assets/postmark.js` (namespace `PE`), loaded by both cards after `studio/lib/craft.js`.
Everything random is `Craft.rng(139)` or a seed derived from it.

- `PE.paper(prefix, colour, seed, tint, strength)`: the sheet with tooth, fibre and mottle clipped to its own
  alpha (the pilot's lesson: noise must not leak into every exported layer).
- `PE.perforated({x, y, cols, rows, w, h, r: 7, seed})`: the stamp paper as one even-odd path: the torn outer
  edge (half-hole notches, quarter holes at the corners, teeth between them whose torn ends wobble ±1 px) and
  the whole holes of the inner rows; plus each stamp's intact box. The holes are real holes, so the card's
  ground shows through; a 1 px gum shadow is the same path offset (1, 1) in a darker tone.
- `PE.vignette.mehendi | sangeet | wedding | brunch(box)`: the four small pictures, each in three flat tints
  of engraving blue (100 % `#23395b`, 55 % `#838d9b`, 25 % `#c3c5c6`) and the paper, no lines:
  a lopped khejri on a dune (afternoon, paper sky); Jaisalmer's round bastions and curtain wall under the
  waxing gibbous moon of 4 February 2028, lit about 63 % on the right (west) side (night: 100 % sky, paper
  moon, no stars, no chhatris); Sam's dunes at sunset with a low paper sun and a row of four camp tents
  (25 % sky, so the postmark's words read on it); a couched camel with a folded saddle-cloth (morning).
- `PE.engraving(box)`: the save-the-date's dunes as line engraving: ruled sky (lines 5.5 px at the top thinning
  to 3 px at the horizon), a paper sun low on the left, three dune ranges hatched along their contours, lines
  swelling from 3 to 6 px into the shadowed (right-hand, away from the sun) slopes and cross-hatched in the
  slip faces; the sunlit face of the foreground dune is left as paper, which is where the postmark and its
  bars fall. Each line is a variable-width ribbon (offset polygon), tapering where it starts or stops.
- `PE.postmark({cx, cy, seed})`: two concentric rings in violet-black `#3b2f4a` at 85 %, starved ink from a
  seeded speckle mask (heavier on one side, as a hand strike is) with a fixed 1 px plate offset; masked to the
  stamp paper, so ink never lands in a perforation hole. `PE.killerBars({x, y, len})`: five 3 px sine bars,
  11 px pitch, 40 px wavelength, 6 px crest to trough, waves in step.
- Vermilion `#c2452d` frames printed as their own plate, offset 1 px from the blue (misregister), with grain.

### 1.4 Type scale

Two families: **Gloock** (display, lining figures by default) and **Outfit** (300/400/600). One ladder:
120 / 100 / 60 / 40 px. Latin only; no tracking on lowercase.

| card | role | family / weight | size | line-height | tracking |
|---|---|---|---|---|---|
| wedding | names "Rhea & Aman" | Gloock | 120 | 1.0 | 0 |
| wedding | title "The Wedding Weekend" | Gloock | 60 | 1.2 | 0 |
| wedding | date | Gloock | 40 | 1.2 | 0 |
| wedding | weekend line (day), stamp labels (note), postmark text (note) | Outfit 600 | 40 | 1.2 | 0 (JAISALMER 214 px untracked) |
| wedding | hosts, time, venue | Outfit 400 | 40 | 1.2 | 0 |
| wedding | request (invite), "and" | Outfit 300 | 40 | 1.2 | 0 |
| save-the-date | names | Gloock | 100 | 1.0 | 0 |
| save-the-date | "Saturday" (day) | Gloock | 60 | 1.2 | 0 |
| save-the-date | "5 February 2028" (date) | Gloock | 100 | 1.0 | 0 |
| save-the-date | SAVE THE DATE (title) | Outfit 600 capitals | 40 | 1.2 | 0.12em |
| save-the-date | city (venue) | Outfit 400 | 40 | 1.2 | 0 |
| save-the-date | Invitation to follow (note) | Outfit 300 | 40 | 1.2 | 0 |
| both | JAISALMER / 2028 in the ring | Outfit 600 | 40 | 1.0 | 0 |

Every date and time carries `font-variant-numeric: lining-nums` (both faces are lining already).
Sizes per card: wedding 120 / 60 / 40 (three); save-the-date 100 / 60 / 40 (three).

### 1.5 Colour use

**Wedding**: ground desert-dusk violet `#2e2440` (about 75 % of the card, paper tooth in a lighter violet);
text paper-white `#f3ebdd` (12.3:1); stamp paper `#f8f4ea` (about 15 %); engraving blue `#23395b` with its two
tints for the vignettes and the labels (10.6:1 on the stamp paper); vermilion `#c2452d` for the four frames
only (under 2 %, never text); postmark violet-black `#3b2f4a` at 85 %. Five colours.

**Save-the-date**: ground stone `#efe9dd`; stamp paper `#f8f4ea`; engraving blue `#23395b` for the
engraving and every word (9.6:1 on stone); vermilion frame; violet-black postmark. The same inks, lighter:
paper plus one ink, with vermilion and the cancel as accents.

Sea green `#3e7c74` is held for a coastal variant and is not used.

### 1.6 How the save-the-date varies the wedding card

Same paper, inks, perforation, postmark and type, one step lighter and quicker: a light stone ground instead
of violet; one stamp instead of four; the vignette engraved (the only hatching in the design, because at
600 px it can hold a 10 px pitch) instead of flat tints; the postmark gains its killer bars (the wedding card
uses the bars as its divider instead); six lines of text (names, SAVE THE DATE, weekday, date, city,
"Invitation to follow"), the date as large as the names. It stands alone: nothing on it refers to the
wedding card.

### 1.7 The film block

From the slate: `preset pahadi-bansuri`, `tonic Bb`, `seed 139`, `transition fade`, `arch null`, particles
`none` on open, wedding, save-the-date and close, `parallax 0`, `vignette 0`, `shimmer 0`, `grain 0.02`.
The main film is the wedding card alone (open → wedding → close); the save-the-date has its own cut.

Data groups, wedding: 1 = the postmark's words and the four stamp labels, the weekend line, the killer-bar
divider and "The Wedding Weekend" (the top of the card, read first; the postmark's words land at about
0.6–1.3 s, where the central engine work may later put the strike); 2 = hosts and request; 3 = names
(poster); 4 = date (poster), time, venue. Save-the-date: 1 = postmark words, 2 = SAVE THE DATE,
3 = names (poster), 4 = date (poster), weekday, city, "Invitation to follow".
Layers: `#bg` (depth 0), `#stamps` (1), `#postmark` (1, its own layer so the central "postmark landing"
effect has something to move); with parallax 0 they never separate. No engine hooks are asked of me
(engine_work is a central decision).

### 1.8 Risks I will watch

1. A real-issue look: no emblem, "India", "Postage", value, perforation gauge or printer's imprint.
2. The ring over the Wedding label: it must never strike through the word (fixed by geometry, 1.9).
3. The postmark's words over art: JAISALMER and 2028 must sit on the flat 25 % sky (wedding) or on the
   unhatched sunlit sand (save-the-date), never on hatching or dark tint (contrast and the QA's busy check).
4. Hatching at phone size: 10 px pitch, 3 px minimum; check the phone render and the film frame for grey or
   moiré, especially where the killer bars (11 px pitch) meet engraved lines: keep them apart.
5. The four vignettes must read at 80 px on a phone: big shapes, three values, no detail below 4 px.
6. Stock-silhouette look (the camel above all): draw from structure (couched legs, the hump over the
   ribcage, the neck's S), and a saddle-cloth that says Rajasthan; no faces needed, no tourist clip art.
7. A crescent moon by habit: it must be gibbous, about 63 % lit, lit side right (toward the set sun).
8. The text at x 80 on the wedding card is 8 px from the film's 72 px line and exactly on the studio's 80 px
   margin; check the QA reports no edge warning.
9. The deep violet foot (about 450 px) must read as calm ground, not as a missing element.
10. "Thursday 3 to Sunday 6 February 2028" (36 characters) is over the 34-character guideline; used verbatim.

### 1.9 Deliberate departures from the slate's geometry (facts and words are verbatim)

- **The strip is 344 px tall, not 320** (stamps 220 × 330 intact, frames 204 × 314). With a 260 px ring
  wholly on the paper (the slate's "so the postmark lands on paper"), a 320 px strip forces the ring's lower
  arc through the Wedding stamp's label: a line through the word "Wedding". 344 px is the least height that
  keeps the ring on paper and 6 px clear of the label caps (computed: ring bottom 275, label cap top 281,
  descender 319, frame 325–329, intact paper to 337, notch 344, all from the strip's top).
- **The paper starts at y 136, not 150**, and the text column is at x 80, not 72: x 80 is the studio's
  margin, and the column is still flush with the strip's paper edge (its notch line is at x 79).
- **The 12 px gutters and 10 px margins become perforation rows**: adjacent stamps share one row of whole
  holes on the perforation line (x 306, 540, 774), the way se-tenant stamps do; the strip's outer edge is torn
  through its holes. Two separate rows 12 px apart with 14 px holes would merge into slots.
- **The save-the-date stamp is centred on the card** (the slate gives its y only), with the text flush with
  its left edge, the same rule as the wedding card.
- **The killer bars on the save-the-date run left** from the ring: with the ring over the lower right, bars to
  the right would be stubs of about 50 px before the stamp's edge cuts them.
- **The starved ink is my own seeded speckle**: `Craft.dots` draws a frame of beads round a rectangle, not a
  scatter, so it cannot make the speckle mask the slate names.

## 2. The build (7 December 2026): what changed from the plan, and why

### 2.1 Final geometry (px on the 1080 × 1920 card)

**Wedding card**

| element | x | y | notes |
|---|---|---|---|
| strip, perforation line to perforation line | 72–1008 | 110–464 | 936 × 354: four 234 × 354 cells; whole holes on the inner lines x 306, 540, 774; the outer edge torn through its holes |
| perforation | | | 14 px holes; pitch 21.27 along a 234 px side (11 intervals) and 22.13 along 354 (16), so every corner has a true hole |
| intact paper of each stamp | 220 wide | 117–457 | 220 × 340 |
| vermilion frame | outer edge 18 px inside the paper | 135–439 | 4 px, its own plate, offset (0.8, −0.6) from the blue |
| vignette | 164 wide, 6 px inside the frame | 145–373 | three flat tints of engraving blue and the paper |
| stamp label | centred in its cell | top 382, caps 392–421 | Outfit SemiBold 40 px, engraving blue |
| postmark | centre (657, 253) | ring 123–383 | outer ring 260 across, 4 px; inner 236 across, 3 px; 7 px clear of the label caps |
| JAISALMER / 2028 | box 527–787 | tops 233 / 282 | JAISALMER's caps centred on the ring's horizontal diameter |
| text column | x 80 | 494–1469 | flush with the strip's notch line (x 79) |

Text tops: weekend line 494 (ink 504–540) · killer bars 558–611 · "The Wedding Weekend" 617 (ink 628–688) ·
hosts 732 / 780 / 828 · request 876 / 924 (ink to 970) · names 1054 (ink 1065–1160) · date 1247 (ink
1255–1294) · time 1311 / 1359 · venue 1423 (ink to 1469). Clear air: 40 px from the strip to the weekend line,
18 px either side of the bars (slate: 16), 59 px from the title to the hosts, 95 px above and below the names
(whose letters are 96 px tall). The date's ink ends at y 1294, inside the 600–1300 band.

**Save-the-date**

| element | x | y | notes |
|---|---|---|---|
| stamp, perforation line to perforation line | 240–840 | 98–818 | 600 × 720, set square, centred on the card's width |
| perforation | | | pitch 22.22 along 600 (27 intervals) and 21.82 along 720 (33) |
| intact paper | 247–833 | 105–811 | |
| vermilion frame | outer edge 24 px inside the paper | 129–787 | 6 px |
| engraving | 285–795 | 143–773 | 510 × 630, 8 px inside the frame |
| postmark | centre (650, 628) | ring 498–758 | five killer bars, x 226–508 on y 628, cut by the torn edge |
| text column | x 248 | 888–1432 | flush with the stamp's notch line (x 247) |

Text tops: names 888 (ink 897–975) · SAVE THE DATE 1044 (ink 1055–1082) · Saturday 1110 (ink 1121–1180) ·
5 February 2028 1190 (ink 1199–1298) · Jaisalmer, Rajasthan 1338 · Invitation to follow 1394 (ink to 1432).
Clear air: 81 px from the stamp to the names and 80 px from the names to SAVE THE DATE (letters 79 px tall).

### 2.2 Departures from the plan in section 1

- **Strip y 110–464 (354 tall), not 136–480 (344).** With the ring centred on the Wedding stamp (x 657, so
  JAISALMER's 214 px sit on its 220 px of paper and not over the perforation, which the plan's x 665 did), the
  ring was exactly tangent to the neighbouring stamps' frames at an 8 px inset. The frames moved to 18 px inside
  the paper (10 px clear of the ring), the vignettes shrank to 164 × 228, and the strip grew to 354 so the label
  still clears the ring. The strip moved up to y 110 so the text groups below keep their air.
- **The save-the-date stamp is at y 98–818**, not 136–856, with a 24 px frame inset and a 510 × 630 picture:
  this gives one name-height of air above and below the names while the date stays above y 1300.
- **No cross-hatching.** The slate and the plan cross-hatch the shadows; on a 10 px pitch the crossing strokes
  read as a fence, then as fir trees, at phone size. The tone is carried instead by line width (3 px in the
  light to 6 px in the lee) and by short lee-shading strokes between the contour lines, fading with distance.
  Nothing on the canvas repeats finer than 10 px. `E.cross` is kept in the API and is empty.
- **Sangeet is one bastion, close.** Several small bastions at 164 px read as a European castle (rectangular
  towers), and a row of merlons read as tombstones. The final vignette is one round bastion of the fort (a
  drum with a batter, its parapet's arc seen from below, seven kangura merlons narrowing as they turn away),
  lit on its left by the moon, its dark side set against the curtain wall in half-shade (the wall rises to
  the parapet, so the dark drum never meets the night sky), on an angular rock. The moon is the waxing gibbous
  of 4 February 2028 (new moon 26 January 15:14 UTC, so about 9 days old and about two-thirds lit by 8 pm IST),
  lit on the right, toward the set sun.
- **The tents are ridge tents seen end-on** (canvas front, the side in shade, a dark door), standing on the
  sampled crest of the near dune; the first draft read as houses.
- **Gum shadow**: #1a1324 offset 1 px on violet; #bdb19a offset 1.5 px on stone, so the torn edge reads on the
  light ground at phone size.
- **The postmark's words are #463c55**, a shade lighter than the solid ring ink, so they read as part of the
  85 % strike rather than as type laid over it.
- **Data groups**: the postmark's words and the four stamp labels are group 3, not 1. The engine's close keeps
  only group 3 and the date, so with group 1 the film ended on an empty ring and four unlabelled stamps; now the
  close holds the whole cancel and the labelled stamps with the names and the date. In the opening they arrive
  after the hosts, like a strike after the letter is written. Save-the-date: postmark words group 3, so SAVE THE
  DATE (group 2) is the first line to arrive after the poster.

### 2.3 Render rounds (each round: out/sheet.png and out/sheet-phone.png, then zoomed crops)

1. Geometry and drawing: ring tangency (above); Mehendi's tree showed white stripes where overlapping subpaths
   of opposite winding cancelled under the nonzero rule, so each limb and pad is its own path; tents read as
   houses (redrawn).
2. Sangeet redrawn as one bastion; lens-shaped rock patches read as water (now angular facets). The
   engraving went through four versions: shade edges as vertical posts (a fence), cross-hatching (fir trees),
   a crisp brink (pyramids), and the final lee shading with depth decay.
3. Title-to-hosts spacing was 41 px (strip moved up, text re-spaced); the save-the-date's ripples made regular
   rows with gaps; the far crests softened; the save-the-date's gum shadow darkened. Crops: STD text at 1:1,
   divider and title at 2:1, the cancels at 1.5–2:1, the moon at 4:1.
4. The drum's dark side merged with the night sky above the wall (wall raised, drum lowered); film contact
   sheets showed the empty ring at the close (groups changed).
5. Self-review fixes for P16 (2.1's clear-air figures), then the final render with PDFs: **0 problems,
   0 warnings** on both cards; a greyscale copy of the phone sheet still reads.

Film contact sheets (both `warnings: []`): `films/16-postmark-edition/out/contact.png` (32 frames, 31.4 s:
open, wedding, close) and `films/16-postmark-edition-save-the-date/out/contact.png` (16 frames, 15.6 s).
Frame 0 of both is the poster: the stamps, the empty cancel ring, "Rhea & Aman" and the date. Text arrives
group by group (weekend line, bars and title; hosts and request; the cancel's words, labels and names; time and
venue); the stamps never move (parallax 0); one transition (fade); the main film ends held on the labelled
strip, the complete cancel, the names and the date; the cut ends held on the whole save-the-date.

## 3. Self-review against brief §2 (both cards)

How I looked: full renders at 100 %, the phone sheet, zoomed crops (2–4×) of every vignette, both cancels,
the bars, the engraving, the hero lettering and every small line, the text-free `.art.png`, a greyscale copy
of the phone sheet, and both film contact sheets. Measurements are from the final renders.

### 3.1 "Does it look AI-made?" (any yes is a must-fix)

| item | wedding | save-the-date | evidence |
|---|---|---|---|
| A1 one-hue ramp | no | no | k-means (6, 64 × 64): wedding #2d243f 61.5 %, #dfd4cd 9.6 %, #686170 9.1 %, #494157 9.1 %, #241a38 5.9 %, #9d9da4 4.8 %; STD #eae4d7 70.2 %, #a0a5ac 7.7 %, #c1bdbc 7.5 %, #dbd3cb 7.1 %, #f4efe3 6.1 %, #697587 1.3 %. The mid clusters are downsampling blends of type and ground; at full size the cards are a flat field (80 % violet, 81 % stone) plus flat inks: blue in three tints, vermilion, violet-black, cream. |
| A2 impossible light | no | no | sun and moon are flat paper discs; no glow, rays, vignette or golden cast |
| A3 gradient metal | no | no | no metal |
| A4 AI palettes | no | no | violet #2e2440 and stone #efe9dd; nothing pure white or black |
| A5 near-repeats | no | no | holes on an exact pitch per side; the four frames identical; bars in step; only the torn teeth vary (±1 px, seeded), as torn paper does |
| A6 broken geometry | no | no | rings close; every corner has a true hole; engraved lines taper at their ends, no blobs |
| A7 mush at zoom | no | no | at 2–4× the ribbons, tints and holes are clean |
| A8 inconsistent hand | no | no | strokes 3 / 4 / 6 px, engraving 3–6 px by tone; no ink filter on rules or rings (the starved ink is a seeded mask) |
| A9 structural nonsense | no | no | tents stand on the dune's crest, the bastion on its rock, the camel's legs fold under it; nothing hangs |
| A10 motif soup | no | no | one motif: stamps of one issue with one cancel; the vignettes are four views of one place; focal point the cancelled stamp; nothing in the text zone |
| A11 figures | no | no | no people, hands or deities; one couched camel, no face detail |
| A12 mash-up | no | no | all Jaisalmer and the Thar: khejri, the fort's bastion, Sam's dunes and camp, a camel with a Rajasthani saddle-cloth |
| A13 Western stand-ins | no | no | no seal, vellum, ribbon or envelope; the stamp is never opened |
| A14 pseudo-text | no | no | the cancel's words are live text; no letter-like marks in the art; no emblem, "India", "Postage" or value |
| A15 blank arch | no | no | |
| A16 wrong facts | no | no | 3 Feb 2028 is a Thursday, 5 Feb a Saturday, 6 Feb a Sunday; no numeric date; one date order throughout; "at" on the ceremony time |
| A17 boilerplate | no | no | slate lines only; no exclamation marks |
| A18 template furniture | no | no | no icons, calendar, QR or badges |
| A19 type effects | no | no | flat type, no shadow or outline |
| A20 type sprawl | no | no | two families; three sizes per card (120/60/40 and 100/60/40); no script |
| A21 upscale artefacts | no | no | no raster images; all vector |
| A22 fake material | no | no | two paper stocks (the card and the stamp paper, as a real stamp on a card has), each with its own tooth, and a light seeded grain of similar strength (0.08–0.14) on each ink plate; felt at 100 %, not seen |
| A23 flatlay mock-up | no | no | |
| A24 one image, many functions | no | no | strip of four flat-tint stamps against one engraved stamp |
| A25 film tells | no | no | contact sheets: stamps static, fade only, text fades up and names are written, held last frame. The score is rendered centrally and not judged here. |

### 3.2 Premium craft (any no is a should-fix; (must) items must pass)

| item | wedding | save-the-date | notes and what I did |
|---|---|---|---|
| P1 one idea | yes | yes | the weekend as a stamp issue; hero: the cancelled strip / the one big stamp |
| P2 empty paper | yes | yes | about 80 % calm ground; site text zones 86 × 68 % and 70 × 50 % (above the 55 × 45 % floor) |
| P3 flat-ink economy | partly | partly | inks: blue (three tints of one ink), vermilion (frames only, about 0.8 % of the card), violet-black cancel; four colour families. **The ground is 80 % (wedding) and 81 % (STD) of the card, above the 50–77 % band.** Not changed: the slate fixes the layout (the strip over a twelve-line list; names and date held in y 600–1300), so the foot below the list is ground on both cards. Listed for the reviewer. |
| P4 honest grounds | yes | yes | tinted violet, warm stone, cream stamp paper |
| P5 construction logic | yes | yes | perforation pitch derived per side so every corner has a hole; se-tenant rows shared; engraving on a 10 px pitch; bars 11 px pitch, 40 px wave; the off-centre cancel and torn edge are deliberate and appear once |
| P6 one hand | yes | yes | one stroke family on both cards |
| P7 deliberate imperfection | yes | yes | vermilion plate offset (0.8, −0.6); teeth ±1 px and starved ink from `Craft.rng`; a 16 % ghost strike offset (1.2, 0.8); identical in every render |
| P8 named tradition | yes | yes | philately drawn to its rules (se-tenant strip, line engraving, perforation, a hand-struck cancel that ties stamp to paper and never prints in a hole) and the Thar's own objects |
| P9 museum art | n/a | n/a | none used |
| P10 metal | n/a | n/a | none |
| P11 hierarchy | yes | **no** | wedding 120 : 40 = 3 : 1. **STD 100 : 40 = 2.5 : 1**, below 3 : 1: the slate's ladder; 120 px names would run from x 248 to x 1009, past the 80 px margin. Kept and reported. Hierarchy is built by size; weights only separate roles at the base size, as the slate asks. |
| P12 typographic detail | partly | yes | lining figures everywhere; Gloock's and Outfit's own ampersands; no quotes, ranges spelled "3 to 6" as the slate gives them. Outfit has no italic, so the connective "and" is Outfit Light rather than italic. |
| P13 date as a unit | yes | yes | "Saturday, 5 February 2028" in Gloock; STD "Saturday" over "5 February 2028" in Gloock |
| P14 scripts (must) | n/a | n/a | no non-Latin lines (slate) |
| P15 bilingual balance | n/a | n/a | |
| P16 air round the names | yes | yes | fixed in round 5: wedding 95 px above and below 96 px letters; STD 81 / 80 px round 79 px letters; text at x 80 and x 248; essential text inside x 72–1008 and y 144–1700 |
| P17 cultural precision (must) | yes | yes | Mrs. / Mr. throughout; no invocation (a family of any faith; the slate gives none); the family's own function names |
| P18 specificity | yes | yes | Jaisalmer's khejri, round bastion and kangura merlons, Sam's dunes and camp, a camel's saddle-cloth, the real moon of the Sangeet night |
| P19 completeness | partly | yes | date with weekday, "Pheras at sunset, 6:30 pm", venue and city; Sam Road and each function's time go in the WhatsApp message (slate). **"Thursday 3 to Sunday 6 February 2028" (36 characters) and "request the honour of your presence" (35) exceed 34**: verbatim slate lines, kept and reported. |
| P20 suite logic | yes | yes | one rule (the text column flush with the stamp paper's notch line), one set of inks, one cancel, one type ladder; the STD changes the ground, the picture's technique and adds the bars; each works alone |
| P21 phone legibility (must) | yes | yes | nothing under 40 px; QA 0 problems and 0 warnings (contrast included); the greyscale phone copy reads |
| P22 text-free art | yes | yes | wedding: the strip and a bare ring cancel over violet; STD: the stamp, ring and bars over stone; both calm, with the text area clear |
| P23 Canva-safe | yes | yes | every word live text with a role; two families; tracking 0.12em at most; the cancel's words 40 px at good contrast |
| P24 print-ready | yes | yes | all vector; no Canva Pro elements; Gloock and Outfit to be confirmed in Canva (slate) |
| P25 first and last frame | yes | yes | frame 0 is the poster with names and date; the film ends held; one transition; motion has a cause (writing, ink arriving); the score's cadence is judged centrally |

Fails and what was done: P16 fixed (round 5). P3 (ground share), P11 (STD ratio), P12 (no italic in Outfit)
and P19 (two 35–36 character slate lines) are left as they are, for the reasons given, and are reported in the
handover. No A-item failed.

## 4. Handover

- Files: `designs/16-postmark-edition/` (`wedding.html`, `save-the-date.html`, `assets/postmark.js`,
  `design.json`); renders in `out/` (both PDFs made); film contact sheets in `films/16-postmark-edition/out/`
  and `films/16-postmark-edition-save-the-date/out/`.
- For another destination: redraw the four vignettes (`PE.vignette.*`) and the engraving (`PE.engraving`),
  change the cancel's city (grow the ring for a longer name, never shrink the type) and recompute the moon
  for the Sangeet date.
- Open for the reviewer: the calm foot below the list on both cards (about 450 px), the STD's 2.5 : 1 hero
  ratio, and the empty cancel ring in the website art and in film frame 0 (the cancel's words are live text,
  so they arrive with the text).

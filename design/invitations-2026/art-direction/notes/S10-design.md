# S10 Marine Drive Deco: design notes (designer, stage 1: the system and the wedding card)

## 1. Plan (written before building)

**The idea in one sentence.** Every card is the same flat, measured elevation of a Marine Drive Deco front: a pastel
plaster wall that carries the text, a brass ship-rail crowning it and a terrazzo plinth grounding it, repainted for the
hour of each function. The wedding card is the base façade at dusk-rose; each function card changes the wall colour and
adds one flat detail of its hour.

### 1.1 Grid and margins (px on the 1080 × 1920 card)

- **Module M = 90 px, 12 across** (x = 0, 90 … 1080). The façade is set on it vertically too: the rail starts one
  module from the top edge (y 90) and is one module tall (deck at y 180).
- **Text column x 72–1008, every line centred on x 540**, all text ≥ 80 px from the edges. Longest lines: names
  613 px (x 233–846), time line 678 px (x 201–879).
- **Bands, top to bottom:**
  - y 0–90: plaster above the rail (one module);
  - y 90–180: the ship-rail (crown);
  - y 180–207: three speed-line grooves (lines at 180, 192, 204), full width. The rail's flanges stand on the first
    line, which is the deck (revised in round 2: with the grooves at 192 the rail floated above them);
  - y 207–1624: the wall that carries the text;
  - y 1624–1651: three grooves again (1624, 1636, 1648), so the brass strip at 1660 is the fourth line of the same
    12 px rhythm (revised in round 2; the plan had 1621–1648);
  - y 1660–1920: the terrazzo plinth (the slate's band), a 3 px brass strip along its top edge and vertical 3 px brass
    strips every 360 px (x 360 and 720, the midpoints of the rail's bays).
- **Vertical text plan (baselines, adjusted in the render rounds):** plate ≈ 400; hosts three lines at 54 px pitch;
  the invitation two lines, 72 px after the hosts; names "Zenobia" / "& Neil" at 140 px pitch with about one cap height
  (98 px) of clear air above and below; date and time as a pair (54 px); venue and address as a pair, 84 px after the
  time. Names and date ink inside y 600–1300; nothing essential outside y 144–1700. Final (round 2, centred
  optically on the wall y 207–1624): plate 420; hosts 546, 600, 654; invitation 726, 780; names 975, 1115; date 1245;
  time 1299; venue 1383; address 1437.

### 1.2 Stroke family (px)

| Element | Weight | Notes |
|---|---|---|
| Ship-rail tubes (3) | 5 | flat brass, a 2.5 px darker brass tone along each lower (inner) edge; centrelines 30 px apart |
| Stanchions | 5 | flat brass, every 120 px at x 180 … 900 (7), from the top tube's centre line (y 92.5) to the deck (y 180); a 21 × 4 flange at each foot and under each end post |
| Rail ends | 5 | revised in round 2 (the plan's three concentric bends read as a bed-end): the top tube alone bends down a quarter circle of outer radius 90 (one module) round (180, 180) and (900, 180) and lands on the deck at x 90–95 and 985–990 as the end posts; the two lower tubes run straight and die into the bend under it (they end on its centre line, x 114 / 966 and 97 / 983) |
| Speed-line grooves | 3 | three lines, 9 px clear between them (12 px pitch); the wall at 76 % (#b6a09d on rose; 84 % vanished on the phone), never brass |
| Terrazzo brass strips | 3 | flat brass, the top edge and every 360 px |
| Sea line (Reception) | 3 | the film's minimum for rules |
| Porthole rims (Sangeet) | 5 | brass, round the 120 px cream glass |

One family: 5 px for brass tubes and rims, 3 px for grooves, strips and the sea line. No hairlines anywhere (the film
needs 3 px), no outlines on flat fills.

### 1.3 Motif vocabulary and the shared script (`assets/marine.js`, `window.MD`)

Bombay's own Deco only: ship-rail, speed-line grooves, terrazzo with brass strips, and per function a sun disc, palm-frond
shadows, portholes, a sea line. No sunburst, no fan, no ziggurat, no named building, no foil. Everything orthographic,
flat, no shading, no light effects.

- `MD.M`, `MD.W`, `MD.H`, `MD.CX`; `MD.LW` (the stroke family above); `MD.G` (all the measured geometry: rail,
  grooves, terrazzo, text column).
- `MD.palette(fn)` → the colours of a card (`wall`, `ink`, `brass`, `brassDark`, `groove`, `shadow`, `cement`,
  `chips`, `float`, and `sun`, `glass` or `sea` where the function has one) from the slate's per-function table; `fn`
  is `wedding | haldi | mehendi | sangeet | reception`. `MD.build(fn)` fills `#wall`, `#facade` and `#plinth`.
- `MD.wall(P, {seed})` → the `#wall` layer: the plaster as one flat colour with a 3 % float texture (low-frequency
  cloud plus fine sand, clipped to the wall so the film's layer export carries no stray noise).
- `MD.rail(P)` → the ship-rail (tubes, darker lower edges, stanchions, flanges), as one brass plate with a fixed
  plate offset (`Craft.misregister`) and print grain.
- `MD.grooves(P, y)` → three speed-line grooves whose first line starts at `y`; `MD.G.grooves.top` and
  `MD.G.grooves.plinth` are the two standard positions.
- `MD.terrazzo(P, {seed})` → the plinth: white cement, chips placed by Poisson-disc sampling from `Craft.rng(88)` in
  three sieve sizes (22–30, 12–18, 6–10 px), convex polygons of 4–7 sides at least 3 px apart, in the palette's chip
  colours, cut around the brass strips; the chips are its own plate, offset a pixel from the strips. Revised in round
  2 (round 1's chips were rounded, sparse "confetti" at 22 % cover with a loud red): angular stones dropped largest
  first, each kept only if an exact polygon test finds it at least 3 px clear of every chip and of the strips (checked
  on all pairs: least clearance 3.01 px), so small chips settle between large ones (1 277 chips, 38 % cover); grey
  55 %, dusty rose `#b0736a` 27 %, black 18 % and only up to 16 px across (black is pepper, never a large stone).
- Per-function details (drawn flat; each returns SVG for the `#hour` layer): `MD.sun(P, {cx, cy, r})` (Haldi's
  noon disc), `MD.fronds(P, {…})` (Mehendi's palm-frond shadows, 8 % darker than the wall), `MD.porthole(P, {cx, cy})`
  (Sangeet: 120 px cream glass in a 5 px brass rim, glazed with a 3 px brass cross [finisher, W1: now one upright 3 px
  bar; the cross is gone from the script, see S10-fixes.md]: added while testing, because
  plain cream discs read as buttons), `MD.seaLine(P, {y})` (Reception: a 3 px line across the wall).
- Every layer's defs carry their own id prefix (`wall-`, `fac-`, `pl-`, `hr-`), so the SVG layers share one document.

Layers, in drawing order: `#wall` (depth 0), `#hour` (depth 0: details that lie on the wall, under the rail; function
cards only), `#facade` (depth 0: rail, grooves), `#plinth` (depth 0: terrazzo). Parallax is 0, so depth only names
the layers.

### 1.4 Type scale

Two families, three sizes (the slate's ladder 140 / 80 / 40). Limelight never below 80 px and never for figures; Jost
sets every figure (lining by default; `lining-nums` set anyway).

| Role | Family | Size | Line-height | Tracking | Colour |
|---|---|---|---|---|---|
| Names, wedding ("Zenobia" / "& Neil", stacked) | Limelight | 140 | 1.0 (140 px pitch) | 0 | ink |
| Name plate, wedding ("The Wedding") | Limelight | 80 | 1.0 | 0 | brass (4.17:1 on rose: display only) |
| Name plate, function cards | Limelight | 140 | 1.0 | 0 | brass on light walls, `#c9a25a` on the night wall |
| Names, function cards ("Zenobia & Neil", one line) | Limelight | 80 | 1.0 | 0 | ink |
| Hosts, time, address | Jost 400 | 40 | 1.35 | 0 | ink |
| Invitation line, connective "and" | Jost 300 | 40 | 1.35 | 0 | ink |
| Date | Jost 500 | 40 | 1.35 | 0 | ink |
| Venue (capitals) | Jost 500 | 40 | 1.35 | 0.12em | ink |

Hierarchy comes from size (140 : 40 = 3.5 : 1), case (the venue's capitals) and space; weight shifts are small.

### 1.5 Colour per function (from the slate)

| Card | Wall | Ink | Brass | Groove tone | Terrazzo |
|---|---|---|---|---|---|
| Wedding | rose `#efd3cf` | `#1d1b1e` | `#8a5a26` | wall × 0.76 `#b6a09d` | grey `#9c8f86`, dusty rose `#b0736a`, black `#1d1b1e` chips on cement `#e9e4dc` (the mood's "grey-red") |
| Haldi | lemon `#f2e2a0` | `#1d1b1e` | `#8a5a26` | `#b8ac7a` | as the wedding |
| Mehendi | mint `#cfe2d2` | `#1d1b1e` | `#8a5a26` | `#9daca0` | as the wedding |
| Sangeet | ink-blue `#1d2a48` | cream `#f1e9d8` | `#c9a25a` | lighter: cream mixed in at 16 %, `#3f495f` | as the wedding (the plinth does not change at night) |
| Reception | sea-grey `#c8d1da` | `#1d1b1e` | `#8a5a26` | `#989fa6` | "white terrazzo": `#f7f4ee` 40 %, grey 35 %, `#c9c2b8` 15 %, black 10 % (pepper) |

The brass `#8a5a26` (3.8–4.5:1 on the light walls) is for the rail, strips, rims and Limelight at 80 px or more only,
never for small text. The site palette uses a darker brass `#6a4419` (6.07:1 on rose) and a warm grey `#5b4744`
(6.13:1) for the website's own text.

### 1.6 How the four function cards vary the system

They keep the rail, both groove sets, the terrazzo, the text column and the type ladder; the plate becomes the hero
(Limelight 140, brass) over one invitation line, then Zenobia & Neil (Limelight 80, one line, 611 px), date, time,
venue, address and one optional line, names and date inside y 600–1300. Each repaints the wall and adds one flat
detail of its hour:

- **Haldi** (lemon, noon): a flat sun disc on the axis behind the rail, cropped by the top edge (the sun at noon is
  overhead); "Wear yellow".
- **Mehendi** (mint, afternoon): palm-frond shadows 8 % darker than the wall, falling in from one top corner, cropped by
  the card edge (the one deliberate asymmetry of the suite).
- **Sangeet** (ink-blue night, cream ink, brass `#c9a25a`): three 120 px cream portholes in 5 px brass rims on the
  wall, glazed with a 3 px brass cross [finisher, W1: now one upright bar], lit by being cream, never by a glow;
  "Dress code: Deco glamour".
- **Reception** (sea-grey dusk): a 3 px dusk sea line across the wall and white terrazzo; the joint hosts' line.

### 1.7 Film block

From the slate: `preset` charukeshi-santoor, `tonic` Bb, `seed` 88, `transition` fade, no arch, `particles` none
on every scene (open, wedding, haldi, mehendi, sangeet, reception, close), `parallax` 0, `vignette` 0, `shimmer` 0,
`grain` 0.02, `paper` `#efd3cf`, `gold` `#8a5a26`. No `order`: the functions run haldi, mehendi, sangeet, wedding,
reception, which is the engine's default and the dates' order. Treatment T3: the façade is complete at frame 0 and
only the type moves; no divider anywhere. The name plate is `title` with `data-group="1"`, so the type arrives top to
bottom (plate, hosts and invitation, then time, venue and address round the names and date that are there from frame
0). Engine hooks: none ("Central decision": the portholes lighting one by one and the tracking settle).

### 1.8 Risks I will watch

1. Flatness: no perspective, no shading, no glow; the rail's darker edge is a printed tone, not a highlight.
2. Generic "Gatsby" deco: no fans, sunbursts, black-and-gold or chrome; the motifs stay Bombay's own.
3. Limelight's thin joins at 80 px (the plate): check at 300 %; never figures in Limelight.
4. Brass contrast on light walls: rails, rules and Limelight ≥ 80 px only.
5. The terrazzo turning into confetti or noise (A7, A22): chips must read as polished stone, angular, flat, with a
   minimum gap, at three sieve sizes, calm enough to be a plinth.
6. The grooves vanishing at phone size (3 px lines at 0.36 scale): tune the groove tone on the phone render.
7. Eleven lines of 40 px Jost reading as one grey block: group them with space, not with more sizes.
8. A recognisable building: the elevation stays generic (no name, no address on the art).
9. Looking like D20 (a wall over a laterite plinth): keep the rail, grooves and terrazzo strips as the identity.
10. The film: names and date on frame 0, the plate arriving first, nothing doubled or cut.

## 2. Render rounds (wedding card)

**Round 1** (0 problems, 0 warnings). Full card, phone render, crops of the rail at 2:1, the plate at 300 % and the
terrazzo at 2:1. Seen: the three concentric rail bends read as a bed-end or a rainbow bracket, and the rail floated
above the grooves; the grooves (wall × 0.84, 1.40:1) all but vanished on the phone; the terrazzo was rounded confetti
(623 chips, 22 % cover) with a loud red oxide; the text block sat high (about 120 px above the plate, 180 px below the
address). The Limelight plate at 300 %: joins about 3 px, clean; the names strong. Plaster float measured at 1.0 %
luminance deviation: felt, not seen.

**Round 2.** Changed: the rail (one bent top tube, lower tubes dying into the bends), the grooves moved to the deck
(180) and to 1624 so the strip completes their rhythm, groove tone wall × 0.76, angular chips with an exact 3 px
polygon clearance (38 % cover), the rose chip toned down to `#b0736a`, the text block lowered 20 px. Looked at the full
card, the phone render, the rail at 2:1 and 3:1, the strip junction at 3:1, the terrazzo at 2:1, the wall at 1:1 and
3:1, and every 40 px line at 2:1 and 3:1 (kerning, the spaced middle dot and the tracked capitals are clean). Seen:
large black chips read as holes, so black is now pepper only (up to 16 px across); re-rendered and re-checked the
plinth at 1:1 and 2:1.

**Round 3.** Chips set to 4–7 sides as the slate says (4–6 in round 2). Looked at the text-free art (a complete
façade with a calm wall), a greyscale copy (reads), the terrazzo at 2:1. Final render with PDF: **0 problems, 0
warnings**; text zone 67 % × 62 %; contrast: plate 4.12:1 (worst 4.01, needs 3), every ink line 11.66:1 or more.

**System test (scratch only, not delivered).** The four function cards built on `MD` in scratch pages to test the
shared functions. Fixed in `marine.js`: the night wall's float read at 5 % (amount 0.7 → 0.4); plain cream portholes
read as buttons (now glazed with a 3 px brass cross, `bars` [finisher, W1: now one upright bar]); frond tips were bare sticks (leaflets now run to the
tip); fronds were one non-zero path whose mirrored leaflets could cancel (now one path per part).

## 3. Film contact sheet

`make-film.cjs … --contact-only`: no warnings; three layers (wall, facade, plinth) and ten text images exported clean,
nothing doubled or cut. Frame 0: the finished façade with Zenobia & Neil and the date. Then the plate (group 1) at
1 s, hosts and invitation at 2–3 s, time, venue and address at 3–4 s; a fade at 9 s into the card scene, which builds
in the same order; the close at 22 s brings the names and date back over the bare façade and holds them to the end
(30.7 s, 78 bpm, charukeshi-santoor in B♭). One transition type (fade), no particles, no vignette, parallax 0.

## 4. Self-review against brief §2 (wedding card; the system where noted)

**A-items (any yes is a must-fix)**

- A1 One-hue ramp: no. k-means (6 on 64 × 64): `#edd2ce` 82 %, `#d1bab7` 7.7 %, `#af9b99` 6.7 %, `#7a6d6d` 1.4 %,
  `#1d1b1e` 1.1 %, `#443e3f` 1.1 %. There is one flat field (79 % of pixels within 12 of the wall); the mid clusters are
  the terrazzo blurred by the downsample; the ochre brass is a separate hue but under 2 %. Pass, noted: the card is warm
  and nearly monochrome by intent.
- A2 Impossible light: none (no glow, halo, vignette; film vignette 0). Pass.
- A3 Gradient metal: brass is flat `#8a5a26` with a printed 2.5 px darker tone on each tube's lower edge, grain only.
  Pass.
- A4 Known AI palettes: rose plaster is none of them; no pure white or black. Pass (Haldi: stage 2 must run k-means on
  lemon plus a yellow sun).
- A5 Near-repeats: the rail is computed from `MD.G` and exactly mirrored; stanchions, strips and grooves on exact
  pitches. Terrazzo is a poured, random floor, not a repeat. Pass.
- A6 Broken geometry: every joint resolved (lower tubes end on the bend's centre line under the top tube, posts meet
  the top tube's centre line, flanges on the deck line); chips checked pair by pair, least clearance 3.01 px, none
  touching a strip. Pass.
- A7 Mush at zoom: at 300 % the rail, grooves and chips are crisp polygons. Pass.
- A8 Inconsistent hand: one family, 5 px (tubes, posts, rims) and 3 px (grooves, strips, sea line, glazing bars); no
  ink filter, only `Craft.misregister` and grain. Pass.
- A9 Structural nonsense: nothing hangs from nothing; the rail stands on the deck line on flanges. Pass.
- A10 Motif soup: rail, grooves, terrazzo: three architectural motifs, no props in the text zone. Pass. Stage 2: a
  function card adds one hour detail; treat the façade as one motif and add nothing else.
- A11 Figures: none. Pass.
- A12 Cultural mash-up: one city's Deco vocabulary, nothing religious. Pass.
- A13 Western stand-ins: none. Pass.
- A14 Pseudo-text: no letters in the art; the plate is live text. Pass.
- A15 Background blank: no arch; a façade with crown and base. Pass.
- A16 Wrong facts: 12 February 2028 is a Saturday (computed; also 9, 10, 11, 13 Feb = Wed, Thu, Fri, Sun); "Ceremony
  at 6:30 pm"; no numeric date. Pass.
- A17 Boilerplate: none. Pass.
- A18 Template furniture: none. Pass.
- A19 Type effects: none; the venue is typed capitals tracked 0.12em, no faux caps. Pass.
- A20 Type sprawl: two families, three sizes (140, 80, 40). Pass.
- A21 Upscale artefacts: all vector. Pass.
- A22 Material: one plaster float on the wall (about 1 % luminance deviation), one print grain (`MD.GRAIN` 0.12) on
  every printed plate, the cement's sand from the same float filter. Pass.
- A23 Flatlay: none. Pass.
- A24 One image, many functions: each function repaints the wall and adds one hour detail (tested in scratch). Pass for
  the system.
- A25 Film tells: no particles, fade only, held last frame; the music and engine are central. Pass for what I control.

**P-items (any no is a should-fix unless marked must)**

- P1 One idea: the same Marine Drive façade at another hour; the names lead. Pass.
- P2 Empty paper: text zone 67 % × 62 % (target about 70 × 60), calm ground 79 %. Pass.
- P3 Flat-ink economy: one ground (79–82 %), ink and brass; but the terrazzo brings cement white, stone grey and dusty
  rose, so six colour families in all where the brief asks 3–5. Partial: kept because the slate specifies the terrazzo;
  its rose is the wall's hue and its black is the ink, which keeps it quiet. Fix if a reviewer insists: grey and black
  chips only (drop the rose).
- P4 Honest grounds: the direction's rose plaster, tinted ink. Pass.
- P5 Construction logic: 90 px module, rail pitch 30, stanchions 120, strips 360, a 12 px groove rhythm, exact
  symmetry. Pass.
- P6 One hand: 5 / 3 px across card and suite. Pass.
- P7 Deliberate imperfection: fixed plate offsets (brass 1.1 / −0.8 px, chips −0.6 / 0.5 px), seeded chips and float,
  identical every render. Pass.
- P8 Named tradition: Bombay Art Deco of Marine Drive (ship-rail, speed lines, terrazzo with brass strips). Pass.
- P9 Museum art: not used. n/a.
- P10 Restrained metal: brass is a flat ochre ink, not foil; the 3 px strips read on the phone. Pass, noted: strips are
  3 px, under the 5 px the brief asks of foil rules, because brass here is an ink.
- P11 Hierarchy: three sizes, hero : body 3.5 : 1, built from size, case and space; Jost Light / Regular / Medium is
  a mild weight mix the slate specifies. Pass.
- P12 Typographic detail: lining figures, a real Deco ampersand in "& Neil", spaced middle dot, capitals typed, "and"
  as a light connective. Pass.
- P13 Date unit: "Saturday, 12 February 2028" in one face and weight. Pass.
- P14 Scripts (must): no non-Latin line. n/a.
- P15 Bilingual balance: n/a.
- P16 Air around the names: 97 px above the cap top and 102 px below the baseline, one cap height (98) each side;
  every line at least 201 px from the sides. Pass at one cap height; a stricter reading (a 140 px line each side)
  would need 40 px more each side, which twelve lines cannot give without crowding the plinth.
- P17 Cultural precision (must): no invocation (culture-type.md §5.4), one honorific system (Mrs. / Mr.). Pass.
- P18 Specificity: Marine Drive's own Deco, no named building. Pass.
- P19 Practical completeness: weekday, "Ceremony at", "Dinner to follow", venue and city, twelve lines. Partial: the
  time line is 38 characters (guideline about 34); used verbatim from the slate. Fix if wanted: "Ceremony at 6:30 pm"
  over "Dinner to follow".
- P20 Suite logic: one grid, type ladder, date block and façade; each function changes the hour (wall and one detail).
  Pass for the system.
- P21 Phone legibility (must): details at 40 px, contrast 4.01:1 or more (plate, large) and 11.66:1 or more (text);
  the greyscale copy reads. Pass.
- P22 Text-free art: the façade alone is a complete, calm piece with a clear wall. Pass.
- P23 Canva-safe: all live text with roles, two families, tracking 0.12em. Pass, noted: Limelight is not confirmed in
  Canva's menu (slate); upload the OFL file to the Brand Kit or fall back to Italiana.
- P24 Print-ready: all vector; brass is its own offset plate group, separable for real foil. PDF rendered. Pass.
- P25 First and last frame: frame 0 is the finished poster with names and date; held last frame; one transition type.
  Pass for what I control.

## 5. Handover (stage 2: Haldi, Mehendi, Sangeet, Reception)

- Files: `assets/marine.js` (`window.MD`: geometry, palettes, every drawing) and `assets/marine.css` (the five palettes
  as `--wall/--ink/--brass` and the type classes). Start from a copy of `wedding.html` (same font link: Jost 300/400/500
  and Limelight; `craft.js`, then `marine.js`).
- Card: `<main id="card" class="fn-haldi" data-function="HALDI">` (`fn-mehendi`, `fn-sangeet`, `fn-reception`); SVG
  layers in this order: `#wall`, `#hour` (new), `#facade`, `#plinth`, all `data-depth="0"`. Script:
  `const P = MD.build('haldi'); document.getElementById('hour').innerHTML = MD.hourDefs() + MD.sun(P);`
- Hour details (palette first): `MD.sun(P, {cx: 540, cy: 60, r: 180})`; `MD.fronds(P, {fronds: [{x, y, angle,
  length}], seed})` (default three from the top-left corner, colour `P.shadow` = wall × 0.92, keep it); three
  `MD.porthole(P, {cx, cy, d: 120, bars: 2})` (tested at y 330 under the rail or y 1470 over the plinth, x 360 / 540 / 720
  over the strips; keep the bars, plain discs read as buttons); `MD.seaLine(P, {y, x0, x1})` (3 px; it may stop either
  side of the plate so the letters stand on the horizon).
- Fixed, never per card: `MD.G` (module 90; rail y 90–180; grooves 180 / 192 / 204 and 1624 / 1636 / 1648; terrazzo
  1660–1920, strips 360 / 720), `MD.LW` (5 px tubes and rims, 3 px grooves, strips, sea line, bars), the palettes,
  `MD.GRAIN`, `MD.PLATE`, the ladder 140 / 80 / 40 and the column x 72–1008 centred on 540.
- Type: plate = `tx deco deco140 brass`, role `title`, `data-group="1"` (box top = baseline − 112); one invitation line
  `tx light`, role `invite`, group 2; `Zenobia &amp; Neil` = `tx deco deco80`, role `names`, group 3, one line, 611 px
  (box top = baseline − 64); date `tx medium`, time `tx`, venue `tx medium caps` typed in capitals, address `tx`, the
  dress line `tx light` role `dress`, all group 4 (Jost box top = baseline − 41, 54 px pitch, 72–84 px between groups).
- Names and date inside y 600–1300. Tested baselines: plate 560, invitation 680, names 840, date 960, time 1014, venue
  1098, address 1152, dress 1236; centre the block on the wall (y 207–1624) when the detail is not at the top.
- Measured widths: Reception plate 770 px; "SEA BREEZE COURT, THE VERANDAH" 834 px (fits, 123 px from each edge);
  "At 11 in the morning · Brunch to follow" is 39 characters (over the 34 guideline, slate text). Reception hosts are
  "The Mistry and Advani families / request the pleasure of your company" (two `hosts`/`invite` lines).
- Each card may change: the wall (by its `fn-` class), its one hour detail and where it sits, the plate word, the
  block's height. It may not add motifs, sizes, families, glows or foil, or move `MD.G`. Run k-means on the Haldi (A4).
- `design.json`: add one `cards[]` entry per card (function, file, headline from the slate, and a `site` block like the
  wedding's: lettering "royal", emphasis "names", align "center", backdrop "none", and a palette checked at 4.5:1 on
  that wall; on the night wall ink `#f1e9d8` and accent `#c9a25a`). Leave the film block as it is (no `order`).

---

# Stage 2: the Haldi, Mehendi, Sangeet and Reception cards (designer, stage 2 of 2)

## 6. Plan (written before building)

**Starting point.** The system and the wedding card from stage 1 (sections 1–5). Before planning I ran two scratch
rounds of the four hour details on the system (sun position, frond spread, porthole height, three places for the sea
line), so the plan below rests on what read at about phone scale. What they showed: a full sun disc inside the wall
reads as an icon over the title, and a sun that crosses the deck reads as a sunset (or as a disc painted on the
plaster); a sea line low on the wall reads as a plain rule or, with a darker band under it, as a painted dado; the
portholes read well both under the rail and above the plinth; the stage-1 fronds were too small to give the Mehendi
its own mood.

### 6.1 One rule for the four function cards: the name plate never moves

Every function card sets its name plate (Limelight 140, brass, role `title`, group 1) on **baseline y 630 = 7
modules**, the same place on the same façade. In the film each fade then changes only the plaster, the hour detail and
the plate's word, while the plate itself stays put: the brief's "same façade at another hour" as continuity. The block
under it keeps the stage-1 rhythm: invitation +120, names +160, date +120, time +54, venue +84, address +54, the
optional line +84 (Jost box top = baseline − 41; Limelight 80 = − 64; Limelight 140 = − 112). The block runs from the
plate's ascender (y 522) to about y 1316, centred on the wall (207–1624, centre 915). The names (baseline 910, or 1018
on the Reception) and the date (1030 / 1138) stay inside y 600–1300.

Each card changes only what the handover allows: the wall (its `fn-` class), its one hour detail and where it sits,
the plate word and the block's height. No new motif, size, family, glow or foil; `MD.G` does not move.

### 6.2 The four cards

**Haldi**: lemon plaster `#f2e2a0` under a high noon; ink `#1d1b1e`, brass `#8a5a26`, sun `#e9b949`, grooves
`#b8ac7a`, the grey-red terrazzo. Mood: a sunny terrace morning.
- What it adds: the noon sun overhead, a flat disc of 4 modules (d 360) on the axis, cropped by the top edge and
  standing behind the ship-rail, its lowest point in the rail's last gap (y 167.5, between the third tube and the deck)
  so it never touches the deck: the sun is in the sky above the terrace, not painted on the wall, and high (a sun that
  meets the deck line is a sunset).
- Top to bottom: sun behind the rail · **Haldi** (630) · "Join us to bless" (Jost Light, `invite`) · **Zenobia &
  Neil** (Limelight 80) · Wednesday, 9 February 2028 (Medium) · At 11 in the morning · Brunch to follow · SEA BREEZE
  COURT, THE TERRACE (Medium capitals, 0.12em) · Marine Drive, Mumbai · Wear yellow (Light, `dress`).
- Optional line: "Wear yellow" (the slate's note).
- Check: k-means on the card (A4, the AI haldi wash): lemon and sun are one warm hue family, so the terrazzo, the ink
  and the brass must keep it well under the 95 % one-hue mark.

**Mehendi**: mint plaster `#cfe2d2` with palm-frond shadows `#bed0c1` (the wall at 92 %, the slate's 8 % darker),
brass `#8a5a26`, grooves `#9daca0`, the grey-red terrazzo. Mood: an afternoon on the verandah.
- What it adds: the shadows of a palm whose crown stands outside the card at the top left: four fronds from one point
  off the corner, larger than the stage-1 default so they read at phone size, falling across the parapet (under the
  rail) and down the left edge, clear of every text box (left of x 170 below y 500). The suite's one deliberate
  asymmetry and its one crop by the card edge (P5).
- Top to bottom: frond shadows · **Mehendi** (630) · "An afternoon of henna with" · **Zenobia & Neil** · Thursday,
  10 February 2028 · From 3 in the afternoon · Hi-tea · SEA BREEZE COURT, THE VERANDAH · Marine Drive, Mumbai.
- Optional line: none. The slate gives the Mehendi no dress code or note, and a dress code is the family's fact, not
  mine to invent; the card is the shortest of the set, which suits a relaxed afternoon.

**Sangeet**: ink-blue night plaster `#1d2a48`, cream ink `#f1e9d8`, brass lifted to `#c9a25a`, cream glass
`#f1e9d8`, grooves `#3f495f`, the grey-red terrazzo (the plinth does not change at night). Mood: the party.
- What it adds: three lit portholes (d 120, 5 px brass rims, glazed with a 3 px brass cross [finisher, W1: now one
  upright bar]), at x 360 / 540 / 720,
  that is on the axis and over the plinth's two brass strips (the midpoints of the rail's bays), centred at y 1470
  between the dress line and the plinth grooves: the lit windows of the hall at street level, where the party is. They
  sit low so the suite's details are not all at the top (the sun, the fronds and the sea line are high); the top of the
  card keeps the brass of the rail and the plate, "brass catching the light". Lit by being cream, never by a glow.
- Top to bottom: **Sangeet** (630) · "A night of music and dance for" · **Zenobia & Neil** (cream) · Friday,
  11 February 2028 · From 8 at night · NEPTUNE HALL · Churchgate, Mumbai · Dress code: Deco glamour · portholes.
- Optional line: "Dress code: Deco glamour" (the slate's note).

**Reception**: sea-grey plaster `#c8d1da`, ink `#1d1b1e`, brass `#8a5a26`, grooves `#989fa6`, and the white terrazzo
(`#f7f4ee`, grey, `#c9c2b8`, black pepper). Mood: the sea-facing hall at dusk.
- What it adds: the dusk sea line, a 3 px brass horizon across the whole wall at y 630, the plate's baseline, so the
  word Reception stands on the sea line like the letters of a Deco name sign on their bar, with the p's descender
  dropping below it. Full width (it never stops for the word), so the text-free art keeps a whole horizon. Tested
  against a low line (read as a plain rule above the plinth) and a low line with a darker sea band (read as a dado).
- Top to bottom: **Reception** on the sea line (630) · The Mistry and Advani families (Jost, `hosts`) · request the
  pleasure of your company / to celebrate (Jost Light, `invite`, two lines) · **Zenobia & Neil** (1018) · Sunday,
  13 February 2028 · From 8 at night · THE MOONSTONE ROOM · Worli Sea Face, Mumbai.
- Optional line: the joint hosts' line, which is the slate's note for this card ("to celebrate" is my connective, so
  the request reaches the names as one sentence, as "at the wedding of" does on the wedding card).

### 6.3 Words

The slate's facts verbatim (dates, times, venues typed in capitals as on the wedding card, addresses, notes). The
invitation lines are mine, one sentence per card, each written for its function and hour rather than one line
repeated: "Join us to bless" (the haldi is a blessing), "An afternoon of henna with", "A night of music and dance
for", and on the Reception the slate's hosts with "to celebrate". No hashtag: the wedding card does not carry it, so
the suite stays consistent. Times as the slate writes them ("At 11 in the morning", "From 8 at night"); "onwards"
nowhere.

### 6.4 Shared script and files

- `assets/marine.js`: `MD.G.plate` (the function cards' plate baseline, 630); the final hour details as the shared
  defaults (`MD.sun` d 360 at cy −12.5; `MD.fronds` the four-frond Mehendi arrangement), so the cards call them
  without numbers of their own; nothing in the wedding card's drawing changes.
- Four cards copied from `wedding.html` (same font link, `craft.js`, `marine.js`), each with `#wall`, `#hour`,
  `#facade`, `#plinth` (all `data-depth="0"`).
- `design.json`: four `cards[]` entries with `site` blocks (lettering royal, emphasis **event**, since on these cards
  the plate is the hero at 140 against the names at 80, as brief §3.4/§3.6 asks of the poster register; align center;
  backdrop none; palette checked at 4.5:1 on each wall). The film block stays as it is: the engine's default order
  (haldi, mehendi, sangeet, wedding, reception) is the dates' order (9–13 February), so no `order`.

### 6.5 Risks for stage 2

1. A24: four cards that are the same picture in four colours. Each hour detail must be big enough to carry its card at
   phone size (the fronds especially, at 8 %).
2. Template sameness from the constant plate: the hour details sit in different places (top, top-left corner, bottom,
   across the plate) and each card has its own invitation sentence.
3. The long tracked venue lines (779 and 834 px) against the short plate "Haldi" (402 px): check the hierarchy holds.
4. The sea line read as an underline: judge at phone size; the line must run to both edges.
5. Lemon and mint plaster float: check it is felt, not seen (A22), at 1:1 and on the phone.
6. Film: the plate must not jump between function scenes; nothing doubled; every scene reads.

## 7. Render rounds (the four function cards)

**Round 1** (0 problems, 0 warnings on all five). The four cards and their `design.json` entries built as planned.
Looked at the sheet, the phone sheet, each card at 1:1 (the sun at the rail, the plates, every 40 px line, the fronds,
the portholes at 1:1 and 2:1, the Reception's plate on its sea line, the white terrazzo at 1:1 and 2:1), the text-free
art and a greyscale copy of all four. Seen and measured:
- The Mehendi's lowest frond (angle 1.35, length 820) ran down beside the M of Mehendi, 28 px from its text box.
  Four variants measured in scratch (shadow mask against every text box); shortened to 740: every leaflet is now 38 px
  or more from every text box and the frond ends level with the plate. Set as the `MD.fronds` default.
- The portholes read as glazed round windows at phone size, not buttons; the sun as a sun; the fronds as palm shade.
- The Reception's line reads at phone size as a horizon the word stands on; the p's descender, in the same brass,
  passes through it cleanly. Kept: it is the slate's "3 px dusk sea line across the wall".
- Plaster float (luminance deviation, wall at x 700–1000, y 300–480): lemon 0.92 %, mint 0.94 %, sea-grey 1.01 %,
  ink-blue 0.94 levels (2.2 % of its low mean): the wedding's 1.0 %, felt rather than seen. No change to the wall.
- k-means and ground share in section 9 (A1, A4, P3).

**Round 2** (0 / 0). After the frond change: the sheet, the phone sheet, the fronds at 1:1 and 2:1 (leaflets run to
the tips; where fronds cross, the shadow stays one tone, as a real shadow does), the plates at 300 % (Limelight's H, M,
e and p clean; the round letters' overshoots touch the sea line, so the word stands on it), every 40 px line at 1.2–2×
(spaced middle dot, tracked capitals, the Light lines in cream on ink-blue). Seen at 3:1: **the d 360 sun's rim ran
exactly through the joints of the middle tube with the 420 and 660 stanchions** (it crossed x 420 at y 121.7 against
the tube at 120), an accident a stationer would spot. With a d 360 disc the crossing cannot leave the joint while the
lowest point stays in the rail's last gap, so four sizes were tested in scratch: d 200 sat on the rail like a ball (a
sunset), d 540 was a shallow dome, d 480 and d 360 read as a sun. Chosen: **d 480, four rail bays (the stanchion pitch
× 4), centre (540, −74.5), lowest point centred in the last gap (y 165.5)**: the rim crosses the top tube mid-bay (x 365
/ 715), the 420 / 660 stanchions midway between the second and third tubes (y 133) and the lower tubes 18 px or more
from any post. Most of the disc is above the card, which reads as higher: more noon. Set as the `MD.sun` default (this
replaces the d 360 of plan 6.2 and 6.4).

**Round 3** (0 / 0). After the sun change: the sheet, the phone sheet, the sun at the rail at 1:1 and 3:1 (clean
crossings). Then the film contact sheet (section 8). Then the site pack: the website sets its first line at the text
zone's top and spreads its lines down, so art inside the measured zone matters. On the Reception the sea line crosses
the measured zone at y 630, and on the Mehendi the fronds reach into its top-left corner (to y 652), so both cards
carry a `site.textZone` below them: Reception {x 12, y 35, w 76, h 46} and Mehendi {x 10, y 36, w 80, h 45}. A
scratch site pack builds with those two notes and no error. Site palettes: ink, soft and accent read 5.29:1 or more on
every wall (Mehendi's also on the frond tone), 4.97:1 or more on the plaster's darkest float.

**Final render with PDFs: 0 problems, 0 warnings** on all five; the PNGs are byte-identical to round 3; each PDF is
one page, 810 × 1440 pt, with Limelight and Jost embedded. Worst-case contrast: plates Haldi 4.36, Mehendi 4.18,
Sangeet 5.72, Reception 3.65 (large text, 3 needed); every 40 px line 10.52:1 or more. Measured text zones: Haldi 76 ×
47 %, Mehendi 81 × 42 %, Sangeet 61 × 47 %, Reception 75 × 48 %. The wedding card is unchanged: `wedding.html` is
untouched, and the `marine.js` changes (`MD.G.plate`, the sun and frond defaults) are not used by it.

## 8. Film contact sheet (the suite)

`make-film.cjs … --contact-only`: **no warnings**. Exported: wedding 3 layers and 10 text images; Haldi 4 and 8,
Mehendi 4 and 7, Sangeet 4 and 8, Reception 4 and 8. Each layer is clean on transparency: the wall; the hour layer
with only the sun, the fronds, the portholes or the sea line; the façade (rail and grooves); the plinth. Timeline at
78 bpm, 67.6 s: open (wedding) 0–9.2 s, Haldi 9.2–18.5, Mehendi 18.5–27.7, Sangeet 27.7–36.9, wedding 36.9–49.2,
Reception 49.2–58.5, close 58.5–67.6: the dates' order (9–13 February), which is also the engine's default; the
film block now states it as `order` [haldi, mehendi, sangeet, wedding, reception] so the community order is written
down (re-run: no warnings, the same contact sheet byte for byte).
- Frame 0: the finished rose façade with Zenobia & Neil and Saturday, 12 February 2028.
- In every scene the text arrives in `data-group` order: the plate (the engine's soft ink wipe), the invitation (and
  the Reception's hosts), the names, then date, time, venue, address and the dress line.
- The Haldi, Mehendi and Sangeet plates stand on the same baseline, so each fade between them changes the plaster,
  the hour detail and the word while the plate keeps its place (the engine's 4 % settle during a fade moves it a few
  px for 0.9 s). The wedding sits between Sangeet and Reception by date with its own layout.
- Nothing doubled or cut; mid-fade frames (Mehendi to Sangeet at 27 s) show both hours for under a second, as a fade
  does. The film ends on a held frame: names and date over the bare rose façade. One transition (fade), no particles,
  vignette 0, parallax 0, shimmer 0.

## 9. Self-review against brief §2 (stage 2: the four function cards, then the suite)

**A-items**

- A1 One-hue ramp: k-means (6 clusters, 64 × 64). Haldi `#f0e1a1` 84.5 %, `#d8c990` 7.2, `#c1b17e` 3.8, `#a1936a`
  2.9, `#5e5846` 0.9, `#8c5c28` 0.8; Mehendi `#cfe1d1` 80.2, `#c1d1c2` 8.4, `#adb8a9` 5.4, `#929484` 3.7, `#906635`
  1.5, `#545855` 0.9; Sangeet `#1f2b49` 82.6, `#3d4559` 7.7, `#62646a` 4.0, `#e3d9c6` 2.5, `#949393` 1.7, `#b19158`
  1.5; Reception `#c8d0d9` 82.1, `#b8bdc2` 5.8, `#a4a7aa` 5.7, `#92908e` 3.7, `#916739` 1.8, `#525458` 0.9. Each is
  one flat ground plus unrelated inks (ink, brass, the terrazzo's stone mix, the cream glass); the mid clusters are
  the plinth and type averaged at 64 px, not a smooth one-hue ramp. Pass.
- A2 Light: the sun is a flat disc with no rays, halo or glow; the portholes are lit by being cream; no vignette. Pass.
- A3 Gradient metal: brass is flat ochre (`#c9a25a` on the night wall) with the printed darker lower edge. Pass.
- A4 Known AI palettes: the Haldi has 85.3 % of its pixels in one warm hue band (20–65°, saturation 0.15 or more:
  wall, sun and brass), against the AI wash's 95–97 %; its lemon `#f2e2a0` is greener than the wash's `#FCE7BB` /
  `#E9CB9B`, the sun `#e9b949` a clean yellow rather than `#EEA623` orange, and the terrazzo (13.5 % of the card) and
  the near-black ink break the hue. No pure white or black ground on any card. Pass.
- A5 Near-repeats: the three portholes are one drawing on exact x (360 / 540 / 720); the fronds are seeded leaves, not
  a repeat. Pass.
- A6 Broken geometry: the sun's rim clear of every rail joint (fixed in round 2); the porthole bars meet their rims;
  every leaflet runs to its frond's tip; the sea line runs edge to edge. Pass.
- A7 Mush at zoom: at 2–3× the leaflets, rims, bars and the sun's edge are crisp. Pass.
- A8 Inconsistent hand: 5 px tubes and rims, 3 px grooves, strips, bars and sea line; the fronds are filled leaves in
  the same grain; no ink filter. Pass.
- A9 Structural nonsense: the sun stands behind the rail and clear of the deck; the shadows fall from a crown off the
  card's corner; the portholes sit in the wall at street level on the strips' lines; the sea line is a band across the
  elevation the plate stands on. Pass.
- A10 Motif soup: the façade plus one hour detail per card; nothing but the plate's own line in the text zone. Pass.
- A11 Figures: none; no hennaed hands on the Mehendi. Pass.
- A12 Cultural mash-up: Bombay Deco only; the palm is Marine Drive's coconut palm. Pass.
- A13 Western stand-ins: none. Pass.
- A14 Pseudo-text: none in the art. Pass.
- A15 Background blank: no arch, no four-side ornament. Pass.
- A16 Wrong facts: computed: 9 February 2028 is a Wednesday, 10 a Thursday, 11 a Friday, 13 a Sunday; times, venues
  and addresses as the slate; no numeric date, no "onwards". Pass.
- A17 Boilerplate: the invitation lines are plain and written per function ("Join us to bless", "An afternoon of henna
  with", "A night of music and dance for"); none of the listed phrases, no exclamation marks. Pass.
- A18 Template furniture: no icons, QR, badges or buttons; the portholes are windows. Pass.
- A19 Type effects: none. Pass.
- A20 Type sprawl: two families, three sizes (140, 80, 40) on every card. Pass.
- A21 Upscale artefacts: all vector. Pass.
- A22 Material: one plaster float (0.9–1.0 %) and one print grain on every printed plate, the hour layer included.
  Pass.
- A23 Flatlay: no mock-up anywhere. The Mehendi's palm shadows are drawn into the elevation as the slate's flat detail
  (one hard-edged tone, 8 % under the wall, seeded leaves), not a photographic shadow overlay on a card. Pass, noted:
  a reviewer who knows the shadow-overlay mock-up trend may think of it; the drawing, not a photo, is the answer.
- A24 One image, many functions: each card repaints the plaster, adds its own hour detail in its own place (sun top
  centre, palm top-left corner, portholes low, the sea line across the plate) and its own invitation sentence; the
  Reception also changes the terrazzo to white and takes the families as hosts. Pass.
- A25 Film tells: fade only, no particles, no doors, held last frame; the plates' soft ink wipe and the fade's settle
  are the shared engine's. Pass for what I control.

**P-items**

- P1 One idea: the same façade at another hour; the plate leads, one hour detail supports. Pass.
- P2 Empty paper: calm ground (pixels within 12 of the plaster) Haldi 79.0 %, Mehendi 72.7, Sangeet 79.5, Reception
  80.0; text zones above the event-led floor (50 × 30). Pass.
- P3 Flat-ink economy: one ground plus ink, brass and the hour's colour. Partial, as on the wedding: the terrazzo adds
  cement, stone grey and rose (six colour families), and the ground runs 79–80 % on three cards (77 % asked) because
  the façade is a wall by concept. Kept (slate).
- P4 Honest grounds: tinted plasters; the night wall `#1d2a48` is a tinted dark (the brief's `#1F2A44` family). Pass.
- P5 Construction logic: plate baseline 630 (7 modules) on all four; sun d 480 = four stanchion bays, lowest point
  centred in the last gap; portholes d 120 on the strips and the axis, centred between the dress line and the
  grooves; sea line on the plate's baseline, edge to edge; one edge crop per card at most (the sun by the top edge,
  the palm by the corner) and one asymmetry in the suite (the palm). Pass.
- P6 One hand: one stroke family, one detail level, one grain and plate offset (`MD.PLATE.hour`) across all five.
  Pass.
- P7 Deliberate imperfection: fixed offsets, seeded fronds and float; identical every render (final PNGs
  byte-identical to round 3). Pass.
- P8 Named tradition: Marine Drive's Bombay Deco (ship-rail, portholes, speed lines, terrazzo with brass strips, palm
  shade, the sea line). Pass.
- P9 Museum art: not used. n/a.
- P10 Restrained metal: brass is an ink, no foil; bars and sea line 3 px, as the stage-1 note. Pass.
- P11 Hierarchy: plate 140 : body 40 = 3.5 : 1, names 80; size, case and space; the brass plate is the slate's. Pass.
- P12 Typographic detail: lining figures, the Deco ampersand, spaced middle dot, typed capitals. Pass.
- P13 Date unit: one line in Jost Medium on each card. Pass.
- P14 Scripts: none. n/a. P15 Bilingual: n/a.
- P16 Air around the names: 104 px from the line above to the names' cap top and 92 px from their baseline to the
  date's cap top on all four (cap height 56); every line 120 px or more from the sides. Pass.
- P17 Cultural precision: no invocation (a universal suite, culture-type.md §5.4); the slate's function names; the
  Reception's hosts as the slate gives them. Pass.
- P18 Specificity: the terrace, the verandah, Neptune Hall, Worli Sea Face and Marine Drive's palms. Pass.
- P19 Practical completeness: weekday, time, venue and city on each; meals ("Brunch to follow", "Hi-tea"); dress lines
  where the slate has one; 7–9 lines a card. Partial: "At 11 in the morning · Brunch to follow" (39 characters) and
  "request the pleasure of your company" (36) run over the 34 guideline; slate and copy-deck wording, kept.
- P20 Suite logic: one grid, ladder, date block and façade; each function changes the hour; each card stands alone.
  Pass.
- P21 Phone legibility (must): 40 px details at 10.52:1 or more, plates 3.65:1 or more; the greyscale copies read.
  Pass.
- P22 Text-free art: each `art.png` is the façade at its hour with a clear wall; the Mehendi and Reception text zones
  are set clear of the palm and the sea line. Pass.
- P23 Canva-safe: live text with roles, two families, tracking 0.12em. Pass, noted: Limelight still to be confirmed
  in Canva (slate).
- P24 Print-ready: vector, PDFs with embedded fonts. Pass.
- P25 First and last frame: frame 0 the poster with names and date; held last frame; one transition. Pass for what I
  control.

**The suite as a whole**

- One hand: the five share the rail, grooves, terrazzo, ladder, column and the 5 / 3 px strokes, and the hour details
  are printed like the rest (flat ink, one grain, a fixed offset). They read as one designer's set.
- Rhythm: the wedding is names-led (a small plate above stacked 140 px names); the four functions are plate-led on one
  baseline. The weight of each hour detail moves round the card (top centre, top-left corner, low, across the plate),
  so the set does not stack its interest in one place, and the plinth changes once (white for the Reception).
- Each function's own mood: lemon noon under a sun too big for the frame (bright, warm); mint afternoon in palm shade
  (cool, the shortest card); the one dark card, with lit windows (the party); sea-grey dusk with a horizon and white
  stone (calm and formal, the families as hosts).
- Repetition: rail, grooves and terrazzo on all five are the building itself, the slate's "same façade". No ornament
  repeats from card to card (each hour detail appears once in the suite), and each card has its own invitation line.
  The Haldi, Mehendi and Sangeet share one text layout: the grid, which is also what lets the film hold the plate.

## 10. Handover (stage 2: the finished suite)

- Files: `wedding.html` (stage 1, unchanged), `haldi.html`, `mehendi.html`, `sangeet.html`, `reception.html`,
  `assets/marine.js`, `assets/marine.css` (unchanged), `design.json`; renders and PDFs in `out/`; the film's exported
  cards and `out/contact.png` in `films/10-marine-drive-deco/`.
- `marine.js` in stage 2: `MD.G.plate` (630, the function cards' plate baseline); `MD.sun` default d 480 at (540,
  −74.5); `MD.fronds` default four fronds from (−60, −140) at 0.18 / 0.55 / 0.95 / 1.35 rad, 900 / 780 / 640 / 740
  long. The cards call the hour details with no numbers of their own except the portholes (x 360 / 540 / 720, y 1470)
  and the sea line (y = `MD.G.plate`).
- `design.json`: five cards; the four function cards' site blocks are royal / event / center / none with palettes
  checked on their walls; the Mehendi and Reception carry `textZone`s clear of the palm and the sea line. Film block:
  stage 1's settings plus `order` [haldi, mehendi, sangeet, wedding, reception], the community and date order.
- Open: Limelight in Canva (upload the OFL file to the Brand Kit or fall back to Italiana, slate); P3's six colour
  families from the terrazzo (drop the rose chips if a reviewer insists); the two long lines (P19); "to celebrate" is
  my connective on the Reception (copy-deck wording); the plates' ink wipe and the fade's 4 % settle are central
  engine choices.

# S02 Kalava Knot: design notes (stage 1: the system and the wedding card)

## 1. Plan (written before building)

(Kept as written. Where the build departed from it, section 2 says so: the cord's numbers, the API names, the
40 px line pitch, the measured widths and the dark-ground shadow strengths. The handover in section 4 is current.)

**The idea.** One real kalava (mauli) cord, two plies of red and saffron, lies on ivory cotton card 64 px
inside the trim and is the only ornament of the suite. Each function ties its own real knot in it. On the
wedding card two more lengths are wound twice round the border cord at y 800, run level to the centre and
are tied in a reef knot (the gathbandhan) between "Pragya" and "Saurabh". The level cord cuts the column
in two: the bride's side (her parents' invitation and her name) above the cord, the groom's side (his name
and his parents) and the muhurat below it, tied in the middle. Type is one kumkum-brown ink.

### Grid and margins (px at 1080 × 1920)

- Trim 1080 × 1920. Twelve columns inside 80 px margins: column 58.33, gutter 20 (x 80–1000).
- Border cord centre line inset 64 from every edge (x 64 and 1016, y 64 and 1856), corners on a 40 px
  centre-line radius. The cord is 16 px wide, so its band is x 56–72 / 1008–1024 and y 56–72 / 1848–1864.
- Text column: one centred column on x 540, measure 840 (x 120–960). No text closer than 120 px to an
  edge, so at least 48 px of paper between any line and the cord's inner edge.
- Vertical: 40 px lines on a 54 px pitch (line-height 1.35); a 90 px baseline step between sub-groups
  (date/time to venue/address); a wider step between the four groups. The knot band is y 771–847
  (cords level at y 800, the knot centred at y 809), and nothing of the type enters it.
- Starting baselines (to be tuned by eye in the rounds and recorded in section 2): invocation 330;
  hosts 440, invitation 494 and 548; Pragya 708; Saurabh 952; parents 1024 and 1078; date 1232;
  time 1286; venue 1376; address 1430. Names inside y 600–1000, date line inside 600–1300 (film poster).
- Site pack: the level cord crosses the whole width at y 800 (41.7%), so the wedding's `site.textZone` is
  the clear area under it, about {x 12, y 46, w 76, h 47} (the importer's 55 × 45 minimum fits).

### Stroke family (px)

| element | px |
|---|---|
| cord (two plies, lens chain) | 16 wide; lenses 22 × 11 at 38° to the cord, about 14.6 apart; 1 px darker edge on every lens; a 10 px dark core shows in the grooves |
| under-crossing gap | 3 each side of the over-strand (the film's minimum line, so the over-under survives a phone) |
| contact shadow | 1.5 offset, 0.6 blur, 18% (tinted to the ground per function) |
| frayed cord tips, tassels, latkans | strands 0.8, 40–60 per tassel, fanned and unevenly trimmed |
| brass (ghungroo, kalash) | flat fills only; the 1 px slit; no outline, no highlight |
| type | Bodoni Moda at opsz 11: hairlines about 1.5 px at 40 px, about 5 px at 140 px |

No rules or dividers anywhere in the suite: the cord is the only line.

### Motif vocabulary and how it is drawn: `assets/kalava.js` (global `KK`)

Every card loads `assets/kalava.js` after `craft.js`; all randomness is `Craft.rng(seed)`.

- `KK.C` colours (paper, ink, red, saffron, their 1 px edge tones, the core, brass, brass dark, leaf) and
  `KK.FN[fn]` (ground, ink, accent, shadow tint) for wedding, haldi, mehendi, sangeet, reception.
- `KK.G` geometry: W, H, inset 64, radius 40, cord 16, lens 22 × 11 at 38°, gap 3, strand 0.8, the column.
- `KK.paper(ground, seed)`: the sheet for `#bg`: flat ground + cotton tooth, short fibres and a faint
  mottle at 6%, clipped to the sheet's own alpha so the film's exported art layers never carry paper.
- Paths: `KK.pts.line`, `KK.pts.cubic`, `KK.pts.arc`, `KK.pts.join` (sampled centre lines, 1 px steps,
  optional z for depth), `KK.pts.roundRect(inset, r)` for the border loop, `KK.pts.helix(...)` for winds.
- `KK.lens(points, {seed, phase, closed})`: the cord itself, a chain of lenses alternating red and
  saffron at a constant +38° to the local tangent (so the ply twist has one handedness everywhere and
  the path direction does not matter), ±0.4 px jitter and ±2% tone jitter per lens; a closed loop gets an
  even lens count so the colours alternate all the way round.
- `KK.layer({prefix, strands, crossings, seed, shadow})`: draws strands as cords with their
  crossings: at every crossing the under-strand is masked by the over-strand's centre line stroked
  16 + 2 × 3 px wide, only near that crossing; crossings are given explicitly (knots: the crossing
  sequence written down) or decided by z (winds: the helix's depth). Grain and the contact shadow apply
  to the layer; never the ink filter.
- `KK.border()`: the unbroken border loop. `KK.wind(axis, y, side, turns)`: a cord wound round the border
  cord, built as a 3-D helix of one handedness everywhere (front passes run "\"), so the right-hand wind
  is not a mirror of the left one: the left length goes behind the border cord first, the right length
  crosses in front first; each cut end is hidden behind the border cord.
- `KK.reef(cx, cy)`: the gathbandhan, a reef (square) knot built from its six crossings (below).
- `KK.fray(point, dir, seed)`, `KK.tassel(x, y, {n, length, spread, seed})`: thread ends, 0.8 px strands.
- `KK.brass` helpers for stage 2: `ghungroo(x, y, seed)` (26 px dome, #8a6a2a crescent along the lower
  edge, 1 px slit, no highlight) and `kalash(x, y, scale)` (flat #b8913a, #8a6a2a band under the rim and
  along the lower curve); `KK.leaf` (mango leaf, #3f6b2a, midrib in the ground colour) and `KK.doob`.

**The gathbandhan's crossing sequence (reef knot).** Rope A comes from the left, rope B from the right.
Each makes a bight: A's bend is on the right, B's on the left; the legs swap from inner to outer in the
middle, so the top legs cross each other once and the bottom legs once. The six crossings: X1 A top leg
under B's bend; X2 A bottom leg under B's bend; X3 B top leg under A's bend; X4 B bottom leg under A's
bend; X5 the top legs, A over; X6 the bottom legs, B over. So each bight's two legs pass on the same side
of the other bight (reef, not granny), the closed bights link once (signs +1 −1 −1 +1 +1 +1), and both
standing parts are the top legs and both tails the bottom legs (reef, not thief): the standing parts run
straight in at y 800 and the two tails leave under the bends at y 818, lie along the standing parts and
end in frayed tips. Legs 9 px off the knot's centre line inside, 30 px outside; bends of 30 px radius;
knot about 136 × 76 px centred at (540, 809).

### Type scale (one ink, #5e1a1d; three families in the suite, two on the wedding card)

| role | family | size | line-height | tracking | notes |
|---|---|---|---|---|---|
| invocation `॥ श्री गणेशाय नमः ॥` | Tiro Devanagari Sanskrit | 44 | 1.55 | none (never tracked) | lang="sa"; group 1 |
| hosts | Bodoni Moda italic 400 | 40 | 1.35 | 0 | group 2 |
| invite (2 lines) | Bodoni Moda italic 400 | 40 | 1.35 | 0 | group 2 |
| bride, groom | Bodoni Moda italic 400 | 140 | 1.1 | 0 | default instance (opsz 11), `font-optical-sizing:none`; group 3 |
| parents (2 lines) | Bodoni Moda italic 400 | 40 | 1.35 | 0 | group 3 |
| date, time | Bodoni Moda roman 400 | 40 | 1.35 | 0 | lining figures; group 4 |
| venue, address | Bodoni Moda roman 400 | 40 | 1.35 | 0 | group 4 |
| function titles (stage 2) | Rozha One | 150 | 1.55 | none | lang="hi"; nothing else in Rozha One |

Italic for people and their words, roman for facts. Font link: `Bodoni Moda:ital,wght@0,400;1,400`
without the opsz axis (so the served instance is the default) plus `Tiro Devanagari Sanskrit`, and
`Rozha One` on the four function cards. Measured in Chromium: Pragya 412 px, Saurabh 475 px, the widest
detail line 586 px, the invocation 309 px; function titles हल्दी 245, मेहंदी 260, महिला संगीत 651,
आशीर्वाद 451 over समारोह 384 px. All inside the 840 px column.

### Colour per function (slate)

| card | ground | ink | cord | metal / other | contact shadow |
|---|---|---|---|---|---|
| wedding | ivory #f7efe1 | kumkum brown #5e1a1d | red #b3261e + saffron #e59a2f | none | #3a1a0e 18% |
| haldi | turmeric #f2c24f | #5a200c | red + saffron | kalash brass #b8913a / #8a6a2a; leaves and doob #3f6b2a | #5a3a08 18% |
| mehendi | henna olive #434e24 | #f6eedc | red + saffron | none | #141a08 30% |
| sangeet | deep teal #12454b | #f3e9d6 | red + saffron | ghungroo brass #b8913a / #8a6a2a | #04181b 30% |
| reception | bottle green #1f3b2c | champagne #f1e3c8 | red + saffron | latkan brass caps #b8913a / #8a6a2a | #08150f 30% |

Saffron is cord only, never text; red may set one small display word; brass is metal only. The cord
colours never change between cards (it is one cord); only the ground, ink and knot do.

### How each function card varies the system (stage 2)

Fixed on every card: the ground fills the sheet; the border loop at 64 px; `KK.lens` cord at 16 px with
the same lens, jitter, gaps and shadow; one centred column, x 120–960; Bodoni Moda + Rozha One (+ Tiro
only where there is a shloka); the 150/140/44/40 ladder; no rules, no other ornament; `#bg`, `#frame`
and a device layer (`#knot`), all at depth 1 except `#bg`.

- **Haldi** (turmeric, ink #5a200c): column in poster order: हल्दी 150 px, one invitation line naming
  Pragya, date, time, place (2 lines), dress code. Device: a brass kalash on the axis above the title
  (about 220 × 260 px, base near y 560) with a separate length of cord wound five times round its neck
  (`KK.wind` round a horizontal ellipse), two mango leaves and a doob sprig tucked under the wind at the
  rim, the two cord ends hanging with frayed tips. Check the 15% outside hue 20–60° and leaves ≥ 4%.
- **Mehendi** (olive, ink #f6eedc): the same column under मेहंदी. Device: a three-strand braid of the cord
  hanging from the top border cord on the axis (lark's head round the border cord), braided down to about
  y 420, bound with a three-turn wind, each strand ending in a small fanned tassel.
- **Mahila Sangeet** (teal, ink #f3e9d6): महिला संगीत (651 px) heads the column. Device: a length wound twice
  round the border at y about 400 (the wedding's level-cord construction), five ghungroo strung on its
  saffron ply at the centre, hanging just under the cord, 40 px apart, each from its own loop.
- **Aashirwad Samaroh** (bottle green, ink #f1e3c8): आशीर्वाद over समारोह at 150 px, then the hosts (the
  groom's parents), two invitation lines, "Saurabh" over "& Pragya" at 140 px, the details with the date
  near y 1180. Device: the two level lengths again, wound twice round the border low on the card (about
  y 1500) and tied at the centre in a bow with two latkans (brass caps, 48-strand tassels) hanging to about
  y 1760: the most open paper above the knot.

### Film block (from the slate, verbatim)

preset bhupali-santoor, tonic E, seed 7, transition fade, arch null, particles none on every scene,
order mehendi, sangeet, haldi, wedding, reception, parallax 0, vignette 0, shimmer 0, grain 0.03,
paper #f7efe1, gold #b8913a. Quiet print: the cord, knot and ground are complete at frame 0 and never
move; text arrives by group. The knot tightening and latkan sway are central engine work, so the knot
gets its own layer (`#knot`) at the frame's depth. Stage 1 has only the wedding card, and make-film
exports every card in `order`, so the contact sheet is made from a scratch copy of the design with
`order: ["wedding"]` that writes to this design's own film folder.

### Risks I will watch

1. The cord reading as a vector rope: keep the 38° lens, the jitter, the edge tone and the core; look at
   it at 300% and at phone size.
2. A wrong knot: the six crossings above; check each at 300% that the under-strand breaks 3 px either side.
3. The winds looking mirrored or impossible: one helix handedness, the cut ends hidden behind the border cord.
4. The names crowding the knot: Pragya's g and y descend over the knot; Saurabh's b and h rise beside it.
   Keep 24 px or more of paper between any glyph and the cord.
5. Twelve lines at the limit; two lines are 35 characters (verbatim slate copy): they fit at 576 and 586 px.
6. Bodoni Moda hairlines at 40 px on a phone: check the phone render; the default instance (opsz 11) is
   the sturdy one.
7. Contrast: the cord and its shadow never pass under text; the type sits on plain paper.
8. Devanagari shaping in the invocation: श्री, the visarga in नमः, the double dandas with their spaces.

## 2. Build and look rounds

### Where the build departed from the plan

- **The cord.** The first cord (pointed lenses 14.6 apart over a dark core) read as a laurel garland. The cord
  is now tiling ply segments: parallelograms 22 × 11 px at 38° to the cord, red and saffron alternating, one
  every 17.9 px (11 / sin 38°), 13.5 px of body with each segment's rounded end standing 1.6 px proud (16.7 px
  in all), long sides faintly convex, a 1 px edge in #761811 / #a35d16 (the groove between the plies), two
  faint fibre lines per segment, ±0.4 px jitter and ±3% tone per segment. No core. A closed loop gets an even
  segment count (the border has 304), so the colours alternate all the way round.
- **The API.** `KK.lens`, `KK.layer`, `KK.reef`, `KK.brass` and `KK.pts.helix` do not exist. The real API is
  `KK.P` (paths), `KK.scene` (strands with their crossings), `KK.wind` (capsule wraps, not a helix),
  `KK.gathbandhan`, `KK.fray`, `KK.tassel`, `KK.ghungroo`, `KK.kalash`, `KK.leaf`, `KK.doob`, `KK.paper`
  (section 4).
- **Winds.** The helix winds were a jumble at 300%. A wind is now its front passes only: short wraps running
  "\" with round turned-away ends (one handedness everywhere). Left (A): the level cord goes behind the border
  cord first and two wraps show below it. Right (B): the level cord itself lifts over the border cord as the
  first wrap, then one more wrap. So the two sides are not mirrors, as with a real wound cord.
- **Line pitch.** 40 px lines sit on a 62 px pitch, not 54. The QA's text boxes for Bodoni Moda at 40 px are
  61 px tall, so a 54 px pitch counts as overlapping lines.
- **Widths.** The plan's widths came from a broken measurement. Measured with the fonts loaded in Chromium,
  they match the slate: Pragya 449, Saurabh 517, "& Pragya" 596, hosts 581, invitation 614 and 564, parents 338
  and 416, date 434, time 630, venue 593, address 463 px; the invocation box is 324 px. Rozha One at 150 px:
  हल्दी 270, मेहंदी 291, महिला संगीत 735, आशीर्वाद 506 over समारोह 420 (958 on one line).
- **Shadow strengths.** In `KK.FN`: haldi #5a3408 at 18%; mehendi #121706, sangeet #031417 and reception
  #06120c at 32%. The dark-ground values are untested on a card.

### Rounds

1. Lens cord, helix winds, 54 px pitch: 0 problems, 4 overlap warnings. The cord read as leaves and the winds
   as a tangle. I rewrote the cord as ply segments and the winds as capsule wraps, and set the 62 px pitch.
2. New cord and wraps: 0 problems, 0 warnings. At 300% the border cord looked cut where A's first wrap
   overlapped A's level cord, and B's lead kinked 15° where it lifts onto the border.
3. I moved A's wraps below the level cord (cord + gap), so the border is seen whole over A with its 3 px gap,
   and gave B's lead a cubic bend over 35% of its length. I tightened the visarga's side bearing (`नमः` takes
   `margin-right:-.30em`; the characters are unchanged). Looked at: the full card, the phone render, the names
   with the knot, and the paper.
4. I moved the details down. Crops at 2× of the hosts and invitation, the parents and the details: the type is
   clean. At 5× the frayed tips read as a comb.
5. `KK.fray`: each fibre now has its own angle (±9° over a 40° fan), its own start 2–5 px inside the cut, and
   its own bend, so the tuft reads as cotton. Looked at: the knot at 300%, the invocation at 200% (श्री,
   गणेशाय, नमः with U+0903, dandas U+0965), the full card and the phone render.
6. More air round the names, inside the film band. The top block went up 24 px, Saurabh down 4, the parents
   down 34 and the details down 10 (the date's QA box ends at 1297, inside the 1300 limit). Looked at: the
   full card, plus the phone render, the text-free art and a greyscale copy side by side. 0 problems,
   0 warnings. Contact sheet re-run.

### Final positions (px; line-box top, baseline, ink)

| role | top | baseline | ink |
|---|---|---|---|
| invocation | 239 | 284 | 243–285 |
| hosts | 340 | 385.5 | 355–397 |
| invite (2 lines) | 402 | 447.5, 509.5 | 417–521 |
| Pragya | 580 | 708 | 603–745 |
| cord level, knot | | | cords at y 800; knot 771–847, centred (540, 809) |
| Saurabh | 832 | 960 | 853–963 |
| parents (2 lines) | 1034 | 1079.5, 1141.5 | 1049–1143 |
| date | 1236 | 1281.5 | 1251–1293 (QA box to 1297) |
| time | 1298 | 1343.5 | 1311–1354 |
| venue | 1404 | 1449.5 | 1419–1461 |
| address | 1466 | 1511.5 | 1481–1523 |

Paper between elements: invitation to Pragya 82; Pragya's descenders to the knot 26; the right tail to
Saurabh's b ascender 26; Saurabh to the parents 86; the parents to the date 108. Top air (the cord's inner edge
at 72 to the invocation) 171; bottom air (the address to the cord at 1848) 325. QA contrast 9.88–10.32:1. The
measured text zone is {x 19, y 11, w 62, h 70}. `site.textZone` is {x 12, y 46, w 76, h 47}: the clear paper
under the level cord, y 883–1786.

Colour by the brief's A1 method (k-means, 6 clusters, 64 × 64): ground #f2eadc 70.5%, then mixes of paper with
type and cord: #dbc4b5 9.6, #e6d8cb 7.9, #d9ae94 7.6, #cc7f54 3.5 and #a17974 1.0. At full resolution, by the
nearest ink: paper 91.5%, kumkum 2.1%, red 2.35% + its edge 0.24%, saffron 2.85% + its edge 0.99%.

### Film contact sheet

make-film exports every card named in `film.order`, and stops at the first one that does not exist. So the
contact sheet was made from a scratch copy of the folder, also named `02-kalava-knot`, with `order: ["wedding"]`
and links to `wedding.html`, `assets/` and `studio/`. Its output still lands in `films/02-kalava-knot/`. This
design's own `design.json` keeps the slate order. I set `layers.json`'s informational `source` field back to
the real card's path. The film runs 30 s at 80 bpm: open 3 bars, wedding 4, close 2. There were no warnings.

- Frame 0 shows Pragya, Saurabh, the knot, the cord and the date.
- The text arrives in group order: the invocation at 1 s, the hosts and invitation at 2 s, the parents at 3 s
  and the details at 4 s.
- The card scene fades in on the art, then brings in groups 1–2, 3 and 4.
- The close inks Pragya, then Saurabh and the date, and holds to the last frame.
- The layers separate cleanly:
  - L0 is the paper alone (opaque).
  - L1 `frame` is the border loop alone: 4.8% of the pixels, box 54–1026 × 54–1866.
  - L2 `knot` holds the two lengths, their wraps and the knot: 1.4% of the pixels, box 39–1041 × 771–854.
  - No paper or text is in L1 or L2.
  - Nothing is cut or doubled. Where A goes under the border, its end is fully masked, so no stub shows.

Engine hooks: none are required, because the slate's knot tightening is a central decision. The knot already
has its own `#knot` layer at the frame's depth, so later engine work can act on it alone.

## 3. Self-review against brief §2

### A1–A25 (any "yes, it looks generated" is a must-fix)

- **A1 one-hue ramp: pass.** There is a flat ground (70.5% by k-means, 91.5% at full resolution) and three
  flat inks: kumkum #5e1a1d, red #b3261e and saffron #e59a2f. There are no smooth mid-tones. All three are
  warm; the suite's cool relief comes from the function grounds.
- **A2 light paper cannot have: pass.** There is no glow, vignette, sparkle or cast. The only shading is the
  cord's 1.5 px contact shadow at 18%.
- **A3 gradient metal: pass.** The wedding card has no metal. Stage-2 brass is two flat tones.
- **A4 known AI palettes: pass.** The ground is ivory #f7efe1, not the parchment, maroon or gold set; the ink
  is kumkum brown.
- **A5 near-repeats: pass.**
  - Segments sit on a fixed 17.9 px step. Seeded jitter of ±0.4 px and ±3% tone is the thread's own; the
    brief allows it for stamps, and this is not a carved repeat.
  - The border loop closes on an even count, and the corners are the cord bending on its 40 px radius.
  - Left and right winds differ on purpose (one handedness).
  - The knot has the reef knot's own half-turn symmetry, drawn strand by strand with its own seeds.
- **A6 broken geometry: pass.**
  - Every crossing keeps its 3 px gap (`KK._log` lists all 11).
  - The over-under is the reef knot's own sequence: each bend lies over both legs of the other rope, and the
    legs cross in the middle with A over at the top and B over at the bottom. Linking number 1; reef, not
    thief or granny.
  - It is not an alternating interlace, and should not be.
- **A7 mush at zoom: pass.** At 300% each segment, its 1 px edge, the fibre lines and every gap are distinct.
- **A8 inconsistent hand: pass.** One cord (16.7 px), with a 1 px edge and 0.8 px fibres. Grain only, never
  the ink filter.
- **A9 structural nonsense: pass.** The level cords are wound round the border cord, and the tails end in cut,
  frayed tips. Nothing hangs from nothing.
- **A10 motif soup: pass.** There is one motif (the cord) and one focal point (the knot). The only art in the
  text column is the knot between the names, which the slate makes the connector in place of "with".
- **A11 figures: pass.** None.
- **A12 mash-up: pass.** The kalava, the gathbandhan and the Ganesh invocation belong to the same North
  Indian Hindu wedding.
- **A13 Western stand-ins: pass.** The knot is the gathbandhan, not a ribbon, bow or "tie the knot" pun.
- **A14 pseudo-text: pass.** The art has no letter-like marks. The invocation is live text, once, at the top.
- **A15 background blank: pass, with a note.** There is no arch and no glow. The border is the same cord that
  crosses the card and is tied between the names, so the frame and the hero are one object. A reviewer who
  sees only the four-sided border should look at the knot.
- **A16 wrong facts: pass.** 21 January 2028 is a Friday. There are no placeholders and no numeric date, and
  the line reads "Pheras at 11:15 pm".
- **A17 boilerplate: pass.** The slate's copy is used verbatim. None of the listed phrases, no exclamation
  marks.
- **A18 template furniture: pass.** None.
- **A19 type effects: pass.** None. The shadow is under the cord only.
- **A20 type sprawl: pass.** Two families on the card and three sizes (140, 44, 40). No script face.
- **A21 upscale artefacts: pass.** There is no raster art; the paper is an SVG filter.
- **A22 material: pass.** One paper (tooth, fibres and a 6% mottle) and one grain on the cord.
- **A23 flatlay: pass.** None.
- **A24 one image, many functions: not testable at stage 1.** The system gives each function its own ground
  and its own knot (section 4).
- **A25 film tells: pass on the contact sheet.**
  - The cord and the knot never move.
  - There is one transition, a fade on paper, never to black.
  - Text fades in by group, and the Devanagari arrives whole.
  - The close holds the poster.
  - There are no particles, and parallax is 0.
  - The music is rendered centrally.

### P1–P25 (any "no" is a should-fix; (must) items are must-fix)

- **P1 one idea: yes.** One kalava cord, tied into each function's own knot; on the wedding card, the
  gathbandhan between the names.
- **P2 empty paper: yes.** Calm ground is 91% of the pixels. The text column (62 × 70%) is crossed only by the
  cord at y 800 and its knot. The site's zone, under the cord, is 76 × 47%.
- **P3 flat-ink economy: mostly.** There are 4 colours: the ground and three inks. The cord is the one
  coloured element with one job, but because the border runs round all four sides it covers about 6.4% (red
  2.6, saffron 3.8), a little over the 3–5% guide.
- **P4 honest grounds: yes.** Ground #f7efe1, ink #5e1a1d.
- **P5 construction logic: yes.** One segment step on every strand, 40 px corners, and the knot on the axis.
  The wind handedness is the one asymmetry; it is deliberate and appears once.
- **P6 one hand: yes.** The same cord, edge, fibre and shadow everywhere. Stage-2 tassels use the same 0.8 px
  strand.
- **P7 deliberate imperfection: yes.** Every random choice comes from a `Craft.rng` seed: border 7, A 17, B 27,
  the wraps 37, 38 and 47, and the frays use their strand's seed + 3. Every render is identical.
- **P8 a named tradition: yes.** The kalava (mauli) two-ply red and saffron thread, and the gathbandhan tied
  as a real reef knot from its crossing sequence.
- **P9 museum art: not applicable.** None is used; `credits` is [].
- **P10 restrained metal: yes.** No metal on the wedding card.
- **P11 hierarchy: yes.** Three sizes: 140, 44 and 40 (hero to body 3.5:1). Bodoni Moda roman and italic plus
  one Indian-script face, with no colour or weight mixing.
- **P12 typographic detail: yes.** Lining figures in the date and time, the Bodoni italic ampersand, and
  italic for the people's lines. There are no quotes or ranges to set. The middle dot in the time line is
  the slate's.
- **P13 the date as one unit: yes.** "Friday, 21 January 2028".
- **P14 scripts (must): yes.** Tiro Devanagari Sanskrit, lang sa, no tracking, line-height 1.55. The shaping
  was checked at 200%: the श्री conjunct, the matras, the visarga U+0903 and the dandas U+0965.
- **P15 bilingual balance: yes.** The 44 px Tiro line carries the weight of the 40 px Bodoni lines.
- **P16 air around the names: mostly (should-fix noted).**
  - There are 82 px of paper above Pragya and 86 px below Saurabh, about 0.8 of the names' 105 px cap
    height.
  - Two things hold them there: the film band (names in y 600–1000, the date above 1300) and the parents'
    line, which belongs to the groom's name.
  - Inside the pair, the knot keeps 26 px from the type.
  - Nothing is within 120 px of the side edges.
- **P17 cultural precision (must): yes.** ॥ श्री गणेशाय नमः ॥ appears once, at the top, in its own face.
  Smt./Shri throughout, and the bride's parents host.
- **P18 specificity: yes.** The kalava, the gathbandhan and a Patna venue.
- **P19 practical completeness: yes, with a note.** The weekday, both times and the venue with its city, on
  12 lines. Two lines run to 35 characters (see the slate notes); both fit, at 614 and 630 px.
- **P20 suite logic: yes, as a system.** One grid, column, type ladder and cord. Each function changes its
  ground and its knot (section 4).
- **P21 phone legibility (must): yes.** Nothing is under 40 px, contrast is at least 9.88:1, and both the
  390 px phone render and the greyscale copy read.
- **P22 text-free art: yes.** The border, the level cords and the knot on calm paper, with a clear zone under
  the cord.
- **P23 Canva-safe: yes.** Every word is live text with a data-role and a data-group, in two families, with no
  tracking.
- **P24 print-ready: yes.** All the ornament is SVG; there is no raster art and no foil.
- **P25 first and last frame: yes.** Frame 0 is the poster with the names, the knot and the date. The film
  ends held. The motion is fades and the close's ink, with one transition type.

### Notes on the slate

- Two wedding lines are 35 characters ("request the honour of your presence"; "Baraat 7:30 pm · Pheras at
  11:15 pm"), against the brief's guide of about 34 (P19). Both are kept verbatim.
- The level cord crosses the column by design, so the site pack's zone is the paper under it, not the 70 × 60
  centre named in the slate's references.

## 4. Handover (stage 2: haldi, mehendi, sangeet, reception)

- **Files.**
  - `assets/kalava.js` holds the global `KK`; load it after `../../studio/lib/craft.js`.
  - `wedding.html` is the model card.
  - `design.json` holds the palette, `per_function` and the film block. Keep the slate's order.
- **Card skeleton.**
  - `#bg` (depth 0) takes `KK.paper(KK.FN[fn].ground, 21)`.
  - `#frame` and `#knot` (both depth 1) take the strings `KK.scene({prefix, fn, strands, cross})` returns,
    keyed by each strand's `layer`.
  - Give each card its own prefix (h, m, s, r).
- **Border.** Every card gets `KK.border()` on `layer:'frame'`: centre line 64 px inside the trim, 40 px
  corners, seed 7. It is never broken.
- **The cord, `KK.G`. Never change it.**
  - Segments 22 × 11 px at 38°, 16.7 px wide, one every 17.9 px.
  - Jitter 0.4 px, gap 3 px, fibres 0.8 px.
  - Red #b3261e and saffron #e59a2f, edges #761811 and #a35d16.
  - Shadow 0.5/1.4 px with a 0.6 blur, tinted per function in `KK.FN`.
- **Strands.**
  - A strand is `{id, layer, pts, closed, seed, phase, caps, ends}`.
  - Draw its path with `KK.P.line/cubic/arc/join/zRamp`; z is height, for depth.
  - Write each knot's crossing sequence down first, as `cross:[{near:[x,y], over:id}]`. Leave z to decide
    winds only.
  - Read `KK._log` to check every crossing.
- **Winds and ends.**
  - Winds: `KK.wind({x, y, r, turns, pitch:18, first:'behind'|'front', id, z:16})` returns `{wraps, lead}`.
    Every wrap runs "\", and the arriving end hides under what it winds on.
  - Cut ends: `KK.fray(x, y, deg, {seed})`, or `ends` on the strand.
  - Tassels: `KK.tassel(x, y, {n:48, length:90, spread:22, width:14})`.
- **Ready but untested on a card.**
  - `KK.kalash(x, y, {scale})` returns `{svg, neck}` and is about 240 × 225 px.
  - `KK.leaf(x, y, deg)` (150 × 38 px), `KK.doob(x, y, deg)` and `KK.ghungroo(x, y, {d:26})`.
  - There is no braid or bow builder yet. Add `KK.braid` and `KK.bow` to `kalava.js` the way `KK.gathbandhan`
    is built: paths plus a crossing table, checked at 300%.
- **Type.**
  - Bodoni Moda, from the css2 link without the opsz axis and with `font-optical-sizing:none`.
  - Names: italic, 140 px on a 154 px line.
  - All other Latin text: 40 px on a 62 px pitch. Italic for people, roman with `lnum` for facts.
  - Function titles: Rozha One 150 px, lang hi, line-height 1.55.
  - Shlokas only: Tiro Devanagari Sanskrit 44 px.
  - Text is set in `KK.FN[fn].ink` and never in the accent or brass.
- **What stays the same on every card.**
  - The border, the cord, the paper, the 12-column grid and the x 120–960 column.
  - The 150/140/44/40 type ladder and the 62 px pitch.
  - The data-groups: 1 title or blessing, 2 invitation, 3 names, 4 details.
  - No rules and no other ornament.
- **What each card may change.**
  - Its ground and ink (`KK.FN`).
  - Its one device: the kalash wind with leaves and doob, the braid with tassels, five ghungroo on a level
    cord, or the bow with two latkans.
  - Where that device sits: near the top, or near y 1500 on the reception.
  - The column order, with the title first.
- **Film.** Put the device on `#knot` unless it floats free. Once all five cards exist, run make-film on the
  real folder.

## 5. Stage 2 plan: haldi, mehendi, sangeet, reception

One hand: the wedding's border cord (64 px inset, 40 px corners, seed 7, never broken), the cord itself
(`KK.G` untouched), the 6% cotton paper, the x 120–960 column, the 150/140/40 ladder on the 62 px pitch, and
nothing on the card but the cord, what it is tied to and the type. Each card changes its ground and ink
(`KK.FN`), its knot, and where the knot sits, so the five pages step through the card: wedding mid, haldi low,
mehendi from the top edge, sangeet high, reception low and small. Text: title group 1, invitation and hosts
group 2, names group 3, details group 4. All Latin at 40 px; italic for the invitation line, roman with lining
figures for facts. Inside a group the pitch is 62 px; between groups 106 px, as on the wedding. The date sits
inside y 600–1300 on every card.

New builders in `assets/kalava.js` (added below the wedding's, which stay byte for byte as they are):
`KK.scene` gains `under` / `extras` / `over` per layer (art drawn below the cord, inside its shadow, or on top);
`KK.kalashWind`, `KK.braid`, `KK.bells`, `KK.bow` (each a strand list plus a crossing table, read back from
`KK._log`), a new `KK.kalash` with a neck tall enough for five turns, a mango leaf with petiole and veins, and
the latkan cap. Every knot is checked at 300% before it is placed.

### Haldi (Thursday, 20 January 2028): turmeric, morning, homely, green as well as yellow
- Ground #f2c24f, ink #5a200c, shadow #5a3408 at 18%.
- Device, low on the axis: a brass kalash standing at y ≈ 1750 (about 320 × 430 px: foot ring, round belly,
  a 96 px neck, a flared lip), flat #b8913a with #8a6a2a under the lip, inside the mouth and along the lower
  curve. The cord is wound five times round the neck at an 18 px pitch (five "\" wraps, the handedness of the
  wedding's winds); its two ends come out together from under the bottom wrap on the right and hang over the
  shoulder at different lengths, frayed. Two mango leaves (about 360 and 330 px, with petiole, pale midrib and
  veins) and a doob sprig are tucked under the wraps and rise above the lip, up-left, up-right and up.
- Hierarchy, top to bottom: हल्दी (Rozha One 150, ink top ≈ 275); "Join us for Pragya’s Haldi" (italic, the
  copy deck's verified line); Thursday, 20 January 2028; At 10:30 am · Brunch to follow; Sinha Niwas, the
  aangan; Patliputra Colony, Patna, Bihar; Dress code: yellow. Text ends ≈ 1025, leaf tips ≈ 1090.
- Optional line: "Dress code: yellow" (the haldi's signature line).
- The slate's colour rule: measure the share outside hue 20–60° and the leaves' share on haldi.full.png. By my
  estimate the border's red, the type and two natural-size leaves reach 7–9%, not 15%: saffron (35°) and brass
  (41°) fall inside the band, and 4% of leaves alone would need two 500 px leaves. Leaves at natural size;
  report the numbers.

### Mehendi (Tuesday, 18 January 2028): henna olive, afternoon, playful and leafy
- Ground #434e24, ink #f6eedc, shadow #121706 at 32%.
- Device, high on the axis: three lengths come out from under the top border cord a little apart and are
  plaited (outer strand over the middle, alternately from left and right, a crossing every ≈ 20 px) down to a
  three-turn binding, below which the three ends part and open into three tassels of unequal length: the
  bride's choti with its three phundne. About y 64–640.
- Hierarchy: मेहंदी (150, ink top ≈ 700); "An afternoon of henna for Pragya" (italic); Tuesday, 18 January
  2028; From 3 pm · Hi-tea; Sinha Niwas; Patliputra Colony, Patna, Bihar; Dress code: colourful.
- Optional line: "Dress code: colourful". The room under the text is the card's one quiet field.

### Mahila Sangeet (Wednesday, 19 January 2028): deep teal night, rhythmic, never glitzy
- Ground #12454b, ink #f3e9d6, shadow #031417 at 32%.
- Device, high: one length runs level across the card at y ≈ 470, wound twice round the left border (behind
  first) and twice round the right (front first), as the wedding's lengths are. Five ghungroo (26 px brass
  domes, the #8a6a2a crescent and the 1 px slit) hang at the centre 40 px apart, each on its own small loop of
  the saffron ply teased out of the twist and passed through the bell's eye: five beats over the title.
- Hierarchy: महिला संगीत (150, 735 px wide, ink top ≈ 595); "Come and sing for Pragya" (italic); Wednesday,
  19 January 2028; 7 pm onwards · Dinner to follow; Sinha Niwas, the courtyard; Patliputra Colony, Patna,
  Bihar; Dholak and the family’s own songs.
- Optional line: "Dholak and the family’s own songs" (the slate's note; the dress code is left off, as the
  slate allows).

### Aashirwad Samaroh (Saturday, 22 January 2028): bottle green, champagne type, an evening of blessings
- Ground #1f3b2c, ink #f1e3c8, shadow #06120c at 32%.
- Formal register, the groom's parents host: आशीर्वाद over समारोह (150, lh 1.55, box 465 px, ink ≈ 150–505);
  Smt. Anita & Shri Pramod Srivastava (italic); request the pleasure of your company / at the reception of their
  son (italic); Saurabh over & Pragya (italic 140 on 154, ink ≈ 838–1136); Saturday, 22 January 2028 (ink
  ends ≈ 1227); 7:30 pm onwards; Amaltas Banquet Hall; Boring Road, Patna, Bihar (ink ends ≈ 1457).
- Device, low: the wedding's two lengths again, wound twice round each side border at y ≈ 1575, run level to
  the centre and tied in a bow: the reef knot of the wedding with both ends slipped. Crossing sequence: the
  centre wrap (A) over both loops' legs, both tails and both standing parts; the loops over the standing parts.
  The loops are unequal (the left one longer and higher), the two tails hang to different depths and each ends
  in a latkan: a flat brass cap and about 48 fanned 0.8 px strands, unevenly trimmed (the dori and latkans of
  a blouse tie).
- Optional line: none. The hashtag would be the candidate; it is left off so the card keeps what air it has.
- Slate conflict, to report: with the studio's line-height 1.55 for the two-line title, the hosts box below the
  465 px title box, the two-line invitation, the two-line names and 80 px of air round the names, the date
  cannot end near y 1180 (it ends ≈ 1227, still inside 600–1300), and this is the fullest card of the five,
  not the one with the most white space. The hosts line and the first invitation line run to 35 and 36
  characters (slate text, kept).

### Film
The order stays mehendi, sangeet, haldi, wedding, reception. Every knot lives on `#knot` (depth 1) with the
border on `#frame`, the ground on `#bg`; nothing floats. No particles, parallax 0, vignette 0, shimmer 0.

## 6. Stage 2: build and look rounds

### Where the build departed from the plan
- **`KK.scene`** takes `under` (printed art below the cord, no shadow), `beneath` (under the cord, inside its
  shadow and grain) and `extras` (on top, inside the shadow), not `over` as section 5 says. It also takes a new
  cap, `'split'`: the outline runs on and the lens chain stops at its last whole segment, where a cord opens
  into its plies. The wedding's output is byte for byte what stage 1 shipped (md5 of frame + knot checked
  against the stage-1 file); no wedding fault was found, so its look is unchanged.
- **New pieces.** `KK.ply` is one ply on its own: the cord's lens at half size (11 × 5.5 px, one every 9 px),
  slanted "/" against the cord's "\", with an uneven kink. `KK.whip` is three turns of red thread binding a
  cord end.
- **Haldi.** The kalash was redrawn (336 × 433):
  - a turned foot ring, 160 px wide;
  - the lip widened to ±112, so it shows past both leaves;
  - two pairs of incised turned rings, on the shoulder (−262, −253) and the lower belly (−122, −113), bowing
    down at the front like the lip line;
  - the dark lower curve now stops at the foot's joint.

  The leaves are steeper (−69° and −112°) so they hide less of the lip. The doob is fuller (stem 2.5 px,
  blades 2.7–2.8 px wide). The base moved from 1750 to 1756.
- **Mehendi.** The plait has 22 crossings a strand (112 → 530), not 18. The tassels have 62 strands, at
  118–146 px. Each tassel head is whipped in red.
- **Sangeet.** The slate says the ghungroo are "strung on the saffron ply", so the cord is now opened over
  x 325–755:
  - the red ply runs on level, keeping its kink;
  - the saffron ply carries the five bells through their rings and sags 46 px;
  - the kink the red ply keeps is the length the saffron ply gives to the sag.

  This replaces the saffron loops of the plan. The bells are 38 px, not 26 (see the slate notes), 58 px
  apart, with a straight slit: round 1's curved slit read as a smile. The cord now runs under the title
  (y 673), not over it (y 470).

### Rounds
1. **Round 1: first build of the four cards; 0 problems, 0 warnings.**
   - Haldi: the brass reads khaki on turmeric (1.76:1), the leaves hide the lip, the foot is a tab and the
     doob is a weed.
   - Mehendi: the braid is right at 200% but short, with thin tassels and about 370 px of empty paper below
     the text.
   - Sangeet: a thin level cord at 470 with 26 px bells. It reads as a header band with about 400 px of dead
     paper above, the bells read as studs, and the curved slit reads as a mouth.
   - Reception: reads well at 200% (bow, band, loops, latkans). It is the fullest card.
2. **Round 2: kalash rebuilt, braid lengthened and whipped, mehendi text down 129 px, sangeet plies (first
   version); 0/0.**
   - The kalash now reads as turned brass.
   - The whippings make the tassels look tied rather than cut.
   - The plies looked like flat ribbons with a too-regular sine kink.
   - The sangeet band above the cord was still dead, and the bells were 8 px beads at phone width.
3. **Round 3: plies redrawn as half-size lens chains with an uneven kink (sines of 35.8 and 61.3 px); 0/0.**
   - The sangeet title moved above the cord (title 440, cord 673, bells 38 px, opening ±215, sag 46).
   - The plies read as twisted strands at 300%, and the bells read as bells at 390 px.
   - All four Devanagari titles were checked at 1:1 (हल्दी's half ल, मेहंदी's anusvara, महिला संगीत,
     आशीर्वाद's reph, समारोह): the shaping is right.
   - Haldi hue: 5.38% of pixels outside 20–60°, leaves 1.91%.
4. **Final: one haldi refinement, then the full suite render; 0 problems, 0 warnings on all five cards.**
   - The haldi's left leaf is now 374 px (it was 386) and the kalash base is at 1756, so the leaf tip clears
     "Dress code: yellow" by 79 px (it was 62).
   - Haldi hue: 5.32% outside 20–60°, leaves 1.85%.
   - The film contact sheet was re-run: no warnings.

Crossing tables, read back from `KK._log`:
- haldi: 2 (k5 over both ends);
- mehendi: 34 (border over p0, p1 and p2; p1 over p0 ×8, p2 over p1 ×7, p0 over p2 ×7; each binding wrap over
  each strand);
- sangeet: 5 (the winds);
- reception: 19 (band over A, B and both tails, and twice over each loop; loopL over A and tailL; loopR over
  B and tailL; loopL over loopR; tailR over tailL; 5 at the winds).

### Final positions (line-box top; ink in px)

| card | title | invite / hosts | date | time | venue / address | last line | device |
|---|---|---|---|---|---|---|---|
| haldi | 231 (275–400) | 465 | 615 | 677 | 783 / 845 | dress 951 (ink ends 1007.5) | kalash base 1756, lip 1323–1343, leaf tips ≈ 1086 and 1096 |
| mehendi | 830 (871–999) | 1064 | 1214 (1228.5–1270.5) | 1276 | 1382 / 1444 | dress 1550 (ends 1596.5) | braid 64–530, binding 542–587, tassel tips ≈ 760–798 |
| sangeet | 440 (475–601) | 822 (836.5) | 972 | 1034 | 1140 / 1202 | note 1308 (ends 1364.5) | cord 673, opened x 325–755, bells to 766 |
| reception | 112 (150–281, 385–505) | 577; 639 (2 lines, to 757.5) | 1170 (1184.5–1226.5) | 1232 | 1338 / 1400 | address ends 1456.5 | names 817 / 971 (ink 838–1136); bow at 1585, latkans end ≈ 1810 |

Every date is inside y 600–1300. Nothing comes closer than 120 px to a side edge.

### Film contact sheet
`films/02-kalava-knot/out/contact.png`: 66 frames over mehendi, sangeet, haldi, wedding and reception, with
no warnings.
- Frame 0 is the wedding poster with the names, the knot and the date.
- Every function scene opens on its art alone (border and device), then the text arrives by data-group:
  title, then invitation or hosts, then names, then details.
- Nothing is cut or doubled, and the Devanagari arrives whole.
- The close holds the wedding poster.

## 7. Stage 2 self-review (haldi, mehendi, sangeet, reception, and the suite)

### A1–A25
- **A1 one-hue ramp: pass.** Each card is a flat ground, one flat ink, the two cord plies and (haldi) two
  brass tones and leaf green. There are no mid-tone ramps.
- **A2 light paper cannot have: pass.** There is no glow, vignette or sparkle. The only shading is the cord's
  contact shadow (18% on turmeric, 32% on the dark grounds).
- **A3 gradient metal: pass.** The brass is #b8913a and #8a6a2a, flat, with no highlight. The kalash's rings
  are 1.5 px dark lines; the bells' slit is 1.3 px.
- **A4 known AI palettes: pass, with a measured note on the haldi.** The turmeric card is not a one-hue wash:
  - the red of the border cord, the brown type and the leaf green break it;
  - 5.32% of its pixels lie outside hue 20–60° (red 2.28%, leaves 1.85%, brown type and edges 1.19%), short
    of the slate's numeric 15% (see the slate notes).

  Henna olive, teal and bottle green are none of the generated maroon-and-gold sets.
- **A5 near-repeats: pass.**
  - Every strand, tassel, leaf and bell has its own seed. The leaves are never mirrored (seeds 23 and 19,
    unequal lengths and leans).
  - The tassels are 118, 128 and 146 px; the latkans 90 and 84.
  - The five bells share one drawing but each takes its own tilt and its own place on the curve.
  - The plait's fixed pitch is the plait's own construction.
- **A6 broken geometry: pass.** Every crossing comes from a table and keeps its 3 px gap (counts above).
  - The plait is the real three-strand sequence: the outer strand over the middle, from each side in turn.
  - The bow is the wedding's reef knot with both ends slipped.
  - The kalash wind is five "\" wraps of the wedding's handedness, with its ends out from under the last.
- **A7 mush at zoom: pass.** These were checked at 200–300%:
  - the kalash lip and rings, the leaf veins and the doob;
  - the braid crossings, binding and whippings;
  - the ply chains, rings and bells;
  - the latkan caps and tassels.
- **A8 inconsistent hand: pass.** There is one cord. The plies are its own lens at half size. Every fibre,
  tassel and fray is 0.8 px, and every brass is the same two tones.
- **A9 structural nonsense: pass.** Every length is wound on the border cord or the kalash's neck.
  - The braid comes out from under the top border cord.
  - The bells hang from rings threaded on the saffron ply.
  - The latkans cap the bow's tails, and the whippings bind the tassel heads.
  - The saffron ply's sag is paid for by the red ply's kink.
- **A10 motif soup: pass.** Each card has one device; the haldi's kalash, two leaves and doob are the
  slate's.
- **A11 figures: pass.** None. The bells' slit is straight, so no bell reads as a face (fixed in round 2).
- **A12 mash-up: pass.** All of these belong to one Hindi-belt wedding week:
  - the haldi's kalash with mango leaves and doob;
  - the mehendi's choti with phundne;
  - the sangeet's ghungroo, with the dholak named in its note;
  - the reception's dori with latkans.
- **A13 Western stand-ins: pass, with care.** The reception's bow is the gathbandhan's reef knot with both
  ends slipped, on the kalava, ending in brass latkans: a dori tie, not a gift-ribbon bow.
- **A14 pseudo-text: pass.** There are no letter-like marks in the art.
- **A15 background blank: pass.** Every device is drawn and specific to its function.
- **A16 wrong facts: pass.** Tuesday 18, Wednesday 19, Thursday 20 and Saturday 22 January 2028 (21 January
  2028 is a Friday). The copy is the slate's.
- **A17 boilerplate: pass.** None, and no exclamation marks.
- **A18 template furniture: pass.** No frames beyond the cord, and no badges or banners.
- **A19 type effects: pass.** None.
- **A20 type sprawl: pass.** Two families on each function card (Rozha One, Bodoni Moda) and two sizes
  (150 and 40), plus 140 for the reception's names.
- **A21 upscale artefacts: pass.** Everything is SVG.
- **A22 material: pass.** One cotton paper (seeds 22–25), and grain on the cord only.
- **A23 flatlay: pass.** None.
- **A24 one image, many functions: pass.** Each function has its own ground, ink and device, and its own
  place on the card. Nothing is the wedding's art recoloured.
- **A25 film tells: pass.** Fade only; the art arrives first, then the text by group. No particles, and
  parallax 0. No warnings.

### P1–P25
- **P1 one idea: yes.** The same cord ties each function's knot.
- **P2 empty paper: yes.** Ground share: haldi 87.5%, mehendi 92.3%, sangeet 91.5%, reception 89.2%. Text
  zones: haldi 56 × 44%, mehendi 59 × 44%, sangeet 72 × 52%, reception 64 × 74%.
- **P3 flat-ink economy: yes.** The cord is 2.2–2.5% red and 2.0–2.6% saffron on every card. The haldi adds
  brass and leaf, the sangeet and reception a little brass.
- **P4 honest grounds: yes.** The slate's grounds and inks: 7.65, 7.72, 8.81 and 9.63:1.
- **P5 construction logic: yes.** The x 120–960 column and the 62/106 px pitch hold throughout; the devices
  sit on the axis; each knot is built from its crossing table.
- **P6 one hand: yes.** The same cord, edge, fibre, shadow, paper and two-tone brass.
- **P7 deliberate imperfection: yes.** Every irregularity is seeded:
  - kalash wraps 61–65 and ends 71 and 73;
  - plait strands 81, 85 and 89, binding 97–99, tassels 141, 147 and 153, whippings 161–163;
  - sangeet cord 91 and 92, plies 5 and 6, bells 101–105;
  - bow 17, 27, 57, 63, 67, 71 and 77, latkans 151 and 157.
- **P8 a named tradition: yes.** Kalava; kalash sthapana with mango leaves and doob; the choti with phundne;
  ghungroo; the dori with latkans.
- **P9 museum art: not applicable.**
- **P10 restrained metal: yes.** Brass appears only on the kalash, the ghungroo and the latkan caps. On
  turmeric it is 1.76:1, so the dark tone draws the kalash's edges: the lower curve, rings, lip line and
  mouth.
- **P11 hierarchy: yes.** 150 / 40 (3.75:1); the reception is 150 / 140 / 40.
- **P12 typographic detail: yes.** Lining figures in the dates and times; curly apostrophes (Pragya’s,
  family’s); the slate's middle dots.
- **P13 the date as one unit: yes.**
- **P14 scripts (must): yes.** Rozha One 150, lang hi, line-height 1.55, no tracking. The shaping was checked
  at 1:1.
- **P15 bilingual balance: yes.** The Devanagari title leads each function card; the Latin follows in one
  ink.
- **P16 air round the hero: yes.**
  - Sangeet: 64 px from the title to the cord, and 70 px from the bells to the invitation.
  - Mehendi: about 73 px from the tassels to the title.
  - Haldi: 79 px from the dress line to the leaf.
  - Reception: the names keep their 80 px.
- **P17 cultural precision (must): yes.**
  - Smt./Shri throughout.
  - The reception is in the groom's parents' voice.
  - The haldi has the kalash and doob.
  - The Mahila Sangeet is named in full, with the dholak in its note.
- **P18 specificity: yes.** Sinha Niwas, its aangan and courtyard; Patliputra Colony; Boring Road.
- **P19 practical completeness: yes.** Each card has the weekday and date, the time, the venue and city, and a
  dress code or note.
- **P20 suite logic: yes.** See below.
- **P21 phone legibility (must): yes.** Nothing is under 40 px, and contrast is at least 7.65:1. The phone
  renders read; the bells were enlarged for this.
- **P22 text-free art: yes.** `#frame` and `#knot` carry no text, and the film separates them cleanly.
- **P23 Canva-safe: yes.** Every word is live text with a data-role and a data-group.
- **P24 print-ready: yes.** All the art is SVG, with no foil.
- **P25 first and last frame: yes.** The film opens and closes on the wedding poster.

### The suite as a whole
- **One hand.** One cord (the same 16.7 px lens chain, edge, fibres and shadow) runs 64 px inside every trim
  and is never broken. One cotton paper. One Bodoni ladder and one Devanagari display face. One two-tone
  brass. Even the plies are the cord's own lens at half size.
- **Rhythm.** The device moves through the card, so no two cards share a layout:
  - mehendi: hanging from the top edge;
  - sangeet: under the title, in the upper third;
  - wedding: between the names, at the middle;
  - haldi: standing at the foot;
  - reception: tied low.

  The grounds step through turmeric, olive, teal, ivory and bottle green, light and dark in turn.
- **Mood.**
  - Haldi: homely and morning; a brass kalash, green leaves, warm brown type.
  - Mehendi: playful and long; a paranda-like braid with red-whipped tassels.
  - Sangeet: rhythmic and quiet; five bells in a row under the title, on a deep teal night.
  - Reception: formal; the groom's family's voice, a dori bow with brass latkans.
- **Nothing repeated as a template.** The three level-cord cards tie three different things at three heights:
  the bells at 673, the reef knot at 800 and the bow at 1585. The other two cards have no level cord.

### Notes on the slate (stage 2)
- **Haldi hue rule.** 15% outside hue 20–60° and leaves at least 4% cannot be met with the slate's own
  drawing:
  - the turmeric ground #f2c24f alone is 87.5% of the card;
  - saffron (35°) and brass (41°) fall inside the band;
  - two natural-size leaves are 1.85%.

  Measured: 5.32% (leaves 1.85%). The intent, no generated one-hue wash, is met by the red border cord, the
  brown type and the green leaves.
- **Reception.** "The most white space" and "the date ending near y 1180" do not fit the slate's own lines:
  the two-line title at line-height 1.55, the hosts, a two-line invitation and two-line names. It is the
  fullest card (ground 89.2%, against 91.5–92.3% for mehendi and sangeet). Its date ink ends at 1226.5, inside
  600–1300. The hosts line (35 characters) and the first invitation line (36) are kept verbatim.
- **Ghungroo size.** The bells are 38 px, not 26. At 26 px they were 9 px beads at phone width. 38 px is still
  smaller than a real ghungroo against a kalava's thickness. "Strung on the saffron ply" is drawn literally:
  the cord is opened into its plies.

## 8. Handover (stage 2 done)
- **Files.**
  - `haldi.html`, `mehendi.html`, `sangeet.html` and `reception.html`, each on the shared `assets/kalava.js`.
  - `design.json`: five cards, each with file, function, headline and a site block (serif, event emphasis,
    centred, no backdrop; palette contrasts at least 4.8:1). The film block is complete; the order is
    mehendi, sangeet, haldi, wedding, reception.
  - `wedding.html` is unchanged.
- **Builders.** Each takes `{prefix, fn, cx}` and returns `{frame, knot}`:
  - `KK.kalashWind({base})`;
  - `KK.braid({steps, spacing, tails})`;
  - `KK.bells({y, open, sag, gap, d})`;
  - `KK.bow({y, loops, tails})`.

  The pieces are `KK.kalash`, `KK.leaf`, `KK.doob`, `KK.ghungroo`, `KK.latkan`, `KK.whip`, `KK.ply` and
  `KK.tassel`. Read any knot's crossings back from `KK._log` after the call. Never mirror a knot; change its
  seeds.
- **Moving a device.** Change the one number in the card's script (haldi `base`, sangeet `y`, reception `y`;
  the braid's length is `steps`), then move the text by the same step.
- **Still open.**
  - The haldi's brass is low-contrast on turmeric (the slate's colours); it relies on its dark tone.
  - The tassel strands are smooth curves; a few crossing or curled strands would loosen them.
  - The bells differ only in tilt and place.
  - At 300% the last saffron lens at each end of the opened plies lies over the red ply's start: plausible
    (the last half-twist), and invisible at 1:1.

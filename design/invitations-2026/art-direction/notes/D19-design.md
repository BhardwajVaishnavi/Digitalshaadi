# D19 Calendar Leaf: designer's notes

Designer's plan (written before building) and, below it, the self-review against `research/brief.md` §2.
Brief: `slate.json` id D19 and its `SLATE.md` section. Folder `designs/19-calendar-leaf/`, film folder
`films/19-calendar-leaf/` (and `films/19-calendar-leaf-save-the-date/` for the save-the-date cut).

## 1. Plan

### The idea in one sentence

The tear-off day calendar from a Kanpur kitchen wall, on the morning of the wedding: one leaf, 13 June 2027, printed
in black and holiday red with a blue month band, under the torn stubs of the days already gone and two staples, with
the couple and the day's details printed where the leaf keeps its small notes.

### Grid and margins (px on the 1080 × 1920 card)

- **Chipboard** fills the whole card; the pad sits on it. Board margins: x 0–90 and x 990–1080 at the sides,
  y 0–144 at the head, y 1800–1920 at the foot.
- **The pad** is x 90–990 (900 px wide), from its cut top edge at y 144 to its foot at y 1800.
  - **Stub zone** y 144 to about y 572: four torn stubs (the leaves of 9–12 June) stapled over today's leaf. Their
    torn lower edges wander between about y 548 and y 572, stepping down from the front stub to the back one, so
    each shows a sliver of torn edge; a sliver of today's leaf shows between the last stub and the perforation.
  - **Staples**: two, crowns 116 px long, centred on the leaf's quarter points (x 315 and x 765), crown top at
    y 196 (52 px under the pad's top edge).
  - **Perforation**: centre line y 580, slots 6 px long × 3 px across the line (my reading of the slate's
    "3 × 6 px slots"), on a 12 px pitch, symmetric about x 540, stopping 6 px short of each leaf edge.
  - **Leaf content column**: centred on x 540. The month band is inset 40 px from the leaf's edges (x 130–950)
    so the leaf's own paper frames it, the way a cheap press prints without bleed (and so the leaf does not read
    as a calendar app icon, A18). Text lines run at most about 630 px wide (x 225–855).
- **Vertical rhythm** (glyph extents; the date unit sits inside y 600–1300 as the slate asks):

  | element | y (ink) | notes |
  |---|---|---|
  | perforation | 578.5–581.5 | |
  | month band | 596–676 | 80 px, so the text box of the 64 px caps sits wholly on blue (the slate's 600–670 plus 4 px each way) |
  | JUNE 2027 | caps 609–661 | centred optically in the band |
  | SUNDAY · रविवार | about 692–751 | baseline 751; the ि matras rise to 692, the caps start at 699 |
  | 13 | about 768–1142 | 373.8 px tall, 334.5 px of ink (357.9 px advance) |
  | Tanvi & Gaurav | about 1170–1268 | 98 px caps, 650 px wide, about 28 px under the numeral |
  | शुभ विवाह | about 1312–1390 | baseline about 1371 |
  | hosts, hosts, request | baselines about 1447, 1499, 1551 | 52 px pitch (40 px × 1.3) |
  | time, venue | baselines about 1615, 1667 | the small print ends by y 1680 |
  | empty leaf | 1680–1800 | the leaf's foot |

  These are the starting values; I will set the final ones by eye in the render rounds and measure every baseline
  in the browser (a scratch script prints each element's baseline offset, so the HTML carries plain `top` values).

### Stroke family

The card has almost no line work: the hand is a family of small flat shapes and edges.

- 3 px: the staple crowns (flat metal, #8a8985).
- 2 px: the staples' bite, a darker #5e5d5a strip along each crown's lower edge (never a lighter top line).
- 6 × 3 px: the perforation slots (#c9c6bd, rounded ends).
- 1 px: sheet edges (the leaves under today's leaf peep out by 1–3 px at the pad's edges; each stub's side edge
  sits 0–1.5 px off the next, as on a cheaply cut pad).
- 0.5 px: the fibre fringe on every torn edge, lighter than the sheet, with a few seeded fibre whiskers.
- No rules, frames or ornament on the leaf ("the leaf … with a 2% newsprint grain and nothing else"); no `ink`
  filter anywhere (the torn edges are drawn torn, not displaced).

### Motif vocabulary and the shared script

Six things only: the chipboard board, the pad's sheets, the torn stubs, the two staples, the perforation and the blue
month band. No publisher, logo, panchang, tithi, sunrise time or festival data: the leaf carries only the real date,
weekday and month, and the couple's details.

`designs/19-calendar-leaf/assets/leaf.js` (window `Leaf`, after `studio/lib/craft.js`) draws all of it for both cards
from one geometry object (`Leaf.G`) and one palette (`Leaf.P`):

- `Leaf.board(prefix)`: the chipboard, #8a8985 with a 2% fibre grain (fine tooth plus sparse darker and lighter
  flecks), clipped to the board itself so a layer cut for the film carries no stray noise.
- `Leaf.pad(prefix)`: the sheets under today's leaf (edges only), today's leaf (#f3f1eb with a 2% newsprint grain,
  its own seed), the perforation and the blue month band (flat #1f3f8a carrying the same paper tooth and a light
  print grain, so the solid looks printed on newsprint).
- `Leaf.stubs(prefix)`: four torn stubs, each a `Craft.rng(149)` torn-edge path (a slow wander, a fine jitter,
  one stub with a hanging tongue where the tear ran low), the back stubs a step darker in tone (less light reaches
  under the front ones), each with its 0.5 px lighter fibre fringe; then the two staples on top.
- `Leaf.checkDate()`: the date guard. Each card carries `data-date="2027-06-13"` on `#card`; the guard computes
  the weekday from the date arithmetically (no `Date`, so the page stays deterministic) and checks the printed
  month band, numeral, English weekday and Devanagari weekday against it, logging a console error (a render
  problem) on any mismatch. The weekday is taken from the date, never trusted to hand (A16, slate risk 1).

Every random choice is `Craft.rng(149)` (stubs) or a fixed filter seed; every layer's ids are prefixed.

### Layers (DOM order = drawing order; parallax is 0, so depth only labels)

1. `#board` (depth 0): the chipboard.
2. `#pad` (depth 1): the sheets, today's leaf, the perforation, the month band.
3. `#stubs` (depth 1): the torn stubs and the staples (the staples bite into the stubs, so they share their layer).
   Kept as its own layer so the central decision on "the stubs stirring once in a draught" has it ready; I add no
   film-only layer and no `data-step`s (the slate asks nothing of the designer here).

### Type scale (one ladder, four sizes: 460 / 120 / 64 / 40)

| role | family, weight | size | line-height | tracking | colour |
|---|---|---|---|---|---|
| numeral `13` (date) | Big Shoulders Display 900 | 460 px | 1 | 0 | holiday red #c71f1c |
| names | Big Shoulders Display 800 | 120 px | 1 | 0 | press black #151515 |
| month band `JUNE 2027` (date) | Big Shoulders Display 700 | 64 px | 1 | +0.12em (last letter's trailing space removed) | newsprint #f3f1eb on blue |
| weekday `SUNDAY · रविवार` (day) | Big Shoulders Display 700 (SUNDAY, +0.08em) and Hind 600 (रविवार, `lang="hi"`, no tracking) | 64 px | 1.5 | Latin only | red |
| festival line `शुभ विवाह` (title) | Hind 600, `lang="hi"` | 64 px | 1.5 | 0 | black |
| hosts, request | Hind 400 | 40 px | 1.3 | 0 | black |
| time, venue | Hind 600 | 40 px | 1.3 | 0 | black |
| save-the-date lines | Hind 600 (Save the date), Hind 400 (city, Invitation to follow) | 40 px | 1.3 | 0 | black |

Two families. Lining figures are set on every element that carries a figure (`lining-nums`; both faces are lining by
default, measured). Big Shoulders' figures are proportional (the "1" advances 126 px, the "3" 231.8 px at 460 px),
so "13" needs no `pnum`. Hind has no italic, so the request line stays roman. Hind's Devanagari headline sits at 43 px
and its ि at 59 px against Big Shoulders' 52 px caps at 64 px, which balances on the measured specimen (P15); I will
check it again in the zoomed crop.

The red plate sits 1 px out of register, fixed: the two red elements (the weekday and the numeral) are translated by
(+1 px, +1 px) relative to the black plate's grid. Nothing on the leaf traps red against black, so this is true to
the press rather than an effect to be seen. No filter, grain or shadow is applied to any text (Canva must read it as
text, and A19).

### Colour on each card

Newsprint #f3f1eb is the ground (the pad, about 72% of the card, almost all of it empty paper); chipboard #8a8985 is
the board around it (about 28%); press black #151515 for the names and the small print; holiday red #c71f1c for the
numeral and the weekday only (about 3–4% of the card: the red-letter day is the one hot accent with one job); blue
#1f3f8a for the month band only (about 3%). Art-only tones: staple shadow #5e5d5a, perforation #c9c6bd, and the
stubs' shade steps (newsprint darkened by 2–6%, the same hue). Both cards use the same colours (the slate's
per-function block for the save-the-date repeats them).

### How the save-the-date varies the wedding card

The same leaf, stubs, staples, band, weekday, numeral and names, in the same places (the date unit does not move,
so the pair reads as the same day's leaf seen twice). The variable is the small print: the festival line and the
five lines of hosts and details are taken away, and three lines take their place: "Save the date" (Hind SemiBold),
"Kanpur, Uttar Pradesh" and "Invitation to follow" (Hind Regular), all at 40 px, starting about 60 px under the
names. Everything under them is a long calm foot of empty leaf (about 330 px). Six text lines in all, read in a
second; it carries the whole announcement on its own.

### Data roles and arrival order (the film)

- Wedding: band `date`, numeral `date`, weekday `day`, names `names`, शुभ विवाह `title`, the two parent lines
  `hosts`, the request `invite`, time `time`, venue `venue`.
- Save-the-date: band `date`, numeral `date`, weekday `day`, names `names`, "Save the date" `title`, city `venue`,
  "Invitation to follow" `note`.
- `data-group`: 3 for everything down to the request line, 4 for the time and venue (and the save-the-date's city
  and note). On this leaf the hosts print under the names as the leaf's notes, so the handbook's default (hosts in
  group 2) would make them arrive before the weekday and the names above them. With one group, lines arrive top to
  bottom in every scene: the poster frame holds the band, the numeral and the names; the weekday, the festival line
  and the hosts' lines then arrive line by line, then the time and venue. The engine's close keeps group-3 lines and
  the date, so the held last frame is the leaf with its date, weekday, names, festival line and hosts' lines (the
  time and venue leave with the card scene).

### The film block (from the slate)

`preset` kafi-dholak, `tonic` C, `seed` 149, `transition` fade, `arch` null, `particles` none on open, wedding,
save-the-date and close, `parallax` 0, `vignette` 0, `shimmer` 0, `grain` 0.02. Treatment T3 (editorial type): the
leaf is whole at frame 0 and the numeral never moves, counts or flips. The main film is the wedding card alone
(open → wedding → close, about 28 s at 104 bpm); the save-the-date has its own cut. No engine hooks are asked of the
designer ("central decision"); the stubs are a separate layer in case the draught is built.

### Risks I will watch

1. The weekday in both scripts must come from the date: the date guard (and रविवार checked in a zoomed crop).
2. Clip-art: the stubs and staples must be drawn flat and to scale, with no outlines, no hand, no flip, no curl.
3. Calendar-icon look (A18): inset band, paper margins, the stubs and the board make it an object, not an icon.
4. The red plate's offset stays fixed (CSS transform, no randomness).
5. The date unit stays inside y 600–1300; the numeral is not enlarged; the names sit directly under it.
6. The empty stub zone (y 200–548) must read as paper, not as a blank: judge it on the phone render.
7. Tight stacking in the date unit (16–30 px gaps): tight on purpose, but it must not touch or crowd.
8. QA: the numeral's font box (551 px tall at 460 px) overlaps the weekday's and the names' boxes; this is a
   measuring artefact of a 460 px line, which I will confirm and note rather than distort the type for it.
9. Canva: band tracking at 0.12em (under 0.16em), no small low-contrast lines; white-on-blue 64 px caps.
10. Shaping: रविवार (ि before व), शुभ (ु under श), विवाह (ि, ा, ह) checked at 300%.
11. Slate risk 6 (Jyeshtha, and a large 13 recalling terahvin for some UP families) and risk 7 (an optional
    ॥ श्री गणेशाय नमः ॥ for the Hindi-family version): I use the date as given and print no invocation, and report
    both. If the invocation is switched on, it needs chipboard at y 150–200, so the pad's top edge would move down
    to about y 220 (the stubs then y 220–560).

## 2. Render rounds: what changed and why

Every round: `node tools/render-design.cjs designs/19-calendar-leaf --no-pdf`, then `out/sheet.png` and
`out/sheet-phone.png` once, then zoomed crops (1:1 to 4:1, made with sharp in the scratch folder) of what was being
judged. The plan above is kept as written; the points it describes that the build changed are listed here.

**Round 1** (first build). 0 problems, 9 warnings (all overlap warnings, below). The leaf, band, numeral, names and
small print read at once on the phone; type and shaping were right at 2:1 (रविवार: ि before व; शुभ: ु under श;
विवाह: ि, ा, ह). The failure was the top of the card: with the pad's top edge at y 144, the stub zone was 400 px of
blank newsprint with two grey dashes, and the torn edges (white on white, 1.5 px pale shadow) were invisible on the
phone. It read as a notepad, not as a calendar with days torn off (plan risk 6).

**Round 2** (the stub zone rebuilt).
- The pad's cut top edge moved from y 144 to **y 372**; the pad is now x 90–990 × y 372–1800 (900 × 1428, about
  1 : 1.59, a real date pad's proportion), and the grey chipboard shows above it (y 0–372) as the slate's craft line
  says ("chipboard … fills the whole card around the leaf, … above the perforation"). It also settles slate risk 7:
  the optional invocation now has the chipboard at y 150–200 free, with the stubs below it, and nothing has to move.
  Stubs and staples sit in the slate's y 144–560 band, the torn edges running on to y 573 as the plan allowed
  (stubs y 372–573, whiskers to 576; staple crowns y 404–407, 32 px, about 4 mm, under the pad's top edge, on the
  leaf's quarter points x 315 and 765).
- **Five stubs**, stacked the way a pad is torn: the oldest leaf's stub lies on top and has aged a shade
  (#e9e5da), each later one is a little fresher (#ece9df, #efece4, #f1efe8) and yesterday's, at the back, is today's
  newsprint (#f3f1eb). (The plan had four stubs with the back ones darker "for shade"; that was the wrong physics.)
- **Torn edges** redrawn: the sine-wave wander made smooth contour lines and a mesa-shaped "bite" that read as a
  hill on a horizon. Now each edge is a fractal walk (midpoint displacement), small persistent steps where the tear
  jumped a bundle of fibres, a jitter on irregular knots and a fine fibre jitter, with one or two "events" per stub
  drawn through jittered control points with one steep side: a bite in the front stub (x 648–756, up to y 518), a
  torn corner at its right end, a hanging tongue on the second stub (x 158–262), a small bite on the third, a small
  tongue on the fourth, and the cleanest tear (yesterday's) at the back with a torn left corner. Edge extents
  (measured from the paths): front 518–546, then 546–565, 549–560, 559–571, 567–573; the fibre whiskers end by
  y 576.3, clear of today's slots (y 578.5–581.5).
- Each stub casts a **flat overprint shadow** of its own shape, 2.2 px lower (one flat 16% grey, no blur), and keeps
  the slate's lighter fibre fringe (1 px stroke on the edge, so 0.5 px outside it) and 0.5 px whiskers.
- The leaves under today's leaf now peep out on all four sides (one offset right and down, one left and up), so the
  pad's thickness shows at its cut top edge as well as at its foot.
- Checked: text-free art (`wedding.art.png`), a greyscale copy of both cards, the stub fringe at 1:1 and 3:1, the
  staple and the pad's top edge at 4:1, both stub ends and perforation ends at 4:1, the band edge and the numeral's
  edge at 3:1, the save-the-date's small print at 1:1.

**Round 3** (ink and film).
- The blue band's ink texture was coarser than the paper (luminance sd 2.9 levels against the newsprint's 1.3) and,
  beside the perfectly flat live type, looked like a different material at zoom (A22). Mottle 0.035 → 0.015, tooth
  0.05 → 0.03, print grain 0.07 → 0.035: the band now measures sd 1.5 levels, the paper's own tooth.
- Measured grain: chipboard sd 1.8% of luminance (the slate's 2% fibre grain), newsprint and stubs 0.55%
  (p1–p99 spread 2.2%: felt, not seen).
- `data-group`: every line on both cards is now group 3 (the plan had time and venue, and the save-the-date's city
  and note, in group 4). In the first film contact sheet the engine's close kept group 3 and dropped group 4, so the
  held last frame ended on "request the honour of your presence" with no time or venue. With one group the lines
  still arrive strictly top to bottom in every scene, the poster still opens on the band, the numeral and the names,
  and the close holds the complete leaf (the engine cannot keep hosts that print under the names in reading order
  with the handbook's groups 2 and 4: group 2 would arrive before the weekday above it, group 4 would leave a hole
  in the opening).

**Final check**: `render-design` 0 problems, 9 warnings, all "text boxes overlap", all from font boxes, not ink:
- `day`/`date` (358 × 98) and `date`/`names` (358 × 90) on both cards: the 460 px numeral's font box is 551 px tall
  (y 689–1240) while its ink is y 774–1147; the ink gaps are 21 px (weekday to numeral) and 24 px (numeral to names),
  tight on purpose (the slate's date unit).
- 12 px overlaps between consecutive 40 px Hind lines (hosts/hosts, hosts/invite, time/venue; on the save-the-date
  title/venue and venue/note): Hind's font box at 40 px is 64 px tall, the line pitch is 52 px (line-height 1.3);
  the measured ink gaps are 14–16 px.

Final text geometry (ink, measured in the browser): JUNE 2027 609–662 (band 596–676); SUNDAY · रविवार 693–753;
13 774–1147 (x 376–702: 326 px of ink, 358 px advance); Tanvi & Gaurav 1171–1269 (x 215–864); शुभ विवाह 1311–1389;
hosts 1418–1455 and 1470–1506; request 1522–1559; time 1586–1623; venue 1637–1675 (the small print ends by 1680).
Save-the-date: the same down to the names, then Save the date / Kanpur, Uttar Pradesh / Invitation to follow at
40 px from y 1324 (52 px pitch), the leaf's foot empty from about y 1475 to 1800.
Contrast (QA): JUNE 2027 8.52:1 on the blue; red weekday 5.01:1 and numeral 5.0:1; every black line 15.8–15.9:1.
Shares (k-means, 6 clusters, 64 × 64): chipboard #888886 40%, newsprint #efede6 40%, an antialiasing mix #cec7c2
14%, red #c71d1a 2.5%, blue #2e457c 2.5%. Pixel counts: newsprint (with the stubs) 52%, chipboard 38%, red 3.8%,
text ink 7.4% (wedding) and 6.1% (save-the-date).
Site block: `textZone` {x 13, y 36, w 74, h 55} on both cards (x 140–940, y 691–1747): plain newsprint below the
blue band, so the site's dark text never lands on blue; the measured zone is 18/29/64/61 (wedding) and 18/29/64/50.

## 3. Film check (contact sheets only; the full render is central)

- Main film (`--contact-only`): open 4 bars, wedding 5, close 3 at 104 bpm (kafi-dholak in C, seed 149), 30.7 s,
  `fade` only, no particles, parallax 0, vignette 0; make-film printed no warnings. Frame 0 is the poster: JUNE 2027,
  13 and Tanvi & Gaurav. The weekday, festival line, hosts, request, time and venue arrive top to bottom within
  about 2 s; the layers separate cleanly (no doubled or ghosted text, nothing cut off, the stubs on their own layer);
  the close holds the complete leaf from about 23 s to the end.
- Save-the-date cut (`--cut save-the-date --contact-only`, `films/19-calendar-leaf-save-the-date/`): open 2 bars,
  close 2, 12.2 s, no warnings. Frame 0 is the poster; the weekday, Save the date, the city and Invitation to follow
  arrive in order by about 2 s; the whole leaf then holds, still, to the end.
- Watch items for the central film decision (engine behaviour, not something the cards can change): (1) in the
  main film the same card is shown in three scenes, so at the two scene changes (about 9.2 s and 20.8 s) the text
  crossfades away and arrives again, and the numeral (role `date`) fades up 12 px in the card and close scenes, which
  sits awkwardly with the slate's "the numeral never moves"; holding the poster roles through a same-card scene
  change would fix it. (2) In the card scene the engine ink-wipes the `title`, so शुभ विवाह is half shown for a
  moment (a smooth wipe over the shaped line in the reading direction, not letter by letter; a fade would be safer
  for Indic titles). The slate names शुभ विवाह's role as `title`, so I kept it.

## 4. Self-review (brief §2), both cards

W = wedding, S = save-the-date. Fixes made in the rounds are named; open items are marked.

### A-items (any "yes" is a must-fix)

- **A1 One-hue ramp.** No, W and S: two flat grounds (chipboard grey, warm newsprint) and two unrelated inks (red,
  blue) plus black; no smooth mid-tone ramp (k-means above).
- **A2 Light paper cannot have.** No: no glow, bloom, halo, sparkle or vignette. The only shading is flat: the stubs'
  2.2 px overprint shadows and the staples' darker bite. Film vignette 0.
- **A3 Gradient metal.** No: there is no gold; the staples are one flat metal tone with a darker bite, no highlight.
- **A4 Known AI palettes.** No: newsprint #f3f1eb, chipboard #8a8985, red #c71f1c, blue #1f3f8a; neither ground is
  pure white or black.
- **A5 Near-repeats.** No: the perforation is one exact 6 × 3 px slot on a 12 px pitch, symmetric about x 540; both
  staples are the same shape at mirrored positions; the band is one rectangle. Only the tears differ, as tears do.
- **A6 Broken geometry.** No: no tessellating pattern; the slot row and the band are exact.
- **A7 Mush at zoom.** No: at 3:1–4:1 the torn edges keep a crisp fringe, whiskers and stepped tears; staples, slots
  and band edges are crisp; all type is live text.
- **A8 Inconsistent hand.** No: one family of flat shapes (3 px crowns, 2 px bites, 6 × 3 px slots, 1 px fringe,
  0.5 px whiskers), the same on both cards (one script, `assets/leaf.js`); no wobble filter on any straight edge.
- **A9 Structural nonsense.** No (fixed in round 2): the stubs now stack in the order they were torn, oldest on top;
  the staples sit through all of them near the pad's cut top edge on the quarter points; today's perforation lies
  below every stub; the under-sheets peep out on all four sides. Accepted stylisation: the stubs end about 7–62 px
  above today's perforation, i.e. they were torn a little above their own perforations, as hurried tears are.
- **A10 Motif soup.** No: one object (board, sheets, stubs, staples, perforation, band); nothing in the text zone.
- **A11 Figures and faces.** No: none, no hands, no deities.
- **A12 Cultural mash-up.** No: one everyday North Indian object, nothing from another tradition.
- **A13 Western stand-ins.** No.
- **A14 Pseudo-text in the art.** No: the art has no letters or marks (the band is blank in `art.png`); every word
  is live text; no publisher, logo, panchang or tithi is invented.
- **A15 The background-blank product.** No: a type-led object, no arch, no frame of ornament.
- **A16 Wrong facts.** No: 13 June 2027 is a Sunday; the date guard computes it from `data-date` and checks JUNE 2027,
  13, SUNDAY and रविवार on both cards (no console error); one date convention (the leaf's own); "at" for the baraat
  and pheras; no placeholders. W and S identical facts.
- **A17 Boilerplate copy.** No: the slate's lines only; no exclamation marks.
- **A18 Template furniture.** No: the calendar leaf is the card's object at full scale (the slate's concept), not an
  icon used as furniture; no icon row, clock, pin or QR. The inset band, the paper margins, the board and the torn
  stubs make it a printed object rather than an app icon.
- **A19 Type effects.** No: no shadow, outline, glow or gradient; the red plate's 1 px offset moves the red type
  whole (nothing is doubled).
- **A20 Type sprawl.** No: two families, four sizes (460 / 120 / 64 / 40), no script face.
- **A21 Upscale and fill artefacts.** No: no raster images at all.
- **A22 Material that is not material.** No (fixed in round 3): one newsprint grain for the leaf and the stubs, the
  band's ink calmed to the paper's own tooth, the chipboard its own 2% grain; all type flat.
- **A23 Flatlay mock-up.** No.
- **A24 One image, many functions.** No: the save-the-date is deliberately the same leaf (the slate's concept), and
  what changes is the small print (the festival line, hosts and details become Save the date, the city and
  Invitation to follow), not just a title word.
- **A25 Film tells.** No from the contact sheets: poster at frame 0, one transition type (fade), no particles, no
  drift, held last frames, no letter-by-letter typing. Watch items for the central film (section 3): the same-card
  re-reveal at two scene changes (the numeral fades up 12 px) and the ink-wipe on शुभ विवाह. The music is not
  judged here (contact sheets only).

### P-items (any "no" is a should-fix, "(must)" items must pass)

- **P1 One idea.** Yes: the wedding as the red-letter day on a tear-off calendar leaf; one hero, the red numeral with
  the couple under it.
- **P2 Empty paper.** Yes: text ink 7.4% (W) and 6.1% (S); the rest is flat newsprint or chipboard; the site's text
  zone (74% × 55%) is plain newsprint.
- **P3 Flat-ink economy.** Yes: newsprint 52% (the ground), chipboard 38%, and black, red (3.8%, the date only) and
  blue (2.5%, the band only): five colours. Note: moving the pad's top edge to y 372 raised the chipboard share from
  about 28% to 38%; the newsprint is still the main ground.
- **P4 Honest grounds.** Yes, with a note: newsprint #f3f1eb is warm, not white; press black #151515 is a neutral
  near-black (not pure black, though not tinted), the slate's own ink for a cheap pad.
- **P5 Construction logic.** Yes: stated 12 px slot pitch, symmetric, stopping 6 px short of the leaf edges; staples
  on the quarter points; band inset 40 px; text centred on x 540; the only asymmetry is the tears.
- **P6 One hand.** Yes: one script draws both cards.
- **P7 Deliberate, consistent imperfection.** Yes: the red plate fixed at +1/+1 px; tears from `Craft.rng(149)`;
  fixed filter seeds; identical in every render and film frame.
- **P8 A named tradition.** Yes: the Indian tear-off day calendar (date pad) and its print logic: two inks and a
  month band on newsprint, a perforation, staples, torn stubs.
- **P9 Museum art (must).** Not applicable: no museum art; `credits` is empty.
- **P10 Restrained metal.** Yes: no foil; the staples are flat grey metal.
- **P11 Hierarchy from size and space.** Partly. Four sizes; names to body 3:1. The numeral is 11.5:1, above the 9:1
  band, because it is the calendar's numeral and the card's object (the slate fixes its size). The weights (Black,
  ExtraBold and Bold in Big Shoulders; SemiBold and Regular in Hind) and the red date mark kinds of information as a
  date pad does; that is the slate's system, so I kept it.
- **P12 Real typographic detail.** Yes: lining figures throughout; real ampersands (Big Shoulders in the names, Hind
  in the hosts); real middle dots; no ranges, quotes or small caps needed.
- **P13 The date as one unit.** Yes: month, year, weekday and day in Big Shoulders Display as the leaf's own unit,
  with रविवार in its script's face beside the weekday.
- **P14 Scripts set properly (must).** Yes: रविवार and शुभ विवाह in Hind with `lang="hi"`, letter-spacing 0,
  line-height 1.5; shaping checked at 2:1 (matras and the ु placed correctly); no dandas or visarga used.
- **P15 Bilingual balance.** Yes: रविवार at 64 px beside SUNDAY, its headline at the caps' height; शुभ विवाह at
  64 px as the festival line in the same black.
- **P16 Air around the names.** No, deliberately: the names sit 24 px under the numeral and 42 px over शुभ विवाह
  (name height 98 px), because the slate locks the couple to the date ("read with the date, not as its caption")
  and the small print must end by y 1680. Outer margins are fine (text within x 215–865). Not changed: it would
  break the slate's date unit.
- **P17 Cultural precision (must).** Yes: the universal sample prints no invocation (slate); one honorific system
  (Smt./Shri); the function's own name (शुभ विवाह, the copy deck's headline); Baraat and Pheras, the UP words. The
  optional ॥ श्री गणेशाय नमः ॥ (slate risk 7) now fits on the chipboard at y 150–200 without moving anything.
- **P18 Specificity.** Yes: Aamrai Lawns, Civil Lines, Kanpur, and the kitchen calendar of a North Indian home.
- **P19 Practical completeness.** Yes: date with weekday, both times with "at", venue and city; ten lines on W, the
  longest 35 characters (the request line, as given); S has the date, the city and Invitation to follow.
- **P20 Suite logic.** Yes: one grid, type system, date unit and hand; S changes one variable (the small print);
  each card works alone.
- **P21 Phone legibility (must).** Yes: the smallest text is 40 px; the lone short lines on S are 40 px; black lines
  15.8:1, red 5.0:1 (large type), white on blue 8.5:1; the greyscale copies read.
- **P22 The text-free art is still art.** Yes: the board, the pad with its stubs and staples, the perforation and an
  empty blue band, complete and calm, with the leaf clear for the website's text.
- **P23 Canva-safe.** Yes: every word is live text with a `data-role`; two families; tracking 0.12em (band) and
  0.08em (SUNDAY); no small low-contrast lines. To check in Canva: the weekday line mixes two faces in one line.
- **P24 Print-ready.** Yes: all vector, no Pro elements, no foil.
- **P25 First and last frame.** Yes: frame 0 is the poster with the names and the date in both films; both end on a
  held frame; one transition type. Watch items in section 3.

## 5. Handover

- Files: `designs/19-calendar-leaf/` (wedding.html, save-the-date.html, design.json, assets/leaf.js, out/),
  `films/19-calendar-leaf/` and `films/19-calendar-leaf-save-the-date/` (contact sheets only).
- Slate facts used as given and reported: the date (13 June 2027 falls in Jyeshtha, and a large 13 can recall
  terahvin for some UP families: slate risk 6 offers Sunday 16 May 2027; switching is four edits, which the date
  guard checks). The slate's y figures were followed to within a few px: the band is y 596–676 (80 px, so the 64 px
  text box sits wholly on blue), and the weekday, numeral and names sit 10–18 px lower than the slate's figures,
  still inside y 600–1300; the slate's "358 px wide" numeral is its advance width (326 px of ink).
  "3 × 6 px slots" is read as 6 px along the line, 3 px across. `Craft.misregister` wraps SVG; the red plate here
  is live text, so the same fixed offset is a CSS `translate(1px, 1px)` on the red type.
- Fonts: Big Shoulders Display and Hind are not on brief §4.1's list; confirm them in Canva's font menu (or upload
  the OFL files to the Brand Kit) before production, as the slate says.

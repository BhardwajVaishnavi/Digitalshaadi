# D20 Goan Azulejo: designer's notes

Single: `wedding.html` (Nuptial Mass) and `save-the-date.html`, Goan Catholic, Siolim (Bardez).
Brief: `slate.json` D20 and `SLATE.md` §D20. Designer's plan written 6 December 2026, before building.

## 1. Plan

(As written before building. Section 2 records what the rounds changed: the split joint flowers, the
washed cross in a ruled frame, the names 100 px apart, the parents' line break, the stacked date element.)

### The idea in one sentence
The card is a lime-washed Goan house wall: a small tile painted with a plain cross, the couple's names
painted in cobalt on a 4 × 2 azulejo nameplate set into the wall, the Mass and reception written on the lime
wash below, and a course of red laterite at the foot. The save-the-date is the same wall with one large tile
carrying the date.

### Grid and margins (px on the 1080 × 1920 card)
- One centred axis, x = 540. Text column x 72–1008 at most; the longest line ("Mr. Agnelo & Mrs. Lavina
  Fernandes", 578 px) runs x 251–829, so the column is 54% of the width and every line keeps 250 px of wall
  on each side (outer margins far above 80 px).
- Tile module: 180 px glazed face + 4 px grout #d5d1c8 (pitch 184). Every panel has grout on every edge.
  - Wedding nameplate: 4 × 2 tiles = 740 × 372, x 170–910, y 590–962 (faces at x 174 + 184 i, y 594 and 778).
    Its grout lines fall at x 354–358, 538–542, 722–726 and y 774–778.
  - Wedding cross tile: one 112 px face in 4 px of grout = 120 px, x 480–600, y 150–270.
  - Save-the-date tile: one 472 px face in 4 px of grout = 480 px, x 300–780, y 820–1300.
- Laterite plinth: y 1700–1920 on both cards (a lime-plaster coping line at its top, one course of cut
  laterite below with lime-mortar joints at x 300 and 780, so the middle block sits under the axis).
- Text baselines on a 26 px grid: lines inside a group 52 px apart (2 units), groups 78 px apart (3 units).
  Wedding baselines: blessing 338; hosts 416; request 468 and 520; [nameplate 590–962, names inside it];
  parents 1040 and 1092; date 1170; Mass 1222; church 1274; reception 1352. The wall below (to 1700) stays
  empty above the plinth. Film safety: the names (inside the nameplate, about y 640–915) and the date
  (1142–1179) sit inside y 600–1300; every line inside x 72–1008 and y 144–1700.
- Save-the-date: names baseline 684 (ink y 600–745), "Save the date" baseline about 770, the tile 820–1300
  with the date inside it, "Siolim, Goa" about 1376, "Invitation to follow" about 1430. The top of the wall
  (0–600) is left empty: the tile is set at eye level on a plain wall.

### Stroke family (one hand for both cards)
- Brush line, the painter's outline: #1b2d5a, a filled stroke whose width swells 3 → 6 → 3 px along its
  length, with a round blob (r about 3.4 px) where the brush lands or lifts. The `ink` filter (scale 1.0) is
  allowed on this line only (organic strokes: stems, leaves, petals), never on straight work.
- Ruled line: #1b2d5a, 3 px, straight, no displacement (the inner rule of every border, the cross outline).
- Filete: the outer band of every border, cobalt wash #2051a3, 8 px, straight, grain only.
- Washes (first pass, under the line): cobalt #2051a3 and pale cobalt #7f9bcd, flat, with print grain;
  set about 1 px off the line pass on each tile (two passes by hand).
- Grout 4 px #d5d1c8; tile edge: a 1.5 px glaze roll-off line a shade darker than the glaze.
- Crackle: hairlines 0.7 px in warm grey at low opacity, on one tile only.
- Text rules: none (no dividers are planned).

### Motif vocabulary and how it is drawn
Shared script `assets/azulejo.js` (loaded by both cards after `studio/lib/craft.js`), seeded with
`Craft.rng(163)` and per-tile sub-seeds. It draws, in tile coordinates:
1. The wall: lime wash #f1efe9 with a 2% trowel texture (wide horizontal turbulence) and a fine tooth,
   clipped to the sheet so exported layers carry no stray noise.
2. A tile: glaze #f4f3ee, two or three 2%-lighter glaze pools, the roll-off edge line.
3. The border (a true repeat, P5/P8): along every outer edge of a panel, from the tile edge inwards: the
   8 px cobalt filete, 4 px of glaze, a 22 px vine band, the 3 px inner rule. The vine band unit is one tile
   long and mirror-symmetric about the tile's centre: a four-petal flower at the centre (cobalt petals, dark
   centre blob, brush outline), a stem leaving it on each side in a cosine arch that meets the tile edge flat
   (zero slope), so the stem runs straight across every grout joint into the next tile, and one pale-wash
   leaf at each arch's crest. Every border tile is the same drawing; only the brush swell varies by seed.
4. Corner tiles (drawn once, set in four rotations): the filete and the inner rule turn a square corner;
   the vine bands meet in a corner square holding a rosette (four pale petals round a cobalt centre); each
   arm then runs exactly like a border tile's half (flower at 90 px from the corner side, joint flat), so
   the frame closes and turns its corners on its own corner pieces.
5. The cross tile: a plain Latin cross (66 × 44 px, 11 px bars, crossbar at a third) in cobalt wash with
   a ruled outline, inside the tile's own 4 px filete. No rays, no crucifix, no dagger glyph.
6. One crackled tile on the nameplate (the bottom-left corner tile, clear of the names), a seeded
   Voronoi craze in part of the glaze.
7. The laterite course: flat #a0533a with a light mottle, pores (dark irregular pits, a few ochre flecks)
   placed by `Craft.rng(163)`, lime-mortar joints, the plaster coping line at y 1700.
Motif types on the card: the tile (with its vine border), the cross, the laterite: three, all of one place.

### Type scale (two families: Corinthia, Crimson Pro; no small caps, no Indic line)
| Role | Family and style | Size | Line-height | Tracking | Colour |
|---|---|---|---|---|---|
| names (wedding, two lines on the tiles) | Corinthia 400 | 150 px | lines about 108 px apart | 0 | line ink #1b2d5a |
| names (save-the-date, one line) | Corinthia 400 | 150 px | 1.0 | 0 | #1b2d5a |
| blessing (wedding) | Crimson Pro italic 400 | 40 px | 1.25 | 0 | cobalt #2051a3 |
| hosts | Crimson Pro 400 (italic ampersand if it reads better) | 40 px | 1.25 | 0 | #1b2d5a |
| request (invite) | Crimson Pro italic 400 | 40 px | 1.25 | 0 | #1b2d5a |
| parents | Crimson Pro 400, "son of" in italic | 40 px | 1.25 | 0 | #1b2d5a |
| date (wedding) | Crimson Pro 600, lining figures | 40 px | 1.25 | 0 | #1b2d5a |
| Mass time, church, reception | Crimson Pro 400, lining figures | 40 px | 1.25 | 0 | #1b2d5a |
| "Save the date" | Crimson Pro italic 400 | 40 px | 1.25 | 0 | cobalt #2051a3 |
| date on the tile | Crimson Pro 600, lining figures: "Saturday" 56, "8" 200, "January 2028" 56 | 200 / 56 px | set by baseline | 0 | #1b2d5a |
| "Siolim, Goa"; "Invitation to follow" | Crimson Pro 400; italic | 40 px | 1.25 | 0 | #1b2d5a |
The ladder is 200 / 150 / 56 / 40 (the wedding uses 150 and 40, the save-the-date all four). Corinthia
never sets a figure. Hero to body 3.75:1 (wedding), 5:1 (save-the-date).

### Colour on each card
- Wedding: lime wall #f1efe9 (about 70% of the card), glaze #f4f3ee, grout #d5d1c8, cobalt #2051a3 (the
  border's filete and petals, the cross, the blessing line: the card's one accent), pale cobalt #7f9bcd (wash
  only, never text), line ink #1b2d5a (all other text and the painter's outline), laterite #a0533a (the
  plinth, about 11%). Contrast: ink on lime 11.6:1, cobalt on lime 6.6:1.
- Save-the-date: the same wall, plinth and inks; the tile's glaze #f4f3ee carries the date in line ink
  (12.0:1); "Save the date" is the cobalt italic voice line, as the blessing is on the wedding card.

### How the save-the-date varies the wedding card
Same wall, plinth, tile hand and type system; one variable changes: the object on the wall. Instead of
the cross tile and the 4 × 2 nameplate it carries one large tile whose painted frame turns its four
corners within the one tile, with the date painted in it as the hero ("Saturday" / "8" / "January 2028",
one typographic unit). The names move onto the wall above it on one line, and the card holds five text
items instead of twelve, so it reads in a glance and stands alone months before the invitation.

### The film
`design.json` film block from the slate: preset `bilawal-chimes`, tonic F, seed 163, transition `arch`
with the `round` arch (its rule drawn in cobalt: `gold` #2051a3; `paper` #f1efe9), particles none on
open, wedding, save-the-date and close, parallax 0 (architecture: the panel never moves), vignette 0,
shimmer 0, text_blur 4, grain 0.02. Layers: `#wall` (lime wash), `#plinth` (laterite), `#tiles` (grout,
glaze and painting of every tile), all depth 0 because the tiles are set into the wall. Text groups:
1 blessing; 2 hosts and request; 3 names (bride "Leanne", groom "& Craig") and parents; 4 date, Mass,
church, reception. The engine hook "morning light crossing the lime wall" is a central decision: nothing
to prepare beyond keeping the wall, plinth and tiles in their own layers. The main film is the wedding card
alone; the save-the-date gets its own cut (`--cut save-the-date`).

### Risks I will watch
1. The souvenir look: no blue-and-white wallpaper; the tiles stay a small object on a plain lime wall.
2. The border at phone size: it must read as a crisp painted frame, not a grey fuzz; detail must hold at
   300% (A7) and repeat exactly (A5, P5): one unit, exact joints, corners on corner tiles.
3. Names cramped in the nameplate: Corinthia 150 px is 84 px above and 61 px below the baseline ("g"),
   so the two lines must sit inside a field of about 280 px; check the air at the top and bottom.
4. Type over grout: live text crossing a joint reads as type laid on a picture. Test cutting the joints
   through the painted names with a CSS mask (the text stays live), and keep it only if it reads as paint.
5. Phone legibility of 40 px Crimson Pro (small x-height): check the phone render and the greyscale copy.
6. The cross: small, plain, painted; never rays, glow or the † glyph.
7. A cold, empty top on the save-the-date: judge the wall above the names by eye.
8. The laterite band too heavy or too busy: a calm course with few, small pores; no text near it.
9. Ink filter only on the organic brush line; no stair-steps on rules, filete, grout or the cross.
10. Corinthia must never set a figure; every date and time in Crimson Pro with lining figures.

## 2. Rounds (what I looked at, what I changed)

Every round: `render-design.cjs` on the folder, then the full card once, the phone render, `out/sheet.png`
and `out/sheet-phone.png`, then zoomed crops (sharp, 1:1 to 3:1) of what I was judging.

1. **Wedding, first build** (0 problems, 0 warnings). The cobalt filete and the cross were blotched with white
   (the wash filter cut holes up to 30% deep: it read as marble, not a wash); the glaze pools showed as white
   clouds; the vine read as a dark wavy line with specks at phone size (petals 2 to 9.6 px, leaves 14 px); the
   cross with a 3 px outline over a mottled fill looked like an icon; the crackle cells were about 33 px and
   read as a broken tile. Fixed in `assets/azulejo.js`: the wash now varies in density from about 86% to full
   in broad patches with a fine print grain; pools at 30% white; rounded petals 12 px long, leaves 18 px;
   a pale four-petal flower centred in the grout at every joint, so each tile carries half of it and the
   flower closes only when the tiles are set (the azulejo's split motif, which also proves the exact repeat);
   the stems now start in a flower's heart or at a petal tip; a bolder corner rosette (cobalt petals on the
   axes, pale on the diagonals); crackle at 90 sites, fading out from its heart in three opacities.
2. **Wedding, border rework.** At 3:1 the vine reads as a painted vine: rosette, cobalt flower, pale split
   flower, cobalt flower... The laterite pores read as spots: the big ones now get a lit lower lip, so they read
   as pits. I tried moving the whole layout down 52 px (two grid units) to fill the wall above the plinth, then
   reverted to the slate's geometry (cross tile y 150–270, nameplate y 590–962), because the slate fixes those
   positions and the save-the-date's names (y 600–745) then sit at the same eye level as the nameplate. The
   names were tightened from 108 to 100 px apart (baselines 738 and 838): 27 px of air to the inner rule above
   and 26 px below. The parents now break "son of Mr. Savio / & Mrs. Conceição Menezes" (the ampersand leads
   the line, as on "& Craig").
3. **The pair.** Built the save-the-date on the same wall and plinth: the names on one line (Corinthia 150 px,
   baseline 684, ink y 600–745), "Save the date" in cobalt italic (baseline 780), the 480 px tile at
   x 300–780, y 820–1300, the date stacked inside it as one element (`AZ.stackBaselines`: "Saturday" 957,
   "8" 1116, "January 2028" 1191; the block is centred 6 px above the field's centre, with 42 px between
   the day's baseline and the figure and between the figure and the month's capitals), "Siolim, Goa" (1378),
   "Invitation to follow" (1430). Three separate date lines gave two overlap warnings (Crimson Pro's
   content boxes are much taller than its figures), so the date became one element of three block lines,
   each shrunk to its content so the measured text zone stays honest. Corinthia's ampersand sat 12 px from the
   "e" and 29 px from the "C" (measured in canvas): margins of 9 and −8 px even both gaps at 21 px. A small
   crackle sits in the big tile's top-right corner, clear of the date.
4. **Checks.** Greyscale copies of both phone renders read; the text-free art is calm; a 300% overlay of two
   neighbouring edge units differs only by the hand. Brush variation cut from ±6% to ±3% (brief A5); glaze
   pools down to 20% white, about 2% lighter than the glaze (on the big tile the 30% pool read as a soft
   highlight); the stem's swell raised from 4.2 to 4.8 px and the commas to 5.8 px, so the brush runs from
   3 px to about 6 px as the slate asks.
5. **Cross tile.** The cross had a 1.8 px contour and a 1.8 px inner rule, the only hairlines in the ornament.
   It is now painted like the petals (one cobalt wash, no contour; 60 × 40 px, 10 px bars, crossbar a third
   down) inside the nameplate's own frame (the 8 px filete and a 3 px ruled line), so the pair has one rule
   weight. Final render with PDFs: **0 problems, 0 warnings**; text zones wedding x 21 y 14 w 58 h 59,
   save-the-date x 18 y 28 w 63 h 49. Contrast against the art: 11.2–11.9:1 for the line ink, 6.5:1 for the
   cobalt voice lines.

## 3. Films

- Main film (wedding alone, 33 s: open 10 s, card 13.3 s, close 9.7 s), `films/20-goan-azulejo/out/contact.png`:
  frame 0 is the poster (cross tile, nameplate with "Leanne" over "& Craig", "Saturday, 8 January 2028");
  the blessing arrives at 1 s, the hosts and request at 2–3 s, the parents at 3–4 s, the Mass, church and
  reception by 5 s (data-group order); the card scene brings the lines back in group order with the names
  inked left to right; the round arch, ruled in cobalt, wipes to the close (names and date), which holds to
  the last frame. The three layers export cleanly (wall opaque; plinth and tiles transparent around their
  shapes), the names' grout-cut masks survive in the text images, and nothing is cut off or doubled.
  make-film: no warnings.
- Save-the-date cut (16.3 s), `films/20-goan-azulejo-save-the-date/out/contact.png`: frame 0 has the names
  and the whole date tile; "Save the date" arrives at 1 s, "Siolim, Goa" at 2 s, "Invitation to follow" at
  3 s; the close holds the whole card. make-film: no warnings.
- Nothing to prepare for the engine hook ("morning light crossing the lime wall", a central decision): the
  wall, the plinth and the tiles are separate layers, all depth 0.

## 4. Self-review against brief §2 (both cards, item by item)

W = wedding.html, S = save-the-date.html. Pass unless marked.

| Item | W | S | Notes and what was done |
|---|---|---|---|
| A1 One-hue ramp | pass | pass | k-means (6, 64×64): W lime #efede7 59.6%, laterite #9d533b 10.9%, the rest blue-greys of type and tiles; S lime 71%, laterite 11.1%. One flat ground and two unrelated hues (cobalt, laterite). |
| A2 Impossible light | pass | pass | No glow, halo, sparkle or vignette (film vignette 0, shimmer 0). Glaze pools cut from 50% to 20% white over two rounds because at 50% and 30% they read as highlights. |
| A3 Gradient metal | pass | pass | No metal; foil none. |
| A4 AI palettes | pass | pass | Lime #f1efe9 and glaze #f4f3ee, never pure white; not a haldi, flatlay or champagne ramp. |
| A5 Near-repeats | pass | pass | One border drawing set by translation (edge tiles) and rotation (corner tiles); 300% overlay of two neighbours differs only by ≤0.6 px setting and the 3% brush (cut from 6% in round 4). The big tile's four sides are one arm rotated. |
| A6 Broken geometry | pass | pass | The frame closes on four corner tiles; one module; stems end in a flower heart, a rosette petal or a split joint flower. The blobs are the slate's deliberate brush landings on the commas, not stray line ends. |
| A7 Mush at zoom | pass | pass | 300% crops of the corner, edge and big-tile corner: petals, leaves, commas and rules stay distinct. |
| A8 Inconsistent hand | pass | pass | One brush line (stems 3–4.8 px, commas 5.8 px to a hair, blobs about 5.5 px), one 3 px ruled line, washes, 4 px grout; the ink filter only on the brush line. The cross tile's 1.8 px hairlines were removed in round 5. |
| A9 Structural nonsense | pass | pass | Tiles set in grout in a wall; nothing hangs. |
| A10 Motif soup | pass | pass | Three motif types: the tile with its vine border, the cross, the laterite. Nothing in the text column except the nameplate that carries the names. |
| A11 Figures | pass | pass | None; a plain Latin cross, no corpus, rays or †. |
| A12 Mash-up | pass | pass | All Goan Catholic: azulejo nameplate, lime, laterite, cross, Nuptial Mass. |
| A13 Western stand-ins | pass | pass | None. |
| A14 Pseudo-text | pass | pass | No letter-like marks in the art; every word live text. |
| A15 Background blank | pass | pass | Not an empty glowing arch. |
| A16 Wrong facts | pass | pass | 8 January 2028 computed as a Saturday; slate times; no "onwards" on the Mass. |
| A17 Boilerplate | pass | pass | None; no exclamation marks. |
| A18 Template furniture | pass | pass (watch) | S: weekday over a big figure over the month in a square could recall a calendar icon; it is a glazed tile with grout and the painted border, the month carries the year, and there is no header bar or binding (Goan houses carry painted date tiles). Kept as the slate draws it. |
| A19 Type effects | pass | pass | No bevel, glow, shadow or outline. W's names are cut by the grout joints with a CSS mask (the type itself is untouched): the craft logic of a house name painted across tiles, not an effect. |
| A20 Type sprawl | pass | pass | Two families; W two sizes (150, 40), S four (200, 150, 56, 40); the script sets the names only; Corinthia is not a default Canva script. |
| A21 Upscale artefacts | pass | pass | No raster art: all SVG and live text. |
| A22 Material | pass (note) | pass (note) | Each material has its own tooth (lime, grout, laterite, wash grain) because the card depicts a wall of several materials; the film adds one grain (0.02) over all. |
| A23 Flatlay | pass | pass | None. |
| A24 One image, many functions | pass | pass | The variable is the object on the wall: cross tile and 4 × 2 nameplate versus one 480 px date tile; the names move onto the wall. |
| A25 Film tells | pass | pass | From the contact sheets: the tiles are complete at frame 0 and never move (parallax 0); no particles; one transition (the round arch); text fades up from a 4 px blur and the names ink in; the films end on held frames. The score's ending is central and not judged here. |
| P1 One idea | pass | pass | A Goan house wall with a painted azulejo nameplate (W) and a painted date tile (S). |
| P2 Empty paper | pass | pass | Lime wall 60% (W) and 71% (S) of the card; text zones 58 × 59% and 63 × 49% (W's width is set by its longest line, 578 px, so it is under the ideal 70% but over the importer's 55%). |
| P3 Flat-ink economy | pass (note) | pass (note) | One ground at 60–71%; line navy, cobalt (blue pixels 4.1% W, 2.9% S: the one accent, for the voice line and the painting) and laterite (10.8%, the wall's foot). Pale cobalt and grout are tints, so six swatches in all, four colours by family. |
| P4 Honest grounds | pass | pass | Lime #f1efe9; navy #1b2d5a, never black. |
| P5 Construction logic | pass | pass | Module 180 + 4 px (pitch 184), grout on every edge, corners on corner tiles; the big tile's side divides exactly (corner 23, flowers 90/236/382, buds 163/309, corner 449); split flowers meet across the grout; the crackle appears once per card. |
| P6 One hand | pass | pass | Same brush, rule, washes and grout on both cards (after round 5). |
| P7 Deliberate imperfection | pass | pass | Per-tile setting ≤0.6 px, washes ≤0.8 px off the line, 3% brush, all from `Craft.rng`; renders are identical every time. |
| P8 Named tradition | pass | pass | Goan/Portuguese azulejo nameplate grammar (module, grout, filete, border band, ruled line, corner tiles, two passes) on a Bardez house of lime and laterite. |
| P9 Museum art | n/a | n/a | None used. |
| P10 Restrained metal | n/a | n/a | No foil. |
| P11 Hierarchy | pass | pass | W 150/40 (3.75:1); S 200/150/56/40 (5:1); Crimson Pro in roman, italic and SemiBold plus Corinthia. Weight changes only on the date; colour only on the voice line. |
| P12 Typographic detail | pass | pass | Lining figures in every date and time; Corinthia sets no figure; "Conceição" with its cedilla and tilde; italic "son of"; S's ampersand spacing evened by measurement. No small caps needed. |
| P13 Date as one unit | pass | pass | W "Saturday, 8 January 2028" on one line; S one element in one family and weight. |
| P14 Scripts | n/a | n/a | No Indic or Arabic text. |
| P15 Bilingual | n/a | n/a | English only (no Romi Konkani line without a Goan proofreader, as the slate says). |
| P16 Air around names | pass | partial | W: 125 px from the names' ink to the request line above, 113 px to the parents below. S: the whole wall above, but "Save the date" sits 68 px under the names' baseline (less than the 84 px name height) because the slate fixes the names at y 600–745 and the tile at 820; kept as a lockup (it is the names' own subtitle). Outer margins: nearest text 251 px from the edge. |
| P17 Cultural precision | pass | pass | "With the blessings of the Lord" once, top centre, under a small plain cross; Mr./Mrs. throughout, father first; "Nuptial Mass", "request the honour of your presence". |
| P18 Specificity | pass | pass | A Goan house nameplate, lime, laterite, Siolim. |
| P19 Practical completeness | pass (note) | pass | Date with weekday, Mass time with "at", church and village, reception time with "from"; Bardez, Goa and the garden go in the WhatsApp message (slate). W has twelve lines; one slate line is 37 characters (over the ~34 guide). |
| P20 Suite logic | pass | pass | One wall, plinth, tile hand, type system and date face; one variable; each card works alone (S carries names, date, place and "Invitation to follow"). |
| P21 Phone legibility | pass | pass | Nothing under 40 px; contrast 6.5–12.2:1 against the art under each line; greyscale copies read. |
| P22 Text-free art | pass (note) | pass | Calm wall with the cross tile, the empty nameplate and the plinth (W), the empty date tile (S). The website's own text will cross the empty nameplate: any zone 45% tall must include it, since the plinth is below. |
| P23 Canva-safe | pass | pass | Live text with a data-role everywhere; two families; tracking 0; the lightest text is cobalt at 6.5:1. Canva's image import will not keep the grout cut through W's names (it imports them as plain text). |
| P24 Print-ready | pass | pass | Vector ornament, no raster art, no foil. |
| P25 First and last frame | pass | pass | Frame 0 is the poster with names and date in both films; held final frames; one transition type; motion from ink and blur only. |

## 5. Handover

- Files: `designs/20-goan-azulejo/` (wedding.html, save-the-date.html, design.json, assets/azulejo.js, out/),
  films `films/20-goan-azulejo/` and `films/20-goan-azulejo-save-the-date/` (contact sheets only).
- Slate facts that looked wrong, used as given: the request line "at the Nuptial Mass of their daughter" is
  37 characters; the save-the-date "ground" #f4f3ee equals the tile glaze (read as the glaze, the wall kept
  lime, as the slate's palette notes say); the names on one line measure about 637 px, not 652; brief §3.1
  lists "Save the date" before the names, the handbook and slate after them (followed the handbook); at
  150 px the 4 × 2 nameplate cannot give each name its own tile row, so the horizontal joint cuts the tops
  of "&" and "C" (kept as the painted-across-the-tiles look).
- Still to improve: the save-the-date's top 600 px is plain wall by the slate's geometry (calm, but the card
  is bottom-weighted); "Save the date" sits closer to the names than one name-height (P16); the website will
  lay its own text over the empty nameplate; Crimson Pro still needs confirming in Canva's font menu (slate).

# D20 Goan Azulejo: craft review

Craft reviewer, 7 December 2026. I did not make this design and changed nothing in the repository. Crops,
measurements and one small type test are in the scratch folder `work/D20/review-craft/` (outside the repo).

## What I looked at

- `PRODUCTION.md`, `studio/STUDIO.md`, research `brief.md` §2 (A1–A25, P1–P25), §3.1, §3.13, §4, §6.3–6.5, the D20
  slate entry (`slate.json`, `SLATE.md`), the slate review notes on D20, and `D20-design.md` (for intent only).
- `wedding.html`, `save-the-date.html`, `design.json`, `assets/azulejo.js`; `out/check.json` and both `qa.json`
  (0 problems, 0 warnings).
- `out/sheet.png`, `out/sheet-phone.png`, both `.full.png` and `.art.png`, greyscale copies of both cards, a k-means
  (6 clusters, 64 × 64); crops at 100–300% of the corner tile, two neighbouring border units, the cross tile, the names
  where the joints cut them, the upper and lower text, both crackles, the plinth, the big tile's corner, the
  save-the-date names; luminance-stretched copies of both tile fields; ink-gap measurements of the text column.
- Film: `films/20-goan-azulejo/out/contact.png`, `films/20-goan-azulejo-save-the-date/out/contact.png`, frames 9, 10,
  11, 23, 24, 25 at 200%, both `film.json`, and `make-film.cjs` (timeline logic).
- The pilot's `out/sheet.png`, as the finish bar only.

**Are the renders current?** The card renders (00:25:51–00:26:10) are newer than every source: `wedding.html`
00:13:54, `save-the-date.html` 00:16:28, `design.json` 00:13:54, `azulejo.js` 00:25:40. The contact sheets (main
00:24:10, cut 00:21:53) are 1.5 and 3.8 minutes older than the last save of `azulejo.js`. At contact scale their
frames show the same art as the current renders, so I judged them as they are. They should be made again after the
fixes below.

## Verdict

**Ship after the musts and shoulds.** The idea is real and specific: a lime wall, a Goan azulejo nameplate and a
laterite foot. It is drawn on an exact module (180 + 4 px), with grout on every edge, one border unit set by
translation and rotation, corners turned on corner tiles, and split joint flowers that prove the repeat. Nothing in
the art is glow, gloss, 3-D or AI mush. The type is correct: lining figures, no faux small caps, a good Corinthia
ampersand, ç and ã precomposed, contrast 6.3–12.2:1, and the greyscale copy reads.

It falls below the studio's bar in three places a client would see:
- the save-the-date's date tile reads as a calendar-app icon (A18);
- the cross tile, the first thing on the wedding card, reads as a church pictogram rather than a painted tile;
- a glaze pool puts a soft glow behind the "8" (A2).

The shoulds are:
- a flat two-size hierarchy and tight groups on the wedding card;
- a Voronoi crackle that reads as a cobweb, and a noisy plinth;
- the website's text zone over the nameplate;
- a main film 3 s over its target.

None of these needs a new concept. Against the pilot, the ornament is at the bar. The typography is below it: the
pilot builds a date tier from size, small caps and a rule, and this card has two sizes. The design does not resemble
the pilot.

## Findings

### C1 · must · save-the-date · the date tile (x 300–780, y 820–1300)

**Problem.** The tile reads as the calendar-page icon (A18): a white square in a thin blue frame holding "Saturday",
a 200 px SemiBold navy "8", and "January 2028". On the sheet and at phone size it reads as a calendar icon in a
decorative frame before it reads as a tile.

Two construction facts make it worse:
- A single 480 px tile is about 40 cm across. On the same wall the nameplate's 180 px tile is a real 15 cm azulejo,
  and the laterite block below is also 480 px long. No tile painter makes a single azulejo that size (P5, P8).
- Its painted band is the nameplate tile's 37 px on a 472 px face: 8% of the side, against 21% on the nameplate. The
  tile therefore reads as a thin-framed page.

The navy SemiBold stack also reads as printed type, not paint, beside the wedding card's painted names. The designer
marked this item "(watch)" in the self-review.

**Fix (preferred).** This needs the art director's yes, because the slate says "one 480 px tile". Build the date
plaque from the wedding's own module:
- `AZ.panel('t-', {x: 262, y: 820, cols: 3, rows: 3, seed: 163})`: 556 × 556 px, the nameplate's corner and edge
  tiles unchanged, the centre tile plain.
- The "8" alone on the centre tile: Crimson Pro 400 at 200 px in cobalt #2051a3 (about 6.8:1 on the glaze),
  baseline about 1160.
- "Saturday" (baseline about 952) and "January 2028" (baseline about 1284) at 56 px in the line ink, painted across
  the top and bottom rows. Cut them with `AZ.groutCut` at the joints x 446–450 and 630–634, as the names are cut on
  the wedding card.
- Keep the date one element, with its ink inside y 600–1300.
- "Siolim, Goa" and "Invitation to follow" move to baselines about 1456 and 1508.

The pair is then one construction (P5, P20), and the date is painted across tiles instead of printed on a page.

**Minimum, if the single tile stays:**
- the numeral in cobalt Crimson Pro 400, not navy SemiBold;
- "Saturday" and "January 2028" in Crimson Pro italic 400;
- the painted band about twice as deep on this tile (filete 16 px, 8 px of glaze, vine band 44 px, rule 4 px: 72 px,
  15% of the side, against 37 px today), so it reads as a painted tile.

### C2 · must · wedding · the cross tile (x 480–600, y 150–270)

**Problem.** The first thing on the card reads as a pictogram, the "church" icon of a map or an app: two concentric
squares (the 8 px filete, and a 3 px ruled square 13–16 px in) round a flat geometric plus with machine-straight
edges. None of it is painted in the slate's two passes (a pale wash under the cobalt, under a swelling #1b2d5a brush
line). So it is outside the nameplate's hand (P6, P8) and reads as clip-art, the icon furniture of A18. On the phone
it is a 43 px blue button. Removing the earlier contour (round 5) did not change this.

**Fix.** Redraw `AZ.crossTile` as a painted tile in the nameplate's hand. Keep it a plain Latin cross: the same
60 × 40 px, 10 px bars, crossbar a third down, square ends, and no flares, rays or †.
1. Paint the cross:
   - a pale-wash (#7f9bcd) underlayer 1–1.5 px proud of the cobalt and offset by up to 1 px, as on the petals;
   - the cobalt bars drawn with `AZ.stroke`, so their edges move by ±0.5 px and each bar swells by about 1 px along
     its length;
   - a #1b2d5a brush line, 3 to 4.5 px with a landing blob, down the upright's left edge and under the crossbar
     (the vine's comma stroke).
2. Take out the 3 px ruled inner square. Put a small sprig of the vine in each corner of the field (one pale leaf and
   its comma, 14–16 px, pointing to the corner). Keep the 8 px filete and the grout.

Check it at 300% and on the phone render: it must read as a painted tile, not an icon.

### C3 · must · save-the-date · a glaze pool behind the "8" (centred about x 540, y 1060)

**Problem.** One of `face()`'s three pools on the big tile, a blurred white oval of about 270 × 210 px, sits within
10 px of the numeral's centre. The field is about 1% lighter there (luminance 244 against 241.7, ΔL* about 0.8). It is
faint but visible at 1:1 in the text-free art (`std-art-tile-1x.png`). Because it is concentric with the hero figure,
it reads as a soft glow behind the date (A2). In the website's save-the-date art it is a glowing empty frame, close to
the "background blank" product (A15).

**Fix.** In `face()`, keep the pools out of the text. Either:
- for `bigTile`, place them only in the outer ring: each centre at least 0.34 × S (160 px) from the face's centre,
  and clipped short of the vine band; or
- draw one elongated run along the lower edge, where glaze collects; or
- set the pool count to 0 on the big tile.

Check a luminance-stretched crop (236–248): nothing light may be centred on the date.

### C4 · should · wedding · the date line (baseline 1170) and the type scale

**Problem.** The card has two sizes, 150 and 40 px. The date differs from the hosts, the request, the parents, the
Mass, the church and the reception only by SemiBold, so on the phone it does not lead the details. P11 asks for three
or four sizes and a hierarchy built from size and space, not weight; STUDIO's order is the names, then the date, then
the venue and time.

**Fix.** Set "Saturday, 8 January 2028" at 56 px SemiBold (585 px wide). That is the ladder's existing step and the
size of the save-the-date's day and month, so the pair shares one date face. Keep everything else at 40 px. The scale
then reads names 150, date 56, details 40.

### C5 · should · wedding · the spacing of the text column (y 300–1360) and the wall under it

**Problem.** I measured the ink on the render:
- There are 42 px of air between groups (the blessing to the hosts, the parents to the date, the church to the
  reception). That is 2.2% of the height, against brief §4.3's 3–8%. Lines inside a group are 16 px apart, so on the
  phone the parents, the date block and the reception run together.
- The blessing sits as far from the cross tile (41 px) as from the hosts (42 px), so it floats instead of hanging
  from the cross it belongs to.
- The column ends at y 1361, which leaves 339 px of bare wall above the plinth, against 150 px above the cross tile.

**Fix.**
- Below the nameplate, put two grid units between groups. With C4: parents at 1040 and 1092 (unchanged), date
  (56 px) at 1196, Mass at 1256, church at 1308, reception at 1412. The 56 px line needs a 60 px pitch to the next.
  This gives about 70 px of air between groups (3.6%); the date stays inside y 600–1300; the bare wall above the
  plinth falls to about 280 px.
- Above the nameplate, hang the blessing from the tile: baseline 325 instead of 338. That leaves 28 px under the tile
  and 55 px over the hosts.

### C6 · should · both · the crackle

Where: on the wedding, the bottom-left nameplate tile (x 174–354, y 778–958); on the save-the-date, the big tile's
top-right corner (about x 630–775, y 830–950).

**Problem.** `AZ.crackle` draws a Voronoi diagram: convex cells of even size meeting at three-way joints, faded out
radially. At 100% it reads as a cobweb or a smudge on the wedding plate, and the textbook Voronoi look is a generated
texture (P7, A22).

On the save-the-date the same 90 sites spread over a 472 px face. The cells come out 50–100 px across (4–8 cm), which
read as fractures, not crazing. A cracked date tile is the wrong image for a wedding announcement.

**Fix.**
- Save-the-date: remove it (set `crackle` off on `bigTile`).
- Wedding: either remove it, or grow it the way glaze crazing really forms:
  - 5–8 primary cracks that wander (±1 px per 6 px) across the whole face;
  - then secondary cracks that start on one crack and stop where they meet another at about 90° (T-joints, not
    Y-joints);
  - cells 6–30 px, of mixed size;
  - lines 0.5 px at opacity 0.10–0.15, over the whole tile instead of a radial patch.

Check at 100% that it reads as old glaze, not dirt.

### C7 · should · both · the laterite plinth (y 1700–1920)

**Problem.** At 100% the plinth is a soft cloud of fractal noise (the "iron" and "ochre" turbulence layers),
sprinkled with 240 elliptical pores, the larger ones with a light lower lip. It reads as a digital terracotta texture
with embossed bubbles, not as laterite, whose pits are sharp, irregular and clustered, iron-dark at the rim. The plinth
is 11% of each card and its heaviest colour field, so this is the most visible texture on the card (P3 asks for flat
ink with grain; the lit lips come close to A22's fake emboss).

**Fix.** In `AZ.plinth`:
- Make the stone flat #a0533a with only the fine tooth: drop the 0.011/0.02 and 0.035 cloud layers, or cut their
  alpha to a third.
- Draw the pores as vesicles:
  - irregular 5–7-point polygons, 2–8 px;
  - 40–60 per block, in 3–5 loose clusters;
  - #5a2618, a few with an ochre (#c88a62) fill;
  - no light lips.

Check at 100% and at phone size: it should be a quiet stone course, not a pattern.

### C8 · should · both (website) · the text-free art and the site's text zone

**Problem.** The website sets its own text in a zone that the importer widens to at least 55 × 45% (P22). On the
wedding's art, the nameplate (y 590–962, x 170–910) lies across the middle of any such zone, and it is wider than the
measured zone (x 21–79%). The site's stacked names, and the lines next to them, will therefore be set over the grout
grid and the painted bands. The save-the-date's tile does the same inside its zone.

Neither `site` block sets a `textZone`, so the importer uses the measured zone (wedding: x 21, y 14, w 58, h 59). Its
centre (y 43.5%) is 60 px below the plate's centre.

**Fix.** Give each `site` block an explicit `textZone` centred on its tile object, so that the site's names (the
middle block of its layout) land on the glazed field:
- wedding: `{"x": 20, "y": 13, "w": 60, "h": 55}`, centre 40.5% (the plate's centre is 40.4%, its glazed field
  y 33–48%);
- save-the-date: `{"x": 18, "y": 30, "w": 64, "h": 50}`, centre 55% (the tile's centre is 55.2%).

After the import, check `npm run render:sample -- goan-azulejo` with the CHRISTIAN sample. No site line may sit on a
painted band (on the wedding, y 31–33% and 48–50%). Move `y` by 1–2% until none does.

### C9 · should · main film · its length

**Problem.** The main film runs 33.0 s: open 3 bars, wedding 4, close 2 at 72 BPM, plus the 3 s cadence. Brief 6.3
sets 20–30 s for a single with a save-the-date.

**Fix.** Add `"bars": {"open": 3, "wedding": 3, "close": 2}` to the film block in `design.json`. The film becomes
29.7 s. The wedding scene's still hold falls from about 10.8 s to 7.5 s (the engine's target for a main card is 8 s),
and the whole card has already been on screen for about 4 s in the open scene, so nothing goes unread.

### C10 · could · save-the-date · "Save the date" (baseline 780) and the bare top (y 0–600)

**Problem.**
- The line is squeezed. It sits about 70 px from the names' baseline to its capitals; P16 asks for a name-height of
  air, about 85 px. Below it there are only 40 px from its baseline to the tile's grout.
- The lockup (y 600–1440) sits 170 px below the wall's centre, with 600 px of bare lime above it, so the card is
  bottom-heavy. The designer noted this too.

**Fix.** The art director picks the order. Either:
- follow brief §3.1's order and set "Save the date" above the names at baseline about 520, with the names and the
  tile unchanged (the names then have the wall above them and 75 px of air below); or
- keep the handbook's order and make room under the line: move the tile and everything below it down 30 px (tile
  y 850–1330; the date's ink then ends at about y 1237), set "Save the date" at baseline 790 (about 82 px from the
  names' baseline to its capitals, 60 px from its baseline to the grout), re-centre C8's zone on the tile, and give
  the bare top the wedding's cross tile at y 150–270, so the pair shares its head. With C1's panel, keep
  "January 2028" at baseline 1284 so its "y" still ends by y 1300.

### C11 · could · wedding · the names in the nameplate (ink y 650–898, field y 628–923)

**Problem.** The names fill the plate's field from top to bottom. There are 22 px of glaze from the "L" of "Leanne" to
the inner rule, and 25 px from the "g" to the bottom rule, against about 160 px at each side. It reads crowded.

**Fix.** Set the names at 140 px with baselines at 742 and 836. That gives about 32 px of glaze above and below, and
stays above the film's 110 px floor for a script face. The horizontal joint still crosses the "C", which is the
concept.

### C12 · could · wedding · the colon in "7:30 pm" (reception line)

**Problem.** Crimson Pro's colon sits at x-height between cap-height lining figures, so it rides low.

**Fix.** Raise it by about 0.08 em (3 px), for example `7<span class="rc">:</span>30` with
`.rc{position:relative;top:-0.08em}`.

### C13 · could · wedding (Canva) · the names cut by the grout

**Problem.** The Canva import separates layers from the flat render. It must lift "Leanne" and "& Craig" out of the
grout grid and rebuild the grid under them. Two things can go wrong:
- the cut script may come back split ("Lea nne", "& C raig");
- the rebuilt joints under the names may be smudged.

Either way, in the editable design the joints will run behind the names, not through them.

**Fix.** At import, run `canva-textcheck.cjs` and look at the separated background at 100% under the names. If the
names fail the check, import a copy rendered with the mask off, and record the difference in `canva.json` notes.

### C14 · could · main film (central, engine) · the card is built three times

**Problem.** For a single, the engine runs open, then wedding, then close, all on the same card:
- the whole card is up by 5 s;
- at 10 s every line leaves, the painted names included, and the empty nameplate holds through 10–11 s;
- the lines come back by 13 s;
- at 24 s they leave again (an empty plate), before the close inks the names a third time.

On this card the names are paint on tiles. Paint that vanishes and comes back has no cause (P25, brief 6.5 rule 9).

**Fix (central, `films/_engine`).** For a one-card main film, keep the names and the date on screen across both
transitions and let only the other lines leave and return; or play the open straight into the close. Nothing for the
finisher.

### C15 · could · save-the-date cut (central) · its length

**Problem.** The cut runs 16.3 s (2 + 2 bars at 72 BPM, plus the 3 s cadence), over brief 6.3's 10–15 s. Frames 3 to
16 s hold one still frame for 13 s.

**Fix (central, `cutBars` in `make-film.cjs`).** Allow a 1-bar close, or a 2 s cadence, on cuts under 80 BPM. With
2 + 1 bars and the 3 s cadence the cut runs 13 s.

## Checklists, item by item (W = wedding, S = save-the-date)

| Item | W | S | Note |
|---|---|---|---|
| A1 one-hue ramp | pass | pass | k-means: lime 59.6% / 71.0%, laterite 10.9% / 11.1%, blue-greys of type and tile; no ramp. |
| A2 impossible light | pass | **fail** | C3: a pool concentric with the "8". On W the pools are scattered and faint. |
| A3 gradient metal | pass | pass | No metal. |
| A4 AI palettes | pass | pass | Lime #f1efe9, not white. |
| A5 near-repeats | pass | pass | Two neighbouring edge units at 300% differ only by the ±3% brush; corners resolved on corner tiles. |
| A6 broken geometry | pass | pass | The frame closes; one module; split flowers meet across the grout. |
| A7 mush at zoom | pass | pass | Petals, leaves, commas and rules stay distinct at 300%. |
| A8 inconsistent hand | pass | pass | The border is one hand. The cross tile sits outside it (C2, under P6/P8). |
| A9–A14 | pass | pass | No hanging props, motif soup, figures, mash-up, Western stand-ins or pseudo-text. |
| A15 background blank | pass | watch | S's text-free art is an empty centred frame with a glow in it until C3 is fixed. |
| A16 wrong facts | pass | pass | 8 January 2028 is a Saturday; "at" on the Mass, "from" on the reception. |
| A17 boilerplate | pass | pass | |
| A18 template furniture | **fail** | **fail** | W: the cross tile reads as a pictogram (C2). S: a calendar-page tile (C1). |
| A19 type effects | pass | pass | The grout mask is a craft cut, not an effect; no shadow or glow. |
| A20 type sprawl | pass | pass | Two families; W uses 2 sizes, S 4; the script sets the names only. |
| A21 upscale | pass | pass | All vector. |
| A22 material | watch | watch | Voronoi crackle (C6); plinth cloud noise and lit pore lips (C7). |
| A23 flatlay | pass | pass | |
| A24 one image | pass | pass | The object on the wall changes. |
| A25 film tells | pass | pass | No particles, no doors, held end. The repeated build is central (C14). |
| P1 one idea | pass | pass | |
| P2 empty paper | pass | pass | W's zone is 58 × 59%: under the ideal 70% width, over the importer's floor. |
| P3 flat-ink economy | no | no | The plinth: 11% of noisy red under a white-and-cobalt card (C7). |
| P4 honest grounds | pass | pass | |
| P5 construction logic | pass | no | S: a 40 cm single tile on a 15 cm module wall (C1). |
| P6 one hand | no | pass | W: the cross tile is not painted (C2). |
| P7 deliberate imperfection | no | no | The crackle reads as Voronoi or a crack (C6). The brush swell barely shows at 100%. |
| P8 named tradition | no | pass | W: the cross tile is not in the azulejo's two passes (C2). |
| P9, P10, P14, P15 | n/a | n/a | No museum art, no foil, no Indian-script lines. |
| P11 hierarchy | no | pass | W: two sizes, the date set apart by weight only (C4). |
| P12 typographic detail | pass | pass | Lining figures throughout; Corinthia never sets a figure; the colon is polish (C12). |
| P13 date as one unit | pass | pass | |
| P16 air around names | partial | partial | W: 22–25 px to the plate's rules (C11). S: "Save the date" sits close (C10). |
| P17–P19 | pass | pass | Craft view only; wording and parish are the culture reviewer's. |
| P20 suite logic | pass | pass | C4 gives the pair one date face. |
| P21 phone legibility | pass | pass | Every line 40 px or more, contrast 6.3–12.2:1; the greyscale copies read. |
| P22 text-free art | no | no | The site's text crosses the tile objects (C8); S also has the glow (C3). |
| P23 Canva-safe | pass | pass | Tracking 0, lone lines 40 px, two families; the risk from the grout cut is C13. |
| P24 print-ready | pass | pass | |
| P25 first and last frame | pass | pass | Frame 0 has the names and date; held final frames; one transition type. |

## Film checks

- **Card text against brief 6.4.** The date, time and venue are at 40 px or more. The names are Corinthia at 150 px.
  All text is inside x 72–1008 and y 144–1700: the cross tile starts at 150, the last line ends at 1361 (wedding) and
  1440 (save-the-date). The names (ink y 650–898; save-the-date y 600–745) and the dates (y 1143–1178; the
  save-the-date's tile stack y 903–1207) are inside y 600–1300. Rules beside the text are 3 px.
- **The film block against brief 6.5.** Particles are none on all four scenes; vignette 0; parallax 0 (architecture);
  shimmer 0; the round arch, which is not doors; text_blur 4 and grain 0.02, as the slate sets them. make-film
  prints no warnings.
- **The contact sheets.** Frame 0 of both films has the names and the date. The layers are clean: nothing is cut off
  or doubled, and the grout cut survives in the name images. The arch's rule crosses the hosts' line for one frame at
  23 s, which is normal for a wipe. Both films end on a held frame. The main film's length is C9; its repeated build
  is C14; the cut's length is C15.

## Worth keeping (do not lose these in the fixes)

- The nameplate's construction: the 180 + 4 px module, grout on every edge, one edge unit, one corner tile in four
  rotations, and split joint flowers.
- The grout joints running through the painted names on the card. It is the right craft logic; see C13 for Canva.
- The type choices: Crimson Pro with lining figures, Corinthia for the names only, the cobalt italic voice line, and
  the evened ampersand on the save-the-date.
- The restraint: one object on a plain wall, white with one accent. No wallpaper repeat behind the text.

Memory: the session's memory held no notes, and none was used.

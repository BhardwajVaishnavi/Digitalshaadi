# S03 Lal Mejhe: finisher's record

## Round 1 (7 December 2026, UTC)

Inputs: `S03-review-craft.md` (C1–C22) and `S03-review-culture.md` (W1–W2).

Outcome:
- The must (C1) and all ten shoulds (C2–C11) are fixed.
- These coulds are applied: C12, C13, C14, C16 (through W1, with the slate's two quoted lines recorded as accepted),
  C17, C19, C20, C21, C22, W1 and W2.
- C15 and C18 are declined: the slate quotes the parents' break as it stands, and the website's butterfly is an
  art-direction decision.
- Not a finding, but applied while the file was open: the wedding page's `<title>` now reads “Lal Mejhe · Shubho
  Bibaho”, as the culture review suggested, so all five pages use the community's names.
- The renders, the PDFs and the contact sheet are current (see Checks).

The changes are described against the cards the reviewers saw (rendered 01:36 UTC). The central snapshot commits of
03:16 and 03:19 caught this round part-way; a copy of the reviewed state is in the scratch folder, `fin/orig/`.

Files changed, all in the design folder (and the film folder, by `make-film.cjs`):
- `assets/lalmejhe.js`:
  - `LM.floor`: trowel sweeps seeded per card and kept out of the text (C3), marble drifts (C8), an optional border
    band (C1) and a skirting colour per card (C17);
  - `LM.stroke` and `LM.drawing`: shaped dabs (`profile`) and drop dabs, and `.group()`, one `<g opacity>` per motif
    (C2, C12);
  - motifs: `LM.RICE`, `LM.grain` and `LM.paddyEar` (C2); `LM.shankha` and the new `LM.shankhaDab` (C6, C7);
    `LM.LEAF`, `LM.leaf`, `LM.bud`, `LM.bindu` and the vine's leaf, bud and curl branches (C10); `LM.fish` and
    `LM.machh` (C19); the prajapati's fillings and its `scale` (C5, C7, C12);
  - the header lists the new functions.
- `wedding.html`: C3, C4, C5, and the `<title>`.
- `haldi.html`: C1, C2, C3, C4, C9, C17.
- `mehendi.html`: C3, C4, C10, C22.
- `sangeet.html`: C3, C4, C6, C14, C22.
- `reception.html`: C3, C4, C5, C8, C17, C21, W1.
- `design.json`: `accent2` (C20), the wedding's `textZone` (C13), the film's `bpm` (C11) and `concept` (W2).
- `films/03-lal-mejhe/`: `film.json`, `cards/` and `out/contact.png`, rewritten by `make-film.cjs --contact-only`.

No slate fact or script line changed. Every name, honorific, date, weekday, time, venue and address, and all seven
Bengali runs, are as `slate.json` gives them. The one copy change is W1, on the designer's own second invitation line
of the Bou Bhaat; the slate's “request the pleasure of your company” stays. The wedding keeps its twelve lines, with
the venue and the city on one line.

### Fixed

**C1 (must): the Gaye Holud is no longer a one-hue wash.**
- A red-oxide band, #8b2a1e, 144 px tall (y 1712–1856), runs along the foot of the floor above the skirting. Old
  Kolkata oxide floors are laid with a border of a second oxide where they meet the wall. `LM.floor` takes it as
  `border: { fill, h }`.
- The skirting is betel green #1f3a22 (C17).
- Counting every pixel of `haldi.full.png` by its HSV hue, 13.0% now fall outside 20–60° (was 2.3%). Of the chromatic
  pixels, 13.5% do. The slate's test is 12%.
- 6-cluster k-means at 64 × 64: the ground #cf993b is 75.9% (was 81.0%; P3 asks 50–77%), red oxide #8c3424 is 8.5%
  and betel green #243e27 is 3.1%.
- With the finding's 120 px band and the green skirting the count was 11.8%, so the band is 144 px.
- The finding's third part, betel-green stalks, is not used. The paddy stays in rice paste like every alpana mark in
  the suite, and the border and the skirting pass 12% without it.
- The sheaf stands on the border (C9). The card's motifs are unchanged: paddy and the prajapati.

**C2 (should): paddy grains that read as rice.**
- `LM.grain` draws each grain as one shaped dab (`LM.RICE`): a narrow neck at the stalk, fullest about 60% along, and
  a small round end. There is no stub, and the pool is 1.1× (it was a 1.4× tear on a stub).
- A grain is 12–14 px wide and 34 px long at the foot of its ear, and each one is 3% shorter than the last. That is
  2.5–2.9 times as long as wide at the foot and 2.0–2.3 times at the tip (the wedding's seventh grain is 28 px).
- Each grain leaves the stalk 22° off it, pointing on towards the ear's tip, on alternate sides.
- Each grain starts on the stalk's edge, 1.5 px inside it (`off = w/2 − 1.5`), not 2.5 px from the centre.
- Each ear, stalk and grains, is one group: full-opacity paths inside one `<g opacity="0.92">`. The grain starts no
  longer print a bright ridge.
- The wedding's ears carry seven grains over 0.26–0.84 of the stalk. The Gaye Holud's ripe ears carry eight, packed on
  the upper half (0.46–0.9), and the stalk stands while the head bows (`ripe: 1.6`).
- Checked at 300% and on the phone render.

**C3 (should): no smudges on the floors.**
- `LM.floor` no longer draws seven fans of blurred white arcs. It lays six long, shallow trowel sweeps: radius
  300–600 px, 200–360 px long and 24–40 px wide. Each is a crescent of six steps with a crisp leading edge that fades
  back across the blade, blurred by 1 px.
- Each card seeds its own (seed + 101 + the card's index), so they no longer fall in the same places on every card.
- They lie in the bare floor (the drawing's band, the right margin, the floor under the text). A feathered mask keeps
  them out of each card's text field (`keep`, fading over about 60 px). On every card `keep` is the card's site
  textZone from `design.json`, so the type and the website's own text both sit on plain floor.
- Strength (`arcs`): wedding 0.008, Gaye Holud 0.012, Mehendi 0.008, Sangeet 0.012, Bou Bhaat 0 (its marble has the
  veins).
- The reviewer's test (floor ΔE76 against the median floor at phone size, 0.36, blur 3 px) gives these maxima:
  | Card | Before | Now |
  |---|---|---|
  | Wedding | 2.6 | 0.95 |
  | Gaye Holud | 1.6 | 0.99 |
  | Mehendi | 1.4 | 0.80 |
  | Sangeet | 1.8 | 0.94 |
  | Bou Bhaat | – | 1.05 |
- The Bou Bhaat reaches 1.05 only where vein ends meet the card's edge; 0.00% of its floor is over 1.
- On the Mehendi's green, 0.011 and 0.01 give the same 8-bit steps (ΔE 1.03). 0.008 is the first value under 1.
- A 6× stretch of each floor shows long faint crescents in the margins and nothing behind the type.

**C4 (should): the date leads its group.**
- On all five cards the date is set in the details' 9 pt cut at 44 px (`.date{font-size:44px}`, with the 144 pt axis
  values gone).
- Its x-height is now about 21 px against the details' 19 px (44/40 of the same cut), with the same stroke weight.
- Wedding ink: the date is 511 px wide (was 426) and 44 px tall; the time is 523 px wide and 40 px tall.
- At 480p every date is legible and heavier than the lines under it.

**C5 (should): air round the names.**
- Wedding:
  - the invocation, শুভ বিবাহ, the hosts and the invitation move up 40 px. The invocation's top goes from 190 to 150,
    and its ink starts at y 156, inside the 144 px safe line;
  - the names are 120 px (was 130), 3:1 to the 40 px details;
  - the prajapati is drawn at 88% (`scale: 0.88`): 264 × 185 px, the strokes keeping their widths. The connector is
    185 px tall;
  - Srijita is at 605, the connector at 769, Anirban at 984, the parents at 1112, the date at 1240, the time at 1302
    and the venue at 1350.
- Ink gaps on the wedding (`full.png` minus `art.png`):
  | Between | Before | Now |
  |---|---|---|
  | Invitation and Srijita | about 45 px | 83 px |
  | Srijita's j and the antennae | 12–16 px | 32 px |
  | Butterfly and Anirban | about 25 px | 42 px |
  | Anirban and the parents | about 30 px | 32 px |
  | Parents and the date | – | 41 px |
- The date's ink is y 1249–1292, so its descenders stay above 1300.
- Bou Bhaat:
  - বৌভাত, the hosts and the invitation move up 40 px (the title from 196 to 156);
  - Anirban moves from 621 to 606;
  - the prajapati is drawn at 88% (connector at 754, 185 px tall);
  - Srijita stays at 987.
- Ink gaps on the Bou Bhaat: 101 px from the invitation to Anirban (was 75), 61 px on each side of the butterfly (was
  43), and 58 px from Srijita to প্রীতিভোজ.
- The Bou Bhaat's names stay at 100 px, the slate's size for the function cards. At 120 px they would take back the
  air this fix makes. “Do the same on the Bou Bhaat” is read as the block move and the 88% butterfly.
- What remains of P16 is a slate exception (For the art director, point 2). The air above Srijita is 83 px, under one
  name-height (120 px).

**C6 (should): the shankha.**
- `LM.shankha` is redrawn from the side, as a Bengali shankha:
  - the outline in one stroke, round the body, over a stepped spire at the broad end (four small ledges up to the
    apex), and back;
  - the lip as a second curve, open along the front;
  - the siphonal canal drawn out to a point;
  - one or two sutures winding round the spire.
- The Sangeet's three lie together as one cluster at the foot, under the text, in pale gold. Two of 248 px lie spire
  to spire with their canals pointing out, and one of 186 px rests across them.
- The cluster runs x 348–886 and y 1599–1826. That leaves 27 px above the skirting's fillet and 25 px below the site's
  text field.
- The left side of the card is now bare floor, so the card keeps a single gesture (P1).

**C7 (should): no faces in the wings.**
- Sangeet: each forewing carries one slim shankha pressed as a single dab (`LM.shankhaDab`, 72 × 26 px). It lies along
  the wing's long axis, the ledges of its spire towards the body and its canal drawn out to the wing's tip. Each
  hindwing has a grain. At this size an outlined shankha closed into a gold diamond, and a pair of those read as eyes
  at 25%.
- Mehendi: the creeper's filled leaf (60 × 25 px, its midrib bare) runs along each forewing's long axis, its tip to the
  wing's tip. Each hindwing has a closed bud.
- All five butterflies checked at 25%: none reads as a face or a mask. The wedding's paddy loops and the Gaye Holud's
  fish and betel are as they were, except that the fish gains a gill and an eye (C19).
- *Round 2:* the verifier found that this did not hold on two cards. The Sangeet's gold forewing dabs still read as a
  pair of eyes, and on the Bou Bhaat C19's eye dab gave the wing fish pupils. Both are fixed in round 2 (V1, V2): the
  Sangeet's pale-gold shankha is now in each hindwing, and the Bou Bhaat's wing fish have no eye dab.

**C8 (should): marble, not scratches.**
- The six random-walk hairlines are replaced by three long drifts running one way across the slab (21–34° from level).
  Each branches once or twice at a shallow angle.
- Each drift wanders between 0.6 and 3 px wide along its length, at opacity 0.14–0.24, with a soft edge (blur 0.6 px).
- A feathered mask keeps them out of the site's textZone (x 227–1015, y 115–1555). No vein crosses বৌভাত, the
  invitation, the names or the date. The zone holds no drawing pixels (Checks).

**C9 (should): a tied sheaf, not a pinned broom.**
- The tie is two short wraps of red-oxide thread round the bundle, 32 px wide (no wider than the bundle) and 14 px
  apart. It has no knot and no pooled ends.
- Below the tie the seven stalks run straight and close, and they are cut square (a flat, blunt start) on one line
  36 px below it. Above it they fan out, their heads bowing outwards.
- The tie sits at (230, 1692) on the yellow floor, and the cut ends stand on the red border (C1).
- The sheaf is smaller (lengths and bends × 0.78, the fan × 0.92) and further right. Its ink starts at x 55 and ends at
  x 412.
- It clears the card's edge by 55 px and the site's text zone (x 270–961, y 115–1344) by 16 px. Only the handful meets
  the edge.

**C10 (should): the creeper in alpana's leaf grammar.**
- Filled leaves (`LM.leaf`): two shaped dabs laid either side of a hair of bare floor, the midrib.
- They alternate up the stem and grow smaller towards the new growth, from 70 px at the foot to 40 px at the top.
- A bindu sits at each leaf's node (`LM.bindu`), and there are three closed buds (`LM.bud`).
- The curls on the climb, the top curl and the runner's end curl close into tight spirals (r1 11 px, turns of
  540–560°).
- The entry over the skirting at the bottom-left corner is kept, and so is the runner along the floor (two leaves and
  a closed curl).

**C11 (should): film length.**
- `"bpm": 84` in the film block gives 21 bars (3/3/3/3/4/3/2) of 2.86 s, so the film runs 63.0 s (was 73.0 s).
- Scenes: open 0–8.6 s, Mehendi 8.6–17.1 s, Sangeet 17.1–25.7 s, Gaye Holud 25.7–34.3 s, wedding 34.3–45.7 s, Bou
  Bhaat 45.7–54.3 s, close 54.3–63 s.
- khamaj-bansuri is written at 72 bpm, so the music team should confirm 84 before the full render.

**C12 (could): no ghosts in the body.**
- The prajapati is one group (`LM.drawing().group()`): every path at full opacity inside one `<g opacity="0.92">`. The
  wing roots no longer show through the body at 4×.
- Every stroke is still its own path with its `data-step`, in drawing order, so the film's draw-on still has them.

**C13 (could): the wedding's textZone** is x 27, w 68 (x 292–1026). It holds 0 drawing pixels.

**C14 (could): “Sangeet / Sondhya”** is set at line-height 1.07 (was 1.0), with its top moved from 196 to 191. The g
now clears the d by about 11 px (was 5). The Tagore line has not moved.

**C16 (could): line lengths.**
- W1 replaces the 37-character line with a 29-character one.
- The two lines still over 34 characters are the slate's own phrases: “request the pleasure of your company” (36) and
  “request the honour of your presence” (35). They are recorded as accepted, as the finding allows.
- The three-line split is not used (see Declined).

**C17 (could): the skirting takes the card's ink** where black read as a letterbox bar: betel green #1f3a22 on the
Gaye Holud and #3a1512 on the Bou Bhaat. The wedding, the Mehendi and the Sangeet keep black oxide #1d1b19.

**C19 (could): the fish.**
- `LM.machh`: the belly loop becomes two short strokes, the pelvic fin and the anal fin. Each lands at the fin's free
  tip and lifts on the belly.
- `LM.fish` (the wings' fish) gains a gill line and an eye dab, like the floor fish.
- *Round 2:* the Bou Bhaat now draws its wing fish without the eye dab (V2). The Gaye Holud keeps it.

**C20 (could): `palette.accent2`** is #6e2117 on the wedding, #2a4431 on the Mehendi and #2b3b33 on the Sangeet.

**C21 (could): the Bou Bhaat's top curl** turns towards the floor (side −1, r0 44, r1 13). Its outer turn clears the
left edge by 87 px (was 14).

**C22 (could): one structural move per poster card.**
- The Mehendi's block moves down 110 px (the headline from 272 to 382, the note from 1236 to 1346), so the creeper
  climbs past the headline.
- The Sangeet's shankhas take the foot (C6).
- The Gaye Holud keeps the poster grid.

**W1 (could): the Bou Bhaat's invitation** now reads “request the pleasure of your company / at the Bou Bhaat of their
son”.

**W2 (could): `concept`.**
- Both exact replacements are made.
- “conch spirals for the Sangeet Sondhya” also becomes “a shankha for the Sangeet Sondhya”, since the wings now carry a
  shankha, not a spiral (C7).

### Declined, or not taken

**C15 (could): the parents' break. Declined: the slate quotes it.**
- `slate.json` (S03, `concept`) quotes the wedding card line by line. It gives this line as “son of Smt. Sharmila & /
  Sri Tapas Ghosh”, with its break, just as it gives “request the honour of your presence / at the wedding of their
  daughter”.
- The finisher keeps what the slate says and reports it (For the art director, point 9). A break before the ampersand
  changes no word, and it would be a one-line change in `wedding.html`: `son of Smt. Sharmila<br>&amp; Sri Tapas Ghosh`.

**C18 (could): the prajapati on the website. Declined: an art-direction decision, as the finding says.**
- A connector or ornament slot in the site pack is shared tooling (`tools/make-site-pack.cjs`).
- Baking a butterfly into `art.png` would put a second prajapati on every card, or take the connector out of the type,
  where the slate puts it.

**C1's betel-green stalks: not taken.** The paddy stays in rice paste, like every alpana mark in the suite. The
border and the skirting pass the 12% test without it.

**C16's three-line split: not taken.** It would break the slate's quoted phrase across two lines. It would also give
the Bou Bhaat's invitation a third line, taking the card past the twelve lines the culture review counts.

### Checks

**Renders**
- `render-design.cjs` with PDFs (03:22–03:23 UTC): 0 problems and 0 warnings on all five cards (`out/check.json`).
  Every render is newer than every source file.
- The last two renders changed only two comments and the wedding's `<title>`. Their PNGs are byte-identical to the
  render I looked at.
- Drawing pixels inside each card's `design.json` textZone (the reviewer's `zone.cjs`): 0 on all five.
- Floor ΔE: see C3.
- Edges: the deliberate entries remain (the wedding's top stalk, the Mehendi's corner, the Gaye Holud's handful). The
  sheaf clears the edge by 55 px and the Bou Bhaat's curl by 87 px.

**What I looked at**
- `out/sheet.png` and `out/sheet-phone.png`, once after the last change to the drawing: five floors in one hand.
- Zoomed crops of every changed area: the paddy ears and grains at 300%, the sheaf and its tie, the creeper, the
  shankha cluster, the fish, the veins, the floors at a 6× stretch, the changed type blocks, and the butterflies at 2×
  and at 25%.
- The film contact sheet and the 480p frames of the date blocks.
- The scratch folder is `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S03/fin/`:
  - crop sheets `c1.png`–`c4.png`, `hw-1.png`, `hs-2.png`, `mr-3.png`, `ws-4.png`, `bfly-1.png`, `wings3.png`;
  - butterflies at 25%: `q25-<card>.png`;
  - stretches: `stretch.png` and `stretch-mw.png`;
  - film: `contact-1440.png`, `p480-<card>.png` and `d480.png`;
  - scripts: `smudge3.cjs` (floor ΔE), `gaps.cjs` (ink gaps), `dateink.cjs` (date and detail ink), `clear.cjs` and
    `sheafbox2.cjs` (edge and zone clearance). The reviewer's `hue.cjs` and `zone.cjs` are in the folder above.

**Film**: `make-film.cjs --contact-only` gives 63.0 s, 21 bars at 84 bpm, khamaj-bansuri, and no warnings.
- Text layers per card: wedding 11, Mehendi 8, Sangeet 9, Gaye Holud 8, Bou Bhaat 12.
- Frame 0 is the wedding poster: Srijita, the butterfly, Anirban and the date.
- Every scene shows its own card's words and new drawing, with no particles.
- The dates read at 480p and lead their groups.

### For the art director (slate points: please confirm or overrule)

1. **The wedding's names and butterfly (C5).** The slate sets Srijita and Anirban at 130 px with the prajapati
   300 × 210 px between them, on a ladder of 130 / 100 / 44 / 40. The wedding now has 120 px names and a
   264 × 185 px butterfly, so its sizes are 120 / 100 / 44 / 40. The Bou Bhaat's butterfly is also 264 × 185. The
   three poster cards are unchanged.
2. **The wedding's grid (slate risk 6, P16).** The slate puts the invocation's top near y 194, the start of the names
   near y 600 and the end of the date near y 1235. The render has the invocation at 150, Srijita's box at 605 and the
   date's ink ending at 1292. The air above Srijita is 83 px, under the one name-height (120 px) P16 asks. That
   remainder comes from the slate's twelve lines inside the 600–1300 window.
3. **The date in the 9 pt cut (C4).** The slate sets the date in the 144 pt cut. In Canva the date goes into the
   Fraunces 9pt Soft static cut, like the details.
4. **The trowel marks (C3).** The slate's “faint trowel arcs at 2%” printed as smudges (up to ΔE 2.6). They are now
   long sweeps at 0.8–1.2% (none on the marble), at ΔE 1 or less.
5. **The skirting (C17, C1).** The slate's “black skirting band” is betel green on the Gaye Holud and alta brown on the
   Bou Bhaat. The other three cards keep black oxide.
6. **The Gaye Holud's palette note (C1).** The slate says the red fish, the green leaves and the green type put 12% or
   more of the card outside hue 20–60°. On the render they gave 2.3%. The card now passes with a 144 px red-oxide
   border band and the green skirting (13.0%). The border is an addition to the slate's floor.
7. **“Conch spirals” (C6, C7).** The slate's craft system, palette notes and Sangeet mood speak of conch spirals. The
   floor's shankhas are now drawn from the side (spire, body, lip, canal), and the wings carry a slim shankha dab.
8. **The 1.4× pool on every stroke (slate risk 1).** Every line keeps it. The grains (pool 1.1×, C2), the leaves, buds
   and wing shankhas (shaped dabs, C7, C10) and the sheaf's tie (no pooled ends, C9) take the reviewers' shapes
   instead.
9. **The parents' break (C15).** Kept as the slate quotes it: “son of Smt. Sharmila & / Sri Tapas Ghosh”. A break
   before the ampersand would read better; please rule.
10. **Tempo (C11).** The film block now has `bpm: 84` (63.0 s). khamaj-bansuri is written at 72; the music team should
    confirm.
11. **The prajapati on the website (C18).** A site-pack slot or a baked ornament: your decision.
12. **“Lagna at 8:42 in the evening”** (raised by the culture review under “Considered and not raised”). Bengali
    panjikas often give a lagna as a window that opens at a time. A native reader should check with the family's
    panjika whether 8:42 is a moment or a start. Not verified here.

## Round 2 (7 December 2026, UTC)

Inputs: `S03-verify.md`, round 1: V1 and V2 (shoulds) and V3 (could). The verifier found C7 still open on the Sangeet,
and C19's eye dab putting a face back into the Bou Bhaat's butterfly.

Outcome:
- V1 and V2 are fixed, each exactly as the verifier tested it in scratch (`ver/proto2/wings2.html`, cells S5 and B2).
- V3 asks for no change to the cards. It is added to the art director's list (point 13).
- Nothing else changed: no text element, size, position, colour, floor, alpana stroke or `design.json` field, and no
  slate fact or script line.
- The render ends with 0 problems and 0 warnings, and the contact sheet is current (see Checks).

Files changed:
- `assets/lalmejhe.js`:
  - `FILLS.conch` is replaced with the finding's code (V1);
  - the paddy loop is now one helper, `paddyLoop`, shared by `FILLS.paddy` and `FILLS.conch`. The call and its order
    are unchanged, so the wedding's butterfly is byte-identical;
  - the comments over `FILLS`, on `conch` and on `fishPair`.
- `sangeet.html`: the comments at lines 46 and 60 (V1). No markup changed.
- `reception.html`: the prajapati call takes `fishOpts: { eye: false }` (V2), and its comment says why. The comment
  grew by a line, so the call is now line 81.
- `films/03-lal-mejhe/`: `cards/` and `out/contact.png`, rewritten by `make-film.cjs --contact-only`.

### Fixed

**V1 (should): the Sangeet's butterfly no longer reads as a face.**
- `FILLS.conch` now draws the wedding's paddy loop in each forewing, in paste.
- Each hindwing carries the pale-gold shankha (#d9b866) as one dab (`LM.shankhaDab`, 44 px long, R 9). It sits at
  `G(-2, 0)` along the hindwing's axis (122°), its spire towards the body and its canal drawn out towards the wing's
  edge.
- The butterfly still has 11 paths: the body, two antennae and four wings, and on each side the loop and the shankha
  (before, the shankha and a grain).
- In the render the gold dabs lie at x 563–586 and 649–672, y 755–792, low in the hindwings. Each has bare floor all
  round:
  - 3 px at its body end and along its inner side, and 12–13 px at its outer end, counting the anti-aliased fringe as
    ink;
  - by the same measure the Mehendi's bud keeps 2 px and the Biye's grain 5 px. Every hindwing filling in the suite sits
    towards the wing root, so the verifier's tested placement is kept.
- At phone size and at 25%:
  - before, the forewing dabs read as a pair of slanted gold eyes, with the antennae as ears;
  - now nothing sits level with the head. The forewings read as wings, and the gold reads as two small shells at the
    foot of the wings, answering the gold title and the three shells at the foot of the card.
- The forewings now share the Biye's paddy loop, so the Sangeet's own mark is the gold shankha in the hindwings. The two
  butterflies still differ in their hindwings, their colours and their size (100% against 88%).
- The comments in `lalmejhe.js` (over `FILLS` and on `conch`) and at `sangeet.html` lines 46 and 60 now say "a
  pale-gold shankha in each hindwing". The note over `FILLS` adds the rule this round learnt: never a lone dab or solid
  dot in each forewing level with the head.

**V2 (should): the Bou Bhaat's wing fish no longer have pupils.**
- `reception.html` line 81: `LM.prajapatiSVG({ fill: 'fishPair', paste: P.paste, prefix: 'pj', seed: 23, scale: 0.88,
  fishOpts: { eye: false } })`, the verifier's cell B2.
- The fish keep their gill (C19's head line), and they still swim towards the body, so the two face each other. The
  bare head between the gill and the mouth reads as the eye, as `LM.fish`'s note says.
- The butterfly loses only the two eye dabs: 19 paths become 17.
- At phone size and at 25%:
  - before, the two solid dots sat over the body's nose like an owl's pupils;
  - now the forewings read as fish, with the forked tail at each wing tip and the gill by the body.
- The Gaye Holud keeps its eye dabs, because its fish swim out. Its render is unchanged.
- The `fishPair` comment in `lalmejhe.js` records why the card passes `eye: false`. The verifier's other option, fish
  turned to swim out with the dab kept (cell B4), is left to the art director (point 14).

### Recorded, no change to the cards

**V3 (could): P3 on the Mehendi and the Sangeet.** The cards are not changed, as the finding asks, and the exception is
added to the art director's list (point 13).
- This round changed 0.28% of the Sangeet's pixels, all inside the butterfly (x 503–733, y 656–792). The Mehendi did not
  change.
- The verifier's 6-cluster k-means (`hue.cjs`) now puts the Sangeet's ground at 83.8% (80.7% before). The change comes
  from the clustering splitting the grainy floor another way, not from the card.
- The Mehendi's 79.9% stands, since its render is byte-identical.

### Checks

**Renders**
- `render-design.cjs` with PDFs (03:57–03:58 UTC): 0 problems and 0 warnings on all five cards (`out/check.json`). The
  measured text zones are unchanged.
- The wedding's, the Gaye Holud's and the Mehendi's `.full.png` and `.phone.png` are byte-identical to the renders the
  verifier saw.
- I ran each card's script in node with the old and the new sources (`cmp.cjs`):
  - the floor (`#bg`) and the alpana layer are identical on all five cards, so the film's `data-step` strokes are
    untouched;
  - the connector differs only on the Sangeet and the Bou Bhaat.
- Changed pixels:
  - the Sangeet: 5,807 (0.28%), all in x 503–733 and y 656–792;
  - the Bou Bhaat: 688 (0.03%), all in x 564–720 and y 783–909.

**What I looked at**
- `out/sheet.png`, once after the change: the five floors as before, with the two connectors the only change.
- `bfly-r2.png`:
  - the two changed butterflies before and after, at 1:1;
  - all five butterflies (and the two befores) at true phone size;
  - all five cards (and the two befores) at 25%.
- `bfly-r2-zoom.png`: the same phone and 25% pixels magnified (phone 2.5×, 25% 4×), before and after, with the Biye
  beside them for reference. None of the five butterflies reads as a face or a mask.
- `hind-3x.png`: the Sangeet's hindwings at 3×, beside the Biye's. The gold dabs read as shells (stepped spire, body,
  canal) and float clear of the outline.
- The scratch folder is
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S03/fin2/`. It holds:
  - the renders and sources from before this round (`before/`, `src-before/`);
  - the sheets above and `film-frames.png`;
  - the scripts `cmp.cjs`, `bfly.cjs`, `bfly-zoom.cjs`, `clear.cjs`, `dab-ends.cjs`, `grain-gap.cjs`, `hind.cjs`,
    `pxdiff.cjs`, `filmchk.cjs` and `filmchk2.cjs`.

**Film**: `make-film.cjs --contact-only` (04:00–04:01 UTC) gives 63.0 s, 21 bars at 84 bpm and khamaj-bansuri, with the
timeline open 3 / Mehendi 3 / Sangeet 3 / Gaye Holud 3 / Biye 4 / Bou Bhaat 3 / close 2 and `warnings: []`.
- Text layers per card are unchanged: wedding 11, Mehendi 8, Sangeet 9, Gaye Holud 8, Bou Bhaat 12.
- The exported connector layers (`cards/sangeet/T2-connector.png`, `cards/reception/T4-connector.png`) carry the new
  wings, and the frames at 22 s and 51 s show them in place.
- The contact sheet reads as before:
  - frame 0 is the wedding poster (the names, the butterfly and the date);
  - every scene shows its own card;
  - the transitions are mandala wipes, and there are no particles.
- `out/stills/` holds frames from an earlier full run (01:30–01:38 UTC, the 73 s cut). `--contact-only` does not rewrite
  them, so they are stale. I left them for the central full render to replace.

### For the art director (round 2: please confirm or overrule)

7. **“Conch spirals” (C6, C7, V1), updated.**
   - The slate's craft system, palette notes and Sangeet mood speak of conch spirals.
   - The floor's shankhas are drawn from the side.
   - The Sangeet's butterfly now carries a pale-gold shankha dab in each hindwing, with the Biye's paddy loop in its
     forewings.
   - Every forewing dab the verifier tried still read as a pair of eyes: in gold or in paste, shorter and further out,
     or turned round.
13. **P3 on the Mehendi and the Sangeet (V3).** Please record a slate exception for the bare-floor concept.
    - By the verifier's 6-cluster k-means their ground is 79.9% and 80.7–83.8%, above P3's 50–77%. The figure moves a
      few points with the clustering.
    - The slate's bare floor and P2 (60–85% calm ground on type-led cards) support the exception.
14. **The Bou Bhaat's wing fish (V2).** They now have no eye dab.
    - To keep the dab, the tested alternative is to turn the fish to swim out, as on the Gaye Holud (in `fishPair`,
      `F(4, 0)` and `deg: PJ.fieldFore.deg`: the verifier's cell B4).
    - The wing fish would then no longer face each other.

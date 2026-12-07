# D11 Shagun Thaal: finisher's record

Findings from `D11-review-craft.md` (C1–C11) and `D11-review-culture.md` (W1–W3), each fixed or declined. Files
changed: `designs/11-shagun-thaal/assets/thaal.js`, `wedding.html`, `engagement.html`, `design.json`; renders in `out/`
and the film contact sheet `films/11-shagun-thaal/out/contact.png` regenerated. Scratch crops and helpers are in the
scratchpad `work/D11/fx-*` (outside the repository).

## Round 1 (7 December 2026)

**Result.** `render-design.cjs`: **0 problems**, 6 warnings (all "text boxes overlap" between paired 40 px lines on the
52 px pitch that C4 asks for; see C4). PDFs regenerated. Text zones: wedding 77 × 62%, Roka 56 × 48% (minimums 55 × 45
and 50 × 30). Film contact sheet: no warnings, 33.0 s, 13 bars (open 3, engagement 4, wedding 4, close 2).

### C1 · must · Roka, the shagun thaal: fixed

- **Scale.** The objects are now cut at the wedding tray's scale (about 19 px/cm against the wedding's 20): coconut
  `s: 1.5` (shell 234 × 168 px), katli `a: 42, b: 24` (84 × 48 px), coin `r: 33`, chunni 420 × 320 px with a 13 px gota
  border and a 100 px fold (1.2 × 350 × 264, 11, 84).
- **Placement.** Chunni centred (200, 1735) at −12°: its far corner runs off the card's left edge; its turned-back
  corner is at the lower right, where nothing covers it. Every red piece lies on the silver (its on-card corners are 284 and
  269 px from the thaal's centre, inside R 400). The coconut lies across the chunni's top edge at (268, 1585), −22°.
  Its coir reaches x 428 (y 1520–1596), at least 110 px inside the rim.
- **Katli as food.** A loose pile of six at −51° to +14° (bottom layer −32, −6, +5, −23; two lying over the others at
  −51 and +14), not two regular rows. Each varq is torn at ten points scaled with the piece.
- **Coin.** Three pieces, as the thaal is built: a disc, a 4 px rim ring in a darker cut of its metal (#9b9ea4) laid over
  its edge, and a raised centre at 60% of the radius whose shadow lifts it. It is cut in silver (#c7c9cc). Brief §3.2
  names "a silver coin". Silver also cannot be misread as a laddoo, as the orange dot was.
- **Coir.** Eight tapering strands rooted together on the eye end (visible lengths about 35–60 px), leaving it together
  and flopping over to one side (`sweep`). The nine-point crown is gone.
- **Coconut, also.** It is a touch longer and narrower at the eye end (RX 78, RY 55, taper 0.2), so it reads as a
  coconut, not a ball. The moli's knot ends moved to its upper edge as two short curved thread ends on the silver. On
  the red they vanished, and they crowded the coin.
- **Betel leaves.** Dropped (C6), so the midrib slit (point 5) no longer arises.
- **Check at 390 px** (`out/engagement.phone.png`, `out/sheet-phone.png`, and a greyscale copy): the chunni, the katli
  pile, the coin, the coconut with its moli and tuft, and the dates can each be named.

### C2 · must · film, the wedding-to-close fade: passed to the central film pass

This is not fixable in the design folder. The film block has no control over the close's starting zoom (1.025) or the
fade's 1.04 → 1 scale on the incoming frame. `close_full`, which skips that transition, is set only for one-card cuts
(`make-film.cjs` line 129, `_engine/invite.js` lines 251 and 492). The ghost is still in the new contact sheet at 25.00 s.

For the central pass, as the reviewer proposes: when the close shows the same card as the scene before it, start the
close at zoom 1.0, and either cut on the bar line with no scale on the incoming frame, or cross-fade only the lines
that leave while the art and the names stay registered. This affects every single whose last card is the wedding.

### C3 · should · both, the cut-paper craft: fixed

- **Shadows** (`assets/thaal.js`):
  - `ST.SHADOW = {dx: 2, dy: 2, opacity: 0.35}` for paper;
  - `ST.SHADOW_THAAL = {dx: 2.5, dy: 2.5, opacity: 0.30}` for the thaal on the ground;
  - `ST.SOFT = 0.8` px edge.
- **Shallower shadows on thin pieces:**
  - The kalire's punched beads and their pipal-leaf danglers cast 1.4 px (2 px on 4.6 px beads doubled every bead).
  - The varq and the dates' crease cast 1 px at 18%, as foil-thin layers.
- **Drift.** `ST.cut` takes `drift`: a slow wander of up to ±1.4 px along the normal. Knots sit 25–45 px apart (a 50–90 px
  wave), eased between, zero at an edge's corners, periodic round a closed loop, on top of the ±0.6 px jitter. It is on
  every piece of `ST.cloth` (the cloth, the chunni, both gota pieces and the flap) and on the coconut's shell. The thaal
  disc and rim, the chooda rings, the coin and the small pieces stay true. A cut without drift draws nothing extra from
  its seeded stream, so the chooda and kalire keep their exact waver.
- **Checked at 1:1 and 2×:** every overlap (ring on ring, cloth on thaal, kalira on cloth, katli on katli, coin on chunni,
  thaal on ground) shows a thin dark edge on its lower right. The long cuts waver like scissors, not like wobble.
- **Note for the slate.** Its craft text says "a 1.5–2 px drop shadow at 15%". It is now 2 px at 35% (2.5 px at 30% for
  the board).

### C4 · should · wedding and the Roka's pairs, the text rhythm: fixed

- **Pitch.** 52 px inside each group, the space kept between groups.
- **Wedding.** The two invitation lines are now one `invite` element with a `<br>` at line-height 52 px. The parents
  element is also at line-height 52 px.
  - Measured ink: hosts 443; invitation 495 and 547; names 681–774; parents 869 and 921; date 1053; time 1105; venue
    1171; address 1223–1262 (C8's 14 px included).
  - The names have **94 px above and 94 below against their 94 px ink**. The reviewer's numbers gave 92/92, so the
    title, hosts and invitation went up 2 px and the parents down 2 px, to meet P16.
  - The parents now sit 94 px under the names and 101 px above the date, so they read as Sahil's line.
  - The address ends 97 px from the thaal (the slate asks 96).
- **Roka.** Box tops: hosts +18, invite +8, names +10, date +10, time 0, venue −10, address −20. That is the reviewer's
  pairs and +10 re-centring, then hosts and invite up 2 px for P16.
  - Ink: hosts 604; invite 656; names 768–837 (**72 above, 80 below against 70**); date 918; time 970; venue 1036;
    address 1088–1126.
- **QA.** Six "text boxes overlap" warnings, three per card: hosts/invite, date/time, venue/address. The QA measures each
  line's text range, 61 px tall for Spectral at 40 px, so 40 px lines on a 52 px pitch overlap by 7–9 px of empty
  box. These are warnings, which the reviewer accepted.
- **Film.** Full-size stills of each card's hold (13.5 s, 22.5 s) match the cards row by row, descender rows included,
  so no text crop is cut.

### C5 · should · wedding, the left kalira: fixed

`kalira-left` goes from `rot: 14` to `rot: -15`. The tie point on the kangan is unchanged. Its strings now fan down and
to the right across the red cloth and end by y 1870, between x 640 and 765 (measured), about 65 px clear of the right
kalira (x 830–945).

The dome's edge on the silver carries C3's dark line. In the greyscale phone crop both kalire now read.

### C6 · should · Roka, the tray's palette: fixed

- The two betel leaves are removed, and `ST.paan` with them. The coconut lies across the chunni's edge on its own.
- The tray now has six colour families: rose, silver, red, ivory, marigold and brown. The chunni's red is the one hot
  field.
- Marigold is now only on the gota and the moli's thread. The coin is silver (see C1).
- **Not taken:** the optional switch of the gota and thread to the wedding's gota gold. The slate gives the Roka marigold
  #e9a23b as its accent (`palette.per_function.engagement`).
- The slate's leaf green #7fa36b is now used nowhere. `design.json` lists it no longer and says why.

### C7 · could · film block, parallax: applied

`film.parallax` 0.2 → 0. Brief §6.6 gives T4 (cut paper) parallax 0, and §6.5 gives 0 for textiles and geometry. It
also retires the slate's risk (3), a shadow drifting off its piece.

The `film.treatment` text now says the tray lies still and leaves the settling objects to the central engine work. This
departs from the slate's film block (0.2), so it is reported below.

### C8 · could · wedding, the invocation during the open: applied

The whole wedding column moved down 14 px: the invocation's ink top is now y 170 (it was 156).

Checked with film stills (`render.cjs --at`, deleted afterwards): at 1.0 s, as it arrives, its top is y 152. It moves
down from there (y 168 by 3.2 s) and never crosses y 144. Names (681–774) and date (1053–1092) stay inside y 600–1300.

### C9 · could · both, the thaal's fibre: applied

The thaal's layer defs now carry half the fibre: `ST.defs('th', seed, ST.FIBRE_THAAL)`, with `ST.FIBRE_THAAL = 0.02`.
The grounds and every object keep 4%. At 2× the silver's fibre is now faint rather than scratch-like.

### C10 · could · wedding, the parents' break: applied

"son of Mrs. Monika" / "& Mr. Ashwani Bhatia" (18 and 20 characters). The characters are the slate's; only the break
moved.

### C11 · could · the pair, the names' connective: applied

The Roka's ampersand is now a `<span class="amp">` in Spectral italic at 44 px on the baseline, like the wedding's
"with". The pair has one connective device, and the card keeps four sizes (130 / 96 / 44 / 40).

### W1 · should · wedding, "Chhattarpur": not applied, waiting on the art director

`slate.json` D11 `events[0].address` still reads "Chhattarpur, New Delhi" (checked on 7 December). The card and
`design.json` keep the slate's text, as PRODUCTION.md ground rule 2 requires. Reported to the art director.

When the slate says "Chhatarpur, New Delhi": set the address line and `design.json` `events[0].address` to it and
re-render. The line gets one character shorter and nothing else moves.

### W2 · should · Roka filed as ENGAGEMENT: not applied, waiting on the art director

The slate still files this card as `engagement.html` / `ENGAGEMENT`. A function name is a slate fact (ground rule 2), so
the file name, `data-function` and `design.json` stay as the slate has them. Reported to the art director, with the
consequence: on the website the shagun art would serve a customer's Engagement, and a customer's Roka would get the
wedding's chooda tray.

When the slate changes, follow W2's steps:
- rename the file to `roka.html` with `data-function="ROKA"`;
- in `design.json`, change the `cards[1]`, `events[1].card`, `script_lines[2–3].card`, `palette.per_function`,
  `film.particles` and `film.bars` keys to "roka";
- delete `out/engagement.*` and `films/11-shagun-thaal/cards/engagement/`;
- re-render and re-run the contact sheet.

### W3 · could · Roka, chhuhare: applied in part

- Three chhuhare (`ST.chhuhara`): each is two pieces in the coconut's browns (#714528 body, #93613a crease), with a
  puckered seeded outline and the shared cut and shadow. They lie in a loose group on the bare silver beside the
  coconut (x 40–115, y 1480–1580).
- **Not where the review measured** (the chunni at x 190–275, y 1735–1800): after C1's re-layout that spot is under the
  katli pile, and dark brown on the red chunni is weak, while on the silver the dates read at 1:1, at 2×, on the phone
  and in greyscale.
- **Not kept: the betel leaves.** C6 (should) drops them, and the dates take their place as the tray's one object beyond
  the slate's four (brief §3.2 names chhuhare as a Punjabi Roka staple).
- The colour count is unchanged.

### Film (contact sheet re-run)

- `make-film.cjs --contact-only`: no warnings; 33.0 s; open (the wedding poster) → Roka → wedding → close.
- Frame 0 carries "Mehak with Sahil" and "Sunday, 9 May 2027" over the tray. Text arrives by group, and the wedding now
  has 10 text elements (the invitation lines are one).
- The art is still (parallax 0). The close holds the names and the date to the last frame.
- The only fault is C2's ghost at 25.00 s (central).
- No hook layers are needed (`engine_work` is a central decision). Every object is still its own `<g id>`:
  - Roka: `thaal`, `chunni`, `katli-0`…`katli-5`, `coin`, `chhuhara-0`…`chhuhara-2`, `coconut`;
  - wedding: `thaal`, `cloth`, `chooda-left`, `chooda-right`, `kalira-left`, `kalira-right`.

### For the art director (the slate)

- **W1:** "Chhattarpur" should probably be "Chhatarpur" (Delhi Metro, CHTP).
- **W2:** the Roka is filed as ENGAGEMENT.
- **Craft and film text to update.** This round changed settings that the slate's text still states:
  - parallax 0.2 is now 0 (brief T4);
  - "a 1.5–2 px drop shadow at 15%" is now 2 px at 35% (2.5 px at 30% for the thaal);
  - "every point moved ±0.6 px" now also has a ±1.4 px drift on long cuts;
  - leaf green #7fa36b is no longer used;
  - the Roka thaal now also holds chhuhare.

## Art director's rulings (7 December 2026)

Three rulings, on `D11-verify.md` W1, V1 and V2, all applied as written. Files changed: `wedding.html` (AD1) and
`design.json` (AD1, AD2, AD3); the renders in `out/` (both cards, with PDFs), the film's exported layers in
`films/11-shagun-thaal/cards/` and its contact sheet were regenerated. `engagement.html` and `assets/thaal.js` are
untouched. Scratch files are in the scratchpad `work/D11/ad/` (outside the repository).

**Result.**
- `render-design.cjs` (both cards, with PDFs): **0 problems**, 6 warnings. They are the same six empty-box "text boxes
  overlap" warnings as before (C4's 52 px pitch). The wedding's venue/address overlap is now 413 px wide (it was 427),
  because the address is one letter shorter.
- Pixel diff against the renders made before the rulings:
  - `wedding.full.png` differs only inside x 329–751, y 1223–1262, the address line;
  - `wedding.art.png` (the website's art) and `engagement.full.png` are identical.
- Site-pack dry run (`make-site-pack.cjs` for D11 alone, to scratch, then `npm run templates:import -- <pack>
  --dry-run`): 1 added, 0 skipped with errors, 0 imported with warnings. Nothing was written to `public/` or `src/`.
  `make-site-pack.cjs` changed centrally a few minutes after that run (the optional `site_main` and `site.functions`
  keys, which this design does not use). Re-run with the new version, the result is the same.
- Film contact sheet: `"warnings": []` (details below).

### AD1 · wedding, the address line: applied

- **Card.** `wedding.html`, `data-role="address"` (top 1210.5 px): "Chhattarpur, New Delhi" → "Chhatarpur, New Delhi".
  Only the text changed. It is the same element, class and style: Spectral 400 at 40 px, ivory #f6e9d6, centred,
  lining figures. Nothing else on the card moved.
- **design.json.** `events[0].address` is now the same text. `people`, `events`, `script_lines` and `hashtag` are again
  identical to the slate (compared in code), and every line on both cards matches the slate character for character.
- **Measured.**
  - The address ink is x 336–744 (409 px wide; it was 329–751, 423 px). It is still centred on x 540, on the same
    rows (y 1223–1262).
  - Its nearest point to the thaal is 107.9 px away (it was 106.5; the slate asks 96). Contrast is 7.58:1.
  - The PDF proof carries the new spelling as vector text.
  - The film's `T9-address` layer reads "Chhatarpur, New Delhi", with 22–33 px of padding round its ink.
- **Looked at:** the whole card, the phone render, and a 2× crop of the venue and address lines before and after. The
  "ta" join spaces naturally, and the line sits centred under the venue.
- This closes W1.

### AD2 · wedding, the site text zone: applied

- **design.json.** `cards[0].site.textZone` is `{"x": 11, "y": 7, "w": 77, "h": 58}`, placed after `palette` as in
  the pilot. Before, there was no `textZone`, and the pack used the measured zone {11, 7, 77, 62}.
- **Site pack.** It reports "text zone set by design.json: 77x58% at 11,7 (the render measured 77x62% at 11,7)". The
  zone is not widened: 77 × 58% is above the 55 × 45% minimum.
- **Measured** on `wedding.art.png`, cut the way the importer cuts it (x 119–951, y 134–1248):
  - The zone ends at y 1248, **97 px above the thaal's top** (y 1345 at x 848). With the measured zone it was 21 px.
  - Under a centred Maps pill (x 280–800) the rim is 103 px below the zone; it was 27 px.
  - No art pixel lies inside the zone. Its busyness is 1.2 (the importer's limit is 38).
  - On the zone, the site ink #f6e9d6 is 7.58:1 and the soft/accent gold #e2c27a 5.28:1 (both unchanged).
- The card's own text runs to y 1262, below the zone's bottom. That is expected: the website hides the card's text and
  sets its own inside the zone.
- The Roka's zone is unchanged: the measured {22, 13, 56, 48}, event-led, 174 px clear of its tray, ink 5.38:1.

### AD3 · both, the site accent2: applied

- **design.json.** `cards[0].site.palette.accent2` "#8e1b2c" → "#c7c9cc", and `cards[1].site.palette.accent2`
  "#8f4a5e" → "#c7c9cc": the thaal's silver on both cards.
- **What it changes.** In the artwork layout (`src/lib/templates/layouts/artwork.tsx`) `accent2` is used only for the
  couple-photo placeholder.
  - The placeholder now shows as a silver panel inside its gold border: 5.40:1 against the bridal red and 3.82:1
    against the rose. Before, its fill was the ground itself (1.00:1).
  - Its "Your photo here" label resolves to the site's dark #22160c (`readableOn`).
  - The pack still sets `photoZone: null`, so nothing is drawn with it today.
- **Dry run:** no warnings. `accent2` is not a text colour; the importer checks ink and accent only.

### Film (contact sheet re-run)

- `make-film.cjs --contact-only`: `"warnings": []`. 33.0 s, 13 bars at 104 bpm (open 3, Roka 4, wedding 4, close 2),
  as before.
- Frame 0 is the poster: "Mehak with Sahil" and "Sunday, 9 May 2027" over the tray.
- Compared tile by tile with the contact sheet made before the rulings:
  - only the frames that show the address differ (4–6 s in the open, 18–25 s in the wedding and its fade), and only
    in the address line's band;
  - frame 0, the Roka scene and the close are identical.
- At 6 s and 22 s "Chhatarpur, New Delhi" reads once, whole, and centred. Nothing is doubled or cut off.
- C2's ghost at 25 s is unchanged (central film pass).

### For the art director (the slate)

- **No slate fact looks wrong now.** Every line on both cards matches the slate. 9 May 2027 is a Sunday and 3 February
  2027 a Wednesday (computed). Both dates are on the research calendar: 9 May on the north lists, 3 February as the
  engagement consensus.
- **W1** is closed by AD1.
- **Still open, unchanged by this round:**
  - W2: the Roka is still filed as ENGAGEMENT. The site pack's new `site.functions` key would let this card's site block
    offer the shagun scene for both ROKA and ENGAGEMENT without renaming the file (the verifier's alternative). It is
    not set here, because no ruling asks for it;
  - the craft and film text updates listed above;
  - the departures in `D11-design.md` (a slid stack for each chooda set, two kalire where the slate says three);
  - the slate's concept still breaks the groom's parents as "son of Mrs. Monika & / Mr. Ashwani Bhatia". The card breaks
    before the ampersand (C10), with the same characters.

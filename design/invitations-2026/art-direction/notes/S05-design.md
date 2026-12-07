# S05 Bidri Inlay: design notes (designer, stage 1: the system and the Nikah card)

## 1. Plan (written before building)

**Idea in one sentence.** Deccani Bidri: a twelve-point girih rosette, constructed on a twelve-fold compass-and-straightedge
division and inlaid as silver wire in blackened gunmetal, above a ruled cartouche whose frame carries a leaf vine and
which holds every line but the typed Bismillah. The metal and the technique change per function; nothing else does.

### 1.1 Grid and margins (px on the 1080×1920 card)

- Centre axis x 540. Everything is centred and mirror-symmetric about it (the vine included).
- **Formal cards (Nikah, Walima):** Bismillah line box y 144–224 (Amiri 40 px, lh 2.0); rosette centre (540, 400), tip
  radius 160 (320 px across, y 240–560); cartouche outer edge from y 584.
- **Poster cards (Manjha, Mehndi, Dholki):** no Bismillah; rosette top at y 150, so centre (540, 310); cartouche from
  y 494 (the same 24 px below the rosette's lowest tip).
- **Cartouche:** outer edge 72 px from the card's sides (x 72–1008, 936 wide), chamfered corners (24 px at the outer
  edge, 45°; *amended in the build: 48 px, because 24 px left no room for the corner node and the vine's turn*).
  Frame, from the outside in: a 6 px silver rule, a 30 px vine band, a 3.2 px silver wire rule (the frame is 39.2 px
  deep). Text column: 40 px inside the inner wire, x 151–929 (778 px; the names line measures 743 px). Text
  starts 16 px below the inner wire (y 639 on the formal cards). The foot of the cartouche is one fixed line for the
  whole suite, so every card shares one box: provisional y 1520, chosen in round 1 by eye between hugging the Nikah's
  text (y 1460) and the 2:1 page canon (y 1620); the vine module count fixes the exact value. *Decided in round 2:
  y 1600 for every card (formal and poster). The invitation hangs from the top of the cartouche and the when-and-where
  stands on its foot, its last line box 40 px above the inner wire (time 1424–1472, venue 1472–1520 on the Nikah). A foot
  hugging the text (1460) left 460 px of bare ground under the box; 1600 puts the content's centre (y 880) just above
  the card's (960), the classical optical centre, and keeps the bottom 320 px clear of the phone's reply bar.*
- **Nikah vertical plan** (line boxes: Latin 48 px = 40 × 1.2, names 100 px, Urdu 114.4 px = 52 × 2.2; 8 px between
  groups, as the slate asks): دعوتِ نکاح 639–753 · hosts 761–857 · invitation 865–961 · names 969–1069 · parents
  1077–1173 · “Insha’Allah” + date 1181–1277 (inside 600–1300) · time 1285–1333 · venue 1333–1381. *As built
  (round 3): the 23 px of slack above y 1300 goes to the names, 18 px between line boxes above and below them: names
  979–1079, parents 1097–1193, date 1201–1297; time and venue stand on the foot (above).* The slate's
  figures assumed no band at the top of the frame; the band shifts the text 33 px down and the date still ends 23 px
  above y 1300. If a render ends the date below 1300, the rosette drops to 300 px and the cartouche rises 20 px.

### 1.2 Stroke family (one hand for the suite)

| element | weight |
|---|---|
| cartouche rule (sheet strip) | 6 px |
| wire: rosette bands, inner frame rule, vine stem | 3.2 px, ±0.2 px per leg from `Craft.rng(47)` |
| strap (round 2): each rosette band is two wires, centre lines 5 px either side of the construction line | 2 × 3.2 px |
| fine wire: tendrils | 2 px |
| rim of a sheet star (Dholki, Walima) outside its outer engraved line | 3 px |
| incised channel either side of every wire, rule and leaf (darker than the ground) | 1.5 px |
| gap where a band passes under another | 3 px clear of the over band's channel |
| the smith's wire break (one per card) | 3 px, silver only (the channel shows) |
| construction lines (film only) | 3 px silver at 40% |

Joins are true mitres computed as offset polygons (every vertex on the construction), never strokes with caps. No
`ink` filter anywhere: the metal takes `grain` and a 0.5 px plate misregistration (silver plate against the channel
plate). Silver is one flat colour; depth, where wanted, is a darker 2 px tone on a sheet's lower edge only.

### 1.3 Motif vocabulary and the shared script

Four things only: the rosette, its interlace, the vine (leaves and tendrils, no flowers) and the cartouche. No lanterns,
crescents, domes, birds or figures; the Bismillah is typed text and never ornament.

- **Rosette (constructed).** Twelve tips P_k on the circle r = R at −90° + 30k. The {12/5} chords P_k→P_{k+5} give
  every other vertex: notches X_k at r = R·cos75°/cos60° = 0.5176R (between tips, where two bands cross) and inner
  points V_k at r = R·cos75°/cos45° = 0.3660R (under each tip, where two bands meet at 90°). Bands run tip → notch →
  inner point, so the figure is the classic girih rosette: twelve kite petals around a twelve-point inner star, inside
  a {12/5} outline (30° tips). The bands close into two wires (even tips, odd tips), each crossing the other at the
  twelve notches; along each wire the crossings alternate over and under (checked in code). *Amended in round 2:
  each band is a strap of two wires 5 px either side of its construction line (a single wire read as a clip-art
  outline star). The construction's tip radius is Rc = R − (5 + 1.6)/sin 15° = 134.5 px, so the outer wire's silver
  point lands on r = 160 (`BD.rosetteRc`); on a sheet a 3 px rim is added (Rc 122.9).*
- **Construction** (`id="construction"`, a `.layer` with `data-film-only`, hidden on the card): the circle r = R, the
  six diameters, the twelve {12/5} chords, and the circles through the notches and the inner points.
- **Cartouche and vine.** Rules as above. The vine runs only in the frame's band: on each side it springs from a small
  lozenge node at the side's midpoint (the top one sits under the rosette's lowest tip) and runs out to lozenge nodes
  at the four chamfers, mirrored about the node; stem amplitude 6 px, module 96 px (one leaf per half-module,
  alternating sides; one tendril per module); whole modules per half-side, the remainder split evenly at the nodes.
- **Ground.** Gunmetal flat fill, 4% oxide grain and a 2% polishing swirl (seeded arcs), clipped to the sheet so the
  film's other layers do not carry it.

**Files.** `assets/bidri.js` (window.BD, needs `studio/lib/craft.js`) and `assets/bidri.css` (the type system, shared
by every card). Main entry: `BD.card(cfg)` fills the layers `#bg`, `#construction`, `#frame`, `#star` from one config
`{ fn, ground, ink, metal, technique: 'wire' | 'sheet' | 'negative', star: {cx, cy, R}, frame: {top, foot},
breakAt }`; lower-level `BD.rosette`, `BD.construction`, `BD.cartouche`, `BD.ground` for anything a card needs alone.
`BD.FN` holds each function's colours and technique from the slate.

### 1.4 Type scale (three families, three sizes: 100 / 52 / 40)

| role | family | size | line-height | tracking |
|---|---|---|---|---|
| invocation (Bismillah, `lang="ar" dir="rtl"`) | Amiri | 40 | 2.0 | 0 |
| Urdu title and Urdu lines (`lang="ur" dir="rtl"`) | Noto Nastaliq Urdu | 52 | 2.2 | 0 |
| names (formal cards), titles (poster cards) | Marcellus | 100 | 1.0 | 0 (never figures) |
| Areeba's name on poster cards | Marcellus | 52 | 1.2 | 0 |
| “with” (inside the names line), “Insha’Allah” | Amiri italic / Amiri | 40 | 1.2 | 0 |
| hosts, invitation, parents | Amiri italic | 40 | 1.2 | 0 |
| date | Amiri Bold, lining figures | 40 | 1.2 | 0 |
| time, venue, notes | Amiri, lining figures | 40 | 1.2 | 0 |
| tracked capital labels (if a card needs one) | Marcellus capitals | 40 | 1.2 | 0.12em |

Names in silver (#c9ccd1, 10.4:1); every other line in the card's ink. Real apostrophes (Insha’Allah), lining
figures on every date and time, no small caps (so no SC cut).

### 1.5 Colour per function (from the slate)

| card | ground | ink | metal | technique |
|---|---|---|---|---|
| Nikah (wedding) | #1e1d21 | #ece8e0 | silver #c9ccd1 | wire (tarkashi) |
| Manjha (haldi) | #1e1d21 | #f3e6bf | brass #c9a45c | wire |
| Mehndi (mehendi) | #173a2e green patina | #ece8e0 | silver #c9ccd1 | wire |
| Dholki (sangeet) | #231e1d | #f1e4d8 | copper #b87333 (metal only, never text) | sheet |
| Walima (reception) | #26242a | #f2eee6 | silver #c9ccd1 | negative (teh-nishan: solid silver, bands cut back) |

Channel (incised) colour: the ground darkened about 40%. Never a word on a sheet. Variant for families who keep black
away from a wedding: the Nikah and the Walima on the Mehndi's patina #173a2e (a ground swap in `BD.card`).

### 1.6 How the four function cards vary the system

One variable each, everything else fixed (box, rosette, vine, type ladder): the Manjha changes the wire to brass; the
Mehndi changes the ground to the green patina and adds رسمِ حنا under its title; the Dholki changes the technique to a
copper sheet (the rosette solid, its bands engraved as channels); the Walima turns the Nikah inside out (one silver
sheet, its interlace cut back to the black) and returns to the formal register in the Quadri family's voice. Poster
cards: title 100, Areeba 52, date, prayer-relative time, “The Hussaini residence”, one note; no Bismillah.

### 1.7 Film block

From the slate: hijaz-qanun in D, seed 47; transition arch, pointed; particles none on every scene; order
sangeet → haldi → mehendi → wedding → reception (the Dholki and Manjha come first in this community); parallax 0,
vignette 0, shimmer 0, grain 0.02, gold #c9ccd1, paper #1e1d21; no `beds` (the daf-only and quiet versions render
automatically). Engine hook: the `construction` layer (film-only, 3 px silver at 40%). Text groups: 1 Bismillah;
2 Urdu title, hosts, invitation (top to bottom); 3 names, parents; 4 Insha’Allah with the date, time, venue. The
poster (frame 0) is the names and the date: “Insha’Allah” is one element with the date so it stands on the poster too.

**Hook layers (PRODUCTION.md "Engine hooks"):** one, `id="construction"`, a top-level `.layer` with `data-film-only`
and `data-depth="1"`, hidden on the card by `[data-film-only]{display:none}` in `assets/bidri.css`. It holds the
circle r = Rc, the circles through the notches and the inner points, the six diameters and the twelve {12/5} chords,
3 px in the card's metal at 40%, drawn by `BD.construction` on the same Rc as the rosette. Note for the central engine
work: `export-layers` currently writes this layer as a fully transparent PNG (0 opaque pixels), because the card's own
CSS hides it; the export will need to un-hide `[data-film-only]` for that layer.

### 1.8 Risks I will watch

1. Interlace that does not alternate, or a vertex off the construction: computed, then checked at 300%.
2. Plastic silver: no gradient, bevel or light top edge; flat metal with grain only.
3. Nastaliq clipping (دعوتِ نکاح descenders inside the cartouche) and the Bismillah's harakat (sukun, dagger alef,
   alef wasla) in Amiri: zoomed crops each round.
4. 30° mitred tips poking past the circle: the wire's centreline vertex sits on the circle; check the tip at 300%.
5. The vine turning to mush on the phone (band 11 px wide there): keep it bold and sparse, judge at 390 px.
6. A top-heavy card: the slate's plan ends the text at y 1381, so the frame's foot is decided by eye (1.1).
7. Masks and SVG filters must survive the film's layer export and the website's text-free art.
8. Names line at 743 of 778 px: nothing may push it wider (no tracking, no larger connector).

## 2. Render rounds (what I saw, what I changed)

Every round: `render-design.cjs … --only wedding --no-pdf`, the full card, the phone render (390 px), then zoomed crops
of what changed (crops in my scratch folder, not in the repo).

- **Round 1** (single-wire rosette, foot at y 1501): 0 problems, 6 warnings (text boxes overlap). The single 3.2 px wire
  read as a thin outline star, close to clip-art; 420 px of bare ground under the cartouche; the ground's mottle read as
  smoke at phone size; the vine stems stopped at the chamfer, short of the corner nodes (fixed in the build: each stem
  now runs into the chamfer and stops 10.5 px short of its node); the break was the same on every card (now `BD.BREAK`).
- **Round 2:** the rosette rebuilt as strapwork (two wires per band, Rc 134.5, outer silver tip exactly on r = 160,
  checked in node; each under-crossing cut is a parallelogram along both straps, checked to touch no other leg); foot
  y 1600 with the time and venue standing on it; mottle 9% → 6%. Crops: rosette 200%, a tip 400%, crossings 300%, the
  break 500% (one wire of one strap, between a tip and its crossing), corner 300%, the Bismillah 250% (sukun on س and ح,
  shadda with fatha, dagger alef over لّٰ and مٰ, alef wasla, every kasra: all placed, nothing clipped), دعوتِ نکاح 200%
  (the zer under ت, Nastaliq joins, no clipping in its 114 px line box), the date, time and venue 150%. Phone: every
  line reads. 0 problems, 5 warnings.
- **Round 3:** the 23 px of slack above y 1300 given to the names (18 px between line boxes above and below); the vine's
  slack moved to 30% at the side node and 70% at the corner (28 px straight stalks either side of the side nodes looked
  stiff). Mirror check in node: the vine's 208 placed pieces, 224 stem points and every leaf angle match their mirror
  images about x 540 exactly. Greyscale copy reads; the text-free art at phone size still showed the mottle as soft
  blotches, so 6% → 5%.
- **Round 4 (final):** ground felt, not seen, at 1:1. 0 problems; 5 warnings, all "text boxes overlap": the check
  measures Amiri's content area (about 70 px for a 40 px line on a 48 px pitch), and no glyphs touch in the crops.
  After it, a `--display` colour per function (no change on the Nikah: names and Urdu still #c9ccd1, QA contrast 9.6:1,
  ink 12.6:1) so that the Dholki's copper can never set text; re-rendered, 0 problems.
- **API test (scratch only):** copper sheet on #231e1d, silver negative on #26242a, brass wire on gunmetal, silver wire on
  the patina, and a full poster frame from `BD.card({ fn: 'haldi' })`: all draw as intended, 0 problems.
- **Film contact sheet** (`make-film.cjs … --contact-only`, 29 frames, 28.7 s, no warnings): frame 0 is the poster with
  “Areeba with Adnan” and “Insha’Allah / Saturday, 18 December 2027”; then the Bismillah (group 1), the Urdu title, hosts
  and invitation (2), parents (3), time and venue (4); the pointed-arch transition; the card scene re-lays the same
  order; the close inks the names in left to right and holds the poster. Nothing doubled or cut; the art layers carry no
  text. Run with `film.order` set to `["wedding"]` for that one command and restored at once (make-film exits when the
  order names cards that are not built yet).

## 3. Self-review against brief §2

Measured on the final render: 93.3% of pixels are the dark ground, 4.9% metal and ink, 1.8% anti-aliased edges.

**2.1 Does it look AI-made? (A1–A25)**

- A1 One-hue ramp: **pass.** A flat ground and two unrelated flat inks (cool silver #c9ccd1, warm bone #ece8e0) plus the
  channel #111113; no mid-tone ramp. The palette is near-neutral by the slate (metal on black), not a gradient.
- A2 Light paper cannot have: **pass.** No glow, halo, sparkle, vignette (film vignette 0, particles none).
- A3 Gradient metal: **pass.** Silver is one flat colour with grain and a 0.5 px plate offset; no bevel or sheen.
- A4 Known AI palettes: **pass.** Tinted gunmetal #1e1d21, not pure black; nowhere near the champagne Nikah ramp.
- A5 Near-repeats: **pass.** One computed vine module, mirrored exactly (checked in node, 0.000 px); the rosette is exact
  12-fold apart from the seeded ±0.2 px wire widths and the one break; corners resolved by chamfer nodes.
- A6 Broken geometry: **pass.** Every vertex on the construction (asserted to 0.01 px), interlace alternates (asserted),
  both loops close, cuts touch only their crossing (checked).
- A7 Mush at zoom: **pass.** Vector throughout; clean at 300–500%.
- A8 Inconsistent hand: **pass.** One stroke family (6 px rule, 3.2 px wire, 2 px fine wire for tendrils, 1.5 px
  channel), no `ink` filter on geometry.
- A9 Structural nonsense: **pass.** Nothing hangs; the star's lowest tip points at the frame's top node on the axis.
- A10 Motif soup: **pass.** Three motif types (rosette with its interlace, vine, cartouche), one focal point, no props in
  the text zone.
- A11 Figures: **pass.** None. A12 Mash-up: **pass.** One tradition (Deccani Bidri; girih as Deccani ornament uses it;
  the Bismillah typed). A13 Western stand-ins: **pass.** None. A14 Pseudo-text: **pass.** No letter-like marks; the
  Bismillah is live text, once, top centre.
- A15 Background blank: **pass,** with a caveat: the text-free art is a star over a ruled box, which is sparse by
  design (the website's text zone), but it is not an arch, it does not glow, and the star leads.
- A16 Wrong facts: **pass.** 18 December 2027 computed as a Saturday; every line verbatim from the slate.
- A17 Boilerplate: **pass.** A18 Template furniture: **pass.** A19 Type effects: **pass.** A20 Type sprawl: **pass**
  (three families, three sizes 100/52/40, no script face).
- A21 Upscale artefacts: **pass** (no raster art). A22 Material: **pass after fixes** (mottle 9% → 6% → 5%; one ground
  grain, one metal grain, both seeded). A23 Flatlay: **pass.**
- A24 One image, many functions: **pass for the system** (brass wire, patina ground, copper sheet, silver negative, each
  one variable, test-rendered); to be confirmed on the four cards in stage 2.
- A25 Film tells: **pass** on the contact sheet (whole-line fades for Arabic and Urdu, names inked left to right, one
  transition type, ends on a held poster); the music's cadence cannot be judged from a contact sheet.

**2.2 Premium craft (P1–P25)**

- P1 One idea: **pass.** P4 Honest grounds: **pass.** P5 Construction logic: **pass** (96 px module stated, whole modules
  with the remainder as straight stem, corners resolved, exact mirror, one deliberate break). P6 One hand: **pass.**
  P7 Deliberate imperfection: **pass** (fixed plate offset, seeded widths, one break; identical every render).
  P8 Named tradition: **pass** (Bidri of Bidar and Hyderabad; girih by compass and straightedge at 12-fold).
- P2 Empty paper: **partial.** Calm ground is ample, but the clear text zone is 72% W × 46% H (cartouche interior 79 × 49%),
  short of the 60% H target because the slate fixes the Bismillah and the star above y 584; it clears the importer's
  55 × 45% floor. Not fixed (needs an art-direction change to the star's place).
- P3 Flat-ink economy: **partial.** Four colours in all, flat; but the ground is 93% of the card (target 50–77%), which
  fine inlay on a dark ground gives, and there is no hot accent (the slate's Nikah is the stillest card). Not changed.
- P9 Museum art: **not applicable** (none used).
- P10 Restrained metal: **partial, by the slate.** Here the metal is the art (inlay), not foil on a few elements; the
  outer rule is 6 px, but the wire rule and the star's wires are the slate's 3.2 px (1.2 px on a phone, still read).
- P11 Hierarchy: **fail (slate-level).** Three sizes, but names 100 : body 40 is 2.5:1, below 3:1. 120 px names measure
  about 890 px, wider than the 778 px column, and the slate wants the names on one line. Needs art direction.
- P12 Typographic detail: **pass** (lining figures, Insha’Allah with a real apostrophe, Amiri's italic ampersand, the
  italic connective “with”). P13 Date as one unit: **pass.** P14 Scripts set properly: **pass** (lang and dir on both,
  never tracked, lh 2.0 and 2.2, shaping checked at 250%). P15 Bilingual balance: **pass** (the Urdu title at 52 px in
  the metal, as cared for as the names).
- P16 Air around the names: **partial (slate-level).** Outer margins pass (text ≥ 144 px from every edge), but the
  names have 18 px between line boxes above and below, not a name-height: the slate's 8 px groups and the date above
  y 1300 leave 23 px of slack in all, and all of it went to the names.
- P17 Cultural precision: **pass.** P18 Specificity: **pass.** P19 Practical completeness: **pass** (weekday,
  prayer-relative time, venue and city; dinner after Maghrib left to the WhatsApp message, as the slate says).
- P20 Suite logic: **pass for the system** (one box, one type system, one hand; `BD.FN` holds each function's variable).
- P21 Phone legibility: **pass** (40 px details; ink 12.6:1 and silver 9.6:1 measured against the art; greyscale reads).
- P22 Text-free art: **pass.** P23 Canva-safe: **pass** (live text with data-role, three families, no tracking).
- P24 Print-ready: **partial.** All vector, metal on its own layers apart from the ground, but each metal layer also
  carries its dark channels; a foil plate would need the channels split out (one flag in `BD.rosette`/`BD.cartouche`).
- P25 First and last frame: **pass** (poster at frame 0, held end frame, one transition type).

## 4. Handover (for the designer of the four function cards)

- **Files:** `assets/bidri.js` (window.BD; load `../../studio/lib/craft.js` first), `assets/bidri.css` (the type system),
  `wedding.html` (the model card), `design.json` (add one `cards` entry per function, with its `site` block).
- **Skeleton:** copy `wedding.html`: `#bg` (data-depth 0), `#construction` (data-depth 1, data-film-only), `#frame`,
  `#star` (data-depth 1), then the `.tx` lines; end with `window.ready = BD.card({ fn: 'haldi' })` (or mehendi, sangeet,
  reception).
- **BD.card(cfg):** `fn` picks `BD.FN[fn]` (ground, ink, metal, display, technique, formal); any of them can be
  overridden, plus `star {cx, cy, R}`, `frame {top, foot}`, `breakAt {wire, leg, t, side}`. The no-black variant:
  `ground: BD.PATINA`.
- **Fixed for every card:** star R 160 (320 across), centre (540, 400) formal or (540, 310) poster; cartouche x 72–1008,
  chamfer 48, top 584 formal or 494 poster, **foot 1600 on every card**; frame 39.2 px deep (6 rule, 30 vine band, 3.2
  wire); text column x 151–929; first line box 16 px below the inner wire (639 formal, 549 poster); last line box ends
  by y 1520 (40 px above the inner foot); `BD.LW` strokes; type ladder 100 / 52 / 40 (`.hero`, `.ur`, `.name52`, `.tx`,
  `.it`, `.bd`, `.ar`); names and date inside y 600–1300.
- **What each card changes:** only its `BD.FN` entry (Manjha brass wire, ink #f3e6bf; Mehndi patina #173a2e and رسمِ حنا;
  Dholki copper sheet on #231e1d, ink #f1e4d8, names and titles in ink because copper is never text; Walima the silver
  negative on #26242a, ink #f2eee6, formal plan with the Bismillah), its break place (`BD.BREAK`), and its text: the
  invitation hangs from the cartouche's top, the time, residence and note stand on its foot.
- **Film:** keep the film block as it is (the slate order); give every line `data-group` 1–4 (1 Bismillah, 2 title,
  hosts, invitation, 3 names and parents, 4 date, time, venue, note), names role `names`, “Insha’Allah” inside the
  `date` element. Once all five cards exist, make-film runs with the slate order unchanged.
- **Site block:** textZone `{x 14, y 33, w 72, h 46}` on the formal cards, `{x 14, y 29, w 72, h 50}` on the poster
  cards (the cartouche's clear interior).

---

# Stage 2: the Manjha, Mehndi, Dholki and Walima cards (designer, stage 2)

## 5. Plan for the four function cards (written before building)

**What stays fixed (stage 1's system, unchanged):** `BD.card` draws every card: the twelve-point rosette (R 160), the
chamfered cartouche (x 72–1008, foot y 1600) with its 96 px vine, the 6 / 3.2 / 1.5 px stroke family, the ground with
its oxide grain and swirl, the film-only `#construction` layer; the type ladder 100 / 52 / 40 in Marcellus, Amiri and
Noto Nastaliq Urdu; the 778 px text column (x 151–929). Each card changes only its `BD.FN` entry (metal, ground,
technique), its smith's break (`BD.BREAK`) and its words. The wedding card is not touched.

**A layout test before writing this plan (scratch renders, four Manjha variants).** Stage 1 suggested hanging the
title, name and date from the top of the poster box and standing the rest on its foot. On the poster box (494–1600,
1106 px tall, for about eight lines) that leaves a 480 px dead band in the middle of the box: it reads as a missing
paragraph, not as calm ground. A centred block with even group gaps (about 70 px, 3.6% of the height), sitting about
20 px above the box's centre, holds together. A title set as Marcellus capitals tracked .1em (the slate's "tracked
capital labels in Marcellus, .12em at most", at the title's 100 px) is 430–470 px wide against Areeba's 169 px and
gives the poster a real hero; mixed case "Manjha" (342 px) was weak beside 40 px details. So the poster cards are a
centred block, and the title carries the invitation's cadence: "Please join us for the / MANJHA / of our daughter /
Areeba", the same rhythm as the Nikah's "at the Nikah of their daughter / Areeba with Adnan". This is the card's one
invitation sentence (PRODUCTION.md allows one); the slate's list for the poster cards (title, Areeba's name, the date,
the prayer-relative time, the residence, one note) is otherwise kept as it is.

**Words (all facts verbatim from the slate; weekdays computed: 14 Dec 2027 Tuesday, 15 Wednesday, 16 Thursday,
19 Sunday).** The residence and its locality go on two lines ("The Hussaini residence" / "Banjara Hills, Hyderabad"):
the poster box has the room and a home address is what guests need. The Walima prints "Zafraan Gardens, Hyderabad" on
one line, as the Nikah prints its hall (Shaikpet goes in the WhatsApp message). The slate's notes become one plain line
each: "Ladies and family" (as given), "A ladies’ evening in the courtyard" (from "In the courtyard; the ladies’
evening", 34 characters), "Dholak songs, dinner to follow" (from "Dholak songs; dinner").

### 5.1 Manjha (haldi.html): brass wire on gunmetal, intimate and homely

- **Palette:** ground #1e1d21 (the Nikah's), brass #c9a45c for the wire, the frame, the title and the name; cream ink
  #f3e6bf for every other line. The Manjha's turmeric is told in the metal, not as a yellow wash (brief A4).
- **In or around the system:** nothing added. Technique wire, break `BD.BREAK.haldi`, poster geometry (rosette top
  y 150, cartouche 494–1600), no Bismillah (poster register).
- **Hierarchy, top to bottom:** "Please join us for the" (Amiri italic 40, ink, `invite`, group 2) → MANJHA (Marcellus
  capitals 100, .1em, brass, `title`, group 3) → "of our daughter" (Amiri italic 40, `connector`, group 3) → Areeba
  (Marcellus 52, brass, `names`, group 3) → Wednesday, 15 December 2027 (Amiri Bold 40) → After Maghrib prayers,
  6:30 pm → The Hussaini residence → Banjara Hills, Hyderabad (all group 4).
- **Optional line:** "Ladies and family" (Amiri italic 40, `note`).

### 5.2 Mehndi (mehendi.html): silver vines on a deep green patina, lush but sober

- **Palette:** ground #173a2e (the patina), silver #c9ccd1 wire, frame, title, Urdu line and name; ink #ece8e0.
- **In or around the system:** رسمِ حنا under the title (Noto Nastaliq Urdu 52, lh 2.2, silver, `subtitle`, lang ur,
  dir rtl, group 3, so it fades up whole straight after the title inks in). Break `BD.BREAK.mehendi`.
- **Hierarchy:** "Please join us for the" → MEHNDI → رسمِ حنا → "of our daughter" → Areeba → Thursday, 16 December 2027
  → After Isha prayers, 8:30 pm → The Hussaini residence → Banjara Hills, Hyderabad.
- **Optional line:** "A ladies’ evening in the courtyard".

### 5.3 Dholki (sangeet.html): a copper-sheet star, warm and rhythmic

- **Palette:** warm black #231e1d; copper #b87333 for the star (one sheet, its straps engraved as channels) and the
  frame, metal only; ink #f1e4d8 for every word, the title and the name included (copper is 4.3:1, never text).
- **In or around the system:** the technique changes (`sheet`); nothing else. Break `BD.BREAK.sangeet` (on a sheet the
  break shows as metal left in one engraved line).
- **Hierarchy:** "Please join us for a" → DHOLKI → "for our daughter" → Areeba → Tuesday, 14 December 2027 → From 8 at
  night → The Hussaini residence → Banjara Hills, Hyderabad. ("a Dholki for": the Dholki is a party held for the bride,
  where the Manjha and the Mehndi are rites "of" her.)
- **Optional line:** "Dholak songs, dinner to follow".

### 5.4 Walima (reception.html): one silver sheet, the interlace cut back to the black; grand and generous

- **Palette:** ground #26242a, silver #c9ccd1 (the star as one sheet, the frame, the names and the Urdu lines), ink
  #f2eee6. No word on the sheet.
- **In or around the system:** the formal plan of the Nikah (Bismillah on y 144–224, rosette centred at y 400,
  cartouche from y 584), the technique `negative`, دعوتِ ولیمہ as the headline and بوقت آٹھ بجے شب under the time.
- **Hierarchy:** Bismillah (Amiri 40, lh 2.0, group 1) → دعوتِ ولیمہ (Nastaliq 52, silver, `subtitle`, group 2) →
  "Janab Syed Iqbal Quadri & / Mohtarma Farhana Quadri" (italic, group 2) → "request the pleasure of your company / at
  the Walima of their son" (italic, group 2) → "Adnan with Areeba" (Marcellus 100, "with" Amiri italic 40, group 3) →
  "Insha’Allah" / Sunday, 19 December 2027 (Bold) (group 4) → From 8 at night → بوقت آٹھ بجے شب (Nastaliq 52, `time`,
  lang ur) → Zafraan Gardens, Hyderabad. The time, the Urdu time and the venue stand on the foot (last line box ending
  at y 1520, as on the Nikah); the names and the date share the slack evenly (about 50 px either side): the date ends
  near y 1259, so "Insha’Allah" stays (the slate's condition).
- **Optional line:** "Insha’Allah" above the date (the slate's own optional line). Twelve lines with the Bismillah,
  so no family line (the slate gives none).

### 5.5 Film, site and design.json

- Groups: 1 Bismillah; 2 the invite line (and on the Walima the Urdu title, hosts and invitation); 3 the title, the
  Urdu subtitle, the connective and Areeba (or the names); 4 date, time, residence, locality, note. Every Urdu line is
  `subtitle` or `time`, so the engine fades it up whole; the Latin title (`title`) and the names (`names`) ink in left
  to right. Every card keeps the `#construction` hook layer (`data-film-only`).
- Film block: unchanged from the slate (order Dholki → Manjha → Mehndi → Nikah → Walima, particles none, parallax 0,
  vignette 0, no beds). make-film runs with all five cards.
- design.json: one `cards` entry per function (headline from the slate: Manjha, Mehndi, Dholki, Dawat-e-Walima), site
  `lettering: royal`, `emphasis: event` on the poster cards and `names` on the Walima, textZone {14, 29, 72, 50} poster
  and {14, 33, 72, 46} formal, site colours measured at 4.5:1 or more (the Dholki's site accent is its ink, not copper).

### 5.6 Risks I will watch

1. A suite of near-identical boxes: each card must show its variable at phone size (brass, patina, copper sheet,
   silver negative); check the sheet and the phone sheet each round.
2. The silver negative turning into a plain white star on the phone (its cut lines are 1.15 px there).
3. Nastaliq descenders of رسمِ حنا and بوقت آٹھ بجے شب inside their 114 px line boxes; the zer under م in رسمِ.
4. The tracked capitals importing to Canva as text (.1em, under the .16em ceiling).
5. The poster block floating: judge the box's air above and below by eye at full size and on the phone.

## 6. Render rounds, stage 2 (what I saw, what I changed)

Every round: `render-design.cjs … --no-pdf` (all five, or `--only` the cards that changed), then `out/sheet.png` and
`out/sheet-phone.png`, then zoomed crops of what changed (crops in my scratch folder, not in the repo).

- **Round 1 (all five):** 0 problems, 24 warnings (all "text boxes overlap"). The five read as one hand and each
  function's variable reads at phone size: brass wire, the green patina, the copper sheet, the silver negative. The
  negative reads as a silver plaque with its interlace cut back, not as a plain white star (risk 2 cleared). The poster
  blocks sat 32 px above the box's centre (12 px from the text limits being 16 px under the top wire but 40 px over the
  foot, plus my 20 px bias): 119 px of air over the block, 184 px under it, top-heavy on the phone. Crops: the Manjha
  block at 1:1 (clean; the J of MANJHA clear of the line under it); رسمِ حنا, دعوتِ ولیمہ and بوقت آٹھ بجے شب at 2:1
  (joins right, the zer under the م and the ت, the madda and the ٹ mark placed, nothing clipped), but the ب dots of
  بوقت آٹھ بجے شب came within 6–7 px of the venue's ascenders; the Walima's Bismillah at 2:1 (every haraka placed).
- **Round 2 (four cards):** the poster blocks centred 8 px above the inner box's centre (y 1047), group gaps 84 px on the
  Manjha and the Dholki, 70 px on the Mehndi (one line more): 123 px over, 139 px under. The Walima's Urdu time drawn
  8 px up into its Latin twin's line and 16 px clear of the venue; the slack re-shared (48 px gaps; the date ends at
  y 1254). Crops: the Walima foot now has about 20 px on both sides of the Urdu line; the four rosettes at 1:1 (wire,
  wire, engraved sheet, cut-back sheet; each card's smith's break where `BD.BREAK` puts it). New fault: on the Mehndi
  the م's tail and its zer hang below the Nastaliq line box and came 9 px from the d of "daughter".
- **Round 3:** the Mehndi's Urdu given 16 px more under it, then drawn 14 px up into the title's line, so it belongs to
  MEHNDI (about 50 px under the capitals) and its zer is 35 px clear of the line below. All five rendered: 0 problems,
  22 warnings. Crops: frame corners at 1:1 (brass, copper, silver on the patina: chamfer nodes, vine, rules clean), the
  Dholki's phone render at 2:1 (the 14 px italic reads), the Walima at full size.
- **Round 4 (final):** checking P11, the poster titles at 100 px stood at 2.5:1 against the 40 px details. A poster's
  hero is one word, so the title can carry 120 px where the names cannot (on the formal cards "Adnan with Areeba" is
  743 px at 100 and would not fit the 778 px column at 120): `.cap` now sets 120 px, so the poster cards run 120 / 52 /
  40 (3:1) and the formal cards 100 / 52 / 40, three sizes on every card. Titles measure MANJHA 563, MEHNDI 546, DHOLKI
  506 px. Blocks re-centred (first line y 645.8 on the Manjha and Dholki; y 613.6 on the Mehndi, its gaps 66 px and
  26 px under the Urdu). Crops of the three title blocks at 1:1: "Please join us" 29 px over the capitals, the J's tail
  9 px over "of our daughter" (it reads as a J, not a collision), the Mehndi's zer 26 px clear. Greyscale copies of all
  five read; the five `.art.png` are complete pieces (the rosette over an empty, ruled cartouche).
  **Final render of all five: 0 problems, 22 warnings**, all "text boxes overlap": the check measures each font's
  content area (Amiri about 70 px on a 48 px pitch, Noto Nastaliq Urdu 130 px on its 114 px line), and no glyphs touch
  in any crop. QA contrast against the art, worst pixel: Manjha brass 6.0, ink 11.3; Mehndi silver 6.5, ink 8.5;
  Dholki 11.0; Walima silver 8.0, ink 11.0.

## 7. Film (contact sheet)

`make-film.cjs … --contact-only` with all five cards and the slate's order (Dholki, Manjha, Mehndi, Nikah, Walima):
63 s, 21 bars at 84 bpm (hijaz-qanun in D), holds 6 s on each function card and 8 s on the Nikah, **no warnings**.
Frame 0 is the Nikah poster ("Areeba with Adnan", "Insha’Allah / Saturday, 18 December 2027"). Each function scene
opens on its art alone (the layers carry no text: the rosette and cartouche, then the words), then the invitation line
(group 2), then the title, the Urdu subtitle, the connective and Areeba (group 3; the title and the name ink in left to
right, the Urdu fades up whole), then the details (group 4). The Walima: Bismillah, then دعوتِ ولیمہ, hosts and
invitation, then the names, then the date, the two time lines and the venue. One transition type (the pointed arch),
nothing cut off or doubled, the close holds the poster. Every scene reads for at least 5 s fully set. The film block
in `design.json` is unchanged from stage 1 (particles none, parallax 0, vignette 0, shimmer 0, no beds); the
construction layer's fade is the engine work the slate gives to the central pass.

## 8. Self-review against brief §2 (the four function cards and the suite)

Measured on the final renders (1/4 scale, pixels within ΔRGB 22 of the ground): Manjha 90.6%, Mehndi 90.1%, Dholki
90.4%, Walima 88.5% calm ground (the Nikah 88.1% by the same measure).

**2.1 Does it look AI-made? (A1–A25)**

- A1 One-hue ramp: **pass.** Each card is one flat ground plus a flat metal and a flat ink from different families:
  gunmetal + brass + cream; green patina + silver + bone; warm black + copper + warm bone; gunmetal + silver + white.
- A2 Light: **pass.** No glow, halo, sparkle or vignette. A3 Gradient metal: **pass.** Brass #c9a45c, silver #c9ccd1 and
  copper #b87333 are flat with grain and the 0.5 px plate offset; the copper sheet's straps are engraved channels, not
  shading. A4 Known palettes: **pass.** The Manjha's turmeric is told in brass wire on gunmetal, not the AI haldi wash;
  no pure black ground.
- A5 Near-repeats, A6 Broken geometry, A7 Mush, A8 Inconsistent hand: **pass,** inherited unchanged from stage 1's
  `BD` (one computed rosette, exact mirror vine, one stroke family); checked again at 1:1 on all four techniques.
- A9 Structural nonsense: **pass.** A10 Motif soup: **pass** (rosette, vine, cartouche; no props in the text zone).
- A11 Figures: **pass.** None, and no hennaed hands on the Mehndi. A12 Mash-up: **pass** (Deccani Bidri throughout; the
  Bismillah typed, on the formal cards only). A13 Western stand-ins: **pass.** A14 Pseudo-text: **pass** (every word
  live; no calligraphy as ornament).
- A15 Background blank: **pass.** The poster cards are type-led with a 120 px title; the art alone is a star over a
  ruled box, sparse by design for the website's own text.
- A16 Wrong facts: **pass.** Weekdays computed (14 December 2027 Tuesday, 15 Wednesday, 16 Thursday, 19 Sunday); every
  fact and the Walima's script lines verbatim from the slate.
- A17 Boilerplate: **pass.** One plain invitation sentence per poster ("Please join us for the Manjha of our daughter
  Areeba"), no slogans, no exclamation marks. A18 Template furniture: **pass.** A19 Type effects: **pass** (tracked
  capitals at .1em are real Marcellus capitals, not squeezed or faux). A20 Type sprawl: **pass** (three families; three
  sizes on every card: 120/52/40 on the posters, 100/52/40 on the Walima).
- A21–A23: **pass** (no raster art, one seeded ground grain, no mock-up).
- A24 One image, many functions: **pass.** Each function changes one deliberate variable that reads at phone size:
  brass wire (Manjha), the green patina ground with رسمِ حنا (Mehndi), a copper sheet on warm black with ink type
  (Dholki), the silver negative in the formal register (Walima). The three posters share a block on purpose; their
  words differ where the occasions differ ("for the" / "at a", "of our daughter" / "for our daughter", each its own
  note).
- A25 Film tells: **pass** on the contact sheet (Arabic and Urdu fade up whole, one transition type, held end frame);
  the music is generated centrally.

**2.2 Premium craft (P1–P25)**

- P1 One idea: **pass** (one inlaid object per card). P4 Honest grounds: **pass.** P5 Construction: **pass.** P6 One
  hand: **pass** (stage 1's stroke family on every card; no new ornament added). P7 Imperfection: **pass** (one break per
  card, seeded, identical every render). P8 Named tradition: **pass** (Bidri wire, sheet and teh-nishan work).
- P2 Empty paper: **pass** on the posters (about 90% calm; the text zone set to the cartouche interior, 72 × 50%);
  **partial** on the Walima, as on the Nikah (72 × 46%, the Bismillah and star above y 584 by the slate).
- P3 Flat-ink economy: **partial,** as stage 1 found: three or four flat colours per card, but the ground is about 90%
  of the card (the target is 50–77%), which fine inlay on a dark ground gives; no hot accent.
- P9 Museum art: **not applicable.** P10 Restrained metal: **partial, by the slate** (the metal is the art, as in Bidri).
- P11 Hierarchy: **pass on the three posters** after round 4 (120 : 40 = 3:1, three sizes, built from size, case and
  space); **fail (slate-level) on the Walima**, as on the Nikah (100 : 40, the names line already 743 px of 778).
- P12 Typographic detail: **pass** (lining figures, real apostrophes in ladies’ and Insha’Allah, Amiri's italic
  ampersand, italic connectives "of our daughter", "with"). P13 Date as one unit: **pass** (Amiri Bold, spelled out).
- P14 Scripts (must): **pass.** رسمِ حنا, دعوتِ ولیمہ and بوقت آٹھ بجے شب in Noto Nastaliq Urdu (lang ur, dir rtl, lh 2.2,
  never tracked); the Bismillah in Amiri (lang ar, lh 2.0); shaping checked at 200%.
- P15 Bilingual balance: **pass.** The Mehndi's Urdu line in the title's silver at 52 px; on the Walima the Urdu title
  in silver and the Urdu time in the ink at 52 px beside its Latin twin at 40 px.
- P16 Air around the names: **partial.** On the posters the hero is the title (29–46 px of clear space over and under
  its capitals); Areeba closes the invitation sentence, 17 px under "of our daughter" (ink to ink) and 84 px clear
  under her line. On the Walima the names have 48 px between line boxes, about half a name-height, as the slate’s
  twelve lines allow. Outer margins pass on every card (text at least 144 px from every edge).
- P17 Cultural precision (must): **pass.** The Bismillah only on the formal Walima, as on the Nikah; Janab and Mohtarma
  as the one honorific system; Manjha, Mehndi, Dholki and Dawat-e-Walima as the slate spells them; Insha’Allah above the
  Walima's date (it ends at y 1254, above 1300).
- P18 Specificity: **pass** (the Hussaini residence in Banjara Hills; Bidri's own techniques).
- P19 Practical completeness: **pass** (weekday, prayer-relative times, venue and locality, one note per evening);
  the Walima prints "Zafraan Gardens, Hyderabad" and leaves Shaikpet to the WhatsApp message (12 lines).
- P20 Suite logic: **pass** (one grid, one cartouche, one date block, one type system; each card changes its metal,
  ground or technique; each works alone).
- P21 Phone legibility (must): **pass** (details at 40 px; worst-pixel contrast 6.0:1 and up; greyscale reads).
- P22 Text-free art: **pass.** P23 Canva-safe: **pass** (live text with data-role, three families, tracking .1em on
  the titles only). P24 Print-ready: **partial,** as stage 1 found (metal and channels share a layer).
- P25 First and last frame: **pass.**

**The suite as a whole.** One hand: the same rosette, cartouche, vine and stroke family on all five, and one type
system whose only extra size (120) belongs to the poster register. Rhythm: formal, three posters, formal; in the film
the order is the community's (Dholki, Manjha, Mehndi, Nikah, Walima), so the posters come first and the two formal
cards close the week. Each function's mood: the Manjha warm and homely in brass; the Mehndi the only coloured ground,
lush but sober; the Dholki the warmest and most solid star; the Walima the brightest object, a silver plaque on the
lightest gunmetal, with the most generous spacing. Repetition: the residence lines repeat on three cards because all
three evenings are at the Hussaini home; the block shape repeats by design; nothing else (ornament count, title words,
notes, colours) repeats enough to read as a template.

## 9. Handover (stage 2)

- **Files:** `haldi.html` (Manjha), `mehendi.html` (Mehndi), `sangeet.html` (Dholki), `reception.html` (Dawat-e-Walima),
  `design.json` (the four `cards` entries with site blocks), `assets/bidri.css` (`.cap`: the poster title at 120 px,
  tracked .1em and padded to centre; `.ur.dt`: an Urdu detail line in the ink). `assets/bidri.js` and `wedding.html`
  are unchanged.
- **Poster layout rule:** one centred block 8 px above the inner box's centre (y 1047): invitation line (group 2), title
  (120 px, group 3), [Urdu subtitle], connective and Areeba (group 3), then date and time, residence and locality, and
  the note (group 4), group gaps 84 px (66 px on the Mehndi, which carries the Urdu line).
- **Final check:** 0 problems; 22 warnings, all overlap warnings from font content areas, with no glyphs touching.
  Film contact sheet: no warnings.
- **Finisher, round 1 (see `S05-fixes.md`):** the no-black alternates are `wedding-patina.html` ("Bidri Inlay · Nikah
  (patina)") and `reception-patina.html` ("Bidri Inlay · Dawat-e-Walima (patina)"), rendered in `out/`. Import them to
  Canva beside the Nikah and the Walima (and list them in `canva.json`); they stay out of `design.json` `cards`. The
  foil plate is every `*-metal` group (`fr-`, `st-`, `dv0-`); the `*-channels` groups are never foiled.

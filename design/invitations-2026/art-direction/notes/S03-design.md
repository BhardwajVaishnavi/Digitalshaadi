# S03 Lal Mejhe: designer's notes (stage 1: the system and the wedding card)

## 1. Plan (written before building)

The brief is the S03 entry in `slate.json` and its section in `SLATE.md`. The facts and the Bengali
lines are used verbatim. The weekdays were checked: Wed 10, Thu 11, Fri 12 and Sun 14 February 2027
are all correct. The invocation is typed as in the slate, with য + nukta (U+09AF U+09BC) and the
visarga U+0983. Measurements below come from a Chromium probe of the three fonts at the sizes used.

### 1.1 Grid and margins (px at 1080×1920)

- **Columns.** 12 columns of 78 px between 72 px side margins. Column lines sit at x 72, 150, 228,
  306, 384, 462, 540, 618, 696, 774, 852, 930 and 1008.
- **The alpana band.** The drawing enters from the top edge and runs down the left side inside
  columns 1–2 and the outer margin (x 0–228). Above the text it stays above y 175, and it reaches the
  inner side only where the text lines are short.
- **The text axis.** The text is centred in the bare floor, so the axis is x 618, the centre of
  x 228–1008 (`.tx{left:156px; right:0}`). The widest line (the invite line, 635 px) runs from x 300
  to 936. That leaves at least 72 px to the alpana band and keeps the line inside the right margin.
- **The skirting.** A black-oxide band 64 px tall at the foot (y 1856–1920), with a 2 px
  rice-paste fillet above it (y 1854–1856). It runs full width on every card.
- **Bare floor.** At least 60% of the card carries no drawing. The text column lies on bare floor.
- **Vertical rhythm on the wedding card.** All positions are measured on the render (ink, not boxes).
  The invocation's ink starts near y 196. Groups are set apart by 36–56 px of clear ink. The names
  block runs as Srijita, the prajapati (210 px), then Anirban. Its content boxes start at y 600 or
  below, and the date's box ends by y 1300 (the film's poster band). The time and the venue follow
  at a steady baseline step.

### 1.2 Stroke family (one hand for all five cards)

Every alpana mark is one filled SVG path built round a centreline by `LM.stroke`. A stroke has:

- a seeded width of 9–14 px that wanders slowly along its length;
- a tapered entry of 30 px (seeded 26–34) that starts at a fine point;
- a pooled dot at the lift, 1.4× the stroke width, which the outline flares into, with a seeded
  sideways drift of ±1.5 px at the lift.

The paste is #f7efe2 at 92% fill-opacity per path, so a stroke that starts on another shows a denser
overlap blob, as wet paste does. Branches meet a parent stroke at an angle and start 1–2 px inside it,
never on a tangent. A grit filter adds 2–3% granular texture inside the paste. The `ink` filter is
never used: the floor, the skirting and the fillet are crisp.

Widths by job, all inside the 9–14 px band:

| Job | Width |
|---|---|
| Creeper stem | 12–14 px |
| Paddy-ear stalk | 10–12 px |
| Grain dab (a short stroke whose pool is the grain) | 9–11 px |
| Prajapati wings and body | 11–13 px |
| Antennae and wing fillings | 9–10 px |

The only other lines are the 2 px fillet and the 64 px skirting band. The ornament has no rules and
no dividers.

### 1.3 Motif vocabulary and the shared script

`assets/lalmejhe.js` (namespace `LM`, needs `studio/lib/craft.js`; every random choice goes through
`Craft.rng`, seed 23 by default):

- `LM.GRID`, `LM.TYPE`, `LM.PAL`: the numbers above, the type ladder and the per-function colours,
  so every card reads them from one place.
- `LM.floor({ground, seed, veins})`: the `#bg` layer content. It holds the flat oxide, 3.5% grain
  clipped to the floor and faint trowel arcs at 2%. `veins` adds marble veins, for the Bou Bhaat only.
  It also draws the black-oxide skirting and the fillet.
- `LM.stroke(points, opts)`: the finger stroke (above). `LM.spline(points)` and `LM.bezier(...)`
  build the centrelines.
- `LM.drawing({seed})`: collects strokes in drawing order. Its `svg()` writes one `<path>` per stroke
  with `data-step="1"`, `"2"`, … for the film's draw-on.
- Motifs, each drawn as strokes into a drawing:
  - `LM.paddyEar` (a stalk with grain dabs on alternate sides);
  - `LM.tendril` (a creeper curl);
  - `LM.creeper` (a stem in re-dipped segments, with ears and tendrils);
  - `LM.conch` (a spiral shell);
  - `LM.fish`;
  - `LM.betelLeaf`;
  - `LM.prajapati({fill})`, the butterfly, with `fill` set to `'paddy'` (wedding), `'fishBetel'`
    (haldi), `'creeper'` (mehendi), `'conch'` (sangeet), `'fishPair'` (reception), or a function.
- **The prajapati.** It is 300 px across and 210 px tall on every card, constructed on a polar grid
  (rings at r 52, 104 and 150; spokes every 15°). The wings, body and antennae are mirrored exactly.
  Only each stroke's seeded taper, width wander, pool and lift differ from left to right, as they do
  on a real floor. It is drawn stroke by stroke in this order: the body (drawn tail to head, its pool
  is the head), then the two antennae (their pools are the clubs), then each pair of wings, left then
  right, then the fillings.
- **Wedding motifs**: three types. The creeper and its curls, paddy ears, and the prajapati with
  paddy-loop wings.

### 1.4 Type scale (one ladder: 130 / 100 / 44 / 40 px)

| Role | Face | Size | Line-height | Tracking |
|---|---|---|---|---|
| Names (Srijita, Anirban) | Fraunces, the 144pt Soft cut, Light 300 (opsz 144, SOFT 50, WONK 1) | 130 px | 1.0 | 0 |
| শুভ বিবাহ (title) | Galada | 100 px | 1.6 | 0 |
| Invocation | Tiro Bangla, `lang="bn"` | 44 px | 1.6 | 0 |
| Date | Fraunces, the 144pt Soft cut, Regular | 44 px | 1.2 | 0 |
| Hosts, invite and parents | Fraunces, the 9pt Soft cut, Italic (opsz 9, SOFT 50, WONK 1) | 40 px | 1.2 | 0 |
| Time and venue | Fraunces, the 9pt Soft cut, Regular | 40 px | 1.2 | 0 |

- The axis values are exactly the static cuts'. Fraunces's STAT marks Wonky (WONK 1) and Regular as
  elidable, so "Fraunces 144pt Soft" is opsz 144, SOFT 50, WONK 1. The CSS sets
  `font-variation-settings` and `font-optical-sizing:none`.
- The names may use the Light weight of the same static family. If Regular reads better on the
  render, Regular it is (decided by eye, recorded below).
- Fraunces's default figures are lining: the digits measure 0–1430 units on a 1400 cap height.
  `lining-nums` is set on the date and the time anyway.
- There are no small caps, no script face, no tracking anywhere, and three families (Fraunces,
  Galada, Tiro Bangla).

### 1.5 Colour per function (from the slate)

| Card | Ground | Type | Alpana | Accent |
|---|---|---|---|---|
| Wedding | red oxide #8b2a1e | rice paste #f7efe2 (7.5:1) | #f7efe2 at 92% | none on the card (the site's `soft` may use pale gold #f0cf7a) |
| Gaye Holud | yellow oxide #d29a38 | betel green #1f3a22 (5.0:1) | rice paste | red-oxide #8b2a1e fish, betel-leaf #3d6b35 leaves; 12% or more of pixels outside hue 20–60° |
| Mehendi | green #34523c | #f5eedf | rice paste | pale gold #f0cf7a for display words |
| Sangeet Sondhya | green-black #1d2b25, never black | #efe7d7 | pale gold #d9b866 conch spirals | |
| Bou Bhaat | white marble #f1eee8 with veins | #3a1512 (14:1) | alta red #a3271c | |

Every card has the skirting in black oxide #1d1b19 and the fillet in its own paste colour.

### 1.6 How the four function cards vary the system (for stage 2)

Each card changes one thing and keeps the rest. The grid, the axis, the stroke family, the
prajapati's size and construction, the type ladder and the skirting stay the same. The poster order
is: headline at 130 px, Srijita at 100 px, date, time, place, one note.

- **Gaye Holud**: a yellow floor and quick paddy strokes (short ears, no creeper). The butterfly's
  wings hold red-oxide fish and two betel leaves. গায়ে হলুদ is set in Galada.
- **Mehendi**: a green floor and one creeper winding in from a corner. The wings hold creeper curls.
- **Sangeet Sondhya**: a green-black floor with pale-gold conch spirals. The title is set on two
  lines ("Sangeet" over "Sondhya"), with the Tagore line in Tiro Bangla.
- **Bou Bhaat**: a white marble floor with veins, alta-red alpana and a fish pair in the wings. It is
  in the Ghosh family's voice and ends with the courtesy line.

### 1.7 The film block (from the slate)

The film block is `khamaj-bansuri` in G, seed 23. It uses the `mandala` transition (arch null) and no
particles on any scene. It sets parallax 0, vignette 0, shimmer 0, grain 0.035, `gold` #f7efe2 (the
rosette wipe is ruled in rice paste) and `paper` #8b2a1e. The order is mehendi, sangeet, haldi,
wedding, reception: the family's dates, with the Gaye Holud on the wedding morning.

The engine hook is the layer `alpana`: one inline `<svg class="layer" id="alpana">` whose strokes are
separate `<path>`s with `data-step` in drawing order. The prajapati between the names is the
`connector` text role, for two reasons:

- The slate calls it the connector, and the poster shows it from frame 0.
- The website's text-free art must leave the names' zone clear.

Its strokes carry their own `data-step` too, in case the central draw-on wants them.

### 1.8 Risks I will watch

1. **Strokes that read as a font outline.** Keep the width wander, the taper and the pool on every
   stroke, and check a 300% crop.
2. **Over-drawing.** At least 60% of the floor stays bare, with at most three motif types.
3. **Galada at small sizes.** Never below 100 px, and only for the three headlines.
4. **Bengali shaping.** Check ওঁ, the ra-phala in প্র, য়ে (nukta) and the visarga in নমঃ at 300%, and
   the ু under শ in শুভ.
5. **The names block.** Twelve lines and a 210 px butterfly must fit with names and date inside
   y 600–1300. The j of Srijita falls near the antennae, and the b of Anirban near the tail. Measure
   the ink, and keep 15 px or more between ink and butterfly.
6. **The wonky n in Anirban** (the 144pt cut's leaning n). Look at it at 300% and record the decision.
7. **The 144pt cut's hairlines at 44 px** (the date) on the phone render.
8. **The mirrored butterfly (A5).** The geometry is exact. Keep the stroke-by-stroke variation inside
   the band, so it reads as a hand, not as drift.
9. **Trowel arcs and grit** must stay felt, not seen: no sheen and no glow (A2, A22).
10. **The site and Canva.** The text-free art needs a clear zone, set as `textZone`. Use 40 px
    details and no small low-contrast lines.
11. **The film.** Names and date must be on frame 0. The prajapati shows from frame 0 as the
    connector. The groups arrive in reading order: শুভ বিবাহ is group 1 with the invocation, because it
    sits between the invocation and the hosts.

## 2. Render rounds

Every round ran `node tools/render-design.cjs designs/03-lal-mejhe --only wedding --no-pdf`. I then looked at:

- the full card;
- the phone render;
- the text-free art;
- a greyscale copy;
- crops at 2:1 or 3:1 of the ornament, the names, the small lines and the Bengali.

Every round ended with 0 problems and 0 warnings in `out/check.json`.

1. **Round 1, the first full card.**
   - **The butterfly.** The fore- and hindwings overlapped, the wing fillings touched the outlines and the knobs read
     as busy. I rebuilt it on the polar grid: the wing roots now run into the body, the hindwing's inner edge moved
     out, and the hindwing loop became one teardrop grain.
   - **Stroke entries.** They came to needle points and read as a brush. A 30% nib now starts the taper, because a
     finger lands on a pad, not a point.
   - **Grain dabs.** They read as lollipops. They now have a teardrop profile (`tear`), whose pool is the grain.
   - **Even strokes.** They read as a font outline. They now have a slow width wander, a little swelling in the bends,
     and edge noise clamped inside 9–14 px.
2. **Round 2.**
   - The top paddy ear pointed into the invocation. It now leaves the stem at −28° with a 70° droop.
   - Ears drooping parallel to the stem cluttered the band, and the curls touched the card edge. Now the ears rise on
     the inner side and arch over (140° off the stem), and the curls are smaller and sit on the outer side.
3. **Round 3 (A5, P7).**
   - Each mirrored pair in the butterfly shares one width (`widthSeed`). Left and right now differ only in taper, pool
     and lift.
   - Grain lengths are fixed, and only widths come from the rng. The measured body widths are 8.9–14.1 px.
   - The ears and curls were varied by hand: length 146–168 px, droop 58–70°, curl radius 44–50 px.
   - The two ears on the floor run arched back onto the stem. They are now set at −72° and −68°.
4. **Round 4, the type.**
   - The date sat too close to the parents, and the butterfly sat nearer Anirban. The tops were reset: Srijita 600,
     butterfly 750, Anirban 966, parents 1098, date 1226, time 1287, venue 1335.
   - Ink measurements: 15.8 px from Srijita's descender to the antennae, 23.5 px from the tail to Anirban, 35–45 px
     between groups and 8–18 px inside a group.
5. **Round 5, the floor.** A ±4% mottle showed in the greyscale copy and is not in the slate, so I turned it off. The
   floor is now flat oxide with only the 3.5% grain and the 2% trowel arcs.
6. **Round 6, the trowel arcs.** Nine long arcs read as rings in a contrast-stretched copy. They are now seven fans of
   four short overlapping sweeps, the way a mason polishes from where he kneels. They sit under one 2% group opacity,
   so nothing exceeds 2%, and are blurred 10 px. At 1:1 they are felt, not seen; at 4× contrast they read as trowel
   passes. The film contact sheet was re-run after this round.

Decisions:

- **Names in Regular 400, not the Light 300 in table 1.4.** The slate measured "Anirban" at 410 px in Regular, and the
  render matches. Light's hairlines thin out on the phone.
- **WONK 1 stays.** The 144pt Soft cut's leaning n reads at 300% as the cut's own character, and it is the static cut
  the slate names.
- **The date** keeps its 144pt hairlines on the phone render at 44 px, with contrast 7.4:1.
- **The date's box ends at y 1279, not near the slate's 1235.** The slate's 8 px between groups ran the groups
  together. I used 35–45 px of clear ink, which lands between the slate's tight setting (1235) and its usual one
  (1310).
- **Final numbers.**
  - Colour shares: ground 88.4%, paste and type 4.8%, skirting 3.3% and anti-aliased edges 3.5%. Type plus butterfly
    cover 4.9%.
  - Contrast is 7.2–7.4:1 on every line, 6.8:1 at the worst pixel.
  - The butterfly's ink is 301 × 210 px. Mirrored onto itself it gives an IoU of 94.1%, and 99.9% of its ink lies
    within 1 px of the mirror.

## 3. Film (contact sheet only)

- **The order problem.** `make-film.cjs` stops with `ERR_FILE_NOT_FOUND …/mehendi.html`, because `film.order` lists
  five cards and stage 1 has one.
  - The repository's design.json keeps the slate's order.
  - The contact sheet was made from a scratch mirror: the same design.json with `film.order: ["wedding"]`, with
    wedding.html and assets/ symlinked.
  - The failed run left an empty `films/03-lal-mejhe/cards/mehendi`, which I removed.
- **Final run, after round 6.**
  - `warnings: []`, 33 s at 72 bpm.
  - Timeline: open 3 bars, wedding 4, close 2.
  - Layers: `bg` and `alpana`, plus 11 text layers.
- **What the sheet shows.**
  - Frame 0 is the finished poster: Srijita, the butterfly, Anirban and the date on the floor with the line.
  - Over 1–4 s the groups arrive in reading order: 1 (invocation and শুভ বিবাহ), 2 (hosts and invite), 3 (the names
    block), 4 (details).
  - The card scene opens on the art alone at 10–11 s, then the groups arrive again.
  - At 25 s the close ink-reveals the names. The date is in by 26 s and held to 33 s.
  - Nothing is doubled or cut off, and no text sits on the line. The Bengali arrives as whole words.
- **Hooks for the central render.**
  - The layer `alpana` holds one `<path data-step>` per stroke, in drawing order. Each stem stroke is followed by its
    ears and curls, and the finger re-dips at 560, 1060, 1560 and 2080 px along the stem.
  - The butterfly's strokes have their own `data-step` inside the connector's SVG.
  - make-film turns `arch: null` into 'pointed'. That is harmless with the mandala transition.

## 4. Self-review (brief §2)

Looked at: the full render, the phone render, `wedding.art.png`, a greyscale copy, crops at 200–300%, and the contact
sheet.

### A1–A25 (a yes is a must-fix): all pass

- **A1 pass.** One flat ground (#8b2a1e) and two unrelated flat inks (rice paste #f7efe2, black oxide #1d1b19). At full
  size, 96.5% of pixels are one of these three colours.
  - The 64×64 k-means puts its five other clusters between ground and paste. That is the downsample mixing thin lines
    into the floor, not a painted ramp.
- **A2 pass.** No bloom, glow, vignette or flare. The trowel arcs are 2% and blurred; at 4× they read as polish
  sweeps, not light.
- **A3 pass.** No metal.
- **A4 pass.** Red oxide, rice paste and black oxide. None is a known AI palette, and none is pure white or pure black.
- **A5 pass.** The butterfly's geometry is mirrored exactly: IoU 94.1%, 99.9% of the ink within 1 px. Paired strokes
  share one width. Only each stroke's taper, pool and lift differ, which the slate asks for.
- **A6 pass.** The pools are alpana's own mark: paste gathers where the finger lifts, 1.4× the width, at every lift
  and only there. No pattern needs to tessellate or close.
- **A7 pass.** At 300% the edges are clean, the grit stays inside the paste, and the pools resolve.
- **A8 pass.** One stroke family (9–14 px, `LM.stroke`). The swelling is slow and follows the bends, not random. The
  `ink` filter is not used.
- **A9 pass.** The line enters from the top edge, and every ear and curl grows from the stem.
- **A10 pass.** Three motif types (the creeper with its curls, paddy ears, the prajapati). The focus is the butterfly
  between the names. No props sit in the text zone.
- **A11 pass.** No figures, faces, hands or deities.
- **A12 pass.** Bengali alpana for a Bengali Hindu wedding in Kolkata.
- **A13 pass.** No Western stand-ins.
- **A14 pass.** No letter-like marks in the art. The Bengali is live text, top centre, set once.
- **A15 pass.** No arch and no four-sided frame.
- **A16 pass.** 12 February 2027 is a Friday (checked). The time reads "Lagna at 8:42 in the evening", and there is no
  numeric date.
- **A17 pass.** No boilerplate. The slate's lines are verbatim.
- **A18 pass.** No icons and no template furniture.
- **A19 pass.** Fraunces's real italic, and no effects.
- **A20 pass.** Three families and four sizes (130, 100, 44, 40). Galada is used for one headline only.
- **A21 pass.** Everything is vector, with no raster images.
- **A22 pass.** One floor grain (3.5%). The grit inside the paste is the rice paste's own texture, the same on every
  stroke and every card.
- **A23 pass.** No mock-up.
- **A24 pass for this stage.** The system lets each function change one variable: the floor, the wing filling, the
  drawing.
- **A25 pass on the contact sheet.**
  - The art is static (parallax 0), and there is one transition (mandala).
  - No petals. Text fades or ink-reveals and never types on, and the Bengali is not revealed letter by letter.
  - The film ends on a held frame. The music is judged at the central render.

### P1–P25 (a no is a should-fix; P9, P14, P17 and P21 are musts)

- **P1 pass.** One idea: one finger's rice-paste line on a red floor, with the prajapati between the names.
- **P2 pass.** 88% of the card is calm ground. The textZone is 70 × 68% (the checker measures 63 × 65%) and clear of
  the drawing.
- **P3 fail by the letter.**
  - What passes: three colours and no ramp.
  - What fails: the ground is 88%, above the 50–77% band, and there is no hot accent.
  - Kept, because the slate's concept is a bare floor (about 60% bare; by the drawing's envelope, about two thirds)
    and a card in rice paste only. A line drawing covers little area.
  - Reported as a slate issue.
- **P4 pass.** Red oxide and black oxide; nothing pure white or pure black.
- **P5 pass.** The butterfly's symmetry is exact. The one crop, at the top edge, is deliberate and appears once.
- **P6 pass.** One stroke family across the card and the suite.
- **P7 pass.** All variation comes from `Craft.rng(23)`, with no Math.random, Date or performance.now. Every render is
  identical.
- **P8 pass.** It follows alpana's grammar: single finger strokes in pituli, re-dipped, pooling at the lift. The motifs
  are paddy, creeper and prajapati.
- **P9 n/a.** No museum art.
- **P10 n/a.** No metal.
- **P11 pass.** Four sizes. Hero to body is 130:40, or 3.25:1. One serif in roman and italic, plus Galada and Tiro
  Bangla.
- **P12 pass.** Lining figures on the date and time, and Fraunces's own ampersand. Italic for the relationship lines,
  roman for the facts. The card has no quotes or ranges.
- **P13 pass.** "Friday, 12 February 2027", in one family.
- **P14 pass (must).**
  - Set in Tiro Bangla and Galada, with `lang="bn"`, line-height 1.6 and no tracking.
  - Checked at 300%: ওঁ (chandrabindu), প্র (ra-phala), য়ে (nukta), নমঃ (visarga U+0983), শু and বিবাহ.
- **P15 pass.** শুভ বিবাহ is the second-largest line, lettered in Galada.
- **P16 fail by the letter.**
  - The names are 130 px, but there is only 40 px of clear floor above Srijita and 28 px below Anirban, down to the
    parents' line.
  - The side margins pass: the text sits inside x 299–936.
  - The slate puts the names block near y 600–1235, with the 210 px butterfly between the names. A full name-height
    above and below would push the details into the floor run.
  - What I did: I opened the gaps between groups from 8 px to 35–45 px.
  - Reported as a slate issue.
- **P17 pass (must).** ওঁ প্রজাপতয়ে নমঃ appears once, top centre, in Tiro Bangla. The honorifics are Smt. and Sri
  throughout. The title is শুভ বিবাহ / Shubho Bibaho.
- **P18 pass.** A Kolkata red-oxide floor, pituli alpana and the prajapati.
- **P19 pass.**
  - The date has its weekday, the lagna takes "at", and the venue and city share one line. There are 12 lines.
  - The invite line is 35 characters, against the brief's "about 34". It is the slate's line, verbatim.
- **P20 pass by design.** `LM` holds the grid, the type ladder, the stroke family and the butterfly. Stage 2 proves it.
- **P21 pass (must).** Details are 40 px, contrast 7.2–7.4:1, and the phone and greyscale copies read.
- **P22 pass.** `art.png` is the line alone: complete and calm, with the text area clear. The butterfly travels with
  the text as the connector.
- **P23 pass.**
  - Every word is live text with a `data-role`. Three families, no tracking, no small low-contrast lines.
  - The butterfly is an inline SVG inside the connector's div. How Canva imports it is untested.
- **P24 pass.** Everything is vector; the grain and grit are SVG filters. No Canva Pro elements and no foil.
- **P25 pass.**
  - Frame 0 is the poster, and the film ends on a held frame.
  - Each motion has a cause (ink, fade), and there is one transition type.
  - The cadence is checked at the central render.

## 5. Handover (for the stage 2 designer)

1. **Files.**
   - `designs/03-lal-mejhe/assets/lalmejhe.js`: namespace `LM`, loaded after `../../studio/lib/craft.js`.
   - `wedding.html`: the reference card. Copy its head, its CSS and the shape of its script.
   - `design.json`: add one `cards` entry per function, and keep the slate's `film.order`.
2. **Layers.**
   - `#bg` (`data-depth="0"`) takes `LM.floor({ground, seed:23, fillet:paste})`.
   - `#alpana` (`data-depth="1"`) takes `<defs>${LM.defs('al',{seed:23})}</defs><g filter="url(#al-grit)">${dr.svg({fill:paste})}</g>`.
   - Then come the `.tx` divs, each with a `data-role`, and then `window.ready`.
3. **Drawing.** Start with `dr = LM.drawing({seed:23})`, then add motifs:
   - `LM.vine(dr,{points, breaks, enter, branches:[{y|s, kind:'ear'|'curl', side, deg, droop, len, r0, turn}]})`;
   - `LM.paddyEar`, `LM.tendril`;
   - `LM.conch(dr,{x,y,size,deg,flip})`, `LM.fish(dr,{x,y,len,deg,flip})`, `LM.betelLeaf(dr,{x,y,len,deg})`;
   - `dr.add(points,{job})` for anything new.

   Each stroke becomes one `<path data-step>`, in the order drawn.
4. **The butterfly.**
   - `LM.prajapatiSVG({fill, paste, prefix, seed:23, ...})` goes in the connector (300 × 210).
   - The fillings are `'paddy'`, `'fishBetel'` (with `fish`, `leaf`), `'creeper'`, `'conch'` (with `accent`) and
     `'fishPair'`.
   - On a card with one name, use `LM.prajapati(dr,{cx,cy,fill,paste})` in the alpana layer instead.
   - Give each SVG on a card its own id prefix.
5. **Colours.** `LM.PAL.<wedding|haldi|mehendi|sangeet|reception>` gives `{ground, ink, paste, accent, skirting}`. The
   reception adds `LM.floor({veins:true})` and the alta paste #a3271c.
6. **Sizes.**
   - The card is 1080 × 1920: 12 columns of 78 px with 72 px margins.
   - The text axis is x 618 (`.tx{left:156px;right:0}`).
   - The drawing keeps to x 0–228 and to the floor below the text.
   - The skirting is 64 px of #1d1b19 from y 1856, with a 2 px fillet in the card's paste.
7. **Type.** The ladder is 130 / 100 / 44 / 40.
   - Fraunces 144pt Soft (opsz 144, SOFT 50, WONK 1, weight 400) for names, English headlines and dates.
   - Fraunces 9pt Soft at 40 px for details, in italic for relationship lines.
   - Tiro Bangla at 44 px for Bengali lines.
   - Galada at 100 px, only for শুভ বিবাহ, গায়ে হলুদ and বৌভাত.
   - Bengali takes `lang="bn"` and line-height 1.6, and is never tracked.
8. **Strokes.**
   - Widths are 9–14 px, by job (`LM.STROKE.job`).
   - A 30 px entry with a 30% nib, and a pool 1.4× the width at the lift.
   - Paste at 92% per path, with the grit filter on the group. Never use the `ink` filter.
9. **Keep:**
   - the stroke family, the grid, the axis and the type ladder;
   - the skirting and fillet;
   - the butterfly's geometry and size;
   - seed 23, at most three motif types, and about 60% of the floor bare.
10. **Each card may change:**
    - the floor colour, the wing filling, and the drawing's motif and where it enters;
    - the headline;
    - the line order. Poster order is headline, Srijita, date, time, place, then one note.
11. **Watch.**
    - **Gaye Holud hue share.** The slate wants 12% of the pixels outside hue 20–60°, but type plus butterfly cover
      only about 5% of a card. Colour the floor drawing itself (red-oxide fish, green leaves) and measure the first
      render.
    - **Gaye Holud butterfly.** Rice paste on yellow oxide is only 2.2:1, so let the fish and leaves carry it.
    - **Hidden contrast.** The QA measures the connector's CSS colour, not its SVG's, so check a paste butterfly over
      green type by eye.
    - **Sangeet.** The floor is #1d2b25, never black.
12. **Film.** Until make-film skips missing cards, run `--contact-only` from a scratch mirror whose `film.order` lists
    only the cards that exist.

---

# Stage 2: the Gaye Holud, Mehendi, Sangeet Sondhya and Bou Bhaat cards

## 6. Plan for the four function cards (written before building)

Sources read for this stage: PRODUCTION.md and STUDIO.md in full; the S03 entry in `slate.json` and its SLATE.md
section; `research/brief.md` §2 (A1–A25, P1–P25), §3.0, §3.4–3.6, §3.8–3.9, §3.14, §4 and §6.3–6.5;
`culture-type.md` (Bengal invocation, Tagore line, Bengali card ending, colours, symbols); `copy-deck.json`
(HALDI, MEHENDI, SANGEET and RECEPTION blocks, invocations 8 and 44); `pin-haldi-mehendi.md` and
`pin-other-functions.md` with their reference sheets (principles only: one big word, a lot of floor, 2–4 inks,
regional specificity, a real Indic headline is an open lane); the pilot's sheet, `haldi.html` and its film block;
the header of `craft.js`; the other slate entries (nothing here borrows from them: no arch, cord, cut paper, swatch,
grid, façade or tray; S08's cut "creeper" is a paper grove, ours is a finger line).

### 6.1 What every function card keeps from the wedding card

- The floor (`LM.floor`), the 64 px black-oxide skirting and its 2 px fillet in the card's paste.
- The grid: text centred on x 618 in the bare floor; the drawing keeps to the left band (x 0–228) and to the floor
  below the text; about 60% of the floor bare; at most three motif types.
- One stroke family (`LM.stroke`, 9–14 px, 30 px entry on a 30% nib, pool 1.4×, paste at 92%, the same grit).
- The prajapati, 300 × 210, built on its polar grid and mirrored exactly. On the three poster cards it sits in the
  text column under the headline, as the `connector` between the headline and Srijita's name (the slate: "fish and
  betel leaves in the butterfly’s wings, under গায়ে হলুদ"). On the Bou Bhaat it sits between the two names, as on the
  wedding card. As a text role it stays out of the website's text-free art and arrives with the names in the film.
- The type ladder 130 / 100 / 44 / 40: headline 130 (Galada for গায়ে হলুদ and বৌভাত, Fraunces 144pt Soft for
  "Mehendi" and "Sangeet / Sondhya"); names 100 (Fraunces 144pt Soft); the date 44 (144pt Soft) and Bengali lines 44
  (Tiro Bangla, lang bn, line-height 1.6, never tracked); details 40 (Fraunces 9pt Soft, italic for the note and the
  hosts' sentence); lining figures on dates and times. Three families per card.
- Each card's alpana is one `<svg class="layer" id="alpana" data-depth="1">` whose strokes are separate
  `<path data-step>` in drawing order (the film's draw-on hook); the butterfly's strokes keep their own data-step.

### 6.2 What each card changes (one floor, one gesture, one wing filling, one headline)

| Card | Floor | Type | Display word | Alpana | Wing filling | Drawing and where it enters |
|---|---|---|---|---|---|---|
| Gaye Holud | yellow oxide #d29a38 | betel green #1f3a22 (5.0:1) | গায়ে হলুদ in red oxide #8b2a1e (3.4:1, display only) | rice paste #f7efe2 | red-oxide fish #8b2a1e, betel leaves #3d6b35 | quick paddy: separate ears, no stem: a handful laid in from the top edge and a sheaf rising from the corner by the skirting |
| Mehendi | green oxide #34523c | rice paste #f5eedf (7.5:1) | "Mehendi" in pale gold #f0cf7a (5.7:1) | #f5eedf | creeper curls | one creeper winding in from the bottom-left corner and climbing the left side, with henna-leaf pairs and curls |
| Sangeet Sondhya | green-black oxide #1d2b25 (never black) | #efe7d7 (12.0:1) | "Sangeet / Sondhya" in pale gold #d9b866 (7.7:1) | pale gold #d9b866 | pale-gold conch | conch spirals in pale gold down the left side: shells laid on the floor, the night card's drawing the barest |
| Bou Bhaat | white marble #f1eee8 with veins | #3a1512 (14.0:1) | বৌভাত in alta #a3271c (6.3:1) | alta #a3271c | a fish pair | a slow line from the top edge down the left side, with curls only, ending at the foot in a pair of fish |

Motif types per card (the prajapati with its filling counted as one): Gaye Holud 2 (paddy, prajapati), Mehendi 3
(creeper with curls, henna leaves, prajapati), Sangeet 2 (conch, prajapati), Bou Bhaat 3 (creeper line, fish,
prajapati). Shared script additions: a henna leaf (`LM.leaf`, one loop stroke whose pool closes it at the stem) and
whatever the first renders show the conch, fish and paddy need at floor scale.

### 6.3 Mood and hierarchy, card by card (top to bottom)

**Gaye Holud (haldi.html): bright and wet, the wedding morning.** The floor is fresh turmeric-coloured oxide; the
paddy is flicked on quickly (short stalks, four or five heavy grains each, more droop than the wedding's ears so it
reads as ripe paddy on a phone). Hierarchy: গায়ে হলুদ (Galada 130, red oxide) / the prajapati with two red-oxide
fish and two betel leaves / Srijita (100) / Friday, 12 February 2027 (44) / At 9 in the morning (40) / Basu Bari /
Ballygunge Place, Kolkata (40) / one note. Optional line: "Family and close friends" over "Wear yellow" (one note
of two lines: the slate's note, split because "Family and close friends · wear yellow" measures 674 px against a
636 px column). Watch: the slate's 12% of pixels outside hue 20–60° (measured on the first render), and rice paste
on yellow at 2.2:1 (ornament only; the fish and leaves carry the butterfly).

**Mehendi (mehendi.html): a relaxed afternoon.** One creeper, lazy and wide, comes in at the bottom-left corner over
the skirting and winds up the left side to a last curl near the top, with pairs of small henna leaves and open
curls; a short branch runs out along the floor under the text. Hierarchy: Mehendi (130, pale gold) / the prajapati
with creeper curls / Srijita (100) / Wednesday, 10 February 2027 (44) / From 4 in the afternoon (40) / Basu Bari /
Ballygunge Place, Kolkata (40) / one note. Optional line: "Henna for the bride and her friends" (from the slate's
note; 631 px, the bride named once, as the hero).

**Sangeet Sondhya (sangeet.html): songs inside the house, the night card.** The most contrast in the suite: a
green-black floor, pale-gold conch spirals (each conch drawn the way a finger draws it: in at the pointed canal, round
the body and into the whorl, the pool at the whorl's eye), cream type. Hierarchy: Sangeet / Sondhya (130, two lines,
pale gold) / তুমি রবে নীরবে হৃদয়ে মম (Tiro Bangla 44, subtitle) / the prajapati with pale-gold conches / Srijita
(100) / Thursday, 11 February 2027 (44) / 7 in the evening · Dinner to follow (40, 630 px, one line) / Basu Bari,
the roof / Ballygunge Place, Kolkata (40) / one note. Optional line: "Rabindrasangeet and dance" (the slate's note
without "An evening of", which "Sondhya" and the time already say).

**Bou Bhaat (reception.html): the new bride at home, the formal register again.** The inversion of the wedding card:
white marble, an alta-red line, the Ghosh family's voice, their son named first. Hierarchy: বৌভাত (Galada 130, alta)
/ Smt. Sharmila & Sri Tapas Ghosh / request the pleasure of your company / to bless the newly-weds (40 italic: one
invitation sentence) / Anirban / the prajapati with the fish pair / Srijita (100) / প্রীতিভোজ (Tiro Bangla 44) /
Sunday, 14 February 2027 (44) / 7:30 in the evening onwards / Sudhamoyee Smriti Bhavan / Behala, Kolkata (40) /
পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়। (Tiro Bangla 44, 555 px, the last line). Twelve lines, the suite's maximum.
Optional line: none beyond the courtesy line, which is the card's sign-off.

### 6.4 Positions and checks

- Names and dates inside y 600–1300 and all text inside y 144–1700 (brief 6.4); every text line at least 72 px
  from the drawing's ink; P16: on the three one-name cards Srijita gets about a name-height of floor above (to the
  butterfly) and below (to the date), which the wedding card could not have.
- site blocks: lettering serif, emphasis event, align center, backdrop none, with a textZone set to the clear floor;
  site colours at 4.5:1 or more against each floor.
- Measure on each render: ink bounds of every line, the bare-floor share, contrast, the Gaye Holud's hue share and a
  6-cluster k-means (A1), and the butterfly's mirror IoU.
- Film block: unchanged from the slate (order mehendi, sangeet, haldi, wedding, reception); with all five cards in
  place make-film runs without the scratch mirror.

## 7. Render rounds (stage 2)

Rounds 1–4 ran `tools/render-design.cjs designs/03-lal-mejhe --no-pdf`; round 5 ran it with PDFs. In each round I
looked once at `sheet.png` and `sheet-phone.png`, then at crops made with sharp from the `.full.png` renders: 1:1 and
2:1 of the ornament, the headlines, the small lines and every Bengali line, and 3:1 of the 44 px Bengali lines in
round 5. The measurements come from scratch scripts: bare-floor share, text-to-drawing clearance, hue share, a
6-cluster k-means, the largest clear zone on x 618, and mirror IoU. Before round 1, I drafted the Gaye Holud on its
own in scratch to test the quick paddy.

**Rounds 1–2: drawing and contrast.**
- QA problem on the Gaye Holud: the connector measured 3.39:1. The checker reads the connector's CSS text colour,
  not its SVG. I set `[data-role="connector"]{color:var(--ink)}`. The butterfly draws its own paste, fish and leaf
  colours, so the card looks the same.
- The paddy read as twigs, catkins or a broom on the phone sheet.
  - `LM.sweep` and `LM.paddyEar` gained a `ripe` exponent, so the stalk stands and the head bows over.
  - Each head now has eight grains packed on the last half of its stalk.
  - The handful now fans in from beyond the left edge. The sheaf crosses at a tie, with a short splay below it.
- The floor conch, the old small `LM.conch` enlarged, read as a leaf or a paisley.
  - New `LM.shankha`: one stroke runs from the canal round the body into a 1.6-turn whorl, then the underside, then
    the lip.
  - The conches are laid on their sides on the floor. The unused `LM.conch` is removed.
- The floor fish, the wing-scale `LM.fish` enlarged, read as an ichthys.
  - New `LM.machh` at floor scale: a body loop, a fan tail drawn as one loop, dorsal and belly fins, a gill and an
    eye dab.
  - `LM.fish` is back to its stage-1 form, which the wedding and the wing fillings use.
- The wing fillings `creeper` (horn-like curls) and `conch` (a gold almond) were busy at phone size.
  - `creeper` is now one open curl in each forewing and a henna leaf (`LM.leaf`) in each hindwing.
  - `conch` is now a small shankha in each forewing.
- At 2%, the trowel arcs showed as smudges on the dark floors.
  - ΔE of the arcs: wedding 1.9, Gaye Holud 1.3, Mehendi 1.6, Sangeet 2.0.
  - Set `arcs` to 0.014 on the Mehendi and 0.01 on the Sangeet.

**Round 3: 0 problems, 0 warnings, and measuring.**
- Every line was at least 72 px from the drawing's ink. The tightest was the Gaye Holud's note, at exactly 72 px to
  the sheaf heads, which reached y 1347 and squeezed the clear zone.
  - I shortened the sheaf. The clear zone is now x 265–971 and the note has 102 px.
- `measure-cards` counted the Bou Bhaat's marble veins as alpana. It now counts only saturated pixels (> 0.3), so
  only the alta line is counted.

**Round 4: 0/0, a confirmation round.**
- Bengali shaping at 2:1 on every Bengali line, the phone sheet, k-means and hue share.
- The design.json textZones were set to the measured clear zones.

**Round 5: 0/0 with PDFs, after the film and the self-review.**
- **Bou Bhaat.** Under P16 its names were tighter than its room required, and the butterfly hugged Srijita: 65 px
  above it, 21 px below.
  - Anirban, the butterfly and Srijita moved down 36 px and the details 52 px.
  - Now there is 75 px between the invitation and Anirban (was 39), 43 px each side of the butterfly, and 59 px
    under Srijita (was 43).
  - The date still ends at y 1280. The courtesy line ends at y 1515, 112 px from the line's last curl.
- **Sangeet Sondhya.** Srijita moved down 18 px and the details 22 px.
  - The name now has 91 px of floor above and 90 below (was 73 and 86): a name-height each side, as on the Gaye
    Holud and Mehendi.
- I also looked at 3:1 crops of the Bengali lines, the four `.art.png` and a greyscale copy of each card.
- Final result: 0 problems and 0 warnings on all five cards.
  - wedding.html is untouched. The script changes are new functions or options that default to stage-1 behaviour,
    and the wedding render stayed byte-identical.
- Checker text zones: Gaye Holud 33/11/49/60, Mehendi 26/11/62/57, Sangeet 26/7/62/68, Bou Bhaat 24/8/65/73.

Measured on the final renders:

| Card | Bare floor | Alpana | Ground (k-means) | Nearest drawing ink | textZone (clear) | Type / display contrast |
|---|---|---|---|---|---|---|
| Gaye Holud | 93.8% | 2.7% | #cf993b 81.0% | 102 px (note) | 25/6/64/64 | 5.0 / 3.4 |
| Mehendi | 94.1% | 2.7% | #37543e 79.8% | 108 px (title) | 30/6/55/78 | 7.5 / 5.7 |
| Sangeet Sondhya | 94.6% | 1.2% | #212e28 82.6% | 176 px (title) | 23/6/68/76 | 12.0 / 7.7 |
| Bou Bhaat | 92.8% | 2.3% | #edeae5 72.9% | 112 px (note) | 21/6/73/75 | 14.0 / 6.3 |

On the Gaye Holud, 7.8% of all pixels sit outside hue 20–60° (2.3% of the chromatic ones), against the slate's 12%.
The butterfly's mirror IoU on the rendered pixels is 0.89 on all five cards, the same as on the wedding by this
measure.

## 8. Film (contact sheet)

- **The run.** `make-film.cjs … --contact-only` now runs on the repository's design.json, with no scratch mirror.
  - 73 s at 72 bpm. Timeline: open 3 bars, mehendi 3, sangeet 3, haldi 3, wedding 4, reception 3, close 2.
  - `warnings: []` on both runs, before and after round 5.
- **Frame 0** is the wedding poster: Srijita, the butterfly, Anirban and Friday, 12 February 2027.
  - The blessing, শুভ বিবাহ, the hosts, the parents' line and the details arrive by 5 s.
- **The card scenes.** Each opens on its floor and drawing alone, then the lines arrive in data-group order, top to
  bottom within a group.
  - The three poster cards have no group 1 or 2. The headline, the butterfly and Srijita arrive first (group 3),
    then the details (group 4).
  - The Bou Bhaat runs বৌভাত (1), the Ghosh family's lines (2), Anirban, the butterfly and Srijita (3), then
    প্রীতিভোজ with the details (4).
- **Checked beyond the sheet** with full-size stills (`render.cjs --at`), because the 1 s sheet never catches a
  0.9 s transition.
  - At mid-transition (9.55, 19.55, 29.55, 39.55, 52.88 and 62.88 s), the mandala opens on the next card's floor
    and drawing only.
  - Each scene's last held frame differs from its card render only by sub-pixel anti-aliasing at the text: a mean of
    0.9–1.3 per channel, and identical in 2:1 crops.
  - Every exported text image holds only its own line: ink within x 285–951, nothing in the drawing band, and
    nothing touching the image edge.
  - The alpana layers hold no text: every scene opens text-free. Nothing is cut off or doubled.
- **Reveals.** In a card scene, each headline and name ink-reveals with one soft left-to-right wipe across the whole
  word: 0.5 s for a headline, 0.75 s for a name, the Bengali headlines included. Nothing types on letter by letter.
- **The close** ink-reveals the names and holds Srijita, the butterfly, Anirban and the date until 73 s.

## 9. Self-review (brief §2), stage 2

Looked at: the sheet and the phone sheet every round; crops at 1:1, 2:1 and 3:1; the four `.art.png`; greyscale
copies; the contact sheet; and full-size film stills.

### A1–A25 for the four function cards: all pass

- **A1 pass.**
  - Each card has one flat ground cluster (72.9–82.6%), the black-oxide skirting (#22201e, 3.1%), and its type and
    accent inks.
  - The other clusters are thin lines mixed into the floor by the downsample, not ramps.
  - The Gaye Holud's type (#1f3a22, hue 127) and headline (#8b2a1e, hue 7) sit off the floor's hue line.
- **A2 pass.** No glow and no vignette. The trowel arcs were cut back on the dark floors.
- **A3 pass.** No metal. The pale golds #f0cf7a and #d9b866 are flat inks at saturation 0.49–0.53.
- **A4 pass.**
  - On the Gaye Holud, 92% of pixels fall in the 20–60° band; the AI wash is at 95–97%. The floor is flat oxide,
    with betel-green type and red-oxide and betel-green marks.
  - No card uses a listed AI colour. The marble is #f1eee8 and the night floor #1d2b25: neither is pure white or
    pure black.
- **A5 pass.**
  - Every butterfly mirrors at 0.89 pixel IoU, the same as the wedding's.
  - The fish pair is one drawing turned and flipped about x 618 (0.87). Only stroke taper and pools differ, as the
    slate asks.
  - The ears and conches are not meant to repeat: each has its own length, bend and angle.
- **A6 pass.** The conch whorls close into their eye, and the fish's body and tail are closed loops. Nothing needs
  to tile.
- **A7 pass.** At 300% the grit stays inside the paste, the pools resolve, and the grains read as separate grains.
- **A8 pass.**
  - Every stroke job sits in the slate's 9–14 px band: stem 12–13.6, stalk 10–11.5, grain 9.2–10.6, wing 11–12.6,
    fine 9.2–10.2 px.
  - All share the same 30 px entry, pool and grit. No `ink` filter is used.
- **A9 pass.**
  - Every line starts at an edge or a tie: the handful beyond the left edge, the sheaf at its tie, the creeper at
    the bottom-left corner, the Bou Bhaat line at the top edge.
  - Conches and fish lie on the floor. Leaves, ears and curls grow from their stems.
- **A10 pass.**
  - Motif types: Gaye Holud 2 (paddy, prajapati); Mehendi 3 (creeper with curls, henna leaves, prajapati); Sangeet 2
    (conch, prajapati); Bou Bhaat 3 (the line with curls, fish, prajapati).
  - The focus is the headline and the butterfly. No props sit in the text zone.
- **A11 pass.** No figures, hands or hennaed palms.
- **A12 pass.** Bengali alpana for Bengali functions in Kolkata.
- **A13 pass.** No Western stand-ins.
- **A14 pass.** The curls and whorls are alpana spirals, not letter-like. The Tagore line is live text, set once.
- **A15 pass.** No arch and no frame.
- **A16 pass.**
  - Wednesday 10, Thursday 11, Friday 12 and Sunday 14 February 2027, each weekday computed.
  - "At 9" for the Gaye Holud ritual, "From 4" for the Mehendi, and "onwards" only on the Bou Bhaat dinner. No
    numeric dates.
- **A17 pass.** No boilerplate and no exclamation marks. "Request the pleasure of your company" is the slate's own
  line.
- **A18 pass.** No icons and no template furniture.
- **A19 pass.** Fraunces's real italic and no effects.
- **A20 pass.**
  - Families per card: Gaye Holud 2, Mehendi 1, Sangeet 2, Bou Bhaat 3. Four sizes on each (130, 100, 44, 40).
  - Galada sets one headline on the Gaye Holud and one on the Bou Bhaat: three in the suite with শুভ বিবাহ, as the
    slate says.
- **A21 pass.** Everything is vector.
- **A22 pass.**
  - One 3.5% floor grain and the same paste grit on every card.
  - The marble veins are six drawn lines (0.8–2.4 px, 25–50% opacity), on the Bou Bhaat only.
- **A23 pass.** No mock-up.
- **A24 pass.** Each function changes the floor, the gesture of the drawing, the wing filling and the headline.
- **A25 pass on the contact sheet.**
  - The art is static (parallax 0), with one transition and no particles.
  - Nothing fades to black. Words ink-reveal in one soft wipe, never letter by letter, and the film ends on a held
    frame.
  - The music is judged at the central render.

### P1–P25 for the four function cards (P9, P14, P17 and P21 are musts)

- **P1 pass.** One gesture of one hand on one floor per card, with the butterfly under the headline.
- **P2 pass.** 92.8–94.6% calm floor. The clear zones are 55–73% wide and 64–78% high.
- **P3 fail by the letter, as on the wedding.**
  - What passes: the inks are flat, with no ramp. Each card has one accent with one job: the headline (red oxide,
    pale gold, pale gold, alta). That accent also draws the card's own ornament (the Gaye Holud's fish, the conches,
    the Bou Bhaat line).
  - What fails: the ground cluster is 79.8–82.6% on the Gaye Holud, Mehendi and Sangeet (72.9% on the Bou Bhaat),
    above the 50–77% band, because the concept is a bare floor.
  - Also, the Gaye Holud has six colours counting the skirting: the slate's own palette, whose betel-leaf green
    #3d6b35 is there against the one-hue wash.
  - Reported as slate issues.
- **P4 pass.** Oxide floors and #f1eee8 marble; tinted darks only.
- **P5 pass.**
  - The butterfly's symmetry is exact by construction, and the fish pair mirrors about the text axis.
  - Each card has at most one crop by the card edge: the handful, the creeper's corner, the Bou Bhaat line. The
    Sangeet has none.
- **P6 pass.** One stroke family and one level of detail across all five cards.
- **P7 pass.** All variation comes from `Craft.rng(23)`. The wedding stayed byte-identical through the script
  changes.
- **P8 pass.**
  - It follows alpana's grammar: single re-dipped finger strokes in pituli, each with an entry and a pooled lift.
  - Paddy, creeper, shankha, fish, betel leaf and prajapati all belong to alpana's vocabulary.
- **P9 n/a.** No museum art.
- **P10 n/a.** No metal: pale gold is a flat ink.
- **P11 pass.** Four sizes (130/100/44/40); hero to body is 3.25:1. Fraunces roman and italic, plus Galada and Tiro
  Bangla where a card needs them.
- **P12 pass.**
  - Lining figures on every date and time, and Fraunces's italic ampersand.
  - A middle dot separates "7 in the evening" from "Dinner to follow". The cards have no quotes or ranges.
- **P13 pass.** Each date is one unit in one family.
- **P14 pass (must).**
  - Set in Galada and Tiro Bangla, with `lang="bn"`, line-height 1.6 and no tracking.
  - Checked at 300%: হৃ (ri-kar), য়ে (nukta), প্র, ত্র and ত্রু (ra-phala), ভো (o-kar split round ভ), দ্ব
    (ba-phala), ন্ত্র, র্জ (reph), and the danda U+0964 (not a pipe). বৌ's au-kar split was checked at 200%.
- **P15 pass.** গায়ে হলুদ and বৌভাত are the 130 px heroes. The Tagore line and প্রীতিভোজ are set at the date's
  44 px.
- **P16: pass on the three poster cards; fail by the letter on the Bou Bhaat.**
  - On the poster cards, Srijita has 90–95 px of floor above and below at 100 px.
  - On the Bou Bhaat there is 75 px above Anirban and 43 px between each name and the butterfly, which binds the
    names as on the wedding card (the slate issue reported in stage 1).
  - Text stays inside x 286–950.
- **P17 pass (must).**
  - No invocation on the function cards: the wedding carries it once.
  - Smt. and Sri throughout.
  - The community's own names: Gaye Holud, Sangeet Sondhya, Bou Bhaat with প্রীতিভোজ.
- **P18 pass.** Basu Bari (with its roof for the Sangeet), Sudhamoyee Smriti Bhavan in Behala, the oxide floors,
  Rabindrasangeet.
- **P19 pass.**
  - Weekdays and the right time words; venue and city on every card.
  - A dress code on the Gaye Holud ("Wear yellow") and "Dinner to follow" on the Sangeet.
  - The Bou Bhaat has twelve lines, the brief's maximum.
  - Four Latin lines run 35–37 characters against "about 34": the Mehendi note, the Sangeet time and the two
    invitation lines.
- **P20 pass.** One grid (axis x 618 and the left band), one type ladder, one date block, one hand. Each card works
  alone.
- **P21 pass (must).**
  - Details are 40 px. Contrast: type 5.0–14.0:1, display words 3.4–7.7:1 (large text).
  - The greyscale copies read.
- **P22 pass.** Each `.art.png` is a complete, calm floor with a clear field where the text was.
- **P23 pass.** Every word is live text with a `data-role`; at most three families; no tracking.
- **P24 pass.** Everything is vector, with no Canva Pro elements and no foil.
- **P25 pass.**
  - Frame 0 is the poster, and the film ends on a held frame.
  - There is one transition type. The music's cadence is checked at the central render.

### The suite as a whole

- **One hand.** The same paste, stroke, pool, grit, butterfly construction and type ladder on five floors. The new
  motifs (shankha, machh, ripe paddy, henna leaf) are drawn by the same `LM.stroke`, so they read as the same finger.
- **Rhythm, in the ceremonies' order** (the film's order):
  - Mehendi on 10 February: the green afternoon.
  - Sangeet on 11 February: the green-black night.
  - Gaye Holud on the morning of 12 February: yellow.
  - The wedding that evening: red.
  - Bou Bhaat on 14 February: white marble, the brightest card, last.
- **Each function's mood.**
  - Gaye Holud: bright and quick, ripe paddy flicked on.
  - Mehendi: slow and leafy, one lazy creeper.
  - Sangeet Sondhya: the night. The barest drawing, the most contrast, Tagore's line.
  - Bou Bhaat: formal again. The Ghosh family's voice, the courtesy line, and the fish for plenty.
- **Repetition.**
  - The butterfly is on all five cards. It is the slate's device, with a different filling each time.
  - The long line down the left side appears on three cards, entering differently each time: from the top with
    paddy ears, from the bottom-left corner with leaves, and from the top with curls only, ending in the fish. The
    Gaye Holud's handful and sheaf and the Sangeet's column of conches break it.
  - The three poster cards share one text block (headline / butterfly / Srijita / date / time / place / note). On
    the Gaye Holud and Mehendi its positions are identical. That is the suite's grid, but side by side it is the
    most template-like thing here.

## 10. Handover

- **The cards.**
  - haldi.html, mehendi.html, sangeet.html and reception.html, each on `assets/lalmejhe.js`.
  - The script gained `LM.shankha`, `LM.machh`, `LM.leaf`, a `ripe` option on `LM.paddyEar` and `LM.sweep`, a leaf
    kind in `LM.vine`, and new `creeper` and `conch` wing fillings. The unused small `LM.conch` is removed.
  - The wedding card is unchanged.
- **design.json.**
  - Four new cards, each with file, function, headline and a site block: serif, emphasis event, centred, no
    backdrop, the measured textZone, and inks at 4.5:1 or more.
  - The film block is unchanged from the slate.
- **Status.** The final render has 0 problems and 0 warnings on all five cards, with PDFs. The film contact sheet
  has no warnings.
- **For a reviewer.**
  - The Gaye Holud is the most left-weighted card: its lower right is bare floor by design.
  - The Sangeet's drawing is the barest by plan: three conches, the middle one the smallest.

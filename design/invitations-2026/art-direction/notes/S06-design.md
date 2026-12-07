# S06 Kanchi Korvai: design notes

Stage 1 of 2 (the system and the wedding card). Designer's plan, written before building, then the self-review
and the handover for the second designer, who builds the Mangala Snanam, Mehendi, Kutcheri and Varaverpu cards on
this system.

## 1. Plan (written before building)

### 1.1 The idea in one sentence

Every card is a piece of Kanchipuram silk laid flat: a flat silk body, a contrast border 22% of the width down the
left edge joined to the body by korvai temple teeth, its zari as two 3 px lines with irregular pick breaks, and the
text ranged left in the body like a weaver's ticket; each function changes only the colour pair, as a family's trunk of
silks does across the wedding days.

### 1.2 Grid and margins (px on the 1080 x 1920 card)

| Element | Position | Notes |
|---|---|---|
| Border field | x 0-238, full height | 22% of 1080; runs off the top and bottom edges (cloth, not a frame) |
| Zari pair | lines at x 228-231 and 235-238 | 3 px lines, 4 px apart, inside the border field at its edge, running the full height |
| Korvai gap | x 238-240 | 2 px of body colour between the border field and its teeth: the join the weave leaves |
| Korvai teeth | bases on x 240, tips at x 276 (36 px, seeded +-1 px) | border colour, pitch 48 px along y, 40 teeth over 1920 px |
| Text column | x 300-1008 (708 px), ranged left | every line starts at x 300, the Tamil and the names included (optical nudges of a few px for the big letters) |
| Right edge | nothing | the silk body runs off the card; no frame, no second border |
| Safe area | y 144-1700 | names and date inside y 600-1300 |

Vertical rhythm (baselines, wedding card; 40 px lines step 52 px):

| Line | Role, group | Baseline y |
|---|---|---|
| உ | invocation, 1 | 318 |
| Sri S. Venkatesan & Smt. V. Uma | hosts, 2 | 440 |
| request the honour of your presence / at the wedding of their daughter | invite, 2 | 492, 544 |
| Janani / & Aravind | names, 3 | 758, 901 (one name-height of air above: 104 px) |
| son of Sri R. Krishnan & / Smt. K. Kalyani | parents, 3 | about 970, 1022 |
| Friday, 5 November 2027 | date, 4 | about 1145 |
| zari rule (pair) | divider, 4 | about 1210 |
| சுப முகூர்த்தம் | subtitle, 3 (see the film) | about 1290 |
| Muhurtham 9.00 to 10.30 am | time, 4 | about 1360 |
| zari rule (pair) | divider, 4 | about 1395 |
| Thirumagal Kalyana Mandapam / Chennai | venue, address, 4 | about 1495, 1547 |

Groups are separated by 90-120 px of air; the muhurtham block keeps about 32 px inside its rules. The text block runs
from about y 292 to y 1575, so the silk keeps about 290 px above and 345 px below it.

### 1.3 Stroke family (the only lines in the suite)

- Zari: 3 px lines, always in pairs 4 px apart (a pair is 10 px), flat colour, never foil.
- Pick break: a 6 px interruption in a zari line, every 120-180 px, positions from `Craft.rng(31)` (each line of a pair
  breaks on its own, as each thread was changed on its own).
- Korvai gap: 2 px of body colour (the only line under 3 px, and it is inside the ornament, so brief 6.4 allows it).
- Korvai teeth: 36 px deep, 48 px pitch, straight-sided, with a 2 px flat tip; depth +-1 px from a seeded rng (the
  weaver counts each tooth by hand), never the ink filter, no misregistration (this is cloth, not print).
- Muhurtham block rules: the same zari pair laid horizontally, 708 px (the column), as `divider` text elements so the
  website's text-free art stays clear and the film draws them outward.
- Nothing else: no frames, no corner pieces, no outlines.

### 1.4 Motif vocabulary and the shared script

Vocabulary: the silk body, the border field, the korvai teeth, the paired zari and the colour pair. No lamps,
gopurams, kolam, mango buttas, deities or museum art.

`assets/korvai.js` (needs `studio/lib/craft.js`), deterministic, one hand for all five cards:

- `KK.G`: the geometry above (border, gap, teeth, zari, column), shared constants.
- `KK.LW`: the stroke family (zari 3, zariGap 4, korvaiGap 2, pick 6).
- `KK.PAL[colourway]`: the colour pair, ink, zari colour and foil stops of each card (wedding, haldi, mehendi,
  sangeet, reception).
- `KK.silk(c)`: the body layer (flat silk colour).
- `KK.korvai(c, {seed})`: the border layer (field, zari pair with pick breaks, 2 px gap, teeth).
- `KK.sheen(c)`: the 3% sheen band, one soft diagonal band of light across the whole cloth (no warp grid).
- `KK.rule(c, {w, seed})`: a horizontal zari pair as inline SVG, for a `divider`.
- `KK.dress(colourway)`: fills `#silk`, `#korvai`, `#sheen` and every `.tx[data-role=divider]`, sets the card's CSS
  colour variables, and returns the promise for `window.ready`.

`assets/korvai.css`: the type system as classes (the same on every card), colours as CSS variables that
`KK.dress` sets per colourway; the foil class for the wedding names.

### 1.5 Type scale (one ladder for the suite: 130 / 64 / 48 / 40)

| Role | Family | Size | Line-height | Tracking |
|---|---|---|---|---|
| Names (wedding), function titles | Bodoni Moda SemiBold (600), default instance, no variation settings | 130 px | 1.1 (143 px) | 0 |
| Varaverpu title வரவேற்பு | Tiro Tamil, `lang="ta"` | 130 px | 1.65 | 0 (never) |
| Janani on function cards | Bodoni Moda SemiBold | 64 px | 1.2 | 0 |
| உ and சுப முகூர்த்தம் | Tiro Tamil, `lang="ta"` | 48 px | 1.65 | 0 (never) |
| Date | Bodoni Moda SemiBold | 40 px | 1.3 | 0 |
| Hosts, invitation, parentage, notes (people and words) | Tiro Tamil italic | 40 px | 1.3 | 0 |
| Time, venue, city (facts) | Tiro Tamil roman, `lining-nums` | 40 px | 1.3 | 0 |

Two families per card. No small caps and no capitals lines, so nothing is tracked. Lining figures everywhere
(Bodoni's are lining by default; Tiro Tamil takes `font-variant-numeric: lining-nums`). The wedding uses three sizes
(130, 48, 40); function cards use 130, 64 and 40 (and 48 only if they carry a Tamil line the slate gives).

### 1.6 Colour by function (from the slate)

| Card | Body | Border | Ink | Zari lines | Notes |
|---|---|---|---|---|---|
| Muhurtham (wedding) | arakku #7a1b25 | parrot green #3f8f4a | cream #f6ebd5 (8.8:1) | #d1aa55 | names in foil on #d1aa55 (4.8:1); zari on green is 1.83:1, so the inner zari line sits against the red gap |
| Mangala Snanam (haldi) | mustard #dca52b | arakku #7a1b25 | #3e0c12 (7.5:1) | #d1aa55 on the arakku border (4.8:1) | gold must stay off the mustard body (1.01:1): the block rules, if any, in the ink |
| Mehendi | bottle green #225428 | rani #c2185b | #f4ead3 (7.4:1) | #d1aa55 (2.7:1 on rani, 4.05:1 on the body) | rani is border only, never text |
| Kutcheri (sangeet) | peacock #0f4c52 | vadamalli #5a2350 | #f1e8d4 (7.9:1) | #d1aa55 (5.4:1 on vadamalli) | the programme block takes the zari rules |
| Varaverpu (reception) | vadamalli #5a2350 | mambazham #d6a73c | #f5ead6 (9.8:1) | the pair in the body colour #5a2350 (5.4:1 on mambazham) | the border is itself zari-coloured (#d1aa55 on it is 1.01:1) |

Foil (wedding names only): a narrow flat swing around #d1aa55 at 35 degrees with a fine grain of holes, never a shine.
Each card holds a body at 60-75% of the area, one border colour at about 25%, the zari and the ink.

### 1.7 How the four function cards vary the system

Same: the border geometry, the teeth, the zari pair and its seeds, the x 300 column, the type ladder and classes, the
italic-for-people and roman-for-facts rule, one block of zari rules at most per card, no foil.
Changes: the colour pair (above), the hero (the function title at 130 px), Janani's name at 64 px, the wording, and
the poster order of brief 3.0:

- Mangala Snanam: dawn and family only. "Mangala" over "Snanam" at 130 px; Janani 64; date; "At 6 in the morning";
  "Thirumagal Kalyana Mandapam" / "Chennai"; "For the family, before the muhurtham" in italic.
- Mehendi: one invitation sentence in italic; title; Janani 64; date; "From 3.30 in the afternoon"; "The Venkatesan
  home" / "R. A. Puram, Chennai"; the henna note on two lines.
- Kutcheri: set as a concert programme: the title, then the programme between the zari rules (the muhurtham block
  reused: "Veena kutcheri at 6.30 pm" over "Dinner to follow"), date, Kalaivani Hall / Alwarpet, Chennai.
- Varaverpu: formal, in the bride's parents' voice: hosts; "request the pleasure of your company / at the reception of
  their daughter"; வரவேற்பு at 130 px as the hero (701 px in the 708 px column: measure it); the times stacked
  ("Janavasam at 5.30 pm" / "Varaverpu from 6.30 pm"); the venue on two lines.

### 1.8 The film block (design.json)

From the slate: `preset` mohanam-veena, `tonic` C, `seed` 31, `transition` fade, `arch` null, particles none on every
scene (open, wedding, haldi, mehendi, sangeet, reception, close), `order` mehendi, sangeet, reception, haldi, wedding
(the Tamil order: the Varaverpu on the eve, the Mangala Snanam at dawn, then the Muhurtham), `parallax` 0 (a textile),
`vignette` 0, `shimmer` 0.3 (the collection's only foil names), `grain` 0.02, `paper` #7a1b25, `gold` #d1aa55.
The three art layers (`#silk`, `#korvai`, `#sheen`) are all depth 0: the cloth is one object and never moves.
Text groups: 1 உ; 2 hosts and invitation; 3 names, parentage and சுப முகூர்த்தம் (the engine's open scene only shows
group 3 and the when-and-where roles, so a group-4 subtitle would leave the ruled block empty on the poster);
4 date, rules, time, venue, city. No engine hooks are asked of this design (the getti-melam swell is a central music
decision).

### 1.9 Risks I will watch

1. The korvai reading as a zigzag clip-art border, or as the AI "side rail" (pin-wedding.md archetype F): flat colour
   fields only, the 2 px gap, the paired zari with irregular pick breaks, teeth counted by hand (+-1 px), nothing
   decorative on the rail; check a 300% crop.
2. Ranged-left text feeling informal: one hard left edge at x 300 (optically corrected for the 130 px letters), a
   strict baseline step, generous group spacing.
3. The teeth tips sit 24 px from the text column: check that the text does not feel crowded at phone size.
4. Foil names: no stroke under 3 px (SemiBold; measure the thinnest hairline at 300%, the ampersand included); no
   banding in the swing; the grain felt, not seen; QA contrast reads the base colour.
5. Bodoni Moda at 40 px for the date is under the brief's 60 px floor for Bodoni (the slate asks for it): check its
   hairlines on the phone render.
6. Tamil shaping of சுப முகூர்த்தம் (ு, ூ, the pulli on ர்த்த and ம்) and the உ at 300%; `lang="ta"`, no tracking.
7. Thirteen lines: add nothing (no hashtag, no RSVP on the card).
8. The zari on green (1.83:1) may be faint on the phone: the inner line is set against the red gap so the pair reads.
9. The sheen must stay felt, not seen (3%, no banding), and nothing may glow.

## 2. Build log (render and look rounds)

Where the build changed the plan: the column is x 300-1000 (700 px, not 708, so nothing comes within 80 px of the
right edge); the teeth are stepped and an exact repeat (not straight-sided with +-1 px); each block rule has one pick
break per line; the foil names carry a 0.8 px transparent stroke; the date is in film group 3; everything from the
parentage down sits 48 px lower than planned (final positions in the handover and `wedding.html`).

- **Round 1.** 0 problems, 2 warnings (both rules ended at x 1008, 72 px from the edge). Looked at the card, the phone
  render and crops at 2-4x (teeth and zari, the ampersand, the J, சுப முகூர்த்தம், உ, the date, a rule, the italic
  lines). Found: the straight-sided teeth read as a zigzag at card size (slate risk 1); a 708 px rule broken every
  120-180 px reads as a dashed line inside the text; the ink of every line already starts at x 300-303, so no optical
  nudges are needed; and, measured, Bodoni Moda's hairlines and serifs at 130 px are 2.3-2.5 px at weights 600, 700
  and 800 alike (the served font has no opsz axis: opsz 6, 11 and 96 render identically), so the slate's "the
  SemiBold keeps every foil stroke at 3 px" does not hold.
- **Round 2.** Teeth stepped in four tiers (42/30/18/6 px tall, 9 px each), so the border's teeth and the body's teeth
  between them are the same stepped temple: an interlock, not a zigzag. Column and rules 700 px. One pick break per
  rule line, in its middle 60%. A 0.8 px transparent text-stroke on the foil widens its clip by 0.4 px a side (the
  spread a foil house adds to hold hairlines): the thinnest hairlines now measure 3.05 px (10th percentile) and the
  strokes under 3 px fall from 4.8% to 0.5% of the letters, all of them wedges where the bowls of a and d meet their
  stems. Found: the two rules broke in the same places (seeds 41 and 48 give nearly the same first draws), so a
  card's rules now share one stream.
- **Round 3.** Date moved to film group 3 so the card scene reveals top to bottom; first render with the PDF; looked
  at the ampersand and the d at 300%, the muhurtham block and a greyscale copy (the names lead by size; the gold is
  mid-grey, the cream lines near white).
- **Round 4 (the self-review's fixes, A5 and P16).** The teeth were seeded +-1 px at the tip, as the slate asks; a
  woven repeat must be exact (A5), so they are identical now and the hand shows only in the pick breaks. The
  parentage sat 52 px under "Aravind"; it and everything below moved down 48 px (100 px, about one name-height). Looked
  at சுப முகூர்த்தம் at 300%: ு in சு and மு, the கூ form, the pulli on ர், த், ம், all correct. Final: 0 problems,
  0 warnings, PDF made (`out/check.json`).
- **Film.** `make-film --contact-only` with `film.order` set to ["wedding"] for the run (the other four cards do not
  exist yet and make-film stops on a missing card), then restored to the slate's order. Frame 0 is the poster (Janani &
  Aravind, Friday, 5 November 2027); silk, korvai and sheen stay whole and still in every frame; the open scene brings
  உ, the hosts, the parentage and சுப முகூர்த்தம், then the rules, time and place; the card scene inks the names in
  with the one light pass; the close holds names and date. No make-film warnings.

## 3. Self-review (brief §2)

Measured on the final render: k-means (6 clusters, 64 x 64) arakku #7b1d26 55%, parrot green #448e4a 23%, gold
#b57d4b 1%, and two anti-aliased mixes of cream text into arakku; area: calm silk 70.2%, flat border field 21.1%,
ornament band (zari, gap, teeth) 4.4%, text 4.3%.

### A1-A25 (a "yes" is a must-fix)

- A1 One-hue ramp: no. Two unrelated flat fields (arakku 55%, parrot green 23%) plus flat gold and cream.
- A2 Light paper cannot have: no. No glow, halo, vignette or sparkle. The only light is the slate's 3% sheen, one broad
  band across the whole cloth (it lifts #7a1b25 to #7e212a at most), never behind a word.
- A3 Gradient metal: no. The zari is flat #d1aa55; the foil names are a narrow swing (#c39a49 to #dcba6a) with grain
  voids, the studio's flat foil, with no bevel or gloss.
- A4 Known AI palettes: no. Arakku with parrot green is a Kanchi pair, not the flatlay maroon or a haldi wash.
- A5 Near-repeats: no, after round 4 (it was a yes: the teeth were seeded +-1 px). The 40 teeth are an exact repeat on
  the 48 px pitch; the pick breaks are events along a line, not units of a repeat.
- A6 Broken geometry: no. 40 x 48 px = 1920 px, so the row closes at both edges; the zari lines are straight.
- A7 Mush at zoom: no. Flat vector; 300% shows clean steps and edges.
- A8 Inconsistent hand: no. One stroke family (3 px zari lines in pairs 4 px apart, the 2 px gap); no ink filter.
- A9 Structural nonsense: no. Nothing hangs; the border runs off both edges, as cloth does.
- A10 Motif soup: no. Two motif types (korvai teeth, paired zari), nothing in the text zone.
- A11 Figures and faces: no.
- A12 Cultural mash-up: no. Kanchipuram silk and Tamil card practice only.
- A13 Western stand-ins: no.
- A14 Pseudo-text in the art: no. உ and சுப முகூர்த்தம் are live text; the art has no letter-like marks.
- A15 The "background blank" product: no. No arch, no four-sided frame.
- A16 Wrong facts: no. 5 November 2027 is a Friday; every fact is the slate's, verbatim.
- A17 Boilerplate copy: no.
- A18 Template furniture: no.
- A19 Type effects: no. Real italics (Tiro Tamil Italic; Bodoni Moda Italic for the &), no shadow, glow or outline. The
  foil's 0.8 px transparent stroke is filled by the same foil: a foil spread, not an outline or a faux bold (the stems
  gain 0.8 px, about 6%).
- A20 Type sprawl: no. Two families, three sizes (130, 48, 40), no script face.
- A21 Upscale artefacts: no (vector and live text only).
- A22 Material that is not material: no. Flat cloth under one sheen; the grain is the foil's own; the film adds one
  grain (0.02) over everything.
- A23 Flatlay mock-up: no.
- A24 One image, many functions: not testable until stage 2. The system changes the colour pair, the hero and the
  wording per card, never only the title word.
- A25 Film tells: no. The art never moves (parallax 0); the fades pass through the silk, never black; Latin names ink
  in, Tamil lines fade in whole, nothing types on; the close is a held frame. (The music's ending is central.)

### P1-P25 (a "no" is a should-fix)

- P1 One idea: yes. A piece of Kanchi silk laid flat; the foil names lead, the korvai frames them from one side.
- P2 Empty paper: yes. 70% calm silk (91% with the flat border field); the text zone x 300-1000, y 250-1594 (65 x 70%)
  holds only the text.
- P3 Flat-ink economy: yes. One ground at 70%, three inks (green 21%, zari, cream), four colours.
- P4 Honest grounds: yes. Arakku ground, cream ink; no white or black.
- P5 Construction logic: yes. Teeth on a stated 48 px pitch in four 9 px tiers; the one-sided border is deliberate and
  appears once.
- P6 One hand: yes. 3 px zari pairs on the border and the rules, the 2 px gap, one level of detail.
- P7 Deliberate, consistent imperfection: yes. Pick breaks from Craft.rng(31) on the border and one Craft.rng(41)
  stream for the rules; identical in every render.
- P8 A named tradition, drawn to its own rules: yes. Kanchipuram korvai: separate border field, interlocking temple
  teeth, paired zari, a real colour pair per function.
- P9 Museum art: not used.
- P10 Restrained metal: yes. Foil on the names only; the zari rules are flat colour, a 10 px pair.
- P11 Hierarchy from size and space: yes. Three sizes, hero to body 130:40 (3.25:1); roman and italic of the text face
  plus Bodoni Moda; Tiro Tamil is also the Indian-script face.
- P12 Real typographic detail: yes. Lining figures in date and time (Bodoni by default, Tiro Tamil with lnum); the
  Bodoni Moda italic & in the names; italic for the people lines. The window is "9.00 to 10.30 am" (the slate's
  words), not an en dash.
- P13 The date as one unit: yes. "Friday, 5 November 2027" in one face.
- P14 Scripts set properly (must): yes. Tiro Tamil, lang="ta", no tracking, line-height 1.65, shaping checked at 300%.
- P15 Bilingual balance: yes. The Tamil label is set larger (48 px) than the Latin details (40 px), in the same face.
- P16 Air around the names: yes, after round 4 (it was 52 px below). 105 px above "Janani", 100 px below "Aravind"
  (the J is 99 px tall); nothing within 80 px of an edge.
- P17 Cultural precision (must): yes, with a note. உ once, in Tiro Tamil; Sri/Smt. throughout; Muhurtham and
  சுப முகூர்த்தம் are the community's own words. உ heads the ranged-left column instead of sitting top centre: the
  slate's one-left-edge rule for this design.
- P18 Specificity: yes. Kanchi korvai, the arakku and parrot-green pair, the muhurtham window as Tamil families print it.
- P19 Practical completeness: partly. Date with weekday, the window, venue and city; meals go in the WhatsApp message
  (slate). Two counts exceed the brief and are the slate's own copy: 13 lines (brief: about 12) and "request the honour
  of your presence" at 35 characters (brief: about 34). Not changed; reported.
- P20 Suite logic: yes by construction (stage 2 proves it). One grid, type ladder, date treatment and motif hand in
  korvai.js and korvai.css; each function changes the colour pair.
- P21 Phone legibility (must): yes. Details 40 px; cream lines 8.3-8.8:1, the foil names 4.6:1 (large text); the
  greyscale copy reads. The date is Bodoni Moda at 40 px, under the brief's 60 px for Bodoni (§4.1), as the slate sets
  it: its hairlines thin out on the phone, but it reads there (checked).
- P22 The text-free art is still art: yes. A complete silk and korvai with a clear body.
- P23 Canva-safe: yes. Every word live text with a data-role; two families; no tracking; the foil exports as #d1aa55.
- P24 Print-ready: yes. All vector; the foil names are one element and their own layer.
- P25 First and last frame: yes. Frame 0 is the poster; the film ends on the held close; one transition type (fade);
  every move is ink or light.

## 4. Handover (for the stage-2 designer)

1. Files: `assets/korvai.js` (art, colourways), `assets/korvai.css` (type classes), `wedding.html` (the model: copy its
   head, the three empty layers `#silk #korvai #sheen` at data-depth 0, and the last line). Build `haldi.html`,
   `mehendi.html`, `sangeet.html`, `reception.html` beside it with `window.ready = KK.dress('haldi')` (or 'mehendi',
   'sangeet', 'reception'), add each to `cards` in design.json, keep `film.order` as it is, and run make-film only
   when all five cards exist (it stops on a missing one).
2. Never change KK.G: border x 0-238; zari lines x 228-231 and 235-238 (pick breaks from Craft.rng(31)); 2 px gap
   x 238-240; 40 stepped teeth x 240-276 (tiers 42/30/18/6 px, 9 px each, pitch 48); text column x 300-1000.
3. Type (korvai.css): `.tx` Tiro Tamil 40/52 roman, lining figures (facts: time, venue, city); `.it` italic (people and
   words: hosts, invitations, notes); `.date` Bodoni Moda 600 40/52; `.hero` Bodoni Moda 600 130/143 (titles);
   `.name64` Bodoni Moda 600 64/77 (Janani); `.ta` Tiro Tamil 48 with `lang="ta"`; `.ta.hero` Tiro Tamil 130;
   `.rule` a divider that KK.dress fills with a 700 px zari pair. Set only `top`; no tracking; `.foil` stays on the
   wedding names.
4. Rhythm: lines in a group step 52 px; 90-120 px between groups; one name-height of air above and below the hero;
   the text block inside y 250-1600.
5. Colours (KK.PAL): haldi body #dca52b, border #7a1b25, ink #3e0c12, rules #7a1b25 (4.7:1; gold vanishes on
   mustard); mehendi #225428, #c2185b (border only), #f4ead3, zari #d1aa55; sangeet #0f4c52, #5a2350, #f1e8d4,
   #d1aa55; reception #5a2350, #d6a73c with its border pair woven in #5a2350, ink #f5ead6, rules #d6a73c.
6. Each card changes: its colourway, the hero (Mangala over Snanam 539/496 px, Mehendi 537, Kutcheri 539, வரவேற்பு
   701), Janani at 64 px (data-role "bride"), the slate's wording, the poster order of brief 3.0, and at most one
   ruled block (the Kutcheri's programme lines between two rules).
7. வரவேற்பு: set it at `left: 292px`; its 9 px side bearing puts the ink on x 301 and its 701 px box ends at x 993.
8. Film groups: 2 invitation; 3 title, Janani, date; 4 rules, time, place, notes. "title" and "bride" ink in with the
   design's one light pass (shimmer 0.3): on the mustard card check in the contact sheet that it does not glare.
9. Site block per card: lettering "serif", emphasis "event", align "left", backdrop "none", ink the card's ink,
   accent at 4.5:1 on its body (haldi #7a1b25 4.7; mehendi and sangeet #dcbc72, 4.85 and 5.28, because the zari is
   4.05 and 4.41 there; reception #d6a73c 5.3), accent2 a deep shade of the body, textZone x 28, y 13, w 65, h 70.

---

# Stage 2: the Mangala Snanam, Mehendi, Kutcheri and Varaverpu cards

Stage 2 of 2. Plan (written before building), build log, self-review of the four cards and of the suite, handover.

## 5. Plan (written before building)

### 5.1 What stays and what changes

Stays on every card (one hand): `KK.G` untouched (border x 0-238, zari x 228-231 and 235-238, 2 px gap, 40 stepped
teeth to x 276, column x 300-1000); the three art layers `#silk #korvai #sheen` at depth 0; the sheen; the type ladder
(130 Bodoni Moda 600 or Tiro Tamil / 64 Bodoni / 40 Tiro Tamil roman for facts, italic for people and words, Bodoni 600
for the date); one left edge at x 300 (ink at x 299-303); no tracking; nothing but the korvai, the zari and the colour
pair. The date is always one Bodoni line, the venue always over its locality and city.

Changes per card: the colour pair (slate), the hero (the function's name, 130 px), the name line at 64 px, the wording
and its register, and at most one ruled block. Two decisions of my own, both inside the slate:
- **The hero is set in the card's accent, flat** (the slate's per-function accent: arakku on the Mangala Snanam, zari on
  the Kutcheri, mambazham on the Varaverpu; the Mehendi's accent, rani, is a border colour only, 1.5:1, so its title
  takes the zari, 4.05:1 at 130 px). Rule of the suite: the hero is always in the cloth's metal, the rest in its ink;
  only the wedding's names are foil (swing and grain), the function titles are flat colour. New `title` entry per
  colourway in `KK.PAL`, set by `KK.dress` as `--title`; `.tx.hero:not(.foil)` takes it, so the wedding is untouched.
- **The name line follows the function**: "Janani" alone (or "Janani’s") on the bride's own rituals, the Mangala
  Snanam and the Mehendi; "Janani & Aravind" (Bodoni italic ampersand, as on the wedding) on the couple's evenings,
  the Kutcheri and the Varaverpu.

### 5.2 The four cards

**Mangala Snanam (haldi).** Mustard silk #dca52b with an arakku border #7a1b25 (gold zari pair on the arakku, 4.8:1);
dawn, oil and turmeric, family only: the quietest card, kumkum on turmeric (an arakku title on the mustard). Puts in
nothing but the colour pair: no rule, no invitation sentence; the poster order of the slate.
Top to bottom: "Mangala" / "Snanam" (title, 130, arakku, 2 lines) · Janani (bride, 64) · Friday, 5 November 2027
(date) · At 6 in the morning (time) · Thirumagal Kalyana Mandapam (venue) · T. Nagar, Chennai (address) · optional
line: "For the family, / before the muhurtham" (note, italic, the slate's note on two lines). 9 lines.

**Mehendi.** Bottle green #225428 with a rani border #c2185b (border only); the women of the family, chatter and henna
at home: relaxed and warm, the only card whose first line speaks ("Do join us for") and whose name leads into the title.
Puts in: the invitation flowing into the hero, nothing in the art.
Top to bottom: "Do join us for" (invite, italic 40) · "Janani’s" (bride, 64) · "Mehendi" (title, 130, zari) ·
Wednesday, 3 November 2027 · From 3.30 in the afternoon · The Venkatesan home · R. A. Puram, Chennai · optional line:
"Henna for Janani and the women / of both families" (note, italic, the slate's note on two lines). 9 lines.

**Kutcheri (sangeet).** Peacock blue #0f4c52 with a vadamalli border #5a2350 (zari pair 5.4:1 on it); the first night
card, set as a concert programme. Puts in: the programme block, the wedding's ruled block reused (two 700 px zari
pairs) around the evening's running order, and a dedication under the title as a programme leaflet has it.
Top to bottom: "Kutcheri" (title, 130, zari) · "in honour of" (subtitle, italic 40) · Janani & Aravind (names, 64) ·
Wednesday, 3 November 2027 (date) · zari rule · "Veena kutcheri at 6.30 pm" / "Dinner to follow" (time, the slate's
line stacked) · zari rule · Kalaivani Hall (venue) · Alwarpet, Chennai (address). No optional line: "Dinner to follow"
is the programme's last item. 8 lines and two rules.

**Varaverpu (reception).** Vadamalli #5a2350 with a mambazham border #d6a73c (its zari pair woven in the body colour);
the formal welcome on the eve, in the bride's parents' voice, headed in Tamil as a Tamil card is headed
(திருமண அழைப்பிதழ் sits at the top of a wedding card the same way). Puts in: the Tamil heading, the only Indian-script hero
of the suite, in mambazham.
Top to bottom: வரவேற்பு (title, Tiro Tamil 130, lang ta, at left 292 px so its ink sits on x 301) · Sri S.
Venkatesan & Smt. V. Uma (hosts, italic) · "request the pleasure of your company / at the reception of their
daughter" (invite, italic, the slate's words) · Janani & Aravind (names, 64) · Thursday, 4 November 2027 (date) ·
"Janavasam at 5.30 pm" / "Varaverpu from 6.30 pm" (time, stacked) · Thirumagal Kalyana Mandapam · T. Nagar, Chennai.
No optional line (formal: no hashtag, no sign-off the slate does not give). 10 lines.

### 5.3 Rhythm and placement

Measured (Chromium, the served fonts): Bodoni 130/143 cap top +20, baseline +119 (cap height 99); Bodoni 64/77
baseline +62 (caps 49); Bodoni 40/52 baseline +41; Tiro Tamil 40/52 baseline +36 (caps 30); Tiro Tamil 130 at lh 1.65
box 215, ink +29..+178, baseline about +140. Lines inside a group step 52 px; groups step 104 (one empty line); about
one name-height (90-100 px) of air under the hero, at least the name's own cap height (49 px) round the 64 px names.
Each card's text block is centred on y 941, the centre of the wedding's own block (y 292-1590), so the five blocks share
one optical axis; the names and dates stay inside y 600-1300. Optical nudges where the ink measures off the edge:
"Snanam" by -5 px (its S starts at x 307), வரவேற்பு at left 292 px.

### 5.4 Film

Groups give a top-to-bottom arrival on every card: Mangala Snanam 3 (title, Janani, date) then 4; Mehendi 2 (invite)
then 3 (Janani’s, title, date) then 4; Kutcheri 3 (title, subtitle, names, date) then 4 (rules, programme, place);
Varaverpu 2 (the Tamil heading, hosts, invitation: the heading is set to group 2 so it arrives first) then 3 (names,
date) then 4. The engine inks in every `title` and name line with the design's one light pass (shimmer 0.3): over the
three metal titles that is zari catching lamplight; over the Mangala Snanam's arakku title and its dark Janani it may
read as glare: check frames of that scene, not only the contact sheet. No particles anywhere (slate). Order unchanged:
Mehendi, Kutcheri, Varaverpu, Mangala Snanam, Muhurtham.

### 5.5 Site blocks

serif, event, left, backdrop none, textZone {28, 13, 65, 70} (clear of the teeth, as on the wedding); ink the card's
ink; accent at 4.5:1 or more on the body (haldi #7a1b25, mehendi and sangeet #dcbc72, reception #d6a73c); soft a
quieter ink at 4.5:1 or more; accent2 a deep shade of the body.

### 5.6 Risks I will watch

1. Five cards on one border reading as a template (A24, P20): each changes the colour pair, the hero and its colour,
   the register and the structure (title first; invitation into title; programme; Tamil heading); judge the sheet.
2. Gold-on-green and gold-on-peacock heroes at 4.05 and 4.41:1: check the phone render and the greyscale copy.
3. வரவேற்பு shaping (the prefix ே of வே, the pulli of ற், the ு of பு) at 300%, and its 701 px box in the 708 px space.
4. The mustard card: the arakku title and dark ink in the light pass (film); the gold zari on the arakku border only.
5. Repetition of "Janani" on the Mehendi (name line and the slate's note): keep the note verbatim, judge the read.
6. Line counts and lengths: 8-10 lines a card; "request the pleasure of your company" is 36 characters (the slate's).

## 6. Build log, stage 2 (render and look rounds)

Where the build changed the plan: on the Mangala Snanam, Janani now belongs to the title (64 px under "Snanam", 77 px
over the date) instead of floating between them; the Kutcheri's ruled block copies the wedding's measured spacing; each
block is centred on y 941 by its ink, not its boxes; each function colourway has its own pick-break seeds
(`KK.PAL[x].seed`); the film's shimmer is 0 (it was 0.3). Final positions are in the four HTML files.

- **Round 1.** 0 problems, 0 warnings. Looked at the sheet, the phone sheet, 1:1 crops of the four heroes and of every
  small line, வரவேற்பு at 140%, and the four borders at 2.5x; measured every line's ink against the art
  (full.png minus art.png). Found: (a) on the Mangala Snanam, Janani sat 87 px under the title and 96 px over the date,
  so it belonged to neither; (b) the Kutcheri's programme sat 36 px under its first rule and 31 px over its second, and
  the hall 50 px under it, where the wedding's block is 31 / 31 / 60; (c) the blocks' ink centres ran from 935 to 946.
  Held: "Snanam" (-5 px) starts at x 301 against the M's serif at 303, the overshoot a round letter needs; the J of
  "Janavasam" hangs to x 296 with its tail, as a descender may; every other line starts at x 299-303. The borders read
  as the four colour pairs; on the Mangala Snanam and the Varaverpu the second zari line merges with the 2 px korvai
  gap (gold beside mustard, body colour beside body colour), which is how the join looks in those silks.
- **Round 2.** Fixed (a)-(c): Mangala Snanam title 501, Janani 815, date 946 and the rest 104/52 below; Mehendi up
  4 px; Kutcheri 520 / 713 / 791 / 922, rules at 1024 and 1180, programme 1060, hall 1245 (now 51 / rule / 31 /
  programme / 31 / rule / 60, as on the wedding); ink centres 940.5-941.5. Looked again at the sheet and at the rules at
  3x. Found: the Kutcheri's rules broke at exactly the wedding's places, and all five borders broke at the same picks
  (one KK.SEED for every card): five silks with one set of irregularities read as one artwork recoloured (A24). Each
  function colourway now carries its own seeds (pick 32-35; rule 42, 43, 59, 45; 59 puts the Kutcheri's four breaks at
  x 151, 306, 445 and 546 of 700, 100 px or more apart); the wedding keeps 31/41 and renders byte-identical (0 of
  6,220,800 bytes differ). Border strips of the five cards side by side now all differ. Phone renders of the Mangala
  Snanam and the Varaverpu at 1:1 and a greyscale copy of the four: every line reads; the gold heroes go mid-grey on
  dark grey and still lead; the Kutcheri's vadamalli teeth vanish in grey (1.21:1 on peacock) and the join is drawn
  only by the zari pair there (accepted: the slate's pair, which reads by hue).
- **Round 3.** Sheet and phone sheet after the seed change; the Mehendi and Kutcheri phone renders at 1:1;
  வரவேற்பு at 300% in two halves: the kombu of வே drawn before its வ, the pulli centred on ற், பு with its
  descending stem, ர with its long tail, no broken joins. Weekdays recomputed (3, 4, 5 November 2027 are a Wednesday,
  Thursday and Friday). Final render with PDFs: 0 problems, 0 warnings (`out/check.json`); each PDF is one page of live
  text (pdftotext splits the heading as "வரவேற் பு", an extraction artefact; the card holds one text run).
- **Film.** `make-film --contact-only` with all five cards: no warnings, 74 s, 74 frames. Frame 0 is the poster (Janani
  & Aravind, Friday, 5 November 2027); the silk, korvai and sheen layers stay whole at depth 0 in every frame; each card
  arrives in its groups (the Varaverpu's Tamil heading first, wiped in as one line). Full-size stills at 44.0-45.5 s
  (`render.cjs --at`, moved to scratch afterwards) showed the light pass on the Mangala Snanam washing the arakku title
  to about #a25d5e (2.4:1 on mustard) and the dark Janani to grey-brown for about a second; on the other three function
  cards it put a glint on flat, non-foil titles. The engine applies `film.shimmer` to every title and name line in every
  scene, with no switch per card or per element, so on a five-card suite 0.3 means seven glints a film: against brief
  6.5 (rule 5: no shimmer across text in a hold; rule 7: one special name treatment per film) and P10 (never a sheen
  across text). `film.shimmer` is now 0, as on every other design in the collection. The wedding card is unchanged; in
  the film its foil names keep their swing and grain in every frame and ink in like the rest, without the glint.
  Contact sheet remade: no warnings, the Mangala Snanam's title inks in clean.

## 7. Self-review, stage 2: the four cards and the suite (brief §2)

Measured on the final render (full.png against art.png; k-means 6 clusters on 64 x 64): every function card is 73.4-73.9%
flat silk, 23.2% border field and teeth, 2.4-3.4% text. k-means: Mangala Snanam mustard 68% (three sheen shades of
#dca52b), arakku 21%; Mehendi bottle green 67%, rani 20%; Kutcheri peacock 67%, vadamalli 23%; Varaverpu vadamalli 63%,
mambazham 20%; the rest are anti-aliased edges. QA contrast (on the rendered silk, worst pixel): titles 4.70 (arakku on
mustard), 3.75 (zari on bottle green), 4.09 (zari on peacock), 4.89 (mambazham on vadamalli), all at 130 px; every other
line 6.86-9.12.

### A1-A25 (a "yes" is a must-fix)

- A1 One-hue ramp: no. Each card is two unrelated flat fields (mustard and arakku; green and rani; peacock and
  vadamalli; vadamalli and mambazham) plus one or two flat inks.
- A2 Light paper cannot have: no. The same 3% sheen as the wedding, under the text; no glow, vignette or sparkle; the
  film's light pass is off.
- A3 Gradient metal: no. The titles and zari are flat colour; only the wedding's names are foil.
- A4 Known AI palettes: no. The Mangala Snanam is 68% mustard and 21% arakku with dark ink, not a 95% warm wash.
- A5 Near-repeats: no. The teeth are the wedding's exact repeat; the pick breaks are events along a line.
- A6 Broken geometry: no. 40 teeth x 48 px close at both edges on every card.
- A7 Mush at zoom: no. Flat vector at 300%.
- A8 Inconsistent hand: no. The wedding's stroke family (3 px zari pairs 4 px apart, 2 px gap, 6 px picks).
- A9 Structural nonsense: no.
- A10 Motif soup: no. The korvai and the zari pair only; nothing in the text zone.
- A11 Figures and faces: no. No hands, no henna on a hand, no deity.
- A12 Cultural mash-up: no. Kanchi silk and Tamil function names only.
- A13 Western stand-ins: no.
- A14 Pseudo-text in the art: no. வரவேற்பு is live text.
- A15 The "background blank" product: no.
- A16 Wrong facts: no. Weekdays computed; every fact, time and note is the slate's, verbatim (the two "·" time lines
  stack on two lines, as the slate's notes ask).
- A17 Boilerplate copy: no. "Do join us for" follows the brief's "Join us for Ananya’s Haldi" (3.4); no exclamation.
- A18 Template furniture: no.
- A19 Type effects: no. Flat titles; real italics.
- A20 Type sprawl: no. Two families, three sizes a card (130, 64, 40).
- A21 Upscale artefacts: no (vector and live text).
- A22 Material that is not material: no. One flat cloth, one sheen, on all five.
- A23 Flatlay mock-up: no.
- A24 One image, many functions: no, after round 2 (the identical pick breaks were the one place five cards were one
  picture). Each card changes its colour pair, its own pick breaks, its title and the title's colour, and its structure:
  title first (Mangala Snanam), a sentence running into the title (Mehendi), a programme between rules (Kutcheri), a
  Tamil heading over the hosts' sentence (Varaverpu).
- A25 Film tells: no. The art never moves (parallax 0); one transition (fade); Latin titles and names ink in as a soft
  wipe and the Tamil heading is wiped in as one line, never letter by letter; no glint; the close is a held frame. (The
  music's ending is checked in the central render.)

### P1-P25 (a "no" is a should-fix)

- P1 One idea: yes. The same silk in four more colour pairs; each card's title leads.
- P2 Empty paper: yes. 73-74% calm silk on each card (type-led: 60-85%).
- P3 Flat-ink economy: yes. One ground at 73%, the border colour at 23%, one or two inks; the title is the accent's one
  job (on the Mangala Snanam the arakku is both border and title, the same cloth).
- P4 Honest grounds: yes. Tinted grounds; no white or black (the darkest ink is #3e0c12).
- P5 Construction logic: yes. The wedding's construction, untouched (KK.G).
- P6 One hand: yes. One stroke family and one level of detail across the five cards.
- P7 Deliberate, consistent imperfection: yes. Pick breaks from Craft.rng, a seed per card, identical in every render.
- P8 A named tradition, drawn to its own rules: yes. Kanchi korvai in the slate's four real pairs.
- P9 Museum art: not used.
- P10 Restrained metal: yes. Foil on the wedding names only; the function titles and rules are flat; no sheen across
  text in the film either (shimmer 0).
- P11 Hierarchy from size and space: yes. 130 / 64 / 40, hero to body 3.25:1, inside 3:1-9:1; the titles also take
  the card's accent. Note: brief 4.3 suggests about 140-220 for a poster card's title; the titles stay at the suite's
  hero size, 130 (the wedding's names), so the five cards share one ladder.
- P12 Real typographic detail: yes. Lining figures; the curly apostrophe in "Janani’s"; the Bodoni italic ampersand;
  italic connectives ("in honour of"); the times use "at" and "from" as the slate words them.
- P13 The date as one unit: yes. One Bodoni line on every card.
- P14 Scripts set properly (must): yes. வரவேற்பு in Tiro Tamil, lang="ta", no tracking, line-height 1.65, checked
  at 300%.
- P15 Bilingual balance: yes. The Tamil heading is the Varaverpu's hero, at the size of the Latin heroes (its ink is
  150 px tall against Bodoni's 99 px caps) and ranged on the same edge (ink at x 301).
- P16 Air around the names: yes. The 64 px name lines (49 px caps) have 51-77 px of air; the Mehendi's "Janani’s" is
  51-53 px from the two lines it reads with, one sentence; nothing within 80 px of an edge (the Tamil box ends at
  x 993, its ink at 979).
- P17 Cultural precision (must): yes, with a note. Mangala Snanam, Kutcheri, Janavasam and Varaverpu are the
  community's words; Sri/Smt. on the Varaverpu; no second invocation. The slate spells "Mehendi"; brief 3.5 gives
  "Mehandi" for South Indian English (reported, not changed).
- P18 Specificity: yes. Kanchi pairs, the Tamil function names, the veena kutcheri as a programme.
- P19 Practical completeness: yes, with a note. Date with weekday, time words, venue and locality on every card; 8-10
  lines a card. "request the pleasure of your company" is 36 characters (the slate's words; reported). The slate gives
  no dress codes.
- P20 Suite logic: yes. One grid, ladder, date line and korvai; each function changes its colour pair, the rest
  follows the function.
- P21 Phone legibility (must): yes. Details 40 px; body lines 6.9-9.1:1, titles 3.75-4.9:1 at 130 px; the greyscale
  copy reads.
- P22 The text-free art is still art: yes. Each art.png is a whole silk with a clear body.
- P23 Canva-safe: yes. Live text with data-role; two families; no tracking.
- P24 Print-ready: yes. All vector.
- P25 First and last frame: yes. Frame 0 is the poster; the film ends on the held close; one transition type.

### The suite as a whole

- **One hand.** The five cards are one cloth: KK.G, the stroke family, the sheen, one left edge at x 300, the 52 px
  line step and 104 px group step, the Bodoni date line, the venue over its locality. The only per-card values are
  KK.PAL (the colour pair, ink, title colour and seeds) and the text.
- **Rhythm across the set.** In the film's order the grounds run bottle green, peacock, vadamalli, mustard, arakku:
  three dark evenings, then the one light card, the dawn bath, just before the muhurtham's red. Line counts 9, 10
  (8 lines and 2 rules), 10, 9, 13: the wedding is the fullest, the Kutcheri the most ordered, the Mangala Snanam the
  quietest.
- **Each function's own mood.** Mangala Snanam: kumkum on turmeric, a title and the facts, no sentence. Mehendi: the
  only card that speaks first ("Do join us for / Janani’s / Mehendi"). Kutcheri: a concert programme, the wedding's
  ruled block reused once. Varaverpu: formal, the parents' voice under a Tamil heading.
- **What repeats, and why it is not a template.** The border is on every card (it is the idea); every function
  card's block starts near y 517-547 (with its title, or on the Mehendi with the line that leads into it); the four
  function cards share the 64 px name line. Everything that would give a recolour away now differs: the pick breaks,
  the title's colour and script, where the title sits in the block, and the structure around it. The one ruled block
  appears twice in the suite (the muhurtham, the programme), each time for a schedule.

## 8. Handover, stage 2 (the finished suite)

1. Five cards: `wedding.html` (stage 1, unchanged), `haldi.html` (Mangala Snanam), `mehendi.html`, `sangeet.html`
   (Kutcheri), `reception.html` (Varaverpu); all `window.ready = KK.dress('<colourway>')` on `assets/korvai.js` and
   `assets/korvai.css`. Final render: 0 problems, 0 warnings, five PDFs.
2. Shared assets changed in stage 2, the wedding byte-identical: `KK.PAL[x].title` (a function card's hero colour, set
   as `--title`; `.tx.hero:not(.foil)` takes it) and `KK.PAL[x].seed` (each function card's own pick breaks; the
   wedding keeps KK.SEED 31/41).
3. design.json: the four cards with site blocks (serif, event, left, no backdrop, textZone 28/13/65/70; accents at
   4.5:1 or more on the body, accent2 a deep shade of each ground); `film.shimmer` 0 (section 6); `film.order` the
   slate's (Mehendi, Kutcheri, Varaverpu, Mangala Snanam, Muhurtham).
4. Watch in the central steps: the music's cadence in the full film; the Tamil heading importing to Canva as one live
   text run; if the engine ever limits the light pass to foil elements, `film.shimmer` 0.3 would give the wedding's
   names their glint back without touching the function titles.

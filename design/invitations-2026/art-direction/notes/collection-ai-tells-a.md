# Collection critic: AI tells, S01–S05 (ai-tells-a)

7 December 2026. Scope: S01 Rajwada Dusk, S02 Kalava Knot, S03 Lal Mejhe, S04 Nani's Phulkari, S05 Bidri Inlay. Each
suite has five cards; S05 also has wedding-patina and reception-patina. The words and phone legibility are other
critics' lanes and are not covered here.

## Method

- **Cards.** I opened every card's `out/<card>.full.png` and `out/<card>.art.png` whole, side by side at half size.
  Then I made at least three nearest-neighbour crops per card at 2–8×. The crops cover the ornament, its joins and edges,
  the textures, and the places where art meets type.
- **Checks.** I judged everything against brief §2.1 (A1–A25), the craft items of §2.2 (P5–P8), and the hunting list:
  - melted or impossible construction;
  - gradients, glow and fake foil;
  - stock clip-art or a default Canva look;
  - mechanical repetition;
  - pasted-on noise;
  - drawing a craftsperson would call wrong.
- **Probes.** 9 × 9 px mean colour, to confirm flat or modelled fields.
- **Grain.** For each design's wedding and mehendi `art.png`, I found the flattest 96 px patch automatically. I measured
  the fine grain as the sd of (grey − 12 px blur) and cropped the patch at 4×. Each design's turbulence settings were
  read from its asset script.
- **Ground stretch.** I stretched the S03 floors 14× to find the trowel arcs.
- **Rulings.** Before raising anything I read each design's review, fixes and verify notes, and the rulings in
  `wf/ad-rulings.md`. A finding that reopens a ruling says so.
- **Evidence.** Crops are in
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/collection/crops/ai-tells-a/`.
  The scripts (`crop.cjs`, `probe.cjs`, `strip.cjs`, `stretch.cjs`, `flat.cjs`, `bells.cjs`, `bbox.cjs`) are in
  `.../work/collection/aita-tools/`.

Result:
- **S01, S03, S04 and S05: nothing to raise.**
- **S02: two findings.** One should (the haldi kalash) and one could (the sangeet ghungroo).
- **Grain:** not shared across the designs.

## Grain across the five designs

The fine grain is not one grain repeated across the collection. Each design builds its own stack:

| Design | Fine layer | Second layer | Mottle |
|---|---|---|---|
| S01 | 0.9 | 0.11 isotropic fibre | 0.006 |
| S02 | 0.85 | 0.05 × 0.4 directional cotton fibre | 0.005 |
| S03 | 0.8–0.9 | 0.035 floor mottle | 0.004 |
| S04 | 0.85 | 0.011 × 0.16 weave | 0.005 |
| S05 | 0.85 | a second 0.9 layer for metal | 0.009 |

At 4× the patches read as five different materials: speckled paper, cotton paper, oxide floor, cloth and metal.

The measured fine sd on the flattest patch:

| Design | Wedding | Mehendi | Crops |
|---|---|---|---|
| S01 | 2.78 | 2.84 | `S01-wedding-2`, `S01-mehendi-1` |
| S02 | 2.86 | 1.81 | `S02-wedding-1`, `S02-mehendi-1` |
| S03 | 2.55 | 2.72 | `S03-wedding-3`, `S03-mehendi-1` |
| S04 | 1.06 | 1.08 | `S04-wedding-2`, `S04-mehendi-1` |
| S05 | 2.18 | 1.70 | `S05-wedding-3`, `S05-mehendi-1` |

S05's wedding figure sits a little above the ruled 1.7–1.85. That is most likely my patch choice (a single 96 px patch),
and at 1:1 the ground still reads as fine metal grain, so I do not raise it.

## S01 Rajwada Dusk: no finding

- **Hand-made variation.** The toran's marigolds vary in radius (±4%) and rotation, in three prints: flower, ruffle and
  eye. The spandrel butis carry their own rotation, scale and misregistration per stamp (`S01-haldi-1`, `S01-wedding-1`).
- **Flat fields.** Probes on the sangeet and reception show them flat: arch #252b4c and spandrels #1d223e; #511625 and
  #45121f.
- **Construction.** The jaali, dome, kiosk and palace are built, not smeared, at 3–4×.
- **Ruled.** The marigold's rani eye was the craft reviewer's own suggestion (`S01-review-craft.md` line 207).
- **Not raised.** The mehendi scallop edge is drawn as separate C-arcs rather than one continuous henna line. That is a
  taste point, not a tell.

## S02 Kalava Knot: two findings

The cord passes. It has plies, two flat tones split along the twist, fibre hairlines and drift (C1, verified). The
wedding winds, left and right, were reviewed under C2. The findings below are the two objects that still read as stock
vector art next to it.

### S02-1 (should). Haldi: the kalash is still a flat-vector pot

- **Where.** `haldi` card. The kalash body, x 384–704, y 1190–1756; the belly is x 384–704, y 1380–1740. It is drawn by
  `KK.scene` in `assets/kalava.js`.
- **Problem.**
  - The belly is one flat tone. Five probes across 240 × 140 px all read #9d4d27 (L 91.3–91.8). Only the lathe band
    (#723619) and two 2 px rings break it.
  - The kalava wound on the neck is drawn at a far finer level: plies, a twist split into two tones, and hairlines. So
    the cord sits on a sticker (P6: one hand and one level of detail).
  - At card and phone size the card's hero reads as the flat kalash of template sites. That is the stock clip-art and
    default-Canva look the client wants to avoid against competitors.
- **Reopens.** This reopens C3 (must; "fixed", `S02-verify.md` line 89) and V4 (the cord's grain added, S02 finisher
  round 3).
  - C3 redrew the shape, the colour and the band.
  - V4 added grain only. The verifier wrote that V4 is "what remains of round 1's C3 ('stock flat-vector clip art')".
  - Neither gave the copper any form or surface. A flat disc with grain is still a flat disc, so a client comparing
    this card with a competitor's would still see a template pot.
  - The AD's rulings stand: the copper kalash, and AD1's five mango leaves with doob.
- **Fix.** Keep the copper #9a4a26 family, the silhouette, the lathe band, the AD1 leaves and the doob. Draw the body in
  the cord's own language, flat tones and hairlines, with no gradient:
  1. A second flat tone about 12% darker (#874120) over the right 30–35% of the belly and under the shoulder. Give it a
     hand-cut edge that follows the curve of the belly.
  2. 8–12 turning rings across the shoulder and belly. Draw them as 1 px hairlines in the existing ring colour #c9773f,
     at 30–40% opacity, spaced unevenly 10–18 px apart, each bowed 4–6 px to follow the round.

  Check at 300% and on the phone render that it reads as spun copper, with no sheen or gradient (A3).
- **Evidence.**
  - `S02-haldi-1.png`: the whole vessel at 2×.
  - `S02-haldi-2.png`: the belly at 3×.
  - `S02-haldi-3.png`: the cord on the neck at 4×, against the flat pot.
  - Probes on `haldi.art.png`: (420,1580), (540,1580), (660,1580), (540,1500) and (540,1640) all read #9d4d27–#9d4e27.

### S02-2 (could). Sangeet: the five ghungroo are one drawing repeated

- **Where.** `sangeet` card. The five ghungroo on the saffron ply, x 405–675, y 712–766. They are drawn by `KK.bells` in
  `assets/kalava.js` (around line 1176), called from `sangeet.html` line 40. The bells carry seed 101 + j and tilt ±2.5°.
- **Problem.**
  - Each bell is the same disc with:
    - the same horizontal slot at the same height;
    - the same shade crescent;
    - the same loop.
  - Aligned, bells 2, 3 and 4 differ by 2.7–3.4 grey levels mean, and bells 1 and 5 by 3.0 (`bells.cjs`). That is the
    grain alone; the ±2.5° tilt does not show.
  - Hand-strung cast bells each hang at their own turn, so their slots face different ways.
  - A row of identical slotted spheres on loops reads as a stock jingle-bell icon row: a mechanical repeat where the
    craft varies (A5, P7). It sits directly under the headline.
- **Ruling.** Points 8 and 10 approved the cord as built and the 38 px bell size. They did not rule on the repetition,
  which no review raised.
- **Fix.** Keep five bells at 38 px and the cord. In `KK.bells`, give each bell its own turn, seeded per bell as now:
  - turn the slot −20° to +20°;
  - set the slot 45–70% of the way down the bell, and at 60–100% of its present length (shorter as it turns away);
  - move the shade crescent 2–4 px with the turn;
  - let each bell hang 0–4° off plumb from its loop, following the cord's slope.

  Check at 300% and on the phone render.
- **Evidence.**
  - `S02-sangeet-1.png`: the row at 4×.
  - `S02-sangeet-2.png`: the row in context at 2×.
  - `S02-sangeet-3.png`: bells 2 and 4 side by side at 8×.

## S03 Lal Mejhe: no finding

- **Alpana strokes.** They vary in width and end in pools and lifts. The vine's nodes carry the thicker paste
  (`S03-wedding-2`).
- **Paddy (C2, fixed and verified).** The ears now carry long grains on alternate sides. At 4× neighbouring grains fuse
  into a scalloped mass. At card size they read as paddy, so I do not reopen C2.
- **Prajapati.** One mirrored drawing, with a different filling per card. The mirrored wings share their width by
  design (`widthSeed`). At 3× the joins and pools are clean (`S03-wedding-1`).
- **Shankhas (C6, redrawn).** They have a spire, a lip and a canal. The three share a geometry but each has its own
  stroke wobble (`S03-sangeet-1`).
- **Trowel arcs.** They appear only under a 14× stretch (`S03-all-1`), which is the ruled 0.8–1.2%.
- **Other motifs.** The Bou Bhaat vine and machh, the Gaye Holud sheaf and handful, and the Mehendi creeper (C10) hold
  at 2–3×.

## S04 Nani's Phulkari: no finding

- **Museum cloth.**
  - The crops are native or downsized: the Anand Karaj band 2160 × 680 for 1080 × 340, and the Reception band 2160 × 442.
    The Maiyan, Mehndi and Jaggo panels are at 1.0× and 0.86×, with levels only (A21 no).
  - The Jaggo strip's change of colour at about y 490 is the shawl's own piecing. It is one crop, (392,24)–(512,1914).
- **Drawn parts.** All are ruled:
  - the tacking stitch, 14–22 / 8–14 / 4 px with the madder mix (`S04-wedding-1`);
  - the bagh, with floats in two directions and two tones;
  - the darned gaagar, with satin-float flames, three lamps in front and two behind (`S04-sangeet-1`).
- **Flames.** At 6× the flames' cream cores step in tone, which is the satin floats, not a glow halo (`S04-sangeet-2`).

## S05 Bidri Inlay: no finding

- **Star (A6).** The star sits on its {12/5} construction. At 3× the interlace alternates and the under-cuts are square
  (`S05-wedding-1`). The Walima's teh-nishan negative reads as a cut silver sheet (`S05-reception-1`).
- **Silver (A3).** The silver is a flat tone with grain, with no gradient or bevel.
- **Frame.** The corners resolve on lozenge nodes. The vine is mirrored exactly, as an inlaid border would be
  (`S05-wedding-2`).
- **Divider.** The divider is flat.
- **Patina alternates.** Both use the same system on the ruled patina green.

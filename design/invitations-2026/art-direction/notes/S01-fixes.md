# S01 Rajwada Dusk: fixes

## Round 1: finisher, 6 December 2026

Sources: `S01-review-craft.md` (C1 to C24) and `S01-review-culture.md` (W1 to W9). Every finding below is marked fixed, fixed in part, declined or handed on, with what changed or why.

**Result.**
- `render-design.cjs` ends with 0 problems and 0 warnings on all five cards (`out/check.json`, PDFs written).
- `make-film.cjs --contact-only` ends with no warnings, and the contact sheet reads:
  - frame 0 is the wedding poster with the names and the date;
  - there are no particles and the architecture holds still;
  - the Reception has no moon.
- No fact in the record changed: names, parents, dates, times and venues are as they were.
- The dates check against `research/notes/calendar-2027.json` (north):
  - 25 February 2027 is a Thursday, the 26th a Friday, the 27th a Saturday and the 28th a Sunday;
  - all four dates are in `hindu.north.consensus`;
  - the 27th is in `recommended.north`.

### Musts

#### C1 (reception): fixed

**Moon.** The crescent and its moon-path strokes are gone, and the cusp is plain field.

**Palace.** `RD.lakePalace` is redrawn as Jag Niwas:
- a plinth;
- an arcade storey of fifteen ogee openings on the water;
- two flat-roofed terraces and a top block;
- shallow chhatri canopies whose side control points sit at the base width, so there is no onion bulge.

**Sizes.** At s 0.74 the central canopy is 29.6 x 16.3 px (the limit is 32 x 18 at s 0.8). Each kalash top is a 2.2 px bead and a 1.8 px point, 4 px in all.

**Colour and line.** The palace is in the field colour #43101d, outlined in the rose line ink: the mass as a 2.4 px rule and the arcade as a hairline, so it reads at phone size. Five lit windows are lamp gold #e3b977.

**Reflections.** These are short gold strokes broken between the ripples. They are horizontal dashes that narrow downward, the way a lamp's reflection breaks on water, rather than continuous vertical strokes.

**Checks.** Checked at 300% and on the phone sheet. The concept text is updated.

#### C2 (sangeet): fixed

**Removed.** The five lanterns and the crown lamp are gone, with both of their layers.

**Added.** A new `RD.bulbs` draws flat printed bulbs (r 5) on 3 px caps at a 22 px pitch:
- a row of 39 along the chhajja, hung from its hairline (y 321 to 334);
- strings over the main dome and both chhatri domes, pointing outward and skipping the finials.

Every bulb is above y 350, grained at 0.16, with no halo.

**Colours.** These follow C13's five inks, so the card stays at five colours plus the foil:
- bulbs in the card's gold #d4ae68, instead of #e9b36a;
- caps in the rose line ink #e2b4a2, instead of #a97d3c.

#### C3 (wedding): fixed

**Wall.** The wall is a flat sindoor #a3201b printed in reverse:
- the rules, hairlines, jaali and buti flowers are knocked out to ivory #f3ead8;
- the buti stems, leaves and eyes are antique gold #b48a46, as flat ink, not foil;
- rose and deep rose are dropped.

**Kept.** The window, the maroon type and the foil rule stay. The window's own hairline stays maroon because it lies on the paper; the jharokha now returns it separately as `J.arch`. The finials are sindoor, the connector is maroon, and the site palette's accent2 is #a3201b.

**k-means** (the review's method: 64 x 64 box-filtered, refs #EAD6C2, #D5B690, #570E0A):

| Cluster | Share | ΔE to nearest ref |
|---|---|---|
| Ivory (three clusters) | 75.8% | 3.5 to 8.1 to #EAD6C2 |
| Red #a42a22 | 12.1% | 28.8 to #570E0A |
| Mid #d0b5aa | 6.5% | |
| Mid #c38578 | 5.7% | |

The two mid clusters are not an ink. The box filter averages the fine ivory detail (butis, jaali, rules) into the sindoor around it. Sampled without averaging (nearest neighbour), the card splits into:
- ivory, 81.6%;
- red #9c2321, 15.1%;
- gold, 2.2%;
- anti-aliased edge pixels, 1.0%.

#### C4 (haldi): fixed; the warm-band target cannot be reached

**Leaves.** The toran carries mango leaves:
- four per swag, because the reviewer's three gave 2.8% green;
- each 70 x 26 px, hung from the string between the drops and behind the marigolds;
- in the one leaf green #43592a, with cream hairline veins. C13 merges #4F6B33 into the line green.

**Colours.** All line work and text are #43592a, and the title is rani #c0267f. Every marigold is one orange #e5761f; its inner ruffle is a green hairline and its eye a rani dot.

**huefrac** (270 x 480): green 3.0% against a target of 3%; warm 95.9% against a target of 90%.

**Why the warm target fails.** The cream sheet (74.0%) and the turmeric wall (12.2%) together make up 86% of the card, and both sit in the 20 to 60° band. Reaching 90% would need a non-warm sheet or wall, and that would remove the Haldi's turmeric.

The site palette follows C15.

#### C5 (mehendi): fixed

`RD.henna` is rebuilt to henna's own grammar: one 2.4 px olive line plus rani dots.
- **Echo.** A true parallel 10 px inside the outline, with a minimum distance of 10.0 px. It starts 12 px past the hook on the right and stops 34 px short of it on the left, so it never meets the outline.
- **Spine.** It leans through the neck into the curl and ends on the hook's dot (r 3.2), with five alternating leaf ticks.
- **Belly flower.** A ring with eight outlined petals round a rani centre, inside a ring of sixteen dots.

`RD.hennaDrop` (the crown) and `RD.scallops` are new and use the same weight. The scallops are semicircular loops at a 22 px pitch, 9 px tall, each holding a dot of r 2.5 clear of its loop.

The dots run from r 2.5 to 3.4. Rani appears only on dots and centres, and no petal is filled. Checked at 300%.

#### C6 (film): fixed

- Particles are none on all seven scenes, with parallax 0 and vignette 0.
- The arch/ogee transition and the yaman-sitar preset are kept.
- The contact sheet was re-run after the last card change: no warnings, and the architecture holds still.

#### C7 (wedding): fixed

The column is twelve lines:

| Line | Setting | Top (px) |
|---|---|---|
| Invocation | 34 px | 516 |
| Hosts | roman 34 | 590 |
| 'request the honour of your presence' | italic 34 | 636 |
| 'at the wedding of their daughter' | italic 34 | 677 |
| Bride | Pinyon 140 px, lh 1.1 | 743 |
| 'with' | italic 34, maroon | 911 |
| Groom | Pinyon 140 px, lh 1.1 | 963 |
| Parents | italic 34 | 1117 |
| Date | SC 40 at .12em; box 1240 to 1288, ink 1251 to 1284 | 1240 |
| Divider | below the date | 1312 |
| 'Baraat at 7 pm · Pheras at 9:30 pm' | 40 px | 1374 |
| 'Kesar Bagh Palace, Udaipur' | roman 40 | 1438 |

Departures from the proposed tops:
- the names sit 8 px lower, to give C18's 40 px floor;
- the last three lines sit 8 to 18 px lower, to even out the air left in the window.

Lake Pichola Road leaves the card and goes to the WhatsApp message (see the central steps). `check.json` shows no overlap.

#### C8 (all): fixed

On the function cards:
- date in SC 40 at .12em;
- time in roman 40;
- venue in roman 40;
- Udaipur in SC 40 at .12em.

There is no small-caps warning; `check.json` has no warnings at all.

#### C9 (all): fixed

Every card uses three sizes:
- the hero: the wedding names at 140, and the titles as before;
- 40 for the date, time, venue, city and names line;
- 34 for everything secondary.

#### C10 (all): fixed, with one grain exception

**Tooth.** A new `RD.toothFilter`, set through the `tooth` option of `RD.defs`, wraps every ink field:
- it is `RD.paper`'s tooth and fibre, using the card's own paper seed so the texture lines up with the sheet;
- it is tinted darker than the field on light cards and lighter on dark ones;
- it is clipped to the field's alpha.

**Grain.** Every ink layer has grain 0.16 (`RD.GRAIN`) and the foil has 0.12 (`RD.GRAIN_FOIL`), with one exception: the wedding's reversed sindoor field is at 0.08. At 0.16 its noise was 5.9 against the sheet's 2.75, because every speck shows ivory paper through it.

**High-pass standard deviation**, field against sheet (target within 25%):

| Card | Field | Sheet |
|---|---|---|
| Wedding | 3.00 | 2.75 |
| Haldi | 2.52 | 2.68 |
| Mehendi | 2.55 | 2.84 |
| Sangeet | 1.63 | 1.53 |
| Reception | 1.68 | 1.63 |

All five are within 11%.

#### C11 (wedding, Canva copy): handed on, not done here

This stage may not use Canva. The HTML invocation is correct: नमः ends in U+0903. `canva.json` is untouched, so text_ok stays false and the fix_in_canva line is kept. See the central steps.

#### C12 (wedding and suite): fixed

- All small caps are at .12em.
- The hosts are in roman 34. Their ink is 445 px wide, against a window about 575 px wide inside the hairline at that height.
- The venue is in roman 40.

#### C13 (all): fixed

Every card has five flat colours or fewer, plus the foil:

| Card | Colours |
|---|---|
| Wedding | ivory, sindoor, maroon, antique gold |
| Haldi | cream, turmeric, leaf green, marigold orange, rani |
| Mehendi | ivory, sage, olive #46521f (the title too), rani #a82a5a |
| Sangeet | navy, navy field, cream #efe4cf, gold #d4ae68, rose #e2b4a2 (all line work) |
| Reception | maroon, maroon field (the palace too), cream #f1e4d0 (the title too), rose #dfa894 (line work, jaali, water, names, hashtag), lamp gold #e3b977 |

All text is at 4.5:1 or more. `palette.others` and the site palettes in `design.json` are updated.

#### C14 (all): fixed

- `RD.LW.foil` is 5.2.
- The divider is one 3 px rule on each side (`RD.LW.typeRule`): 104 px long, a 40 px gap, and the bead ends kept.

#### C15 (haldi site): fixed

- ink #43592a, accent #b0236f.
- Worst case in the widened zone (the 1st percentile against the art): accent 4.74:1, ink 5.82:1.
- The importer's own check (against the zone mean): ink 6.29:1, accent 5.12:1.

#### W1 (reception): fixed by the review's other acceptable fix

The moon layer is removed. The full moon is declined because that sky has no moon at 8 pm: per C1, it is 22 days old and rises near midnight. The concept text is updated.

#### W2 (film): declined

C6, a must, sets every scene's particles to none, and that is right for this design:
- the engine spawns petals over the whole frame, which makes a petal shower (A25, 6.8) rather than a scattering;
- on the earlier film a rose petal crossed the date at 39 s;
- the jharokha treatment (T1) asks for no particles;
- the butis are a print pattern, not a plant;
- the toran's marigolds are tied and do not fall.

#### W3 (wedding, Canva): handed on to the central steps

Same as C11.

### Shoulds

- **C16, fixed.** The invitation reads 'request the honour of your presence' / 'at the wedding of their daughter'.
- **C17, fixed.** 'Baraat at 7 pm · Pheras at 9:30 pm' is set in roman 40 with lining figures.
- **C18, fixed.** Glyph-to-glyph distances, measured in two dimensions:
  - invitation to 'Ananya': 50 px (row gap 40);
  - 'Ananya' to 'with': 40.8 px;
  - 'with' to 'Vihaan': 23.0 px;
  - 'Vihaan' to the parents: 52.6 px (row gap 48).
- **C19, fixed in part.** Dress codes are added in italic 34 at 1450:
  - Haldi: 'Dress code: Shades of yellow';
  - Mehendi: 'Dress code: Garden festive';
  - Sangeet: 'Dress code: Indo-western'.

  On the Reception, the note becomes formal hosts and invitation lines (roman and italic 34), using W5's wording: 'The Sharma and Rathore families' / 'invite you to bless the newlyweds'.

  Declined: naming the Rathores as hosts and putting the groom first. Who hosts the reception is not on the record. Both families are on the wedding card, and the reception is at the same palace the day after, so a Rathore-only host line would add a fact; W5's joint line adds none.

  No card has more than twelve lines: the wedding has 12 and the others 9 or 10.
- **C20, fixed.** The Mehendi is on the shared tops:

  | Line | Top (px) |
  |---|---|
  | names | 604 |
  | title | 692 |
  | note | 960 |
  | divider | 1094 |
  | date | 1160 |
  | time | 1216 |
  | venue | 1290 |
  | city | 1338 |

  The crown drop's ink ends at 530, 86 px above the names' ink at 616.

  The last line of every function card is at 1450, 64 px below the city box. To keep air above the Reception's palace with its hashtag at 1450, the palace is drawn at s 0.74.
- **C21, fixed.**
  - Haldi: 'Join us to bless the couple / with turmeric and marigolds'.
  - Mehendi: 'Henna and songs by the lake, / with chai through the afternoon'.
  - Sangeet: 'An evening of music and dance / around the dholak'.
- **C22, fixed.**
  - The Sangeet lattice is 2.4 px (it was 3.2).
  - The Haldi veins are 1.15 px (they were 1.1).
  - Everything new is drawn at 2.4 or 1.15; the bulbs and the kalash are fills.
- **C23, fixed.** `RD.jaali` offsets its grid by (box mod pitch)/2 on both axes, so every panel is cut the same way on opposite edges.
- **W4, fixed.** Same as C16.
- **W5, fixed.** See C19.
- **W6, declined: superseded by C21.** Both remove the three-item list. C21's line is used because W6's 'a morning of' would repeat 'morning' from the time line, '10:00 in the morning'.

### Coulds

- **C24 (hashtag on the Sangeet and Reception), applied in part.** The tracking is removed (roman 34, letter-spacing 0), which meets brief 4.3. Small caps are declined because the change is not clearly better:
  - C9 puts the hashtag at 34 px, and 34 px small caps are seen at 24.5 px, under the QA's 26 px floor, so the card would gain a warning;
  - at 40 px the hashtag would take the date's size and style and compete with it.
- **W7, fixed by C17.** The line now reads 'Pheras at 9:30 pm'.
- **W8, fixed.** The venue reads 'The Courtyard, Kesar Bagh Palace'.
- **W9, applied in part.** 'Dress code:' replaces 'Dress:'. 'Shades' keeps its capital so the three dress-code lines match.

### Other changes made with these fixes

- `RD.chhatri`: the opening between the posts is now an arch cut from a solid panel, with its spandrels filled, so the kiosks keep their arches when the wall is printed in reverse. This applies on all five cards.
- `RD.toran` now returns flower, ruffle, eye, leaf and vein.
- `RD.scallops` now takes an options object and works out its own count from the pitch.
- `RD.lantern`, `RD.crescent` and `RD._leaflets` are removed.
- The wedding's divider has maroon rules and a sindoor lotus.

### Site pack check

This uses the importer's own method from `scripts/import-templates.mts`: contrast against the zone's mean colour, with busyness limited to 38.

| Card | Busy | Ink | Accent |
|---|---|---|---|
| Wedding | 34.8 | 10.1:1 | 8.6:1 |
| Haldi | 8.7 | 6.3:1 | 5.1:1 |
| Mehendi | 8.2 | 6.7:1 | 6.7:1 |
| Sangeet | 5.1 | 10.9:1 | 7.4:1 |
| Reception | 5.5 | 11.2:1 | 11.2:1 |

### For the central steps

1. Re-import all five cards to Canva; every card changed.
2. **Wedding (C11, W3).**
   1. After the re-import, run `tools/canva-textcheck.cjs`.
   2. If the colon in the invocation comes back, replace it with ः (U+0903) by hand in Canva, with the user's approval, or paste the line from `wedding.html`.
   3. Then set text_ok to true and clear fix_in_canva in `canva.json`.
   4. The invocation grows from 32 to 34 px, so check that the parents line survives. An earlier import with a larger invocation (DAHc9qTHGHY) dropped it.
3. 'Lake Pichola Road, Udaipur' has left the wedding card (C7). Carry it in the WhatsApp message that goes out with the invitation.
4. The wedding's widened site text zone (20, 25, 60 x 54%) takes in the sindoor spandrels at its two top corners. The importer passes it (busy 34.8 against a limit of 38), but site text set wide in the top fifth of the zone would land on sindoor.
5. Run the full film render; the contact sheet is current.

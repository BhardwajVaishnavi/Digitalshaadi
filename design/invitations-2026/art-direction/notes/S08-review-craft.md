# S08 Sanjhi Cutwork: craft review

Independent craft review of `designs/08-sanjhi-cutwork/` (wedding, haldi, mehendi, sangeet, reception) and its film
contact sheet. It is judged against PRODUCTION.md, STUDIO.md, the research brief (§2 A1–A25 and P1–P25, §4, §6.3–6.5,
AD16 and the T4 row), the slate entry S08 and the designer's notes in `S08-design.md`.

**Renders judged.** All renders in `out/` are newer than every source file:
- renders: 02:22:43–02:23:31, 7 Dec;
- `assets/sanjhi.js`: 02:22:32;
- `design.json`: 02:18:32;
- the function cards: 02:03:37;
- `wedding.html`: 00:58:23.

The film contact sheet (02:15:51) is older than the last edits to `sanjhi.js` and `design.json`. However, the film's
sheet layers match the current `art.png` cut masks to within 0.007–0.017% of pixels, which is only edge
anti-aliasing. The film therefore shows the current geometry.

QA reports 0 problems and 0 warnings. `SJ.validate` reports:
- minimum bridge 4.23 px;
- minimum clearance 53.1 px (wedding) and 79–88 px (function cards).

**Method.** I looked at the following:
- `sheet.png` and `sheet-phone.png`;
- every `full.png`, `art.png` and `phone.png`;
- greyscale copies;
- the film contact sheet and frames at 2×;
- zoomed crops (2–6×) of:
  - the grove, the creeper, its tendril spirals, and each card's object;
  - the hero names and the ampersands;
  - every small line and every Devanagari line;
- the pilot sheet, as the minimum bar for finish.

I also measured the following, using scratch scripts in `work/S08/` outside the repository:
- the line boxes of every text line (the full render minus the art render);
- the cut holes in each object slot;
- the cut share and paper connectivity of each card, including a 1 px erosion test;
- the cut pixels inside the site text zone.

## Verdict

**Ship after the musts and shoulds.** There are no musts.

**What is sound.** The system and the type are sound:
- Each card is one bridged sheet. My own flood fill finds one paper component per card and no islands, and there are 0
  cut pixels in the site text zone.
- There is one cut family, the scissor runs and nicks stay crisp at 300%, and the shadow is an honest 1.5 px line.
- The film uses real two-plane layers.
- The type system holds:
  - three families on a 140/96/44/40 ladder;
  - lining figures;
  - correct Devanagari (code points and shaping checked at 300%);
  - every text line at 5.15:1 or better;
  - every line readable on the phone sheet.
- Nothing reads as AI: no glow, gradient, mush, mirroring or figure.
- It shares nothing with the pilot, and its type and cut edges meet the pilot's finish.

**What stops it shipping is what the stencil shows.** The cut motifs do not read as what they are:
- the kadamb reads as bamboo (C1);
- the reception's lamps read as a stock Diwali row on three ruled shelves (C2);
- the moon reads as a spotted biscuit (C3);
- the marigolds read as dandelions (C4);
- the lotus reads as a fan (C5).

These five objects are what make the suite Braj rather than a generic "Indian" look, and on this suite they fall
below the pilot's finish.

The cut is also too sparse to be the "lace-like cut panel" of AD16 or to carry each function's mood: under 5% of each
card is cut (C6). On the function cards the object sits like a footer under 390–516 px of empty paper (C7).

**Smaller issues:**
- the date is the lightest line on every card (C8);
- the invocation sits above the film's safe line (C9);
- the tendril spirals leave paper strands of about 2 px (C10);
- the site's photo placeholder colour is the full underlay colour (C11).

All of it is recutting and resetting inside the current system (`sanjhi.js` and the card files). None of it needs a
new concept.

## Findings

### C1 · should · all five cards · the kadamb: the climbing limb (x 44–170, y 1080–1380) and the trunk's bark

**Problem.** The grove is the signature device. The slate's "why not AI" rests on it being "a named Braj vocabulary
(kadamb and creeper)", but the tree reads as bamboo:
- the climbing limb is a vertical, noded stalk with paired narrow leaves and a sunburst head at about y 1080–1120;
- the trunk is cut as long parallel lanes with regular cross-ties.

A real kadamb has a straight trunk, tiers of near-horizontal branches, large broad ovate leaves in opposite pairs, and
golf-ball flower heads. Here only the ball head is right. The same tree is on every card (P8 a named tradition drawn
to its own rules; P18 specificity).

**Fix.**
1. Drop the vertical limb. Widen the canopy in the bottom-left mass (y 1380–1876) into two or three near-horizontal
   tiers.
2. Cut broad ovate leaves of about 50–70 × 25–35 px in opposite pairs, each with a midrib bridge, instead of narrow
   paired slits.
3. Put two or three ball-flowers at the branch tips: a ring of short radiating slits around a solid centre, about
   40–50 px across.
4. Recut the bark as short staggered slits of 10–25 px, offset row to row, instead of continuous lanes.
5. Keep every cut at least 40 px from the text (`SJ.validate`). The leftmost text ink is at x 214.

This also raises the cut share (C6).

### C2 · should · reception · the ghat and the diya row, lower right (x 520–1032, y 1638–1810)

**Problem.** The object is five identical lamps on three ruled shelves:
- Each lamp is a bowl of 70 × 22 px with a flame of 21 × 39 px.
- The lamps sit at an even 88 px pitch on the top of three 5–6 px slits, each 440–510 px long and 46 px apart.
- Two short risers sit at the left ends.

It reads as shelves or a staircase icon carrying the stock Diwali lamp row, not as a Braj ghat. A lamp with its flame
is about 70 px tall, one and a half times a step's 46 px rise. A lamp should be a fraction of a step's height.

This is the weakest object in the suite. It is the generic "Indian" motif that P18 exists to prevent, and the one a
client is most likely to call a Diwali greeting (P18; P8; A9 scale, borderline).

**Fix.** Keep the slate's "row of cut diyas" but make it specific. Either option works.
- **Preferred: deepdaan on the Yamuna.** Five to seven leaf-cup lamps (dona) floating in a loose drifting line,
  as at the Vishram Ghat aarti:
  - bowls 36–46 px wide;
  - pitch varied between 60 and 110 px, with one lamp set a little lower;
  - cut ripple and reflection slits under each lamp.
- **Alternative: a ghat with mass.**
  - Cut the risers as shadow bands 14–20 px tall, so that the treads read as stone slabs, not as ruled lines.
  - Reduce the bowls to about 40–45 px.
  - Group the lamps 3 + 2 on two steps.
  - Add a chhatri edge at the right if it fits the slot.

### C3 · should · sangeet · the moon, lower right (centre about (812, 1639), 183 px across)

**Problem.** The moon is a slit ring holding 11 separate rounded "seas" of similar size (10–60 px), scattered evenly
over the disc. It reads as a spotted biscuit or a ball. It sits at the foot of the card and is small: 9.5% of the
card's height (P18).

**Fix.**
1. Enlarge it to a radius of 115–120 px, centred at about (790, 1600).
2. Replace the 11 seas with two or three connected, irregular maria grouped in the upper-left half (the hare of
   शशांक), covering about 30% of the disc. Leave the rest of the disc uncut.
3. Turn the ripple slits below it (y 1768–1802) into a broken column of reflection slits under the moon, so that it
   reads as moonrise over the Yamuna.

### C4 · should · haldi · the marigold bushes, lower right (y 1580–1870)

**Problem.** The plants read as dandelions or alliums, and the profile heads read as acorns:
- each plant is about 290 px tall;
- most are one bare slit stem of 135–195 px under a single dotted-ring head.

A marigold bush is compact and leafy, with many ruffled pom-pom heads (P18; P8).

**Fix.**
1. Cut compact bushes 180–220 px tall.
2. Cut pinnate foliage: a midrib slit with 5–7 pairs of small leaflet nicks.
3. Put 5–7 heads per bush at varied heights, on short stems.
4. Cut each head as two or three concentric scalloped rings of short petal nicks, 40–55 px across.
5. Drop the profile heads, or recut them as a cup with a ruffled rim.

### C5 · should · wedding · the lotus pond, lower right (x 650–950, y 1560–1870)

**Problem.** The open lotus is a fan of about 11 narrow radiating petal slits, so it reads as a palm fan or a
scallop shell. The pads read as pies, because their notches are wedge cut-outs (P18).

**Fix.**
1. Recut the flower as a side-view lotus: 5–7 broad pointed petals in two tiers forming a cup, each petal about
   35–45 px wide at the belly and 70–90 px tall.
2. Add a closed bud on a second stem.
3. Cut each pad as a near-circle with one narrow V-notch of 20–30° and a few radiating vein slits, instead of a
   wedge.

### C6 · should · the suite · the share of the card that is cut (every card)

**Problem.** Only 4.63–4.95% of each card is cut, so the white sheet is 92–95% of the card. P3 asks for one ground at
50–77%. AD16 asks for "one lace-like cut panel". What is cut here is a sparse outline.

Each function's colour and mood live only in the underlay, which is a trace on this suite:
- the sangeet does not read as night;
- the sangeet and the reception (indigo and aubergine on 5% of the pixels) look alike at phone size.

The slate's own rule ("the sheet stays white") is part of the cause (P3; the per-card moods in the slate).

**Fix.**
1. Cut the kadamb canopy as lace: broad leaf holes and ball-flower rosettes filling the bottom-left mass at about
   35–40% cut (see C1).
2. Cut the creeper's leaves as open leaf shapes instead of slits.
3. Enlarge each object (C2–C5, C7).

The target is a cut share of about 10–15% per card. The full P3 band (sheet at 77% or less) would need lace along
the whole border, which the slate's asymmetric grove rules out. Accepting the remaining gap is the AD's call.

### C7 · should · haldi, mehendi, sangeet, reception · the band between the last text line and the object

**Problem.** On every function card, empty paper separates the last line from the object:

| Card | Last line ends (y) | Object starts (y) | Empty paper |
|---|---|---|---|
| Haldi | 1188 | 1580 | 392 px |
| Mehendi | 1122 | 1600 | 478 px |
| Sangeet | 1066 | 1549 | 483 px |
| Reception | 1122 | 1638 | 516 px |

That band is 5–6 times the largest gap inside the text block (81 px). So the card's one changing variable reads like
a footer, cut off from the card. The designer lists this as a weak point (P1 one hero that leads; P20 each function
changes one variable that you can see).

**Fix.**
1. On the function cards only, lift the object slot's top from y 1540 to about y 1360, and scale each object about
   1.4× into the taller slot. The text above still clears it by at least 170 px.
2. Trim those cards' site `textZone` to h 60 (y up to 1286), so that the website's text stays clear of the taller
   objects. The importer's floor for event-led cards is 50 × 30%.

The band then falls to about 170–290 px.

### C8 · should · all five cards · the date line (wedding ink y 1180–1222; function cards y 826–868)

**Problem.** The date is set in Libre Caslon Display at 44 px. At that size the face's hairlines go to about 1 px,
so the date is visibly lighter than the Tiro details below it, on every card and on the phone. Ink coverage:

| Line | Ink coverage |
|---|---|
| Date | about 14% |
| Time | 18–19% |
| Venue | about 20% |

On the film's poster frame (frame 0, the WhatsApp preview) the date is the faintest element. The hierarchy inside
the details is inverted: the most important fact is the weakest line (P11; P13; brief §6.4, poster safety). The slate
specifies this face and size, so the change has to be reported to the slate.

**Fix.** Set the date in Tiro Devanagari Sanskrit roman at 44 px with `lnum`, like the details. This keeps three
families and four sizes. With the 16–18 px gap to the time line it then leads the details block by position and
size.
Do not raise Caslon to 56 px or more: that adds a fifth size (A20).

### C9 · should · wedding (and film) · the invocation ॥ श्री गणेशाय नमः ॥ (ink y 120–157)

**Problem.** The invocation's top sits 24 px above the film's safe line (y 144):
- at the film's start, its headline at about y 128–131 is under the WhatsApp viewer's top bar;
- during the open's 1.03 push-in it rises to about y 95.

A sacred line clipped by the app's bar is the wrong first impression (brief §6.4 safe areas). Separately, its ink is
centred at x 544.5, 4.5 px right of the axis. Every other line is within 1 px, apart from Keshav at +4, which is
optical.

**Fix.**
1. Move the invocation down 48 px, so that its ink top is at y 168 or lower. That is y 144 or lower under the
   1.03 push-in.
2. Take the space as follows:
   - invocation-to-title gap 50 → 34 px;
   - title-to-hosts gap 59 → 47 px;
   - the rest of the block moves down 20 px, so the venue's ink ends at y 1353.
3. Re-run `SJ.validate`. If the venue comes within 40 px of the lotus, trim the two 101 px name gaps to 96 px.
4. While moving it, shift the line 4–5 px left.

### C10 · should · all five cards · the creeper's tendril spirals at (805–855, 60–100) and (955–1000, 733–775)

**Problem.** The turns of each spiral leave paper corridors of about 2 px, below the slate's floor ("every bridge is
at least 4 px wide"). A 1 px erosion of the paper mask detaches three pieces on every card, at (820, 75), (826, 87)
and (975, 751). Cut by hand, these strands would tear or flop.

`SJ.validate` misses them. It measures the distance between different holes and never checks the width of paper
inside one hole's spiral (A6, P8, the slate's craft rule). The top spiral also reads faintly as a letter "e" at zoom.

**Fix.**
1. Space the turns at least 9 px centre to centre with the 5 px slit, which leaves at least 4 px of paper. Or end
   each tendril after one open turn.
2. Add a check to `SJ.validate` on the width of paper inside a single hole: erode the paper mask by 2 px and fail if
   a new component appears.

### C11 · should · design.json, every card's site block · `palette.accent2`

**Problem.** `accent2` is set to the full underlay colour on every card:

| Card | accent2 now |
|---|---|
| Wedding | sindoor #b5281f |
| Haldi | turmeric #e0a526 |
| Mehendi | #5d6b2f |
| Sangeet | #1f2a44 |
| Reception | #4a2340 |

STUDIO.md says the website fills its couple-photo placeholder with `accent2`, "so pick a quiet colour from the card's
own art, such as its wall or paper tint". The wedding and haldi placeholders would be loud blocks of red and yellow,
and the sangeet and reception placeholders heavy dark slabs (STUDIO.md, site block).

**Fix.** Use about 20% of each underlay over the sheet (or over white, for the two dark ones):

| Card | New accent2 |
|---|---|
| Wedding | #e7c9c1 |
| Haldi | #efe2c3 |
| Mehendi | #d5d6c5 |
| Sangeet | #d2d4da |
| Reception | #dbd3d9 |

### C12 · could · film block · the length

**Problem.** The film runs 66.0 s: 21 bars at 3.143 s, made up of open 3, five cards of 3, 3, 3, 4 and 3, and close
2. That is 1 s over the brief's 45–65 s target for a five-card suite (§6.3).

**Fix.** Add `"bars": {"wedding": 3}` to the film block, which gives 62.9 s. The wedding card is already on screen
for the 9.4 s open and in the held close, so its own scene can be shorter.

### C13 · could · haldi · the turmeric underlay #e0a526

**Problem.** The underlay is 1.94:1 against the sheet. The 5 px slits make this the palest art in the suite, and in
greyscale the haldi grove fades to light grey (P21: the greyscale copy should still read; this applies to art, not
text).

**Fix.** Deepen the underlay to about #c98a12 (2.6:1). It still reads as turmeric, and it is never used for text.

### C14 · could · all five cards · the creeper's top (y about 60–150, x 805–990)

**Problem.** The creeper starts in a free curl about 16 px below the frame margin and ends in a point in mid-air at
about y 1500, so it is rooted nowhere. A bel convention allows this, but a client may read it as hanging from nothing
(A9-adjacent).

**Fix.** Extend the top stem 16–20 px so that it meets the frame margin (y 44), as if it came over the top edge. Then
the curl is its growing tip, not its start.

### C15 · could · all five cards · the creeper's five-petal flowers

**Problem.** At sheet and phone scale the round petal holes read as dot clusters, not flowers (P6: one level of
detail).

**Fix.** Elongate each petal hole into a teardrop about twice as long as it is wide (for example 12 × 6 px),
radiating from a solid centre, or enlarge the flower 1.5×.

### C16 · could · the suite · the time style

**Problem.** The suite mixes two time styles. The wedding card uses "9 pm" and "4:30 am", while the function cards
use "At 10:30 in the morning", "From 3 in the afternoon" and "From 7:30 in the evening". One suite should use one
style (P20 one date block). The slate wrote both.

**Fix.** Report to the slate and choose one style. The am/pm style fits every card on one line, and it brings the
haldi time back to one line: "At 10:30 am · Brunch to follow" (30 characters).

### C17 · could · wedding · the groom's parents (ink y 1033–1120)

**Problem.** "son of Smt. Seema & / Shri Vinod Bansal" ends its first line on the ampersand. The break is the
slate's.

**Fix.** Break the line as "son of Smt. Seema / & Shri Vinod Bansal" (17 and 19 characters), so that the connector
opens the second line.

## Checklists (my reading; the finding is cited where an item fails)

**A1–A25.** No item fails.

| Item | Reading |
|---|---|
| A1 | Pass: one flat sheet plus one flat underlay and one ink per card; not a ramp. |
| A2 | Pass: vignette 0, no glow. The only shadow is the 1.5 px hairline at 22%. |
| A3 | Pass. |
| A4 | Pass: #f3f1ea is not the AI haldi wash, and the ground is not pure white. |
| A5 | Pass: the lamps and leaves are hand-cut repeats with seeded nicks, and nothing is mirrored. |
| A6 | Pass: one paper component per card, so no islands. The 2 px strands are C10. |
| A7 | Pass at 300%. |
| A8 | Pass: one cut family and no `ink` filter. |
| A9 | Pass: the lamps rest on the top step with a 5–6 px bridge. The creeper's free start is C14. |
| A10 | Pass: kadamb, creeper and one object per card; at most one listed motif per card (the lotus, the lamps); 0 cut pixels in the site zone. |
| A11 | Pass: the parrots are birds; there are no figures and no deities. |
| A12–A13 | Pass. |
| A14 | Pass: the invocation appears once, at the top. The spirals read as tendrils, but see C10. |
| A15 | Pass. |
| A16 | Pass: 21 April 2027 is a Wednesday, the 22nd a Thursday, the 23rd a Friday and the 24th a Saturday (computed). There are no placeholders and only one date format. |
| A17–A19 | Pass. |
| A20 | Pass: three families; four sizes per card (140/96/44/40). |
| A21 | Pass. |
| A22 | Pass: one grain per paper (2.5% on the underlay, 1% laid on the sheet). |
| A23 | Pass. |
| A24 | Pass: each function changes the underlay and the object. C6 covers how little of that shows. |
| A25 | Pass: fades only, frame 0 is the poster, and the close holds. The parallax drift is under 0.5 px. |

**P1–P25.**

| Item | Reading |
|---|---|
| P1 | Wedding yes. On the function cards the object reads as a footer (C7). |
| P2 | Yes: calm ground is 92–95%. The wedding's text zone is 62 × 63%, above the importer's floor. |
| P3 | **No (C6).** |
| P4 | Yes. |
| P5 | Yes: the asymmetry is deliberate. |
| P6 | Yes, apart from C15. |
| P7 | Yes: seeded scissor runs and 1–2 px nicks, deterministic. |
| P8 | Stencil grammar yes. The motifs' own grammar no (C1–C5), and the strands are below the 4 px floor (C10). |
| P9 | Not applicable: no museum art, and `credits` is empty. |
| P10 | Not applicable: no foil. |
| P11 | Sizes yes (hero-to-body 3.5:1). The date's weight fails (C8). |
| P12 | Yes: `lnum` on Tiro, italic "with", good ampersands in Caslon and Tiro italic, no straight quotes. |
| P13 | Yes, with C8. |
| P14 | Yes: visarga U+0903; dandas U+0965; श्री, ल्द, ध्य, प्र and the ि, ी and ो matras correct in Tiro and Rozha at 300%; `lang` sa/hi; no tracking. |
| P15 | Yes. |
| P16 | Yes: 101/101 px around the 104 px wedding names; 76–86/71 px around the 72 px function-card names; all text at least 214 px from the side edges. |
| P17 | Yes: श्री गणेशाय नमः once, top centre, in Tiro, in sindoor; Smt./Shri throughout. |
| P18 | **No on the objects (C1–C5).** |
| P19 | Yes: weekday; "at" for the haldi and the pheras; "from" for the parties; venue and city; dress codes; "Brunch to follow". Three invitation lines run 35–37 characters, against the guide's "about 34"; not a finding, because they fit the column. |
| P20 | Yes, with C6 and C16. |
| P21 | Yes: every line reads on `sheet-phone.png`; details at 40 px; contrast 5.15:1 and up; greyscale reads (art: C13). |
| P22 | Yes. |
| P23 | Yes: live text with data-roles, three families, tracking at most 0.14em, no small low-contrast lines. |
| P24 | Yes: all vector. |
| P25 | Yes. |

## Film check (brief 6.3–6.5)

- **Length and order.** 66.0 s (C12). The order is chronological: mehendi (Wed 21), haldi (Thu 22 morning), sangeet
  (Thu 22 evening), wedding (Fri 23), reception (Sat 24).
- **First and last frames.** Frame 0 is the wedding poster with the names and the date. The close holds the names
  and the date, and they ink in left to right; that is the film's one name treatment. There is one transition type
  (fade).
- **Film block.** All as the slate: bhupali-santoor in F, seed 61, particles none on all seven scenes, vignette 0,
  shimmer 0, grain 0.025, parallax 0.2.
- **Sizes.**
  - Latin date, time and venue: 40–44 px.
  - Devanagari: 44 px and up.
  - Names: 140 and 96 px.
- **Safe areas.** All text sits inside x 214–864. The names and the date sit inside y 600–1300 on every card:

  | Card | Names (ink y) | Date (ink y) |
  |---|---|---|
  | Wedding | 623–931 | 1180–1222 |
  | Function cards | 683–754 | 826–868 |

  The one exception is the invocation (C9).
- **Layers.**
  - The underlay and the shadow are at depth 0 and the sheet is at depth 1, so the cast shadow stays with the
    underlay, as it should.
  - The 0.2 parallax gives about 1.2 px of relative slide at the corners and under 0.5 px of drift. That is
    consistent with two planes, and below what a phone shows.
  - The brief's T4 row says parallax 0 for AD16. The slate chose 0.2 deliberately (its risk 5), and it is within
    §6.5's cap of 0.25 for non-architecture. I accept it.
- **Raking light.** The treatment's raking light is listed as engine work "built centrally" and is not in
  `films/_engine` yet. The film is correct without it, but it currently shows no light move.

## Not findings: noted for the central pass and the culture review

- The cut-edge shadow is honest but invisible on a phone. It is a dip of about 10 luma levels, 1–2 px wide, inside
  the top-left edges of the cuts. This follows the slate's specification (1.5 px offset, 22%).
- **For the culture reviewer:**
  - The reception names the couple groom first ("Keshav & Vrinda", hosted by the Bansals). The designer reported this
    to the slate.
  - The haldi at Goyal Niwas, the bride's home, says "Turmeric and blessings for Vrinda & Keshav". Haldi is often
    held separately at each home, so the line implies a joint haldi; the family should confirm it.
  - "PRITIBHOJ" is the reception's only name on the card. Hindi-speaking guests will know it; whether to add
    "Reception" is the culture reviewer's call.
- The `<span style="margin-right:-.27em">` that tightens the space after नमः's visarga will not survive the Canva
  import. The gap widens by about 12 px, which is negligible.
- **The designer's self-review:**
  - It agrees with mine on every A item, on P3 "partly" and on P19.
  - I disagree on P8 and P18. The designer passes them; in my reading the five objects and the kadamb do not read as
    what they are (C1–C5). The designer's own weak points list most of this (the light haldi bushes, the ghat as
    shelves, the even lamp spacing, the stylised seas, the empty paper).
- Scratch measurements are in `work/S08/`: `lines.cjs`, `holes.cjs`, `band.cjs`, `connect.cjs` and `stale.cjs`, plus
  the crops.

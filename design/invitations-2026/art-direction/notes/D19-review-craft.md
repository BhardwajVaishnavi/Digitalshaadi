# D19 Calendar Leaf: craft review

Independent craft review of D19 (wedding and save-the-date). It is held to `research/brief.md` §2 (A1–A25, P1–P25),
§4 and §6.3–6.5, to STUDIO.md and to the slate entry. I did not make this design. Reviewer: craft. 7 December 2026.

**Verdict: ship after the musts and shoulds.** There are no musts. There are 5 shoulds and 6 coulds.

The idea is right, and most of it is carried with conviction:

- The red 13 at 460 px, the weekday in two scripts, the blue band and the names under the numeral make one date
  unit. It is centred to within 2 px and reads at every size.
- The facts are right and the Devanagari is shaped cleanly.
- Nothing on either card glows, shines or looks generated.

Four things fall short:

- **The tear-off half of the signature device does not work.** The stubs, staples and perforation do not register
  on a phone, and the stubs are not drawn to a perforated pad's own rule.
- **The composition.** Without the stubs, what remains is a big date on a white sheet under 372 px of empty grey
  board. The leaf sits low, and the board covers as much of the card as the paper does.
- **The save-the-date** sets its own message in its smallest size.
- **The main film** empties the leaf and refills it twice, mid-film.

Every fix keeps the concept, the type system and the date unit. By the pilot's minimum bar for finish (its ornament
reads at phone size), D19's type passes and its object does not yet.

## What I examined

| Item | Time (7 Dec, UTC) |
|---|---|
| `assets/leaf.js` | 00:15:58 |
| `wedding.html`, `save-the-date.html` | 00:18:58 |
| `films/19-calendar-leaf/` (`cards/`, `film.json`, `out/contact.png`) | 00:19:14–00:19:24 |
| `films/19-calendar-leaf-save-the-date/` (`film.json`, `out/contact.png`) | 00:19:39–00:19:44 |
| `design.json` | 00:23:56 |
| `out/` (both `.full.png`, `.art.png`, `.phone.png`, `.qa.json`, `check.json`, `sheet.png`, `sheet-phone.png`) | 00:23:59–00:24:04 |

**Nothing is stale.**

- Every render is newer than the HTML and `leaf.js`.
- `design.json` changed after the contact sheets were made. Its film block still equals the `style` written into
  both `film.json` files, so the contact sheets are current.
- `check.json` reports 0 problems and 9 warnings. All nine are font-box overlaps; the ink never touches (the gaps
  are measured below).

**Method**

- Looked at the sheets, the wedding `.full.png`, the phone sheet and the text-free art. The two `.art.png` files are
  byte-identical (md5 `b2adace8…`).
- Made a greyscale pair of the two cards.
- Made crops at 1.3–4× of the stub zone, a staple, the perforation's ends, the weekday line, the names, शुभ विवाह,
  the small print and the pad's corners.
- Measured from the pixels: the ink extents of every line, and the glyph gaps in the names.
- Measured the stub zone's luminance on `wedding.phone.png`, and the WCAG ratios of the art tones.
- Ran k-means (6 clusters, 64×64, fill) on both cards.
- Read `films/make-film.cjs` and `films/_engine/invite.js` to explain what the contact sheets show.
- Looked at the pilot's wedding phone render, for finish only.

Scripts and crops are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D19/`.

## Facts and script: correct

- **The date.**
  - 13 June 2027 is a Sunday (1 June 2027 is a Tuesday).
  - SUNDAY and रविवार match it on both cards.
  - `Leaf.checkDate()` guards the month, the numeral and both weekdays.
- **The words.**
  - The names, the parents, "Baraat at 8 pm · Pheras at 11 pm" ("at" for both), "Aamrai Lawns, Civil Lines,
    Kanpur", "Kanpur, Uttar Pradesh" and "Invitation to follow" are all verbatim from the slate.
  - The wedding card has ten lines. The longest is the slate's request line, at 35 characters.
- **The Devanagari** (P14).
  - रविवार and शुभ विवाह are set in Hind 600, `lang="hi"`, letter-spacing 0, line-height 1.5.
  - At 3× the ि sits before व, the ु sits under श, and the shirorekha is unbroken.
- **For the culture review, not judged here:** slate risk 6 (Jyeshtha, and a large 13 for some UP families).

## Strengths to keep

- **The date unit.**
  - The band, weekday, numeral and names share one condensed lining family and all sit inside y 600–1300.
  - The ink centres are 539.0 (JUNE 2027), 538.0 (13) and 539.5 (names).
  - JUNE 2027 sits 13 px from the band's top edge and 15 px from its bottom.
  - The numeral is commanding at every size, and the names read with it, as the slate wants.
- **Type economy.**
  - Two families, four sizes (460, 120, 64 and 40 px), lining figures and real ampersands.
  - "Ta" is kerned: the a tucks under the T, making one 86 px ink run.
  - The smallest line is 40 px.
- **Contrast.**
  - Black lines measure 15.8–15.9:1, the red 5.0:1 at 64 px and above, newsprint on blue 8.5:1.
  - The greyscale copy reads, although the red numeral turns lighter than the names there.
- **Honest materials.**
  - Flat inks with no glow, gradient, metal or bevel. The newsprint and board grain is felt, not seen.
  - One script (`leaf.js`) draws both cards, deterministically (`Craft.rng(149)` and fixed filter seeds).
  - No `ink` filter on any straight edge.
- **Canva.**
  - Every word is live text with a role.
  - Tracking is 0.12em and 0.08em, under the 0.16em ceiling.
- **The film.**
  - The film block is exactly as brief 6.5 asks: particles none on all four scenes, vignette 0, parallax 0,
    shimmer 0, transition fade.
  - Frame 0 is the poster in both films, and both end on a held frame.
  - The save-the-date cut (12.2 s) is clean.

## Findings

Severity follows PRODUCTION.md:

- An A item that fails is a **must**.
- A P item that fails is a **should**, unless the P item is itself marked must.
- Breaking an explicit rule of STUDIO.md or PRODUCTION.md is a **must**.

### Should

**C1. Both cards: the tear-off device does not read on a phone, and the stubs ignore the perforation** (P8, P5;
slate signature device and risk 3)

- **Where.**
  - `assets/leaf.js`: `L.G.stubs.edges` `[536, 548, 556, 563, 569]`.
  - `L.stubs`: the `spec` shades, the 2.2 px offset shadow and the 1 px fringe.
  - Card y 372–580.
- **Problem.**
  - *It vanishes on a phone.*
    - On `wedding.phone.png` the stub zone (card y 372–515) is one flat strip, luminance 227 ± 3, with two grey
      dashes.
    - The torn edges differ from the paper by 10–20 levels, about 1.1:1. The perforation differs by about 18.
    - The stub tones step by only 1.02–1.04:1 (#e9e5da to #f3f1eb). The fringe is 1 px wide at 1.2:1.
    - These stubs are the half of the signature device that makes this a tear-off calendar rather than a big
      date. Without them the leaf reads as a notepad, or at a glance as a calendar icon: the clip-art risk the
      slate names.
  - *At zoom it reads as drawn lines.*
    - At 1.5–4× the five tears are near-parallel wavy lines across the full width, their means 6–12 px apart.
    - Each is a pale line over a 2.2 px grey offset copy of the stub: a drawn line with a drop shadow. Together
      they look like contour lines.
    - The front stub's bite (x 648–756) still reads as a hill on a horizon.
  - *The construction is wrong.*
    - A leaf torn off a perforated pad parts along its slot row. Its stub ends at the perforation's own height,
      toothed at the slot pitch, because each 6 px bridge tears into a small tab.
    - A stub leaves that line only where a hurried pull runs off it, usually from a staple.
    - All five stubs here end 11–44 px above their own perforation, with no teeth. The object's one construction
      rule is missing.
- **Fix.** Change `leaf.js`, so both cards change together.
  1. **The tear line.**
     - End three or four stubs on the perforation, at a mean y of 576–584 instead of 536–569.
     - Tooth them at the 12 px pitch: a 1.5–2.5 px tab at each bridge, seeded ±0.5 px, over today's slots.
     - Make yesterday's stub, at the back, the cleanest.
     - Keep at most one tongue, hanging 14–20 px below the line over the band's top edge.
  2. **One hurried tear.**
     - Make the front (oldest) stub a rip that starts just under one staple and runs diagonally down to the
       perforation at the far edge. With C2's geometry that is about (330, 300) to (990, 560).
     - Draw it in 4–6 straight, jagged segments, not a smooth curve.
     - It is the one deliberate asymmetry P5 allows, and it reads at 0.36.
  3. **Tones, not lines.**
     - Neighbouring stubs at least 1.05:1 apart; the front stub at least 1.25:1 against today's leaf. For example:
       #dcd6c8, #e3dfd2, #eae7dd, #efede5, then #f3f1eb.
     - Widen the lighter fibre margin from 1 px to 2.5–3 px.
     - Drop the 2.2 px offset copy, which doubles every edge into a drawn line, or cut it to a 1 px line at 10%.
  4. **Check.** On `wedding.phone.png`, at least three distinct torn edges show in the stub zone.

**C2. Both cards: 372 px of empty board heads the card, and the board covers as much of it as the paper**
(composition and colour balance; P3 at its floor)

- **Where.** `L.G.pad.y` = 372 (the slate puts the stubs at y 144–560). Card y 0–372, and the margins.
- **Problem.**
  - *The board dominates.*
    - The card opens with 372 px of flat #8a8985, 19% of its height, with nothing on it.
    - With the margins, the board is 38% of the card.
    - By the brief's own k-means it is the largest cluster on the wedding card: 40.1%, against 39.5% for the
      newsprint. The pixel count puts the newsprint at 52%, just over P3's 50% floor.
  - *It changes how the card reads.*
    - The leaf sits low, with 372 px of board above it and 120 px below.
    - The head looks like a space waiting for the picture a kitchen calendar carries there.
    - A tone the slate keeps for art sets the card's mood, and this is the coldest wedding card in the
      collection.
    - At WhatsApp size the card reads as a calendar photographed on a grey backdrop, not as the leaf itself.
  - *Why it happened.* Round 2 moved the pad down to hide an empty stub zone. With C1 that zone has something to
    show, so the pad can come back up.
- **Fix.**
  - Raise the pad's top edge from y 372 to about y 250. The head becomes about 13% of the card, and the board falls
    to about 32%.
  - Put the staples about 36 px under the new edge (y ≈ 286).
  - Fill the taller stub zone (y 250–580) with the C1 stack.
  - The slate's optional invocation (risk 7, y 150–200 on the board) still fits above the pad.
  - The perforation, the band and everything below stay where they are.

**C3. Save-the-date: the card's own message is its smallest line** (P11 hierarchy, P20 pair logic)

- **Where.** `save-the-date.html`.
  - "Save the date": `title`, Hind 600, 40 px, top 1324, ink 1332–1359.
  - The city and the note below it, ink ending at 1463.
  - The empty leaf from y 1463 to 1800.
- **Problem.**
  - *The hierarchy is upside down.*
    - "Save the date" is the same size as "Kanpur, Uttar Pradesh" and "Invitation to follow".
    - On the phone it is a 14 px line under a 166 px numeral.
    - The card's purpose reads as small print.
  - *The foot looks unfinished.*
    - The three lines end at y 1463. The lower 337 px of the leaf (18% of the card), plus the 120 px of board under
      it, read as unfinished rather than as the slate's "long calm foot".
  - *The pair does not rhyme.* The wedding card gives its function line (शुभ विवाह) the ladder's 64 px step; the
    companion does not.
- **Fix.**
  - Set "Save the date" where शुभ विवाह sits on the wedding card, and at its size: Hind 600, 64 px, press black,
    top 1306. Its ink then runs about 1319–1365, about 50 px under the names.
  - Set the city and "Invitation to follow" at 40 px, starting about 30 px below it. They end at about y 1475.
  - The card still has four sizes, and about 325 px of calm foot.
  - The slate puts "Save the date" in the 40 px small print, so this needs the art director's agreement.

**C4. Main film: the leaf empties and refills twice, and the numeral moves** (P25; brief 6.5 rules 5–7; the
slate's film treatment; brief 6.3 length)

- **Where.**
  - `films/19-calendar-leaf/out/contact.png` at 9 s and 21 s.
  - The `film.json` timeline: open 4 bars, wedding card 5 bars, close 3 bars.
  - The film block in `design.json`.
- **Problem.**
  - *The leaf goes blank.* The main film shows the same card in three scenes. At each change the engine crossfades
    a fully set leaf into a scene whose lines have not yet arrived.
    - At 9.0 s every line, the numeral and the names are at about 30%.
    - At 21.0 s the leaf is blank except for an empty blue band and a ghost 13.
    - Then everything arrives again.
  - *The numeral moves.* The numeral (role `date`) fades up with the engine's 12 px rise, twice. The slate says
    "the numeral never moves".
  - *Too many special treatments.* The names ink in twice, and शुभ विवाह (role `title`) is ink-wiped through the
    word in the card scene: three special treatments where rule 6.5.7 allows one.
  - *The effect.* A family forwarding the film sees the invitation empty and restart mid-film, with no cause
    (P25).
  - *The length.* The film runs 30.7 s, over brief 6.3's 20–30 s for a single with a save-the-date.
  - Frames 0–8 s and 23–30 s are good.
- **Fix.**
  - *Centrally, in the engine* (the designer's notes ask for this too): when consecutive scenes show the same card,
    carry the text through, with no transition and no re-reveal, as `close_full` already does for the
    save-the-date cut. The film then runs open → hold → close on one continuously set leaf.
  - *In `design.json`, if the central fix waits:*
    - Add `"bars": {"open": 3}`. The open becomes 6.9 s (its lines are in by about 2 s) and the film 28.4 s.
    - Or, with the art director's approval, since brief 6.3 writes `order: ["wedding"]`: set `"order": []` and
      `"bars": {"open": 5, "close": 4}`. The film then runs open → close in about 23.8 s (9 bars of 2.31 s plus
      the engine's 3.0 s cadence tail), with one same-card change instead of two, and no card scene to wipe
      शुभ विवाह.

**C5. Wedding: no air around the names, and no space between the groups** (P16; brief 4.3 spacing)

- **Where.** The `top` values in `wedding.html`: names 1162, title 1306, hosts 1411 and 1463, invite 1515,
  time 1579, venue 1631.
- **Problem.**
  - *The measured ink gaps are tight.*
    - numeral to names: 25 px
    - names to शुभ विवाह: 42 px
    - शुभ विवाह to hosts: 30 px
    - request to time: 28 px
    - the hosts' and details' lines: 15–17 px apart
  - *The brief asks for more.* P16 asks for one name-height of air (98 px) above and below the names. Brief 4.3
    asks for 58–154 px between groups.
  - *The result.*
    - The leaf reads as one run of centred lines from y 693 to 1674.
    - The names look jammed against the numeral's foot.
    - Meanwhile 26 px of the film's safe area goes unused: the venue's ink ends at 1674 and the limit is 1700.
  - *The slate's lock.* The date unit must stay inside 600–1300, with ten lines and a 460 px numeral, so the full
    P16 air cannot be had. Part of it can.
- **Fix.**
  - Move the names and everything under them down 11 px: names top 1162 → 1173, which leaves 36 px under the
    numeral.
  - Move the time and venue down a further 10 px: time 1579 → 1600, venue 1631 → 1652. That leaves 38 px between
    the request and the details.
  - The venue's ink then ends at about 1695, inside 1700.
  - Buying the rest of P16 by setting the numeral at about 430 px (24 px less height) is the art director's call. I
    would keep 460 px.

### Could

**C6. Both cards: the staples read as dashes** (slate signature device)

- **Where.** `L.stubs`: the crown is 116 × 3 px of #8a8985 over a full-length 114 × 2 px strip of #5e5d5a,
  at y 404–409.
- **Problem.** At 4× a staple is a flat bar with a darker bar under it: a dash with a drop shadow. At 0.36 it is a
  42 × 1 px grey dash, and the phone shows two minus signs rather than metal through paper.
- **Fix.**
  - Make the crown 4 px. That matches a 0.5 mm wire at the pad's scale of about 9 px/mm; the slate says 3 px, so
    this is the art director's call.
  - Let the bite show where the legs go into the paper: a 3 × 5 px mark of #5e5d5a under each end of the crown, in
    place of the full-length strip.
  - With C1, the front stub's rip starting at a staple says "staple" more clearly than any shading.

**C7. Both cards: the red plate's misregistration shows nowhere** (P7)

- **Where.** `.red{transform:translate(1px,1px)}` in both HTML files; the concept in `design.json` ("the red plate
  a fixed pixel out of register").
- **Problem.**
  - No red edge meets another ink, a rule or a knockout, so the 1 px offset cannot be seen, even at 4×.
  - The print logic the concept relies on for its human feel is therefore invisible. Only the stubs (C1) are left to
    carry it.
- **Fix.**
  - Let the blue plate show the register, as a cheap pad does: print the band 2 px off the trim, fixed. Move it from
    x 130–950 to x 132–952 (insets 42/38 px), and shift JUNE 2027 with it (+2 px), since a knockout moves with its
    plate. The band and the slot row are then visibly not concentric at zoom.
  - Or drop the claim from the concept.

**C8. Both cards: the weekday separator is a speck** (P12)

- **Where.** The `·` in "SUNDAY · रविवार": Big Shoulders 700 at 64 px, 5 px wide (ink x 549–553).
- **Problem.** At 0.36 the dot is under 2 px, so the phone line reads "SUNDAY रविवार" with a fleck between the
  words. The day's two names need a visible joint.
- **Fix.**
  - Use a separator about 10–16 px across, for example U+2022 in Big Shoulders 700, in red, at the line's 64 px.
  - Re-centre the line on the numeral. Its ink centre is now 542.5 against the numeral's 538.0.

**C9. Both cards: one text element in two families** (P23, Canva)

- **Where.** The `day` element: two Big Shoulders spans and one Hind span inside one `.tx`.
- **Problem.**
  - Canva's layer separation may give the whole line one font. Big Shoulders has no Devanagari, and Hind's Latin is
    wider and lighter.
  - The designer lists this as "to check in Canva".
- **Fix.** Split the line into two `.tx` elements, both `data-role="day"`, at the same top (679), both with class
  `red`.
  - "SUNDAY ·", right-aligned to end at x 553.
  - रविवार (`lang="hi"`), left-aligned from x 571.
  - Both positions keep the current ink. Keep the `data-part` attributes, which the date guard reads.

**C10. Both films: the poster frame lacks the weekday** (P25)

- **Where.** Frame 0 of both films. The `day` role arrives with the other lines.
- **Problem.** The poster, which is also the WhatsApp preview, shows the band, a 98 px gap and the numeral. The
  date unit is incomplete on the one frame most guests see.
- **Fix.**
  - Give the weekday line `data-role="date"`. The engine's poster keeps every `date` line from frame 0, and the date
    guard reads `data-part`, so it is unaffected.
  - The slate's film treatment lists the weekday among the lines that arrive, so this is the art director's call.

**C11. Website: an empty blue band, and identical art on both cards** (P22)

- **Where.**
  - `out/wedding.art.png` and `out/save-the-date.art.png` are byte-identical.
  - The band sits at y 596–676.
  - The site's `textZone` starts at y 36% (y 691).
- **Problem.**
  - The site sets its text below the band, so both site templates show a leaf with a blank blue bar at its head: a
    slot that looks unfilled.
  - The two templates are the same picture. (A24 is a suite test; for a single's companion the handbook asks for
    the same system, so this is no A24 failure.)
- **Fix.** This is for the art director and the site team. The card cannot move the band into the text layer: the
  renderer measures the month's newsprint ink against the text-free art, and would then report it at about 1:1.
  - Either the site pack gains a month slot on the band (newsprint ink, 64 px),
  - or only the wedding art is listed as a site template, and the site team is told so.

## Checklists, both cards (W = wedding, S = save-the-date)

**A1–A25** (any "yes" is a must): no item fails on either card.

| Item | Result |
|---|---|
| A1 | Two flat grounds, unrelated inks, no one-hue ramp. k-means: W #888886 40.1%, #efece5 39.5%, a text/paper mix 14.1%, red 2.5%, blue 2.5%. S is the same within 4 points. |
| A2 | No glow, bloom or vignette. The stubs' flat 2.2 px offset is noted in C1. |
| A3 | No metal gradient: no gold, and the staples are flat. |
| A4 | No known AI palette; neither ground is pure white or black. |
| A5 | Exact slot pitch, symmetric about x 540; the two staples identical. |
| A6 | No tessellating geometry to break. |
| A7 | No mush: at 4× every edge is crisp. |
| A8 | One stroke family; no `ink` filter. |
| A9 | Staples go through the stubs, and the stubs stack oldest in front. The stubs ending above their own perforation is noted in C1. |
| A10 | One object; nothing in the text zone. |
| A11 | No figures. |
| A12 | No cultural mash-up. |
| A13 | No Western stand-ins. |
| A14 | No pseudo-text; every word is live. |
| A15 | Not the background-blank product. |
| A16 | Weekday right; no placeholders; "at" for both ceremony times. |
| A17 | No boilerplate copy. |
| A18 | The leaf is the card's object, not icon furniture. Its tear-off cues must read (C1) or it drifts towards a calendar icon at phone size. |
| A19 | No type effects. |
| A20 | Two families, four sizes. |
| A21 | No raster art. |
| A22 | One paper, one grain, felt not seen. |
| A23 | Not a mock-up, though the grey head pulls that way (C2). |
| A24 | A test for suites; for this single's companion see C11. |
| A25 | Clean in frames 0–8 s and 23–30 s. The same-card dips are judged under P25 (C4). The music was not judged (contact sheets only). |

**P1–P25** (any "no" is a should unless marked must).

| Item | Result | Finding |
|---|---|---|
| P1 | Yes. | |
| P2 | Yes. | |
| P3 | At its floor. | C2 |
| P4 | Yes. #151515 is a neutral near-black, the slate's press black. | |
| P5 | No: the stubs. | C1 |
| P6 | Yes. | |
| P7 | Fixed and seeded, but the misregistration is invisible. | C7 |
| P8 | No: the tear rule. | C1 |
| P9 | Not applicable. | |
| P10 | Yes. | |
| P11 | W yes (the 460 px numeral is the slate's hero); S no. | C3 |
| P12 | Yes; the separator could be stronger. | C8 |
| P13 | Yes. | |
| P14 (must) | Yes. | |
| P15 | Yes. | |
| P16 | No. | C5 |
| P17 (must) | Yes on craft (one honorific system, no invocation in the universal sample); the rest is for the culture review. | |
| P18 | Yes. | |
| P19 | Yes. | |
| P20 | S's function line. | C3 |
| P21 (must) | Yes. | |
| P22 | Yes, with the band caveat. | C11 |
| P23 | Yes. | C9 |
| P24 | Yes. | |
| P25 | No: the main film's dips. | C4, C10 |

## For the record (not findings)

- **Fonts.** Big Shoulders Display and Hind are outside brief §4.1's list. That is the slate's choice; confirm both
  in Canva, or upload them to the Brand Kit, before import, as the slate and the designer's notes say.
- **QA overlaps.** The nine overlap warnings are font boxes. The ink gaps are 22 px (weekday to numeral), 25 px
  (numeral to names) and 15–17 px between 40 px lines.
- **Main film.** The weekday, शुभ विवाह and the small print arrive top to bottom within about 2 s, the layers
  separate cleanly, and nothing is cut off. With every line in group 3, the close holds the complete leaf. That is a
  sound work-around for the engine's group rules on a leaf whose hosts print under the names.

# S01 Rajwada Dusk: craft review

Independent craft review of the pilot suite (wedding, haldi, mehendi, sangeet, reception), held to
`research/brief.md` §2, §4 and §6 as strictly as a new design. Reviewer: craft. 6 December 2026.

**Verdict: ship after the musts and shoulds.**

The system is sound, the drawing is clean and visibly hand-built, and nothing needs a new concept. But
by the brief's own tests the suite fails:

- **A4** twice: the wedding's blush-parchment palette and the Haldi's one-hue wash.
- **A12** twice: the Sangeet's lanterns and the Reception's crescent over domes.
- **A6/A7** on the Mehendi keri.
- **A20** on every card.
- **A22** on the wall fields.
- **A25** in the film block.

Its detail type, rules and wedding layout are also below the film and phone minimums. Brief 6.4 asks
S01 by name to raise them.

**15 musts, 8 shoulds, 1 could.** Every fix keeps the jharokha, the motif script and the type
families.

## What I examined

| Item | Time (6 Dec) |
|---|---|
| `assets/rajwada.js` | 12:40 |
| `design.json` | 13:55 |
| `haldi.html`, `mehendi.html`, `sangeet.html`, `reception.html` | 14:01 |
| `wedding.html` | 14:05 |
| `canva.json` | 14:06 |
| `out/` (every `.full.png`, `.art.png`, `.phone.png`, `.qa.json`, `check.json`, `sheet.png`, `sheet-phone.png`) | 14:20, newer than every input |
| `films/01-rajwada-dusk/out/contact.png` | 15:14, newer than every input |
| `films/01-rajwada-dusk/film.json` | 15:30, rewritten with the same content |

S01 has no slate entry and no designer's notes. Its record is `design.json`, the cards and
`canva.json`. `check.json` reports 0 problems and 9 warnings.

**Method**

- Looked at the sheets, every card and its text-free art, the film's contact sheet, and greyscale
  copies of all five cards.
- Made 300–400% crops of the ornament, the hero lettering, every small line and the invocation.
- Ran k-means (6 clusters on 64×64, as A1 says) and hue-band pixel shares on every card.
- Measured ΔE76 against the brief's A4 sets.
- Took WCAG contrast from the renderer's `qa.json`, against the art under each line.
- Measured glyph-to-glyph gaps and grain from full-minus-art pixel differences.
- Measured the ogee opening's width at each height with `RD.archHalf`'s own Bezier.
- Computed the moon's age from the mean synodic month.
- Checked weekdays and windows against `research/notes/calendar-2027.json` (north).

Scripts and crops are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/`.

## Facts: all consistent and correct

| Card | Date | Time | Venue |
|---|---|---|---|
| Haldi | Thursday, 25 February 2027 | 10:00 in the morning | Courtyard, Kesar Bagh Palace, Udaipur |
| Mehendi | Thursday, 25 February 2027 | 4:00 in the afternoon | Lakeside Lawns, Kesar Bagh Palace, Udaipur |
| Sangeet | Friday, 26 February 2027 | 7:30 in the evening | Durbar Hall, Kesar Bagh Palace, Udaipur |
| Wedding | Saturday, 27 February 2027 | Baraat at 7:00 in the evening; Pheras at 9:30 | Kesar Bagh Palace, Lake Pichola Road, Udaipur |
| Reception | Sunday, 28 February 2027 | 8:00 in the evening onwards | The Terrace, Kesar Bagh Palace, Udaipur |

- **People.** Hosts: Mrs. Sunita & Mr. Rajesh Sharma. Groom's parents: Mrs. Meenakshi & Mr. Arvind
  Rathore. The couple, Ananya and Vihaan, are named the same way on every card.
- **Weekdays.** All four are right.
- **Calendar.** All four dates are north consensus dates. 27 Feb is a recommended north wedding date
  ("Peak Phalgun Saturday", `suite_week_ok: true`). The week sits clear of every north window: Kharmas
  ends 14 Jan and resumes 15 Mar. No muhurat is recorded for 27 Feb, so 9:30 pm is the family's own
  time, as brief 3.0 wants.
- **Invocation.** `॥ श्री गणेशाय नमः ॥` uses U+0965 dandas with spaces and the U+0903 visarga. It is
  `lang="sa"`, set in Tiro Devanagari Hindi, untracked, at line-height 1.55. Shaping is clean at 300%.

## Strengths to keep

- **One idea, carried with conviction.** The jharokha at dusk comes in five colourways from one motif
  script (`assets/rajwada.js`) and one arch geometry. Each function changes the colourway and the
  object in the window (A24 passes).
- **Real drawing.** Crisp vector work with no glow and no generated imagery. The arch, eave, dome,
  chhatris and brackets line up (A9).
- **Block print.**
  - The butis carry seeded jitter and a fixed plate offset (P7).
  - The marigold toran is tied at real points with counted drops.
- **Restrained metal.** One foil element, flat, with a narrow swing and grain (A3).
- **Typography.**
  - Real small caps from Cormorant SC, lining figures in every date and time, and a good italic
    ampersand.
  - One serif in three styles plus one script and one Devanagari face (P11, P12).
- **Contrast.**
  - Every small line measures 5.1:1 or more against the art under it.
  - The large lines pass 3:1: the "&" at 3.73:1 and the Haldi title at 4.35:1.
  - Every card reads in greyscale.
- **Ready for the website and Canva.**
  - Every word is live text with a role and a group (P23).
  - The text-free art is complete and calm, with a clear window (P22).
  - The four function cards came through Canva as text.
- **The film's frames.** Frame 0 is the poster with names and date, one transition type (the ogee arch)
  runs throughout, and the film ends on a held frame (P25).

## Findings

Severity follows PRODUCTION.md:

- An A item that fails is a **must**.
- A P item that fails is a **should**, unless the P item is itself marked must.
- Breaking an explicit rule of STUDIO.md or PRODUCTION.md is a **must**.

### Must

**C1. Reception: the crescent and the palace** (A6, A12)

- **Where.** `reception.html`, layer `moon`:
  - the crescent at `translate(540 488) rotate(-28)`, drawn by `RD.crescent(33, 0.82, 0.34)`;
  - its moon-path strokes on the water;
  - the palace, `RD.lakePalace(540, 1612, 0.8)`.
- **Problem.**
  - *The geometry is broken.* The inner circle (r 27.1, centre 11.2 px right of the disc's) reaches
    38.3 px from the centre, 5 px past the 33 px disc. The even-odd fill therefore paints a sliver
    outside the moon, and at 300% the shape is a lopsided ring, not a crescent (A6).
  - *It reads as an Eid card.* The crescent sits centred in the ogee cusp, on maroon, over a skyline of
    seven onion domes on drums with needle finials (A12). Brief 3.10 lists "a crescent with a mosque
    silhouette" as the Nikah cliché, and a Hindu family would reject this card.
  - *That sky has no moon.* At 8 pm on Sunday 28 Feb 2027 the moon is 22.1 days old (51% lit, waning)
    and rises near midnight. The copy also says "under the stars".
- **Fix.**
  1. Remove the crescent and its moon-path strokes, and let the cusp be calm field.
  2. Redraw the palace as Jag Niwas on Lake Pichola:
     - long flat-roofed terraces in two or three tiers;
     - domes as shallow chhatri canopies, with no onion bulge (keep the side control points inside the
       base width);
     - a central dome of at most 32 × 18 px at s 0.8;
     - kalash tops (a bead and a point of 4 px or less) instead of the needles.
  3. If the lake needs light, reflect the five lit windows as short vertical strokes in #e3b977.

**C2. Sangeet: the five hanging lanterns** (A12)

- **Where.** `sangeet.html`, layers `lamp` and `lanterns`:
  - the kandil at the crown, `[540, 392, 414, 1.08]`;
  - four side lanterns, `[226, 414, 0.94]`, `[356, 360, 0.8]` and their mirrors;
  - all drawn by `RD.lantern`.
- **Problem.**
  - *It reads as Ramadan, not a Rajput sangeet.* The code calls them kandils, but each has an onion
    body with an ogee window cut-out, a domed cap and a three-strand tassel. Five of them on navy, under
    an onion dome and an ogee arch, make the Ramadan fanous picture (A12). Brief 3.4 and 3.5 list
    Moroccan lanterns and "lanterns on every card" as clichés, and 3.10 lists glowing lanterns as a
    Nikah cliché.
  - *It crowds the names.* The crown lamp ends at about y 587, 17 px above the names box (604).
- **Fix.**
  - Remove the five lanterns.
  - Light the architecture the way Udaipur's palaces are lit on a wedding night. This is brief 3.6's
    open lane: string lights drawn as objects, never as glow.
    - Rows of small flat bulbs along the eave, the dome's outline and the chhatris, all above y 350.
    - About 22 px apart, each a circle of r 5 in #e9b36a with a 3 px #a97d3c cap.
    - Grain on the bulbs, and no halo.
  - If a hanging object is wanted, use at most three Mewar glass hundis instead: a plain globe of r
    26–30 with a brass collar and chain, no window and no tassel. Keep the lowest point at least 60 px
    above the names line.

**C3. Wedding: the palette is the AI flatlay** (A4; A1 borderline)

- **Where.** `wedding.html`:
  - the wall field (`P.field` #e9d1bc, layer j);
  - the rose butis on it (`P.rose` #c98b78, `P.deep` #a8604f, layer o);
  - the site palette's `accent2`.
- **Problem.**
  - *The field is the AI parchment.* It is ΔE 2.3 from the AI-flatlay parchment #EAD6C2 that A4 names,
    and it carries maroon line work and type (#6e1a2b).
  - *The card is one warm ramp.* Its six k-means clusters run from #f1e9d7 to #b08382 (hue 43° to 2°).
    Two of them, #e3ceba (15%) and #e7d7c6 (8%), are ΔE 2.8 and 2.2 from #EAD6C2. A1 passes only
    because the ivory ground is flat (two ivory clusters, 63%).
  - *The brief asks for red.* Brief 3.8: North weddings are red or maroon with gold, and "pastel blush
    is now saturated by AI". Rajasthani is maroon, saffron and pink with gold.
  - *It is the most visible card.* It sets the suite and is frame 0 of the film.
- **Fix.**
  1. Make the wall field a flat sindoor #A3201B, the brief's North anchor (madder #A32B22 also works).
  2. Reverse the field's printing:
     - butis and the field's line work in ivory #F3EAD8 (6.3:1 on sindoor);
     - stems in antique gold #B48A46 as line, not foil;
     - drop rose and deep rose.
  3. Keep the ivory window, the maroon type and the foil arch rule. Set the connector (C7) in the
     maroon ink.
  4. Update the site palette (`accent2` to the new field).
  5. Re-run k-means: the clusters should split into an ivory group and a red group, with no blush
     mid-tones.

**C4. Haldi: the AI haldi wash** (A4)

- **Where.** `haldi.html`, the whole palette, and the toran
  `RD.toran([[150,356],[540,356],[930,356]], {sag: 78, drops: [3,4,3]})`. The palette:
  - paper #f7ecd3, field #efc96c, ink #6e1a2b, title #b04d17;
  - marigolds #e9a822, #d27c16, #e5761f and #c4511a;
  - leaves #5f7a3a and #43592a.
- **Problem.**
  - *One warm hue.* 96.8% of the card's pixels fall in one warm hue band (20–60°). All six k-means
    clusters sit on hue 28–48°, from #f6f0d9 to #d9bea7. That is the AI haldi wash A4 describes: "about
    95–97% of pixels in one warm hue".
  - *No green or rani.* Leaf green is 0.1% of the card and there is no rani, though brief 3.4 asks for
    turmeric with leaf green and a rani or magenta accent.
- **Fix.**
  - Hang mango leaves on the toran (brief 3.4 names the mango-leaf toran): three per swag between the
    marigold drops, each about 64 × 24 px in #4F6B33 with #43592a veins.
  - Draw the line work and set the text in dark leaf green #43592a (6.6:1 on the paper) instead of
    maroon.
  - Set the title "Haldi" in rani #C0267F (4.7:1), the card's one hot accent (P3).
  - Draw the marigolds in one orange, #e5761f, with the eye in rani or the line ink.
  - Target: the warm band at 90% of pixels or less, and green at 3% or more.
  - Update the site palette to match (C15).

**C5. Mehendi: the keri and the henna grammar** (A6, A7, P8)

- **Where.**
  - `RD.henna` and `RD.keriD` in `assets/rajwada.js`.
  - The keri pair at (238, 452), rotated 40° and mirrored.
  - The crown drop (y 409–526).
  - The scallops, `RD.scallops(RD.archD(-13, true, true), 148, 7.5, 4, 14)`.
- **Problem.**
  - *The echo is a scaled copy, not an inset.* It is the outline under `translate(-1s, 10s)
    scale(0.78)`. The gap between echo and outline is wide at the belly and closes to nothing at the
    neck, where the two lines touch and kink at 300% (A6, A7).
  - *The spine floats.* The leaflet spine stops about 54s short of the hook's dot and ends in space.
  - *The henna grammar is broken.* It is drawn in three weights (2.4 px outline, 1.4 px scallops,
    1.15 px echo and ring) with filled petals. Henna is one line weight plus dots (P8; brief 3.5).
- **Fix.**
  - Draw the echo as a true parallel line 10 px inside the outline, stopping 12 px before the hook so
    it never meets the outline.
  - Run the spine into the hook and end it on the dot.
  - Redraw all the henna (keri, crown drop, scallops) in one weight, the suite's 2.4 px, plus dots of r
    2.5–3.5.
  - Use rani only for the dots and the flower's centre, with no filled petals.
  - Check at 300%.

**C6. Film: the film block** (A25, brief 6.5)

- **Where.** `design.json → film`.
- **Problem.**
  - *Banned particles.* `particles` is `{"wedding":"rose","sangeet":"flakes","reception":"none"}`.
    Flakes are banned as floating gold (brief 6.5 and 6.8), and `make-film.cjs` warns on them.
  - *Petals with no cause.* The wedding card draws block-print butis, not a rose or a plant, so the
    rose petals have no drawn cause. They tumble across the whole scene, and on the contact sheet one
    crosses the date at 39 s: a petal shower (A25; 6.5 rule 9).
  - *The architecture moves.* `parallax` is unset, so the engine moves the architecture at 0.25. Brief
    6.5 asks 0 for architecture, and T1 Gilded Light, the jharokha treatment, asks 0–0.1 and no
    particles.
  - *Settings left unset.* `vignette` is not set, and open, haldi, mehendi and close have no particles
    entry. Brief 6.5 asks for all of them every time.
- **Fix.**
  - Set the block to:

    ```json
    "particles": {"open": "none", "haldi": "none", "mehendi": "none", "sangeet": "none",
                  "wedding": "none", "reception": "none", "close": "none"},
    "parallax": 0,
    "vignette": 0
    ```

  - Keep `transition: arch`, `arch: ogee` and the yaman-sitar preset.
  - Re-run `make-film.cjs --contact-only` and confirm it prints no warning and the architecture holds
    still.

**C7. Wedding: the column breaks the film's band and the line limit** (brief 6.4, PRODUCTION.md,
P19, brief 4.3)

- **Where.** `wedding.html`, the text column from the invocation (top 536) to the address (bottom
  1608).
- **Problem.**
  - *The date is outside the band.* Its box sits at y 1363–1408, outside the y 600–1300 band where
    names and date must sit to survive square and 3:4 previews.
  - *Too many lines.* The card carries 14 lines (13 without the "&"); the limit is about 12.
  - *The names are too large.* They are 166 px, over the film's 96–160 px.
  - *Boxes overlap.* The invite and bride boxes overlap by 10 px (`check.json`).
- **Fix.** Rebuild the column to 12 lines with these box tops:

  | Top (px) | Line | Setting |
  |---|---|---|
  | 516 | Invocation | 34 px |
  | 590 | Hosts | Cormorant Garamond roman 34 px (C12) |
  | 636 | "request the honour of your presence" | 34 px italic |
  | 677 | "at the wedding of their daughter" | 34 px italic |
  | 735 | Ananya | 140 px, lh 1.1 |
  | — | "with" (connector) | 34 px italic |
  | about 955 | Vihaan | 140 px, lh 1.1 |
  | about 1117 | Parents, two lines | 34 px italic |
  | 1240 | Date | 40 px SC, .12em; the box ends by 1290 |
  | 1304 | Divider | moved here from above the date |
  | 1358 | "Baraat at 7 pm · Pheras at 9:30 pm" | 40 px |
  | 1420 | "Kesar Bagh Palace, Udaipur" | 40 px roman |

  - The connector follows brief 3.0 and 3.8, which word the bride's card "Ananya with Vihaan". If the
    "&" stays at 64 px, set the names at 130 px.
  - Lake Pichola Road moves to the WhatsApp message.
  - The ogee head limits how high the column can start. Inside the hairline it is about 360 px wide at
    y 525 and about 585 px wide at y 600.
  - Confirm the date's ink ends above y 1300 and that `check.json` shows no overlap.

**C8. All cards: details below the film minimum, and a lone city line under 34 px** (brief 6.4,
PRODUCTION.md, P21, STUDIO.md)

- **Where.**
  - Wedding: tops 1363–1570.
  - Function cards: date 1157 (Mehendi 1229), time 1220 (1292), venue 1292 (1364), "Udaipur" 1340
    (1412).
- **Problem.**
  - *Below the film minimum.* Brief 6.4 and PRODUCTION.md hold every card to 40 px or more for the date,
    time and venue, so they survive the 480p film at about 18 px. Brief 6.4 asks S01 by name to raise
    them.

    | Line | Wedding | Function cards |
    |---|---|---|
    | Date | 37 px SC, seen as 26.6 | 38 px SC |
    | Time | 34 | 36 |
    | Venue | 33 px SC, seen as 23.8 | 36 |
    | Address or city | address 32 | "Udaipur" 33 px SC |

  - *A lone line under 34 px.* "Udaipur" is a lone short line under the 34 px floor (P21, must;
    STUDIO.md). `check.json` warns on it on all four function cards.
- **Fix.**
  - On the four function cards, set:
    - date: 40 px Cormorant SC at .12em (about 610 px wide, inside the 718 px opening);
    - time: 40 px roman;
    - venue: 40 px roman;
    - "Udaipur": 40 px SC at .12em (about 182 px).
  - Set the wedding as in C7.
  - `check.json` should then carry no small-caps warning for these lines.

**C9. All cards: type sprawl** (A20, STUDIO.md "three or four sizes")

- **Where.** Every text line.
- **Problem.** More than four sizes per card:

  | Card | Sizes (px) | Count |
  |---|---|---|
  | Wedding | 166, 84, 37, 34, 33, 32, 31 | 7 |
  | Haldi | 212, 38, 37, 36, 34, 33 | 6 |
  | Mehendi | 192, 38, 37, 36, 33 | 5 |
  | Sangeet | 204, 38, 37, 36, 34, 33 | 6 |
  | Reception | 172, 38, 37, 36, 34, 33 | 6 |

  Sizes 1–2 px apart read as drift, not hierarchy (P11).
- **Fix.** One scale for the suite:
  - the hero: the wedding names at 140 px (C7), each function title as now;
  - 40 px: date, time, venue, city and the function cards' names line;
  - 34 px: everything secondary (invocation, hosts, invite, parents, note, dress code, hashtag).

  That gives three sizes per card. The wedding has a fourth only if its "&" stays, at 64 px.

**C10. All cards: the wall fields carry no paper tooth** (A22)

- **Where.**
  - The wall fields in layer j: wedding #e9d1bc, Haldi #efc96c, Sangeet #1a1f3c, Reception #43101d.
  - The paper, drawn by `RD.paper`.
  - The per-layer grain values.
- **Problem.**
  - *The fields are smooth.* High-pass noise (each pixel minus its 5×5 mean, in luminance, on
    `.art.png`):

    | Card | Field | Paper beside it |
    |---|---|---|
    | Wedding | 0.74 | 2.69 |
    | Haldi | 1.10 | 2.71 |
    | Sangeet | 0.33 | 1.51 |
    | Reception | 0.28 | 1.61 |

    At 400% the fields read as smooth vector fills laid on textured paper.
  - *Why.* The grain filter only punches holes through to the paper, and a field close in value to the
    paper shows almost nothing through them.
  - *The strengths vary.* Each layer has its own strength, from 0.12 to 0.20. A22 asks for one paper,
    one grain.
- **Fix.**
  - Give every ink field the paper's tooth: wrap the field group in a filter with `RD.paper`'s tooth
    and fibre.
    - Same `feTurbulence` settings.
    - A tint darker than the field on light cards and lighter on dark ones.
    - Clipped with `feComposite in="SourceAlpha"`.
  - Use one grain strength on every ink layer: 0.16, with the foil at 0.12.
  - Target: the field's noise within 25% of the paper's (about 2.7 on light cards, 1.6 on dark ones).

**C11. Wedding, Canva copy: the visarga is a colon** (P14, must)

- **Where.** `canva.json → wedding` (design DAHc9RGeoAk), the invocation line.
- **Problem.** `text_ok` is false. Canva's layer separation read the visarga as a colon, so the
  editable card reads नम: (U+003A) instead of नमः (U+0903). The HTML is right.
- **Fix.**
  - After the re-import that C3, C7 and C8 force, run `tools/canva-textcheck.cjs`.
  - Watch the parents line too: an import with a larger invocation dropped it before (DAHc9qTHGHY).
  - If the colon returns, keep the line in `fix_in_canva` and have it corrected by hand in Canva with
    the user's approval (brief 4.4).
  - The wedding cannot ship while `text_ok` is false.

**C12. Wedding, and the suite: small-caps tracking** (STUDIO.md 0.12–0.3em; brief 4.3)

- **Where.**
  - `wedding.html`: `.scm` (hosts, venue) at .05em and `.sc` (date) at .11em.
  - Function cards: `.sc` at .12em, and the names and city lines at .16em.
- **Problem.**
  - STUDIO.md sets small caps at 0.12–0.3em. Brief 4.3 gives +0.08 to +0.16em, and Canva's ceiling is
    0.16em.
  - The hosts and venue, at .05em, look cramped, and the date is at .11em.
  - Across the suite, small caps carry three trackings.
- **Fix.**
  - Track every small-caps line at .12em, which sits inside STUDIO.md's range and under Canva's
    ceiling.
  - In small caps at 34 px and .12em the hosts line would be about 629 px wide. That is wider than the
    ogee opening where it sits (about 585–617 px at y 600–620). Set the hosts in Cormorant Garamond
    roman 34 px instead (about 430 px).
  - Set the venue in roman 40 px, as on the function cards (C7).

**C13. All cards: too many colours** (STUDIO.md "3–5 colours per card", P3)

- **Where.** Each card's palette constants (the `P` objects and `:root`).
- **Problem.** Counting ground, field, inks and foil (not the paper-fleck tints):

  | Card | Colours |
  |---|---|
  | Wedding | 6 |
  | Mehendi | 7 |
  | Haldi | 11 |
  | Sangeet | 11 |
  | Reception | 11 |

  Many are near-duplicates that no print would carry as separate plates:

  | Card | Near-duplicates |
  |---|---|
  | Mehendi | #46521f and #55632a; #c2366b and #a82a5a |
  | Sangeet | golds #d4a95e, #d4ae68, #a97d3c, #e9b36a; roses #e7a58e, #e2b4a2, #c98b78 |
  | Reception | creams #f1e4d0, #f3ead8, #ecd7ab; roses #dfa894, #c98b78; darks #43101d, #360b16, #6a2535 |
  | Haldi | five oranges (#e9a822, #d27c16, #e5761f, #c4511a, #b04d17) and two greens |

- **Fix.** Cap each card at five flat colours plus the foil (ground, field, one line-and-text ink, one
  or two accents), and merge each family into one ink:

  | Card | Colours after the fix |
  |---|---|
  | Wedding (after C3) | ivory, sindoor, maroon |
  | Haldi (after C4) | cream, turmeric, leaf green, marigold orange, rani |
  | Mehendi | ivory, sage, olive #46521f, rani #a82a5a |
  | Sangeet | navy ground, navy field, cream #efe4cf, gold #d4ae68, rose #e2b4a2 |
  | Reception | maroon ground, maroon field (palace in the field colour), cream #f1e4d0, rose #dfa894, lamp gold #e3b977 |

  Keep every text colour at 4.5:1 or more, and update the site palettes.

**C14. All cards: rules below the film minimum** (brief 6.4, PRODUCTION.md, P10)

- **Where.**
  - `RD.LW.foil` (4.6) for the foil arch rule.
  - `RD.divider`: two 1.15 px rules 6 px apart, 104 px long, either side of the lotus.
- **Problem.**
  - Brief 6.4 and PRODUCTION.md hold every card to 3 px rules and 5 px foil rules, so they read on a
    phone and in the film (P10: foil rules 5 px or more).
  - The divider's rules are 1.15 px: about 0.4 px on a phone and gone at 480p, which leaves the lotus
    floating.
  - The foil rule is 4.6 px.
- **Fix.**
  - Set `RD.LW.foil` to 5.2.
  - Draw the divider as one 3 px rule either side of the lotus, with the same 104 px length and gap.
  - Leave the ornament's 2.4/1.15 px family as it is; it is P6's own example.

**C15. Haldi, site pack: accent contrast** (STUDIO.md 4.5:1)

- **Where.** `design.json → cards[HALDI].site.palette.accent` #b04d17.
- **Problem.**
  - STUDIO.md asks each site text colour to be at least 4.5:1 against the art inside the text zone.
  - The site sets the couple's names, the function title, the divider and the Maps button in `accent`
    (`docs/template-packs.md`).
  - #b04d17 measures 4.36:1 there and 4.02:1 at worst (4.56:1 on bare paper).
- **Fix.**
  - Use #a04415, which measures 4.73:1 at worst.
  - If C4 makes the title rani, use a rani dark enough for small text instead, such as #B0236F (5.40:1
    on the paper). Confirm the worst case is 4.5:1 or more, and set the site ink to the new text green
    #43592a.

### Should

**C16. Wedding: the invitation's register** (brief 3.0 and 3.8, culture-type.md §3.1, P17)

- **Where.** The invite line at top 669: "request the pleasure of your company".
- **Problem.**
  - The brief and culture-type.md give "request the honour of your presence" for a religious ceremony
    such as the Pheras. They keep "the pleasure of your company" for social events (Sangeet,
    Reception).
  - PRODUCTION.md's own example allows "pleasure" for a hotel function, so this is a should, not a
    must.
- **Fix.** Use "request the honour of your presence" / "at the wedding of their daughter" (35 and 32
  characters), 34 px italic, as in C7.

**C17. Wedding: the two time lines** (P19)

- **Where.** The time lines at tops 1421 and 1463: "Baraat at 7:00 in the evening" and "Pheras at
  9:30".
- **Problem.** Two adjacent times are set in two styles, one in words and one bare. The Pheras time has
  no am or pm.
- **Fix.** Use one line in one style: "Baraat at 7 pm · Pheras at 9:30 pm" (34 characters), 40 px, with
  lining figures (C7).

**C18. Wedding: air around the names** (P16)

- **Where.** "Ananya" (ink y 770–947), the "&" (950–1007) and "Vihaan" (1030–1163).
- **Problem.**
  - P16 asks for a name-height of air above and below the names.
  - Glyph to glyph, the invite line sits 29 px above "Ananya", the "&" 23 px above "Vihaan", and the
    parents 57 px below it.
- **Fix.**
  - With C7's column, keep at least 40 px of air glyph to glyph above "Ananya" and below "Vihaan", and
    at least 20 px either side of the connector.
  - A full name-height (about 130 px) does not fit inside this arch with twelve lines and the 600–1300
    band. So 40 px is the floor, not the goal: give the names any space the other fixes free.

**C19. Function cards: dress codes and the Reception's register** (P19; brief 3.0, 3.5, 3.6, 3.9)

- **Where.** The last line of each function card, and the Reception's opening.
- **Problem.**
  - The Mehendi and Sangeet have no dress code, though brief 3.5 and 3.6 make it part of both.
  - The Haldi writes "Dress:".
  - The Reception is set in the poster register (names, title, a "Join us" note). Brief 3.0 and 3.9 make
    it formal: hosts and an invite line, as the wedding has.
- **Fix.**
  - Add or correct the dress codes, all 34 px italic in the Haldi's slot, 64 px below the city (C20):
    - Mehendi: "Dress code: Garden festive";
    - Sangeet: "Dress code: Indo-western";
    - Haldi: "Dress code: Shades of yellow".
  - On the Reception, replace the "Join us" note with the hosts and invite lines:
    - "Mrs. Meenakshi & Mr. Arvind Rathore", 34 px roman;
    - "request the pleasure of your company", 34 px italic.

    On the groom's family's card the groom is named first (brief 3.0). Keep the card at 12 lines.

**C20. Suite: one grid** (P20, brief 4.3)

- **Where.**
  - The Mehendi column: its names line is at top 670, against 604 on the other three cards.
  - The line after the city: Reception hashtag at 1405, Haldi dress line at 1431, Sangeet hashtag at
    1457.
- **Problem.**
  - The Mehendi's whole column sits 66 px lower than the other cards'.
  - The gap from the city to the last line is 26 px on the Reception, 52 px on the Haldi and 78 px on
    the Sangeet, box to box. Brief 4.3 separates groups by 3–8% of the height, 58–154 px.
- **Fix.**
  - Set the Mehendi column on the same tops as the others (names at 604). Shorten the crown drop if it
    comes within 60 px of the names.
  - Put the last line of every function card 64 px below the city line, box to box.

**C21. Haldi, Mehendi, Sangeet: the notes** (A17 echo, PRODUCTION.md tone)

- **Where.** The note lines (top 961; Mehendi 1031):
  - Haldi: "Join us for a morning of / turmeric, marigolds and laughter";
  - Mehendi: "Join us for an afternoon of / henna, songs and chai by the lake";
  - Sangeet: "Join us for an evening of / songs, dholak and dancing".
- **Problem.**
  - "turmeric, marigolds and laughter" echoes A17's listed boilerplate, "love, laughter and haldi".
  - The three notes share one formula, "Join us for a [time] of X, Y and Z", with a three-item list each
    time. Across a suite that reads machine-written.
  - Each note breaks after "of", against the sense.
- **Fix.** Write each note once, by sense, without a three-item list, at most 34 characters a line. For
  example:
  - Haldi: "Join us to bless the couple / with turmeric and marigolds";
  - Mehendi: "Henna and songs by the lake, / with chai through the afternoon";
  - Sangeet: "An evening of music and dance / around the dholak".

**C22. Haldi, Sangeet: stroke family** (P6)

- **Where.**
  - `haldi.html`: leaf veins at `stroke-width` 1.1.
  - `sangeet.html`: the lit lattice at 3.2.
  - Until the fixes that remove them: the lanterns' 1.4 and 1.6 (C2), the Reception's 2 px moon path
    (C1) and the Mehendi's 1.4 px scallops (C5).
- **Problem.**
  - P6 asks for one stroke family across the suite, and `RD.LW` states it: a 2.4 px rule and a 1.15 px
    hairline.
  - The Sangeet's lattice is the heaviest line in the suite, heavier than the arch rule.
  - The Haldi's veins add a 1.1 px weight.
- **Fix.**
  - Set the lattice at 2.4 px and the veins at 1.15 px.
  - Draw anything new (C1, C2, C4, C5) only in `LW.rule` or `LW.hair`.

**C23. All cards: the parapet jaali's phase** (P5)

- **Where.** `RD.jaali(box, r 13)` in the parapet panels: box width 244 px, pitch r√2 = 18.385 px,
  starting at box.x − pitch.
- **Problem.**
  - 244 px is 13.27 modules, so the left edge cuts through a circle centre and the right edge cuts 5 px
    past one.
  - The panel does not resolve symmetrically, and the card's mirror symmetry breaks at its foot.
- **Fix.**
  - Start the lattice 2.5 px further in, at box.x − pitch + (box.w mod pitch)/2, so both edges cut the
    same way.
  - Or make the panel an exact multiple of the pitch (239.0 px).

### Could

**C24. Sangeet, Reception: the hashtag** (brief 3.0, 4.3)

- **Where.** "#AnanyaWedsVihaan" in Cormorant Garamond roman 34 px at .04em (Sangeet top 1457,
  Reception 1405).
- **Problem.** Brief 3.0 sets the hashtag in small caps or the sans, and brief 4.3 says never track
  lowercase.
- **Fix.** Set it in Cormorant SC 34 px at .12em (about 350 px), in the line ink. The CamelCase capitals
  stay capitals.

## Checklist summary (brief §2)

**A1–A25.** Fails: A4, A6, A7, A12, A20, A22, A25 (all musts).

| Item | Result | Notes |
|---|---|---|
| A1 | Borderline pass | Every card's clusters lie on one hue line, but each card has a flat ground of 63–69%. |
| A2 | Pass | No glow; the engine's vignette defaults to 0; every site backdrop is `none`. |
| A3 | Pass | |
| A4 | **Fail** | Wedding (C3) and Haldi (C4). |
| A5 | Pass | The butis' jitter is deliberate block print; the jaali's phase is under P5. |
| A6 | **Fail** | Crescent (C1), keri echo (C5). |
| A7 | **Fail** | Keri neck at 300% (C5). |
| A8 | Pass | One hand at 100%; the off-family weights are under P6. |
| A9 | Pass | |
| A10 | Pass | Each card is the frame plus one object. |
| A11 | Pass | |
| A12 | **Fail** | Lanterns (C2), crescent over domes (C1). |
| A13 | Pass | |
| A14 | Pass | |
| A15 | Borderline pass | Not glowing; each card carries its own object. |
| A16 | Pass | |
| A17 | Borderline | The Haldi note is an echo, not the listed line (C21). |
| A18 | Pass | |
| A19 | Pass | |
| A20 | **Fail** | 5–7 sizes per card (C9). |
| A21 | Pass | No raster art. |
| A22 | **Fail** | C10. |
| A23 | n/a | |
| A24 | Pass | |
| A25 | **Fail** | C6. |

**P1–P25.** Fails: P3, P5, P6, P8, P10, P11, P14 (in Canva only), P16, P19, P20, P21.

| Item | Result | Notes |
|---|---|---|
| P1 | Pass | |
| P2 | Pass | |
| P3 | **Fail** | C13. |
| P4 | Pass | |
| P5 | **Fail** | C23. |
| P6 | **Fail** | C22. |
| P7 | Pass | |
| P8 | **Fail** | Henna (C5). |
| P9 | n/a | No museum art; `credits` is empty. |
| P10 | **Fail** | 4.6 px foil (C14). |
| P11 | **Fail** | Sizes (C9). |
| P12 | Pass | |
| P13 | Pass | |
| P14 | **Fail in Canva only** | C11; the HTML passes. |
| P15 | Pass | |
| P16 | **Fail** | C18. |
| P17 | Pass | Register word under C16. |
| P18 | Pass | |
| P19 | **Fail** | C7, C17, C19. |
| P20 | **Fail** | C20. |
| P21 | **Fail** | "Udaipur" at 33 px (C8). |
| P22 | Pass | |
| P23 | Pass | |
| P24 | Pass | |
| P25 | Pass | The music's cadence was not checked: contact sheet only. |

## Film check (brief 6.3–6.5)

| Check | Result |
|---|---|
| Length | 63.0 s (45–65), 21 bars: open 3, haldi 3, mehendi 3, sangeet 3, wedding 4, reception 3, close 2. The order follows the dates. |
| Frame 0 | The finished poster with names and date. Pass. |
| Transitions | One type throughout (arch, ogee); no doors. Pass. |
| End | A held frame. Pass. |
| Particles | Rose on the wedding with no drawn cause, crossing the date at 39 s; flakes on the Sangeet. **Fail** (C6). |
| Parallax | Unset, so 0.25 on architecture. **Fail** (C6). |
| Vignette | 0 by the engine's default; set it explicitly (C6). |
| Text sizes | Date, time and venue at 32–38 px against 40. **Fail** (C8). Names 166 px against 96–160. **Fail** (C7). |
| Safe areas | All text inside x 235–846 and y 538–1608. Pass. Names and date inside 600–1300 on the function cards; the wedding's date is at 1363–1408. **Fail** (C7). |
| `make-film.cjs` warnings | One (Sangeet flakes); none after C6. |
| Contact sheet | Newer than every input; no full render was run for this review. |

## Not flagged, and why

- **`accent2` contrast on the five site palettes.** `docs/template-packs.md` defines `accent2` as the
  photo placeholder fill, and the site sets text on it with `readableOn()`. STUDIO.md calls all four
  "the site's text colours", which is a documentation conflict for the central team, not a fault in
  S01.
- **The ornament's 1.15 px hairlines.** They follow P6's own example family. I read brief 6.4's "rules
  and hairlines 3 px" as the typographic rules (C14).
- **"Durbar Hall".** It is the spelling Udaipur's City Palace uses.
- **Names line above the title on the function cards.** Brief 3.0's poster order puts the title first;
  here the names form a consistent kicker across all four cards. Left to the culture review.
- **Tone-on-tone fields.** On the Sangeet and Reception the fields merge with the ground in greyscale.
  This is deliberate tone-on-tone, and every line of text still reads in greyscale.
- **Haldi and Mehendi on the same Thursday.** The brief's sample family has the Haldi on Friday, but S01
  has no slate, the date is clear and the weekday is right. Left to the culture review.
- **The invite line at 35–36 characters.** It is within "about 34".
- **Function titles at 204–212 px.** They are slightly over "about 18% of the width" (194 px), but
  inside STUDIO.md's 120–220 px for scripts.
- **Font families.** Cormorant SC counts as the serif's small-caps style (P11), so each card has three
  families. The invocation is in Tiro Devanagari Hindi under `lang="sa"`. Tiro Devanagari Sanskrit
  would also do, but this line shapes identically in both.
- **Kerning.** The Pinyon pairs in "Ananya" and "Vihaan" are even at 300%. The "y" descender clears the
  "&" by 48 px.

## For the central team (outside S01's lane)

- **STUDIO.md and `docs/template-packs.md` disagree about `accent2`** (above).
- **The open scene leaves out the venue.** It shows groups 1–3 and the date only (`film.open_full` is
  set only for cuts). Brief 6.3's "names, date and venue readable in the first 10 s" therefore holds
  only through the Haldi scene, where the palace appears at about 12 s. A design cannot change this
  from its own film block.
- **`make-film.cjs` misses parallax on architecture.** It warns on parallax only above 0.25, not at
  0.25 on architecture, geometry or textiles.
- **The brief contradicts itself on hairlines.** Brief 6.4's "rules and hairlines 3 px" conflicts with
  P6's example family (a 2.4 px rule and a 1.15 px hairline).

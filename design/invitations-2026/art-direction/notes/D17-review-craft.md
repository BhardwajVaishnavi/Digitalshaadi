# D17 Two Inks: craft review

Craft reviewer, independent of the designer, 7 December 2026. Brief: `slate.json` D17 and `SLATE.md` §D17; the
designer's intent read in `D17-design.md` (not taken on trust: every number below was measured again on the renders).

**Looked at:** `out/sheet.png`, `out/sheet-phone.png`, both cards' `.full.png`, `.art.png` and `.phone.png`, greyscale
copies of both cards, zoomed crops (2× to 8×) of the lockup, both Kabir lines, the lens and its date, the names on both
cards, every small line, the rule, the disc edges and the lens tips, the film contact sheets (main and save-the-date
cut) and the exported film layers; `wedding.html`, `save-the-date.html`, `assets/twoinks.js`, `design.json`,
`out/check.json`, both `qa.json` files, `films/17-two-inks*/film.json` and `beats.json`.

**Renders are current.** Every file in `out/` (00:18:57–00:19:10) and both contact sheets (00:19:57, 00:20:06) are
newer than `wedding.html` (00:18:56), `save-the-date.html` (00:13:03), `twoinks.js` (00:11:50) and `design.json`
(00:14:53).

Crops, mock-ups and the measuring scripts are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D17/rc/`:
`pins.cjs` (pinhole share and clump size per ink), `radial.cjs` (ink lightness from disc centre to rim), `rows.cjs`
(text ink rows and gaps: full render minus art), `mock-std.png` (save-the-date foot alternatives at phone width).

## Verdict

**Ship after the musts and shoulds.** One idea, carried with conviction: two flat family inks and a plum overlap that
holds the date. The type is clean and the Devanagari is correctly shaped. It looks nothing like the pilot, and nothing
in it is generated imagery.

What keeps it from shipping now:
- **The print texture.** The "riso" grain is uniform single-pixel noise. At 100% it reads as a digital noise filter:
  salt on the vermilion and a starfield on the indigo (C1).
- **The film.** The engine's zoom-dissolve makes the flat discs visibly breathe at each cut (C2, central).
- **The save-the-date's composition.** The foot line is stranded and the label crowds the disc (C3, C4).
- **The wedding card's lower block.** It is one flat tier with too little space before the details (C5).
- **The website.** The wedding card cannot host a names-led site layout, so it was quietly made event-led (C6). This
  needs an art-direction decision.

Against the pilot as the minimum finish bar: the discs and lens match it once C1 is done. The wedding card's lower
block (C5) is below it.

Judgement on the concept, passed: at thumbnail the pair reads as a Venn diagram. That is the slate's idea, and the
unequal, off-axis discs (640 and 540 px, the indigo 80 px lower) keep it deliberate. Flat discs also stay clear of
"interlocked rings", the market's commonest symbol (`pin-other-functions.md`).

## Findings

**C1 · must · both cards · the three inks (vermilion disc, indigo disc, plum lens), all over**

- Problem: the riso grain is uniform single-pixel salt, not riso.
  - *How measured.* On `.art.png`, 10 px inside every edge. A pixel counts as bare when it is more than 75% of the way
    from the ink's L* to the paper's. Clumps are 4-connected.
  - *Size.* 93–96% of the pinholes are single pixels (median 1 px, 95th percentile 1–2 px), spread evenly at 9–15 per
    1,000 px. That is not the "irregular clusters of 1–3 px" the design notes describe.
  - *It changes from element to element.* Bare paper on the wedding card: vermilion 0.91%, lens 1.35%, indigo 1.40%
    (half-lifted 2.2–2.9%). On the save-the-date: vermilion 0.97%, lens 1.14%, indigo 1.64%.
  - *It is strongest on the dark inks.* Each speck on indigo or plum carries about 2.4× the contrast of one on
    vermilion (paper on indigo 8.8:1, on vermilion 3.65:1).
  - *What a viewer sees.* At 100%, the size that goes to Canva and the proof, the vermilion reads as salted and the
    indigo disc as a night sky of white stars. At phone width it is a fine grey noise.
  - *Two finishes for one ink.* The plum names and Kabir's line are flat beside the speckled plum lens.
  - This is the "uniform noise" tell and A22: grain seen rather than felt, and changing from element to element (also
    P7).
  - *Film risk (not rendered here).* Single-pixel specks twinkle when the close's 2.5% pull-back and the fade's 4% zoom
    resample them, and break up under H.264. That risks A25 boiling.
- Fix: retune `TI.riso` in `assets/twoinks.js`, identically for both cards:
  1. Set the fine noise to `baseFrequency` 0.3 with 2 octaves (now 0.62 with 3), so pinholes form irregular 2–5 px
     voids. Target: median clump 3 px or more, single-pixel clumps under 40%.
  2. Raise the table's threshold and narrow its half-lifted band (the 0.985–0.92 entries). Target: bare paper ≤ 0.5%
     on indigo and plum, ≤ 0.8% on vermilion, and half-lifted ≤ 1.5%. The dark inks need fewer holes for the same
     look.
  3. Make the same ink measure the same on both cards, within ±0.2%.

  Re-measure with `pins.cjs` (art.png, then the vermilion and indigo centres and radii). Judge at 100% and on the
  phone render: the discs should read as solid ink with a soft mottle and a few irregular voids. Leave the type
  untextured (Canva), which is fine once the ink grain is felt rather than seen.

**C2 · must (central, film engine) · main film · both fade transitions (about 9.1–10.0 s open → wedding, 22.4–23.3 s wedding → close)**

- Problem: the engine's `fade` draws the incoming frame scaled from 1.04 to 1.0 while it fades in
  (`films/_engine/invite.js`, line 402).
  - All three scenes share one disc art, so mid-fade two copies of the discs and lens, at different scales, sit on top
    of each other. The 23 s frame of the contact sheet shows a doubled rim round both discs and the lens.
  - In motion the pair shrinks into place at every cut: the "breathing lens" the slate rules out. That is A25 (geometry
    that breathes), and a zoom-dissolve is the template-video look of brief §6.8.
  - Nothing in `design.json` turns the zoom off. The save-the-date cut is clean only because a one-card cut runs into
    its close with no transition at all (`film.close_full`, line 493).
- Fix, central (the engine is shared):
  - Add a style option read at line 402, for example `fade_zoom` (default 1.04; D17 sets 1, a pure cross-dissolve),
    passed through by `make-film.cjs` as `transition_s` is.
  - Better: since the open, the wedding scene and the close share one art, hold the art layers still across the cut
    and fade only the text, the same thinking as the cut's no-transition close.
  - Check the master at 100%: no frame from 9 to 10 s or from 22 to 24 s may show a double edge.
  - The committed disc slide must start from a single, still pair.

**C3 · should · save-the-date · the foot: "Invitation to follow" (ink y 1654–1684) under "Lucknow" (1319–1349)**

- Problem: 304 px of empty paper (15.8% of the height) separates the foot line from everything above it.
  - Every other gap on the card is 18–45 px, and brief §4.3 asks for groups 3–8% of the height apart.
  - One 44 px line alone at the foot of an empty lower third reads as left over, not as a footer.
- Fix: move "Lucknow" down to join it as a two-line foot.
  - "Lucknow" top 1316 → 1598 (ink about 1601–1631); "Invitation to follow" stays at 1651.
  - The date unit then stands alone under SAVE THE DATE, and a two-line foot has the weight to hold the bottom.
  - Mocked at phone width in `mock-std.png`, right panel. The middle panel raises the foot line to about y 1430
    instead; that leaves the lower 28% empty and is weaker.

**C4 · should · save-the-date · SAVE THE DATE (ink y 946–975) under the indigo disc**

- Problem: the label clears the indigo disc's lowest point (y 916, directly over "DATE") by 29 px, but sits 37 px
  above "Saturday". It is closer to the disc than to the date it introduces, and it looks jammed under the disc
  (proximity; P16).
- Fix: move SAVE THE DATE down 14 px (top 942 → 956).
  - It then sits 43 px under the disc and 23 px over "Saturday", about the gap the date unit keeps between its own
    lines.
  - Nothing else moves, and the date stays inside y 600–1300. Shown in both mock panels.

**C5 · should · wedding · the lower block, names to venue (ink y 1154–1689)**

- Problem: below the names, every row is the same 44 px Regular indigo: the invite line, the six parent rows, the time
  and the venue.
  - The details people act on start only 54 px under the parents (2.8% of the height; §4.3 asks 3–8% between groups).
    The parents' own rows are 14–23 px apart, so time and venue read as the parents' fourth row.
  - P11 builds hierarchy from size, case and space. Here the slate's four-size ladder leaves only space, and there is
    not enough of it.
  - This block is the weakest finish on the card and below the pilot's: the pilot separates its details with small
    caps and italic.
  - Also: the names are 2.7:1 over this body, under P11's 3:1. The 200 px date numeral carries the hero ratio (4.5:1).
- Fix: move these up 20 px and leave the lockup, Kabir, time and venue where they are:
  - the discs: vermilion centre (436, 700), indigo (694, 780);
  - the text tops: lens date 653.5 → 633.5, names 1156 → 1136, invite 1316 → 1296, rule 1382 → 1362, parents
    1407 → 1387.

  The result:
  - Kabir clears the vermilion disc by 42 px, matching the 44 px between the lockup and Kabir.
  - The names keep 82 px of air above and below.
  - The date stays inside y 600–1300.
  - The details gap opens from 54 to 74 px (3.9%).

  If the size ladder may change, it is better to set the 44 px tier to 40 px on both cards. That is the film's Latin
  floor, and Kabir is a note, so 40 px is within §6.4. It does more:
  - the names become 3:1 over the body;
  - the time line shortens from 707 to about 643 px;
  - "Saturday" gains about 8 px at each side in the lens (now 24.8 px from its upper-left edge);
  - about 30 px more goes into the same gap.

**C6 · should · wedding · `design.json` site block (`emphasis: "event"`, textZone {8, 57, 84, 40})**

- Problem: the wedding card's clear area under the discs is 84 × 40% (y 1094–1862). That is short of P2's calm zone
  (about 70 × 60) and of the importer's names-led floor (55 × 45).
  - The entry was therefore made event-led, which has a 50 × 30 floor.
  - On the website, "event" means "a poster with the function as the headline" (`docs/template-packs.md`, line 102).
    The couple's names would be the second line of their own wedding template, against STUDIO.md (on the wedding
    card the names are the hero).
  - Moving lines cannot cure it. A names-led zone needs the discs' lowest point near y 1000, 71 px higher, and that
    pushes the lockup above the film's y 144.
- Fix: an art-direction decision, recorded in `D17-fixes.md` for the site pack. Either:
  - (a) accept the event-led wedding entry, say so to the site team, and lead D17's website pack with the
    save-the-date, which is names-led on {8, 49, 84, 46}; or
  - (b) approve a smaller wedding pair: both discs at about 92% about their common top (y 400), with the lens words at
    40 px re-fitted to the 24 px floor. With C5's 20 px lift, the discs end near y 997 and the zone becomes a
    names-led {8, 52, 84, 45}.

  Do not set "names" on the current art: the importer would widen the zone to 45% and lay the names across the discs'
  lowest arcs.

**C7 · could · wedding · both discs beside the lens (and the lens's middle, seen in `wedding.art.png`)**

- Problem: by chance of the density seeds, both wedding discs are lighter next to the lens than at their outer rims.
  - Mean L* outside the lens: vermilion 57.0 next to the lens → 53.7 at the rim; indigo 34.4 → 31.9.
  - The text-free art shows a lighter streak down the lens's middle, which the date hides on the card.
  - In greyscale the vermilion reads faintly as a lit dome (A2 risk).
  - The save-the-date does not do this: its vermilion is flat within 1.2 L*.
- Fix: move the slow density mask so no disc gets a light patch near its centre. Either change the disc seeds (23, 29)
  or shape the mask as riso feed banding (`baseFrequency="0.0006 0.004"`, 1 octave: soft horizontal bands down the
  sheet, the way a starving drum prints), the same on both cards. Target: within 1 L* between the inner and outer
  thirds of each disc (`radial.cjs` measures it).

**C8 · could · wedding · the lockup "शुभ विवाह · Wedding" (ink y 178–244)**

- Problem: the two halves match in size and weight but not in colour on the page. शुभ विवाह is vermilion (3.65:1)
  and "Wedding" indigo (8.84:1); in the greyscale copy the Hindi fades to mid-grey while "Wedding" stays dark (P15).
- Fix: set शुभ विवाह in Anek Devanagari Bold 700 (add 700 to the font request; same family), one step heavier than
  "Wedding"'s SemiBold, so the lighter ink carries the same weight. Compare the two halves in a greyscale crop.

**C9 · could · save-the-date · the knocked-out names (ink y 620–702)**

- Problem: "Shruti", paper on vermilion, is 3.65:1 (3.35 at worst over the mottle), while "Melvin" on plum and indigo
  is about 9:1. The bride's name reads visibly lighter than the groom's in the hero line, and greyscale makes it plain.
- Fix:
  - Set the save-the-date's names in SemiBold 600, the date's weight: knocked-out type on a mid-value ink needs the
    extra stroke.
  - Re-fit the line (drop the 4 px word spacing if needed) so the S stays at least 24 px inside the vermilion edge and
    the lens's left edge still falls between "Shruti" and "&".
  - Keep the vermilion at full density behind the name (C7).

**C10 · could · wedding · the parents' columns (ink y 1410–1546, gutter x 504–577)**

- Problem: two columns set flush to a 73 px gutter (1.7 em) read across as rows: "Mrs. Nandini & Mrs. Flavia &",
  "Mr. Alok Saxena Mr. Wilfred D’Souza".
- Fix: widen the gutter to 96 px. The left column sets flush right to x 492 and the right column flush left from
  x 588; the rule's join stays on the gutter's centre (x 540). The block then runs x 208–936, still inside x 72–1008.

**C11 · could · wedding · the invite line "invite you to their wedding" (ink y 1319–1357)**

- Problem: "wedding" appears twice on a nine-row card: in the title "शुभ विवाह · Wedding" and again in the invite line.
- Fix: one of these (leave the final wording to the culture review if it differs):
  - "request the pleasure of your company": the handbook's convention for a non-church function, 36 characters, one
    line at 44 px like the time line;
  - "invite you to celebrate with them": 33 characters.

  Either also gives the film's close a whole sentence under the names.

**C12 · could · main film · length**

- Problem: the film runs 33 s, 30 s of music plus the 3 s held end (open 10 s, wedding scene 13.3 s, close 6.7 s).
  That is over brief §6.3's 20–30 s for a single with a save-the-date, and the open and the wedding scene build the
  same card twice.
- Fix: add `"bars": {"wedding": 3}` to the film block (`make-film.cjs` reads `bars[card]`), for 29.7 s.
  - The wedding scene then holds the finished card for about 6 s, the hold the engine gives a function card (in the
    contact sheet its lines are all in about 3 s into the scene). That is under the engine's 8 s reading hold for this
    card's 233 characters, which is acceptable because the open has already built and shown the same whole card.
  - Do not shorten the open instead: its line-by-line build takes about 6 s, and the committed disc slide needs its
    opening seconds.
  - Re-run the contact sheet to check.

## Brief §2, item by item (W wedding, S save-the-date)

**A1–A25.**
- Pass:
  - A1: one flat ground and three unrelated flat inks.
  - A2: no glow, vignette or sheen; C7's soft patch is a could.
  - A4: paper #f3f0e8.
  - A5 and A6: the lens is computed exactly; the lens tips and both edges are clean at 6×.
  - A7: the specks are crisp, not mush.
  - A8: one 3 px rule, no `ink` filter.
  - A9 and A10: one motif, nothing in the text zone.
  - A11 to A15: no figures, rings or arch; faith-neutral.
  - A16: 20 November 2027 is a Saturday. Every fact and all three script lines match `slate.json` by string.
  - A17 and A18.
  - A19: no shadows or outlines; knock-outs are paper.
  - A20: one family, four sizes per card (200/120/56/44).
  - A23 and A24: S moves the names into the discs and the date out of the lens.
- Not applicable: A3, A21.
- **Fail:** A22 (C1); A25 (C2, central, plus C1's shimmer risk).

**P1–P25.**
- Pass:
  - P1, P4, P5, P8 (riso grammar), P12, P13, P14, P17, P19, P20, P24.
  - P14 in detail: शुभ, विवाह, प्रेम with its rakar, पढ़े (nukta U+093C, े), पंडित (anusvara, ि before ड) and ॥
    U+0965 checked at 2–6× on both cards; `lang="hi"`, untracked, line-height 1.55.
  - P16: W has 82 px of air above and below the names; S is fine, but see C4.
  - P21: every line reads at 390 px; the greyscale copies read. The lens merges with the indigo in grey (1.09:1), and
    no text depends on it.
  - P22: the art is complete and calm; see C7's streak.
  - P23: one family, tracking 0.1em, lone lines at 44 px; Canva needs the middle dots' space added by hand, as the
    designer noted.
  - P25: frame 0 shows names and date in both films; the end is a held frame; one transition type.
- Partial:
  - P3: vermilion is a family disc at about 10%, not a 3–5% accent. That is the concept; accepted.
  - P6 and P7: the grain is seen, not felt (C1).
  - P11: W (C5).
  - P15: C8, C9.
  - P18: qualified, on purpose: no ritual object on a faith-neutral card.
- **Fail:** P2, W (C6).
- Not applicable: P9, P10.

## The film (brief §6.3–6.5)

- **§6.4 sizes and safe areas: pass.**
  - W: date, time and venue 44 px Latin; the Devanagari lines 44 and 56 px; names 120 px; the rule 3 px.
  - W: text x 156–925 and y 178–1689; names y 1154–1236 and date y 654–945, both inside y 600–1300.
  - S: names y 620–702 and date y 1013–1273; Kabir from y 195; the foot ends at y 1684.
- **§6.5 film block: pass.** Particles none on every scene, vignette 0, parallax 0, shimmer 0, `fade` (not doors);
  make-film printed no warnings.
- **Contact sheets.**
  - Frame 0 is the poster with names and date in both films, and the Devanagari arrives by line.
  - The close brings the names in with one soft wipe (24 s), the film's one name treatment, and ends on a held frame.
  - Nothing is cut off.
- **Exported layers are clean.** `L1-vermilion`, `L2-indigo` and `L3-lens` each hold one shape (bounding boxes
  measured), and the lens carries its own paper base.
  - The disc layers are partly transparent over about 45% of their area, because the density mask works through
    alpha. When the discs slide in centrally, expect a faint show-through in the overlap until the lens lands.
- **Problems:** C2 (the fade's zoom doubles the discs) and C12 (length).
- **Length of the save-the-date cut:** 16.3 s, of which 13.3 s is music, so it is within the brief's 10–15 s aim
  before the held end.

## Seen and passed (not findings)

- **"Melvin" on the save-the-date.** The M straddles the lens's right edge: the edge runs behind its right stem,
  leaving 2–4 px slivers of plum against indigo (1.09:1). The slate's geometry allows nothing cleaner: the edge slants
  18 px across the cap height, and "Melvin" would have to move about 100 px right to clear it.
- **The lens date's axis.** The date unit sits on a vertical axis at x 580, while the lens tilts about 17°.
  - The side clearances therefore zigzag: Saturday 35 / 85 px, "20" 53 / 65, November 49 / 40, 2027 79 / 53.
  - This is a defensible choice. C5's 40 px option eases "Saturday".
- **The plate offset.** The indigo plate's 1 px offset shows only at the rule's join (seen at 8×), so the riso reading
  rests on the grain. Hence C1 matters.
- **A paper fibre.** A faint fibre (opacity 0.36) sits beside the े of पढ़े on the wedding card, at (591, 301). It is
  invisible at 1×.
- **Canva.**
  - Anek Devanagari's U+00B7 has zero advance width. The card's 0.18em margin works; Canva needs the space by hand
    (already in the designer's handover).
  - Anek Devanagari is not yet confirmed in Canva (the slate's fallback is Mukta).

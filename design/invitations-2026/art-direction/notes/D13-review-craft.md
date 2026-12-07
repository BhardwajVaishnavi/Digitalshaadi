# D13 Paithani Shot Silk: craft review

Reviewer: craft reviewer (independent of the designer; I did not read the culture review before writing this).
Reviewed the renders of 7 December 2026, 00:16–00:17 UTC: `designs/13-paithani-shot-silk/out/` and
`films/13-paithani-shot-silk/out/contact.png`.

**The renders are current.** Every render is newer than its sources: wedding.html 00:10:24, assets/paithani.js
00:15:35, engagement.html 00:16:45, card renders 00:16:53–00:16:59, contact sheet 00:17:17. `check.json`: 0 problems,
0 warnings; text zones wedding 10 / 11 / 80 / 53, Sakharpuda 10 / 17 / 80 / 42.

**How I looked.** Both `.full.png` at 1 : 1, `sheet.png`, `sheet-phone.png`, both `.art.png`, greyscale copies of both
cards, the phone renders at 2.4×, and crops at 1.4–3.5× of the invocation, शुभविवाह, the honorifics, the names, every
italic and detail line, the narali, one bangdi mor, the asawali band and the fault sites; the contact sheet, and frames
0, 9, 11, 18, 31 and 39 s at 1.6×. I measured the ink extent and centre of every line, the danda gaps, the letter gaps
in the names, the contrast of every text and thread colour, a seeded k-means (6 clusters, 64 × 64), the body stripe's
beat at 0.36 (phone) and at 480p and 720p through the open scene's 1.03 → 1.00 zoom, the pallu band positions on both
cards (from `paithani.js`), and the film timeline. Crops and scripts are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D13/`.

## Verdict: ship after the musts and shoulds

The idea is strong and it is carried out as a system. A plain shot body holds clean, correctly shaped type, and a pallu
is built cell by cell on a true 6 px grid. Nothing glows, shines or is painted, and nothing sits in the text zone. The
Marathi is right: श्री, गणेश with the Marathi श, प्रसन्न with its न्न, शुभविवाह, चि. सौ. कां., and U+0965 dandas. Every
date and time has lining figures. The film block obeys brief 6.5 to the letter. It does not look AI-made, and it looks
nothing like the pilot.

What stops me signing it today is the hero of the pallu. The bangdi mor naksha is naively drawn: a goose neck, long
legs, and a train that is a mound. The runs have pill-shaped ends, and the green thread has almost no value against the
zari. Together these make the peacock row read as 8-bit sprites in pixel circles, not as a woven Paithani (C2, C3, C14).

The seeded weaving faults fail A5 by the brief's own words and add nothing visible at phone size. That is the one must
(C1).

The type needs one more pass (C5–C8):
- a true 3 : 1 hero ratio;
- one size for the details;
- weight for the Sakharpuda's function word;
- a better break in the groom's parents' line.

The film needs its two pallus registered and about 3 s trimmed (C9, C10). None of this is rework: every fix sits inside
the existing loom script, the two pages and the film block.

## Findings

Severities as PRODUCTION.md defines them. Coordinates are px on the 1080 × 1920 card.

### C1 · must · both cards · the pallu: asawali stem and leaves, and the narali teeth at x 60 and x 764

**Problem.** `faults()` moves 7 cells on the wedding and 5 on the Sakharpuda. On the wedding they are cells (53,14),
(131,18), (110,49), (129,48), (40,80), (110,81) and (116,76); on the Sakharpuda (4,19), (110,23), (65,51), (129,54)
and (137,56). Each is a run end that overshoots or stops short on the creeper. `PS.narali` also shifts the top two
picks of the teeth at x 60 and x 764 by 2 px on both cards.

So neighbouring woven repeats differ in small details. For example, the creeper between bangles 2 and 3 carries two
faults and the creeper between bangles 1 and 2 none. That is A5's failure exactly: "random drift in a carved or woven
repeat is not" fine (also P5).

At 300 % a faulted step does not look like a weaver's slip. The stem thins to single cells that touch only at their
corners (wedding x 300–330, y 1420–1460, against the clean repeat at x 120–150), which reads as a rasterisation
glitch. At phone size the faults are invisible, so they add no hand.

The slate asks for these faults ("two or three misplaced picks per motif row … a slightly uneven narali edge"). I
resolve that conflict in favour of A5, because the A-list applies to every design and the faults buy nothing.

**Fix.**
- In `paithani.js` stop applying the faults: remove the `faults(G, motifRows, …)` call in `PS.pallu`, or set `n = 0`.
- In `PS.narali` set the shift and short probabilities to 0.
- Keep the hand where it does no harm: the per-pick zari strength (55–100 %) and the slubbed weft. Both vary by row,
  so every unit in a row stays identical.
- Re-run the identity check on the creeper units as well as the peacocks.

### C2 · should · both cards · the pallu's bangdi mor row (wedding y 1524–1728, Sakharpuda y 1518–1722; bangles at x 180, 540, 900)

**Problem.** The hero motif, and the slate's signature device, is weakly drawn (weak ornament; P8 only partly met; P1).
In `PS.MOR`:
- the head and neck rise as a near-vertical column 3–4 cells wide for 12 picks (rows 7–18), so the bird reads as a
  goose or a heron;
- the legs are 4 picks long (rows 28–31), like a crane's;
- there is no body: the blue breast, the wing (a few rani cells at rows 22 and 24) and the train merge into one green
  mound;
- the train rises from the back to the upper left of the ring (rows 14–30, x 3–15) like a cockerel's tail, instead of
  trailing down;
- its eye-spots are single-cell crosses scattered without a rhythm;
- the upper left and the right of the ring's interior are empty, so the bird sits in a diagonal band.

At phone size the row reads as three 8-bit sprites in pixel circles. At 1 : 1 the naksha's naivety is plain. A
Paithani naksha bandh's peacock is a confident, simplified silhouette, and this one is not yet.

**Fix.** Redraw `PS.MOR` in the same 34 × 34 box, all facing right, still locked:
- **Head:** a 4 × 4-cell head with its zari eye and rani beak at about rows 7–10, the crest of three stalks above it.
- **Neck:** 5–6 picks with a slight S (one cell forward, then back).
- **Body:** a blue teardrop about 12 cells long and 8 picks tall (about rows 15–23), with the wing as its own block,
  about 7 × 4 cells of parrot green edged in rani.
- **Legs:** 2 picks, feet on the ring.
- **Train:** a band 4–5 cells thick falling from the back of the body and following the ring's inner edge from about
  9 o'clock round to 6 o'clock, with four eye-spots (3 × 3: a blue heart in a zari ring) at equal steps along it.
- **Fill:** the bird fills about 70 % of the ring's interior, with no empty quadrant.
- **Optional:** weave the ring three cells thick (rani, zari, rani) so it reads as a bangle rather than a drawn circle.

Check that the silhouette alone says "peacock" at 390 px wide and in greyscale.

### C3 · should · both cards · the pallu: creeper stem and leaves, the peacock's train and wing

**Problem.** Parrot green #4c9a3c is 1.75 : 1 against the zari #e0b04c and 1.45 : 1 against the deeper picks
#cf9f45. The rani is 3.22 : 1 and the blue 3.64 : 1. In the greyscale copy and at phone size the creeper and the
train lose their edges, and red-green colour-blind guests will barely see them. That is half of why the train reads as
a blob (colour balance).

**Fix.** Deepen the green to about #2f6f2b (3.06 : 1 on the zari, 2.54 : 1 on the deep zari), level with the rani. Or
take the body-warp option in C4. Re-check the greyscale copy.

### C4 · should · both cards · colour count

**Problem.** P3 is "no", as the designer declares. Each card has six colours: ground, cream, zari, rani, blue and
parrot green. P3 asks for 3–5.

**Fix.** Choose one:
- Record an art-director waiver in `D13-fixes.md`. The three thread colours are the Paithani's own, each is 1.3–3.2 %
  of the card and confined to the pallu, and dropping one loses the peacock or the creeper. If the waiver is taken,
  still do C3.
- Weave the creeper and the train in each card's own warp colour (#24502f on the wedding, #5c1f45 on the Sakharpuda).
  That gives five colours a card and lets the body visibly run into the pallu, as a real Paithani's motifs often do.

### C5 · should · both cards · the type ladder (names against the italic lines)

**Problem.** Hero to body is 104 : 40 = 2.6 : 1. P11 asks for 3 : 1–9 : 1, and the designer declares the miss. On the
wedding, eleven lines at 40–44 px form one dense block under 104 px names, so the small print competes with the
details.

**Fix.**
- Set the names at 108 px. That is 849 px wide, with 115 px side margins, still on one line.
- Set every italic line at 36 px: the hosts, the invitation and the parents on the wedding, and the families and the
  invitation on the Sakharpuda.
- 108 : 36 = 3.0 : 1. Brief 6.4 allows 30 px for lines that are not date, time or venue.
- On the Sakharpuda, re-centre चि. सौ. कां. and चि. over the re-measured names: their centres move from x 299.5 to about
  x 290, and from x 774 to about x 783.

The alternative is to keep the names at 104 px and set the italic lines at 34 px (3.06 : 1).

### C6 · should · both cards · the details block (wedding y 1032–1196; Sakharpuda y 867–1080)

**Problem.** Two sizes 10 % apart are stacked in the same roman. On the wedding the date and the muhurt are 44 px and
the venue is 40 px. On the Sakharpuda the date is 44 px and the time, venue and address are 40 px. A 10 % step reads
as a mismatch, not as a level (P11: clear steps, three or four sizes).

**Fix.** Set every date, time, venue and address line at 44 px. The widths stay inside the 936 px column:
- wedding venue: 617 → 679 px;
- Sakharpuda time: 456 → 502 px;
- Sakharpuda venue: 489 → 538 px;
- Sakharpuda address: 318 → 350 px.

With C5 the ladders become 108 / 80 / 44 / 36 (wedding) and 108 / 44 / 36 (Sakharpuda). If the art director wants the
muhurt to lead, as the slate's mood says, set "Shubhmuhurt at 11:35 am" in Yeseva One at 44 px. That adds no size.

### C7 · should · Sakharpuda · the invitation line (y 518–558): "invite you to the Sakharpuda of"

**Problem.** The card's function is named only by colour: "Sakharpuda" is roman zari inside a 40 px italic line.
- In the greyscale copy the zari word is darker than the cream around it and recedes.
- Canva's layer separation can return a mixed line in its first line's style (`tools/CANVA.md`), which would lose the
  word altogether.
- The wedding card gives its event word an 80 px title, so the pair treats the event word in two unrelated ways (P11:
  hierarchy from size, not colour; P20).

**Fix.** Set "Sakharpuda" in Yeseva One, the card's display face, in zari, at the line's size (40 px now, 36 px after
C5). Weight then carries it in greyscale and after the Canva import. Keep the roman-in-italic contrast. If the art
director wants the pair to match exactly, the alternative is a title line "Sakharpuda" in Yeseva One zari at 72–80 px
above the families' line, as शुभविवाह sits on the wedding card.

### C8 · should · wedding · the parents' lines (y 866–964)

**Problem.** "son of Sau. Manisha & / Shri. Shrikant Patwardhan" ends the first line on the ampersand. That splits the
couple across the break, while the hosts' couple above stays on one line. This is a rag and line-break fault.

**Fix.** Break before the ampersand: "son of Sau. Manisha" / "& Shri. Shrikant Patwardhan" (19 and 27 characters).

### C9 · should · film · the crossfades at 9 s (wedding → Sakharpuda) and 18 s (Sakharpuda → wedding)

**Problem.** The two cards' pallus are one pick out of register:
- peacock row: wedding y 1524–1728, Sakharpuda y 1518–1722;
- lower asawali: wedding y 1758, Sakharpuda y 1752.

So during each 0.9 s dissolve the bangles and peacocks show as doubled rings 6 px apart and then settle (contact
sheet, 18 s). It reads as a registration jump in a film whose cloth is meant to stay still (P25; A25 in spirit).

**Fix.**
- In `engagement.html` set `Y0 = 1500` (from 1494). Both the peacock row and the lower asawali then land exactly on
  the wedding's (y 1524 and y 1758), so the peacocks hold still through the dissolve and only the body colour, the
  narali and the wedding's upper band change.
- The Sakharpuda pallu becomes 70 picks. Its zari line moves to y 1441 and its narali to y 1476–1500.
- Re-check the text block's centring (it moves by 3 px).

### C10 · should · film · length

**Problem.** The film runs 39.9 s: open 3 bars, engagement 3, wedding 4 and close 2, at 78 bpm (a 3.08 s bar), plus a
3 s ending. Brief 6.3 asks 25–35 s for a single with an engagement card. The wedding card fills the open, its own
12.3 s scene and the close.

**Fix.**
- Add `"bars": {"open": 3, "engagement": 3, "wedding": 3, "close": 2}` to the film block in `design.json`, as D15
  does. That gives 36.9 s, and the wedding still gets about 9 s of full-card reading across the open and its own
  scene.
- To reach the target, also set `"bpm": 84`: about 34.4 s. That changes the score's tempo, so the film lead approves
  it.
- Do not cut the wedding scene to 2 bars: it would leave under 6 s to read eleven lines.

### C11 · could · both cards · the invocation (y 247–291)

**Problem.** The line's ink centre is 6 px right of the axis (ink x 400–691) on both cards. It sits directly above
शुभविवाह, which is centred to the pixel (ink x 392–687). The negative margin on प्रसन्न narrows the box but does not
move the ink.

**Fix.** Add `left:-12px` to the invocation div on both cards, which moves the centre 6 px left.

### C12 · could · both cards · the names (y 717–790), the pair "Om"

**Problem.** O–m is the loosest pair in the hero: 9 px of ink gap, against 2–7 px for every other pair. A round
letter against a straight one should sit tighter than two straights, not looser.

**Fix.** Kern O–m by −4 px: wrap the O in a span with `margin-right:-.04em`. Then re-check that "Ke" (2 px) does not
look the tightest pair.

### C13 · could · wedding · the hosts line, "Sunil Joshi" (x 640–825, y 481–521)

**Problem.** The italic J tucks under the l, which leaves a 3 px ink gap. The other word spaces on the line are
10–16 px, so the two names run together at a glance.

**Fix.** Wrap "Joshi" in a span with `margin-left:.08em` (about 3 px). The characters stay verbatim.

### C14 · could · both cards · the pallu's weave rendering

**Problem.** Every run is a rect with `rx="1.6"` on a 6 px pick, a radius 27 % of the cell. At 2× the stepped outlines
read as a chain of beads, and at 1 : 1 they soften the woven step. The narali teeth are square-cornered, so the cloth
has two hands.

**Fix.** Use `rx` 0.6–0.8 in `weave()`, so a run end shows only a hint of the weft's turn, and treat the narali the
same way.

### C15 · could · wedding · vertical placement of the text block

**Problem.** There is about 250 px of headroom above the invocation. Below, the venue sits 99 px above the zari line
and 134 px above the narali, which is barely more than the 80–100 px between text groups. The block sits low and close
to the strongest art on the card, while the Sakharpuda's block is centred in its body.

**Fix.** After C5 and C6, which shorten the block by about 20 px, start the column about 40 px higher. The invocation
top then sits near y 210, the names stay inside y 600–1300, and the venue clears the zari line by about 140 px.

## The checklists, item by item (W = wedding, S = Sakharpuda)

### A1–A25 ("yes" means the tell is present)

- **A1 One-hue ramp: no (W, S).** Seeded k-means, 6 clusters on 64 × 64.
  - W: #26522f 56.7 %, #53714e 12.7 %, #daaa49 12.7 %, #bb9a4d 8.8 %, #ab7556 8.2 %, #abb397 1.0 %.
  - S: #602046 67.6 %, #b88553 11.4 % (hue 30), #81495f 9.5 %, #d7a948 9.5 % (hue 41), #57825b 1.0 %, #be9e9d 1.0 %.
  - The zari clusters are far off the green and purple hue lines. My run does not confirm the self-review's worry that
    the Sakharpuda's clusters fall on one purple line.
- **A2 Light paper cannot have: no.** No glow, halo or vignette. Film vignette 0, shimmer 0.
- **A3 Gradient metal: no.** The zari is flat ochre with per-pick strength; there is no gradient.
- **A4 Known AI palettes: no.**
- **A5 Near-repeats: yes (W, S).** See C1. The peacocks and bangles are identical; the creeper and the narali are not.
- **A6 Broken geometry: no.** The rings close and the creeper is continuous. The faulted steps read as slips (C1).
- **A7 Mush at zoom: no.** Every run is a crisp bar at 300 %.
- **A8 Inconsistent hand: no.** No ink filter anywhere. The run-end radius against the square narali is a polish point
  (C14).
- **A9 Structural nonsense: no.** The creeper stops at each ring; the feet stand on the ring.
- **A10 Motif soup: no.** Three motif types; the only listed prop is the peacock; nothing in the text zone.
- **A11 Figures: no.**
- **A12 Mash-up: no.**
- **A13 Western stand-ins: no.**
- **A14 Pseudo-text: no.**
- **A15 Background blank: no.**
- **A16 Wrong facts: no.** 22 May 2027 is a Saturday and 14 March 2027 a Sunday (computed). Both times use "at". The
  wording matches the slate character for character.
- **A17 Boilerplate: no.**
- **A18 Template furniture: no.**
- **A19 Type effects: no.** Tiro's real italic and Yeseva at its only weight; no faux styles.
- **A20 Type sprawl: no.** Two families; W four sizes, S three.
- **A21 Upscale artefacts: no.** All vector.
- **A22 Material that is not material: no.** The body's 12 px weft and the pallu's 6 px picks are two structures of
  one cloth.
- **A23 Mock-up: no.**
- **A24 One image, many functions: no.** Colourway, pallu and text all change.
- **A25 Film tells: no.** The cloth is still, text arrives by line, there is one transition type, the end frame is held
  and there are no particles. The 6 px double image in the dissolves is C9.

### P1–P25 ("yes" means met)

- **P1 One idea: yes.** The pallu's hero needs C2.
- **P2 Empty paper: yes.** Calm body about 66 % (W) and 74 % (S).
- **P3 Flat-ink economy: no.** Six colours (C4).
- **P4 Honest grounds: yes.**
- **P5 Construction logic: no on the creeper and the narali (C1).** The grid, the 360 px bangle pitch on the axis and
  the 32 px narali module with a tooth on the axis are exact.
- **P6 One hand: yes, with C14.**
- **P7 Deliberate, consistent imperfection: yes.** Per-pick zari and weft slubs, seeded.
- **P8 Named tradition: partly.** Paithani grammar (picks, counted cells, bangdi mor facing one way, asawali, narali)
  is followed, but the bird is not drawn to a naksha bandh's standard (C2).
- **P9 Museum art: not applicable.**
- **P10 Restrained metal: yes.**
- **P11 Hierarchy: no.** 2.6 : 1 (C5) and the 44 / 40 near-miss (C6). The function word on S is colour-only (C7).
- **P12 Typographic detail: yes.** Lining figures everywhere (checked in crops: 22, 2027, 11:35, 14, 11). Both
  ampersands are good: Tiro's italic & in the hosts and parents, Yeseva's roman & in the names. Middle dot U+00B7.
  "Sau." and "Shri." keep their full stops. No straight quotes.
- **P13 The date as one unit: yes.**
- **P14 Scripts set properly: yes.**
  - Every Devanagari run is Tiro Devanagari Marathi with `lang="mr"`, line-height 1.55 and no tracking.
  - Code points: dandas U+0965; श्री = श U+0936, ् U+094D, र U+0930, ी U+0940; the न्न conjunct; कां with U+093E U+0902.
  - Shaping checked at 3×.
  - Danda gaps are now 16 px and 18 px.
- **P15 Bilingual balance: yes.** शुभविवाह is at 80 px in zari.
- **P16 Air around the names: yes.**
  - W: about 92 px above and 83 px below names whose cap height is 73 px.
  - S: about 91 px from the invitation to the honorifics, and 91 px from the names' baseline to the date.
  - Names at x 136–948; no text within 80 px of an edge.
- **P17 Cultural precision: see the culture review.** Nothing in my lane is wrong.
- **P18 Specificity: yes.**
- **P19 Practical completeness: yes.** W 11 lines, S 9. "request the honour of your presence" is 35 characters, about
  34.
- **P20 Pair logic: yes, with C7 and C9.**
- **P21 Phone legibility: yes.**
  - Every line reads at 390 px.
  - Smallest text: 40 px Latin and 44 px Devanagari.
  - Cream is 7.0–7.8 : 1 on W and 9.0–10.0 : 1 on S. शुभविवाह is 4.2–4.6 : 1 at 80 px. The zari word on S is
    5.4–6.0 : 1.
  - Both greyscale copies read.
- **P22 Text-free art: yes.** Each `.art.png` is a plain silk body over a woven pallu, calm where the text was. The zari
  line reads as part of the cloth's edge.
- **P23 Canva-safe: yes.**
  - All text is live with a role; no tracking.
  - Lone short lines are 40 px ("Karve Road, Pune") and 44 px (चि.).
  - Yeseva One must still be confirmed in Canva or uploaded to the Brand Kit (slate note).
- **P24 Print-ready: yes.** All vector; no foil.
- **P25 First and last frame: yes.**
  - Frame 0 is the wedding poster with names and date.
  - The muhurt arrives last.
  - The close holds the names and the date; one transition type.
  - C9 and C10 concern the dissolves and the length.

## Film (brief 6.3–6.5)

- **Text sizes (6.4).**
  - Wedding: date and time 44 px, venue 40 px, Devanagari 44 px and 80 px, names 104 px.
  - Sakharpuda: date 44 px; time, venue and address 40 px; honorifics 44 px; names 104 px.
  - Rules: the zari line is 3 px and is not foil.
  - All pass.
- **Safe areas.**
  - Essential text spans x 136–948 and y 247–1196 (W), y 359–1080 (S).
  - Names and date: W y 695–815 and 1038–1082; S y 693–813 and 873–917, all inside y 600–1300.
  - All pass.
- **Film block (6.5).**
  - Particles: `none` on open, engagement, wedding and close.
  - Vignette 0, parallax 0 (a textile), shimmer 0, transition fade, grain 0.02. No `order` (the default open →
    engagement → wedding → close is right).
  - All pass; `make-film` reported no warnings.
- **Contact sheet.**
  - Names and date are on frame 0; the cloth is complete and still; nothing is cut off; the layers are clean.
  - The text arrives by group. The Sakharpuda's honorifics arrive about 1 s before the names, in reading order.
  - Faults: the 6 px double image of the peacock row in both dissolves (C9) and the length (C10).
- **Moiré.** None. Through the 1.03 → 1.00 zoom at 480p and 720p the stripe's low-frequency beat stays at or below
  1.5 / 255, and the phone render shows a fine, even texture.

## Notes for the art director and the central builds (not findings)

- The slate asks for weaving faults and A5 forbids drift in a woven repeat. If the art director overrules C1, say so
  in the fixes file, so the verifier does not fail A5.
- The green-to-purple crossfade passes through a dead grey-brown at its midpoint (about #40383a). A colour dip or a
  text-first fade would keep it alive. This is engine work and a central decision.
- The honorifics carry `data-role="bride"` and `"groom"`, as the slate's script lines specify. The engine treats those
  roles as names: they get the ink reveal, and they would join the poster if this card ever opened a film. That is
  harmless here, but the roles are semantically names.
- The Canva import should be checked for the italic line with the inline event word (C7).

## Where I disagree with the self-review

- **A5.** The self-review answers "No, with faults declared". I answer yes (C1).
- **P8.** The self-review answers "Yes". I answer partly (C2): the grammar is right, the drawing is not.
- **P11.** The self-review answers "Partly". I answer no, and the fix keeps the names on one line (C5).
- **The 104 px names.** The self-review says the slate's 104 px is the most the names can take. 108 px fits with
  115 px margins; only 120 px breaks the column.
- **A1 on the Sakharpuda.** My k-means does not reproduce the one-purple-line worry; A1 is a clear pass.

# D11 Shagun Thaal: craft review

Independent craft review of `designs/11-shagun-thaal/` (wedding.html, engagement.html = the Roka) and its film contact
sheet, against PRODUCTION.md, STUDIO.md, research brief §2 (A1–A25, P1–P25), §4 and §6.3–6.5, and the slate entry D11.

**Renders judged.** All renders in `out/` (00:33:16–00:33:30 UTC, 7 Dec) are newer than `wedding.html` (00:32:24),
`engagement.html` (00:30:36) and `assets/thaal.js` (00:21:18); the contact sheet (00:32:57) is newer than both cards.
Nothing is stale. QA: 0 problems, 0 warnings on both cards. Crops, greyscale copies and measurements are in the
scratch folder `work/D11/rv-*` (outside the repository).

## Verdict

**Ship after the musts and shoulds.** The idea is original and right for a Punjabi family: no frame, no mandala,
the tray cropped off a corner, and nothing that reads as AI (no glow, gradient, sparkle, mush or figure). The type is
clean, correctly centred (within 3.5 px on every line), with lining figures, real italics and correct Devanagari
(code points and shaping checked at 300%). The wedding tray, with its matched chooda and kalire, is the strongest
image. Two things stop it shipping as it is. On the Roka, the shagun thaal does not read as a shagun thaal: its
objects are drawn at about half the wedding's scale as icon-level shapes, and on a phone the katli, the coin and the
coconut cannot be told apart from ornament (C1). In the film, the wedding-to-close fade shows the tray twice for
0.7 s (C2, an engine fault). Beyond those, the cut-paper craft that the slate relies on to separate this from clip art
is too faint to see at 1:1 or on a phone (C3), the wedding's vertical rhythm makes the groom's parents read with the
date (C4), and one kalira vanishes on the silver (C5). All of it is finishing work inside the current concept.

## Findings

### C1 · must · Roka (engagement.html) · the shagun thaal, lower left (objects at x 25–524, y 1492–1859)

**Problem.** The tray does not read as the shagun thaal the slate asks for (mithai, red chunni, coconut, coin). At
phone width (`engagement.phone.png`) three of its five objects cannot be identified: the six kaju katli (56 × 32 px,
laid as two regular overlapping rows) read as a white zigzag ornament, 20 × 12 px each on the phone; the coin (r 22,
marigold, its raised centre the same colour and separated only by the 15% shadow) reads as an orange dot or a laddoo;
the coconut's coir, cut as a symmetrical nine-point crown, reads as a pineapple top or an onion. The objects are also
drawn at about half the wedding tray's scale on the same 800 px thaal: the bangles are 160 px across (about 20 px/cm,
a 40 cm thaal), the coconut 152 px long and the katli 56 px (about 11 px/cm, a 70 cm thaal). So the Roka tray reads as
a red napkin with small marks, at a coarser, icon-level of detail than the wedding's scalloped kangan, beads and pipal
leaves. This is the slate's risk (1), cut-paper objects becoming clip art, and its risk (2), recognition at phone
size, failing on this card (P1 one hero that leads; P6 one level of detail across the pair; P18 specificity).

**Fix.**
1. Scale the coconut, katli, coin and leaves by about 1.5 and the chunni by about 1.2 (coconut ≈ 230 px long, katli
   ≈ 84 × 48, coin r ≈ 33, chunni ≈ 420 × 320), then re-place the group so every red piece stays on the silver; the
   card's left edge may crop the chunni's far corner, as the wedding's bottom edge crops the cloth. Keep the coir tip
   inside the rim (the disc edge is x ≈ 596 at y 1640).
2. Lay the katli as food, not as a pattern: a loose pile of five or six at varied angles (±15–20°, not ±3°), two
   lying over others, instead of two regular rows.
3. Cut the coin with a rim: a 4 px ring in a darker cut of its own metal (as the cloth's back is a darker cut of the
   cloth) and a raised centre at about 60% of the radius, so it reads as a coin at r 33. Brief §3.2 names it a silver
   coin; see C6 for the colour.
4. Cut the coir as six to eight long tapering strands (35–60 px after scaling) swept to one side from the eye end,
   not a crown of points.
5. If the betel leaves stay (see C6), close the midrib slit: it shows the red chunni through the leaf and reads as a
   red scratch.
Check the result at 390 px wide: each of the five objects must be nameable without the caption.

### C2 · must · film (central engine) · the wedding-to-close fade, about 24.9–25.6 s (contact frame 25.00 s)

**Problem.** The close shows the same card as the scene before it, and the engine's fade scales the incoming frame
from 1.04 to 1 (`transition('fade')` in `films/_engine/invite.js`) while the close also starts at zoom 1.025. For
0.7 s the thaal's rim and both chooda sets appear twice, 10–20 px apart, and the names ghost; then the whole card
eases back for five beats. It reads as a rendering glitch, and the tray "breathes" (A25). The designer's notes saw it
and called it expected; it is a fault in the film, though not in the cards. Nothing in this design's film block can
avoid it: brief 6.3 fixes the order (engagement, wedding, close) and the close must be the wedding.

**Fix (central film pass).** When the close shows the same card as the previous scene, start the close at zoom 1.0
and either cut on the bar line with no scale on the incoming frame, or cross-fade only the lines that leave (the
parents, the details) while the art and the names stay registered. This affects every single whose last card is the
wedding. The finisher records it as passed to the central pass.

### C3 · should · both cards · every cut piece (`assets/thaal.js`: `ST.SHADOW`, `ST.cut`)

**Problem.** The cut-paper craft is below what the eye can see. The shadow is offset 1.6 px at 15% and softened by
0.6 px: on the bridal red it is invisible, and on the silver it is about 25 levels darker than #c7c9cc before the
blur flattens it. The scissor waver is ±0.6 px at 8–12 px intervals, a sub-pixel jitter. At 1:1 the pieces read as
flat vector shapes, and at phone size nothing distinguishes them from clip art. The slate's "why not AI" case (a
wavering scissor edge, one shadow direction) is not visible on either card (slate risk 1; P7).

**Fix.** Keep the research's honest offset (pin-wedding.md §7: at most 1–2 px) but make the shadow visible through
opacity: `ST.SHADOW = {dx: 2, dy: 2, opacity: 0.35}` for objects, 2.5 px at 0.30 for the thaal on the ground, blur
0.8 px. Every overlap (ring on ring, cloth on thaal, kalira on cloth) should then show a thin dark edge on its lower
right at 1:1. Add a slow drift to `ST.cut` on long cut edges (the cloth, the chunni and its gota, the leaves, the
coconut): about ±1.4 px along the normal at 50–90 px wavelengths, seeded as now, on top of the ±0.6 px jitter.
Leave the thaal disc and the coin round. Check at 1:1 that the edges read as hand-cut, not as wobble.

### C4 · should · wedding (and the Roka's pairs) · the text column, y 416–1238

**Problem.** Every line sits on a 62 px pitch (1.55). The designer raised it from 52 px to clear the QA's box-overlap
check, but brief §4.3 asks 1.2–1.4 for Latin text, and at 1.55 the leading inside a group (62 px) is nearly the same
as the one pause inside the details (76 px), so hierarchy cannot come from space (P11). The worst result is that the groom's
parents ("son of Mrs. Monika & / Mr. Ashwani Bhatia", ink 846–937) sit 86 px below the names but only 62 px above
the date, so by proximity they read as the start of the details, not as Sahil's line. The names also have 90 px above
and 86 px below against their own ink height of 93 px (the h, k and l ascenders): just short of P16's one name-height.

**Fix.** Use a 52 px pitch inside each group and keep the space between groups. Wedding, ink tops: hosts 416 → 431,
invitation lines 476 → 483 and 538 → 535 (so the gap above the names is 94); parents 846 → 853 and 908 → 905 (94
below the names); date 1000 → 1039 (about 105 below the parents); time 1062 → 1091; venue 1139 → 1158; address 1200
→ 1209. In box tops: hosts +15, invite +7 and −3, parents element +12 with line-height 52 px, date +39, time +29,
venue +19, address +9. The address then ends at y ≈ 1247, 112 px from the thaal (the slate asks 96). On the Roka,
use the same 52 px pitch in its pairs (hosts +10; time −10, venue −20, address −30; then the whole column down about
10 px to re-centre). The QA's overlap warnings for stacked lines are warnings, not problems; or put the two invitation
lines in one `invite` element with a `<br>` at line-height 52 px.

### C5 · should · wedding · the left kalira, x 540–690, y 1640–1870

**Problem.** The left kalira's dome straddles the cloth's corner and its bead strings and pipal leaves fall onto the
bare silver: gold #d4af5a on silver #c7c9cc is 1.26:1. On the phone the strings disappear, and in the greyscale copy
the whole kalira nearly vanishes, while the right kalira, on the red cloth, reads. It is half of the signature object
(P21 greyscale; slate risk 2).

**Fix.** Turn `kalira-left` from `rot: 14` to about `rot: -15` so its strings fan down and to the right across the red
cloth, like the right one. The tie point on the kangan stays where it is, and the strings end near x 700, clear of
the right kalira (x 840–960). The stronger shadow of C3 then gives the dome's edge on the silver a dark line as well.

### C6 · should · Roka · the tray's palette

**Problem.** Seven flat colour families on a 500 px tray: rose, ivory, silver, chunni red, marigold, betel green and
coconut brown (with a lighter coir). P3 asks 3–5 in all, and the research asks shagun emblems to be cut "in 2–3 inks"
(pin-other-functions.md §4). The wedding tray holds four besides the ground (red, ivory, silver, gold) and reads
calmer. Here three saturated hues (red, orange, green) fight in a small area, which adds to the clip-art read of C1.
The designer flagged this and kept it.

**Fix.** Drop the two betel leaves: the slate does not list them, and the coconut can lie across the chunni's edge on
its own. That gives six colours with marigold as the one warm metal (gota, coin, moli thread). If the pair should
share one metal, cut the gota, coin and thread in the wedding's gota gold #d4af5a instead of marigold (still six).
Check that the chunni's red still reads as the one hot field.

### C7 · could · film block (design.json) · `parallax: 0.2`

**Problem.** The slate sets 0.2, but brief §6.6 gives T4 (block-print and cut paper) parallax 0, and §6.5 asks 0 for
geometry and textiles. Layer L2 holds the cloth and the chunni, lying on the thaal, a disc. At 0.2 the engine drifts
L2 against L1 by up to about 0.5 px (both against the ground by up to 1 px), with a constant 0.12% scale offset
between them. That is invisible, but it is motion with no cause between objects that lie still on a tray (6.5 rule
9), and it is all this setting does.

**Fix.** Set `parallax: 0`. The life the slate wants comes from the central "objects settle one by one" work.

### C8 · could · wedding · the invocation during the film's open (ink y 156–196)

**Problem.** On the still card the invocation sits 12 px inside the film's y 144 line. The open's camera starts at
zoom 1.03 about (540, 883), and the text layer at about 1.034, so when the invocation arrives (about 1 s) its top is
at y ≈ 132–135. It stays above y 144 for about 2 s, under the WhatsApp viewer's top bar (brief 6.4).

**Fix.** Move the whole wedding column down 14 px. The invocation's top then stays at y 146 or lower at the open's
zoom. With C4 applied the address ends at y ≈ 1261, 99 px from the thaal (still at least 96). Names and date stay
inside y 600–1300.

### C9 · could · both cards · the silver thaal's surface

**Problem.** The single 4% fibre recipe (long fibres at 0.022/0.09 plus a fine tooth) is felt, not seen, on the red
and rose grounds. On the light silver, though, it shows at 1:1 as short light and dark dashes, reading as scratched
metal or a linen overlay rather than paper (A22: one grain, felt rather than seen).

**Fix.** Give the thaal half the fibre (0.02), or the fine tooth alone, for example through a lighter `fibre` filter
in the `th-` defs only. The designer's notes already point to `ST.FIBRE` as the single control.

### C10 · could · wedding · the parents' lines (ink y 846–937)

**Problem.** "son of Mrs. Monika &" ends its line on the ampersand, which leaves the first line hanging and splits
the couple across the break.

**Fix.** Break before it: "son of Mrs. Monika" / "& Mr. Ashwani Bhatia" (18 and 20 characters, balanced). The words
stay the slate's, character for character.

### C11 · could · the pair · the names line's connective

**Problem.** The wedding's names line carries a 40 px Spectral italic "with" on the baseline. The Roka's carries
DM Serif Display's roman ampersand at the full 96 px. The pair treats its one recurring device two ways (P20, one type
system).

**Fix.** Set the Roka's "&" in Spectral italic at 44 px (a size the card already uses, so still four sizes),
baseline-aligned like the wedding's "with". Alternatively, keep both and accept the difference as deliberate.

## Checklists (my reading; the finding is cited where an item fails)

**A1–A25.** A1 pass (one flat ground per card at 68% and 79%, unrelated flat inks). A2 pass. A3 pass (gold and
marigold flat with the paper fibre). A4 pass. A5 pass (the chooda pair matched, the kalire one drawing cut twice).
A6 pass (scallops a whole number per ring; everything closes). A7 pass at 300%. A8 pass (one cut family, no `ink`
filter, nothing stroked). A9 pass (each kalira tied to its kangan, one designed arc of string lengths). A10 pass (one
still life per card, one focal point, nothing in the text zone). A11–A15 pass. A16 pass (9 May 2027 is a Sunday and
3 February 2027 a Wednesday, computed). A17–A21 pass. A22 pass, with C9. A23 pass (the card draws the tray, it is not
staged on one). A24 pass. **A25 fails at the wedding-to-close fade (C2, engine).**

**P1–P25.** P1 wedding yes; Roka no (C1). P2 yes (calm ground 81% and 82%; text zones 77×61% and 60×50%). P3
wedding yes; **Roka no (C6)**. P4 yes. P5 yes. P6 no across the pair (C1). P7 the imperfection is seeded and
deterministic but not visible (C3). P8 yes. P9 n/a. P10 yes (no foil). P11 sizes yes (130/96/44/40, hero-to-body
3.25:1); space no (C4). P12 yes (lining figures throughout, real italics, a good Spectral italic ampersand; C10, C11
polish). P13 yes. P14 yes (U+0903 visarga, U+0965 dandas with spaces, श्री, शुभ, विवाह, रोका correct in Yatra One at
300%; lang sa/hi; no tracking; line-height 1.5). P15 yes. P16 wedding a few px short (C4); Roka yes (72/80 against
69); every line at least 125 px from an edge. P17 yes. P18 wedding yes; Roka weak (C1). P19 yes. P20 yes, with C11.
P21 text yes (40 px details, ivory 7.5:1 on red and 5.3:1 on rose, greyscale reads); art no for the left kalira (C5).
P22 yes (both art.png calm, with the text area clear). P23 yes (live text, data-roles, three families, tracking 0, no
small low-contrast lines; every lone line 40 px). P24 yes (all vector). P25 yes, apart from C2.

## Film check (brief 6.3–6.5)

- Length 33.0 s (13 bars at 104 bpm: open 3, engagement 4, wedding 4, close 2), inside 25–35 s. Order open (wedding
  poster) → Roka → wedding → close.
- Frame 0 is the poster with "Mehak with Sahil" and "Sunday, 9 May 2027" over the tray. The close holds the names
  and the date to the last frame. One transition type (fade).
- Sizes: date, time and venue 40 px (Latin); Devanagari 44 px and up; names 130 and 96 px. Safe areas: essential
  text inside x 146–932 and y 156–1238; names and date inside y 600–1300 on both cards, also at the open's zoom. The
  one exception is the invocation during the open (C8).
- Film block: preset kafi-dholak, tonic G, seed 113, transition fade, particles none on every scene, vignette 0,
  shimmer 0, grain 0.03, all as the slate. Parallax 0.2 (C7).
- Layers clean: L1 alpha only inside the thaal (y ≥ 1345), L2 only inside the tray, each shadow in its piece's
  layer. Text crops are not cut off. The wedding-to-close ghost is C2.

## Not findings: noted for the central pass

- DM Serif Display and Yatra One are outside brief §4.1's approved list and unconfirmed in Canva's font menu. The
  slate already owns this, with fallbacks (Libre Caslon Display, Eczar). Confirm before the Canva import.
- "Chhattarpur, New Delhi" is used verbatim from the slate, as required. The locality is more often written
  "Chhatarpur"; the family's own spelling should decide.
- The designer's departures from the craft system are improvements and are accepted here: a slid stack instead of
  concentric rings (the rings read as plates), and two kalire instead of three. The added betel leaves are C6; the
  62 px pitch is C4.

# D11 Shagun Thaal: designer's notes

Single: `wedding.html` (WEDDING, Shubh Vivah) and `engagement.html` (ENGAGEMENT, Roka), Punjabi Hindu, Delhi NCR.
Folder `designs/11-shagun-thaal/`, film `films/11-shagun-thaal/`.

## 1. Plan (written before building)

**The idea in one sentence.** The tray the family actually lays out, cut from flat coloured paper, seen from straight
above and cropped by one corner of the card like a phone photograph of the table; the type is one calm centred column
above it, and there is no frame, border, mandala or divider anywhere.

### Grid and margins (px at 1080 x 1920)

- 12 columns, 72 px outer margins, 24 px gutters, 56 px columns (12 x 56 + 11 x 24 = 936). Centre axis x 540.
- One centred text column. Widest line: the names line on the wedding card, about 830 px (x 125–955); the detail
  lines 290–600 px. Nothing within 80 px of an edge.
- Vertical (baselines). Wedding: invocation 220, शुभ विवाह 360, hosts 470, invitation 522/574, names 760, parents
  876/928, date 1020, time 1080, venue 1150, address 1202. Text from y 181 to 1212 (the upper 63%). Names ink
  668–762 and date 990–1030, inside y 600–1300. At least one name-height (the 86 px cap height) of air above and
  below the names.
- Roka (engagement): invocation 300, रोका 475, families 585, invitation 637, names 779, date 889, time 949, venue
  1019, address 1071 (may move down a little for balance after the first render). Names ink 711–781 and date 859–899.
- The tray: one silver thaal, R 400, centre (870, 1720) on the wedding card (lower-right corner) and (210, 1720) on the
  Roka card (lower-left), so about 64% of the disc is in frame (computed: 0.65). Its top is at y 1320. Every text
  box stays at least 96 px clear of the tray (closest: the address line, about 120 px).

### Stroke family (the cut family)

Nothing on these cards is stroked: every mark is a filled piece of paper. The hand is the cut:
- **Scissor waver**: every outline is resampled at 8–12 px intervals and each point moved ±0.6 px along its normal
  (seeded from Craft.rng(113), one stream per object), then joined with a Catmull-Rom spline; corners stay corners.
  The waver is in the path; no `ink` filter anywhere (rings, rim, coin and diamonds are geometry).
- **Widths**: 3 px minimum paper (kalire strips), 4 px gota scallops, 6 px thaal rim, 8–14 px bangle bands,
  9–12 px gota borders on the cloth and chunni.
- **Shadow**: one per piece, the same path in a tinted dark at 15%, offset (+1.6, +1.6) px (2 px for the thaal),
  softened 0.6 px: light from the top left, every shadow the same way, each shadow in its own piece's layer.
- **Paper**: 4% fibre texture inside every colour (one fibre recipe for every sheet, a different seed per sheet),
  clipped to the paper's own alpha so the film layers carry no stray noise.

### Motif vocabulary (only the tray's objects), drawn by one shared script

`assets/thaal.js` (loaded by both cards after `studio/lib/craft.js`) holds the geometry (contours of lines, arcs and
cubic curves), the scissor cutter (`ST.cut`), the paper and shadow filters and one function per object; each card
only places objects. Every object is 2–4 flat pieces, no gradients:
- **Thaal** (both cards): silver disc #c7c9cc + a 6 px lighter rim ring.
- **Wedding tray**: a folded red cloth #c21e3a with a gold gota border and one corner turned back (gold under-piece,
  red body, gold and red flap); the chooda as two graduated stacks seen down their axis (red annulus, ivory rings,
  a ring of 4 px gold scallops peeping out); three kalire (gold dome with an ivory band, a comb of 3 px strips each
  ending in a pipal-leaf dangler), tied at the chooda and fanned toward the card's bottom edge.
- **Roka (shagun) thaal**: the red chunni folded with marigold gota and one corner turned back, lying on the silver
  only; six kaju katli diamonds (ivory) with a cut silver-varq top; a coconut (brown shell, coir tuft, red moli band
  with a marigold thread) on two betel leaves (green, the midrib cut out); one marigold coin (disc + raised centre).
- Not drawn: frames, borders, dividers, florals, currency, swastika, Om, Ganesha, rings, hearts.

### Type scale (one ladder of four sizes per card: 130 / 96 / 44 / 40)

| Role | Family | Size | Line-height | Tracking |
|---|---|---|---|---|
| Names, wedding (`names`, one line) | DM Serif Display 400 | 130 px | 1.1 | 0, kerning on |
| "with" inside the names line | Spectral italic 400 | 40 px | baseline-aligned | 0 |
| शुभ विवाह (`title`, lang hi) | Yatra One | 96 px | 1.5 | never |
| रोका (`title`, lang hi) | Yatra One | 130 px | 1.5 | never |
| Names, Roka (`names`) | DM Serif Display 400 | 96 px | 1.1 | 0 |
| Invocation (`invocation`, lang sa) | Yatra One | 44 px | 1.5 | never |
| Hosts, invitation, parents | Spectral italic 400 | 40 px | 1.3 | 0 |
| Date | Spectral SemiBold 600, lining figures | 40 px | 1.3 | 0 |
| Time, venue, address | Spectral 400, lining figures | 40 px | 1.3 | 0 |

Three families per card (DM Serif Display, Spectral, Yatra One); no small caps, so no SC cut and nothing tracked.
Hero-to-body 130:40 = 3.25:1. No hashtag on the cards (twelve lines is the limit; it goes in the WhatsApp message).

### Colour

- **Wedding**: ground bridal red #8e1b2c (about 75% of the card), all type ivory #f6e9d6 (7.5:1); objects only:
  silver #c7c9cc (+ a lighter rim tone), red #c21e3a (cloth, chooda bands), chooda ivory #f1e6d2, gota gold #d4af5a
  (scallops, cloth border, kalire). Shadows a dark red-brown at 15%. Five colours plus the shadow.
- **Roka**: ground rose #8f4a5e, all type ivory #f6e9d6 (5.3:1); objects only: silver #c7c9cc, chunni red #c21e3a
  (on the silver, never on the rose: 1.07:1), marigold #e9a23b (gota, coin, coir, moli thread), kaju katli ivory
  #f1e6d2, betel green #7fa36b (the shagun green that, with the chunni red, signals a Roka), and one colour the
  slate does not list: the coconut's brown shell (watch P3).
- Gold and marigold are never text (4.3:1 and 2.9:1).

### How the Roka card varies the wedding card

Same grid, same type ladder and roles, same thaal at the same size, same cut and shadow. It changes three variables:
the ground (bridal red to rose, the same red family), the corner (lower-right to lower-left) and what lies on the
thaal (chooda and kalire to the shagun objects). It is lighter: nine lines, no parentage, the function word रोका
is the hero at 130 px and the names step down to 96 px, with more air, so it reads in one glance on a phone the
evening it is sent. It must stand alone (it goes out three months before the wedding card).

### The film block (from the slate)

`preset` kafi-dholak, `tonic` G, `seed` 113, `transition` fade, `arch` null, `particles` none on open, engagement,
wedding and close, `parallax` 0.2, `vignette` 0, `shimmer` 0, `grain` 0.03, `paper` #8e1b2c, `gold` #d4af5a.
Layers per card: `#bg` (depth 0, the ground), `#thaal` (depth 1, the thaal and its shadow), `#things` (depth 2,
everything lying on the thaal, each piece with its shadow): the two paper layers that drift. Text groups: 1 the
invocation and the Devanagari title (they sit above the hosts, so they arrive first), 2 hosts and invitation,
3 names (and parents), 4 date, time, venue, address. No divider. Film: open (wedding poster: names + date) →
engagement → wedding → close. engine_work ("objects settling one by one") is a central decision: nothing to
prepare, but every object is its own `<g id>` so it can be done later.

### Risks I will watch

1. Clip art: more than four pieces per object or any gradient; keep the shapes few and flat.
2. Recognition at phone size (360–390 px): the chooda rings and the kalire must read at 0.36.
3. Parallax 0.2 must not split a shadow from its piece (shadows live in their piece's layer).
4. 96 px between the tray and every text box; names and date inside y 600–1300.
5. Yatra One shaping: श्री, शुभ (u-matra), विवाह, रोका (o-matra), the visarga in नमः, the dandas; check at 300%.
6. The wedding card is at twelve lines: the names stay on one line.
7. The pheras time (6:45 pm) is the slate's; used as given.
8. Red on rose (1.07:1): the chunni lies on the silver only.
9. Mine: the chooda's red bands must never sit edge to edge on the red cloth (ivory outer band and gold scallops
   separate them); gold kalire on silver are weak in greyscale, so the domes lie on the red cloth; too many object
   colours on the Roka tray (P3); fibre that reads as noise (A22); three red-ground designs in the slate (S03, S06
   and this): this one is told apart by the cut-paper still life and the type, never by a frame.

## 2. Rounds: what I saw and what I changed

Every round: the full card, the phone render, `out/sheet.png` and `out/sheet-phone.png` (from round 2), then 1:1, 2:1
or 3:1 crops of whatever was being judged. Scratch crops live outside the repository.

**Round 1 (wedding alone).**
- The chooda, drawn as the slate says (concentric red and ivory rings with gota scallops), lay on the red cloth, so
  each hole showed red: the two sets read as red plates or archery targets. Redrawn: each set is a stack that has
  slid, one ring cut per bangle (red and ivory), laid on the bare silver so the holes show the tray and the lower
  bangles show as crescents outside the top one and inside its hole. It reads as many bangles, never as a plate.
- Three kalire at 1.0 were too small and crowded the cloth's corner, and their pipal leaves on straight 3 px strips
  read as arrows. Now two kalire (one per arm) at 1.2, tied by their loop to each set's top bangle; each string is a
  row of punched beads (6.4 px apart, a gentler ±0.25 px waver) bowed a little as a chain lies, ending in a pipal leaf
  (heart-shaped top, drip tip). The seven strings keep one designed arc of lengths (80–116 px) on both kalire.
- QA: three 9 px text-box overlaps (hosts/invite, invite/invite, venue/address). Spectral's content box at 40 px is
  61 px and the leading was 52 px. Every Spectral line now sits on a 62 px pitch, with 76 px between the time and
  the venue as the one paragraph pause in the details, and the column was re-spaced (it still ends 98 px above the
  thaal).
- 300% crops of the Devanagari: श्री (the conjunct with its ी), गणेशाय, नमः (visarga U+0903), the dandas (U+0965),
  शुभ (u-matra), विवाह: all correct in Yatra One. The names, the date and the 40 px lines are clean at 1:1 and 2:1.

**Round 2.** The cloth's turned-back corner read as a notch cut out of it (red flap on red cloth): the flap now
shows the cloth's back a shade deeper (#a5172f), and the fold moved to the corner nothing covers. First Roka build:
the chunni top-left, the katli and the coin loose on the silver, the coconut on two leaves. Faults: the leaves'
visible tips read as ears behind the coconut; ivory katli on silver is 1.4:1 and read as pale tiles; marigold coir
read as a flame.

**Round 3.** The Roka tray rebuilt: the chunni is the bed, with the katli and the coin on it (ivory and marigold on
red); the coconut straddles the chunni's edge on two betel leaves that show most of their length (green on red);
the coir is a shade lighter than the shell (#93613a) and cut into nine fine points; the katli are at true scale
against a 152 px coconut (56 x 32 px each) and each varq is torn rather than an inset diamond. The Roka text moved
down 36 px. Each chooda set gained a gold kangan at the wrist end, its edge cut into 4 px gota scallops: the slate's
scallops, now on a bangle instead of round a plate. रोका checked against Tiro Devanagari Hindi and against रेका
at 130 px: in Yatra One the o-matra's bar joins र, and रेका renders without it, so the shaping is right.

**Round 4.** The Roka arrangement enlarged (chunni 350 x 264) and raised so it fills the visible tray. The katli as
a block on the diamond lattice read as a six-pane window; they now lie as a family lays them, two rows of three, each
piece over the last by a quarter.

**Round 5 (fixes from the self-review below).** P16: the air round the names measured from the ink (wedding 82 px
above, against an 86 px cap height): the upper block rose 6 px and the lower block dropped 2 px (now 91 above, 87
below); the Roka names and details dropped 8 px (73 above, 81 below, against 68). A5: the two chooda sets are a
matched pair, so they now share one bangle order (they differed). The film's bars were set (below).

Measured ink extents (y), final. Wedding: invocation 156–196, शुभ विवाह 252–364, hosts 416–452, invitation
476–514 and 538–576, names 667–759, parents 846–884 and 908–937, date 1000–1038, time 1062–1100, venue 1139–1167,
address 1200–1238; thaal top 1345 (at the address's right end the tray is 113 px below its box). Roka: invocation
288–328, रोका 398–512, families 586–624, invitation 648–686, names 759–827, date 908–946, time 970–999, venue
1046–1075, address 1108–1145; thaal top 1345.

**Where the build departs from the slate's craft_system, and why.**
- Chooda: a slid stack of rings (nine per set, one shape per bangle, the gota scallops on the kangan) instead of
  concentric rings: concentric rings read as plates at every size.
- Kalire: two (one per arm) instead of three: three at a size that reads on a phone crowd the tray.
- The Roka adds two betel leaves (the slate's leaf green) and the coconut's brown (not in the slate's palette).
- Line pitch 62 px (1.55) instead of the planned 52 px, for the QA's overlap rule.
- Film `bars` 3/4/4/2 (the slate gives none; the engine's default ran 39.9 s against the brief's 25–35 s).

## 3. Film contact sheet

`make-film.cjs --contact-only`: no warnings. 13 bars at 104 bpm, 33.0 s: open 3 (the wedding poster), engagement
4, wedding 4, close 2. Frame 0: Mehak with Sahil and Sunday, 9 May 2027 over the tray. The text arrives by group in
DOM order (the invocation and शुभ विवाह, then the hosts and the invitation, then the parents, then the details);
the Roka holds 7–16 s, the wedding 16–25 s, and the close holds the names and the date to the last frame. The art
layers separate cleanly: `L1-thaal` and `L2-things` have no alpha anywhere in the top 66% of the card (measured);
each shadow lives in its piece's layer; parallax 0.2 moves the layers 0.4 and 0.8 px. Text crops are padded and
nothing is cut off or doubled. During each 0.72 s cross-fade the same tray shows at two zooms (the engine's fade,
1.04 to 1): expected, not a fault in the cards.

## 4. Self-review: brief §2 checklists, both cards

W = wedding.html, R = engagement.html (the Roka). Final render: 0 problems, 0 warnings on both cards.

**A1–A25 (any "yes" is a must-fix): all pass.**
- A1 pass. K-means, 6 clusters on 64x64: W ground #8d1b2c 68% and silver #ccc1be 6%; R ground #8e495d 79% and silver
  6%. The in-between clusters are text and tray blended by the downsample, not a ramp in the art; the inks are flat
  and unrelated (silver, red, gold or marigold, ivory, green, brown).
- A2 pass. No glow, bloom, sparkle or vignette (vignette 0); the only blur is the 0.6 px edge of each shadow.
- A3 pass. Gold #d4af5a and marigold #e9a23b are flat paper with the same fibre as every sheet; no gradient or sheen.
- A4 pass. Grounds bridal red and rose; none of the AI palettes; no pure white or black.
- A5 pass after the round-5 fix (the chooda pair now shares one order). The two kalire are one drawing cut twice
  (only the ±0.6 px waver differs, as two hand-cut pieces would); the katli differ only in the torn varq and a ±3°
  hand placement.
- A6 pass. Rings, scallops (a whole number per circle) and diamonds all close; there is no pattern to tessellate.
- A7 pass. Flat pieces; at 300% beads are dots and scallops are scallops.
- A8 pass. One cut family: ±0.6 px waver on cut edges, ±0.25 px on punched beads and the leaf slit, ±0.4 px on the
  torn varq; no ink filter and no stroke anywhere.
- A9 pass. Each kalira hangs from a loop tied on its chooda's kangan; its strings keep one designed arc of lengths,
  the same on both, so the bead counts match.
- A10 pass. One motif family per card (the tray's objects), none of the listed AI motifs, one focal point, nothing
  in the text zone.
- A11 pass. No figures, hands or deities; the invocation is text.
- A12 pass. Every object is Punjabi Hindu: chooda, kalire, the shagun thaal's chunni, nariyal with moli, katli, coin.
- A13 pass. No rings, hearts, satin or seals.
- A14 pass. No letter-like marks in the art; the invocation is live text, once, top centre.
- A15 pass. No arch or frame at all.
- A16 pass. 9 May 2027 is a Sunday and 3 February 2027 a Wednesday (computed); no numeric dates; "at" on ceremony
  times.
- A17 pass. Wording from culture-type.md and copy-deck.json; no boilerplate, no exclamation marks.
- A18 pass. No icons, QR codes or badges.
- A19 pass. No effects on type; the italic and the SemiBold are real Spectral styles, loaded.
- A20 pass. Three families, four sizes (130, 96, 44, 40), no script face.
- A21 pass. No raster art.
- A22 pass, with a note. One fibre recipe (4%, clipped to each piece) on every sheet. On the silver it shows as fine
  dashes at 100–300%; at phone size it is not seen. If a reviewer calls it seen, `ST.FIBRE` is one constant.
- A23 pass. The card draws the family's tray as its art; it never stages the card itself on a tray.
- A24 pass. The two cards differ in ground, corner, objects and title.
- A25 pass. No boil (the art is still but for the 0.2 parallax), fades only, no doors, no fade to black, the film
  ends on a held frame, and no Devanagari is revealed letter by letter. The score is the central preset (not judged
  here).

**P1–P25 (any "no" is a should-fix unless marked must).**
- P1 yes. One sentence (the family's tray, cut from paper, cropped by a corner); the tray is the one hero.
- P2 yes. Calm ground: 81% (W) and 82% (R) of the pixels, inside the type-led 60–85%; the QA's text zone is 77% W x
  61% H on W and 60% W x 50% H on R (the floors are 55 x 45% and 50 x 30%), with no art inside either.
- P3 W yes, R **no (kept, with the reason)**. W: one ground (68% by the k-means), five flat colours (ground, ivory,
  silver, red, gold), the red cloth the one hot field at about 5%. R: seven flat colours (rose, ivory, silver, red,
  marigold, betel green, coconut brown) and the ground at 79% by the k-means, two points over P3's 77% (inside P2's
  type-led range). The slate's own list (mithai, chunni, coconut, coin, leaf green) needs each colour for its object
  to read; none is used for text. A silver coin or marigold coir would not reduce the count; only dropping the
  leaves or the coconut would.
- P4 yes. Tinted grounds; no pure white or black anywhere (the darkest marks are 15% shadows in tinted darks).
- P5 yes. No repeats to tile; the crop by the card edge is deliberate and appears once per card.
- P6 yes. One hand on both cards: the cut (±0.6 px), one shadow (+1.6 px at 15% from the top left; 2 px for the
  thaal), one fibre.
- P7 yes. Every waver comes from Craft.rng seeded from 113 by object name; renders are identical.
- P8 yes, with a note. Each object follows its own logic (the chooda as a matched pair with the kangan at the wrist
  end, the kalire tied to it, the chunni folded on the shagun thaal, the nariyal tied with moli, katli with varq);
  the craft is layered cut paper, not a regional stencil craft, so sanjhi's bridges do not apply.
- P9 not applicable (no museum art).
- P10 yes. No foil; the gold is flat paper.
- P11 yes, with a note. Four sizes; hero-to-body 3.25:1 (130:40); one serif in three styles plus one display face
  and one Devanagari face. The date's SemiBold is the slate's choice and the only weight change.
- P12 yes. Lining figures on every Spectral line; good ampersands (Spectral italic, DM Serif Display); the italic
  "with" as the connective; no quotes, apostrophes or ranges to set; no small caps, so no SC cut.
- P13 yes. "Sunday, 9 May 2027" and "Wednesday, 3 February 2027", one style, one line.
- P14 yes (must). Yatra One, lang sa for the invocation and hi for the titles, letter-spacing 0, line-height 1.5;
  shaping checked at 300% (round 1 and round 3) including U+0903 and U+0965 (code points verified).
- P15 yes. शुभ विवाह (96 px) and रोका (130 px) head each card and are set as large as the names or larger.
- P16 yes after the round-5 fix (W 91/87 px against 86; R 73/81 against 68); every line is at least 125 px from the
  edge.
- P17 yes (must). ॥ श्री गणेशाय नमः ॥ once, top centre, in Yatra One; Mrs./Mr. throughout; "Roka" and शुभ विवाह as
  Punjabi families use them.
- P18 yes. The chooda and kalire tray; the shagun thaal.
- P19 yes. Weekday dates; "at" times; "Lunch to follow"; venue and locality; the longest lines ("request the honour
  of your presence", "invite you to celebrate the Roka of") are 35 characters; 12 and 9 lines.
- P20 yes, with a note. One grid, type ladder, date block and cut hand; the Roka changes what lies on the thaal, and
  its ground and corner follow from that; each card stands alone.
- P21 yes (must). Every detail line is 40 px; ivory on red 7.49:1 and on rose 5.30:1; the QA's per-box contrast
  against the art passes; the greyscale copies read (the gold kalire on silver go faint in grey but carry their
  shadows; no text depends on them).
- P22 yes. Each art.png is the ground and the tray in one corner, calm, with the whole text area clear.
- P23 yes. Every word is live text with a data-role; three families; tracking 0; no small low-contrast lines.
- P24 yes. All art is vector (SVG paths); no museum crops; no foil.
- P25 yes. Frame 0 is the poster with the names and the date over the tray; the film ends on a held frame; the only
  motions are the text arriving and the 0.2 parallax; one transition type (fade); the score is central.

## 5. Handover

Files: `designs/11-shagun-thaal/` (wedding.html, engagement.html, assets/thaal.js, design.json, out/ with both PDFs
and the sheets) and `films/11-shagun-thaal/` (contact sheet only; the full film is rendered centrally).
`assets/thaal.js` holds every object; each card only places them, and every object is its own `<g id>` for the
engine's "objects settling one by one". Open for the central pass: Canva availability of DM Serif Display and Yatra
One (the slate's note), and P3 on the Roka (seven flat colours).

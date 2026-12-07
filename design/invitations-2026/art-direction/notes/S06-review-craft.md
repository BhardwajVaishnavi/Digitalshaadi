# S06 Kanchi Korvai: craft review

Craft reviewer, independent of the designer. I read PRODUCTION.md, STUDIO.md, brief.md §2, §3.0, §4 and §6.1–6.5, the
S06 slate entry and SLATE.md section, the designer's notes (S06-design.md, stages 1 and 2), the five HTML files,
`assets/korvai.js`, `assets/korvai.css`, `design.json`, `out/check.json`, `films/06-kanchi-korvai/film.json`,
`films/make-film.cjs` and the engine's text code (`films/_engine/invite.js`).

**Renders are current.** Newest source: `korvai.js` 00:45, `design.json` 00:54. Renders 00:56 (0 problems, 0
warnings). Contact sheet 00:51, after the film's layer export (00:50). `design.json` changed after the contact sheet,
but its film block matches `film.json` field for field, so the contact sheet is still the current film.

**What I looked at.** `out/sheet.png`; `out/sheet-phone.png` at 1:1 (390 px cards); `wedding.full.png`; every card's
`.art.png` and a greyscale copy of every card, side by side; 300% crops of the five korvai joins (card and phone
scale) and of the border's ends; 100% and 300% crops of the foil names and both ampersands; 200% crops of every small
line on the wedding card; 75% crops of the four function cards' text blocks; 300% crops of உ and சுப முகூர்த்தம்; a
140% crop of வரவேற்பு; 250% phone crops of the dates and the top lines; seven contact-sheet frames at 160%; and the
pilot's sheet, to calibrate the finish. Measurements: each line's ink box (full minus art), the sheen's lightness
along a row, the positions of the rules' breaks, contrast and L* of every colour pair, and the film timeline.
Crops and scripts are in the scratch folder `work/S06/rc/`.

## Verdict

**Ship after the shoulds.** I found no must. Nothing on the five cards looks generated. There is no glow, no clip-art
motif, no sheen across text and no figure. The art is flat, exact vector work. The teeth repeat exactly on their pitch,
the ink and the pick breaks come from `Craft.rng`, and the Tamil is shaped correctly in Tiro Tamil with `lang="ta"`.
Every fact and weekday matches the slate. The text holds one left edge: every line's ink starts at x 296–303, and the spread is only round and italic overhangs. The suite's idea is
distinctive in the collection: real Kanchi colour pairs, an asymmetric border, and type ranged left.

The weaknesses come from scale and spacing, not from taste:
- The korvai's temple teeth are too small to read as temples at phone size.
- The text column sits only 24 px from the teeth.
- The rules on the body are broken by pick breaks and look damaged.
- The film runs 9 s over its length target.
- Four small copy and typography faults: “their daughter Janani & Aravind”, a line ending on “&”, two address lines
  for one venue, and an invocation that is a speck on the phone.

The layout is pin-wedding.md's archetype F, the "side rail", which the research calls mostly AI and Canva. Only the
specificity of the korvai keeps this suite out of that pile, so C1 and C2 matter more than their size suggests.

## Findings

Severity follows PRODUCTION.md (must / should / could). Coordinates are CSS px on the 1080 × 1920 card.

### Should

**C1 · should · all five cards · the left edge of the text column against the korvai teeth.**
The teeth end at x 276 and every line starts at x 300. That leaves 24 px of air, about 9 px on the phone. The 130 px
heroes sit pressed against a high-frequency zigzag: the J of Janani, the K of Kutcheri and the M of
Mangala and Mehendi. Meanwhile no line comes nearer the right edge than 101 px (the Varaverpu's heading; 138–211 px on
the other cards). At phone size the text reads as pushed into the border
(P16 air; STUDIO.md "generous margins"; the designer's own risk 3).
*Fix:* give the column at least 48 px of air, one tooth pitch. Preferred: the C2 geometry. It moves the tooth tips to
x 252 and leaves every text position as it is. Alternative, if the teeth stay as they are:
- move the column to x 324 (`.tx { left: 324px }`, `KK.G.column = {x: 324, w: 676}`, rules 676 px);
- set வரவேற்பு at 126 px with `left: 316px`, so that its ink (about 658 px) ends at x 983, inside the 80 px margin;
- check the measured ink of every other line: the longest are “& Aravind” (641 px) and “request the pleasure of your
  company” (643 px), which end at x 965–967.

**C2 · should · all five cards · the signature device at reading size (the korvai teeth).**
At 300% the stepped interlock is right. It is exact, closed at both edges, and each border tooth is the body's tooth
turned round. But the teeth are 36 px deep on a 48 px pitch, in tiers 9 px deep that step in 6 px a side. On the
phone (0.36 of the card) that becomes a tooth 13 px deep on a 17 px pitch, with steps of 3 × 2 px. At that size the
stepped temple profile disappears and the korvai reads as a pinked or zigzag trim, which is the slate's risk 1. The
300% check the slate asked for passes; the phone, where guests see the card, does not.
The rest of the device is quiet: the border field is plain colour, and each zari line is 1 px on the phone (1.83:1 on
the wedding's green). Without legible teeth the cards fall back towards the side-rail template that the research calls
mostly AI and Canva (P8, P18). This is weak ornament rather than clip-art, so it is a should, not a must.
*Fix:* the same temple scaled by 5/3, so there are fewer, larger teeth with the same exact interlock.

| Element | Now | Proposed |
|---|---|---|
| Field | x 0–238 | x 0–190 |
| Zari pair | x 228–231 and 235–238 | x 180–183 and 187–190 |
| 2 px gap | x 238–240 | x 190–192 |
| Teeth | x 240–276: 4 tiers 9 px deep, heights 42/30/18/6, pitch 48 (40 teeth) | x 192–252: 4 tiers 15 px deep, heights 70/50/30/10, pitch 80 (24 teeth; 24 × 80 = 1920 exact) |

- Each border tooth and each body tooth are still the same temple: 70 + 10 = 50 + 30 = 80.
- On the phone the teeth become 22 px deep on a 29 px pitch, with steps of 5 × 4 px, so each one reads as a stepped
  temple.
- The column stays at x 300 with 48 px of air (C1's fix), so no text moves.
- The band, measured to the middle of the teeth, is 222 px: 20.6% of the width, against the slate's 22%.

This departs from the slate's numbers (a 238 px field and teeth 36 px deep on a 48 px pitch). Record it in the fixes
file as the answer to the slate's own risk 1.
If the 238 px field must stay:
- keep the field and the zari where they are;
- set the teeth at x 240–300 with the proposed tiers;
- move the column to x 348, 652 px wide (`.tx { left: 348px }`, `KK.G.column = {x: 348, w: 652}`, rules 652 px);
- set வரவேற்பு at 120 px with `left: 340px` (about 627 px of ink, ending near x 976).
The longest Latin lines, “& Aravind” (641 px) and “request the pleasure of your company” (643 px), then end at
x 989–991, 89 px from the edge.

Afterwards, re-run the 300% crop and the phone sheet, and check that the row still closes at y 0 and y 1920 (A6).

**C3 · should · wedding (the muhurtham block) and Kutcheri (the programme block) · the zari rules on the body.**
Each 700 px rule carries two 6 px pick breaks, staggered between its two lines. Measured:

| Rule | Break in upper line | Break in lower line |
|---|---|---|
| Wedding, top | x 797 | x 654 |
| Wedding, bottom | x 706 | x 464 |
| Kutcheri, top | x 606 | x 846 |
| Kutcheri, bottom | x 451 | x 745 |

The two rules that frame one block therefore break at unrelated places. At 100%, and even on the sheet, they read as
a damaged or dashed line, right under the date, in the most-read part of the card. A block's frame is a pair that
should match, and an irregularity should be deliberate and appear once (P5). This is not an A5 fail: a pick break is
a hand-mark, not a drifting repeat. The breaks read as weaving only on the long warp-wise zari of the border.
*Fix:* draw the dividers unbroken. In `KK.rule`, call `zariRun` with `[]` for both lines instead of `b0` and `b1`.
Keep the pick breaks on the border only. If a break is wanted, give it the same x in both lines and in both rules of
a block.

**C4 · should · film · length.**
The contact sheet runs 73.9 s, against brief 6.3's target of 45–65 s for a five-card suite. The cause is the tempo:
at 88 BPM a bar is 2.73 s. Each function card asks for about 8.45 s, which is 3.1 bars:
- 1.6 s of reveal;
- its hold, capped at 6 s;
- a 0.85 s transition.
The engine rounds that up to 4 bars (10.9 s), so every function card holds for about 8.5 s, against the engine's
own 6 s cap.
*Fix:* add `"bars": {"card": 3, "wedding": 4}` to the film block in `design.json`.
- The film becomes: open 4 + 4 × 3 + wedding 4 + close 2 = 22 bars, about 60 s, plus the cadence, about 63 s.
- Each function card then holds about 5.7 s once its text is in.
- Check that `make-film` gives no warning about the shorter holds.
- Re-run `make-film --contact-only`.

**C5 · should · wedding (the names) and Varaverpu (the name line) · “their daughter / Janani & Aravind”.**
After “at the wedding of their daughter” (and on the Varaverpu, “at the reception of their daughter”), the ampersand
makes the line read as if both are the parents' daughters. Brief 3.0 sets the bride's card as “…their daughter Ananya
with Vihaan, son of…”, and P12 asks for italic connectives. The pilot uses “with”.
*Fix:*
- **Wedding:** keep the two-line stack. Make line 2 “*with* Aravind”, with “with” in Bodoni Moda italic 600 at 64 px
  on the baseline of “Aravind”. That is about 650 px, inside the 700 px column. 64 px is already in the suite's
  ladder, and the card then uses four sizes.
- **Varaverpu:** “Janani *with* Aravind” at 64 px, about 600 px wide.
- **Kutcheri:** “in honour of / Janani & Aravind” has no “their daughter”, so it keeps its “&”.

The slate wrote “& Aravind”. The culture reviewer should confirm the convention.

**C6 · should · wedding · the parentage line, y 1002–1095.**
“son of Sri R. Krishnan &” / “Smt. K. Kalyani” ends a line on the ampersand. That is the weaker break, and on this
card it is inconsistent: three lines above, the hero starts its second line with “& Aravind”.
*Fix:* “son of Sri R. Krishnan” / “& Smt. K. Kalyani”. The words are the same; the lines are 22 and 17 characters.

**C7 · should · wedding · the address line, y 1559–1590.**
The wedding prints “Chennai”. The Mangala Snanam and the Varaverpu print “T. Nagar, Chennai” under the same
“Thirumagal Kalyana Mandapam”. A guest comparing cards sees two addresses for one hall, and the main card gives the
less useful one (P19, P20). The slate's address fact is “T. Nagar, Chennai”. Its 34-character concern applied only
to joining the venue and the address on one line.
*Fix:* set the wedding's `address` to “T. Nagar, Chennai”. It is 17 characters, ends near x 621 and keeps the card at
13 lines. The slate's note asked for “Chennai”, so record this in the fixes file as a consistency fix.

### Could

**C8 · could · Mangala Snanam, Mehendi, Kutcheri · the function titles.**
At 130 px the titles are 3.25 × the 40 px details, under brief 4.3's 140–220 px (4–6 ×) for a poster card's title.
They also carry less weight than the fourth hero: வரவேற்பு is 150 px of ink, 679 px wide, while the Bodoni titles
have 99 px capitals and are 487–535 px wide. The four function heroes are therefore unequal.
*Fix:* set the Latin function titles at 156 px and re-centre each block on y 941. Estimated ink widths: Mehendi about
636 px, Kutcheri about 638, Mangala about 642, Snanam about 584, all inside the column; capitals about 119 px. The
wedding's names stay at 130 px.

**C9 · could · wedding · உ, at x 303–347, y 291–316.**
At 48 px the glyph is only 26 px of ink. That is shorter than the capitals of the 40 px lines (about 30 px) and about
9 px tall on the phone, so the first mark on the card is its smallest. Brief 4.3 allows 44–64 px for a glyph on its
own, so 48 px is in range and this is polish.
*Fix:* set it at 64 px, the top of brief 4.3's 44–64 px for a lone glyph (about 35 px of ink). Keep its ink top at
y 291 and its left edge on x 300.

**C10 · could · all five cards · the sheen.**
One 3% band gives very different results by colourway. Measured along y 1700 (`art.png`), ΔL* is:

| Card | ΔL* |
|---|---|
| Mangala Snanam (mustard) | 0.9 |
| Wedding | 1.9 |
| Kutcheri | 2.1 |
| Mehendi | 2.2 |
| Varaverpu | 2.5 |

On the three night cards it shows as a diagonal streak of light, in the text-free art and on the phone. It reads as a
digital gradient rather than silk (P3 flat ink, A2 risk). The gradient is dithered, so there is no banding in the PNG.
*Fix:* set the peak per colourway so that every card lands near ΔL* 1.2. Pass `peak` from `KK.PAL` to `KK.sheen`:

| Colourway | Peak |
|---|---|
| haldi | 0.03 |
| wedding | 0.019 |
| sangeet | 0.017 |
| mehendi | 0.016 |
| reception | 0.014 |

In the central render, check the WhatsApp encode (CRF 24) for banding on the dark grounds.

**C11 · could · Kutcheri · the korvai in greyscale.**
Vadamalli #5a2350 on peacock #0f4c52 is 1.21:1 (L* 23.5 against 29.1). In the greyscale copy the teeth vanish, and
only the zari pair marks the join. The same happens for many colour-blind guests.
*Fix:* deepen the border to about #3a1434: L* 13.5, 1.64:1, close to the Mehendi's rani on green at 1.51:1. This loses
the exact match with the Varaverpu's ground. Decide whether that link is worth more.

**C12 · could · Varaverpu · the gap under the Tamil heading.**
The gap from the heading's ink (bottom y 666, the stem of பு) to the hosts line (top y 729) is 62 px. That is the
tightest gap under a hero in the suite: the Kutcheri has 78, the Mehendi 97 and the wedding names 99.
*Fix:* move the heading to top 479 (−10 px) and every line below it down 10 px. The gap becomes 82 px and the block
stays centred on y 941.

**C13 · could · Mangala Snanam and Varaverpu · the zari pair at 100%.**
On these two cards the inner zari line has the colour of the 2 px korvai gap beside it. On the Mangala Snanam, gold
#d1aa55 meets mustard #dca52b at 1.01:1; on the Varaverpu, purple meets purple. So the "two 3 px lines" read as a 3 px
line and a 5 px line (P6 one hand).
*Fix:* on these two colourways only, shift the pair 2 px left (lines at x 226–229 and 233–236), so that a 2 px strip of
border colour separates the inner line from the gap. Use a `zariShift: -2` in `KK.PAL`. Keep the wedding as it is:
there the red gap is what lets the gold line read on green.

**C14 · could (central) · film · the foil names' one pass of light.**
The slate's treatment (T1, "Zari in lamplight", shimmer 0.3) is gone. Setting `shimmer` to 0 is correct today: the
engine's `inkReveal` applies `shimmer` to every `title` and name line in every scene, which would give about 10 glints
in this film (brief 6.5 rules 5 and 7).
*Fix (central, nothing for the finisher):* add a per-scene shimmer to the engine (`shimmer: {wedding: 0.3}`), or limit
it to `.foil` elements. Then set it for this design's wedding scene only.

## The checklists (brief §2), card by card and as a set

A-items (a "yes" is a must). None is a yes.
- **A1:** two unrelated flat fields per card, plus flat inks.
- **A2:** no glow, halo, vignette or sparkle. The sheen is a broad band, not light behind the type; see C10.
- **A3:** the foil is a narrow flat swing (#c39a49–#dcba6a) with grain, with no gloss. At 300% the grain is a fine
  speckle, unseen at 100%.
- **A4:** not a known AI palette. The Mangala Snanam is 68% mustard and 21% crimson arakku, not a one-hue wash. The
  wedding's maroon, gold and cream is broken by the 23% parrot green.
- **A5:** the teeth are an exact repeat, 40 × 48 = 1920. The rules' breaks are a hand-mark, not drift: see C3,
  under P5.
- **A6:** the row closes at both edges, with 3 px of body colour at y 0–3 and y 1917–1920.
- **A7:** clean at 300%.
- **A8:** one stroke family; no ink filter on geometry.
- **A9:** nothing hangs.
- **A10:** two motif types; nothing in the text zone.
- **A11–A14:** no figures, no mash-up, no Western stand-ins, no pseudo-text.
- **A15:** no arch or four-sided frame, but the side-rail risk applies (C2).
- **A16:** 3, 4 and 5 November 2027 are a Wednesday, Thursday and Friday. Every fact is the slate's, verbatim.
- **A17, A18:** no boilerplate, no template furniture.
- **A19:** no type effects. The 0.8 px transparent stroke on the foil adds about 0.4 px a side, invisible as bold.
  The PDF proof shows the names as live gold text.
- **A20:** two families; three sizes per card (130/48/40 on the wedding, 130/64/40 on the function cards).
- **A21–A23:** vector and live text only.
- **A24:** each function changes its colour pair, its pick breaks, its title's colour and its structure.
- **A25:** see Film.

P-items (a "no" is a should unless marked must).
- **P1, P2:** one idea; 70–74% calm silk.
- **P3:** yes, with C10.
- **P4:** tinted grounds.
- **P5:** C3.
- **P6:** yes, with C13.
- **P7:** seeded.
- **P8:** yes; C2 for conviction at phone size.
- **P9:** not used.
- **P10:** foil on the names only.
- **P11:** 3.25:1 hero to body, in range; C8.
- **P12:** lining figures (Bodoni by default, Tiro Tamil with `lnum`), a curly apostrophe in Janani’s, a Bodoni italic
  & in the names, Tiro Tamil's italic & in the hosts, no fake small caps. C5 and C6.
- **P13:** one Bodoni date line per card.
- **P14 (must):** passes. Tiro Tamil with `lang="ta"`, line-height 1.65, no tracking. At 300%: ு in சு and மு, the
  கூ form, the pulli on ர் த் ம் ற், the kombu of வே drawn before its வ, and the stem of பு, all correct.
- **P15:** the Tamil label is at 48 px over 40 px Latin; the Varaverpu's heading is lettered as well as the Bodoni.
- **P16:** wedding names have 104 px of air above and 99 px below. No ink is within 80 px of the right edge (largest
  x is 979). C1 for the left side.
- **P17:** for the culture reviewer: உ ranged left instead of top centre is the slate's choice; the “with”
  convention is C5.
- **P18:** passes.
- **P19:** passes, with C7.
- **P20:** passes, with C7.
- **P21 (must):** passes. Details at 40 px. Every 40–64 px line is set in the card's ink, at 6.9–9.1:1 against
  the sheen's peak (7.4–9.8:1 on the plain silk). The 130 px titles are 3.75–4.9:1 at the peak (4.05–5.28:1 plain),
  above the 3:1 needed for large text. The Bodoni date at
  40 px, below brief 4.1's 60 px for Bodoni but set by the slate, reads on the phone at 250%. The greyscale copy reads
  on all five.
- **P22:** each `art.png` is a calm, complete swatch with a clear body; C10 shows most here.
- **P23:** no tracking; lone lines at 40 px or more; the உ is 48 px of cream on arakku (C9 is size only).
- **P24:** passes.
- **P25:** see Film.

Canva readiness: two families, letter-spacing 0 everywhere, no low-contrast small text, every word live with a
`data-role`. “Snanam”'s −5 px nudge sits on an inner span and will not survive import, which is harmless.

## Film (brief 6.3–6.5)

**Card text sizes.**
- Date, time and venue at 40 px Latin on every card.
- Tamil lines at 48 px or more (44 px is the floor).
- Wedding names 130 px (96–160).
- Essential text inside x 296–979 and y 291–1590.
- Names and date inside y 600–1300: names at y 659–902, date at y 1161–1204.

The function cards' 64 px name lines are secondary lines, as on the pilot.

**Film block.** Measured against 6.5, it passes:
- particles none on every scene;
- vignette 0 and parallax 0 (a textile);
- one transition type, fade;
- order as the slate gives it (reception on the eve);
- `shimmer` 0, against the slate's 0.3, explained in C14;
- grain 0.02;
- no `make-film` warnings.

**Contact sheet.**
- Frame 0 is the poster, with the names and the date.
- The layers stay whole and still in every frame. Nothing is cut off, and the foil does not band.
- The venue is on screen by 5 s.
- The Varaverpu's heading arrives as one soft left-to-right wipe of about 0.9 s, in reading direction. That is a
  word-level reveal: frame 33 catches it mid-wipe, and it is not a letter-by-letter typing.
- The film ends on a held close with the names and date.
- Crossfades between complementary grounds (purple to mustard at 43 s, mustard to arakku at 54 s) pass through a
  brown frame for about 0.4 s. This is inherent to a fade and acceptable.
- The engine shows an empty silk for about 1 s at 66 s, between the wedding scene and the close. This is engine
  behaviour.
- In the opening, சுப முகூர்த்தம் arrives about 1 s before its rules. It is group 3 because the engine's open scene
  drops group-4 subtitles, so this is the least-bad arrangement.
- Length: C4.

## For the finisher: order of work

1. C2 (with it, C1), then C3, C5, C6 and C7.
2. Re-render all five cards and look again at the phone sheet and the 300% korvai crops.
3. Apply C4 and re-run `make-film --contact-only`.
4. The coulds as time allows. C14 goes to the central engine list.

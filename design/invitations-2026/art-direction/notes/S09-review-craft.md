# S09 Kinkhab Swatchbook: craft review

Craft reviewer, 7 December 2026. This is an independent review of:

- the five cards (wedding, haldi, mehendi, sangeet, reception);
- `assets/swatchbook.js` and `assets/swatchbook.css`;
- `design.json`;
- the film's block and contact sheet.

Nothing in the repository was edited, rendered or filmed. I made all crops and measurements in my scratch folder.

## How I reviewed it

**What I looked at**

- `out/sheet.png`, and `out/sheet-phone.png` at 1:1 phone size.
- Every `<card>.full.png`, all five `.art.png` side by side, and a greyscale copy of all five cards.
- Zoomed crops:
  - the wedding's two bottom pinked corners at 8×;
  - the reception's tapes and the sangeet's mount corners at 2.5×;
  - the cloth on all five cards at 2–3×;
  - the four function-card headlines at 1.2×;
  - the invocation and the family line at 3×;
  - every 34 px line, on the full cards and on the phone renders.
- The film:
  - the contact sheet (63 frames, one a second);
  - frames 0, 2, 8, 55, 58 and 62 s at 1.2–1.5×, plus six mid-film frames at 1.5×;
  - a level trace of the last 8 s of the music.

**What I measured**

- From the renders:
  - the ink extents of every line on all five cards;
  - the gaps round each ampersand;
  - the invocation's clearance above the tape;
  - the board mottle;
  - where the haldi spray sits in its swatch.
- From the code: the corner geometry of the pinked outline in `KS.pinked`, and WCAG contrast from the `KS.FN` colours.
- From the museum files: each swatch's scale and hue shift against its museum crop.

**Currency**

- The renders (00:45:07–00:45:40) are newer than the card HTML (00:43:24), `swatchbook.css` (00:43:02) and `swatchbook.js` (00:43:17).
- The contact sheet (00:46:23) is newer than `design.json` (00:45:53).
- Only `out/check.json` (00:45:40) predates the last `design.json` save, by 13 s. The PNGs do not depend on it. Re-run `render-design.cjs` once after the fixes so that the 0-problems check reads the final `design.json`.
- No file changed while I reviewed.

## Verdict: ship after the musts and shoulds

**What works**

The suite does not look AI-made:

- **Real brocade, used faithfully.** The swatches are photographs of five Indian kimkhwab pieces: four from Cleveland and one from the Met.
  - Every crop is shown below native size (0.375–0.442×).
  - Only levels were adjusted. The mean hue shift against the museum crop is 0.5–1.3°.
  - The weave is crisp at 3×, with no ringing or moiré.
- **Live type.** Two families on one ladder (104 / 80 / 44 / 34).
- **An exact left axis.** Every line's ink starts at x 143–145.
- **Checks passed:**
  - the Devanagari is correctly shaped at 3×;
  - the facts and script lines are verbatim;
  - every line reads at phone size and in greyscale;
  - the film block is the brief's (no particles, vignette 0, parallax 0, one fade, a held end frame).
- **The signature device** is there, and carried out with conviction on four of the five pages.

**What stops it shipping today**

- One construction fault in the device itself: every pinked corner collapses into a 1 px needle (C1).
- Five typographic and compositional faults a stationery studio would not let out:
  - the sangeet's mount turns the swatch into a taped photo print (C2);
  - the function cards' foot lines are strays, and two of them carry dress codes (C3);
  - the wedding's parents line groups with the date (C4);
  - the two families are set in two styles (C5);
  - the invocation is pinned to the tape (C6).

Each fix is a small, measured change, and none needs a new idea.

**Not findings, for the record**

- **The "grandest page".** The wedding has the slate's smallest cloth (460 px) on its coolest board, so it reads as the most formal page rather than "the grandest page". That is the slate's choice.
- **Left weighting.** Every page is weighted to the left, with about 300 px of empty board beside the swatch. The slate ranges everything on x 144 and the axis is clean, so I accept it.
- **Label under the swatch.** The label sits 26–36 px under the swatch; the designer planned 40 px or more. It reads as the swatch's label, which is the concept. The wedding has no room to give (see C4).
- **Two time styles.**
  - The wedding has "Baraat at 7 pm · Pheras at 10:30 pm"; the function cards spell their times out ("At 11 in the morning").
  - Both are the slate's text. The wedding cannot spell out two times within its 12-line budget (P19).
  - If the family wants one style, the function cards can take "11 am", "3 pm" and "7:30 pm". That is a copy decision for the culture review.
- **Function-card names at 80 px**, under §6.4's 96–160 px:
  - the pilot holds §6.4 (since 6 December), and its function-card names are a 40 px small-caps line with a 212 px title as the hero;
  - so the house reads the names range as applying to the hero;
  - on S09's function cards the hero is the 104 px Devanagari title.
- **P17's "top centre" for the invocation.**
  - The slate ranges the invocation left on the page's axis, and the slate's culture review raised nothing.
  - On craft grounds I would not centre it, because that adds a second axis. The ruling is the culture review's.
  - The reception's "Utkarsh & Ishita" order is also the culture review's call.

## Findings

### C1 · must · all five cards · the corners of every swatch

The two bottom corners show the fault; the tapes cover the two top ones.

**Problem (A5 "corners not resolved"; P5)**

- `KS.pinked` starts every side with a tooth tip on the corner and puts that side's first valley half a pitch along it, `depth` px in.
- The previous side's last valley lies half a pitch from the same corner along the other edge, also `depth` px in.
- With pitch 13.95 and depth 7, the two valleys land on one point: 0.4–1.5 px apart after the ±1 px jitter, measured on the wedding and haldi outlines.
- So each corner tooth is a zero-width needle about 10 px long.
- On the renders it is a faint 1 px whisker of cloth standing diagonally off each bottom corner (8× crops of the wedding at x 136–166, y 668–698 and x 585–615, y 672–702).
- A pinked edge whose corners split into hairs is the one construction error this device cannot have.

**Fix**

- In `KS.pinked`, give the first and last valley of each side half depth (3.5 px, same jitter). Each corner then becomes a real tooth with a base of about 5 px.
- Or drop the four corner tips, so that each corner ends in the shared valley, as two crossing pinking cuts do.
- Check all four corners of every card at 8×: no needle or sliver may remain.

### C2 · should · sangeet · the ivory mount and its tapes

The mount spans x 130–758, y 136–764 before the 1.1° turn.

**Problem (P20, P1; the Pinterest-saturated taped print)**

- The cloth and its 14 px mount turn together (1.1°), and the two tapes hold the mount's corners.
- So the cloth sits in an even ivory border with tape at two corners: the taped photo print of a mood board. It is clearest in `sangeet.art.png`.
- On the other four pages the tapes hold cloth; here they hold a print.
- The slate describes something else: "the swatch is tipped onto an ivory #efe9dd mount 14 px larger than it on every side, and the mount onto the board".

**Fix**

1. In `KS.swatch`, draw the mount and its shadow outside the `rotate` group, square to the board (0°).
2. Turn only the cloth on the mount (1.1°).
3. Lay the two tapes on the cloth's top corners: `hold` is the swatch box, not the mount box.
4. Keep each tape on the mount rather than letting it run onto the charcoal. Two options:
   - **28 px mount, tape `dx` 20.** Each tape then runs 25 px past the cloth's side, inside the mount. The mount spans y 122–778, so move the sangeet's text down 14 px; the date then ends at y 1259. This is a deviation from the slate's 14 px mount; record it.
   - **14 px mount, tape `dx` 34.** Each tape runs 11 px past the side.
5. Per-card tape values need an override in `KS.FN`, merged over `KS.TAPE`.

The visible margin round the turned cloth then runs about 8–20 px (14 px mount) or 22–34 px (28 px mount), like a swatch tipped by hand onto a card.

### C3 · should · haldi, mehendi, sangeet, reception · the foot line (ink y 1665–1698)

**Problem (P19, P11, P20; brief §6.4)**

- The foot lines are "Wear yellow", "Dress code: Banarasi or Indo-western", and "#IshitaWedsUtkarsh" on the mehendi and the reception.
- Each is a single 34 px line, the smallest step, standing alone 240–309 px below the details.
- The wedding's two 44 px Devanagari lines hold the foot as a sign-off. One small line does not: it reads as a stray caption and breaks the page's swatch-and-label logic.
- Two of these lines are dress codes that a guest acts on, cut off from the date, time and place.
- They also sit 2–11 px inside the film's y 1700 limit, where WhatsApp lays the sender's caption.

**Fix**

- Make the note the last line of the details block, with its baseline 60 px under the place line:

  | Card | Place baseline | Note baseline |
  |---|---|---|
  | haldi, mehendi | 1343 | 1403 |
  | sangeet | 1359 | 1419 |
  | reception | 1412 | 1472 |

- Keep the same 34 px style, with "Dress code:" in italic. That leaves about 22 px of air under the place line.
- Leave the foot as empty board, so the wedding's family line stays the suite's one sign-off.
- The slate's events give the mehendi and the reception no note. The hashtag (slate data, placed there by the designer) can move into their details block the same way. If it reads as one line too many there, drop it.

### C4 · should · wedding · parents, rule and date (ink y 1142–1296)

**Problem (P11; STUDIO.md defines `parents` as "a 'daughter of…' line under a name")**

- "son of Smt. Archana & / Shri Devendra Tripathi" sits 70 px under the names, but only 17 px above the rule and 36 px above the date.
- So it reads as the head of the details block, not as the groom's line under the names.

**Fix**

- Move the parents block up 34 px: baseline 1166 → 1132, second line 1208.5 → 1174.5.
- That leaves 36 px under the names and 51 px above the rule. Nothing else moves, and the rule (16 px above the date) clearly heads the details.
- This takes air from under the names, so P16 is then met by the names group (the names and their "son of" line): 68 px above to the invitation; 51 px to the rule and 71 px to the date below.
- P16 cannot be met on the name line alone here without a slate change:
  - the swatch is fixed at y 220–680;
  - the date must end above y 1300;
  - the stack between them already has only 241 px of air in seven gaps.

### C5 · should · wedding (hosts and parents) and reception (host line)

**Problem (P11, P12)**

The two sets of parents are set in two styles:

- the hosts, "Smt. Sunanda & Shri Rakesh Rai", are italic as part of the italic invitation, with EB Garamond's italic Et-ampersand;
- the groom's parents are roman with an italic "son of", on a line that ends on the conjunction ("Smt. Archana &" / "Shri Devendra Tripathi").

So the families read as unequal, and the card carries three different ampersands: Eczar in the names, and EB Garamond in italic and in roman.

**Fix**

Set names of people in roman and connectives in italic, on every card.

- **Wedding.**
  - Change the hosts line from `class="tx it"` to `class="tx"`. The invitation line stays italic.
  - Set the parents as `<i>son of</i><br>Smt. Archana &amp; Shri Devendra Tripathi`. The second line is 37 characters, about 500 px from x 144. It stays two lines, so the layout does not move, and each couple sits on one line, like the hosts.
- **Reception.** Set "The Tripathi family" in roman. Its two invitation lines stay italic.

### C6 · should · wedding · the invocation above the swatch (ink y 145–189)

**Problem (brief §4.3; P16 in spirit)**

- The invocation has about 18 px of air above the left tape and about 29 px above the cloth (y 218), well under its own 44 px ink height. The tape's top is at y 207, because of its 9 px lip.
- Meanwhile the card leaves about 160 px above the family line and 223 px below it. The most sacred line looks pinned to the tape.
- At 44 px in Eczar 500, it also weighs as much as the date, above §4.3's 28–36 px for a one-line invocation.

**Fix**

- Set the invocation at 34 px, the ladder's fourth step, so the card still has four sizes. Keep its ink top at y 145 (baseline about 178, ink bottom about 180).
- On the wedding only, lay the tapes with no lip above the swatch: `dy` 9 → 18, through a per-card tape override in `KS.FN`. The tape's top then sits at the cloth's top, about y 215 with its tilt.
- The air becomes about 35 px to the tape and 38 px to the cloth. If the tapes stay as they are, it is about 26 px to the tape.
- Re-check the `.vis` pull-in at the new size.

### C7 · could · haldi · the swatch's composition (x 144–744, y 150–750)

**Problem (the slate's art source: "one whole ivory-and-gold spray … at the centre")**

- The spray runs from y 165 to about 595.
- Its centre is about 70 px above the swatch's centre, and its top bud is 15 px under the swatch's top edge (8 px under the pinking's valleys).
- The lower third is mostly plain saffron.
- The crop cannot move up: its top (source y 176) already sits just under the cloth's frayed upper edge.
- The crop is shown at 0.375×, just under the slate's own 0.38–0.44× range.

**Fix**

- Try the 1440 px crop (885,176)–(2325,1616), shown at 600 px (0.417×):
  - the same top;
  - centred on the spray, whose centre sits about 35 source px (13 display px) right of the current crop's centre;
  - the spray becomes 11 % larger, and sits about 44 px above the swatch's centre instead of 70;
  - the bud stays about 17 px under the top edge, which the cloth sets.
- Use the same levels (black 8, white 250, gamma 1.0) and the same preparation (Lanczos to 1200 px), and update the credit's `use` line.
- Keep whichever crop reads calmer at phone size.

### C8 · could · all five cards · the ampersand in the names

**Problem (P12; hero kerning)**

- The & sits closer to the second name than to the first. Ink gaps before / after it:

  | Card | Names size | Before | After |
  |---|---|---|---|
  | wedding | 104 px | 31 px | 25 px |
  | haldi | 80 px | 23 px | 20 px |
  | reception | 80 px | 24 px | 21 px |

- Eczar's & also sets its upper loop in, so the left gap looks wider than it measures.

**Fix**

- Wrap the & as `<span class="amp">&amp;</span>`.
- Shift it left in `swatchbook.css`:
  - `.n104 .amp { margin: 0 .03em 0 -.03em; }` (3 px);
  - `.n80 .amp { margin: 0 .02em 0 -.02em; }` (1.6 px).
- Judge by eye at 2×.

### C9 · could · design.json · `site.palette.accent2` on all five cards

**Problem**

- STUDIO.md says accent2 "is not a text colour: the website fills its couple-photo placeholder with it, so pick a quiet colour from the card's own art, such as its wall or paper tint".
- Here it is set to the cloths' saturated grounds (#790825, #c05125, #223233, #1d405e, #961332).
- So until a photo is added, a crimson or saffron block would be the loudest thing on the page.

**Fix:** mix each board 10 % toward its ink.

| Card | New accent2 |
|---|---|
| wedding | #d1ccc5 |
| haldi | #cdceb4 |
| mehendi | #d9c4bf |
| sangeet | #3a393a |
| reception | #ddd4ca |

### C10 · could · wedding · the invocation in Canva

**Problem (P23)**

- The `.vis` span's −0.18em margin closes the hole between नमः and the closing ॥. That margin is CSS, and Canva imports the text without it.
- So in Canva the hole comes back: 23 px at 44 px, against 17 px at the opening ॥.
- The same applies to C8's `.amp` margins if they are adopted.

**Fix**

- When the import is made, list it under the wedding's `fix_in_canva` in the suite's `canva.json`, as the brief asks for Canva-only fixes (the pilot's `canva.json` has the field).
- Close the gap by hand in the Canva design.

## Checklists (brief §2)

### A1–A25 (any "yes" is a must)

| Item | Result | Notes |
|---|---|---|
| A1 | pass | One flat board, 78–86 % of each card, plus the cloth's own unrelated colours. No one-hue ramp. |
| A2 | pass | No glow, halo, bloom or vignette. The only shadows are the 2 px contact shadows and the sangeet mount's shadow. |
| A3 | pass | No drawn metal; the zari is photographed. |
| A4 | pass | No AI haldi wash (saffron cloth on a pale leaf-green board), no flatlay set, no pure white or black. The darkest ground is #262629. |
| **A5** | **fail: C1** | Corners not resolved. Otherwise it passes: the cloth is never redrawn, and the ±1 px pinking jitter reads as the weave, not as drift. |
| A6 | pass | |
| A7 | pass | The weave is crisp at 3× on all five cards. |
| A8 | pass | One family of drawn measures (3 px rule, tapes, pinking). No ink filter. |
| A9 | pass | The tapes cross real corners with board beside them. The sangeet's tapes hold the mount instead: C2. |
| A10 | pass | One motif per page, the cloth's own. No props in the text zone. |
| A11 | pass | No figures; the crops are inside the cloth. |
| A12 | pass | Benares and Surat brocades for a Varanasi wedding. |
| A13 | pass | |
| A14 | pass | No text in the art; every word is live. |
| A15 | pass | |
| A16 | pass | See the note below the table. |
| A17 | pass | |
| A18 | pass | |
| A19 | pass | |
| A20 | pass | Two families; four sizes per card (104 / 80 / 44 / 34). |
| A21 | pass | 0.375–0.442× of native; levels only. |
| A22 | pass | One board grain (2 %). The mottle is 1.0–2.0 L*: felt, not seen. |
| A23 | pass | |
| A24 | pass | Five cloths, five boards. |
| A25 | pass | The Devanagari headlines arrive by a soft wipe, line by line, which §6.5.2 allows ("by line or word"). |

A16 detail:

- The weekdays are computed correctly: 9–13 December 2027 runs Thursday to Monday.
- The haldi, Baraat and Pheras use "at"; the parties use "From". No ceremony time uses "onwards".
- The facts and script lines are as the slate gives them.
- ॥ is U+0965 and the visarga is U+0903.

### P1–P25 (any "no" is a should unless marked must)

| Item | Result | Notes |
|---|---|---|
| P1 | pass | C2 weakens it on the sangeet. |
| P2 | pass | Board 78–86 %. Text zones are 80×53 % (wedding) and 80×48 % (function cards), above the importer's floors. |
| P3 | pass | See the note below the table. |
| P4 | pass | Boards #e3e0d8, #dfe3c6, #ecd6d0, #262629, #efe9dd; tinted inks. |
| **P5** | **fail: C1** | |
| P6 | pass | |
| P7 | pass | Seeded per card, identical in every render. |
| P8 | pass | The kimkhwab is shown as cloth, not redrawn. |
| P9 (must) | pass | See the note below the table. |
| P10 | pass | No foil. |
| **P11** | **should: C4, C5** | Three or four sizes per card; hero-to-body 104:34 = 3.06. |
| **P12** | **should: C5, C8** | Lining figures, the curly apostrophe in "daughter’s" and the real italic all pass. |
| P13 | pass | "Sunday, 12 December 2027" in one face. |
| P14 (must) | pass | See the note below the table. |
| P15 | pass | |
| P16 | pass on the cap-height reading | See the note below the table. |
| P17 (must) | craft side passes | One invocation in its own script's face; one honorific system (Smt. / Shri). The placement and the reception's name order are the culture review's (see the verdict). |
| P18 | pass | Banarasi brocade, Varanasi venues. |
| **P19** | **should: C3** | Otherwise complete: weekday, "at" / "From", venue and city, dress codes where used, "Lunch to follow", 12 lines on the wedding. |
| **P20** | **should: C2** | The sangeet's tapes hold a print. Otherwise one grid, one type system and one date block across the suite. |
| P21 (must) | pass | See the note below the table. |
| P22 | pass | Each `.art.png` is the board and its swatch, with clear board beneath. The sangeet's reads as a taped print: C2. |
| P23 | pass | Tracking 0 everywhere; lone lines at 34 px; no faint small text. See C10. |
| P24 | pass | Vector clip, tapes, rule and mount; the cloth is stored at 2× display size. |
| P25 | pass | See the note below the table. |

P3 detail:

- The board covers 78–86 % of the card, above P3's 77 %, because the empty page is the concept. P2 allows 60–85 % calm ground on type-led cards.
- One ink, and one accent on the headline and the rule.
- 4–5 colours, plus the photographed cloth.

P9 detail:

- Five named public-domain objects: Cleveland 1925.492, 1925.708, 1925.716 and 1925.793, and the Met's 2015.796.11.
- One source family (Indian brocade), each object below native size, levels only.
- Each is credited with museum, id, title, licence field and value.

P14 detail:

- Eczar for every Devanagari run, with `lang` set, no tracking, and line-height 1.55.
- Shaping checked at 3× for the 44 px lines and at 1.2× for the 80–104 px headlines: श्री, नमः with U+0903, ॥, शुभ, विवाह, दर्शनाभिलाषी with its reph, समस्त, हल्दी, मेहंदी, संगीत संध्या and स्वागत समारोह.

P16 detail:

- 68 / 70 px of air round the wedding names (cap height about 69 px), and 55–67 px on the function cards.
- Margins are 144 px on the left and 149 px or more on the right.
- C4 moves the wedding's measure to the names group (see there).

P21 detail:

- Every line reads on the 390 px renders. The smallest line is 34 px; the details are 44 px.
- Ink on board is 11.1–13.4:1, and the accent headlines are 5.3–7.1:1 (large text).
- The greyscale copy reads: the accent headlines drop to mid-grey but stay legible.

P25 detail:

- Frame 0 is the poster with the names and the date.
- One transition type.
- The close holds the names and the date to the end.
- The music rings out from 60 s to silence at 63 s. I did not audition the cadence itself.

## The film (brief §6.3–6.5)

**The block matches the slate and §6.5:**

- preset yaman-sitar in E at 84 bpm, seed 79;
- transition fade (0.89 s);
- particles none on all seven scenes;
- parallax 0 (textile), vignette 0, shimmer 0, grain 0.02;
- order mehendi → sangeet → haldi → wedding → reception (the family's dates, 9–13 December).

`film.json` records `arch: "pointed"`. That is the engine's fill for null, and it is harmless with a fade.

**The contact sheet**

- 63 s (inside 45–65) and 21 bars: open 3, mehendi 3, sangeet 3, haldi 3, wedding 4, reception 3, close 2.
- Frame 0 is the wedding poster, with the swatch, the names and the date. By 8 s the venue is in, inside §6.3's first 10 s.
- The text arrives by group, the cloth never moves, and there is one transition type.
- The close wipes the names in again and holds them with the date to the end.
- The layers are the board and the swatch only: clean, with nothing cut off.
- Inside each 0.9 s fade where the wedding meets a function card, the outgoing and incoming swatches double-expose at different sizes (460 px at y 220 against 600 px at y 150). That is inherent in a crossfade, not a finding.

**§6.4 sizes and safe areas**

- The date is 44 px (Eczar), the time and place 44 px (EB Garamond), the wedding names 104 px.
- All text ink is inside x 143–931 and y 145–1698.
- The names and dates are inside y 600–1300 on all five cards. The reception's date ends at 1298 and the wedding's at 1296.
- The invocation's ink top (145) and the haldi's foot line (1698) are 1–2 px inside the limits. C3 moves the foot lines well clear.

## For the finisher

Every measurement above is from the current renders. After the fixes:

1. Re-render. C1 changes all five swatches, C3–C6 move lines, and C2 changes the sangeet's art.
2. Look at:
   - 8× crops of every swatch corner (C1);
   - the sangeet's art at 1:1 (C2);
   - the wedding at 1:1 (C4–C6).
3. Re-run the contact sheet. C3 moves text inside the film's safe area, and C6 changes the first group of the open.

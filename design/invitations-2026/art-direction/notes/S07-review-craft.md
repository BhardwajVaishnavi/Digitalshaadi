# S07 Panetar & Gharchola: craft review

Independent craft review of the five-card Gujarati Hindu suite: `wedding.html` (શુભ લગ્ન), `haldi.html` (Pithi),
`mehendi.html` (Mehndi), `sangeet.html` (Garba) and `reception.html` (Sneh Milan), with its film.
Reviewer: craft (I did not make this design). 7 December 2026.

**Verdict: ship after the musts and shoulds.** 2 musts, 4 shoulds, 7 coulds.

The idea is strong and rooted in ritual. The Panetar, the bride's white-and-red silk from her maternal uncle, is laid on
the Gharchola, the zari-checked bandhani from her in-laws. The suite is built as a counted textile: a 120 px module, a
15 px lattice, four named ties in a fixed diagonal order and a seeded hand. Its Gujarati is correct and well set, it
reads on a phone and in greyscale, and it has no AI tells.

It cannot ship as it stands, for two reasons:

- The four function cards set the names below the studio's 96 px floor.
- The film runs 2.6 s over the suite range.

Four more things a professional would not sign:

- **The Pithi has lost its zari grid.** The card's signature device is missing.
- **The Pithi's ties read as hollow rings.**
- **The cloth on all five cards reads as dice faces** rather than tied cloth.
- **The Pithi's head is spaced wrong:** its Latin line groups with the rites, not with its own word.

None of these needs a new concept. All are concrete edits.

---

## 1. What I looked at, and how

**Read:**
- `PRODUCTION.md` and `STUDIO.md`.
- `research/brief.md`: §2 (A1–A25, P1–P25), §4 (type) and §6.3–6.5 (film).
- The S07 entry in `art-direction/slate.json`.
- `S07-design.md`, for intent only.
- The five HTML files, `assets/panetar.css`, `assets/gharchola.js` and `design.json`.
- `out/check.json`: 0 problems, 0 warnings.
- `films/07-panetar-gharchola/film.json` and `films/make-film.cjs` (the timeline logic).

**Looked at:**
- `out/sheet.png` and `out/sheet-phone.png`.
- Every `.full.png`, `.phone.png` and `.art.png`.
- The film contact sheet `films/07-panetar-gharchola/out/contact.png`.
- Greyscale copies.
- 3× rasters of the PDF proofs (`pdftoppm -r 288` gives exactly 3240 × 5760).
- Zoomed crops of:
  - the ornament (all four ties, the band, the corners and the mirrors);
  - every hero word and every Gujarati run;
  - every small line.

All my crops are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S07/rc/`:

| Crops | Files |
|---|---|
| Sheets | `art-sheet.png`, `grey-sheet.png` |
| 3× rasters | `*-3x.png` |
| Ornament | `orn-1.png`, `orn-2.png` |
| Type | `w-type1.png`, `w-type2.png`, `h-type.png`, `m-type.png`, `s-type.png`, `r-type.png`, `fn-titles.png` |
| Small lines | `h-small.png`, `s-small.png`, `r-small.png`, `fn-small.png` |
| Film frames | `film-frames.png` |

**Measured:**
- Line positions, from ink runs on the 1× renders.
- Contrast, by WCAG relative luminance.
- Weekdays, computed from the dates.
- Film length, from `film.json` and the bar arithmetic in `make-film.cjs`.

**Freshness:**
- The renders (00:42:37–00:43:02) are newer than every HTML file (latest 00:42:24) and `design.json` (00:40:25).
- The contact sheet (00:44:05) is newer still.
- The renders are current, and nothing has changed since.

I edited, rendered and filmed nothing.

---

## 2. Findings

### C1 (must): function cards, the names line

- **Cards:** Pithi, Mehndi, Garba, Sneh Milan.
- **Where:** the `names` element (`s88 semi`) on each card:

  | Card | CSS top |
  |---|---|
  | Pithi | 921 |
  | Mehndi | 858 |
  | Garba | 784 |
  | Sneh Milan | 901 |

- **Problem:** "Nirali & Maulik" is set at 88 px. The handbook's film rules and brief 6.4 require names at 96–160 px "on
  every card", because the cards are the film's frames and must read at 480p. The slate's "Nirali & Maulik at 88 px"
  conflicts with that rule, and the handbook and brief win. This breaks a studio rule.
- **Fix:**
  1. Add `.s96 { font-size: 96px; line-height: 1.1; }` to `panetar.css`.
  2. Use it on the four names lines. The line grows from about 545 to about 595 px wide (x ≈ 243–837), still inside the
     672 px field.
  3. The line box grows 8.8 px. Move the names' top up 4 px and every line below them down 5 px. That gives at least
     64 px of air above the names (one name-height at 96 px, P16) and at least 76 px below.
  4. Re-centre by ink at head = 0.85 × foot, as `S07-design.md` §7 asks.
  5. Names and date stay inside y 600–1300 (the lowest date top moves from 1061 to 1066).
- **Keep the wedding's શુભ લગ્ન at 88 px.** Its head is already the tightest space on the card: 54 px from the band to
  the invocation. The suite's ladder becomes 120 / 96 / 88 / 44 / 40. No card uses more than four sizes, so A20 and
  P11 still hold. Note the new ladder in `design.json`.
- **Then:** re-render the four cards and re-run the contact sheet.

### C2 (must): the film is too long

- **Card:** film.
- **Where:** the `design.json` film block, and `films/07-panetar-gharchola/film.json`.
- **Problem:** the film runs **67.6 s**. At 104 bpm a bar is 2.308 s:
  - The timeline is open 4, Mehndi 4, Pithi 4, Garba 4, wedding 5, Sneh Milan 4 and close 3 bars.
  - That is 28 bars × 2.308 s, plus a 3 s tail.
  - The handbook and brief 6.3 set 45–65 s for a five-card suite (the pilot runs 63 s).
  - `make-film.cjs` does not warn on length, so "no warnings" did not catch it. The designer's notes give 67.6 s
    without flagging the range.
- **Fix:** add `"bars": {"wedding": 4, "close": 2}` to the film block.
  - That makes 26 bars = 60.0 s, plus the 3 s tail = **63.0 s**.
  - **The open keeps its 4 bars (9.2 s).** The wedding's lines land by about 4.5 s and hold, so names, date and venue
    are readable inside the first 10 s, as 6.3 asks.
  - **The wedding scene then holds about 6.9 s,** the same as each function. The wedding is seen twice anyway, in the
    open and in its own scene.
  - **The close holds 4.6 s,** as the pilot's does.
- **Alternative:** `{"open": 3, "close": 2}` also gives 63.0 s, but it leaves only about 2 s of the fully landed wedding
  card in the open.
- **Then:** re-run `make-film.cjs … --contact-only` and check that `film.json` shows a duration of 65 s or less.

### C3 (should): Pithi, the zari grid has vanished

- **Card:** Pithi.
- **Where:** the whole cloth, set in `haldi.html` by `GH.build({ … zari: '#c9a23f' … })`.
- **Problem:** zari #c9a23f on the turmeric #d9921c is **1.08:1**.
  - The grid disappears at full size, on the phone render and in greyscale.
  - The Pithi reads as yellow cloth with red polka dots.
  - The suite's signature device, the Gharchola's zari check (half the suite's name), is missing from this one card
    (P20 one motif hand; P8 a gharchola is a zari-checked bandhani).
  - The other four cards carry the grid at 2.66–4.88:1.
  - The designer predicted this and left it open for the art director.
- **Fix:** on `haldi.html` only, set `zari: '#7d5a12'`.
  - This is an old gold at **2.42:1** on the turmeric: the brief's olive-ochre museum gold (A3), darkened.
  - At the least, use the brief's own museum gold #896b42 (1.90:1).
  - The designer's paler idea, #ecc977, reaches only 1.55:1 and reads as cream rather than metal.
  - Accept it when the double line reads as a grid on `haldi.phone.png` and in greyscale.
  - Record the departure from the slate's #c9a23f in the palette notes in `design.json`. This needs the art director's
    nod.

### C4 (should): Pithi, the ties read as hollow rings

- **Card:** Pithi.
- **Where:** every tie on the cloth, set in `haldi.html` by `centre: '#eec27a'`.
- **Problem:** the 2.5 px tie point is paler than both the red tie (4.06:1) and the turmeric ground (1.56:1). Each 7 px
  kumkum tie therefore reads as a hollow "o", a ring with a hole in it, at sheet size and at 300%.
- **Why it breaks the suite (P6 one hand, P8):** every other card mixes the tie point between the tie and its ground,
  the way a tied tip takes some of the ground's dye:
  - The Sneh Milan's #9a5e36 is the exact midpoint of #c9a23f and #6b1b2e.
  - The wedding's #c98a80 sits a little toward its tie.
  - The Mehndi's #a7bf98 sits a little toward its tie.
  - The Pithi alone inverts the rule.
- **Fix:** `centre: '#c5581e'`. This is the midpoint of #b21f1f and #d9921c: 1.54:1 to the tie and 1.69:1 to the ground.
  The tie then reads solid, with a warmer tip, as every other card's does.

### C5 (should): all five cards, the cloth reads as dice faces

- **Cards:** all five.
- **Where:** the cloth, set in `assets/gharchola.js` by `GH.TIES`.
- **Problem (P8, P1):** at sheet and phone size the cloth reads as rows of dice or domino faces, not tied cloth.
  - Each 120 px square holds one small, centred, symmetric figure inside the 5 × 5 core (30–90 px). An empty margin of
    about 21 px runs to the zari on every side.
  - The **ekdali** is a 3 × 3 of single ties at 30 px: a domino's nine.
  - The **satbundi** spreads its ring to (±30, 0) and (±15, ±30). That is twice the 15 px spacing every other tie uses,
    so it reads as seven loose dots, not as one tie. The slate's "six round a centre" is a small flower.
  - The **trikunti** and **chaubundi** are built of tight 15 px units, and they read best.
- **Fix in `GH.TIES`:**
  1. **Satbundi:** four compact rosettes in the core corners.
     - Centre each rosette at (30, 30), (90, 30), (30, 90) and (90, 90) px.
     - Put six dots round each centre at 15 px, with offsets (±15, 0) and (±7.5, ±13).
     - Fractional lattice indices are fine, because x = 15 × (i + 1).
     - Every spacing stays at 15 px (the slate's 14 px moiré floor), and each rosette reads as one seven-dot tie, like
       the trikunti's and chaubundi's units.
  2. **Ekdali:** a 4 × 4 field on lattice indices 0, 2, 4 and 6 (15, 45, 75 and 105 px). The single ties then run on
     across the zari at one 30 px pitch, as an ekdali ground does, instead of sitting as a die's nine.
  3. **Leave the trikunti and chaubundi as they are.**
- **Check at 390 px:**
  - Moiré.
  - Diagonal banding: the satbundi cell would carry 28 dots against 12–16. If it bands, drop to two rosettes on one
    diagonal.
- **Before re-rendering:** show the art director a 300% crop of all four ties first, then re-render all five cards and
  the contact sheet.

### C6 (should): Pithi, the head group

- **Card:** Pithi.
- **Where:** "Pithi" (subtitle, top 575), between પીઠી (top 395) and the rite line (top 657).
- **Problem (P11 hierarchy from space; P20 one system):** measured by ink, "Pithi" sits 64 px under પીઠી (ink 408–520,
  then 584–612). It sits only 53 px above ગણેશ સ્થાપન · મંડપ મુહૂર્ત · પીઠી (ink 665–712). So the transliteration
  groups with the rites, not with its own word. The Sneh Milan sets the same pair 40 px apart.
- **Fix:** move "Pithi" up 24 px (top 575 → 551), so it sits 40 px under પીઠી as "Sneh Milan" sits under સ્નેહ મિલન.
  - Leave the rite line at 657. Its gap opens to about 77 px, which makes it its own group before the 123 px break to the
    invitation.
  - The title's top does not move, so nothing else shifts.

### C7 (could): Garba, the mirror discs read as pearls

- **Card:** Garba.
- **Where:** every tie on the cloth, set in `sangeet.html` by `mirror: {r: 5}` (fill #f3eee3, 2 px #c9a23f rim).
- **Problem (P8, P18):** the discs are filled with the panel's own cream. On indigo they read as cream pearls or rivets,
  or as holes punched through to the silk, not as abhla mirror glass. Mirror glass reads cool, and the stitched collar
  that holds it is the craft's tell.
- **Fix:**
  - Fill the discs a flat cool grey, #cfd3d6. It is 7.8:1 on the indigo, with no gradient and no glint, so A2 stays
    clean.
  - Optionally, draw the rim as 8–10 short radial zari stitches of about 1.5 × 3 px instead of a solid ring.
  - This departs from the slate's "paper-white", so it is the art director's call.

### C8 (could): Mehndi and Garba, palettes that read as something else at thumbnail size

- **Cards:** Mehndi, Garba.
- **Where:** the whole card, as it appears on the sheet and on the phone.
- **Problem (P18 specificity):** both palettes say something else before the Gujarati cue lands.
  - **Mehndi:** pine-green cloth, a red band, white ties and a gold check read at a glance as Christmas tartan.
  - **Garba:** navy, red and cream under a Latin Shrikhand head read as American varsity.
- **Fix:**
  - **Mehndi:** tint the white ties a pale henna-leaf, #dfe6c8 (the panel is already washed #eef0e2). This breaks the
    snow-on-pine read. Optionally, the art director may move the green toward a henna olive.
  - **Garba:** C7's mirror glass is the fix.

### C9 (could): wedding, the parents line breaks on the ampersand

- **Card:** wedding.
- **Where:** `parents` (top 986).
- **Problem (P12; the rag):** the line breaks as "son of Smt. Falguniben &" / "Shri Kamleshbhai Trivedi", which leaves
  "&" hanging at a line end. The names on the same card lead their second line with "&".
- **Fix:** break before the ampersand instead.
  - New lines: "son of Smt. Falguniben" / "& Shri Kamleshbhai Trivedi" (about 22 and 26 characters).
  - Markup: `<span class="it">son of</span> Smt. Falguniben<br>&amp; Shri Kamleshbhai Trivedi`.
  - Note the change from the slate's break.

### C10 (could): Sneh Milan, the invitation has no connective

- **Card:** Sneh Milan.
- **Where:** `invite` (top 806), running into the names (top 901).
- **Problem (P19, P20):** "The Trivedi family / request the pleasure of your company / Nirali & Maulik" leaves the
  sentence without its connective (at the reception of…). Each of the other three function cards ends its invitation
  on a connective that leads into the names: "Join us to bless", "Songs and henna for", "Dance with us to celebrate".
- **Fix:** either of:
  - Add an italic 40 px line, "to celebrate", between the invitation and the names (11 lines in all).
  - Replace the line with "invite you to celebrate" (23 characters).

  This is slate copy, so the art director and the culture reviewer confirm.

### C11 (could, central): film, the mandala ring opens on the text

- **Card:** film.
- **Where:** every mandala transition; seen on the contact sheet at 27 s, 47 s and 57 s.
- **Problem (P25 every motion has a cause; 6.5.6 text leaves with its scene):** the wipe starts as a 30 px zari ring
  at (540, 960):
  - It lands on the outgoing card's ampersand (the Pithi at 27 s, the Sneh Milan at 57 s) or on the Garba's date line
    (47 s).
  - It sits there for 2–3 frames (r stays under 60 px for about 0.13 s) before it opens.
  - For that moment a gold ring sits on the names.
- **Fix (engine, central):** any of:
  - Start the ring at r of 120 px or more.
  - Start it from a calm area of the frame.
  - Let the outgoing text leave before the ring crosses it.

  Nothing is needed from the designer.

### C12 (could): Mehndi and Garba, the heads are in Latin

- **Cards:** Mehndi, Garba.
- **Where:** `title` (Mehndi top 553, Garba top 480).
- **Problem (P15 bilingual balance; P20):** these two heads are Latin Shrikhand. The Pithi and Sneh Milan lead with
  Gujarati Shrikhand over a Latin line. Across the sheet, the suite changes script on its event word.
- **Fix:** the art director commissions the Gujarati words through the culture reviewer (મહેંદી and ગરબા, to be
  confirmed). Set them as the Pithi's head is set, with "Mehndi" and "Garba" in Rasa 600 at 44 px underneath. The
  finisher cannot add a script that the slate does not give (slate risk 5).

### C13 (could): wedding, the ampersand pushes "Maulik" off centre

- **Card:** wedding.
- **Where:** `groom`, "& Maulik" (top 821).
- **Problem (P12 a good ampersand, set with care; P11):** the whole line is centred, so "Maulik" sits 48 px right of
  "Nirali" (ink centres 588.5 and 540.5). The stack leans right.
- **Fix:** hang the ampersand. Add `padding-right: 97px` to the groom element, so the centred text shifts 48.5 px left.
  - "Maulik" then centres on 540, and "&" starts at about x 277, inside the 204 px field.
  - Keep it live text with its `data-role`.
  - Check the film's names crop afterwards.

---

## 3. The film (brief 6.3–6.5)

**6.3, structure and length**

- The structure is right: open (the wedding poster), then Mehndi, Pithi, Garba, wedding and Sneh Milan in date order,
  then the close. The `order` is justified, because this family holds the Mehndi (27 January) before the Pithi
  (29 January).
- The length is 67.6 s against 45–65 s (**C2**).

**6.4, sizes and safe areas**

| Element | Required | Result |
|---|---|---|
| Date, time and venue, Latin | 40 px or more | Pass: 40–44 px |
| Gujarati lines | 44 px or more | Pass: 44 px |
| Names, wedding | 96–160 px | Pass: 120 px |
| Names, four function cards | 96–160 px | **Fail: 88 px (C1)** |
| Rules beside text | 3 px | None; the 3 px zari pairs are ornament |
| Text inside x 72–1008 and y 144–1700 | Inside | Pass: x 204–876, ink y 303–1523 on all five |
| Names and date inside y 600–1300 | Inside | Pass on all five |

**6.5, the film block**

- Particles: `none` on every scene.
- `vignette` 0, `parallax` 0 (textile), `shimmer` 0, `grain` 0.02.
- Transition: `mandala`, one type throughout, never doors.
- `gold` #c9a23f, `paper` #f3eee3.

Clean.

**The contact sheet**

- Frame 0 is the finished poster, with Nirali & Maulik and Sunday, 31 January 2027 on the panel (6.5.1).
- Gujarati arrives as whole lines (6.5.2).
- Nothing is cut off or doubled.
- Each scene opens on its own cloth with the empty panel.
- The last frame holds the names and the date (6.3).
- The only blemish is the ring opening on the text (**C11**, engine).

---

## 4. One hand across the suite, five moods

**One hand: yes.** Every card shares:

- the panel: size, place, band, trikunti, corner chaubundi, shadow and twill;
- the grid, the lattice, the tie order and seed 52;
- the type ladder and the date block.

**The moods come from the dye alone,** as the slate's one-variable system intends. Seen in date order, the cards run
green, turmeric, indigo, sindoor and maroon: light to dark across the week, with the wedding's red at the peak.

| Card | Mood |
|---|---|
| Wedding (sindoor) | The richest and the most finished. |
| Sneh Milan (maroon, zari ties) | Quiet and grown-up. |
| Garba (indigo, mirrors) | Lively. It would read as Gujarati sooner with mirror glass (C7). |
| Mehndi | Fresh, with a perception risk (C8). |
| Pithi | The weak card: its grid vanishes (C3) and its ties invert the suite's own rule (C4), so it alone looks like a different cloth. |

With C3 and C4 fixed, the five read as one bolt in five dye baths.

---

## 5. Canva readiness

**Ready:**
- `check.json` reports 0 problems.
- Every word is live text with a `data-role`. The wedding's programme rows are role `time`.
- Two families, Shrikhand and Rasa. Both are OFL on Google Fonts, so they can be uploaded to the Brand Kit if Canva's
  library lacks them.
- Tracking is 0 everywhere.
- There is no small low-contrast text. Text contrast is 5.8–14.4:1.
- Lone short lines (hashtags, "Pithi", "Sneh Milan") are 40–44 px, above the 34 px floor.

**Watch at import** (record in `canva.json` per `tools/CANVA.md`; none of these is a finding):
- Each `.prog` row is two runs on a centre axis inside one element, and it may come back as one centred text box.
- Rasa's lining figures come back old-style.
- The Gujarati visarga in નમઃ (U+0A83) may come back as a colon.

---

## 6. Checklist A1–A25 ("does it look AI-made?"; any yes is a must)

No A-item fails.

| Item | Result | Note |
|---|---|---|
| A1 one-hue ramp | pass | Flat fields: silk about 47%, cloth about 42%, red band about 5%, zari 3–4%, ink and tie tints. No ramp. |
| A2 impossible light | pass | No glow, halo, sparkle or vignette. Mirrors are flat. Film vignette 0. |
| A3 gradient metal | pass | Zari is flat #c9a23f. |
| A4 AI palettes | pass | The Pithi is a cream panel on turmeric with red ties, not the one-hue haldi wash. No pure white or black. |
| A5 near-repeats | pass | The grid is exact. The ties vary within a seeded ±12% and ±0.8 px, which is a hand-tied tie's own variation. Band units are fitted per side, and corners are resolved with chaubundi. |
| A6 broken geometry | pass | The 9 × 16 grid and the 15 px lattice close exactly. |
| A7 mush at zoom | pass | Vector dots and rules are crisp at 300%. |
| A8 inconsistent hand | pass | One stroke family: 3 px zari pairs, 7 px ties, 4 px band dots, 1 px shadow. |
| A9 structural nonsense | pass | |
| A10 motif soup | pass | Grid, ties and band (plus mirrors on the Garba). Nothing drawn in the text zone. |
| A11 figures | pass | |
| A12 mash-up | pass | Everything is Gujarati: gharchola, panetar, abhla, party plot. |
| A13 Western stand-ins | pass | |
| A14 pseudo-text | pass | The invocation is live text, once, top centre. |
| A15 background blank | pass, with a caution | The art is a blank cream panel in a patterned frame, but it has no arch and no glow, and the frame is a named cloth. |
| A16 wrong facts | pass | Weekdays computed: Wed 27, Fri 29, Sat 30 and Sun 31 January; Mon 1 February 2027. No placeholders, no "onwards". |
| A17 boilerplate | pass | |
| A18 template furniture | pass | |
| A19 type effects | pass | Real italic and weights 400/500/600 are requested. Shrikhand is at its only weight, 400. |
| A20 type sprawl | pass | Two families, four sizes per card. |
| A21 upscale artefacts | pass | No raster art. |
| A22 false material | pass | One silk with a 1% twill, and one print grain. |
| A23 flatlay | pass | |
| A24 one image, many functions | pass | Each function changes the dye (the Garba also turns its ties to mirrors). |
| A25 film tells | pass | One transition type, no particles, no doors, poster at frame 0, held end. See C11 for the ring. |

## 7. Checklist P1–P25 (premium craft; any no is a should unless marked must)

| Item | Result | Note |
|---|---|---|
| P1 one idea | yes | Panetar on Gharchola. C5 weakens the cloth's read. |
| P2 empty paper | yes | The silk text zone is 62 × 66% (`textZone`). |
| P3 flat-ink economy | borderline (no finding) | See the note below the table. |
| P4 honest grounds | yes | |
| P5 construction logic | yes | 120 px module, 15 px lattice, band fitted per side, corner pieces. The panel's near-misses with the grid are deliberate, per the slate. |
| P6 one hand | yes, except the Pithi tie point | C4. |
| P7 deliberate imperfection | yes | `Craft.rng(52)`; fixed (1, 1) zari offset, which is invisible (no harm). |
| P8 named tradition, own rules | partly no | C5 (dice faces), C4, C7 (mirrors). |
| P9 museum art | n/a | No museum art; credits empty. |
| P10 restrained metal | yes | The zari is the cloth's thread, never on or behind text. |
| P11 hierarchy | yes | 120 / 88 / 44 / 40 (3:1). One serif in three weights plus italic, and one display face. C6 is a spacing fault. |
| P12 typographic detail | yes | `lnum` on Rasa (brief §4.2 F12), curly apostrophe, italic connectives, Rasa's ampersand. No small caps used. C9 and C13 are polish. |
| P13 date as one unit | yes | |
| P14 scripts (must) | yes | See the note below the table. |
| P15 bilingual balance | partly | The Gujarati heads are lettered as well as the Latin. Mehndi and Garba are Latin only (C12). |
| P16 air around names | yes | Wedding: 85 and 87 px around 120 px names. Function cards: 63–70 px above and 81 px below a 58 px name. Margins 204 px. Keep this after C1. |
| P17 cultural precision (must) | yes | One invocation, top centre, in its own script. Shri/Smt. with -ben/-bhai. Pithi, Garba and Sneh Milan are the community's own names. The culture reviewer owns this item. |
| P18 specificity | yes | Party plot, kankotri programme, chaniya choli and kediyu. C7 and C8 are polish. |
| P19 practical completeness | yes | Weekday dates, "at" and "from" times, venue and city, dress codes. See the note below the table. |
| P20 suite logic | partly no | The Pithi loses the grid (C3). |
| P21 phone legibility (must) | yes | Every line is 40 px or more (Gujarati 44). Text contrast is 5.8:1 or more. Greyscale reads. |
| P22 text-free art | yes | Calm and complete. |
| P23 Canva-safe | yes | See §5. |
| P24 print-ready | yes | Vector ornament. Zari on its own flat layer (`L2-zari`). |
| P25 first and last frame | yes | C11 is the engine's. |

**P3 note:** the silk is about 47% of the card, just under 50%. The cloth, at about 42%, acts as a second ground. Counting
the tie point, zari, band, ink and red head, there are 6–7 flat colours per card. I make no finding: the cloth is the
hero and is flat-inked, the tie point is a mix rather than a new ink, and the red head is the one hot accent.

**P14 note:** `lang` is set to gu, or sa for the invocation. There is no tracking, and the Gujarati line-height is 1.5.
Checked at 3×: શ્રી, ણે, નમઃ (Gujarati visarga U+0A83), the dandas (U+0965), લગ્ન (half-ga plus na), સ્ત, ળ, રં, ગણેશ,
સ્થાપન, મંડપ, મુહૂર્ત (reph), પીઠી, સ્નેહ and મિલન.

**P19 note:** three lines run 36–38 characters, and the wedding carries 13 lines, which the slate's risk 8 accepts. Both
are within "about", and both fit the 672 px field.

---

## 8. What to keep (do not lose these in the fixes)

- **The idea:** the Panetar laid on the Gharchola. It is specific, ritual and unlike anything else in the collection or
  the pilot.
- **The counted cloth:** a module, a lattice, named ties, a fixed order and a seeded hand. C5 refines it; it does not
  replace it.
- **The wedding's kankotri programme:** each rite in Gujarati set against its time on an axis.
- **The type pairing:** Shrikhand and Rasa, both Gujarati-native. Correct shaping, the Gujarati visarga, the `lnum`
  figures.
- **The art:** calm and complete text-free art, and a clean film block.

## 9. For the finisher and the art director

- **Slate conflicts that need the art director's nod:**
  - C1: the slate's 88 px names against the handbook's 96 px floor. The handbook wins.
  - C3: the Pithi zari colour.
  - C7: mirror glass instead of paper-white.
  - C12: Gujarati heads for the Mehndi and Garba.
  - C9 and C10: copy and line breaks.
- **C11 is for the central film team,** not the designer.
- **Order of work:**
  1. C5 (the `GH.TIES` change touches all five cards; get a crop approved first).
  2. C3 and C4 (the Pithi colours).
  3. C1 and C6 (type and spacing).
  4. The coulds.
  5. Re-render the five cards and look at the sheet, the phone sheet, greyscale and 300% crops.
  6. Add the C2 film block and run `--contact-only`. Confirm the duration is 65 s or less and that the open still shows
     names, date and venue inside 10 s.

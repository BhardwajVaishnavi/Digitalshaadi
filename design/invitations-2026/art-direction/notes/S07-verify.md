# S07 Panetar & Gharchola: verifier's verdict

## Round 1 (7 December 2026)

Verifier: adversarial, independent of the designer, both reviewers and the finisher. I checked every finding in
`S07-review-craft.md` (C1–C13) and `S07-review-culture.md` (W1–W4) against `S07-fixes.md`, in the source and in my own
render. I then hunted for musts on my own, ran the film contact sheet, and checked brief 6.4 and `design.json`. I edited
nothing in the design.

What I judged:
- Sources: the four function cards 01:45, `wedding.html` 01:44, `assets/panetar.css` 01:44, `assets/gharchola.js` 01:49,
  `design.json` 01:55 UTC. They equal the committed snapshot (`git status` is clean for the design and its notes).
- My render with PDFs: `out/` at 02:03 UTC. Every output has the same byte size as the finisher's 02:01 render, so the
  cards are deterministic.
- My film contact sheet: `films/07-panetar-gharchola/out/contact.png` at 02:04 UTC.

### Verdict: PASS. Ship.

No must remains.
- Both musts (C1, C2) and all six shoulds (C3–C6, W1, W2) are in the source and in the render, and each fix is right.
- The declines hold:
  - C11 is engine work.
  - C12 would add a script line that the slate does not give.
  - Each of the three optional parts not taken has a sound reason.
- The coulds that were applied (C7, C8, C9, C10 with W3, C13, W4) are in place.

My own hunt found no must and no should. Three coulds remain (V1–V3 below), and the engine's C11 is carried for the
central team. None of them blocks release.

The suite looks made, not generated:
- The cloth is built by rule: a 120 px module, a 15 px lattice and four counted ties in a fixed diagonal order, with a
  seeded hand and a fixed plate offset.
- The Panetar panel is the same on every card, and only the dye changes with the function.
- Every word is live text in two Gujarati-native families.
- The Gujarati is the slate's, code point for code point, and it shapes correctly.

The ten art-director points at the end of `S07-fixes.md` still need a nod. They are slate departures, not defects.

### Render and checks

- `render-design.cjs` (with PDFs): **0 problems, 0 warnings** on all five cards, and no design problems or warnings.
- `make-film.cjs --contact-only`: **`"warnings": []`**. The film runs **63.0 s**: 26 bars at 104 bpm (open 4, Mehndi 4,
  Pithi 4, Garba 4, wedding 4, Sneh Milan 4, close 2) make 60.0 s, and the close holds 3 s more. That is inside brief
  6.3's 45–65 s for a five-card suite.
- `make-site-pack.cjs`, run into scratch:
  - One design with five scenes.
  - Each card's `textZone` (62×66% at 19,15) is taken as set, with no widening.
  - It reports no QA problems.

### 1. Every finding, checked

| Finding | Sev | Finisher | In the source | In the render, measured | Judgement |
|---|---|---|---|---|---|
| C1 names at 96 px | must | fixed | `.s96` in `panetar.css`, used by the four `names` lines | QA size 96. Ink x 246–836 (Sneh Milan 244–834), inside the 204–876 field. Ink height 63 px, with 64–71 px of air above and 80 px below (P16). | right |
| C2 film length | must | fixed | `film.bars {"wedding": 4, "close": 2}` | 63.0 s. The open is 0–9.2 s, the names and date are on at 0 s and the venue by 4 s. | right |
| C3 Pithi zari | should | fixed | `zari: '#7d5a12'` (2.42:1 on the turmeric; the slate's #c9a23f is 1.08:1) | The double line reads as a check on the sheet, on the phone and in greyscale. At 3× it is a dark old-gold check. | right; the AD's nod is pending (a slate colour) |
| C4 Pithi tie points | should | fixed | `centre: '#c5581e'`, the midpoint of #b21f1f and #d9921c | At 3× each tie is a solid red dot with a warmer tip. None reads as a hollow ring. | right |
| C5 ties | should | fixed | `GH.TIES`: the ekdali is a 4 × 4 field on a 30 px pitch (16 dots); the satbundi is four rosettes (28 dots). The trikunti (12) and chaubundi (16) are unchanged. | At 3× the rosettes read as single seven-dot ties and the ekdali runs on across the zari. The phone render shows no moiré, only the fixed diagonal rhythm. | right |
| C6 Pithi head | should | fixed | subtitle top 549 (title 393) | Ink: પીઠી ends at y 518, "Pithi" is at 558–587 (39 px below, as "Sneh Milan" is), the rite line starts at 662 (74 px) and the invitation follows 120 px later. | right |
| W1 Pithi invitation | should | fixed | "Join us before the wedding of" | on the card at top 823; in the film at 19 s | right |
| W2 Sneh Milan name order | should | fixed | `Maulik &amp; Nirali` | on the card; in the film from 48 s | right: brief §3.0 says the hosting family lists its own child first |
| C7 Garba mirrors | could | main fix applied | `mirror {r: 5, fill: '#cfd3d6'}` | At 3×, flat grey discs sit in 2 px zari rims, with no glint and no gradient. | fine; the AD's nod is pending (the slate says paper-white) |
| C8 Mehndi ties | could | main fix applied | WHITE `#dfe6c8` with `#99b58d` points | The two dyes separate by tie, also in greyscale. | fine |
| C9 parents' break | could | fixed | `…Falguniben<br>&amp; Shri…` | ink x 326–754 | fine |
| C10 + W3 "to celebrate" | could | fixed | a new `invite` line at top 831 | The slate's two lines are kept verbatim; the card has eleven lines. | fine |
| C13 hung ampersand | could | fixed | `padding-right: 97px` on the groom line | "Nirali" is at x 404–676 and "Maulik" at 370–710, both centred on 540; the "&" is at 276–341. | fine. Canva separates the rendered image, so the line imports where it is drawn. |
| W4 per cents | could | fixed | the concept has "±12%", "2%" and "400%" | `design.json` has no " %" and no straight apostrophe | fine |
| C11 ring on the text | could (central) | not for the finisher | – | It is still there on my sheet: a small ring on the outgoing names at 18 s and on the Pithi's "&" at 27 s. | The decline holds: it is engine work, and the finding asks nothing of the designer. Carried below. |
| C12 Gujarati Mehndi and Garba | could | declined | – | – | The decline holds: ground rule 2 and slate risk 5 forbid adding a script line the slate does not give. |
| C7 stitched rim; C8 olive green; C10 "invite you to celebrate" | could (optional parts) | not taken | – | – | The reasons hold. The stitches would be 0.36 px on the phone and a new mark. The green is the slate's palette. W3 keeps the slate's line verbatim. |

### 2. Independent hunt for musts: none found

- **Facts.** These are the slate's, character for character:
  - every date line, time line, venue and address;
  - the hashtag, on the Garba and the Sneh Milan only;
  - the hosts line and both parents' lines;
  - "Kanku Party Plot, Ahmedabad" on one line on the wedding.
- **Weekdays**, computed: Wed 27, Fri 29, Sat 30 and Sun 31 January, and Mon 1 February 2027. All five match.
- **Departures from the slate.** They are wording and layout only, and each is reported for the AD in `S07-fixes.md`:
  - the order of the names on the Sneh Milan (W2);
  - the parents' break (C9);
  - the designer's and the finisher's invitation lines (W1, W3);
  - the 96 px names (C1).
- **Script lines.** All eight runs in the HTML equal `script_lines` code point for code point:
  - the visarga is U+0A83 in નમઃ;
  - the dandas are U+0965, with spaces inside;
  - the middle dots in the Pithi line are U+00B7.

  Each run carries the slate's `lang` (`sa` for the invocation, `gu` for the rest) on its own element or span. There
  is no other non-Latin text on any card.
- **Shaping**, checked in 3× rasters of the PDF proofs:
  - Rasa: શ્રી, ણે, નમઃ with a true visarga, Rasa's own ॥, સ્ત and ળ, ભો, રં, સ્થ, મંડ, and મુહૂર્ત with its reph.
  - Shrikhand: શુભ લગ્ન (ગ્ન formed as half-ga plus ન), પીઠી, સ્નેહ and મિલન.
  - Nowhere is there a dotted circle, a broken conjunct or a colon.
- **Fonts.** The five PDFs embed only Shrikhand and Rasa, so no glyph falls back to another face, the dandas and the
  middle dot included. Italic is used only at 400, as loaded; weights 500 and 600 are loaded.
- **Phone.**
  - The smallest Latin line is 40 px (about 14 px at 390 wide), and the Gujarati is at 44 px.
  - Text contrast is 5.7:1 at worst: the red #b21f1f lines against the darkest silk pixel (5.84:1 on the plain
    panel). The ink lines are 10.5–14.1:1.
  - The greyscale copies of all five phone renders read.
- **Nothing cut off.**
  - QA reports no clipped line.
  - Every text block's ink is inside x 235–845 and y 303–1519.
  - Of 5052 tie circles and 2495 mirror circles, none straddles the panel's edge or comes within 3 px of it.
  - The 9 × 16 grid fills the card exactly.
- **Text-free art.** All five `.art.png` show the cloth and an empty, banded Panetar: complete and calm. Each text
  zone holds silk only (luminance 0.836–0.860).
- **AI look.** No item of A1–A25 fails. The inks are flat, the grid is exact and the ties are counted. There is no
  glow, gradient, figure or clip-art, and the Pithi is not the one-hue haldi wash.
- **One hand.** All five cards share:
  - one panel, grid, lattice, tie order and seed;
  - one stroke family;
  - one type ladder (120 / 88 / 44 / 40 on the wedding, 120 / 96 / 44 / 40 on the function cards).

  Each function changes the dye (the Garba also turns its ties into mirrors).

### 3. The film and brief 6.4

- **Contact sheet.**
  - Frame 0 is the finished poster, with "Nirali & Maulik" and "Sunday, 31 January 2027".
  - The programme rows fade up one by one, and the Gujarati arrives as whole lines.
  - The scenes follow the slate's order: Mehndi 9.2 s, Pithi 18.5 s, Garba 27.7 s, the wedding 36.9 s, the Sneh Milan
    46.2 s, then the close at 55.4 s.
  - The film holds on the names and the date to 63 s.
  - The cloth stays whole and still in every frame.
  - The only blemish is C11.
- **Sizes**, on every card:

  | Element | Required | Result |
  |---|---|---|
  | Latin date, time and venue | 40 px or more | 40–44 px |
  | Gujarati lines | 44 px or more | 44 px: the invocation, the programme's rite names and the Pithi line |
  | Gujarati titles | – | 88 / 120 px |
  | Names | 96–160 px | wedding 120 px; the four function cards 96 px |
  | Rules beside the text | 3 px | none; the frame is the 24 px band |

- **Safe areas.** All text is inside x 72–1008 and y 144–1700. The names and date (ink) sit inside y 600–1300 on every
  card:

  | Card | Names | Date |
  |---|---|---|
  | Wedding | 709–909 | 1149–1186 |
  | Pithi | 930–993 | 1074–1111 |
  | Mehndi | 866–929 | 1010–1047 |
  | Garba | 793–856 | 937–974 |
  | Sneh Milan | 938–1001 | 1082–1119 |

- **The film block.**
  - Particles are `none` on all seven scenes.
  - `vignette` 0, `parallax` 0 (a textile), `shimmer` 0, `grain` 0.02.
  - One transition type, `mandala`, never doors.
  - `gold` #c9a23f, `paper` #f3eee3.
  - The `order` is justified, because the Mehndi (27 January) comes before the Pithi (29 January).
  - The slate's `engine_work` is a central decision, so there are no hook layers to prepare.

### 4. design.json

- **Complete.** It has slug, title, kind, concept, style, traditions, region, fonts, the palette (with per-function
  colours and notes), five cards with headlines, the film block, and `credits: []` (vector art, no museum piece,
  correct).
- **Site blocks.**
  - Every card has `lettering`, `emphasis`, `align`, `backdrop`, `palette` and `textZone`.
  - Measured against the art inside each zone, the worst case is 5.42:1 (the Mehndi's soft #2f6b35). Every ink, soft
    and accent colour clears 4.5:1.
- **The headlines** are the slate's: Shubh Lagna, Pithi, Mehndi, Garba, Sneh Milan.

### Remaining (all could)

- **V1 · could · `mehendi.html` · the invitation line, top 759.**
  - **Problem.** "Songs and henna for" leads into "Nirali & Maulik" at the Desai home, and the slate's note is "An
    afternoon of songs and henna at the bride’s home". The two lines can read as the groom's henna at the bride's own
    Mehndi, the reading W1 removed from the Pithi.
  - **Why only a could.** It is softer than W1. "Bless" names the Pithi's own rite, while "for" can mean "in honour
    of", and the mehndi songs do sing of the pair. A Mehndi card that names the couple is common, and the culture
    reviewer read this line and left it.
  - **Fix.** Change the text to "Songs and henna for the wedding of" (34 characters). Keep the same element, top and
    Rasa italic 40 px. Measured from the Pithi's "the wedding of" (216 px), the line will be about 527 px wide, inside
    the 672 px field, so nothing else moves.
  - **Then.** Re-render the Mehndi and the contact sheet. The culture reviewer confirms.
- **V2 · could · `haldi.html` · the title પીઠી, top 393.**
  - **Problem.** Its ink centres on x 547, 7 px right of the axis. Every other line in the suite centres within
    540 ± 2.5 px, "Pithi" directly beneath it included.
  - **Fix.** Set `style="top:393px; padding-right:14px"`, which moves the centre to 540. Confirm by eye in a 3× crop
    against "Pithi".
- **V3 · could · `design.json` · `cards[].site.palette.accent2`.**
  - **Problem.** All five values are the saturated cloth grounds. STUDIO.md asks for a quiet tint (the website fills
    its couple-photo placeholder with it). It has no effect today, because `make-site-pack` sets `photoZone: null`.
  - **Fix.** Use the cloth seen through the silk (25% cloth over the panel):

    | Card | accent2 |
    |---|---|
    | wedding | #d9b8b0 |
    | haldi | #edd7b1 |
    | mehendi | #becfb7 |
    | sangeet | #c0c0c5 |
    | reception | #d1b9b6 |

- **C11 · could, central · film.** The mandala ring opens on the outgoing names for about 0.13 s (18 s and 27 s on this
  sheet).
  - **Fix (engine, not the designer).** Start the ring at r ≥ 120 px, or start it after the outgoing text has left.

### For the art director (carried from `S07-fixes.md`, unchanged)

Confirm or overrule:
- C1: the 96 px names.
- C3: the Pithi zari #7d5a12.
- C7: the Garba glass grey #cfd3d6.
- C5: the new ties. The 300% crop is in the finisher's scratch folder.
- W1: the Pithi's invitation line.
- W2: "Maulik & Nirali" on the Sneh Milan.
- C10 and W3: "to celebrate".
- C9: the parents' break.
- C12: commission મહેંદી and ગરબા.
- C2: the film bars.

Also, slate risk 4: the 7:21 pm Hast Melap and the Pithi morning are drafts until the family's panchang confirms them.

### Scratch

Everything is in the session scratchpad, under `work/S07/ver/`:
- Scripts:
  - `cp.cjs` (code points);
  - `ink.cjs` (ink boxes and gaps);
  - `edge.cjs` (ties against the panel edge);
  - `zone.cjs` (site contrast);
  - `crops.cjs`.
- Crops:
  - `gu-1.png` (the Gujarati runs at 3×);
  - `orn-1.png` (the title and two cloth corners at 3×);
  - `orn-2.png` (the Mehndi, Garba and Sneh Milan ties at 3×);
  - `art-grey.png` (the art and the greyscale phone renders);
  - `wed-1x.png` (the wedding panel at 1:1).
- Logs and the scratch site pack: `render.log`, `film.log`, `pack/`.

## Art director's rulings (7 December 2026)

Verifier of the ruling round (adversarial, independent of the finisher). Inputs: the rulings AD1–AD3 (my round-1
coulds V1–V3), the finisher's new section in `S07-fixes.md`, and the S07 entry in `slate.json`. File times are UTC. I
changed nothing in the design or film folders except what the two tools regenerate (`out/`, and the film's `cards/`,
`beats.json`, `index.html` and `out/contact.png`; the tracked `film.json` came out unchanged). My scripts, crops and logs
are in `work/S07/adv/` in the scratch folder.

### Verdict: PASS. All three rulings are in and done well, and no must remains.

- **AD1** (the Mehndi's invitation line), **AD2** (પીઠી on the axis) and **AD3** (the five `accent2` tints) are in the
  source and in the render, exactly as ruled, and nothing else moved.
- **My own hunt on the two changed cards found nothing**: no must, no should and no new could.
- **Render** (`render-design.cjs` with PDFs, 03:57:27–03:57:54, after the last source edit at 03:47): 0 problems and
  0 warnings on all five cards, and no design problems. All 17 PNGs (each card's full, art and phone render, and both
  sheets) are byte-identical to the finisher's 03:48 render. The five QA text zones are unchanged.
- **Film** (`make-film.cjs --contact-only`, 04:01:36–04:02:17): 63.0 s, 26 bars at 104 bpm, `"warnings": []`.
- **The slate.** The S07 entry in `slate.json` hashes the same at 4f4251b, 5e47375, 26e9441 and 571e861 and in the
  working tree. The S07 section of `SLATE.md` is also the same at 4f4251b, at HEAD and in the working tree. So the art
  director's latest slate update did not touch S07. None of the three rulings is a slate fact (an English line, an
  alignment, a website colour), so the cards and the slate still agree on every fact.
- Only the engine's C11 remains (could, central).

### 1. The rulings, checked

| ID | Card | In the source | In the render, measured | Verdict |
|---|---|---|---|---|
| AD1 | Mehndi | In `mehendi.html` the `invite` line (class `tx it`, group 2, top 759 px) reads "Songs and henna for the wedding of": 34 characters, ASCII, with plain spaces. In the live page it is Rasa italic 400 at 40 px, line-height 52 px, lining figures, untracked. | The text range is x 279.0–801.0 (522 px), centred on 540.0. The ink is x 280–803 (524 px; the ruling said about 527) and y 767–801, as before, 76 and 73 px inside the 672 px field. The ink gap to the names is still 64 px, and the block still runs y 555–1230 (head 307, foot 361, 0.850). Against the verified render, only x 280–803, y 767–801 changed. | **In, and done well.** |
| AD2 | Pithi | In `haldi.html` the title's style is `top:393px; padding-right:14px`. Its class, `lang="gu"`, role `title` and group 1 are unchanged, and its text is still U+0AAA U+0AC0 U+0AA0 U+0AC0, the slate's પીઠી. | The ink moved from x 418–676 to x 411–669 (y 406–518). Its box centre moved from 547.0 to 540.0, the same as "Pithi" beneath it (x 498–582, 540.0). The move is a pure 7 px translation. In a 262 × 116 px box, the new title against its old self 7 px to the right has 28,739 of 30,392 pixels identical. The rest differ by 3 levels at most (anti-aliased edges over the silk's twill), so the shaping is untouched. Against the verified render, only x 411–676, y 406–518 changed. | **In, and done well.** |
| AD3 | all five (`design.json`) | `site.palette.accent2` is wedding #d9b8b0, haldi #edd7b1, mehendi #becfb7, sangeet #c0c0c5 and reception #d1b9b6. `git diff` shows seven changed lines in all: these five in `design.json` and one in each of the two cards. | I recomputed 0.25 × cloth + 0.75 × silk per channel: all five match exactly, the Mehndi over its own #eef0e2. Against their silk they are 1.21–1.60:1. In a scratch site pack (one design, five scenes) each tint lands on its own scene. `photoZone` is still null, so the website shows none of them yet. | **In, and done well.** |

**AD1, the words.** The card now reads: Mehndi / Songs and henna for the wedding of / Nirali & Maulik / Wednesday,
27 January 2027 / From 3 in the afternoon / The Desai home / Satellite, Ahmedabad.
- **It is natural Indian English.** It is one sentence that runs into the names and names the wedding as the occasion.
  At the bride's home it reads as the families' henna for the wedding, not as the groom's.
- **No line echoes another.**
  - "Wedding", "songs" and "afternoon" each appear once.
  - "Henna" under "Mehndi" glosses the title, as it did before the ruling. It is the slate's own phrase ("an afternoon
    of songs and henna").
  - Across the suite, the Pithi's line also ends "the wedding of", and the film shows the two cards back to back (from
    9.2 s and from 18.5 s). I weighed this and leave it. The two lines open differently, the art director ruled with
    the Pithi's line in view, and "…the wedding of" is the formula function inserts share. It is not an echo on any
    card.
- **The craft holds.**
  - In a 3× screenshot of the line and the names, the italic is true, the word spaces are even, and the two descending
    italic f's touch nothing.
  - On the 390 px phone render the line reads at about 14 px, at 10.5:1.
  - It is now the second-widest invitation in the suite. In ink: Garba 382 px, Pithi 424, Mehndi 524, and the Sneh
    Milan's "request the pleasure of your company" 541. It is still narrower than the names (591 px), so the column
    keeps its shape.

**AD2, by eye.** I looked at a 2× crop of the head (before and after, with and without a guide at x 540) and a 3×
screenshot. પીઠી now sits square over "Pithi".
- **The measure.** The ink centroid is 546.4, because the tall ી makes the word right-heavy (the names' centroid is 544
  and the invitation's 545). The ruling's measure is the ink box, though, and by eye the word is centred.
- **Why it moved.** Shrikhand's side bearings set these glyphs 7 px right of their advance box. The padding moves that
  box (text range 404.0–661.9, centred on 533.0), so the ink lands on the axis.
- **Nothing downstream reads the padded box.**
  - The film crops the title from its text range (`T0-title.png`, x 343, 380 × 297) and puts it back in the same place.
  - The QA and the site pack measure text ranges too.
  - Canva imports by layer separation of the full render, so the title arrives where it is drawn.
- **The four function titles** now centre at 540.0 (Pithi), 542.5 (Mehndi), 540.5 (Garba) and 541.5 (Sneh Milan). The
  Mehndi's slanted Shrikhand sits at the ruling's +2.5 limit. That is unchanged, and it reads centred.

**AD3, quiet.** The five tints read as each cloth seen through the panel: dusty rose, pale turmeric, sage, a soft grey
and dusty mauve.
- **The Garba's grey.** Through the warm silk, the indigo cancels to a near-neutral grey. It sits close to that card's
  own glass-grey discs (#cfd3d6), so it is still a colour from the card's art.
- **The Pithi's #edd7b1.** The finisher's distances are right as CIE76: 6.1 from A4's haldi wash #FCE7BB, where the
  rejected washed panel #f6e7b8 is 2.8. In CIEDE2000 they are 3.9 and 2.5. The tint fills only the website's photo
  placeholder, never a card.

### 2. Independent must hunt on the changed cards

- **Facts.** My script compares every `.tx` line of the five cards with `slate.json`.
  - Every date line, time line, venue and address is verbatim.
  - Weekdays, recomputed from the ISO dates: Wednesday 27, Friday 29, Saturday 30 and Sunday 31 January, and Monday
    1 February 2027.
  - All eight script lines are exact runs, each with the slate's `lang`.
  - The Mehndi carries no non-ASCII character.
- **Fonts and shaping.**
  - In the live page both cards load Shrikhand and Rasa (400, 500, 600 and italic).
  - Both PDFs embed only Shrikhand and Rasa, and every line extracts as text, પીઠી and the rite line included.
  - The Pithi's Gujarati is pixel for pixel as verified, apart from the title's move.
- **Phone.** Nothing is under 40 px (about 14 px on a 390 px phone). On each phone render only the ruled element
  changed, and both read.
- **Cut off.** QA reports no clipped line. The ink stays inside x 246–836 on both cards, and inside y 406–1406 on the
  Pithi and y 555–1230 on the Mehndi.
- **Text-free art.** All five `.art.png` are pixel-identical to the verified ones, so the website's art is unchanged.
  I did not re-read them.
- **AI look and one hand.** Only a line and a 7 px move changed. On the suite sheet the five cards still read as one
  Gharchola dyed five ways, in one type system.
- **No must and no should found.**

### 3. Film, brief 6.4 and the site block

- **Contact sheet.** Against the verified sheet, only the ruled elements changed (apart from the jitter below): the
  Mehndi's line in frames 10–18, and the Pithi's title in frames 19–27.
  - Frame 0 is the poster.
  - **The Mehndi.** At 10 s the title and the whole new line are in, and the names are inking in. The card is complete
    from 11 to 17 s. `T1-invite.png` (x 265, 550 × 68) holds the whole line.
  - **The Pithi.** The head and the invitation arrive at 19 s. The card is complete from 20 to 26 s, with the title
    square over "Pithi".
  - The close holds the names and the date to 62 s. Nothing is doubled or cut.
  - The only blemish is still C11: the ring on the outgoing names at 18 s and on the "&" at 27 s.
- **Run to run.** My sheet is not byte-identical to the finisher's 03:51 sheet. Frames 47–54 (the Sneh Milan, which no
  ruling touched) differ by at most 33 levels, summed over RGB, on text edges.
  - A second export of the Sneh Milan's layers shows why. The three Rasa SemiBold crops (the subtitle, the names and
    the date) place their glyphs up to 0.28 px apart from one export to the next. The crop boxes are identical, and
    the ink totals agree within 0.25%.
  - It is invisible, and it is not a font race: a synthesised bold would add several per cent of ink.
  - It is a note for the central film team, in case byte-identical sheets are wanted. There is nothing for S07 to do.
- **Brief 6.4 on the two changed cards.**
  - Dates are 44 px Latin; times, venues and addresses are 40 px.
  - The Pithi's rite line is Gujarati at 44 px, under its 120 px title.
  - The names are 96 px.
  - All text is inside x 72–1008 and y 144–1700.
  - The names and the date are inside y 600–1300. On the Pithi the names are at y 930–993 and the date at 1074–1111;
    on the Mehndi, 866–929 and 1010–1047.
  - There are no rules beside the type.
- **The site block still fits the art.**
  - On every card the declared zone {19, 15, 62, 66} (x 205–875, y 288–1555 px) holds only silk in the unchanged art,
    at luminance 0.836–0.860.
  - Against the zone's lightest and darkest pixels, the site's ink, soft and accent colours clear 4.5:1 on all five
    cards. The worst is 5.42:1, the Mehndi's soft.
  - The measured zones are unchanged: wedding 17/14/66/67, Pithi 21/19/59/57, Mehndi 21/25/59/41, Garba 20/21/61/50 and
    Sneh Milan 21/19/59/57.

### 4. The finisher's record

Every figure in the new section of `S07-fixes.md` matches my own measurements:
- the before and after boxes and centres;
- the 64 px gap and the 0.850 head/foot;
- the pixel-diff boxes and the seven-line diff;
- the tints and their contrasts;
- the film's crops and frame times;
- the unchanged slate.

### Remaining

- **C11 · could, central · film.** The mandala ring opens on the outgoing names for about 0.13 s (18 s and 27 s on this
  sheet).
  - **Fix (engine work, not the designer's):** start the ring at r ≥ 120 px, or start it after the outgoing text has
    left.
  - Carried from round 1.
- Nothing remains for the finisher.

### Still open for the art director (carried, unchanged by these rulings)

These are slate departures and decisions, not defects. `S07-fixes.md` describes each one.
- C1: the 96 px names.
- C3: the Pithi zari #7d5a12.
- C7: the Garba's glass grey #cfd3d6.
- C8: the Mehndi's undyed ties in #dfe6c8.
- C5: the new ties (the 300% crop is in the finisher's scratch folder).
- W1: the Pithi's invitation line.
- W2: "Maulik & Nirali" on the Sneh Milan.
- C10 with W3: "to celebrate".
- C9: the parents' break.
- C2: the film bars.
- C12: commission મહેંદી and ગરબા.
- Slate risk 4: the 7:21 pm Hast Melap and the Pithi morning are drafts until the family's panchang confirms them.

### Scratch

Everything is in `work/S07/adv/` in the scratch folder:
- Scripts:
  - `diffbox.cjs` (boxes of changed pixels);
  - `lines.cjs` (each line's ink box and centroid);
  - `dom.cjs` (text, fonts and code points from the live page);
  - `facts.cjs` (the cards against `slate.json`);
  - `zonecheck.cjs` (the site zones against the art);
  - `cells.cjs` (contact-sheet frames);
  - `titlecrop.cjs` and `shot3x.cjs` (crops).
- Crops:
  - `pithi-title-before-after.png`;
  - `p-title-3x.png`;
  - `m-invite-3x.png`;
  - `phone-pair.png`;
  - `film-changed.png`.
- Logs and the scratch site pack: `render.log`, `film.log`, `pack/`.
- Other folders:
  - `fin-out/`: the finisher's renders, copied before my run;
  - `relayer/`: the re-exported Sneh Milan layers.

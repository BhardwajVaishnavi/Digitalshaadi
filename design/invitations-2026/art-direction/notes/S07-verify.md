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

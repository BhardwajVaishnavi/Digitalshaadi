# D12 Kasavu & Cross: craft review

Independent craft review of `designs/12-kasavu-and-cross/` (wedding.html, WEDDING, Holy Matrimony; engagement.html,
ENGAGEMENT, Manasammatham) and its film contact sheet, against PRODUCTION.md, STUDIO.md, brief §2 (A1–A25, P1–P25),
§4, §6.3–6.5 and the D12 slate entry. I did not make this design and changed nothing in the repository.

## What I looked at

- **Freshness.** The renders in `out/` (00:26 UTC) are newer than every source (design.json 00:20, engagement.html
  00:21, assets/kasavu.js 00:22, wedding.html 00:23), and the film layers and `films/12-kasavu-and-cross/out/contact.png`
  (00:24) are newer than the HTML too: all current. `check.json`: 0 problems, 0 warnings.
- `out/sheet.png`, `out/sheet-phone.png`, both `.full.png` and `.art.png`, greyscale copies of both cards, the contact
  sheet, and crops: the emblem at 4×, the head slice, the cloth's edge and the kara at 3×, both name lines at 1.6×, the
  ampersand at 2.5×, every 40 px line at 2×, മനസ്സമ്മതം at 1.4× and 3×. Tones, ink rows and k-means measured with sharp
  (scratch scripts). The pilot's `wedding.phone.png` as the bar for finish only.
- Scratch images: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D12/`
  (`art-and-grey.png`, `crop-art1.png`, `crop-names.png`, `crop-small.png`, `crop-ml.png`, `sim-cloth.png`).

## Verdict

**Ship after the shoulds.** No musts: the facts, weekdays, Malayalam shaping, phone legibility, contrast and the film
block are all right, and nothing on either card looks AI-made. But as it stands the card does not yet carry its own
idea. The kasavu, the signature material, is invisible (ΔL* 1.6 from the paper and smoother than the paper), so what
reads is a cream card with a gold stripe at the top and the foot and a small outline cross icon: a generic
gold-border template rather than a strip of the bride's kasavu laid on a letterpress card. The engagement's
full-bleed sandal band reads as a web banner and leaves an empty bar in the site art. The type is clean (the Cormorant
Upright names and ampersand are lovely, Forum's figures and apostrophe are right) but flat: eleven lines at one size
in one face. The film runs 43 s against 25–35 s. Each fix is local (tones, one layer, CSS, design.json); none needs
the concept reworked.

## Findings

### C1 · should · both cards · the kasavu at the foot (y 1659–1920) and the wedding's head slice (y 0–64)
**Problem.** The cloth does not read, so the signature device reduces to two gold stripes (P1, P8, P18; slate risk 3).
Measured on the renders: paper #f1ecdf, L* 93.5; cloth #eee7d7, L* 91.8: ΔL* 1.6, a 1.04:1 step, below what a phone
shows. The cloth is also *smoother* than the paper (luminance sd 0.95% against the paper's 1.27%), so the weave reads
as a flat tint, not as cloth. The 0.5 px shadow lands as one darker row at y 1658 (L* 91.2) that reads as a seam or a
render line. In the phone render and in greyscale the strip y 1659–1827 disappears and only the kara is left. On the
head slice the 13 px of cloth under the zari line (y 51–64) reads as a stray strip.
**Fix.** Make the cloth a material while keeping it flat: (1) raise the weave to the slate's own 3% ceiling, about
2–2.5× the present 1% average, slubs at most 4–5% so they stay threads and do not look like scratches. The cloth must
carry more texture than the paper. (2) Make a tone step of about ΔL* 4 between paper and cloth (cloth near #e9e1cf, or
the slate's #e6decb as its shade side) in place of 1.6. (3) Draw the top edge as cloth: a 1–1.5 px #ddd3bd edge line
in place of the 0.5 px shadow, with a seeded fray of 1–3 px thread ends or a turned hem (a fold line and a 4–6 px
lighter band). A scratch simulation of (1)–(3) on a copy of the render reads as a strip of cloth at phone width and in
greyscale (`work/D12/sim-cloth.png`). On the head slice, either show about 24 px of the same cloth with the same edge,
or cut the slice at the zari line (y 51). Check the phone render, the greyscale copy and the contact sheet for moiré.

### C2 · should · engagement · the sandal plate, y 376–737, full bleed (1080 × 361 px, 18.8% of the card)
**Problem.** A hard-edged, full-bleed band reads as a web hero band or a slide title bar, not as print. It is the
loudest thing on a white-on-white card (ΔL* 7.7 against the paper, the kasavu's step is 1.6), so it takes the hero
role from the kasavu (P1). The slate asked for sandal *touches*. The band splits one sentence across a colour edge:
"The Kalarickal and Pallathussery families" sits inside it and "invite you to the betrothal of" outside. Its colour
#e9d5c3 is A4's AI-flatlay parchment (#EAD6C2, ΔE ≈ 1), and it carries the title in #8e6a2e, near the champagne
ramp's dark end (#947447). That is not the A4 set, but it puts the card's only colour field on a known AI swatch. The
hero is the card's lowest-contrast text (3.4:1 on the band, mid-grey on light grey in greyscale). With the band the
card has six colours (P3). In `engagement.art.png` the band is left empty under the cross (P22), and in the film it
arrives empty at 10.0 s, like a loading placeholder.
**Fix.** Remove the `#field` layer. Set മനസ്സമ്മതം on the paper in #8e6a2e (4.3:1, up from 3.4:1), let the families'
line run straight on into the invitation line with the usual group gap, and re-space the card (C5). Drop the site
`textZone` override, which was set only to step around the plate, or set it to the new clear area. If a sandal touch
is wanted, give it to this card's foot cloth (cloth #e9d5c3 under the same kara). The cloth then reads (ΔL* 7.7), and
the betrothal card changes one deliberate variable, its cloth's colour. The culture reviewer should confirm that a
sandal-bodied kasavu suits a Manasammatham.

### C3 · should · both cards · the emblem (x 507–572, y 150–239)
**Problem.** It reads as an outline icon from an icon set rather than a drawn mark. The cross is drawn as the outline
of a solid cross (the shaft is two 4 px lines with a 5.6 px gap), with a uniform stroke and round caps throughout. The
lotus is one closed lens with four spikes, and the cross's stem disappears into the top of that lens, so at 1:1 the
cross stands on a closed bud or an egg rather than in an open lotus. On a 90 px emblem the 4 px line leaves the bud
counters 2–3 px wide, so they close up at phone width, where the whole emblem is 32 px. The slate asks for "one
continuous 4 px line … as a pen's would" (P6, P8; the clip-art question).
**Fix.** Draw the cross as the slate describes it: the shaft and arms as single strokes, each end a three-lobed loop,
in place of the outline of a solid cross. Redraw the lotus as an open flower: a pointed front petal that stops below
the cross's foot (or a cleft centre the stem rises from), the inner pair rising at 30–40°, and the outer pair turning
up at the tips in place of lying flat. Then open the buds: either draw the emblem about 110 px tall with the same 4 px
line (blessing down about 20 px), or keep 90 px and use a 3 px line. Either way the bud counters should be at least
4 px at 1×. Check at 1×, at phone width and at 4×.

### C4 · should · both cards · type hierarchy: every line but the names (and title) is Forum 40 px
**Problem.** The hosts, the house names, the invitation and the parents speak in the same voice and at the same size
as the date, time and venue. The wedding card reads as an even list of 11 lines, and the date is found only by the
rule above it (P11; STUDIO.md: names, then date, then venue and time, then the small print; brief §4.3 sets secondary
lines at 30–36 and the details at 38–44). The pilot, the bar for finish, gives its invitation line and its date their
own voices.
**Fix.** Set the invitation lines ("request the honour of your presence / at the marriage of their daughter";
"invite you to the betrothal of") in Cormorant Upright 600 at 40 px, as the blessing is. This adds no family and no
size, and it gives the card the alternating formal and calligraphic voice an invitation has. Set the two house-name
lines (Kalarickal House, Kottayam; Pallathussery House, Changanassery) at 36 px. Date, time and venue stay Forum 40
under the rule. That gives wedding sizes 120 / 72 / 40 / 36, four, the A20 limit. 36 px stays above the film's 30 px
and Canva's 34 px. This departs from the slate's "everything else at 40 px"; the reason is P11.

### C5 · should · both cards · vertical balance: the text sits high over a dead band
**Problem.** Wedding: 99 px of paper from the head slice's line (y 51) to the cross, but 284 px from the venue (ink
foot y 1375) to the cloth and 452 px to the kara's first line (y 1827). Engagement: 150 px above the cross, but 313 px
from the venue (y 1346) to the cloth and 481 px to the kara. With the cloth invisible (C1), the bottom quarter reads as
a missing block, which is risk 6 in the designer's own notes.
**Fix.** Wedding: move the names down about 15 px, the parents about 30 px, and the divider, date, time and venue
about 40 px. The date's ink foot is then about y 1291 and its line box at most 1300, still inside the film's 600–1300
band. The paper above the cloth comes down to about 240 px. Engagement, after C2: spread about +110 px of space below
the blessing (date ink foot about y 1255), so the venue ends near y 1456 and the paper above the cloth is about 200 px.
Judge both again by eye once the cloth reads (C1).

### C6 · should · film · length 43 s
**Problem.** A single with an engagement card should run 25–35 s (brief 6.3). This film runs 43.0 s: 12 bars at
bilawal-chimes' 72 bpm (open 3, engagement 3, wedding 4, close 2), plus the 3 s tail. It is the longest of the
singles; D11 runs 33 s, D13 39.9 s and D14 39.5 s.
**Fix.** In design.json's film block add `"bpm": 84` and `"bars": {"open": 2}`. The engine then times the rest as open
2, engagement 3, wedding 4, close 2: 11 bars × 2.86 s + 3 s ≈ 34.4 s. The open's last line still lands at about 6.5 of
its 8 beats. Re-run `--contact-only` and check that the engagement holds at least 6 s and the wedding at least 8 s, and
that the score still ends on its cadence (P25). Keeping 72 bpm with `{"open": 2, "engagement": 2, "wedding": 3,
"close": 2}` gives 33 s but cuts the engagement's hold to about 4 s.

## Checklists (brief §2): wedding (W), engagement (E)

**A1–A25 (any yes is a must): no failures.**
- A1: every k-means cluster sits on hue 40–43° (W: #f1ebde 77%, #dfd8c9 15%, golds 1.6–3%, #9b9487 0.4%), so the
  palette is one warm hue. It passes only because the 77% / 67% ground is flat and every ink is flat, with no smooth
  mid-tones. Keep it that way; the ink #3b3326 shares the gold's hue, so nothing on the card may become a gradient.
- A2, A3: pass (no glow, sheen or vignette; the zari is #b9923c, flat, sd 0.5%).
- A4: no AI set or ramp as such; the engagement's band is #EAD6C2 (see C2).
- A5, A6, A7: pass (nothing repeats; the emblem's lines close; no mush at 3–4×).
- A8: pass (4 px line, 3 px rules, one zari grain; the ink filter is on the emblem only, and at 4× its straight shaft
  shows no stair-steps).
- A9 to A18: pass.
- A19: pass. The plate is opaque and square, not a translucent rounded box, but it reads as a banner (C2).
- A20: pass (W 120/72/40; E 120/96/40; two and three families).
- A21 to A24: pass.
- A25: pass at contact-sheet level. Fades only; groups arrive in reading order; the names ink-wipe left to right (the
  engine's treatment); there are no particles; the close is held.

**P1–P25 (any no is a should unless marked must).**
- P1: W weak (C1); E no (C2: the band competes with the kasavu).
- P2: yes (W 77% calm paper; text zones 76 × 60% and 76 × 45%).
- P3: W yes; E no (six colours with the band).
- P4: yes.
- P5: yes (the kasavu is drawn once and translated; head and foot match: 3 px lines 8 px outside a 44 px band).
- P6: yes, with C3.
- P7: yes (seeded).
- P8: partly. The kara is a true plain band; the cloth (C1) and the emblem's drawing (C3) fall short.
- P9: n/a.
- P10: yes (no foil; flat zari).
- P11: no (C4). Hero to body is 3:1, at the floor.
- P12: yes (Forum lining figures, its "1" has a flag so "11" never reads "II"; curly apostrophe in St. Ephrem’s;
  Cormorant Upright's "&" is a fine one).
- P13: yes.
- P14 (must): yes. U+0D2E 0D28 0D38 0D4D 0D38 0D2E 0D4D 0D2E 0D24 0D02 matches the slate. At 3× സ്സ is stacked, മ്മ is
  the ligature and ം is on the line, set in Noto Serif Malayalam, `lang="ml"`, line-height 1.65, untracked.
- P15: yes.
- P16: yes (W 101 / 103 px of air round the names; nearest side text 175 px from the edge).
- P17 (must): no craft fault; for the culture reviewer.
- P18: yes.
- P19: W 13 lines against about 12; the slate accepts this.
- P20: yes.
- P21 (must): yes. Every line is 40 px; body contrast 10.4:1 or better; the title 3.4:1 as large text; the phone
  renders and greyscale copies read.
- P22: W yes; E no (empty band, C2).
- P23: yes (all lines 40 px, no tracking, live text, roles). Forum still needs the Canva menu check (slate).
- P24: yes.
- P25: yes at contact-sheet level (frame 0 has the names and the date at y 788–876 and 1216–1251; the close is held).

**Film, brief 6.4–6.5.** Date, time and venue are 40 px Latin; names 120 px (W) and 96 px (E); essential text spans
x 242–838 and y 150–1380, inside 72–1008 × 144–1700. On the poster the names and date sit inside y 600–1300. Film
block: particles none on every scene, vignette 0, parallax 0 (textile and drawn emblem), shimmer 0, transition fade,
grain 0.015; make-film printed no warnings. Length: C6.

## Measurements (renders)

| | wedding (ink rows, y) | engagement (ink rows, y) |
|---|---|---|
| emblem | 150–239 (x 507–572) | 150–239 |
| blessing | 274–313 | 274–313 |
| hosts / title | 392–531 (3 lines) | title 441–547 (the stacked conjunct to 547) |
| invitation / families | 600–687 | families 595–682 (plate 376–737) |
| names | 788–876 (x 177–903) | invite 800–835; names 910–979 |
| parents | 979–1118 | — |
| divider | 1163–1165 | 1043–1045 |
| date | 1216–1251 | 1110–1145 |
| time, venue | 1288–1375 | 1182–1260, 1312–1346 |
| cloth / kara | cloth from 1659; lines 1827–1830, 1890–1893; band 1838–1882 | same |

Tones: paper #f1ecdf (L* 93.5, sd 1.27%); cloth #eee7d7 (L* 91.8, sd 0.95%); zari #b9923c (L* 62.6); sandal #e7d3c1
(L* 85.8).

## For the other roles

- Culture reviewer: the Nasrani cross form (C3 redraws the lotus, not the cross's type); the sandal-cloth option in C2.
- Canva importer: Forum and Cormorant Upright still need the Canva font-menu check (slate: upload the OFL file, or
  fall back to EB Garamond).
- Not findings: the slate's "&" line-end breaks, the 13 lines on the wedding card, the 3 px divider (the rule is not
  foil, so 6.4's 3 px applies), and the engine's ink-wipe on every name scene (central).

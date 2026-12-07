# D15 Two Scripts: craft review

Independent craft review of `designs/15-two-scripts/` (wedding.html, engagement.html, assets/specimen.js, design.json) and
its film (`films/15-two-scripts/`), as the art director deciding whether it ships under the studio's name. Read against
PRODUCTION.md, studio/STUDIO.md, research/brief.md §2 (A1–A25, P1–P25), §4 and §6.3–6.5, the slate entry D15 and
SLATE.md, and the designer's notes (D15-design.md, for intent only).

## Verdict

**Ship after the musts and shoulds.** The idea is original, culturally intelligent and nothing about it looks generated:
one family (Arima) setting the same word in Tamil and Malayalam at one size and weight, ranged left on a measured grid,
two flat inks, no pictures. The type is set with care (optical left edge true to 1–2 px on every line, lining figures,
a good ampersand, clean shaping at 300%, every line 8.6–9.0:1, every film size and safe area met). It does not resemble
the pilot. Two things stop it today: the head band's rules strike through the auspicious word on both cards (C1), and
the wedding colophon mixes two honorific systems (C2, the slate's own fact, so the art director decides). The
engagement's Malayalam welcome is set on a rule that runs through its vowel signs (C3). C4 and C5 are film-engine items
for the central team; they do not block the cards.

## What I looked at

- File times. `out/` was written 00:21:27–00:21:39 (7 Dec, UTC), after wedding.html and specimen.js (00:21:25) and
  engagement.html and design.json (00:16:55): the card renders are current. The film contact sheet (00:17:40) and its
  exported layers predate the last edit of wedding.html and specimen.js, but the film's bg + plate layers equal the
  current `.art.png` pixel for pixel (max difference 2/255) and every text box in `cards/wedding/layers.json` equals the
  current QA box once the export padding is removed, so the contact sheet is current in substance. Re-run it after the
  fixes.
- out/sheet.png, out/sheet-phone.png, both `.art.png` (side by side), a greyscale copy of both cards, the film contact
  sheet and frames 0, 24 and 32 s enlarged, and crops (scratch `work/D15/rev/`): head band 1:1 (`w-head.png`), Tamil and
  Malayalam clusters at 300% (`w-scripts-300.png`), names 1:1 (`w-names.png`), details 2:1 and colophon 1.4:1
  (`w-small.png`), target and ampersand 4:1 and the phone colophon 3:1 (`w-marks.png`), engagement head, hosts and foot
  1:1 (`e-bands.png`), the Malayalam welcome at 3:1 and at phone scale (`e-welcome.png`).
- Measured on the renders: weekdays (9 Dec 2027 is a Thursday, 20 Oct 2027 a Wednesday); first ink column of every line
  (x 90–92 on both cards; the engagement's Tamil stem at 94, its tail at 91); ink rows of the specimen words (Tamil body
  about y 271–336, Malayalam 462–528 on the wedding; Tamil 277–336 on the engagement); site palette contrasts (ink 9.2:1,
  soft 5.6:1, accent 6.2:1 on #f5f5f1); the overprint colour where pine crosses terracotta (#15190a).
- Read the engine (`films/make-film.cjs`, `films/_engine/invite.js`) to see which findings the design can reach.

## Findings

### C1 · must · both cards · the head band: the rule through each specimen word's body

**Where.** Wedding: the rules at y 288 and y 480 of the nine-rule band (y 192–576). Engagement: the rule at y 288 of the
five-rule band (y 192–384).

**Problem.** Each specimen word stands on a rule, and the next rule up (48 px above the baseline) runs straight through
the upper third of the letters: 17 px under the top of the Tamil body (271–336), 18 px under the Malayalam body
(462–528), 11 px under the engagement's Tamil body (277–336). In terracotta, at phone size and in the greyscale copy,
this reads as a red line striking out சுப முகூர்த்தம், ശുഭമുഹൂർത്തം and நிச்சயதார்த்தம்: the auspicious hour crossed
out, which is a cancellation to anyone who has seen a teacher's red pen, and it is the first thing on the card. With
rules above, through and under each word, the band also reads as a school copybook page (the "exercise book" the
designer's own first test found). The y 288 and y 480 rules are not metric lines of either script (neither script's
body top, x-height or headline is at 48 px), so the specimen logic does not need them (P5, P8); the designer's own rule,
"a line through a name reads as a name struck out", applies to the function word as much as to the names.

**Fix.** Remove those rules; every remaining rule stays on y = 48k, and each word keeps its baseline rule and its top
line 96 px above, which clears its tallest marks (the pulli dots, ർ):
- wedding: `TS.plate({ rules: [192, 240, 336, 384, 432, 528, 576, 1728] })` (seven head rules and the closing rule);
- engagement: `TS.plate({ rules: [192, 240, 336, 384, 1632, 1728] })` (with C3).

Better still (finisher's choice): keep only each word's metric pair, wedding `[240, 336, 432, 528, 1728]`, engagement
`[240, 336, 1632, 1728]`. Two ruled slots read as a type specimen's guide lines rather than a ruled pad, and the
text-free art improves (C6). It also gives the wedding names a full name-height of air above them (116 px from the
Malayalam ink, where the band's last rule at y 576 now stands 94 px above the names, 3 px short of the 97 px name
height, P16). And it leaves y 192 free, so the opt-in உ can stand there with nothing running into its tail (the
designer notes that today it would run into the 192 rule).

### C2 · must (the art director's decision) · wedding · the colophon: two honorific systems on one card

**Where.** The colophon, ink y 1507–1680: "Thiru. N. Sundaram & / Tmt. S. Revathi" (left) beside "Mr. Gopakumar Pillai & /
Mrs. Sreelatha" (right).

**Problem.** P17 (must) asks for one honorific system per card, and culture-type.md §3.10 lists "honorifics mixed
inside one card" among the lines that read as template. Set in two parallel columns at one size, the difference reads
as an editing slip, not as each family's convention. These are the slate's facts, used verbatim and flagged by the
designer, so the finisher cannot change them alone.

**Fix.** The art director either amends slate.json `people.bride_parents` / `groom_parents` to one system for both
families, for example Sri / Smt. (usual on English-language cards in both Tamil Nadu and Kerala) or Mr. / Mrs., and
uses the same honorifics for the Sundarams on the engagement card's hosts lines so the pair agrees; or records in the
slate that the two-system colophon is a deliberate exception, in which case nothing changes. Either honorific swap fits
the 426 px columns ("Sri. Gopakumar Pillai &" is about the width of the current 417 px line). The culture reviewer
should choose the system.

### C3 · should · engagement · the foot band: the Malayalam welcome stands on a rule that runs through its vowel signs

**Where.** ഏവരെയും സാദരം ക്ഷണിക്കുന്നു at 44 px on the y 1680 rule, between rules at y 1632 and y 1728.

**Problem.** Malayalam is not a flat-bottomed script: the round letters overshoot the baseline and the ു signs (in യും,
ക്കു, ന്നു) hang below it, so the 3 px baseline rule cuts through the bottom of nearly every letter, and the 1632 rule sits
only about 10 px above the tallest ink, caging the line. At phone size the rule merges with the hanging vowel signs and
the line reads as underlined or struck out (`e-welcome.png`). This is the Malayali side's only line on the card and it
gets the worst setting on it (P15, P21; P14 asks that the vowel signs read cleanly). The specimen words survive their
baseline rules because they are 120 px; at 44 px the same treatment fails. Text crossing a rule is also a risk in Canva's
layer separation.

**Fix.** Remove the y 1680 rule and set the welcome on baseline 1688 (`data-base="1688"`, on the 8 px grid), centred in
the band between the rules at 1632 and 1728: ink about y 1652–1698 (it is 1644–1690 today), about 18 px clear above and
29 px below, still inside the film's y 1700. Plate as in C1: `[…head…, 1632, 1728]`.

### C4 · should (central: film engine) · film, frame 0 (the poster and the WhatsApp preview) · the signature is missing

**Where.** Frame 0.00 s of the contact sheet.

**Problem.** The engine puts only the name roles, the connector and the date on frame 0 (`invite.js`, `textPlan`: a
`title` joins the poster only on a card with no names), so the poster shows the nine-rule head band empty above the
names. P25 passes to the letter (names and date are there), but the frame families see most carries no trace of the
two scripts, and an empty ruled band over the names reads as a blank notepad. Nothing in the design can change this
without misusing roles that the website and Canva read.

**Fix (central).** Let a design mark extra poster lines, for example honour a `data-poster` attribute in `textPlan` (or a
`film.poster_roles` list in design.json), then set it on the two specimen words. Until then, C1 at least makes the empty
band calmer.

### C5 · should (central: film engine) · film, 24.0–24.9 s (wedding to close) · the plate doubles in the crossfade

**Where.** Contact frame 24 s: every rule and each corner target shown twice. The zoom is centred at y 883, so the two
copies sit up to about 20 px apart at the corners and at the top and bottom rules.

**Problem.** The close starts at zoom 1.025 while the wedding scene stands at 1.0, so the 0.85 s crossfade blends two
scales of the same plate. On a card whose only ornament is straight rules and print marks, a doubled plate reads as a
misprint or a glitch (A25: ornament must not drift between frames). The designer reported it; the design.json film
block cannot avoid it.

**Fix (central, `invite.js`).** When the close's card is the card of the scene before it, start the close at zoom 1.0
(as `close_full` already does for one-card cuts), or draw the shared art once and crossfade only the text.

### C6 · could · both cards · the text-free art reads as a ruled notepad

**Where.** `wedding.art.png`, `engagement.art.png`.

**Problem.** Both are calm and have a clear middle, so P22 passes, but without its words the nine-rule head band (five
on the engagement) is an empty ruled block over a blank sheet: a stationery pad more than a piece of art, and it is the
strongest element of the page the website shows.

**Fix.** Take C1's metric-pair option (two ruled slots read as an empty specimen sheet). Keep the `textZone` values as
set (wedding 8/31/84/57, engagement 8/22/84/61): they correctly leave the bands clear.

### C7 · could · both cards · the registration targets are a single-ink crosshair

**Where.** The four targets at (54, 96), (1026, 96), (54, 1824), (1026, 1824).

**Problem.** A registration mark is printed on every plate; that is what makes it read as a print mark rather than a
reticle icon. Here each target is one terracotta crosshair, and the slate's "human sign", the plate misregistration, is
0.5 px and invisible everywhere at 1:1 (P7, P8: the offset proof's own grammar). The device is present, but
half-stated.

**Fix.** In the plate SVG, add a pine #1b4a3c copy of each target 1 px left of and 1 px above the terracotta one, with
multiply. Today the terracotta target renders at (54.5, 96.5), so the pine copy goes at (53.5, 95.5), and likewise at
the other three corners. Both copies' 3 px arms then stay on whole pixels, and each corner shows the two plates nearly
aligned: a dark core with a 1 px terracotta edge. Leave the rules where they render now.

### C8 · could · film timing · the wedding scene is the shortest look at the fullest card

**Where.** `design.json` `film.bars`: open 3, engagement 3, wedding 3, close 2 (33.0 s).

**Problem.** The colophon appears only in the wedding scene (16.4–24.5 s), where it is fully on screen for about 5 s,
under the engine's own reading time for that card (about 14 s of detail text, capped at 8 s for the main card). Meanwhile
the open shows the same card without the colophon for 8.2 s.

**Fix.** Bars open 2, engagement 3, wedding 4, close 2: the same 11 bars and 33.0 s. The open still has the names and
date at frame 0 and the venue by about 2.7 s (inside the brief's first 10 s); the wedding then holds about 8.5 s.

## Checklists, item by item

### A1–A25 (any "yes" is a must)

No item fails on the cards. A1 three unrelated flat colours, ground 93% / 95%. A2 no glow, bloom or vignette. A3, A10,
A11, A13, A15, A21, A23 not applicable or clear. A4 grounds #f5f5f1 / #eef2ef, not pure white, on no listed palette. A5
and A6 rules exact on a 48 px pitch; target circles closed and crosses centred at 4:1. A7 nothing to mush. A8 one 3 px
stroke family, no ink-wobble filter. A9 targets consistently 36 px outside the type area's corners. A12 the two scripts
are there because the families are Tamil and Malayali. A14 the art holds only rules and targets. A16 weekdays correct,
every fact verbatim. A17 no boilerplate, no exclamation marks. A18 the targets are the concept's print marks, not
template furniture (but see C7). A19 the 0.3 px ink-spread stroke and the multiply overprint are invisible as effects
at 300%; the overprint makes #15190a bands where rules cross letters, an honest two-ink overprint seen only at 1:1 and
above. A20 one family, three sizes (wedding) and four (engagement). A22 one paper tooth, felt not seen. A24 the
engagement changes a deliberate variable. A25: see C5 (engine); otherwise one transition type, scripts revealed by a
soft wipe or fade (never by letter), a held last frame.

### P1–P25 (any "no" is a should, (must) items must pass)

- P1 one idea: yes. The names (132 px) and the specimen words (120 px) are close in size, but they read as headline and
  masthead, not as rivals.
- P2 empty paper: yes. P3 flat-ink economy: yes (terracotta 1.1–1.3%, one job). P4 honest grounds: yes, by the slate's
  cool stock.
- P5 construction logic: no while the y 288 / 480 rules stand (C1); otherwise a stated 48 px module, a 90 px margin and
  twelve columns.
- P6 one hand: yes. P7 deliberate imperfection: weak, the misregistration is invisible (C7).
- P8 tradition's own grammar: partly. The specimen's guide lines and the registration marks break their own rules (C1,
  C7).
- P9, P10: not applicable.
- P11 hierarchy: wedding yes (132 / 120 / 40, 3.3:1). Engagement: the names lead at 3.3:1; the function word is 2.75:1.
  Acceptable for a formal companion card, and the slate's ladder cannot do better with 40 px details.
- P12 typographic detail: yes (lining figures, Arima's own ampersand, the light weight as the connective in place of a
  missing italic, Tamil-style "8.00").
- P13 the date as one unit: yes.
- P14 (must): yes on shaping. Arima is drawn for both scripts; `lang` ta / ml; no tracking; line-height 1.7. At 300%:
  the pulli, கூ, ர் and the த்த stack; ശു, ഭ, മു, ഹൂ, the atomic chillu ർ, the ത്ത ligature, ം; the welcome's ക്ഷ, ണി,
  ക്കു, ന്നു. A native reader must still proof every string (§4.4). The welcome's setting is C3.
- P15 bilingual balance: yes on the wedding; no on the engagement's welcome (C3).
- P16 air and margins: margins 90 px. Air around the names: engagement 134 px above and 114 px below; wedding 113 px
  below but only 94 px above, measured from the band's last rule (y 576) to the names' ink (y 672). That is 3 px under
  the 97 px name height; C1's metric-pair option makes it 116 px.
- P17 (must): no (C2). The opt-in உ is off by default; when set, its placement is the culture reviewer's call.
- P18, P19, P20: yes.
- P21 (must): yes, every line reads at 390 px and in greyscale; the welcome only just does (C3).
- P22: passes, but weak (C6). P23 Canva-safe: yes (one family, tracking 0, lone lines at 40 px). P24: yes.
- P25: frame 0 has the names and the date, and the film ends held; the signature is missing from the poster (C4).

### Typography (brief §4)

Margins 90 px. Measure 900 px; the longest line, ശുഭമുഹൂർത്തം, ends at x 981. Sizes 132 / 120 / 44 / 40, nothing under
40. Latin leading 48 on 40 px, Indic 1.7. Lines at most 31 characters. The rag is gentle (ranged-left lines 515–593 px
in the detail block). Grouping: one blank 48 px row inside a pair and two between groups. The left edges are optically
aligned on the ink. Note: two Indian scripts on one card departs from §4.4's "one Indian script per card plus Latin"; that
is the slate's concept, deliberately, and not a finding.

### Film (brief 6.3–6.5)

- Sizes: date, time and venue in Latin at 40 px; the Malayalam welcome at 44 px; names at 132 px (96–160); rules 3 px.
- Safe areas (measured on the renders): ink between x 90 and 981 (72–1008 required); names and date between y 672 and
  about 1162 (wedding) and y 816 and about 1210 (engagement), inside 600–1300; the lowest essential ink is at y 1680
  (colophon) and y 1690 (welcome), inside 1700.
- Film block: particles none on all four scenes, vignette 0, parallax 0, shimmer 0, fade transitions, no doors, no
  `order` (open, engagement, wedding, close), grain 0.01, 33.0 s (25–35 s). The designer reports no make-film warnings
  (not re-run here: reviewers do not film).
- Contact sheet: names and date on frame 0, clean layers (the transition frames show the plate alone), nothing cut off,
  the names inking in left to right in the card scene, a held final frame of the two words, names, invite line and
  date. C4 and C5 are the two faults, both in the engine.

## For the central team (not the finisher's)

- C2 needs the art director's ruling on the slate's honorifics.
- C4 (a poster-line hook) and C5 (the close's zoom when the same card continues) are `films/_engine/invite.js` changes.
  C5 probably shows on every design whose close repeats the last scene's card; it is just most visible here.
- The slate's type numbers for D15 (names 110 px, 72 px margins, a 936 px measure) no longer match the build (132 px,
  90 px, 900 px). The designer's reasons (P11, P16) are sound; update SLATE.md and slate.json so later readers are not
  misled.

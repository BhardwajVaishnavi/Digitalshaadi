# D15 Two Scripts: finisher's record

## Round 1 (6 December 2026; file times 7 December UTC)

Findings from `D15-review-craft.md` (C1–C8) and `D15-review-culture.md` (W1–W4). Files changed: `wedding.html`,
`engagement.html`, `assets/specimen.js`, `design.json`. Re-rendered (`out/`, 01:32 UTC) and re-filmed
(`films/15-two-scripts/out/contact.png`, 01:33 UTC), both after the last source edit (design.json, 01:31). Scratch tests
and crops are in `scratchpad/work/D15/fin/`.

### Findings

| ID | Severity | Outcome | What changed, or why not |
|---|---|---|---|
| C1 | must | **Fixed** (the reviewer's "better" option: each word's metric pair only) | Wedding plate `TS.plate({ rules: [240, 336, 432, 528, 1728] })`, engagement `TS.plate({ rules: [240, 336, 1632, 1728] })`. Gone: the rules through the bodies (288, 480 and 288) and the band rules 192, 384 and 576. Each word now stands on its baseline rule under a top line 96 px above. |
| C2 | must (art director) | **Not changed: slate fact** | `people.bride_parents` (Thiru./Tmt.) and `people.groom_parents` (Mr./Mrs.) are used verbatim; the finisher may not change them. The art director rules; see "For the art director". |
| C3 | should | **Fixed as written** | Engagement: the y 1680 rule is removed and the welcome moves to `data-base="1688"`, inside the band between the 1632 and 1728 rules. |
| C4 | should (central) | **Declined for the finisher: engine change** | Confirmed in `films/_engine/invite.js` `textPlan` (lines 309–311): frame 0 takes the name roles, the connector and the date, and a `title` only on a card without names. Nothing in the design can add the specimen words without misusing roles that the website and Canva read. I did not add a speculative `data-poster` attribute, because no tool reads one yet. C1 makes the poster's empty head four calm rules instead of nine (frame 0 re-checked). |
| C5 | should (central) | **Declined for the finisher: engine change** | Confirmed: `invite.js` line 251 starts the close at zoom 1.025 unless `film.close_full`, and make-film sets that only for one-card cuts (line 129); design.json cannot set it. Re-checked frame 24 s: the plate still shows twice for the 0.85 s fade. Ghost rules now briefly cross the specimen words, and the darker two-plate targets (C7) make the doubled corners a little easier to see, so the central fix matters more here. |
| C6 | could | **Fixed** (by C1's metric-pair option) | `wedding.art.png` has four head rules (was nine) and the closing rule; `engagement.art.png` has a pair at the head and a pair at the foot (was eight), with a clear middle. `textZone` unchanged (8/31/84/57, 8/22/84/61), and every rule lies outside both zones. |
| C7 | could | **Fixed as written** (cheap, and better on the evidence) | `specimen.js`: `TS.plate` also prints the four targets in pine at (−0.5, −0.5), 1 px left of and above the terracotta copy at (+0.5, +0.5), in a group with `mix-blend-mode: multiply`. The rules are unchanged. |
| C8 | could | **Fixed as written** | `film.bars`: open 2, engagement 3, wedding 4, close 2. That is the same 11 bars and 33.0 s. |
| W1 | should | **Fixed, at baseline 192 instead of 176** (reason below) | The opt-in line keeps `data-base="192"`, x 90 and pine ink; C1 removed the 192 rule its tail lay on. The comment now reads: it "stands on baseline 192, on the 48 px grid, one empty row above the Tamil word's top line (y 240) and clear of the plate (ink y 167–191, no rule at 192)". Tested in scratch. |
| W2 | could | **Declined: the art director's call** | The slate leaves the groom's parents off the Nischayathartham card on purpose ("Fewer lines, more air"), and the finding says to change nothing unless the art director agrees. Passed on below. |
| W3 | could | **Fixed as written** | All six straight apostrophes are now ’: wedding’s, specimen’s, Malayali side’s, typefounders’, slate’s, website’s. "and the editorial ranged-left type layout (video.md T3)" is now "and ranged-left editorial type layouts". Checked: no U+0027 is left in `concept` or `palette.notes`, and no `video.md`. |
| W4 | could | **Fixed** | Contact sheet re-run after every edit; its cards and frames postdate all sources. |

### Evidence (measured on the renders, and looked at)

- **C1.** Every rule is exactly 3 px rows on whole pixels: 239–241, 335–337, 431–433, 527–529 and 1727–1729 on the
  wedding; 239–241, 335–337, 1631–1633 and 1727–1729 on the engagement.
  - Wedding Tamil ink runs y 243–369 under its top line (1 clear row); Malayalam ink runs 436–556 under its line (2 clear
    rows). The two words reach their top lines alike, which is what the concept now says. Engagement word ink: y 246–366.
  - Descenders still cross each word's baseline rule, as on a specimen's metric lines. The review accepts that at
    120 px.
  - Air above the wedding names: 115 px, from the Malayalam ink (556) to the names (672). It was 94 px from the 576 rule;
    a name is 97 px tall (P16).
  - Looked at: 1:1 crops of both head bands (`fin/crops1.png`), and the phone sheet. Nothing strikes through a word at
    1:1 or at 390 px.
- **C3.** Welcome ink runs y 1652–1698, x 91–784. That leaves 18 clear rows under the 1632 rule and 28 over the 1728
  rule, and keeps it inside the film's y 1700. Contrast 8.7:1 (QA). In the 1:1 crop the ു loops hang free, and no rule
  touches a letter.
- **C7.** Pixel census of the target at (54, 96): overprint core #151a0a 335 px, pine edge 188 px, terracotta edge
  121 px.
  - All four corners of both cards match, and so does the film's exported `L1-plate.png`, where 332/190/113 px show that
    the multiply survives the layer export.
  - Looked at 4:1, 1:1 and phone size. It reads as a two-plate proof mark: a dark core with a 1 px terracotta edge. At
    phone size it is a small dark mark with a warm edge, no heavier than the type.
- **C8.** Timeline: open 0–5.45 s, engagement 5.45–13.64 s, wedding 13.64–24.55 s, close 24.55–33.0 s.
  - Names and date are on frame 0, and the venue is in by 2 s.
  - The colophon is fully on screen from about 16 s to the fade at 24.5 s, about 8.5 s (it was about 5 s).
- **W1.** Rendered with the line uncommented at 176 and at 192 against the new plate (`fin/optin-176.png`,
  `fin/optin-192.png`, `fin/optin-compare.png`). Both are Arima, `lang="ta"`, with no page errors.
  - At 176 (ink y 151–175) the mark sits 31 px under the corner target's lower arm and 63 px over the column it opens, so
    it reads as part of the print mark.
  - At 192 (ink y 167–191) it stands on the 48 px grid like every other baseline on the card. It is about 46 px clear of
    both the target and the top line at 240, and inside the film's y 144.
  - The reviewer's reason for 176 was the 192 rule, which C1 removed, so 192 is kept. Moving to 176 would be a
    one-attribute change, and it is also clear of the plate.

### Checks

- `render-design.cjs`: exit 0, 0 problems (design and both cards).
  - 6 warnings, the same as before and accepted by the designer: "text boxes overlap" between 40 px lines on 48 px
    leading. Arima's line box is 65 px tall; the ink is 26 px apart.
- Looked at the whole set after the fixes: `out/sheet.png`, `out/sheet-phone.png`, both `.art.png` at phone width
  (`fin/art-pair.png`), and the zoomed crops above.
- `make-film.cjs --contact-only`: 33.0 s, 11 bars, no warnings. Read the contact sheet, and frames 0 s and 24 s at 2×
  (`fin/film-0-24.png`).
  - Frame 0 has the names and the date; the two words arrive whole by 1 s, then the details.
  - The engagement scene shows the hosts, the couple, the details and the welcome in its band.
  - The wedding scene inks the words in left to right, then the names, details and colophon.
  - The close ends held on the two words, names, invite line and date.
  - The only faults left are C4 and C5, both in the engine.
  - The exported wedding layers hold the same 12 text runs, roles and groups. The engagement welcome's box equals the
    card's once the 25 px export padding is removed.
- Weekdays re-computed: 9 December 2027 is a Thursday, 20 October 2027 a Wednesday.

### For the art director and the central team

1. **C2, honorifics.** The two reviewers disagree.
   - Craft holds it a must under P17 and culture-type §3.10, and suggests Sri./Smt. or Mr./Mrs.
   - Culture keeps it: each family writes in its own convention, it is the slate's stated idea (`why_not_ai`), and slate
     review D15 listed both conventions as right. If one system is ruled, culture's choice is Mr./Mrs. on both sides,
     keeping the initials and the house name: "Mr. N. Sundaram & / Mrs. S. Revathi".
   - Either change would go through `slate.json` `people`, and would also change the engagement card's two host lines.
     Both fit their columns.
2. **The opt-in உ** (`script_lines[0]`) covers the wedding card only. A Tamil family that asks for it will usually want
   it on the Nischayathartham card too, since they host it. That needs a slate script line (W1's note).
3. **W2.** Whether the Nischayathartham card names Nikhil's parents is the art director's call. Culture's ready-made
   lines: "son of Mr. Gopakumar Pillai &" and "Mrs. Sreelatha, Palakkad" on baselines 1104 and 1152, with the details
   moved to 1248, 1296, 1392 and 1440.
4. **C4 and C5** are `films/_engine/invite.js` changes.
   - C4: a poster hook, for example a `data-poster` attribute or `film.poster_roles`. Once it exists, set it on the two
     specimen words and re-run the contact sheet.
   - C5: start the close at zoom 1.0 when it repeats the previous scene's card. This probably affects every design whose
     close repeats its last card.
5. **SLATE.md and slate.json no longer describe the build**, as the craft review notes:
   - names 132 px, not 110;
   - margins 90 px, not 72, and a 900 px measure, not 936;
   - targets at (54, 96), (1026, 96), (54, 1824) and (1026, 1824), not 36 px from the edges;
   - after C1, rules on the 48 px grid only as each word's metric pair, not "every 48 px";
   - after C7, the targets printed by both plates;
   - the sage and blush band tints unused.

   These are not facts or script lines, so nothing on the cards changed. Update the slate so later readers are not
   misled.

# D20 Goan Azulejo: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). Run of 6 December 2026; the clock
times below are the machine's (UTC, 7 December 00:xx).
Scope: every element with a `data-role` on `wedding.html` and `save-the-date.html`, the tradition (Goan
Catholic, Bardez), `design.json` (headlines, film block, credits) and the words in both film contact sheets.
Checked against `slate.json` D20 and `SLATE.md` §D20, the handbook's "The words", `culture-type.md` (§2.6,
§3.1, §3.10, §4.1, §5), `copy-deck.json` (`functions.WEDDING.variants.christian_catholic_en`,
`functions.SAVE_THE_DATE.en`, `names.goan_catholic`, invocation `christian-blessings-lord`) and `brief.md`
§3.0, §3.1, §3.13, §3.14. I also read the slate's own culture and verify notes
(`slate-review-culture-part2.md`, `slate-verify.md`, `slate-review-design.md`) so as not to reopen what they
settled, and the designer's `D20-design.md`.

Renders: `out/*.full.png` and the PDFs (00:25:51–00:26:10) are newer than both HTML files (00:13:54,
00:16:28), `design.json` (00:13:54) and `assets/azulejo.js` (00:25:40), so I judged the current renders. The
two film contact sheets (main 00:24:10, save-the-date cut 00:21:53) are newer than the HTML, so their words
are current, but older than the last edit to `azulejo.js` (W3).

## Verdict

**Ship after the musts and shoulds.** There are no musts. The words are right. Every fact matches the slate
character for character: the names, both parent lines, the honorifics, the date, the times, the church and
the village. "Conceição" is U+00E7 U+00E3 in NFC, the same as in the slate. 8 January 2028 is a Saturday (I
checked it two ways). It falls in Christmas Time, after Advent (which ended on 24 December 2027) and before
Lent (Ash Wednesday is 1 March 2028). The invocation is the tradition's own and appears once, under a plain
drawn Latin cross. "Nuptial Mass" and "request the honour of your presence" are the Catholic terms. The Mass
takes "at" and the reception "from". Every figure is lining. There is no non-Latin text, as the slate's
`script_lines` is empty. There are no clichés, exclamation marks, small caps or tracking.

One should remains: the groom's parents are split in the middle of the couple's names. There are also two
coulds.

## Findings

### W1 · should · wedding · the groom's parents (baselines 1040 and 1092)

- **Where:** `wedding.html` lines 31–32:
  `<div class="tx" data-role="parents" data-group="3" data-base="1040"><span class="it-run">son of</span> Mr. Savio</div>`
  and `<div class="tx" data-role="parents" data-group="3" data-base="1092">&amp; Mrs. Conceição Menezes</div>`.
  They render as "*son of* Mr. Savio" / "& Mrs. Conceição Menezes" (x 419–660 and 327–753, y 1004–1101).
- **Problem:** the line break falls inside the name phrase.
  - "son of Mr. Savio" reads as a complete line: the father alone, without his surname.
  - The mother then starts the next line with an ampersand. That is the second line on the card to open
    with "&", three lines after "& Craig".
  - Three lines higher, the bride's parents sit together on one line ("Mr. Agnelo & Mrs. Lavina Fernandes"),
    so the card sets the two families two different ways.
  - The slate's own break ("son of Mr. Savio & / Mrs. Conceição Menezes") has the same fault. The fix below
    improves on it without changing a single character.
- **Fix:** break after the connective, the way the hosts line is set:
  ```html
  <div class="tx it" data-role="parents" data-group="3" data-base="1040">son of</div>
  <div class="tx" data-role="parents" data-group="3" data-base="1092">Mr. Savio &amp; Mrs. Conceição Menezes</div>
  ```
  - The words, the two baselines and the twelve lines all stay the same.
  - "Mr. Savio & Mrs. Conceição Menezes" is 34 characters and measures 583 px in Crimson Pro 400 at 40 px. I
    measured it in a scratch render with the same font file, which gives the hosts line the card's own QA
    width of 578 px.
  - It therefore runs at about x 249–832: inside the column and under the 740 px nameplate. It mirrors the
    hosts line (34 characters, 578 px).
  - "son of" on its own line is italic, like the request lines. It is 40 px at 11:1 contrast, so it is safe as
    a lone short line in Canva.
  - `.it-run` is then unused: drop it from the `.it,.it-run` rule.
  - Re-render, then refresh the contact sheets (W3).

### W2 · could · wedding · the crackled tile (nameplate, bottom-left tile, x 174–354, y 778–958)

- **Where:** `wedding.html` `AZ.panel('t-', { …, crackle: [0, 1] })`, which `assets/azulejo.js` line 338 draws
  with `{ focus: [0.5, 0.62], radius: 0.42 }`.
- **Problem:** the crazing fills most of that tile with a network of cells.
  - It is visible at 1:1, and still visible on `wedding.phone.png`.
  - It sits on the panel that carries the couple's names, the new household's nameplate. A family that reads
    omens can take a crack there as one ("a crack in the home"), and Indian weddings avoid breakages across
    communities.
  - The slate asks for one hairline crackle, and the save-the-date already shows how to keep it as a hint of
    age: a small patch tucked into the tile's corner (`focus: [0.88, 0.12], radius: 0.17`).
- **Fix:** keep the slate's device but confine it in the same way.
  - In `assets/azulejo.js` line 338, change `{ focus: [0.5, 0.62], radius: 0.42 }` to a corner patch toward
    the tile's outer corner, for example `{ focus: [0.25, 0.75], radius: 0.22 }` (about 40 px on the 180 px
    tile).
  - Alternatively, let `AZ.panel` pass the options through from the HTML, as `AZ.bigTile` does.
  - The crazing then reads as old glaze, away from the names. How it looks is the craft review's call; this
    finding is only about how it reads.

### W3 · could · both films · contact sheets older than the last art edit

- **Where:** `films/20-goan-azulejo/out/contact.png` (00:24:10; its layers were exported at 00:23:52) and
  `films/20-goan-azulejo-save-the-date/out/contact.png` (00:21:53).
- **Problem:** both sheets predate the last edit to `assets/azulejo.js` (00:25:40). The card renders
  (00:25:51–00:26:01) include that edit, so the films' tile layers may not match the final cards. The words in
  both films are current, because the HTML has not changed since 00:13:54 and 00:16:28. I read them frame by
  frame and they match the cards.
- **Fix:** after W1 (and W2, if taken) and the re-render, re-run both `--contact-only` commands (the main film
  and `--cut save-the-date`). Check that the parents' new break shows in the main film at 3–4 s and
  12–13 s.

## The record: every line, checked

**Wedding.** Twelve lines: the slate's twelve, in the slate's order.

| # | role (group) | on the card | slate source | chars | check |
|---|---|---|---|---|---|
| – | art | cross tile, y 150–270 | concept; risk 1 | – | One plain, upright Latin cross drawn as a shape: 60 × 40 px, 10 px bars, crossbar a third down. No corpus, rays, doves or † glyph. |
| 1 | invocation (1) | With the blessings of the Lord | concept; culture-type §2.6 (verified, app default) | 30 | Once, at the top, under the cross; Crimson Pro italic, cobalt, 6.5:1. |
| 2 | hosts (2) | Mr. Agnelo & Mrs. Lavina Fernandes | `people.bride_parents` | 34 | Exact. Father first (culture-type §4.1, Goan sample); Mr./Mrs. throughout, one honorific system. |
| 3 | invite (2) | request the honour of your presence | concept | 35 | "Honour of your presence" for a church ceremony (handbook; brief §3.0). |
| 4 | invite (2) | at the Nuptial Mass of their daughter | concept | 37 | The Catholic "Nuptial Mass", and the bride's card says "their daughter". Three characters over "about 34", but fixed by the slate and accepted by slate-verify; 549 px wide. |
| 5 | bride (3) | Leanne | `people.bride.first` | 6 | Corinthia 150 px. |
| 6 | groom (3) | & Craig | `people.groom.first` | 7 | Corinthia; the slate's "&" lockup. |
| 7 | parents (3) | son of Mr. Savio | `people.groom_parents` | 16 | Words exact; see W1. |
| 8 | parents (3) | & Mrs. Conceição Menezes | `people.groom_parents` | 24 | Code points identical to the slate (`43 6f 6e 63 65 69 e7 e3 6f`); cedilla and tilde shape correctly at 3×; see W1. |
| 9 | date (4) | Saturday, 8 January 2028 | `events[0].date_line` | 24 | Exact. Weekday computed as Saturday (JS Date in UTC and Zeller). Lining figures at 2×. |
| 10 | time (4) | Nuptial Mass at 4 pm | `events[0].time_line`, first part | 20 | "at" for the ceremony; lining "4". |
| 11 | venue (4) | Our Lady of the Seven Joys, Siolim | `events[0].notes` | 34 | Exact. The church is fictional (risk 6; slate-verify found no such parish in Siolim). |
| 12 | time (4) | Reception at home from 7:30 pm | `events[0].time_line`, second part; notes | 30 | "from" for the party, and no "onwards" on the Mass; lining "7:30". |

Left off the card, as the slate directs:
- Bardez, Goa and the Fernandes family garden go in the WhatsApp message.
- The hashtag #LeanneWedsCraig (16 characters, CamelCase, no year) is not on the card. The slate's
  twelve-line list leaves it out, and the handbook makes it optional.

**Save-the-date.** Five elements on seven lines, in the handbook's order: the names, "Save the date", the date
as the hero, the city, "Invitation to follow".

| # | role (group) | on the card | slate source | check |
|---|---|---|---|---|
| 1 | names (3) | Leanne & Craig | concept | Corinthia 150 px, on one line. |
| 2 | title (3) | Save the date | concept; handbook | Sentence case, as the slate and the handbook write it. The design.json headline "Save the Date" is the slate's `cards[]` headline. |
| 3 | date (4) | Saturday / 8 / January 2028 | `events[1].date_line`; concept | The slate's own stack ("Saturday", an "8" at 200 px, "January 2028"), so the comma goes. Weekday right. Crimson Pro SemiBold with lining figures (checked in a crop); Corinthia sets no figure (risk 7). |
| 4 | venue (4) | Siolim, Goa | `events[1].venue` + `address`; notes | Exact. |
| 5 | note (4) | Invitation to follow | `events[1].time_line` | Exact. |

## Words and typography

- **Order.** The wedding card runs blessing → hosts → request → names → parents → date → time → church →
  reception. That is the handbook's order and brief §3.13's Catholic order.
  - On the save-the-date, brief §3.1 puts "Save the date" before the names, while the handbook and the slate
    put it after them. The handbook rules, and the designer followed it.
- **Tone.** Formal Indian English in Goan Catholic wording (copy-deck `christian_catholic_en`, verified).
  Nothing sounds translated, nothing from the culture-type §3.10 list appears, and there are no exclamation
  marks.
- **Length.** The wedding card has twelve lines (the maximum) and the save-the-date seven. The two longest
  lines are the slate's request (37 and 35 characters, 549 and 517 px). Every other line is 34 characters or
  fewer.
- **Punctuation.** Neither card has an apostrophe or a quotation mark (design.json uses ’ and “ ”). There are
  no ranges, so no en dashes are needed. "Mr." and "Mrs." take full stops throughout, and "pm" is lower case
  throughout.
- **Figures.** `.tx` sets `lining-nums`. Zoomed crops show lining "8", "2028", "4" and "7:30" in Crimson Pro,
  and Corinthia sets no figure anywhere.
- **Small caps, tracking.** There are none (the slate sets none): no `letter-spacing`, no `font-variant-caps`,
  no `small-caps`.
- **Ampersands.** The hosts and parents lines use Crimson Pro's roman "&". I rendered Crimson Pro Italic's "&"
  to compare, and it is only the roman form slanted, so switching gains nothing. Corinthia's "&" carries the
  nameplate.
- **Language.** The page is `lang="en"`. There is no non-Latin run, so there are no `lang` or `dir` runs to
  check, and no Romi Konkani line (risk 3).

## The tradition (Goan Catholic, Bardez)

- **Invocation.** "With the blessings of the Lord" is the research's verified Christian default (culture-type
  §2.6, brief §3.13). It appears once, at the top, under a small drawn cross, and never as the dagger glyph.
  The save-the-date carries no invocation, as is usual.
- **Cross.** A plain, upright Latin cross in a cobalt wash on its own tile. At 3× the bar ends are flat, the
  crossbar is in the upper third, and there is no corpus, rays, doves or glow (risk 1; the brief §3.13
  clichés).
- **Function names.** "Nuptial Mass" (a Catholic card; Protestant cards say Holy Matrimony) and "Reception"
  are the community's own names.
- **Names.** Leanne Fernandes and Craig Menezes, with Agnelo, Lavina, Savio and Conceição, are Goan Catholic
  names. Fathers are named first, as in the culture-type §4.1 Goan sample.
- **Calendar.** Saturday 8 January 2028 falls in Christmas Time: in India, Epiphany is kept on Sunday 2 January
  and the Baptism of the Lord on Sunday 9 January.
  - Advent 2027 ended on 24 December, and Ash Wednesday is 1 March 2028. Kharmas does not apply.
  - A 4 pm Mass followed by an evening reception is the Goan pattern (slate-review-culture-part2).
- **Drawn art.** There are no people, faces, saints or deities.
  - At 3× the border's four-petal motifs read as flowers with leaves on a vine, not as repeated crosses.
  - The palette is cobalt and white on lime and laterite: Marian blue, a Christian bride's white and Bardez
    building materials.
  - Nothing here would be misread by this community, except possibly the crackle (W2).

## design.json

- **Headlines.** WEDDING is "Nuptial Mass" and SAVE_THE_DATE is "Save the Date", as in the slate.
  `traditions` is `["CHRISTIAN"]`, `style` is `MINIMAL`, and the fonts are Corinthia and Crimson Pro, all as
  the slate gives them.
- **Film block.** It matches the slate:
  - preset `bilawal-chimes`, tonic F, seed 163;
  - `arch` transition with the `round` arch;
  - parallax 0, vignette 0, shimmer 0, text_blur 4, grain 0.02.

  There is no `order`, which is right for a single with a save-the-date: the main film is the wedding card
  alone and the save-the-date gets its own cut.

  `particles` is `none` on all four scenes. That is right for a church wedding (jasmine or none), with no
  flakes or dust. There is no `beds`, since this is not a Muslim design.
- **Credits.** `[]` is right: no museum piece is used. `assets/` holds only `azulejo.js`, and the slate's
  `art_source.museum` is empty.

## Films (the words only)

- **Main film (33 s).**
  - Frame 0 holds the cross tile, the names and "Saturday, 8 January 2028".
  - The rest arrives in `data-group` order: the blessing at 1 s, the hosts at 2 s, the request at 3 s, the
    parents at 3–4 s, and the Mass, church and reception by 5 s.
  - The card scene repeats this, with the names inking in at 12 s.
  - The round arch wipes to the close, which holds the names and the date.
  - Every line matches the card.
- **Save-the-date cut (16 s).** The names and the date tile are there at frame 0, "Save the date" arrives at
  1 s, "Siolim, Goa" at 2 s and "Invitation to follow" at 3 s.

## Considered, no finding

- **"& Craig" rather than "with Craig".** The copy-deck's verified Catholic sample has "with". The slate fixes
  the "&" lockup on the nameplate, "&" is common on Goan cards, and "son of" follows and settles who is whose.
  Kept.
- **"Nuptial Mass" twice** (in the request and in the time line). Both come from the slate. The label tells the
  Mass time from the reception time, and the slate's culture review cites "Nuptial Mass at 4 pm" as the model
  "at" line. Kept.
- **The 37-character request line.** The slate fixed it, slate-verify accepted it, and at 549 px it sits well
  inside the column. Any other break adds a line or makes a longer one. Kept.
- **"Our Lady of the Seven Joys" without "Church".** The slate dropped "Church" to fit 34 characters. After
  "Nuptial Mass at 4 pm" it reads as the church. Kept.
- **The hashtag.** It is absent because of the slate's line list (see the record above).
- **The grout joints through the names.** "Leanne" and "& Craig" read correctly at 1×, at 2× and on the phone
  render. How the joints look is a craft question.

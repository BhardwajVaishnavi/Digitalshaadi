# D19 Calendar Leaf: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). Run of 6 December 2026; the clock
times below are the machine's (UTC, 7 December 00:xx).
Scope: every element with a `data-role` on `wedding.html` and `save-the-date.html`; the tradition (a
universal design, set here for a Hindi-speaking Hindu family in Kanpur); `design.json` (concept, headlines,
film block, credits); both film contact sheets and the film's Devanagari text sprites.
Checked against `slate.json` D19 and `SLATE.md` §D19, PRODUCTION.md "The words", `culture-type.md` (§2.1,
§3.1, §3.7, §3.10, §4.3, §5, §6), `copy-deck.json` (`functions.ROKA.hi.lines[4]`, `functions.WEDDING.hi.headline`
and `.en`, `functions.SAVE_THE_DATE.en`, `invocations[0]`), `brief.md` §3.0, §3.1 and §3.8, and
`calendar-2027.md`. I read the slate's culture and verify notes (`slate-review-culture-part2.md` D19-1 to
D19-3, `slate-changes.md`, `slate-verify.md`) so as not to reopen what they settled, and the designer's
`D19-design.md`. Only after my own pass did I read `D19-review-craft.md`, for its items that touch the words
(see "For the finisher").

Renders: `out/*.full.png` (00:23:59–00:24:03) and `out/check.json` (00:24:04, 0 problems) are newer than both
HTML files (00:18:58), `assets/leaf.js` (00:15:57) and `design.json` (00:23:56), so I judged current renders.
The contact sheets (main 00:19:24, save-the-date cut 00:19:44) are newer than the HTML and `leaf.js`.
`design.json` changed after them, but its film block is identical to the `film.json` the engine wrote at 00:19:19,
so their words are current too.

## Verdict

**Ship as it is** (culture and words). There are no musts and no shoulds, and one could (W1, outside the cards).

- **Facts.** Every fact matches the slate character for character: the names, both parent lines with their
  honorifics, the month and year, the numeral, the weekday in both scripts, the times, the venue, the city, and
  both headlines in `design.json`. Nothing is invented and nothing the cards need is missing.
- **The weekday.** I computed 13 June 2027 three ways: JavaScript `Date` (UTC), Zeller's congruence, and the
  card's own Sakamoto guard, which matches `Date` on every day of 2026–2028. Each gives a Sunday, and `Intl`
  `hi-IN` gives रविवार with the same code points as the card. `Leaf.checkDate()` checks the band, the numeral and
  both weekdays against `#card[data-date]`. Its Devanagari list of weekday names is right, with गुरुवार and
  बृहस्पतिवार both accepted for Thursday.
- **The Devanagari.**
  - Identity: रविवार (twice) and शुभ विवाह are identical to `script_lines` and to their `copy-deck.json` sources,
    code point by code point. They contain no ZWJ, ZWNJ or NBSP.
  - Setting: both carry `lang="hi"` and are set in Hind SemiBold, a face drawn for Devanagari. They have
    letter-spacing 0 and line-height 1.5.
  - Fonts as drawn: Chromium reports that every Devanagari glyph comes from the Hind SemiBold web font, with no
    system fallback and no console errors.
  - Shaping, checked at 3× on both cards: ि sits before व, ु sits under श, विवाह joins cleanly, and the headline
    bar is unbroken. There are no dotted circles.
  - The film's own text sprites (`T1-day.png`, `T4-title.png`, and the cut's `T1-day.png`) are shaped the same.
- **The English.** It is warm, short and natural, with no clichés, exclamation marks or translated phrasing.
  - The register is "request the honour of your presence", as for a religious ceremony (brief §3.0).
  - Both ceremonies take "at", and "onwards" appears nowhere.
  - One honorific system runs through the card (Smt./Shri).
  - Line counts: ten lines on the wedding card and seven on the save-the-date. The longest line, at 35
    characters, is the slate's own request line.
  - Figures are lining in both faces. There are no straight quotes, no hyphen ranges and no faux small caps.
- **The tradition.**
  - Invocation: as the slate's risk (7) says, the universal sample prints none.
  - Function names: Baraat, Pheras and शुभ विवाह are this community's own names; brief §3.8 prefers Pheras, and
    Shubh Vivah is one of its titles.
  - Nothing is drawn but the pad. There is no deity on the board, which Indian shop calendars often carry and
    this one rightly leaves out, and no tithi, panchang, festival or publisher data.
  - Colour: a red numeral for a Sunday is the Indian wall calendar's own convention, and red is the auspicious
    colour. Black is ink only and the ground is warm newsprint, not stark white.
- **`design.json`.**
  - Headlines: verbatim.
  - Film block: as the slate gives it. There is no `order`, which is right for a single. Particles are `none`
    on all four scenes, since nothing on the card would shed any. Parallax, vignette and shimmer are 0, and the
    transition is a fade.
  - Credits: empty, which is correct. The art is vector, and `assets/` holds only `leaf.js`.

## Finding

### W1 · could · design.json · `concept` (the text the client gallery prints)

- **Where.** `design.json` → `concept`, sentences 2 and 5: "the couple's names", "the leaf's small print",
  "the stock's own grain". These are three straight apostrophes (U+0027). `tools/make-gallery.cjs` passes
  `concept` to `tools/gallery.html`, which prints it as the design's description (its lead sentence and "The
  full concept").
- **Problem.**
  - The handbook asks for real apostrophes.
  - The slate's own D19 text uses ’, as do 13 of the 20 concepts, the pilot's among them.
  - Straight apostrophes in the gallery the client reads look like unedited copy.
- **Fix.**
  - Replace the three apostrophes with U+2019: "the couple’s names", "the leaf’s small print", "the stock’s own
    grain".
  - Optional: in the gallery, a sales page, "Its only imperfections are those of cheap print and torn paper"
    reads better as "Its only imperfections are those of everyday print and torn paper". "Cheap" describes the
    reference, not the product.

## Line by line

Wedding card, in reading order:

| # | role | on the card | slate source | check |
|---|---|---|---|---|
| 1 | `date` (month) | JUNE 2027 | concept; `events[0].iso` 2027-06-13 | right; checked by the guard |
| 2 | `day` | SUNDAY · रविवार | concept; `script_lines[0]` | Sunday computed; Devanagari identical |
| 3 | `date` (numeral) | 13 | concept; iso | right; checked by the guard |
| 4 | `names` | Tanvi & Gaurav | `people.bride.first`, `people.groom.first` | right |
| 5 | `title` | शुभ विवाह | `script_lines[1]` (deck `WEDDING.hi.headline`) | identical |
| 6 | `hosts` | Smt. Sangeeta & Shri Ashok Gupta | `people.bride_parents` | right |
| 7 | `hosts` | and Smt. Mamta & Shri Satish Dubey | `people.groom_parents` with the concept's "and" | right (Satish, as fixed in M14) |
| 8 | `invite` | request the honour of your presence | concept | right register for the Pheras |
| 9 | `time` | Baraat at 8 pm · Pheras at 11 pm | `events[0].time_line` | right; "at" for both; draft muhurat as the slate notes |
| 10 | `venue` | Aamrai Lawns, Civil Lines, Kanpur | `events[0].notes` (one line) | right |

Save-the-date: lines 1–4 are the same as on the wedding card (रविवार is `script_lines[2]`, identical). Then
come "Save the date" (`title`), "Kanpur, Uttar Pradesh" (`venue`) and "Invitation to follow" (`note`), all
exactly as `events[1]` and the concept give them.

Not printed, both as the slate specifies:
- **The hashtag.** #TanviWedsGaurav is 16 characters, CamelCase, with no year. The concept's ten lines leave it
  out, so it belongs in the WhatsApp message.
- **"Uttar Pradesh" on the wedding card.** The event note prints the venue line without it.

The wedding card's order (date unit, names, festival line, hosts, request, details) is the slate's calendar
order, not the handbook's default. The slate review accepted it on purpose ("D15, D17 and D19 lead with a word
or the date on purpose"). The request line has no "at the wedding of…": the names and शुभ विवाह stand above it
and the ceremonies follow it, so it reads complete as the leaf's note.

## Slate risk (6), Jyeshtha and the 13: judged, no change

The craft review left this to me. My judgement: **keep Sunday, 13 June 2027.**

- **The date is strong.** It is a North consensus vivah date (`calendar-2027.md`: the Drik-style list,
  Prokerala and eSakal, with the June list re-checked). It is a Sunday, before Shukra asta and Chaturmas.
- **The 13 reads as a date.** `culture-type.md` §5.3 finds no pan-Indian unlucky number. On this leaf the 13 is
  plainly a date: red, under JUNE 2027, above the names and शुभ विवाह. Weddings on the 13th are routine on every
  muhurat list. The terahvin association needs the word तेरहवीं and a death notice's context, and the card has
  neither.
- **The Jyeshtha custom is conditional.** It turns on whether the bride or groom is a first-born child. The
  sample does not say, the family's pandit decides, and every family's card carries its own date.
- **Switching costs more than the risk.** It means a slate edit (both events' iso and date_line, both
  headlines, the concept), then a re-render and re-film, for a question few families will ask.

If the art director still wants the gallery sample free of it, the slate's alternative holds. I checked that
Sunday, 16 May 2027 is a Sunday, is on the North consensus list in `calendar-2027.md`, and falls in Vaishakha.
Because it is a Sunday, SUNDAY · रविवार and the red numeral stay as they are. The changes would be:
- the band reads MAY 2027 and the numeral 16;
- `data-date="2027-05-16"` on both `#card` elements (the guard then checks all three parts);
- the `design.json` headlines read "16 · Shubh Vivah" and "16 · Save the Date";
- the pheras time is rechecked with the family's pandit;
- the numeral's width is re-measured (the slate's 358 px is for "13");
- both films are re-cut.

## Slate risk (7), the optional Ganesh line: for whoever builds the Hindi-family variant

These notes apply only if the variant switches the line on; the universal sample is right to print none.

- **The text.** Exactly ॥ श्री गणेशाय नमः ॥ (copy-deck `invocations[0]`), whose code points are:
  0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965.
  - The dandas are U+0965, with spaces inside them, never `||`.
  - The visarga is U+0903, never a colon.
  - The research glyph audit shows Hind has the danda, double danda and visarga.
- **The element.** Give it `lang="sa"`, as the deck does, and `data-role="invocation"` with `data-group="1"`.
  Set it in Hind SemiBold at 40 px, with no tracking and line-height 1.5, in press black on the chipboard at
  y 150–200 (5.22:1, per the slate).
- **Checks.** Look at श्र and the visarga in a 3× crop. In Canva the visarga can come back as a colon
  (`tools/CANVA.md`); if it does, record it under `fix_in_canva`.

## For the finisher: craft findings that touch the words

- **C10 (weekday on the poster by giving it `data-role="date"`).**
  - The slate's `script_lines[0]` and `[2]` record रविवार with the role `day`. Re-roling it would make the cards
    disagree with that record.
  - The words-safe route is to keep `day` and have the central film treat `day` as a poster role.
  - If the art director takes C10 as written, record the role change in `D19-fixes.md` against both script
    lines.
  - Either way, keep the text, `lang="hi"`, Hind 600, 64 px, letter-spacing 0, line-height 1.5 and
    `data-part="weekday-hi"` exactly as they are.
- **C9 (split the weekday line into two elements).**
  - Canva builds the design by separating the rendered PNG (`tools/CANVA.md`), so the split does not change what
    Canva receives. From the words side, one element is fine.
  - If you split it anyway, the Devanagari element keeps everything listed under C10, plus `data-role="day"`.
    The dot stays with SUNDAY, so the line still reads "SUNDAY · रविवार".
- **C3 ("Save the date" at 64 px).** No objection from me. Keep the words exactly ("Save the date", in sentence
  case, as the slate prints them).

## For other roles (no change to the cards)

- **Central film.**
  - The ink-wipe on the `title` role reveals शुभ विवाह left to right; at 10 s the main sheet shows "शुभ वि". The
    sprite's shaping is right, so this is only a passing frame, but a fade is the safer reveal for any Indic
    title. This agrees with the designer's film watch item 2.
  - The same-card scene changes at about 9 s and 21 s blank the month band and fade the numeral (craft C4). That
    empties the date on a card whose whole idea is the date.
- **Canva importer.**
  - The date is printed in four places: the band, the numeral, SUNDAY and रविवार. The date guard runs only in the
    HTML, so a family editing in Canva must change all four together. Say so in `canva.json` `notes`.
  - These cards carry no visarga, so the colon misreading cannot arise unless the Ganesh line is switched on.
- **Localisation** ("the weekday follows the family’s language").
  - `Leaf.checkDate()` knows only the Hindi names (`DAYS_HI`). A Gujarati, Bengali, Tamil or Telugu weekday in
    the `weekday-hi` slot would log a console error, which is a render problem.
  - A localised variant needs that script's seven weekday names in the guard. Hind's own script families keep
    the hand as the card's third family: Hind Vadodara, Hind Siliguri, Hind Madurai and Hind Guntur, all in the
    research glyph audit.
  - Marathi uses the same रविवार.

## Scratch files

All are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D19/`:
- `cp.cjs` and `facts.cjs`: the code-point and fact comparisons;
- `fonts.cjs`: Chromium's platform fonts per node, read-only, in a render slot;
- `deva-3x.png`: the Devanagari on both cards at 3×;
- `smallprint.png`: the English small print at 1.4×;
- `sprites.png`: the film's Devanagari sprites.

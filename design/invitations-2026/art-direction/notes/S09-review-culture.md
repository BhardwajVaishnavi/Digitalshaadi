# S09 Kinkhab Swatchbook: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). 7 December 2026.
Scope: every word on `wedding.html`, `haldi.html`, `mehendi.html`, `sangeet.html` and `reception.html` (every element
with a `data-role`), the eight Devanagari runs, the tradition (North Indian Hindu, Varanasi and Purvanchal), and
`design.json` (headlines, the film block's order and particles, credits).
Checked against `slate.json` id S09 and `SLATE.md` § S09 (facts and `script_lines` verbatim), PRODUCTION.md ("The
words", "The cards", "The film"), STUDIO.md (Typography), `research/notes/culture-type.md` (§2.1, §3.1, §3.4–3.7, §3.9,
§3.10, §4.3, §5.2–5.4, §6.1, §6.4), `research/notes/copy-deck.json` (`invocations[0]`, `functions.WEDDING`, `HALDI`,
`MEHENDI`, `SANGEET`, `RECEPTION`, en and hi), `research/brief.md` §3 (3.0, 3.4–3.6, 3.8, 3.9),
`research/notes/calendar-2027.md` (North India), `research/museum/catalog.json`, and the slate-level culture review
(`slate-review-culture-part2.md`, S09-1 and S09-2, both applied in the slate).

Renders: the newest source is `reception.html` (00:43:24; the other cards 00:43:24, `assets/swatchbook.css` 00:43:02,
`assets/swatchbook.js` 00:43:17); every `out/<card>.*` is newer (00:45:07–00:45:39). `design.json` was saved at 00:45:53,
13 s after `out/check.json` (00:45:40): its change cannot alter a card render, and I checked its credit fields by hand
(all seven required keys on all five credits). `films/09-kinkhab-swatchbook/film.json` (00:46:15) and `out/contact.png`
(00:46:23) are newer than everything. All times 7 December UTC. I judged the current renders.

## Verdict

**Ship as it is.** Every fact on the five cards is the slate's: names, parents, honorifics, dates, times, venues,
addresses and hashtag, character for character, and the five weekdays are right (computed two ways). All eight
Devanagari runs are identical to the slate's `script_lines` code point for code point, carry the slate's `lang` (`sa`
for the invocation, `hi` for the rest), are set untracked in Eczar at line-height 1.55, and shape correctly in zoomed
crops: श्री, the visarga U+0903 (two dots, not a colon), ॥ U+0965, र्श, स्त, ल्द, the े and ं of मेहंदी, ध्य, स्व and रो, with
no dotted circle and no fallback glyph. The English is short, warm, natural Indian English: one invitation sentence
per function card, "at" on the ceremonies, "From" on the open-ended functions, no cliché, no exclamation mark, a real
apostrophe, lining figures in every date and time (seen in crops), no small caps. The tradition is right: the Ganesh
invocation once, at the top of the wedding card; the slate's own function names; no deity, person or face anywhere
(the five cloths are floral butas and the fan motif); no cloth called Banarasi. `design.json` has the slate's five
headlines, the family's date order in the film (mehendi, sangeet, haldi, wedding, reception) and particles `none`
throughout, and credits every museum piece in the museum's own words.

The designer's three questions for this review are answered below (all three endorsed).

## Findings

None: no must, no should, no could in the words or the culture. Two craft points I noticed are passed to the craft
review at the end; they are not findings of mine.

## What I checked

### The words on each card (from the HTML, every `data-role`; `out/<card>.qa.json` agrees, `problems: []` on all five)

**Wedding** (twelve lines, the slate's twelve, in the slate's order):

| # | role (group) | text | set in | check |
|---|---|---|---|---|
| 1 | invocation (1) | ॥ श्री गणेशाय नमः ॥ | Eczar 500 44 / 1.55, `lang="sa"` | = `script_lines[0]`, 19 code points identical; नमः wrapped in `span.vis` (see below) |
| 2 | title (2) | शुभ विवाह | Eczar 600 80 / 1.55, crimson, `lang="hi"` | = `script_lines[1]`, 9 code points |
| 3 | hosts (2) | Smt. Sunanda & Shri Rakesh Rai | EB Garamond italic 34 | = `people.bride_parents`; both parents by first name; one honorific system (Smt./Shri) |
| 4 | invite (2) | invite you to their daughter’s wedding | EB Garamond italic 34 | the slate's words; U+2019; 38 characters, the slate's own line (475 px, fits) |
| 5 | names (3) | Ishita & Utkarsh | Eczar 600 104 | slate; one line, 791 px |
| 6–7 | parents (3) | *son of* Smt. Archana & / Shri Devendra Tripathi | EB Garamond 34, "son of" italic | = `people.groom_parents`, broken where the slate breaks it |
| — | divider (4) | 120 × 3 px rule | | |
| 8 | date (4) | Sunday, 12 December 2027 | Eczar 500 44, lining | = `date_line`; 12 Dec 2027 is a Sunday |
| 9 | time (4) | Baraat at 7 pm · Pheras at 10:30 pm | EB Garamond 44, lining | = `time_line`; "at" on both; U+00B7 |
| 10 | venue (4) | Resham Bagh Lawns, Sigra, Varanasi | EB Garamond 44 | venue + address, the slate's one-line form (34 characters) |
| 11–12 | compliments (4) | दर्शनाभिलाषी / समस्त राय परिवार | Eczar 500 44 / 1.55, `lang="hi"` | = `script_lines[2]` and `[3]` (12 and 16 code points), one element, `<br>` |

**Haldi:** हल्दी (title, Eczar 600 104, rani, `hi`, = `script_lines[4]`, 5 code points) · *Please join us for the
Haldi* (invite, the designer's line, names the function) · Ishita & Utkarsh · rule · Saturday, 11 December 2027
(a Saturday) · At 11 in the morning · Lunch to follow (= `time_line`, 38 characters, the slate's own; 655 px, fits) ·
Rai Niwas, Mahmoorganj, Varanasi · foot: Wear yellow (= `events[haldi].notes`). Eight lines.

**Mehendi:** मेहंदी (= `script_lines[5]`, 6 code points) · *Do come for the Mehendi* (the designer's) · Ishita &
Utkarsh · rule · Thursday, 9 December 2027 (a Thursday) · From 3 in the afternoon · Hi-tea (= `time_line`) · Rai
Niwas, Mahmoorganj, Varanasi · foot: #IshitaWedsUtkarsh (the slate's hashtag; the slate gives this card no note and the
designer invented no dress code). Eight lines.

**Sangeet:** संगीत संध्या (= `script_lines[6]`, 12 code points) · *Sing with us at the Sangeet* (the designer's) ·
Ishita & Utkarsh · rule · Friday, 10 December 2027 (a Friday) · From 7:30 in the evening · Dinner (= `time_line`) ·
Resham Bagh Lawns, Sigra, Varanasi · foot: *Dress code:* Banarasi or Indo-western (= `notes`, 36 characters).
"Banarasi" here is the guests' dress, not a claim about the swatch, so slate risk (3) holds. Eight lines.

**Reception:** स्वागत समारोह (= `script_lines[7]`, 13 code points) · *The Tripathi family* (hosts, the slate's words) ·
*request the pleasure of your company* (the slate's words, 36 characters) / *at the reception of* (the designer's) ·
Utkarsh & Ishita · rule · Monday, 13 December 2027 (a Monday) · From 7:30 in the evening (= `time_line`) · Mrigdav
Banquets, Sarnath, Varanasi (venue + address, 35 characters) · foot: #IshitaWedsUtkarsh. Nine lines.

Nothing is invented and nothing the cards need is missing: every card has its date with weekday, time, venue and city;
the wedding has its invocation, hosts, the other family's parentage and the family line; the Haldi has its dress note
and "Lunch to follow"; the Sangeet its dress code; the Reception its hosts.

### Facts and calendar

- Weekdays computed with a UTC `Date` and again with Sakamoto's method: 9 Dec 2027 Thursday, 10 Friday, 11 Saturday,
  12 Sunday, 13 Monday. All five `date_line`s agree.
- 12 Dec 2027 is a North India consensus date in `calendar-2027.md` ("last Sunday before Kharmas (16 Dec)"); the whole
  suite (9–13 Dec) ends before Kharmas. The 10:30 pm pheras stay the family's own muhurat, as the slate says.
- Varanasi places are real and spelt as locals spell them (Sigra, Mahmoorganj, Sarnath); Rai Niwas is the bride's
  family home, so the Haldi and Mehendi sit where this community holds them, the Sangeet at the wedding lawns and the
  groom's family's reception after the wedding.

### The Devanagari (each run against the slate, the handbook and the render)

- **Code points:** printed and compared for all eight runs (`scratchpad/work/S09/cp-check.cjs`): identical to
  `script_lines[0]`–`[7]`. The invocation has U+0903 in नमः and U+0965 with a space inside each danda; no `|`, no colon.
- **`lang`:** `sa` on the invocation, `hi` on the other seven, as the slate gives; the page is `lang="en"`.
- **Tracking:** `letter-spacing: 0` on every `.tx` (the only `letter-spacing` in the folder); QA `tracked: false` on
  all lines. The invocation's `<span class="vis">नमः</span>` takes `margin-right: -0.18em`: a pull on the word space
  before the closing ॥, not tracking. It touches no letter, the text is unchanged, and the crop shows the closing gap
  now matches the opening one. Canva will drop the pull and reopen the gap by a few pixels, which is harmless.
- **Face and leading:** Eczar (a Devanagari face, the slate's) for all eight; line-height 1.55 on `.deva` and `.title`.
- **Shaping:** 3× crop of the invocation, 2× of शुभ विवाह and the family line, 1.5× of the four headlines
  (`deva-wedding.png`, `deva-functions.png`): श्री, गणेशाय, नमः, शुभ, विवाह, दर्शनाभिलाषी (reph), समस्त (स्त), हल्दी (ल्द),
  मेहंदी (े, ं), संगीत संध्या (ध्य), स्वागत (स्व), समारोह (रो) all correct. In the film contact sheet every Devanagari
  line reads the same; the partial words at 26 s and 46 s are the headline's ink-in wipe, not shaping.
- **मेहंदी:** the slate's anusvara spelling is the one Hindi print and cards use (the dictionary form मेहँदी exists);
  nobody reads it as wrong. No change.

### The English

- **Order:** wedding as the slate lists it (invocation, शुभ विवाह, hosts, invitation, names, parents, date, time, venue,
  family line); function cards in the poster register of brief §3.0 (title, invitation, names, date, time, venue, one
  foot line); the reception adds its hosts before the invitation, as §3.9 orders it.
- **Tone and length:** one invitation sentence per function card. "Please join us for the Haldi" and "Do come for the
  Mehendi" are natural, warm Indian English. "Sing with us at the Sangeet" is apt rather than cute for a Purvanchal
  family, where the women's sangeet is sung to the dholak; it is not a pun or a rhyme (brief §3.6 clichés). Lines
  over about 34 characters are all the slate's own (38, 38, 36, 36, 35, 35) and all fit; no card exceeds twelve lines.
- **Clichés, exclamation marks, translated phrasing:** none.
- **"at" and "onwards":** "Baraat at 7 pm · Pheras at 10:30 pm" and "At 11 in the morning" on the ceremonies; "From …"
  on the Mehendi, Sangeet and Reception, as the slate writes them; "onwards" nowhere (allowed, never required).
- **Typography of the words:** ’ in daughter’s; U+00B7 separators; no ranges, so no dashes needed; lining figures in
  12, 2027, 7, 10:30, 11, 3, 7:30 and 13 in both Eczar and EB Garamond (`latin-details.png`); no `font-variant-caps`,
  no `small-caps`, no `text-transform` anywhere (EB Garamond has no SC cut, so the slate has no small caps); Eczar's
  ampersand in the names, EB Garamond's italic ampersand in the hosts.

### The tradition

- **Invocation:** ॥ श्री गणेशाय नमः ॥, the North Indian Hindu default (culture-type §2.1), once, as the first line of the
  wedding card, clear of the swatch and its tapes; none on the function cards. It is ranged left and set in ink at
  44 px because the slate's grid and type ladder say so; it is still first and on top, which is what matters.
- **Imagery:** five museum brocades, seen at 1× (`swatches.png`): gold flowering plants on crimson, ivory sprays on
  saffron, one bouquet on bottle green, a cream-and-pink plant on peacock blue, sun-over-water fans on magenta. No
  deity, person, face or animal; nothing this community would read wrongly. No cloth is called Banarasi on a card.
- **Colour:** crimson and gold for the wedding, saffron with leaf green and rani for the Haldi, green for the Mehendi,
  the one dark ground on the Sangeet (dark grounds are right for a Sangeet, culture-type §5.2; the slate culture review
  passed this board), ivory for the Reception. No black or stark white on the wedding or the Haldi.
- **Function names:** the slate's and the deck's: शुभ विवाह, हल्दी, मेहंदी, संगीत संध्या, स्वागत समारोह; Haldi, Mehendi
  (the North Indian Hindu spelling, culture-type §3.5), Sangeet, reception.
- **Family line:** दर्शनाभिलाषी over समस्त राय परिवार, the slate's two lines (S09-2), in Devanagari under a Devanagari head.

### design.json

- **Headlines:** Shubh Vivah, Haldi, Mehendi, Sangeet Sandhya, Swagat Samaroh: the slate's `cards[].headline`.
- **Film order:** mehendi, sangeet, haldi, wedding, reception: the slate's `order` and the family's own dates (9–13
  December), a natural order for this community (Haldi the day before the wedding, the reception the day after).
  `film.json`'s timeline runs open → mehendi → sangeet → haldi → wedding → reception → close, and the contact sheet
  shows the pages in that order.
- **Particles:** `none` on all seven scenes; nothing on any card would cause a fall of petals, and nothing is thrown
  that this family would not throw. Parallax 0, vignette 0, shimmer 0, transition fade.
- **Credits:** five, one per cloth, each with museum, accession, title, licence field and value and URL, matching
  `catalog.json` word for word (Cleveland 1925.492, 1925.708, 1925.716, 1925.793, CC0; the Met 2015.796.11,
  `isPublicDomain` true). The provenance is the museums' own ("India, Benares ?", "India, Surat or Benares ?", the Met
  "India"). The hyphenated ranges and straight quotes in the raw `culture`, `date` and `medium` fields are the
  museums' data; the gallery prints only "Brocade, Cleveland Museum of Art (CC0)" (`tools/make-gallery.cjs`), so they
  never reach a reader. No change.
- **Concept:** makes no claim about the craft that the research does not support, and calls no swatch Banarasi.

## The designer's questions (from the stage 2 handover)

1. **"Utkarsh & Ishita" on the Tripathi family's reception card: endorsed.** The hosting family lists its own child
   first (brief §3.0 "Whose card"); the deck's own groom's-family reception reads "Vihaan / with Ananya" with
   `slots.couple` "Vihaan & Ananya". The names themselves are the slate's; only the order follows the host. It was
   reported, not changed silently. If the art director wants the slate to read the same, its concept sentence "Ishita
   & Utkarsh at 80 px" could add "(Utkarsh & Ishita on the Tripathi family's reception)": a slate edit for the
   central team, nothing for the finisher.
2. **"at the reception of": endorsed.** It names the function in English as the slate asks of every function card,
   keeps the slate's two host lines intact and the card at nine lines; "the reception of Utkarsh & Ishita" is how
   Indian cards put it. The deck's longer "…at the reception / to celebrate the wedding of their son" would cost a line
   and push the date past y 1300.
3. **"From" where P19 suggests "onwards": endorsed.** "From …" is the slate's own wording on every one of these time
   lines, PRODUCTION.md names "from 7 pm" as a good form, and "onwards" is only ever permitted, never required.

## Considered and passed

- **Both names on the Haldi and Mehendi at the bride's home.** Each family often holds its own Haldi, so a card may
  name the bride alone (brief §3.4: "may appear alone"), but the slate puts "Ishita & Utkarsh" on every function card
  as the suite's running head, and Indian suites commonly do. No change.
- **The film's frame 0** shows the names and date before the invocation arrives at 1 s. That is the engine's poster
  convention for every design (STUDIO.md), not something this design can change.
- **"Hi-tea", "Indo-western", "Dress code:"** are the slate's own words and the deck's spelling.

## Not mine to judge (passed to the craft review)

- **The catalogue voice at 34 px.** The slate's ladder is 104 / 80 / 44 / 40 with the hosts, invitation and parents
  at 40 px; the cards set them (and the foot lines) at 34 px, for P11's 3 : 1 and the reception's y 1300 limit, as
  the designer records. The words read on the phone sheet, but on the wedding card the hosts' and the groom's parents'
  names are now the smallest text on the page (about 12 px on a phone), below the time and venue. That is a hierarchy
  call for the craft reviewer, who should weigh it against the slate's 40 px.
- The four box-only overlap warnings (title and the line under it) in `out/check.json`.

## Scratch files (not in the repository)

`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S09/`: `cp-check.cjs`
(code-point comparison), `montage.cjs` (crop stacker), `deva-wedding.png`, `deva-functions.png`, `latin-details.png`,
`swatches.png`.

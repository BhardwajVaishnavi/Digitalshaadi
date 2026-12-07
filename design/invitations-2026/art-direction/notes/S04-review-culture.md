# S04 Nani’s Phulkari: culture-and-words review

Reviewer: culture and words (independent; I did not make this design, and I did not read the craft review). 6 December
2026 (the file times below are 7 December UTC).

Scope: every word on the five cards, `wedding.html` (Anand Karaj), `haldi.html` (Maiyan), `mehendi.html` (Mehndi),
`sangeet.html` (Jaggo) and `reception.html` (Reception); the four Gurmukhi runs; the tradition (a Punjabi Sikh family,
Ludhiana and Jalandhar); and `design.json` (headlines, the published concept, the film block’s order and particles,
credits).

Checked against `slate.json` id S04 and `SLATE.md` § S04 (facts and `script_lines` verbatim), PRODUCTION.md (“The
words”, “The cards”, “The film”), STUDIO.md (Typography), `research/notes/culture-type.md` (§0, §2 placement, §2.4,
§3.1, §3.4–3.6, §3.9, §3.10, §4.3, §5.1–5.4, §6.1), `research/notes/copy-deck.json` (`invocations[17]`,
`functions.ANAND_KARAJ.en/pa`, the `en` and `pa` blocks of HALDI, MEHENDI and SANGEET, `functions.RECEPTION.en`,
`sensitivities`), `research/brief.md` §3 (3.0, 3.4–3.6, 3.9, 3.12, 3.14), `research/notes/calendar-2027.md` (Sikh) and
`research/museum/catalog.json` (cleveland 119762 and 107844).

Renders: `out/*` (01:06:04–01:06:33) are newer than every card (`wedding.html` 00:15:30, `reception.html` 00:42:01,
`sangeet.html` 01:00:46, `mehendi.html` 01:00:55, `haldi.html` 01:05:55), `assets/phulkari.css` (00:41:31),
`assets/phulkari.js` (00:54:18) and `design.json` (00:56:24); `out/check.json` has 0 problems and 0 warnings. The film
contact sheet (01:02:31, cards exported 01:01:56–01:02:07) is about four minutes older than `haldi.html`; its Maiyan text
images carry the same seven lines in the same places as the current render, so I judged the film on it (W3).

## Verdict

**Ship after the musts and shoulds.** There is no must and one should, W1: the Reception, the Bajwa family’s formal
card, names Gurleen without her parents. The rest are two coulds. The words are right where it matters most:

- **Facts.** Every name, honorific, date, time, venue and city on the five cards is the slate’s, character for
  character; nothing is invented. Weekdays computed: Thursday 18, Friday 19, Saturday 20, Sunday 21 and Monday
  22 November 2027 are all right. 21 November 2027 is on `calendar-2027.md`’s Sikh list (a Sunday-morning Anand Karaj;
  no muhurat, as the Rehat Maryada asks).
- **Gurmukhi.** ੴ, ਮਾਈਆਂ, ਮਹਿੰਦੀ and ਜਾਗੋ are identical to `script_lines` code point by code point, each in Tiro
  Gurmukhi with `lang="pa"`, line-height 1.55 and no tracking, and each shapes correctly in a zoomed crop.
- **Tradition.** ੴ alone, once, at the head of the Anand Karaj card and nowhere else; no Gurbani, Khanda, Golden Temple,
  Guru or person anywhere; Sardarni and Sardar only; Kaur or Singh in all six full names; the community’s own function
  names; the film in the Sikh order with nothing thrown.

## Findings

### W1 · should · reception · the bride is named without her parents on the groom’s family’s card

- **Where:** `reception.html`, between the bride’s name (`data-role="bride"`, line box y 903–999) and the date
  (`data-role="date"`, class `np-air`, line box y 1095–1143).
- **Problem:** The slate has the Reception “return to the formal register in the Bajwa family’s voice”, and the formal
  register carries parentage: brief §3.0 (“Formal (Wedding, Reception, …): invocation, hosts, parentage, a family
  sign-off”), brief §3.9’s order (“names (with ‘daughter of’ and ‘son of’)”), and the whose-card rule in brief §3.0
  and culture-type §3.1 (“Groom’s: …their son Vihaan with Ananya, daughter of …”). The Dhillons’ card names the Bajwas
  (“son of Sardarni Paramjit Kaur & Sardar Kulwinder Singh Bajwa”); the Bajwas’ card does not return the courtesy, so
  neither Sardarni Rajwinder Kaur nor Sardar Jaspal Singh Dhillon appears on it. Families notice whose names are left
  off the other side’s card, and without the line “at the reception of their son / Harkirat Singh / and / Gurleen Kaur”
  can be read as naming two of the hosts’ children. (PRODUCTION.md’s line order lists parents under “wedding card”; it
  does not bar them from a formal Reception, and the brief asks for them there.) Both names are slate facts
  (`people.bride_parents`), so nothing is invented.
- **Fix:** under the bride’s line add the parents line exactly as the Anand Karaj card sets its own:
  `<div class="tx np-it np-air" data-role="parents" data-group="3">daughter <span class="np-f">of</span> Sardarni Rajwinder Kaur &amp;<br>Sardar Jaspal Singh Dhillon</div>`
  and change the date’s gap class from `np-air` to `np-g32`, as on the wedding card:
  `<div class="tx np-date np-g32" data-role="date" data-group="4">Monday, 22 November 2027</div>`.
  The text reads “daughter of Sardarni Rajwinder Kaur &” / “Sardar Jaspal Singh Dhillon” (37 and 27 characters, about
  570 px wide; the wedding’s 31-character parents line measures 474 px). With the column top unchanged (380 px) the line
  boxes become: bride 903–999, parents 1095–1191, date 1223–1271 (inside the film’s 600–1300 band for names and date),
  time 1279–1327, venue 1335–1383, city 1391–1439, which leaves 260 px above the band’s top edge (1699). The card goes
  from 12 to 14 lines, the count the slate accepts on the Anand Karaj card for the same reason (Kaur and Singh make each
  parent line two lines long). In `design.json` raise the Reception’s `site.textZone.h` from 54 to 58 (the text now
  ends at 75% of the height). If the card must stay nearer twelve lines, drop the “Reception” head instead (the
  invitation already says “at the reception of their son”) and keep the parents line; record which.

### W2 · could · wedding · ੴ is set in the text ink, not the accent ink

- **Where:** `wedding.html`, the invocation (`data-role="invocation"`, class `tx np-pa np-56`, top 356 px), in cream
  #f3ead7.
- **Problem:** culture-type §2 places every tradition’s invocation “first line, top centre, in the accent ink”. ੴ is
  the first line and top centre, but in the cream text ink, while kesri #e4a03c is the accent the slate gives for the
  thread, the “and” and “small display words”. Kesri is also the colour of the Nishan Sahib, so a kesri ੴ is the more
  Sikh choice, and it gives the formal pair one head colour as well as one head size (the Reception’s head is kesri at
  56 px).
- **Fix:** add the existing `np-kesri` class:
  `<div class="tx np-pa np-56 np-kesri" lang="pa" data-role="invocation" data-group="1"><span class="np-om">ੴ</span></div>`.
  Kesri on surmai is 5.7:1 (computed 5.69), above 4.5 at 56 px. Flat ink only (brief §3.12 lists a glowing Ik Onkar as a
  cliché). If on the full card a kesri ੴ reads as part of the tacking thread about 30 px above it, keep the cream and
  record why.

### W3 · could · haldi (film) · the film contact sheet is older than `haldi.html`

- **Where:** `films/04-nanis-phulkari/out/contact.png` (01:02:31) and `films/04-nanis-phulkari/cards/haldi/` (exported
  01:01:58); `haldi.html` was saved at 01:05:55.
- **Problem:** the film record predates the Maiyan card by four minutes. I compared `cards/haldi/layers.json` with
  `out/haldi.qa.json`: the same seven lines (ਮਾਈਆਂ … “Wear yellow”) at the same places (every film box is the QA box
  padded by a constant 19 px, 42 px for the 120 px headline), and the cloth comes from `phulkari.js` (00:54:18, before
  the export). So the film shows the current words; only the record is out of date.
- **Fix:** after W1 (which changes `reception.html` anyway) re-make the sheet with
  `node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/04-nanis-phulkari --contact-only`
  and check that the Reception scene brings the new parents line in with the names (group 3).

## What I checked

### The words on each card (from the HTML, every `data-role`; `out/<card>.qa.json` agrees)

**Anand Karaj** (`wedding.html`, 14 lines), all verbatim from the slate:

| role | text | source |
|---|---|---|
| invocation | ੴ | `script_lines[0]` |
| hosts | Sardarni Rajwinder Kaur & / Sardar Jaspal Singh Dhillon | `people.bride_parents`, broken where the slate’s concept breaks it |
| invite | request the honour of your presence / at the Anand Karaj of their daughter | the slate’s concept; ceremony register (culture-type §3.1) |
| bride, connector, groom | Gurleen Kaur / and / Harkirat Singh | the slate’s concept (“and” in kesri italic) |
| parents | son of Sardarni Paramjit Kaur & / Sardar Kulwinder Singh Bajwa | `people.groom_parents` |
| date | Sunday, 21 November 2027 | `events[0].date_line` |
| time | Milni 8:30 am · Anand Karaj 9:30 am | `events[0].time_line` (U+00B7) |
| venue | Gurdwara Sri Guru Har Rai Sahib | `events[0].venue` |
| address | Ludhiana · Langar to follow | the slate’s own last line; Model Town Extension and the head-covering request go in the WhatsApp message, as the slate says; no hashtag, as the slate says |

**Maiyan** (`haldi.html`, 7 lines): ਮਾਈਆਂ · “Join us for Gurleen’s Maiyan” · Thursday, 18 November 2027 · At 11 in the
morning · The Dhillon home · Model Town, Ludhiana · “Wear yellow” (the slate’s note, role `dress`).

**Mehndi** (`mehendi.html`, 7 lines): ਮਹਿੰਦੀ · “Join us for Gurleen’s Mehndi” · Friday, 19 November 2027 · From 4 in
the afternoon · The Dhillon home, the lawn · Model Town, Ludhiana · “Henna, boliyan and giddha” (the slate’s note “On the
lawn: henna, boliyan and giddha” without “On the lawn:”, which the venue line already says: right).

**Jaggo** (`sangeet.html`, 7 lines): ਜਾਗੋ · “Come out for Gurleen’s Jaggo” · Saturday, 20 November 2027 · From 9 at
night · The Dhillon home · Model Town, Ludhiana · “With the gaagar through the lanes” (33 characters, from the slate’s
86-character note).

**Reception** (`reception.html`, 12 lines): “Reception” · Sardarni Paramjit Kaur & / Sardar Kulwinder Singh Bajwa · request the
pleasure of your company / at the reception of their son · Harkirat Singh / and / Gurleen Kaur (groom first on his
family’s card: right) · Monday, 22 November 2027 · From 7:30 in the evening · Bagh-e-Punjab Banquet Lawns · GT Road,
Jalandhar. The slate’s note “Hosted by the Bajwa family” is carried by the host line. Missing: the bride’s parentage (W1).

Weekdays computed with `Date` at UTC noon (all five right). Every venue and city matches the card’s own event in
`events[]`; nothing on a card belongs to another function.

### The Gurmukhi runs

| card | text | code points (slate = HTML, both NFC) | in the render (zoomed crop) |
|---|---|---|---|
| wedding | ੴ | U+0A74 (one code point, not ੧ + ਓ) | the Ik Onkar ligature, arc whole, no fallback |
| haldi | ਮਾਈਆਂ | U+0A2E U+0A3E U+0A08 U+0A06 U+0A02 | ਈ as ੲ with its bihari; the bindi after the kanna of ਆਂ (a kanna takes bindi, not tippi); no addak |
| mehendi | ਮਹਿੰਦੀ | U+0A2E U+0A39 U+0A3F U+0A70 U+0A26 U+0A40 | the sihari standing before ਹ with its hook over it, the tippi above ਹ (a sihari takes tippi), the bihari after ਦ; checked at 3× |
| sangeet | ਜਾਗੋ | U+0A1C U+0A3E U+0A17 U+0A4B | the kanna, and the hora on ਗ |

All four: Tiro Gurmukhi (loaded), `lang="pa"` on the element (ੴ’s padding span inherits it and adds no text),
line-height 1.55, `letter-spacing: 0`, QA `tracked` and `untagged` false; no dotted circle, no fallback face, no broken
cluster. In the film’s text images each run keeps 25 px or more of clear margin round its ink (ੴ 31/33/25/58 px; the
headlines 26 px or more), so no hook, tippi, bindi or arc is clipped. No other non-Latin text on any card.

### The English

- **Order.** Anand Karaj: invocation, hosts, invitation, names, parents, date, time, venue, city with the langar line
  (PRODUCTION.md’s order). Poster cards: Gurmukhi headline, the guest’s line, date, time, venue, city, one note (the
  slate’s poster order, brief §3.0). Reception: head, hosts, invitation, names, date, time, venue, city (plus W1).
- **Tone.** One invitation sentence per function card; no cliché from culture-type §3.10; no exclamation mark; nothing
  reads translated. “Come out for Gurleen’s Jaggo” is the one change of verb, and fits a procession whose whole point is
  to call people out of their houses.
- **Register.** “request the honour of your presence” for the Anand Karaj and “request the pleasure of your company”
  for the Reception (culture-type §3.1). “At 11 in the morning” for the Maiyan, a rasam; “From …” for the gatherings;
  “onwards” nowhere. The wedding’s “Milni 8:30 am · Anand Karaj 9:30 am” is the slate’s programme line (label and time),
  which needs no “at”.
- **Length.** Lines run 3–36 characters; the only lines over 34 are the slate’s own (35, 36, 35 and 36 characters).
  Lines per card: Anand Karaj 14 (the slate’s list), Maiyan, Mehndi and Jaggo 7 each, Reception 12.
- **Typography.** ’ (U+2019) in all three “Gurleen’s”; · (U+00B7) in both dotted lines; the ampersand is Alegreya
  italic’s; no straight quotes, no ranges, and the one hyphenated name, Bagh-e-Punjab, is an izafat that takes hyphens.
  Lining figures in every date and time (`.tx` sets `lining-nums`; in crops 21, 2027, 8:30, 9:30, 11, 4, 9, 22 and 7:30
  are all lining, and “11” reads 11, not II). Small caps only from Alegreya SC typed in mixed case (the names, the Milni
  and Anand Karaj labels, the Reception head); no `font-variant-caps` and no `text-transform` anywhere; tracking .01em on
  the names, .06em on the labels, .08em on the head.
- **Names.** Every full name carries Kaur or Singh. The guest’s lines name the bride as “Gurleen’s”, which is what the
  slate asks (“the guest’s line naming Gurleen”) and how Punjabi families write a first name in the possessive on a
  poster card (the research’s own hashtag pattern is #JasleenDaGurveer).

### The tradition

- ੴ alone, once, at the head of the Anand Karaj card’s text, typed and in Tiro Gurmukhi; on no other card; no Gurbani on
  any card; no Khanda, Golden Temple, Guru, person or face drawn (brief §3.12, culture-type §2.4 and §5.3).
- One honorific system (Sardarni and Sardar); the Anand Karaj in the morning at a gurdwara, the Milni before, langar
  after; no muhurat wording; no alcohol wording.
- The community’s function names: Maiyan (ਮਾਈਆਂ), Mehndi (ਮਹਿੰਦੀ, the Punjabi spelling, culture-type §3.5), Jaggo
  (ਜਾਗੋ), Anand Karaj, Reception; mapped to HALDI, MEHENDI, SANGEET, WEDDING and RECEPTION as brief §3.12 does.
- Objects and colours read as Punjabi Sikh and nothing reads wrongly: the phulkari bagh (the grandmother’s bridal
  cloth) with its nazar diamond; the Jaggo’s brass gaagar with dough diyas (no mango leaves or coconut, so it cannot be
  taken for a kalash); the cusped arch of gurdwara architecture. Grounds: surmai with kesri (the Khalsa pair, the open
  lane brief §3.12 names), khaddar, henna green, a night navy for the Jaggo (a night function, culture-type §5.2) and
  madder. No white or black ground.
- The five museum crops (looked at whole): madder lattice, ivory bagh diamonds, the triangle border and the gold end
  panel; no figures. The Maiyan panel’s “odd tan lozenge” is a patch of differently coloured darning, not a figure.

### design.json and the film

- **Headlines:** Anand Karaj, Maiyan, Mehndi, Jaggo, Reception: the slate’s `cards[].headline`.
- **Film block** matches the slate: pahadi-bansuri in D, seed 37, `arch` (cusped), particles `none` on all seven scenes,
  parallax 0, vignette 0, shimmer 0, grain 0.03, gold #e4a03c, paper #29324a. No `order` key, and none is needed:
  make-film’s default is the order of the ceremonies, and `film.json` runs open → Maiyan → Mehndi → Jaggo → Anand Karaj
  → Reception → close, which is both the Sikh order and the order of the dates (18–22 November). Nothing thrown is right
  for this family. Pahadi is not among the Guru Granth Sahib’s 31 raags (general knowledge), so the score cannot be
  heard as a shabad setting, as the slate asks.
- **Contact sheet** (looked at once): frame 0 is the Anand Karaj poster (names, “and”, date); ੴ fades up whole at 1 s
  and leads the Anand Karaj scene at 38 s; every Gurmukhi headline arrives whole; no particle in any frame; cusped arches
  are the only transition.
- **Credits:** five entries, one per asset. The ids are the accession numbers (1940.595 is the catalogue’s cleveland
  119762, 1925.475 is 107844); titles, `license_field` (share_license_status), `license_value` (CC0) and URLs match
  `catalog.json` exactly, and each crop is the one the slate gives.

### Considered and left (not findings)

- **ੴ under the cloth band.** The slate puts the band above ੴ. Nothing is printed above the invocation but the cloth,
  which reads as a canopy (a phulkari is held over the bride at many Anand Karaj ceremonies), not as text or an image
  over it; ੴ is still the first line of the text, top centre.
- **No ੴ on the Reception.** A formal card would usually open with the invocation, but the slate gives ੴ to the Anand
  Karaj card only and the handbook forbids adding non-Latin text; the “Reception” head holds that place.
- **“Reception” twice** (the head and “at the reception of their son”): the research’s own Reception wording carries both
  (`copy-deck.json` RECEPTION.en). Left; it is what to drop if W1 must keep the card short.
- **The hashtag** #GurleenDaHarkirat (correct Punjabi: *da* agrees with Harkirat) is on no card. The slate keeps it off
  the Anand Karaj card, the poster cards spend their one optional line on the note, and the Reception is full; it
  belongs in the WhatsApp message with Model Town Extension and the head-covering request.
- **“Henna” in the Mehndi note** avoids a third “Mehndi” on a card that names it twice; boliyan and giddha are the right
  things to promise at a Punjabi mehndi.
- **“The Dhillon home, the lawn”** is the slate’s venue, verbatim; it reads as a venue and the part of it.
- **The Maiyan’s madder thread** (the slate gives #c98a1f): culturally neutral, since madder is the slate’s Maiyan family
  colour; accepting the deviation is the craft reviewer’s call.
- **`address` on “Ludhiana · Langar to follow”:** the film engine shows `address` among the opening’s when-and-where
  details, so the role keeps the city in the opening. Right as it is.

### Slate observations (no card change)

- The slate says the Anand Karaj card is “thirteen lines”; its own list counts fourteen (ੴ 1, hosts 2, invitation 2,
  names and “and” 3, parents 2, date, time, venue and the last line 4). The card follows the list.

### For the designer’s open item (S04-design.md §13)

“A native Punjabi proof of the three headlines and of ‘boliyan’, ‘giddha’ and ‘gaagar’”: the three headlines follow the
standard spelling rules (bindi with the kanna in ਆਂ, tippi with the sihari in ਹਿੰ, the independent ਈ, the hora on ਗ)
and match `copy-deck.json`’s pa headlines. Boliyan (ਬੋਲੀਆਂ), giddha (ਗਿੱਧਾ), gaagar (ਗਾਗਰ, also written gagar) and
Jaggo (ਜਾਗੋ, also Jago) are the usual romanisations on Punjabi cards. A native read before release is still good practice
(the copy deck marks its pa blocks draft-native), but I found nothing to change.

## Method

- Read PRODUCTION.md and STUDIO.md in full, the S04 brief in `slate.json` and `SLATE.md`, and the research sections
  listed above.
- Listed every `.tx` element of each card with node, compared each with the slate field by field, printed the code
  points of every non-Latin line and of every non-ASCII character, and grepped the CSS for tracking, faux caps and
  transforms. Computed the weekdays.
- Looked at `out/sheet.png` once, then made crops with sharp in
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S04/`: the four Gurmukhi
  lines at 1.6–3× and ਹਿੰ at 3×; nine Latin detail lines (figures, apostrophes, ampersand, small caps); the five museum
  assets; the contact sheet once at 1600 px; and measured the ink margins of the film’s Gurmukhi and name images.
- Compared the film’s `layers.json` with `out/*.qa.json` for staleness.
- Did not read `S04-review-craft.md`; did not edit, render or film anything in the repository.

# S06 Kanchi Korvai: culture-and-words review

Reviewer: culture and words (independent; I did not make this design, and I did not read the craft review). 6 December
2026 (the file times below are 7 December UTC).

Scope: every word on the five cards, `wedding.html` (Muhurtham), `haldi.html` (Mangala Snanam), `mehendi.html`
(Mehendi), `sangeet.html` (Kutcheri) and `reception.html` (Varaverpu); the three Tamil runs; the tradition (a Tamil
Brahmin family in Chennai); and `design.json` (headlines, the published concept, the film block's order and particles,
credits).

Checked against `slate.json` id S06 and `SLATE.md` § S06 (facts and `script_lines` verbatim), PRODUCTION.md ("The
words", "The cards", "The film"), STUDIO.md (Typography), `research/notes/culture-type.md` (§0, §2 placement, §2.2,
§3.1, §3.4–3.7, §3.9, §3.10, §4.1–4.3, §5.2–5.4, §6.1, §6.4), `research/notes/copy-deck.json` (`invocations[9]`,
`functions.PHERAS.ta`, `functions.RECEPTION.ta`, `functions.WEDDING.ta`, and the `en` blocks of WEDDING, HALDI, MEHENDI,
SANGEET and RECEPTION), `research/brief.md` §3 (3.0, 3.4–3.6, 3.8, 3.9, 3.14) with §4.4 and §6.3–6.5,
`research/notes/calendar-2027.md` (Tamil Nadu), and the slate-level culture review (`slate-review-culture-part1.md`,
S06-1, applied in the slate as `slate-changes.md` records).

Renders: `out/*` (00:56:01–00:56:19) are newer than every card (`wedding.html` 00:16:20, `reception.html` 00:36:36,
`haldi`, `mehendi`, `sangeet.html` 00:44:04), `assets/korvai.css` (00:36:05), `assets/korvai.js` (00:45:44) and
`design.json` (00:54:37); `out/check.json` has 0 problems and 0 warnings. The film contact sheet (00:51:11) and its
exported cards (00:50:47) are newer than every card and asset but older than `design.json`; the film block in
`design.json` matches the `film.json` the sheet was made from (fade, particles none on every scene, the slate's order,
parallax 0, vignette 0, grain 0.02, shimmer 0), so I judged the sheet as current.

## Verdict

**Ship after the musts and shoulds.** There is no must and one should, W1, a one-word change on the Varaverpu. The rest
are four coulds. The cards are right where it matters most:

- **Facts.** Every date, time, venue and address on the five cards is the slate's, character for character; the hosts
  and the groom's parents are `people.bride_parents` and `groom_parents`. The wedding's "Chennai" (without T. Nagar) is
  the slate's own instruction. Nothing is invented.
- **Weekdays.** Wednesday 3, Thursday 4 and Friday 5 November 2027 are right (computed two ways). 5 November 2027 is on
  both Tamil consensus lists (Friday, valarpirai, Aippasi, after Purattasi), and the 9.00–10.30 window sits between
  Friday's Kuligai (7.30–9.00) and Rahu kalam (10.30–12.00) on the printed table.
- **Tamil.** உ, சுப முகூர்த்தம் and வரவேற்பு match the slate's `script_lines` code point for code point. Each has
  `lang="ta"`, no tracking, Tiro Tamil (the PDFs embed only Tiro Tamil and Bodoni Moda: no fallback) and line-height
  1.65. All three shape correctly at 300% and 150%, and at phone size.
- **English.** Short and natural. "honour" for the Muhurtham, "pleasure" for the Varaverpu, "at" for the ritual, the
  kutcheri and the Janavasam, "from" for the Mehendi and the Varaverpu, the muhurtham as a window, no "onwards", no
  cliché, no exclamation mark. The one apostrophe is ’, every figure is lining, and there are no faked small caps.
- **Tradition.** உ once, at the head of the wedding card only. The functions carry the community's own names and run in
  its order (the reception on the eve, the Mangala Snanam at dawn, then the Muhurtham). Sri/Smt. with Tamil initials
  goes with the Janavasam and the veena kutcheri (S06-1). There is no deity, figure, lamp, gopuram or kolam, and no
  black or white ground.

## Findings

### W1 · should · reception (Varaverpu) · "their daughter / Janani & Aravind" makes Aravind their daughter

- **Where:** `reception.html`, the names line (`data-role="names"`, top 923 px), directly under the invitation "request
  the pleasure of your company / at the reception of their daughter".
- **Problem:** The slate's invitation ends on "their daughter", so the names line completes the phrase: "…at the
  reception of their daughter Janani & Aravind". With "&", both names become the object of "their daughter". On the
  wedding card the same "&" is resolved by the "son of Sri R. Krishnan & Smt. K. Kalyani" line under the names. The
  Varaverpu has no parentage line, so nothing resolves it. The convention the research gives for a hosting family's card
  is "their daughter Ananya with Vihaan" (brief §3.0 "Whose card"; culture-type §3.1). The deck's `RECEPTION.en` sets
  "Vihaan / with Ananya".
- **Fix:** Change the line to **"Janani with Aravind"**: `Janani <span class="amp">with</span> Aravind`. Keep the
  `.name64` line (Bodoni Moda SemiBold 64 px), with "with" in its italic as the ampersand is now. By estimate it is
  about 610 px wide (the line is 537 px with "&"), inside the 700 px column; measure it in the build. Nothing else moves.
  The Kutcheri's "in honour of / Janani & Aravind" stays as it is, because no possessive comes before it.

### W2 · could · mehendi · the bride's name twice in nine lines

- **Where:** `mehendi.html`, the note (`data-role="note"`, top 1238 px), "Henna for Janani and the women / of both
  families". It sits four lines under "Do join us for / Janani’s / Mehendi".
- **Problem:** The card already says whose Mehendi it is. The note repeats the name, and "henna" (the Mehendi is the
  henna), so its two lines read as filler on a short card. The note is the slate's event note, not one of its facts
  (names, dates, times, venues). The only thing it adds to the rest of the card is who is invited.
- **Fix:** Use one line, **"For the women of both families"** (30 characters), in italic Tiro Tamil 40 px at the same
  top. It also echoes the Mangala Snanam's "For the family, / before the muhurtham". The card drops to eight lines: move
  the whole block down 26 px to keep its ink centred on the suite's y 941. If the art director wants the slate's note
  word for word, keep it.

### W3 · could · wedding · the parentage line ends on "&"

- **Where:** `wedding.html`, the parents line (`data-role="parents"`, top 997 px): "son of Sri R. Krishnan & / Smt. K.
  Kalyani".
- **Problem:** The break leaves the ampersand hanging at the end of the first line. Two lines above, the names put it at
  the head of the second line ("Janani / & Aravind"). This is the one break on the card that a typesetter would move.
- **Fix:** `son of Sri R. Krishnan<br>&amp; Smt. K. Kalyani` (22 and 17 characters; the same two lines and the same
  height). The words are unchanged. The slate's concept sketched the other break, so this is a typesetting choice, not a
  change to a fact.

### W4 · could · wedding · the pillaiyar suzhi in the text ink

- **Where:** `wedding.html`, the invocation உ (`data-role="invocation"`, top 266 px). It is drawn in `var(--ink)`
  #f6ebd5, like the hosts line under it.
- **Problem:** culture-type §2 sets the invocation "in the accent ink". In the cream of the running text, alone at 48 px
  at the head of the column (about 17 px on a phone), the mark reads as one more character rather than as the card's
  auspicious first mark.
- **Fix:** Draw it flat in the zari, #d1aa55 (4.8:1 on arakku, the slate's figure): `style="top:266px;color:var(--zari)"`.
  Keep it flat (no foil), at the same size, in the same place, with `lang="ta"`. Only the wedding card has an invocation.

### W5 · could · wedding · the hall's locality is on two cards but not on the main one

- **Where:** `wedding.html`, the address line (`data-role="address"`, top 1554 px), "Chennai". `haldi.html` (top
  1159 px) and `reception.html` (top 1319 px) print "T. Nagar, Chennai" under the same "Thirumagal Kalyana Mandapam".
- **Problem:** Within one suite the same hall is placed in two ways, and the card most guests keep to find it gives the
  vaguer one. The slate's note asks the wedding card for "Thirumagal Kalyana Mandapam" over "Chennai" because the joined
  line would be 36 characters. Its address field is "T. Nagar, Chennai", which fits the second line (17 characters)
  without adding a line: the card stays at thirteen lines.
- **Fix:** Set the `wedding.html` address line to **"T. Nagar, Chennai"**. If the art director holds to the note's
  "Chennai", leave it: it is not wrong, only inconsistent.

## What I checked

### The words on each card (from the HTML, every `data-role`; `out/<card>.qa.json` agrees)

**Muhurtham (`wedding.html`), 13 lines, as the slate counts them:**

| role | text | set in |
|---|---|---|
| invocation | உ | Tiro Tamil 48, `lang="ta"` |
| hosts | Sri S. Venkatesan & Smt. V. Uma | Tiro Tamil italic 40 |
| invite | request the honour of your presence / at the wedding of their daughter | Tiro Tamil italic 40 |
| names | Janani / & Aravind | Bodoni Moda SemiBold 130, foil, italic ampersand |
| parents | son of Sri R. Krishnan & / Smt. K. Kalyani | Tiro Tamil italic 40 (W3) |
| date | Friday, 5 November 2027 | Bodoni Moda SemiBold 40 |
| divider | zari pair | |
| subtitle | சுப முகூர்த்தம் | Tiro Tamil 48, `lang="ta"` |
| time | Muhurtham 9.00 to 10.30 am | Tiro Tamil 40 |
| divider | zari pair | |
| venue / address | Thirumagal Kalyana Mandapam / Chennai | Tiro Tamil 40 (W5) |

**Mangala Snanam (`haldi.html`), 9 lines:** title "Mangala / Snanam" (Bodoni 130, arakku) · bride "Janani"
(Bodoni 64) · "Friday, 5 November 2027" · "At 6 in the morning" · "Thirumagal Kalyana Mandapam" · "T. Nagar, Chennai" · note
"For the family, / before the muhurtham" (italic). This is the slate's poster order (title, Janani's name, date, time,
place, "for the family") and the slate's note, word for word.

**Mehendi (`mehendi.html`), 9 lines:** invite "Do join us for" (italic) · bride "Janani’s" (Bodoni 64, U+2019) · title
"Mehendi" (Bodoni 130, zari) · "Wednesday, 3 November 2027" · "From 3.30 in the afternoon" · "The Venkatesan home" ·
"R. A. Puram, Chennai" · note "Henna for Janani and the women / of both families" (the slate's note; W2).

**Kutcheri (`sangeet.html`), 8 lines and two rules:** title "Kutcheri" (Bodoni 130, zari) · subtitle "in honour of"
(italic) · names "Janani & Aravind" (Bodoni 64) · "Wednesday, 3 November 2027" · rule · "Veena kutcheri at 6.30 pm /
Dinner to follow" · rule · "Kalaivani Hall" · "Alwarpet, Chennai". The time line is the slate's, split at " · " as its
note asks.

**Varaverpu (`reception.html`), 10 lines:** title வரவேற்பு (Tiro Tamil 130, mambazham, `lang="ta"`) · hosts "Sri S.
Venkatesan & Smt. V. Uma" · invite "request the pleasure of your company / at the reception of their daughter" (the
slate's words) · names "Janani & Aravind" (W1) · "Thursday, 4 November 2027" · "Janavasam at 5.30 pm / Varaverpu from 6.30
pm" (split as its note asks) · "Thirumagal Kalyana Mandapam" · "T. Nagar, Chennai".

Against the slate: every `date_line`, `time_line`, `venue` and `address` is there verbatim, except the wedding's address,
which the slate itself asks to print as "Chennai". The hosts are `bride_parents` and the parentage is `groom_parents`.
The Tamil initials follow the slate (the father's initial first; the wife takes her husband's initial). The English
lines that are not slate facts are the slate's concept wording (the two invitations and the parentage) and two short
lines of the designer's own ("Do join us for", "in honour of"). Both are natural Indian English. The hashtag is on no
card (see "Considered and left").

### The Tamil runs

| card, role | text | code points | slate |
|---|---|---|---|
| wedding, invocation | உ | 0B89 | identical |
| wedding, subtitle | சுப முகூர்த்தம் | 0B9A 0BC1 0BAA 0020 0BAE 0BC1 0B95 0BC2 0BB0 0BCD 0BA4 0BCD 0BA4 0BAE 0BCD | identical |
| reception, title | வரவேற்பு | 0BB5 0BB0 0BB5 0BC7 0BB1 0BCD 0BAA 0BC1 | identical |

- Each run is its own element with `lang="ta"` (QA `untagged: false`), `letter-spacing: 0` (QA `tracked: false`), in
  upright Tiro Tamil (`.tx.ta`), with line-height 1.65 (`.tx.ta`, `.tx.ta.hero`; the handbook asks 1.6–1.7 for South
  Indian scripts). Sizes: 48, 48 and 130 px. No other non-Latin character is on any card.
- Font: the five PDFs embed only TiroTamil-Regular, TiroTamil-Italic, BodoniModa11pt-SemiBold and
  BodoniModa11pt-SemiBoldItalic. No system Tamil face drew a glyph.
- Shaping (300% crops of the 48 px lines, 150% of the heading): the pulli on ர், த், ம் and ற் is present and centred;
  the மு and கூ ligature forms are right; the kombu ே is drawn before வ in வே; பு has its descending stem. There is no
  dotted circle, no broken join and no fallback glyph. On the phone render (390 px wide) the pulli dots and the ூ of
  சுப முகூர்த்தம் still read at about 17 px.

### The English

- **Order.** The wedding card follows the handbook's order exactly (invocation, hosts, invitation, names, parentage,
  date, time, venue, city). The function cards are in the poster order of brief §3.0. The Varaverpu is formal
  (heading, hosts, invitation, names, date, times, venue), as the slate asks.
- **Length.** The three longest lines are the slate's own invitation lines: "request the pleasure of your company" (36
  characters), "request the honour of your presence" (35) and "at the reception of their daughter" (34). Every other
  line is 32 characters or fewer. Lines per card: 13 (the slate's count for the wedding: "add nothing"), 9, 9, 8, 10.
- **Register.** "honour of your presence" for the religious ceremony; "pleasure of your company" for the reception. "At" for
  the Mangala Snanam, the kutcheri and the Janavasam; "From" for the Mehendi and the Varaverpu; the muhurtham as a window
  ("9.00 to 10.30 am", words rather than a dash). "Dinner to follow". No "onwards" anywhere.
- **Tone.** No cliché from culture-type §3.10, no exclamation mark, no gloss, no honorifics mixed inside a card
  (Sri/Smt. throughout).
- **Typography of the words.** The only apostrophe on the cards is ’ (U+2019) in "Janani’s"; the straight one in
  `mehendi.html` is inside an HTML comment. There are no straight quotes and no hyphenated ranges. Times use stops
  ("9.00", "3.30", "6.30", "5.30"), as Tamil Nadu writes them and as the slate gives them. Every figure is lining:
  Tiro Tamil's Latin with `lining-nums` and Bodoni Moda's dates, checked in 200% crops. There are no small caps (the
  slate has none) and no `font-variant-caps` (QA `fauxCaps: false`). The ampersands are Bodoni Moda italic in the names
  and Tiro Tamil italic in the hosts lines.

### The tradition

- **Invocation.** உ, the slate's and the deck's (`invocations[9]`, verified), once, as the first line of the wedding
  card, alone, at 48 px (inside the 44–64 px culture-type gives for a lone glyph). The function cards carry none, and
  the slate gives them none. It stands at x 300 rather than top centre: the slate holds one left edge "the Tamil
  included", and the mark is still the head of the card, above everything. On its colour, see W4.
- **Function names.** Muhurtham, Mangala Snanam, Mehendi, Kutcheri and Varaverpu are the community's own (brief
  §3.4, §3.14; culture-type §3.4, §3.9), and the slate-level culture review accepted them. Janavasam is the Tamil
  Brahmin name for the groom's eve procession.
- **Register of the family.** Sri/Smt. with Tamil initials on both sides, as S06-1 settled, matches the Janavasam and
  the veena kutcheri. The bride's parents host the Muhurtham and the Varaverpu, and the Mehendi is at their home, as
  Tamil families do. The Mangala Snanam is "for the family", at the mandapam, before the muhurtham. The groom's parents
  appear once, in the parentage.
- **Calendar and hours.** The Mehendi is on Wednesday afternoon at home in R. A. Puram, and the Kutcheri that evening
  in Alwarpet, next door. The Janavasam and Varaverpu are on Thursday evening, the eve. The Mangala Snanam is at 6 am on
  Friday, before the 9.00–10.30 muhurtham. All three days fall in valarpirai (the calendar lists 5 November as
  valarpirai; by my estimate the new moon is about 30 October) and clear of Aadi, Purattasi and Margazhi. The Tamil
  lists ignore Chaturmas.
- **Imagery and colour.** The cards carry only the korvai, the zari and the colour pairs: no deity, figure, lamp,
  gopuram or kolam. The grounds are arakku, mustard, bottle green, peacock and vadamalli, all real Kanchi colours. No
  ground is black or white. Turmeric and kumkum on the Mangala Snanam is a happy reading.

### design.json and the film

- **Headlines.** Muhurtham, Mangala Snanam, Mehendi, Kutcheri and Varaverpu, the same as the slate's `cards[].headline`,
  on WEDDING, HALDI, MEHENDI, SANGEET and RECEPTION.
- **Film order.** mehendi, sangeet, reception, haldi, wedding: the slate's, and the community's (chronological, with
  the reception on the eve). The contact sheet runs open (0–10 s), Mehendi (11–21), Kutcheri (22–32), Varaverpu
  (33–43), Mangala Snanam (44–54), Muhurtham (55–65) and close (66–73).
- **Particles.** "none" on all seven scenes, as in the slate. Nothing is thrown on a woven card with no drawn source,
  and none appears in the sheet.
- **Credits.** `[]`. There is no museum art: `assets/` holds only `korvai.css` and `korvai.js`, and the slate's
  `art_source.museum` is empty.
- **Tamil in motion** (`films/_engine/invite.js`): உ and சுப முகூர்த்தம் fade up whole (`fadeUp`), and the
  Varaverpu's heading arrives by one soft wipe across the whole line (`inkReveal`). Nothing arrives letter by letter
  (brief §6.5, rule 2). The 33 s frame shows the wipe in progress, as a line wipe does.
- **Published concept.** It has no straight quotes and no file or code references. Its pixel figures are house style
  (the pilot's concept has as many).

### Considered and left (not findings)

1. **The wedding's "& Aravind".** This is the slate's hero ("Janani" over "& Aravind", measured at 643 px), and the
   "son of …" line under it resolves the "their daughter" phrase. The Varaverpu (W1) has no such line.
2. **No hashtag on any card.** The handbook makes it the optional line, the wedding card is "add nothing", and a
   traditional Tamil Brahmin suite carries #JananiWedsAravind in the WhatsApp message. It is not missing.
3. **"Mehendi" rather than "Mehandi".** culture-type §3.5 notes that South Indian English often writes "Mehandi" and
   lets the family choose. The slate chose "Mehendi", and the slate-level review accepted it.
4. **"Kutcheri" twice** (the title and "Veena kutcheri at 6.30 pm"), and **"Varaverpu" twice** (the Tamil heading and
   the time line). Both are the slate's time lines, and both read naturally.
5. **No "Chi." / "Chi. Sow."** before the couple. Tamil Brahmin English cards often add them, but the slate sets the
   names bare and the wedding card is at its line limit. The family can add them in the app.
6. **No Nischayathartham on the eve.** The slate's time line names the Janavasam and the Varaverpu only. Adding a
   function would invent one.
7. **The Mangala Snanam and the Kutcheri carry no invitation sentence.** This is the slate's poster order and its
   concert-programme conceit, and both read clearly within the suite.
8. **The film's poster opening.** The names and the date are on screen at frame 0, and உ fades in at about 1.5 s. This
   is the engine's rule for every design (PRODUCTION, "The film reads the cards"), and the mark is still the first line
   of the card.
9. **Outside my lane, for the craft reviewer and the verifier.** `film.shimmer` is 0 where the slate's treatment T1 asks
   0.3 for the foil names; the designer records why (the engine passes the light over every title, brief §6.5 rules 5
   and 7). The film is 74 s, over the 45–65 s brief §6.3 gives a suite.

### Release conditions (not card fixes)

- **Native proof.** சுப முகூர்த்தம் is draft-native in the deck (`functions.PHERAS.ta`), உ is verified and வரவேற்பு
  is common practice. I find no error in any of them, but brief §4.4 asks a native Tamil reader to sign off every
  draft-native string before release.
- **The muhurtham's end.** As the slate-level review noted, Friday's Rahu kalam begins at about 10.25 by Chennai's
  sunrise, against the printed 10.30. The family's purohit confirms the window. The slate marks it a draft from the
  family's panchangam.
- **Canva.** Tiro Tamil's default figures are not lining, so the Canva copies will lose `lnum` (slate-verify item 11):
  record this in `canva.json` `notes`. வரவேற்பு must also arrive as one live text run (`tools/canva-textcheck.cjs`).

## Method

- Read the slate entry and section, PRODUCTION.md, STUDIO.md, culture-type.md in full, brief §3 with §4.4 and
  §6.3–6.5, the deck entries the slate cites, calendar-2027.md (Tamil Nadu) and the S06 lines of the slate-level
  reviews. Read the five cards, `assets/korvai.css`, `assets/korvai.js` (it draws art and the divider rules only, with
  no text) and `design.json`.
- Listed each card's text from the HTML and the QA files, with per-line character counts. Compared the Tamil runs
  with the slate in code points. Computed the weekdays with the JavaScript `Date` (UTC) and with Sakamoto's method.
  Scanned the visible text for straight quotes, hyphenated ranges and colon times. Listed the fonts embedded in the
  PDFs.
- Looked once at `out/sheet.png` and at the film contact sheet. Made zoomed crops in scratch:
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S06/tamil-crops.png`
  (the Tamil runs), `.../work/S06/figure-crops.png` (every time line and a date) and `.../work/S06/phone-tamil.png`
  (the Tamil on the phone render). I edited, rendered and filmed nothing in the repository.

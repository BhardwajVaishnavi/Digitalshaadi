# D16 Postmark Edition: culture-and-words review

Reviewer: culture and words, independent of the designer. 7 December 2026.

Read: `PRODUCTION.md`, `studio/STUDIO.md`, `slate.json` D16 and `SLATE.md` § D16, `research/notes/culture-type.md`
(§0, §2.7, §3.1–3.7, §3.10, §4, §5), `research/notes/copy-deck.json` (SAVE_THE_DATE, WEDDING with `universal_en`,
`sensitivities`, `date_time`), `research/brief.md` §3.0, 3.1, 3.5, 3.6, 3.8, `research/notes/calendar-2027.md`, and
the designer's `D16-design.md`.

Checked: every element with a `data-role` in `wedding.html` and `save-the-date.html` (against `out/*.qa.json`),
a code-point audit of every card line, `design.json`, `assets/postmark.js` (no text in the art; the moon's
geometry), `out/sheet.png`, zoomed crops (2×–4×) of the strip, both cancels, the Sangeet moon and the date and time
lines, a 3× crop of `wedding.phone.png`'s strip, both film contact sheets, `films/16-postmark-edition/film.json`,
and the engine's poster rule (`films/_engine/invite.js`, `textPlan`). Crops are in the scratch folder, not the
repository.

## Verdict

**Ship as it is**, as far as words and culture go. Every word on both cards is the slate's, character for
character; every weekday, the sunset time and the Sangeet moon check out; the cards carry no invocation, as a
Universal card should; nothing is invented and nothing the cards need is missing. No must and no should. Two
coulds: W1 for the central film work, W2 housekeeping.

## Currency of the renders

| file | modified (UTC, 7 Dec 2026) |
|---|---|
| `design.json` | 00:48:28 |
| `wedding.html`, `save-the-date.html` | 00:53:06 |
| `assets/postmark.js` | 00:57:35 |
| `out/` (both cards, sheets, PDFs, qa.json, check.json) | 00:57:44 – 00:57:58 |
| `films/16-postmark-edition/out/contact.png` | 00:54:00 |
| `films/16-postmark-edition-save-the-date/out/contact.png` | 00:54:12 |

The card renders are current (`check.json`: 0 problems, 0 warnings on both cards). Both contact sheets are newer
than the HTML, so the words they show are current, but older than the last `postmark.js` change (W2).

## 1. Every word on the cards

**Wedding** (strip at the top, text column ranged left at x 80):

| # | role (group) | text | slate source | check |
|---|---|---|---|---|
| – | note (3) | JAISALMER | concept: the postmark “reading JAISALMER across its centre” | ✓ |
| – | note (3) | 2028 | “and 2028 under it” | ✓ |
| – | note (3) ×4 | Mehendi · Sangeet · Wedding · Brunch | events[0].notes: “labelled with the function alone” | ✓ in date order, left to right |
| 1 | day (1) | Thursday 3 to Sunday 6 February 2028 | concept; events[0].notes | ✓ (36 characters) |
| – | divider (1) | five killer bars | concept | ✓ no text |
| 2 | title (1) | The Wedding Weekend | cards[0].headline | ✓ |
| 3 | hosts (2) | Mrs. Shalini & Mr. Rajiv Sachdev | people.bride_parents | ✓ |
| 4 | hosts (2) | and | concept | ✓ |
| 5 | hosts (2) | Mrs. Poonam & Mr. Deepak Grover | people.groom_parents | ✓ |
| 6 | invite (2) | request the honour of your presence | concept | ✓ (35 characters) |
| 7 | invite (2) | at the wedding of their children | concept | ✓ |
| 8 | names (3) | Rhea & Aman | people | ✓ |
| 9 | date (4) | Saturday, 5 February 2028 | events[0].date_line | ✓ |
| 10 | time (4) | Pheras at sunset, 6:30 pm | events[0].time_line, first half | ✓ |
| 11 | time (4) | Dinner under the stars | events[0].time_line, second half (“The time prints on two lines”) | ✓ |
| 12 | venue (4) | Sonar Dunes Camp, Jaisalmer | events[0].notes (“the card prints …”) | ✓ |

Twelve lines under the strip, as the slate counts them, plus the four labels and the cancel's two words (slate
risk 4).

**Save-the-date:**

| role (group) | text | slate source | check |
|---|---|---|---|
| note (3) | JAISALMER / 2028 | concept | ✓ |
| names (3) | Rhea & Aman | people | ✓ |
| title (2) | SAVE THE DATE | concept (“in Outfit SemiBold capitals”), typed as capitals | ✓ |
| day (4) | Saturday | date_line, split as the concept sets it | ✓ |
| date (4) | 5 February 2028 | date_line | ✓ |
| venue (4) | Jaisalmer, Rajasthan | events[1].notes | ✓ |
| note (4) | Invitation to follow | events[1].time_line and notes | ✓ |

The order is the handbook's (names, “Save the date”, the date as the hero, the city, “Invitation to follow”) and
the slate's; no time or venue, as events[1].notes asks.

Code points: every card line is plain ASCII; there is no straight quote or apostrophe anywhere in the text (none is
needed); no CSS `text-transform` or `font-variant-caps`; the only non-ASCII character in either file is the “·” in
the `<title>`.

## 2. Facts

- **Names, parents, honorifics**: as the slate gives them; one honorific system (Mrs. / Mr.); both mothers named by
  first name, never “Mr. & Mrs.” (brief §3.0). Joint hosts, the bride's parents first and the bride's name first:
  consistent. Rhea and Aman are used by no other slate design.
- **Weekdays**, computed: 3 February 2028 is a Thursday, 4 February a Friday, 5 February a Saturday, 6 February a
  Sunday. ✓
- **Time**: sunset at Sam (26.9° N, 70.5° E) on 5 February 2028 works out at about 6:32–6:33 pm IST, so “Pheras at
  sunset, 6:30 pm” is true. “at” on the ceremony; no “onwards” anywhere.
- **The date**: 5 February 2028 is a North India consensus vivah date in `calendar-2027.md` (Feb 2028: 1, 5, 6,
  11 …), clear of Kharmas (ends 14–15 January 2028). The Ramadan overlap is the slate's own risk 6.
- **Venue and address**: “Sonar Dunes Camp, Jaisalmer” on one line; Sam Road goes in the WhatsApp message (slate).
- **Hashtag** #RheaWedsAman (13 characters, CamelCase, no year, unique in the slate): a slate fact that neither card
  prints, because the slate's line lists leave it out and the wedding card is at its twelve-line limit. Not a gap.
- **Nothing invented**: no RSVP, dress code, family line, time zone or dates on the stamps; each function's day and
  time go in the WhatsApp message (slate).
- **The Sangeet moon** (fixed by the slate, risk 7): `postmark.js` draws a right semicircle plus a 4.2 px left bulge
  on a 16 px radius, 63 % lit, the lit limb on the right; my mean-phase computation gives about 64 % at 7:30 pm IST
  on 4 February 2028 (new moon about 26 January). In a 2× crop it is gibbous, not a crescent, lit toward the set
  sun. ✓

## 3. Non-Latin lines

None. `script_lines` is empty, both cards are Latin only, the page is `lang="en"`, and nothing non-Latin was added
(ground rule 2). The lang, letter-spacing, face, line-height and shaping checks do not apply.

## 4. The English

- **Order**: as the slate sets it (strip, weekend line, bars, title, hosts, request, names, date, time, venue). It
  reads as one sentence and its particulars: “Mrs. Shalini & Mr. Rajiv Sachdev and Mrs. Poonam & Mr. Deepak Grover
  request the honour of your presence at the wedding of their children, Rhea & Aman.” The weekend line above the
  title reads as the strip's caption.
- **Register**: “request the honour of your presence” is right for the Pheras, a religious ceremony (brief §3.0,
  culture-type §3.1), even at a camp.
- **Tone**: warm and plain, one invitation sentence, no exclamation marks, nothing that sounds translated. “Dinner
  under the stars” and “The Wedding Weekend” lean on destination-wedding idiom, but they are slate lines and neither
  is on culture-type §3.10's list.
- **Length**: two slate lines run past 34 characters (“Thursday 3 to Sunday 6 February 2028”, 36; “request the
  honour of your presence”, 35). They are verbatim, the designer reported them, and each sits on one line inside
  x 72–1008 (694 and 638 px wide). No change.
- **Typography of the words**: no apostrophes or quotes needed; no range set with a dash (“3 to 6”, as the slate
  writes it); lining figures in every date, time and the cancel's year (`lining-nums` on date, time, day and the
  cancel; both faces are lining by default; confirmed in crops of 2028, 6:30 and 5 February 2028); no small caps;
  SAVE THE DATE is typed capitals tracked 0.12em, inside the 0.16em Canva limit; Gloock's ampersand in the names,
  Outfit's in the host lines (the slate sets the hosts in Outfit).
- **Phone**: at phone width (390 px) every stamp label and the cancel's JAISALMER and 2028 read (3× crop of
  `wedding.phone.png`).

## 5. The tradition

- A Universal card for families of any faith: no invocation, as culture-type §5.4 and the slate (no script lines)
  have it. The sample family is Punjabi Hindu (Sachdev, Grover; “Pheras”), and a phera at sunset is the Godhuli
  hour, a traditional muhurat in Rajasthan and the North.
- Nothing drawn that this family would read wrongly: no deity, person or face; a khejri (Rajasthan's state tree,
  the shami of Dussehra), one fort bastion, ridge tents and a couched camel, all public landscape; no temple,
  chhatri or hotel; no emblem, “India”, “Postage” or face value.
- The postmark reads as a mohar, a seal set on the wedding, not as a cancellation: the ring lies over the Wedding
  stamp's picture and stops above the word “Wedding” (2× and phone crops), and the killer bars cross no word (on the
  wedding card they are the divider; on the save-the-date they run across the dunes).
- Colour: desert-dusk violet, vermilion (sindoor) frames and engraving blue; neither black- nor white-dominant
  (culture-type §5.2), and the violet reads as violet in the render, not as black.
- Function names: the slate's (Mehendi, Sangeet, Wedding, Brunch). “Mehendi” is the slate's spelling on its North
  Indian Hindu and Universal designs (S10 has it too); S04 (Punjabi Sikh) and S05 (Muslim) take “Mehndi”. A
  Punjabi family that prefers “Mehndi” can type it, because the label is live text. No change.

## 6. design.json and the film

- Headlines “The Wedding Weekend” and “Save the Date”: the slate's. Concept, region and traditions are accurate
  (the se-tenant strip, the dunes at Sam, the moon of 4 February 2028, a couched camel; no claim the cards do not
  bear out). “Cancelled” in the concept is philatelic and the concept feeds only the team's review gallery.
- Film block = the slate's: pahadi-bansuri, Bb, seed 139, fade, arch null, particles none on all four scenes,
  parallax 0, vignette 0, shimmer 0, grain 0.02. No `order` (a single: the film is the wedding card alone and the
  save-the-date has its own cut). Particles none: right for a family of any faith and for cards that draw nothing
  to shed them.
- Credits: none needed (vector art; `assets/` holds only `postmark.js`; no museum piece).
- Contact sheets: the lines arrive in reading order (weekend line, bars and title; hosts and request; the cancel's
  words, labels and names; date, time, venue), the venue by 6 s; the main film closes on the labelled strip, the
  whole cancel, the names and the date; the cut ends on the whole card. Frame 0 of both shows the cancel ring
  empty (W1).

## 7. Findings

**W1 (could). Wedding (main film) and save-the-date (its cut), frame 0, the cancel ring.** The engine's poster
holds only the names, connector and date roles (`films/_engine/invite.js`, `textPlan`), so the cancel's live words
JAISALMER and 2028 arrive at about 4 s in the main film and 2 s in the cut, and the four stamp labels at 4–5 s: the
first frame, the WhatsApp preview, shows an empty double ring over the Wedding stamp (and four unlabelled stamps).
The slate's treatment has the postmark on the card at frame 0, and its point is the city and year as live type. The
finisher cannot fix this inside the rules: the words must stay live text with role `note` (a `names` or `date`
role would mislabel them for Canva and the film's close). **Fix, in the central film work** (the slate's
engine_work, “the postmark landing once at 1 s”): show or land the ring and its two words together, never the ring
alone; either keep `#postmark` hidden until JAISALMER and 2028 arrive and land all three at 1 s, or let a design
mark its cancel's words as part of the poster. Finisher: no change; record it as central.

**W2 (could). Both films, the contact sheets.** `films/16-postmark-edition/out/contact.png` (00:54:00) and
`films/16-postmark-edition-save-the-date/out/contact.png` (00:54:12) predate the last change to
`assets/postmark.js` (00:57:35), so their art may not match the current cards (their words do: both HTML files are
00:53:06). **Fix**: after the finisher's pass, run `make-film.cjs designs/16-postmark-edition --contact-only` and
`--cut save-the-date --contact-only` again, and look at frame 0, the close and the cancel in both.

## 8. Observations passed on (not findings)

- **Craft reviewer**: on the wedding card JAISALMER (214 px) spans the Wedding stamp's 220 px of paper, so its J and
  R stand on the stamp's vermilion frame lines, 2–3 px from the perforation holes on both sides. It reads at 4× and
  at phone width, and real cancels overprint frames; whether it looks crowded is a craft call.
- **Website art**: the text-free art keeps the four stamps without labels and the ring without its words, because
  both are live text that the site cannot set. That is the price of the live-text rule; the strip still reads as
  four pictures and the ring as a blank cancel. Nothing to fix.
- **WhatsApp message** (written centrally, as `films/01-rajwada-dusk/whatsapp-message.txt` is): the cards print no
  function dates, so the message must carry Mehendi on Thursday 3 February, Sangeet on Friday 4 February, the
  wedding on Saturday 5 February (Pheras at sunset, 6:30 pm) and the farewell brunch on Sunday 6 February 2028, and
  Sonar Dunes Camp, Sam Road, Jaisalmer. The slate gives no times for the Mehendi, Sangeet or brunch: take them
  from the family, never invent them.
- **Art director, later destinations**: a Muslim couple's version needs, besides another date (slate risk 6), a
  non-figurative fourth vignette in place of the camel (the studio's rule for Muslim designs).
- **Central film work, all save-the-date cuts (D16–D20)**: the poster holds the names and the date only, so SAVE THE
  DATE arrives at 1 s and the weekday at 3 s. Letting a save-the-date's title join its poster would put the message
  in the WhatsApp thumbnail.

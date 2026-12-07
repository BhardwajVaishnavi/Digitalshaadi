# D12 Kasavu & Cross: culture-and-words review

Reviewer: culture and words (independent of the designer). Reviewed 7 December 2026 against the slate (D12 in
`slate.json` and `SLATE.md`), PRODUCTION.md “The words”, STUDIO.md, `research/notes/culture-type.md` (§2.6, §3.1,
§3.3, §3.7, §3.10, §4.3, §5, §6), `research/notes/copy-deck.json` (WEDDING `kerala_christian_en`, ENGAGEMENT,
`names.kerala_christian`, `date_time.en`), `research/brief.md` §3.0, §3.3, §3.13, §3.14, §4.4, §6.3–6.5 and
`research/notes/calendar-2027.md` (Christian windows).

Files read: `designs/12-kasavu-and-cross/wedding.html`, `engagement.html`, `design.json`, `assets/kasavu.js`,
`out/*.qa.json`, `out/check.json`; `films/12-kasavu-and-cross/film.json`, `beats.json`; `films/_engine/invite.js`
(how the title and names are revealed). Looked at: `out/sheet.png`, `out/sheet-phone.png`, the film contact sheet,
and crops in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D12/`
(the emblem at 4×, the Malayalam title at 1× and its conjuncts at 3×, the date, time and venue lines at 1.5×).

**The renders are current.** `out/` was written 00:26:22–00:26:41, after the last source change (wedding.html
00:23:14, kasavu.js 00:22:42, engagement.html 00:21:01, design.json 00:20:11); the contact sheet (00:24:31) is also
newer than every source file. `check.json`: 0 problems, 0 warnings.

## Verdict

**Ship as it is.** Every fact and the one Malayalam line are the slate’s, character for character; both weekdays
are right; the Malayalam is correctly shaped in a Malayalam face with the right `lang`, no tracking and
line-height 1.65; the wording, the invocation, the function names, the emblem and the film block suit a
Syro-Malabar Catholic family of Kottayam and Changanassery. One polish item (W1) on how the engagement card’s
single invitation sentence reads.

## Findings

| id | severity | card | where | problem | fix |
|---|---|---|---|---|---|
| W1 | could | engagement | “The Kalarickal and / Pallathussery families” (ink y 595–682, inside the sandal plate y 376–737) and “invite you to the betrothal of” (`top:789px`, ink y 800–835) | The card’s one invitation sentence is split. Its subject ends inside the sandal plate. Its verb starts 117 px lower on bare paper (55 px of plate, then 62 px of paper), the widest gap under the title. The verb then sits only 74 px above the names, so the eye groups the title with the families and the invitation line with the names. On the wedding card the same sentence holds together: 68 px from hosts to invitation, 100 px from invitation to names. The words are right; only the grouping misleads. | Move “invite you to the betrothal of” up 24 px (`top:789px` → `top:765px`) and leave everything else where it is. Its ink then sits 38 px under the plate’s edge and 98 px over “Aleena & Abin”, the wedding card’s rhythm, so the line reads as the families’ verb. Judge the clearance to the plate’s edge by eye in the render. The site `textZone` (y 40%, 768 px) still clears the plate. |

No must or should findings.

## What I checked, and what is right

### Facts (every element with a `data-role`, read from the HTML and the QA text)

Wedding card, 13 lines:

| # | role | text on the card | against the slate |
|---|---|---|---|
| 1 | invocation | With the blessings of the Lord | slate concept, verbatim |
| 2–3 | hosts | Mr. Cherian Thomas & / Mrs. Susan Cherian | `people.bride_parents`, the slate’s line break |
| 4 | hosts | Kalarickal House, Kottayam | `people.bride_parents` |
| 5–6 | invite | request the honour of your presence / at the marriage of their daughter | slate concept, verbatim |
| 7 | names | Aleena with Abin | slate concept (“with” set at 72 px inside the 120 px line: a craft choice, the words unchanged) |
| 8–9 | parents | son of Mr. George Kuruvilla & / Mrs. Leela George | `people.groom_parents`, the slate’s line break |
| 10 | parents | Pallathussery House, Changanassery | `people.groom_parents` |
| — | divider | (3 px rule) | slate craft system |
| 11 | date | Saturday, 16 October 2027 | `events[wedding].date_line` |
| 12 | time | Holy Matrimony at 11 am | `events[wedding].time_line` |
| 13 | venue | St. Ephrem’s Church, Changanassery | `events[wedding]` note: venue and town on one line; U+2019 as in the slate |

Engagement (Manasammatham) card, 10 lines:

| # | role | text on the card | against the slate |
|---|---|---|---|
| 1 | invocation | With the blessings of the Lord | slate concept |
| 2 | title | മനസ്സമ്മതം | `script_lines[0]`, identical code points (below) |
| 3–4 | hosts | The Kalarickal and / Pallathussery families | slate concept, verbatim |
| 5 | invite | invite you to the betrothal of | slate concept, verbatim |
| 6 | names | Aleena & Abin | slate concept |
| — | divider | (3 px rule) | slate craft system |
| 7 | date | Saturday, 11 September 2027 | `events[engagement].date_line` |
| 8–9 | time | Holy Qurbana at 10.30 am / Manasammatham to follow | `events[engagement].time_line`, stacked on two lines as the slate asks |
| 10 | venue | Infant Jesus Church, Thiruvathukkal | slate concept (venue plus town) |

- Compared programmatically against `slate.json`: the bride’s and groom’s parents with their house names, both
  date lines, both time lines and both venues match exactly. Nothing is invented and nothing the cards need is
  missing.
- **Weekdays, computed:** 16 October 2027 and 11 September 2027 are both Saturdays (231 and 196 days after the
  known Saturday 27 February 2027, both multiples of 7; `Intl` agrees).
- **Calendar:** both dates are clear of Syro-Malabar Great Lent (8 Feb – 27 Mar 2027) and Advent (from 28 Nov
  2027). The betrothal falls after the Ettu Nombu fast (1–8 September). The banns Sundays (12, 19 and 26
  September) all come before the wedding.
- **Parishes:** the betrothal is in the bride’s parish (Infant Jesus Church, Thiruvathukkal, Kottayam; bride’s
  house in Kottayam). The wedding is in the groom’s parish (St. Ephrem’s, Changanassery; groom’s house in
  Changanassery). This is consistent, and it is the Eastern Catholic norm of marrying in the groom’s parish.
- **Hashtag:** #AleenaWedsAbin is on neither card. The slate’s line lists for both cards leave it out, and the
  handbook makes it optional, so this is correct. The lunch line goes in the WhatsApp message, as the slate says.
- **Length:** the longest lines are “request the honour of your presence” and “Infant Jesus Church,
  Thiruvathukkal”, at 35 characters (about 34). The wedding card has 13 lines against the handbook’s “about
  twelve”. That is the slate’s count (its risk 5): the hosts and the groom’s parents cannot join onto one line
  each under the 34-character limit, and no house name may be dropped. Accepted.

### The Malayalam line (engagement title)

- Code points, slate and card: `0d2e 0d28 0d38 0d4d 0d38 0d2e 0d4d 0d2e 0d24 0d02` (മ ന സ ് സ മ ് മ ത ം).
  They are identical, already NFC, and contain no ZWJ or ZWNJ (the word has no chillu, so none is needed). This
  matches culture-type §2.6 and copy-deck.
- `lang="ml"` on its own element (the page is `lang="en"`); `letter-spacing:0`; Noto Serif Malayalam 500, a face
  designed for the script; line-height 1.65 (handbook 1.6–1.7); 120 px; deep gold #8e6a2e. The palette note
  allows that colour for one display word of 48 px or more, and its contrast is 3.4:1 on sandal.
- **Shaping at 3×:** സ്സ is the stacked conjunct (sa with a subjoined sa); മ്മ is the traditional mma ligature;
  the anusvara ം sits on the line. No dotted circle, no visible chandrakkala, no fallback glyphs.
- **Film:** the engine reveals the `title` role with `inkReveal`, a soft wipe over the already-shaped word image,
  so shaping cannot break. The wipe runs left to right, the right direction for Malayalam. The engine’s light pass
  runs only when `shimmer` is above 0, and this design’s is 0. The contact sheet shows the whole word from 11 s.

### The English

- **Order:** the wedding card follows the handbook and brief §3.13: cross and blessing → hosts with house →
  invitation → names → groom’s parents with house → date → time → church. The engagement card puts the
  Malayalam title before the families, as the slate orders it: the title reads as a heading, and one sentence
  follows.
- **Register:** “request the honour of your presence” for the church wedding. The engagement’s “invite you to
  the betrothal of” is the slate’s line and copy-deck’s engagement pattern. It is natural for a family-hosted
  betrothal (Kerala cards commonly say “cordially invite you to the betrothal of”).
- **Time words:** “at” for both ceremonies; “to follow” for the Manasammatham after the Qurbana; no “onwards”.
  “10.30” uses the Kerala point (culture-type §4.3, copy-deck `date_time.en.range`).
- **Tone and clichés:** no cliché from §3.10, no exclamation marks, nothing that sounds translated, no English
  gloss in brackets. “Betrothal” and “Manasammatham to follow” carry the meaning for guests who do not read
  Malayalam.
- **Agreement and honorifics:** “Mr. … & Mrs. … request”, “The … families invite”; Mr./Mrs. throughout, one
  honorific system, father first on both pairs, following copy-deck’s Kerala Christian sample.
- **Spelling:** honour, betrothal, Matrimony, Qurbana, Manasammatham, Kalarickal, Pallathussery, Changanassery,
  Ephrem, Thiruvathukkal, Kuruvilla are all as the slate gives them.
- **Typography of the words:** a real apostrophe in St. Ephrem’s (U+2019), no straight quotes anywhere in the
  text (the only straight quotes in the files are attribute quotes), and no ranges, so no en dash is needed.
  The dates and times have `lining-nums`, and at 1.5× Forum’s figures are lining, with a flagged “1”, so “11”
  and “16” read cleanly. No small caps are used, so none are faked. Forum’s “&” is used in the parents’ lines and
  Cormorant Upright’s in “Aleena & Abin”. Every line is 40 px or more, so it survives the film and Canva. No line
  is tracked.

### The tradition

- **Invocation:** “With the blessings of the Lord” appears once, at the top of each card, under a drawn cross
  (never †), with the `invocation` role and group 1. This is culture-type §2.6 and brief §3.13.
- **Emblem at 4×:** it reads as the Nasrani (Mar Thoma) cross: trefoil budded ends on the three upper arms, the
  stem rising from a five-petal lotus. It has no rays, glow, dove, lilies, bells or rings, and no deity, person or
  face. The slate’s risk 2, offering a plain Latin cross as the family’s option, stays for production.
- **Colours and motifs:** white and off-white with one flat gold is right for a Kerala Christian wedding
  (culture-type §5.2). The kasavu is a plain band with no motifs, and the sandal plate is neutral. Nothing would
  be read as mourning or as another community’s symbol.
- **Function names:** Holy Matrimony, Holy Qurbana and Manasammatham (മനസ്സമ്മതം), the community’s own terms
  (brief §3.13–3.14).
- **No other non-Latin text**, and the wedding card is English only, as the slate sets it.

### design.json and the film

- **Headlines:** WEDDING “Holy Matrimony”, ENGAGEMENT “Manasammatham”, as in the slate’s `cards`.
- **Film order:** no `order` key, so the engine runs open → engagement → wedding → close (`film.json`
  timeline). This is the community’s order: the Manasammatham precedes the wedding by five weeks, and
  `reception_before_wedding` is false. Frame 0 is the wedding poster with “Aleena with Abin” and “Saturday,
  16 October 2027”; the close holds the names and the date.
- **Particles:** “none” on open, engagement, wedding and close. This is right for a church betrothal and
  wedding (“jasmine or none at a church wedding”), and the slate gives the same.
- **Other film keys:** `preset` bilawal-chimes, `tonic` D, `seed` 127, `transition` fade, `parallax` 0,
  `vignette` 0, `shimmer` 0, `grain` 0.015, all as in the slate.
- **Credits:** `[]`. This is correct: `art_source.museum` is empty and `assets/` holds only `kasavu.js`, which
  draws no text.
- `fonts`, `palette`, `style` (MINIMAL), `traditions` (CHRISTIAN) and `region` match the slate.

## For the art director (slate-level, not findings)

- Slate risks 7 and 8 stand as written: confirm with the family which parish holds which rite. Orthodox, Jacobite
  and Marthoma families need their own betrothal word and parish names.
- The sample betrothal date, 11 September, is the 9/11 anniversary. Some US-diaspora guests notice it, and the
  slate names the US diaspora as an audience. It is a sample date the family replaces, so the cards are fine.
  If a neutral sample is wanted in marketing, Saturday 18 September 2027 is also clear of the fast and still
  leaves three banns Sundays (19 and 26 September, 3 October) before 16 October.

## Outside my lane (for the craft reviewer, not findings)

- The film runs 43 s (12 bars at the preset’s 72 bpm, plus the tail). Brief §6.3 targets 25–35 s for a single
  with an engagement card. `make-film.cjs` accepts a `bars` override in the film block (for example
  `"bars": {"open": 2, "wedding": 3}`). Whether that leaves enough time for the text to arrive and be read is a
  film-timing judgement.
- The engine gives the ink reveal to names and card titles in every scene: the engagement title, both names
  lines and the close. Brief §6.5 rule 7 asks for one special name treatment per film. This is engine-wide
  behaviour, a central matter, not this design’s.

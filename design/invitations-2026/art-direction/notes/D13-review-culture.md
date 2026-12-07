# D13 Paithani Shot Silk: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). 6 December 2026.
Scope: every word on `wedding.html` (Shubhvivah) and `engagement.html` (Sakharpuda), the five Devanagari runs, the
tradition (Marathi Hindu, Pune), and `design.json` (headlines, the film block's order and particles, credits).
Checked against `slate.json` id D13 and `SLATE.md` § D13 (facts and `script_lines` verbatim), PRODUCTION.md ("The words"),
`research/notes/culture-type.md` (§2.2, §3.1, §3.3, §3.7, §3.10, §4.3, §5, §6), `research/notes/copy-deck.json`
(`invocations[6]`, `functions.WEDDING.mr`, `functions.ENGAGEMENT`, `names.marathi`, `date_time.mr`),
`research/brief.md` §3 (3.0, 3.3, 3.8, 3.14), `research/notes/calendar-2027.md` (Maharashtra) and the slate-level
culture review (`slate-review-culture-part1.md`, which found nothing on D13).

Renders: `out/wedding.*` (00:16:53–55) and `out/engagement.*` (00:16:57–59) are newer than `wedding.html` (00:10:24),
`engagement.html` (00:16:45) and `assets/paithani.js` (00:15:35); the film contact sheet (00:17:17) is newer than both
cards and `design.json` (00:07:45). All times 7 December UTC. I judged the current renders.

## Verdict

**Ship as it is.** Every fact on both cards is the slate's, character for character; both weekdays are right and both
dates are Marathi consensus muhurt dates; all five Devanagari runs match the slate's `script_lines` code point for code
point, carry `lang="mr"`, are set untracked in Tiro Devanagari Marathi at line-height 1.55, and shape correctly at
300 %. The English is the slate's own wording, natural and short, with "at" on both ceremony times, no "onwards", no
cliché, no exclamation mark, lining figures and real italics. The invocation is the Marathi one, once, at the top of
each card; nothing figurative but the Paithani's own woven peacocks; the functions carry the community's own names and
come in its order in the film. One optional fix (W1) is in `design.json`'s concept text, not on a card.

## Findings

### W1 · could · design.json (not a card) · `concept`, the bangdi mor sentence

- **Where:** `design.json` → `concept`: "the bangdi mor (the peacock in a bangle, every one facing right, as a Paithani
  never mirrors it)".
- **Problem:** it states as a fact of the craft something the research does not support. The slate and brief AD21 keep
  this design's peacocks one way because mirroring is a template tell (slate risk 3); neither says a Paithani never
  mirrors a bird, and paired birds (the tota-maina) are a known Paithani motif. The concept goes to the client in the
  gallery (`tools/make-gallery.cjs` reads `meta.concept`), so an absolute about a living craft should not be in it.
- **Fix:** replace the parenthesis with "(the peacock in a bangle, every one facing right: one naksha repeated, never
  mirrored)". Nothing else in the concept changes.

No must and no should.

## What I checked

### The words on each card (from the HTML, every `data-role`; `out/<card>.qa.json` agrees)

**Wedding** (11 lines; the slate's "twelve lines" lists the same eleven, and every one is on the card, in its order):

| # | role (group) | text | set in | check |
|---|---|---|---|---|
| 1 | invocation (1) | ॥ श्री गणेश प्रसन्न ॥ | Tiro Devanagari Marathi 44 / 1.55, `lang="mr"` | = `script_lines[0]`, 21 code points identical |
| 2 | title (1) | शुभविवाह | TDM 80 / 1.55, zari, `lang="mr"` | = `script_lines[1]`, 8 code points identical |
| 3 | hosts (2) | Sau. Vaishali & Shri. Sunil Joshi | TDM italic 40 | = `people.bride_parents` |
| 4 | invite (2) | request the honour of your presence | TDM italic 40 | slate's words; 35 characters, accepted |
| 5 | invite (2) | at the wedding of their daughter | TDM italic 40 | slate's words |
| 6 | names (3) | Ketaki & Omkar | Yeseva One 104 | slate; one line |
| 7 | parents (3) | son of Sau. Manisha & | TDM italic 40 | = `people.groom_parents`, the slate's break |
| 8 | parents (3) | Shri. Shrikant Patwardhan | TDM italic 40 | |
| 9 | date (4) | Saturday, 22 May 2027 | TDM 44, `lnum` | 22 May 2027 is a Saturday (computed) |
| 10 | time (5) | Shubhmuhurt at 11:35 am | TDM 44, `lnum` | = `time_line`; arrives last, as the slate asks |
| 11 | venue (4) | Shubhada Mangal Karyalaya, Pune | TDM 40 | the slate's one-line form; Erandwane and lunch go in the message |

**Sakharpuda** (9 lines):

| # | role (group) | text | set in | check |
|---|---|---|---|---|
| 1 | invocation (1) | ॥ श्री गणेश प्रसन्न ॥ | TDM 44 / 1.55, `lang="mr"` | = `script_lines[4]`, identical |
| 2 | hosts (2) | The Joshi and Patwardhan families | TDM italic 40 | slate's words |
| 3 | invite (2) | invite you to the Sakharpuda of | TDM italic 40; "Sakharpuda" roman, zari | slate's words; the community's own name, no English gloss (culture-type §3.10) |
| 4 | bride (3) | चि. सौ. कां. | TDM 44 / 1.55, `lang="mr"`, centred over "Ketaki" | = `script_lines[2]`: 091a 093f 002e 0020 0938 094c 002e 0020 0915 093e 0902 002e |
| 4 | groom (3) | चि. | TDM 44 / 1.55, `lang="mr"`, centred over "Omkar" | = `script_lines[3]`: 091a 093f 002e |
| 5 | names (3) | Ketaki & Omkar | Yeseva One 104 | slate |
| 6 | date (4) | Sunday, 14 March 2027 | TDM 44, `lnum` | 14 March 2027 is a Sunday (computed) |
| 7 | time (4) | At 11 am · Lunch to follow | TDM 40, `lnum` | = `time_line`; U+00B7 middle dot |
| 8 | venue (4) | Swanand Mangal Karyalaya | TDM 40 | = `events[1].venue` |
| 9 | address (4) | Karve Road, Pune | TDM 40 | = `events[1].address`; the city keeps the card standing alone |

### Facts
- Names, both parents' lines and the honorifics are exactly the slate's (Sau. and Shri. with their full stops, mother
  first, as in `copy-deck.json` `names.marathi`); one honorific system on each card. Nothing invented, nothing missing
  the cards need. No hashtag on either card: the slate's own line list for the wedding card leaves `#KetakiWedsOmkar`
  out, the handbook makes it optional, and Marathi lagna patrikas rarely print one. No change.
- Dates: both on the Marathi consensus lists (`calendar-2027.md`: 14 Mar 2027 Sun, 22 May 2027 Sat), before Simhastha
  closes the Marathi lists on 26 June 2027; Marathi lists ignore Kharmas and Holashtak, so 14 March (the eve of Meen
  Kharmas) is right for this family. 11:35 am is clear of Saturday's Rahu kaal (9:00–10:30), as the slate review noted.
- "the wedding of their daughter / Ketaki & Omkar / son of …" parses as the wedding of [their daughter Ketaki] and
  [Omkar, son of …]: the slate's wording, grammatical, no change.

### The Devanagari
- All five runs identical to the slate by code point (printed and compared in a script; double danda U+0965 with
  spaces inside; U+002E full stops in the honorifics, as Marathi abbreviations take; anusvara U+0902 in कां).
- Each on its own element with `lang="mr"` (the page is `lang="en"`); Tiro Devanagari Marathi, a face made for the
  script and for Marathi; line-height 1.55; no `letter-spacing` anywhere (QA `tracked: false`).
- The closing danda is pulled in by a −0.16 em margin on प्रसन्न: a margin on a whole word, not tracking, so shaping is
  untouched; Canva will drop the margin and show the font's own gap, which is harmless.
- Shaping at 300 % (`work/D13/deva-300.png`): the Marathi श in गणेश and शुभविवाह (risk 4), the श्र ligature in श्री, the
  ra-phala in प्र, the न्न conjunct, the u-matra under शु, the i-matra of वि and चि, the au-matra of सौ, the anusvara on
  कां, true dandas from the same font. No dotted circle, no fallback glyph, no colon for a visarga (none is needed).

### The English
- Order: invocation → Marathi headline → hosts → invitation → names → parentage → date → muhurt → venue (wedding);
  invocation → families → invitation with the function → honorifics and names → date → time → venue → city
  (Sakharpuda). Both follow the slate and the handbook.
- Tone and length: the slate's lines, warm and plain; no cliché, no exclamation mark, nothing translated; the longest
  line is 35 characters; 11 and 9 lines.
- "at" on both ceremonies ("Shubhmuhurt at 11:35 am", "At 11 am"); "onwards" nowhere; "request the honour of your
  presence" for the religious ceremony (culture-type §3.1).
- Typography of the words (`work/D13/latin-200.png`): lining figures in every date and time (`lining-nums`; the Tiro
  Latin figures are old-style by default and render lining here); Tiro's real italic and its italic ampersand in the
  hosts and parentage, Yeseva One's roman ampersand in the names; the middle dot spaced; no apostrophe, quote or range
  on either card; no small caps and no `font-variant-caps`.

### The tradition
- ॥ श्री गणेश प्रसन्न ॥ once, at the top of each card, in its own face; no kuldevata line (slate risk 6).
- No deity, person or face: Ganesha is invoked in text only. The woven bangdi mor is the Paithani's own motif and
  right on a Hindu card; the bangle, the asawali creeper and the narali (coconut) edge are all auspicious Marathi
  wedding vocabulary. Hirva green is the colour of the bride's green bangles and a married woman's saubhagya; purple
  and rani are fine for the Sakharpuda sari; no black or white ground.
- The community's own names: शुभविवाह / Shubhvivah, Sakharpuda; चि. सौ. कां. and चि. (culture-type §3.1).
- The invocation is cream, not the "accent ink" of culture-type §2: the slate gives zari one job in the type (a display
  word, here शुभविवाह and "Sakharpuda"), and a Marathi reader will not miss it. No change.

### design.json and the film
- Headlines: WEDDING "Shubhvivah", ENGAGEMENT "Sakharpuda", as the slate.
- Order: no `order` key, so the engine's single-with-engagement order; `films/13-paithani-shot-silk/film.json` runs
  open → engagement → wedding → close, the Sakharpuda before the wedding, as in life.
- Particles: `none` on all four scenes (the slate); nothing a Marathi family would not throw.
- Credits: none, and none needed (no museum art).
- Devanagari inside the concept text matches the slate by code point; no straight quotes.
- Contact sheet (`work/D13/contact-1440.png`): frame 0 is the wedding poster (names and date); the invocation and
  शुभविवाह arrive first; Devanagari arrives by line; the honorifics arrive just before the names (in reading order);
  the close holds the names and the date.

## Outside my remit (for the craft reviewer and the finisher; not findings)

- The film runs 39.9 s (open 3 + engagement 3 + wedding 4 + close 2 bars at 78 bpm) against brief §6.3's 25–35 s for a
  single with an engagement card; `make-film.cjs` did not warn. The engine computes the bars; `film.bars` in
  `design.json` can override them if the craft reviewer wants it shorter.
- The honorifics carry the slate's roles `bride` and `groom`, which the film engine treats as name roles
  (`NAME_ROLES` in `films/_engine/invite.js`), so they take the names' ink reveal. They read as one unit with the
  names; no change asked.

Evidence (scratch, not in the repository): `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D13/deva-300.png`
(every Devanagari run at 300 %), `latin-200.png` (hosts, parentage, dates, times, venue, the Sakharpuda line at 200 %),
`contact-1440.png` (the contact sheet, downscaled), `crops.cjs` (the crop helper).

# D18 Godhuli Bela: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). Run of 6 December 2026; the clock times
below are the machine's (UTC, 7 December 01:xx).

Scope: every element with a `data-role` on `wedding.html` and `save-the-date.html`; the tradition (Marwari and
Rajasthani Vaishnav Hindu, a Bikaner family); `design.json` (concept, headlines, film block, credits); both film
contact sheets and the film's Devanagari text sprites.

Checked against: `slate.json` D18 and `SLATE.md` §D18; PRODUCTION.md "The words"; `culture-type.md` (§0, §2.1, §3.1,
§3.2, §3.7, §3.10, §4.1, §4.3, §5, §6); `copy-deck.json` (`invocations[0]`, `functions.WEDDING.en` and
`.hi.headline`, `functions.SAVE_THE_DATE.en` and `.hi` with its alternatives, `names.marwari`, `sensitivities`);
`brief.md` §3.0, §3.1, §3.8, §3.14 and §6.4; `calendar-2027.md`; `research/museum/catalog.json` (met:65576). I read
the slate's culture and verify notes for D18 (`slate-review-culture-part2.md` D18-1 to D18-3 and its verdict on
risk 3, `slate-verify.md`) so as not to reopen what they settled, and the designer's `D18-design.md`. Only after my
own pass did I read `D18-review-craft.md`, for its items that touch the words (see "For the finisher").

Renders: `out/*.png` (01:09:23–01:09:32) and `out/check.json` (01:09, 0 problems, 6 overlap warnings) are newer than
both HTML files (save-the-date 00:58:47, wedding 00:59:44), `assets/godhuli.js` (01:02:29), both crops (00:45:11,
00:58:01) and `design.json` (01:06:37), so I judged current renders. The contact sheets (main 01:02:59, save-the-date
cut 01:04:50) are newer than the HTML, the script and the crops. `design.json` changed after them, but its film block
matches the `film.json` style blocks the engine wrote (01:02:54, 01:04:47) value for value (the engine's `arch:
"pointed"` is its default for a null arch and unused by `fade`), so their words are current too.

## Verdict

**Ship as it is** (culture and words). There are no musts and no shoulds, and one could (W1), in the gallery text of
`design.json`, not on the cards.

- **Facts.** Every fact matches the slate character for character: the names, both parent lines with their
  honorifics, the date with its weekday, the pheras time and the meal line, the venue and road, the city, and both
  headlines in `design.json`. Nothing is invented. Nothing the cards need is missing: the hashtag is the handbook's
  optional line, and the slate's twelve-line wedding card and seven-line save-the-date leave it out.
- **The weekday.** 23 May 2027 is a Sunday: `Date`/`Intl` en-IN says so, and by hand 1 January 2027 is a Friday and
  23 May is day 143, 142 days (20 weeks and 2 days) later. Both cards say Sunday.
- **The Devanagari.**
  - Identity: ॥ श्री गणेशाय नमः ॥, शुभ विवाह and शुभ विवाह की तिथि are identical to `script_lines` (and to their
    `copy-deck.json` sources), code point by code point (listed under "Line by line"). No ZWJ, ZWNJ or NBSP; the
    visarga is U+0903 and the dandas U+0965 with spaces inside them.
  - Setting: `lang="sa"` on the invocation and `lang="hi"` on both headings, as the slate gives them; Vesper Libre, a
    face drawn for Devanagari and Latin; letter-spacing 0; line-height 1.55 (68 px at 44, 136 px at 88).
  - Fonts as drawn: Chromium (`CSS.getPlatformFontsForNode`, read-only, in a render slot) reports every glyph on
    both cards from the web fonts (Vesper Libre, Vesper Libre Medium, Gilda Display), none from a system font, and
    no console errors. Google Fonts serves Vesper Libre with its own Devanagari subset (U+0900–097F) at 400 and 500.
  - Shaping, checked at 3× and 2×: श्री forms its conjunct, the e-matra sits over ण in गणेशाय, नमः ends in the real
    two-dot visarga (not a colon), ॥ comes from the same face, ि stands before व, त and थ, ु hangs under श, की is
    whole, and the headline bar is unbroken. There are no dotted circles. On the phone render the invocation (about
    16 px there) still shows the visarga as two dots.
  - The film's own sprites (`T0-invocation.png`, `T1-title.png`, and the cut's `T0-title.png`) are shaped the same.
- **The English.** Warm, short and natural, with no clichés, no exclamation marks and nothing that sounds translated.
  - The order is the handbook's: invocation, the Hindi heading, hosts, the request, the couple, the groom's parents,
    date, time, venue and city. The save-the-date follows brief §3.1: heading, names, date, city, "Invitation to
    follow".
  - The register is right: "request the honour of your presence" for the pheras (brief §3.0), "Pheras at godhuli,
    7:15 pm" takes "at", and the meal is "Dinner to follow", with no "onwards" anywhere.
  - One honorific system (Smt. and Shri), both parents named by first name with the mother first, as in the brief's
    form; the hosting family's child comes first.
  - Length: twelve lines on the wedding card (the limit) and seven on the save-the-date; the longest line is the
    36-character parents line (the slate's, inside "about 34", as `slate-verify.md` found), then the 35-character
    request line.
  - Typography of the words: no apostrophes, quotes or ranges on either card; `lining-nums` is set on every line
    and Vesper Libre's one figure set reads unambiguously ("23", "2027", "7:15"); no small caps and no
    `font-variant-caps`; the ampersands are the faces' own.
- **The tradition.** The Ganesh invocation is used once, top centre, in the gold accent and its own script; the
  save-the-date carries none (brief §3.1, the slate). No deity, person or face appears: the herd crop holds only
  cows, calves and star-flowers, and the vine crop only the floral band (checked at 1:1 on the card and on the
  whole painting with both crop boxes drawn: the herders stand at the far left and right of the cow field, and the
  sun face and the celestial figures are in the sky band, outside both crops). Cows coming home at godhuli are
  auspicious and are the muhurat's own image; brief §3.8 names "pichwai elements without deities" as an open lane
  for Marwari cards. The ground is pichhwai indigo #1f2a44 (the slate review's D18-1 fix), which reads as blue, not
  black; brief §3.8 allows pichwai navy for modern Marwari and Gujarati families. The function words are the
  community's own: Pheras, शुभ विवाह, godhuli.
- **design.json and the film.** The headlines are the slate's ("Shubh Vivah", "Save the Date"). The film block sets
  no `order` (a single: the wedding alone), particles `none` on every scene (nothing is drawn that would shed petals,
  and nothing is thrown that the family would not throw), `fade`, parallax 0 (a textile), vignette 0, shimmer 0.
  Both crops are credited, and every field matches `catalog.json` met:65576 (title, accession 2003.177, date,
  "India, Deccan, Aurangabad (?)", medium, `isPublicDomain: true`, URL, credit line). The main contact sheet opens
  on the names and date, brings the invocation and heading at 1 s, the hosts and request at 2 s, the parents at
  3 s and the details by 5 s; the save-the-date cut opens on the names and "23 May 2027" and completes by 3 s. Every
  word in both films is the cards'.

## Finding

### W1 · could · design.json · `concept`, sentences 1–2 (the gallery's lead)

- **Where.** `design.json` → `concept`. `tools/make-gallery.cjs` passes it to `tools/gallery.html`, which prints its
  first two sentences as the design's lead and folds the rest under "The full concept".
- **Problem.**
  - Sentence 1 says the card has "twelve quiet lines that end on the pheras time at godhuli". They do not: the
    pheras time is lines 9–10, and the twelve lines end on "Ratan Bagh Haveli, Jaipur Road" and "Bikaner,
    Rajasthan".
  - The lead carries the studio's internal codes: "(cd-b-12; brief AD12)", "P9:", "A11:", "(P10)", "(P2)". D18's is
    the only one of the twenty gallery leads that does (D16 and D17 keep theirs inside the folded full concept; the
    other seventeen concepts carry none), so the client reads a checklist reference in the first lines of this entry.
- **Fix.** Replace the first two sentences of `concept` with:

  > Godhuli bela, the cow-dust hour at dusk, is the evening muhurat many Marwari and Rajasthani Vaishnav families take
  > for the pheras, and the card is that hour: a herd of gold-leaf and silver cows walking home across a deep
  > pichhwai-indigo ground, cropped from a real late-eighteenth-century pichhwai painted for the festival of cows (The
  > Metropolitan Museum of Art, 2003.177, CC0; India, Deccan, Aurangabad (?)), under the painting’s own vine border
  > and twelve quiet lines that give the pheras time at godhuli. The principles, not copies: museum art used
  > faithfully (shown below its native size, one measured levels move, extended only with ground sampled beside each
  > cut), no figures (every figure in the painting, herders included, stays outside both crops, checked at 100%), the
  > gold is the painting’s own leaf and never foil, and the empty indigo ground carries the evening.

  The rest of the concept stays as it is. "Every figure in the painting, herders included" is the slate's own wording
  (`art_source`); it replaces "every herder and gopi", which assumes the standing figures' sex.

## Line by line

Wedding (`wedding.html`):

| # | role (group) | on the card | source in the slate | check |
|---|---|---|---|---|
| 1 | invocation (1) | ॥ श्री गणेशाय नमः ॥ | `script_lines[0]` | identical: 0965 0020 0936 094D 0930 0940 0020 0917 0923 0947 0936 093E 092F 0020 0928 092E 0903 0020 0965; `lang="sa"`; Vesper Libre 400, 44 px, gold |
| 2 | title (1) | शुभ विवाह | `script_lines[1]` | identical: 0936 0941 092D 0020 0935 093F 0935 093E 0939; `lang="hi"`; Vesper Libre 500, 88 px |
| 3 | hosts (2) | Smt. Sarita & Shri Pawan Rathi | `people.bride_parents` | verbatim |
| 4–5 | invite (2) | request the honour of your presence / at the wedding of their daughter | the concept's line list | verbatim; ceremony register |
| 6 | names (3) | Megha & Ankit | the concept; `people` | verbatim; Gilda Display 120 px |
| 7 | parents (3) | son of Smt. Manju & Shri Suresh Daga | `people.groom_parents` | verbatim |
| 8 | date (4) | Sunday, 23 May 2027 | `events[0].date_line` | verbatim; Sunday is right |
| 9–10 | time (4) | Pheras at godhuli, 7:15 pm / Dinner to follow | `events[0].time_line` | verbatim; the "·" becomes the line break its note asks for |
| 11 | venue (4) | Ratan Bagh Haveli, Jaipur Road | the concept (`venue` plus the road from `address`) | verbatim |
| 12 | address (4) | Bikaner, Rajasthan | the concept (`address`) | verbatim |
| – | divider (4) | the 360 × 3 px gold rule, no text | the concept | – |

Save-the-date (`save-the-date.html`):

| # | role (group) | on the card | source in the slate | check |
|---|---|---|---|---|
| 1 | title (1) | शुभ विवाह की तिथि | `script_lines[2]` | identical: 0936 0941 092D 0020 0935 093F 0935 093E 0939 0020 0915 0940 0020 0924 093F 0925 093F; `lang="hi"`; Vesper Libre 500, 88 px |
| 2 | subtitle (1) | Save the Date | `cards[1].headline`; `events[1].notes` | verbatim |
| 3 | names (3) | Megha & Ankit | the concept | verbatim |
| 4 | day (4) | Sunday | `events[1].date_line`, split as the concept sets it | Sunday is right |
| 5 | date (4) | 23 May 2027 | `events[1].date_line` | verbatim |
| 6 | venue (4) | Bikaner, Rajasthan | `events[1].venue` and `.address` | verbatim |
| 7 | note (4) | Invitation to follow | `events[1].time_line` | verbatim |

The closing ॥ of the invocation sits in `<span class="dd">` with `margin-left: -6px`, the designer's optical
correction for the visarga's open side. The text and its code points are unchanged (the span holds U+0020 U+0965),
the adjustment sits between words rather than inside one, so no shaping or headline bar is touched, and Canva, the
app and the website set their own text. Passed.

## The open questions handed to this review: judged

The designer's handover asks five things of the culture review (the craft review adds the provenance question).

1. **Cutting a temple hanging: acceptable, no change.**
   - met:65576 is a CC0 museum painting, not a cloth in worship, and the card shows only cows, calves, star-flowers
     and the floral border: no Shrinathji, no deity, no figure and no sacred mark.
   - Cows walking home at godhuli are the Gopashtami picture and the muhurat's own image. Pichhwai cows are an
     established motif on Marwari, Gujarati and Pushtimarg cards and wedding décor, and brief §3.8 lists "pichwai
     elements without deities" as an open lane for Marwari cards.
   - This agrees with the slate review's verdict on risk 3.
2. **The Deccan provenance for a Rajasthani family: no issue, no change.** The card prints no provenance. The credits,
   the concept and the comments in `godhuli.js` use the Met's attribution exactly; nothing calls the painting
   Nathdwara or Rajasthani work ("Nathdwara" appears only in `region`, the community's region, from the slate). A
   family sees a pichhwai's cows, a Pushtimarg idiom shared across Rajasthan, Gujarat and the Deccan.
3. **Jyeshtha: keep the date.** 23 May 2027 is a North consensus vivah date (`calendar-2027.md`). The custom of not
   marrying a first-born in Jyeshtha (purnimanta reckoning, about 21 May to 19 June 2027) turns on the couple's birth
   order, which a fictional sample does not state; every family's card carries its own date from its pandit, and
   slate risk (7) records the question.
4. **The 7:15 pm godhuli time: right, no change.** Sunset at Bikaner (28.02° N, 73.31° E) on 23 May 2027 is 7:23 pm
   IST (NOAA algorithm, zenith 90.833°), so 7:15 pm falls eight minutes before it, inside the cow-dust hour. The
   published lagna for the date is in the morning (Mula); the slate's event note already says that godhuli is the
   evening lagna Marwari families take on a vivah date and that the family's pandit confirms the time.
5. **The invocation: keep ॥ श्री गणेशाय नमः ॥.** It is the Marwari default (the slate review says the same): a Marwari
   wedding opens with Vinayak sthapana, and in Rajasthan the first card traditionally goes to Ganesh ji, often to
   Trinetra Ganesh at Ranthambore. A Pushtimarg family that wants ॥ श्री कृष्णः शरणं मम ॥ puts it in the app's
   invocation slot instead, never beside the Ganesh line (one invocation only); its visarga (कृष्णः) must be U+0903
   like this one.

## For the finisher: craft findings that touch the words

- **C3 (the date at 56 px; the time lines and the invocation from 44 to 40 px).**
  - The date: no objection. Keep the line exactly "Sunday, 23 May 2027", in Vesper Libre or in the Gilda Display
    alternative, with lining figures.
  - The invocation at 40 px: acceptable from the culture side. Brief §6.4 sets its 44 px floor only for a date, time
    or venue in an Indian script; an invocation falls, on my reading, under its "other details" (30 px), and
    `culture-type.md` §2 puts a one-line invocation at 28–36 px. Keep `lang="sa"`, letter-spacing 0, line-height 1.55 (62 px at 40) and the gold.
    The `.dd` margin of −6 px was tuned at 44 px: scale it to −5 px or re-measure the two gaps. Then re-check the
    visarga's two dots and the श्री conjunct in a 3× crop and on the phone render.
- **C4 ("Save the Date" lighter and at 44 px).** No objection. Keep the words and capitals as the slate has them.
- **C5 (`"order": []` and `"bars"`, so the film runs open → close).** No objection. The film still opens on the
  names and date, the invocation still arrives first after them, and शुभ विवाह arrives whole instead of being
  wiped in left to right (the current sheet shows "शुभ विवा" mid-wipe at 10 s), which is the safer reveal for a
  Devanagari title. The handbook keeps `order` for a community's own function order; here `[]` only removes the
  repeated scene, and the wedding is still the one function shown, so nothing cultural changes.
- **C6 (the save-the-date heading in Vesper Libre 400).** No objection. The 400 weight carries the Devanagari subset;
  re-crop शुभ विवाह की तिथि at 3× after the change.
- **C7 ("23 May 2027" in Gilda Display at 88 px).** No objection from the words side. "Sunday" stays above it in
  Vesper Libre, unchanged.
- **C1 and C2 (the save-the-date herd lowered; the top-left calf removed).** No words change, and no cultural loss in
  removing one calf. With C1's +60 px the names and date stay inside y 600–1300.

## Seen and passed (not findings)

- **"Megha & Ankit" under "at the wedding of their daughter".** `copy-deck.json` fills its couple slot as "Ananya &
  Vihaan", and S09 and D13 set their hero line with "&" (S01, S08 and D11 use "with"), so both are house practice.
  "son of …" plainly belongs to Ankit.
- **"godhuli" in lower case.** It is the slate's wording, used verbatim, and it reads as an hour of the day, like
  "at dusk", which is the card's idea.
- **The invocation at 44 px** against `culture-type.md` §2's 28–36 px. It is the slate's size, the smallest
  Devanagari on the card, and well below the 88 px heading.
- **The save-the-date's two headings** (शुभ विवाह की तिथि over "Save the Date"). The deck warns that a full Hindi
  phrase can read stiff on a Hindi-only card; here it heads its own English translation and reads naturally.
- **Vesper Libre's figures** (craft C7). They are not old-style: no x-height 1 or 0, and every date and time reads
  correctly at card and phone size.
- **The `venue` and `address` elements** hold "Ratan Bagh Haveli, Jaipur Road" and "Bikaner, Rajasthan", the slate's
  two lines; the website sets its own fields.
- **The film's poster frame** shows the names and date before the invocation. That is the collection's poster rule
  (STUDIO.md), not this design's choice.

## Scratch files

All are in `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/D18/rev-culture/`:
- `cp.cjs`: every `data-role` line from the HTML, code points against `script_lines`, and the weekday;
- `crops1.cjs` and `deva-crops.png`: the three Devanagari lines at 3× and 2×;
- `crops2.cjs` and `figures-crops.png`: the date and time lines on both cards;
- `art-1to1.png`: the vine band and the herd at 1:1 from the wedding render;
- `master-boxes.jpg`: the whole painting with the herd crop (red) and the vine crop (green) drawn on it;
- `phone-deva.png`: the Devanagari on both phone renders, enlarged 2×;
- `fonts-cdp.cjs`: Chromium's platform fonts per node (read-only, in a render slot);
- `film-sprites.png`: the film's Devanagari sprites on the indigo ground.

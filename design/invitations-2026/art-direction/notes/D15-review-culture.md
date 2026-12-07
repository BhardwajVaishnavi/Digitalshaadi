# D15 Two Scripts: culture-and-words review

Reviewer: culture and words (independent; I did not make this design). 6 December 2026 (the file times below are
7 December UTC).

Scope: every word on `wedding.html` (Shubha Muhurtham) and `engagement.html` (Nischayathartham), the five Tamil and
Malayalam runs (four on the cards and the commented-out opt-in உ), the tradition (a Tamil Hindu family in Coimbatore and
a Malayali Hindu family in Palakkad), and `design.json` (headlines, the published concept, the film block's order and
particles, credits).

Checked against `slate.json` id D15 and `SLATE.md` § D15 (facts and `script_lines` verbatim), PRODUCTION.md ("The
words", "The cards", "The film"), STUDIO.md (Typography), `research/notes/culture-type.md` (§2 placement rules, §2.2,
§2.7, §3.1, §3.3, §3.7, §3.10, §4.1–4.3, §5.2–5.4, §6.1, §6.4), `research/notes/copy-deck.json` (`invocations[9]`,
`functions.PHERAS.ta`, `functions.WEDDING.ml`, `functions.WEDDING.ta`, `functions.WEDDING.en`,
`functions.ENGAGEMENT.en`, `names.tamil`, `names.malayali_hindu`, the Arima entry in `fonts`), `research/brief.md` §3
(3.0, 3.3, 3.8, 3.14) with §4.4 and §6.3–6.5, `research/notes/calendar-2027.md` and `.json` (Tamil Nadu, Kerala), and the
slate-level culture review (`slate-review-culture-part1.md`, D15-1 to D15-3, all three applied in the slate).

Renders: `out/wedding.*` (00:21:27–32) are newer than `wedding.html` and `assets/specimen.js` (both 00:21:25);
`out/engagement.*` (00:21:34–39) are newer than `engagement.html` and `design.json` (both 00:16:55); `out/check.json`
(00:21:39) has 0 problems. The film contact sheet (00:17:40) is older than `wedding.html` and `specimen.js` (W4), but the
film's exported wedding layers match the current card exactly, so I judged the sheet as current for the words.

## Verdict

**Ship after the musts and shoulds.** There is no must and one should, W1. W1 is a one-attribute change to the opt-in
உ, which is off by default. The cards as they ship are right:

- **Facts.** Every fact on both cards is the slate's, character for character.
- **Dates and hour.** Both weekdays are right, and both dates are on the Tamil consensus list; 9 December is also a
  Kerala consensus date. The muhurtham window is clear of Thursday's Yamagandam, Kuligai and Rahu kalam, by
  Coimbatore's own sunrise as well as by the printed table.
- **Tamil and Malayalam.** All four runs match the slate's `script_lines` code point for code point. Each carries its
  own `lang` and is drawn by the Arima web font, with no system fallback, untracked, at line-height 1.7. All four shape
  correctly in zoomed crops, including the atomic chillu ർ, the ത്ത and ക്ഷ conjuncts and the pre-base െ.
- **English.** The slate's own wording: short and natural, "At" on the engagement ceremony, the muhurtham as a window,
  no "onwards", no cliché, no exclamation mark, lining figures.
- **Names.** Each family keeps its own convention: Tamil initials with Thiru./Tmt., and Mr./Mrs. with the house name
  for the Kerala side.
- **Tradition.** Nothing pictorial, no deity, no figure. The functions carry the communities' own names and run in
  their order in the film.

W1 still matters: when a Tamil family asks for உ, the line as written puts the Pillaiyar Suzhi's tail into the
terracotta rule. The other three findings are coulds: W2 is an art-director option for the engagement card, W3 is the
client-facing concept text in `design.json`, and W4 is the stale contact sheet.

## Findings

### W1 · should · wedding (the opt-in, off by default) · the commented-out உ stands on the head band's first rule

- **Where:** `wedding.html`, the commented-out line
  `<div class="tx ind" lang="ta" data-role="invocation" data-group="1" data-base="192" data-ink>உ</div>` and the comment
  above it.
- **Problem:** Most of the line is right:
  - U+0B89 alone, identical to `script_lines[0]`, with `lang="ta"`;
  - Arima at 44 px, inside culture-type §2's and copy-deck's 44–64 px for a glyph on its own;
  - line-height 1.7, untracked;
  - role invocation, group 1 (first to arrive in the film), set once, at the head of the specimen column, where the
    slate's culture review (D15-3) asked for it.

  The fault is its baseline, y 192, which is the head band's first rule. The designer's notes say so ("its tail runs
  into the rule", in the look-round table of D15-design.md), and their test render (`scratchpad/work/D15/r2/optin-u.png`) shows the
  Pillaiyar Suzhi's long tail lying along the terracotta rule. The sacred mark merges into the second plate and reads as
  the start of the grid. culture-type §2's placement rules, for all traditions, say an invocation is "never cropped or
  overlapping art".

  It is off by default, so the card as it ships is unaffected. But the slate's culture review notes that Tamil cards
  almost always open with உ, so a Tamil family is likely to ask for it, and the comment tells the finisher to uncomment
  the line as it stands. That is why this is a should.
- **Fix:**
  1. In that line, change `data-base="192"` to `data-base="176"`. The glyph is about 25 px tall and stands on its
     baseline, so it then spans about y 151–177. That is two 8 px baseline units above the rule and about 14 px clear
     of the rule's top edge (y 191), inside the film's y 144 safe line, and still opening the specimen column at x 90.
  2. In the comment, change "It stands on the head band's first rule (y 192), whose row is kept clear for it" to "It
     stands two baseline units above the head band's first rule (y 176), clear of the plate".
  3. Test it once in scratch, as the designer did. Nothing else on the card moves.
- **For the art director, not the finisher:** the slate's opt-in covers the wedding card only. A Tamil family that asks
  for உ will usually want it on the Nischayathartham card too, since they host that function. That would need a slate
  script line for the engagement card.

### W2 · could · engagement · the groom's family is not named on the Nischayathartham card

- **Where:** `engagement.html`, between "and Nikhil" (baseline 1056) and the date (baseline 1200).
- **Problem:** The card names the hosts (the Sundarams) and the couple, and the Malayalam welcome speaks to the
  Malayali side, but no line names Nikhil's parents. Four sources call for them:
  - brief §3.0 puts parentage in the formal register, which includes the engagement;
  - brief §3.3 orders an engagement card "names with parentage";
  - culture-type §3.3 models "invite you to the engagement of their daughter … with Vihaan, son of …";
  - copy-deck `functions.ENGAGEMENT.en` has "with Vihaan / son of Mrs. Meenakshi & Mr. Arvind Rathore".

  A Tamil nischayathartham card from the bride's side normally names the groom's parents, because the ceremony is the
  two families' formal agreement. The hosts' line already makes Keerthana their daughter, so only Nikhil's parentage is
  missing. The slate leaves it out on purpose ("Fewer lines, more air"), and the handbook's word order asks for parents
  on the wedding card only. So this is a choice for the art director, not an error.
- **Fix (only if the art director agrees):**
  1. Add two 40 px lines under the names, in the hosts' style and from the slate's `people.groom_parents`: "son of Mr.
     Gopakumar Pillai &" (29 characters) and "Mrs. Sreelatha, Palakkad" (24). Give them `data-role="parents"`,
     `data-group="3"`, `data-ink` and baselines 1104 and 1152.
  2. Move the date, time, venue and address down one pitch, to 1248, 1296, 1392 and 1440. The date still ends above
     y 1300 (slate risk 7), and the welcome stays on its rule at 1680. The house name stays on the wedding colophon.
  3. The card goes from eleven lines to thirteen, the wedding card's count, so it gives up some of the air the slate
     asked for.

  If the art director declines, change nothing.

### W3 · could · design.json (not a card) · straight apostrophes and an internal file reference in the published concept

- **Where:** `design.json` → `concept`, which the client sees: `tools/make-gallery.cjs` reads `meta.concept`, and
  `gallery.html` prints it under "The full concept". Also `design.json` → `palette.notes`.
- **Problem:** There are six straight apostrophes (U+0027) where the handbook asks for real ones (’). Fifteen of the
  twenty designs use ’ or none in their concepts.
  - In the concept (four): "the wedding's hour", "a specimen's colophon", "the Malayali side's welcome" and
    "typefounders' specimen sheets".
  - In the palette notes (two): "The slate's sage" and "the website's photo-placeholder colour".

  The concept also cites an internal file, "(video.md T3)", which means nothing to the client.
- **Fix:**
  1. Replace each with ’ (U+2019): "wedding’s hour", "specimen’s colophon", "Malayali side’s welcome", "typefounders’
     specimen sheets", "The slate’s sage", "the website’s photo-placeholder colour".
  2. Change "and the editorial ranged-left type layout (video.md T3)." to "and ranged-left editorial type layouts."

  Nothing else changes. D19's culture review graded the same fault as a could.

### W4 · could · film · the contact sheet is older than wedding.html and assets/specimen.js

- **Where:** `films/15-two-scripts/out/contact.png` (00:17:40) and the film's exported cards
  (`films/15-two-scripts/cards/wedding/`, 00:17:22), against `wedding.html` and `assets/specimen.js` (00:21:25).
- **Problem:** By file times, the sheet predates the last edit of the wedding card and of the shared script. I checked
  what it shows:
  - `cards/wedding/layers.json` holds the same twelve text runs as `out/wedding.qa.json`, with the same text, role,
    group and position.
  - The exported `L0-bg.png` with `L1-plate.png` composited over it matches `out/wedding.art.png`: no channel differs
    by more than 40/255.

  So the words, their order of arrival and the plate on the sheet are the current card's, and my film checks stand.
- **Fix:** After the finisher's edits, run
  `node design/invitations-2026/films/make-film.cjs design/invitations-2026/designs/15-two-scripts --contact-only` again,
  so the sheet is newer than every card file it reads.

No must. One should (W1).

## What I checked

### The words on each card (from the HTML, every `data-role`; `out/<card>.qa.json` agrees)

**Wedding**: the slate's thirteen rows, nine in the column and four in the colophon (sixteen lines of text in all).

| Row | Role (group) | Text | Slate source | Check |
|---|---|---|---|---|
| opt-in | invocation (1), `lang="ta"`, commented out | உ | `script_lines[0]` (opt-in) | identical, U+0B89; placement is W1 |
| 1 | title (3), `lang="ta"` | சுப முகூர்த்தம் | `script_lines[1]` | identical, 15 code points |
| 2 | title (3), `lang="ml"` | ശുഭമുഹൂർത്തം | `script_lines[2]` | identical, 12 code points, atomic chillu ർ U+0D7C |
| 3 | bride (3) | Keerthana | `people.bride.first` | verbatim |
| 4 | connector + groom (3) | and Nikhil | concept ("Keerthana" over "and Nikhil"), `people.groom.first` | verbatim |
| 5 | invite (3) | invite you to their wedding | concept | verbatim |
| 6 | date (4) | Thursday, 9 December 2027 | `events[wedding].date_line` | verbatim; 2027-12-09 is a Thursday (computed) |
| 7 | time (4) | Muhurtham 8.00 to 9.00 am | `events[wedding].time_line` | verbatim |
| 8 | venue (4) | Sri Valli Kalyana Mandapam | `events[wedding].venue` | verbatim |
| 9 | address (4) | R. S. Puram, Coimbatore | `events[wedding].address` | verbatim |
| 10–12 | parents (4), left column | Thiru. N. Sundaram & / Tmt. S. Revathi / Coimbatore | `people.bride_parents`; the concept's colophon adds Coimbatore | verbatim |
| 10–13 | parents (4), right column | Mr. Gopakumar Pillai & / Mrs. Sreelatha / Thekkedath House, / Palakkad | `people.groom_parents`, the concept's line breaks | verbatim |

**Engagement**: eleven lines.

| Line | Role (group) | Text | Slate source | Check |
|---|---|---|---|---|
| 1 | title (1), `lang="ta"` | நிச்சயதார்த்தம் | `script_lines[3]` | identical, 15 code points |
| 2–3 | hosts (2) | Thiru. N. Sundaram & / Tmt. S. Revathi | concept | verbatim |
| 4 | invite (2) | invite you to the engagement of | concept | verbatim |
| 5–6 | bride, connector + groom (3) | Keerthana / and Nikhil | concept, `people` | verbatim |
| 7 | date (4) | Wednesday, 20 October 2027 | `events[engagement].date_line` | verbatim; 2027-10-20 is a Wednesday (computed) |
| 8 | time (4) | At 6.30 pm · Dinner to follow | `events[engagement].time_line` | verbatim (U+00B7 with spaces) |
| 9 | venue (4) | The Sundaram home | `events[engagement].venue` | verbatim |
| 10 | address (4) | Race Course, Coimbatore | `events[engagement].address` | verbatim |
| 11 | invite (4), `lang="ml"` | ഏവരെയും സാദരം ക്ഷണിക്കുന്നു | `script_lines[4]` | identical, 27 code points |

Nothing is invented, and nothing the cards need is missing:

- The hashtag (#KeerthanaWedsNikhil) is optional, and the slate's row list leaves it out.
- The wedding lunch goes in the WhatsApp message, as the slate's event note says.
- Every name in the design is unique to D15 across the slate.
- `data-function` is WEDDING and ENGAGEMENT, matching the slate's cards.

### The Tamil and Malayalam runs

- **Code points:** I printed each live run and the opt-in, then compared them with the slate's strings. All five are
  identical. None contains a ZWJ, ZWNJ, NBSP, dotted circle, colon or pipe.
- **lang, face, tracking, line-height:** I loaded both pages read-only in Chromium, through a render slot, and asked for
  each run's platform fonts.
  - Every run is drawn by the Arima web font alone. That matters, because FreeSans and FreeSerif on this machine also
    cover Tamil and Malayalam, so a silent fallback was possible.
  - Letter-spacing is `normal` on every run.
  - Line-height is 1.7 (204, 187 and 74.8 px), at the top of the handbook's 1.6–1.7 for South Indian scripts.
  - No element uses `font-variant-caps`.
- **Shaping:** I looked at crops at 1:1, 2.5x and 4x.
  - Tamil: சு, மு, கூ, the pulli on ர் த் ம் ச், and the நி loop and ா on the engagement word.
  - Malayalam: ശു, ഭ, മു, ഹൂ, the chillu ർ, the ത്ത ligature and ം.
  - The welcome: ഏ, the pre-base െ in രെ, യു, ക്ഷ, ണി, ക്ക, ന്ന and the ു loops.
  - No dotted circle, no stray virama, no fallback shapes.
- **Phone render (390 px):** The welcome stands on its rule, which is about 1 px at this size. The ു loops hang below
  the rule with their counters open, so the line reads. The specimen words read through their rules.

### The English

- **Order:** both cards follow the slate's order.
  - The wedding runs specimen words → couple → invite line → date → time → venue → city → colophon. The couple-hosted
    line is a recognised form (copy-deck `WEDDING.en` alternatives: "invite you to celebrate their wedding (couple as
    hosts)"), with the parents named in the colophon as `events[wedding].notes` asks.
  - The engagement runs specimen word → hosts → invite line → couple → date → time → venue → city → the Malayalam
    welcome.
- **Length:**
  - The longest line is 31 characters ("invite you to the engagement of").
  - The engagement has 11 lines.
  - The wedding has the slate's 13 rows, which is deliberate (slate risk 7).
- **Tone:** no cliché from culture-type §3.10 or the handbook, no exclamation mark, nothing that reads as translated.
- **Times:**
  - "At 6.30 pm" on the engagement ceremony.
  - The muhurtham as a window, "8.00 to 9.00 am", in words, so no dash is needed.
  - No "onwards" anywhere.
  - "8.00" and "6.30" with the full stop, as Tamil Nadu and Kerala write times (culture-type §3.7, brief §4.4).
- **Typography:**
  - Lining figures (Arima's own, plus `lining-nums`), checked in a crop.
  - No apostrophes or quotes on either card.
  - No small caps, so the SC cut does not arise.
  - Arima's own "Et" ampersand reads as an ampersand at 40 px.

### The tradition

- **Invocation:** none by default. உ is the Tamil family's opt-in (slate risk 8), which is what slate review D15-3 asked
  for. That is right for a UNIVERSAL template for an inter-community couple. W1 covers where the opt-in would stand.
- **Names and honorifics:**
  - The Tamil side uses initials, with the wife taking the husband's initial (N. Sundaram, S. Revathi), and Thiru./Tmt.
    (copy-deck `names.tamil`).
  - The Kerala side uses Mr./Mrs. with the house name under the parents (culture-type §3.7: "add the house name under
    each parent's name"; copy-deck `names.malayali_hindu`).
- **Function names:** Muhurtham is used by both communities. Nischayathartham / நிச்சயதார்த்தம் (culture-type §3.3,
  brief §3.3 and §3.14) is the host family's word, on the card the host family sends.
- **Dates and hour:**
  - Both dates are on the Tamil consensus list (`calendar-2027.json`), and 9 December 2027 is also a Kerala consensus
    date (Revati).
  - 9 December falls in Karthigai and Vrischikam, a week before Margazhi begins (16 December 2027). 20 October falls in
    Aippasi, after Purattasi ends (17 October).
  - By my computation, Coimbatore's sunrise on 9 December 2027 is 6.30 am. That puts Thursday's Yamagandam at
    6.30–7.56, Kuligai at 9.22–10.48 and Rahu kalam at 1.41–3.07 pm. So 8.00–9.00 am is clear by the local sunrise as
    well as by the printed table, which is the window slate review D15-1 set.
  - The engagement at 6.30 pm falls after sunset (about 6.02 pm).
- **Venue:**
  - "Kalyana Mandapam" is the Tamil Nadu word (culture-type §4.2).
  - R. S. Puram and Race Course are real Coimbatore localities.
  - "Sri Valli Kalyana Mandapam" was searched at the slate stage and not found as a real venue (`slate-verify.md`).
- **Imagery and colour:**
  - Nothing pictorial; no deity, person or face; none of the temple, lamp, Kathakali or kasavu clichés.
  - The grounds are off-white, #f5f5f1 and #eef2ef. That is not the stark white culture-type §5.2 warns of, and white
    is right for Kerala. The inks are pine green and terracotta, both auspicious colours, and there is no black.
  - The registration targets are printers' marks (the lines run past the circle) and mean nothing in either
    community's symbol vocabulary.

### design.json and the film

- **Headlines:** "Shubha Muhurtham" and "Nischayathartham" match the slate's `cards[].headline`. Tradition UNIVERSAL and
  the region are as the slate gives them.
- **Film block:**
  - **Order.** There is no `order`, so the engine runs open → engagement → wedding → close. That is this community's
    order: the Nischayathartham comes before the muhurtham.
  - **Particles.** None on all four scenes, which is right: nothing is drawn that could shed petals, and the slate asks
    for none.
  - **Settings.** vignette 0, shimmer 0, parallax 0, grain 0.01, transition fade, preset `mohanam-veena`, tonic F, seed
    117, all as the slate gives them.
  - **Music.** `mohanam-veena` (a Carnatic raga on the veena) suits a Tamil–Malayali wedding. The music itself is
    reviewed centrally.
- **Credits:** `credits: []` is right; there is no museum art (`art_source.museum` is empty).
- **Contact sheet:**
  - Frame 0 holds the names and the date.
  - The Tamil and Malayalam words arrive whole (fades), never letter by letter.
  - The engagement scene shows the hosts, the couple, the details and the Malayalam welcome.
  - The close holds the two words, the names, the invite line and the date.

### Considered and left (not findings)

1. **Two honorific systems in the wedding colophon (the designer's P17 flag).**
   - Read literally, two rules are broken: brief §3.0 asks for "One honorific system per card", and culture-type §3.10
     lists "Honorifics mixed inside one card (Mr./Shri/Sardar)" as a tell.
   - Their target is the careless mix, such as a Shri and a Mrs. picked at random. Here each family keeps its own
     convention in its own column. That is the slate's stated idea (`why_not_ai`), it is how each community writes, and
     each column is internally consistent.
   - The slate's culture review lists both conventions under "What was checked and is right": Tamil initials with the
     wife taking the husband's initial, and house names under each parent for the Malayali side of D15.
   - Keep. If a family does ask for one system, the common ground on an English card is Mr./Mrs. on both sides ("Mr.
     N. Sundaram & / Mrs. S. Revathi"), keeping the initials and the house name.
2. **Thirteen rows on the wedding card against "about twelve lines".** The slate counts thirteen on purpose (risk 7),
   and nothing on the card is surplus. Keep.
3. **Rules through the specimen words.** Nine rules at an even 48 px pitch read as a specimen's metric lines, not as a
   strike-through, and no rule crosses the couple's names. Keep; any further change is a craft call.
4. **Two invitation sentences on the engagement card.** The handbook's "one invitation sentence" governs the English.
   The Malayalam line is the slate's script line: the hosts' welcome to the Malayali side, in their language. Keep.
5. **An unlabelled colophon.** The handbook allows a closing family line ("With best compliments from") only when the
   slate gives one, and it does not. The bride's family stands first, on the left. Keep.
6. **No "Together with their families".** brief §3.0 gives that line for couple-hosted cards. Here the couple invites
   and the colophon names both families at the foot, which does the same work, and the slate fixes the wording. Keep.
7. **Where the opt-in உ stands.**
   - culture-type §2's placement rules put an invocation on the "First line, top centre, in the accent ink".
   - The slate's culture review (D15-3) asked instead for உ "set small at the head of the specimen column". The slate
     also keeps terracotta for the rules and targets only ("never sets text").
   - At the head of a ranged-left column, in the text ink, உ is still first, alone and above everything, which is what
     the family will look for. In terracotta, beside the terracotta rules, it would read as part of the grid.
   - Keep x 90 and pine ink; W1 moves only the baseline. If the family asks for it centred, centre it on x 540 on the
     same baseline.
8. **Hierarchy.** On both cards the names are at 132 px, where the slate set 110 px. On the engagement card they now
   outrank the 110 px function word, while the handbook makes the function's name the hero of a function card (the
   slate set both at 110). That is a size question for the craft review, not a matter of words.

### Release conditions (not card fixes)

- **Native proof.** Three of the four live strings are draft-native in copy-deck.json: சுப முகூர்த்தம்,
  ശുഭമുഹൂർത്തം and ഏവരെയും സാദരം ക്ഷണിക്കുന്നു. நிச்சயதார்த்தம் comes from culture-type §3.3, and the opt-in உ
  is marked verified.
  - brief §4.4 asks a native reader to proof every draft-native string before release, so a native Tamil reader and a
    native Malayalam reader should proof all four in the render. The Tamil reader takes the engagement word too.
  - On my own reading, all four are standard usage on wedding and engagement cards.
- **The muhurtham.** It is a sample: the slate's note asks both families to confirm it with their own panchangams.
- **Canva.** copy-deck lists Arima's presence in Canva as unverified.
  - If it is missing, upload the OFL file to the Brand Kit, then check that ർ, ത്ത, ക്ഷ, ക്ക, ന്ന, രെ and the Tamil
    pulli arrive correctly shaped.
  - The opt-in உ lives only in an HTML comment, so it will not exist in the Canva design or the site pack. A family
    that wants it would add it through the app's invocation field (copy-deck marks உ as fitting it).

## Method

Small read-only scripts in `scratchpad/work/D15/review-culture/` do three things:

- `cp.cjs` computes the weekdays and compares code points with the slate.
- `latin.cjs` compares the Latin facts and scans the punctuation.
- `fonts.cjs` reports each run's platform fonts and computed styles, in Chromium through a render slot; it writes
  nothing to the repository.

Crops were made with sharp in that folder. I did not read the craft review, so that this review stays independent.
Nothing in the repository was edited, rendered or filmed.

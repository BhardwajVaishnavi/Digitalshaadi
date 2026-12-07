# S10 Marine Drive Deco: culture-and-words review

Reviewer: culture and words (independent of the designer). Reviewed 7 December 2026 against the slate entry (S10 in
`slate.json` and its section in `SLATE.md`), PRODUCTION.md ("The words"), STUDIO.md (Typography),
`research/notes/culture-type.md` (§2.7, §3, §4.3, §5), `research/notes/copy-deck.json` (functions WEDDING, HALDI,
MEHENDI, SANGEET, RECEPTION and the universal names) and `research/brief.md` §3 (3.0, 3.4–3.9, 3.14).

## Verdict

**Ship after the shoulds.** Every fact is the slate's, character for character, and every weekday is right. The suite
carries no non-Latin text and, correctly for a universal design, no invocation. The English is short, warm and free of
cliché. There are no musts. Two shoulds: the Sangeet's portholes are glazed with an equal-armed cross that reads as a
religious mark or a gun sight on a suite built to be faith-neutral (W1), and the slate's hashtag appears on no card
(W2). Two coulds are polish (W3, W4).

## What I looked at

- The five cards' HTML (every element with a `data-role`, listed by a script, with a code-point scan of each line), the
  `out/*.qa.json` text lists, `assets/marine.css`, `assets/marine.js` (it draws no text: no SVG `<text>`, no
  `textContent`), `design.json`, and the designer's notes `S10-design.md`.
- The renders are current: the newest HTML is `reception.html` at 00:31:30, `marine.js` 00:44:05, `marine.css`
  23:55:54 (6 Dec) and `design.json` 00:52:08, against renders from 00:52:53 to 00:53:34 and the film contact sheet at
  00:52:51. `out/check.json`: 0 problems, 0 warnings.
- Images: `out/sheet.png` once, the film's `out/contact.png` once, and one composite of 1:1 crops (the Limelight names
  at 140 and 80 px, the Jost host line, the date and time figures, the portholes).

## The words, card by card

**Wedding** (12 lines, the slate's twelve)

| # | role | text | check |
|---|---|---|---|
| 1 | title | The Wedding | slate headline |
| 2 | hosts | Mrs. Delnaz & Mr. Farokh Mistry | slate `bride_parents`, verbatim |
| 3 | hosts | and | |
| 4 | hosts | Mrs. Jyoti & Mr. Haresh Advani | slate `groom_parents`, verbatim |
| 5 | invite | request the honour of your presence | the slate's wording; "honour" for a ceremony |
| 6 | invite | at the wedding of | |
| 7–8 | names | Zenobia / & Neil | bride first, as the hosts are ordered |
| 9 | date | Saturday, 12 February 2028 | verbatim; 12 Feb 2028 is a Saturday |
| 10 | time | Ceremony at 6:30 pm · Dinner to follow | verbatim; "at" for the ceremony |
| 11 | venue | THE SEAFACE LAWNS | as the slate's note prints it (Jost Medium capitals, 0.12em) |
| 12 | address | Marine Drive, Mumbai | verbatim |

**Haldi** (8 lines): Haldi · Join us to bless · Zenobia & Neil · Wednesday, 9 February 2028 · At 11 in the morning ·
Brunch to follow · SEA BREEZE COURT, THE TERRACE · Marine Drive, Mumbai · Wear yellow. Date, time, address and the
note ("Wear yellow", role `dress`) verbatim; 9 Feb 2028 is a Wednesday; the venue is the slate's "Sea Breeze Court, the
terrace" in the suite's venue capitals.

**Mehendi** (7 lines): Mehendi · An afternoon of henna with · Zenobia & Neil · Thursday, 10 February 2028 · From 3 in
the afternoon · Hi-tea · SEA BREEZE COURT, THE VERANDAH · Marine Drive, Mumbai. All facts verbatim; 10 Feb 2028 is a
Thursday. No dress line: the slate gives none, and none is invented.

**Sangeet** (8 lines): Sangeet · A night of music and dance for · Zenobia & Neil · Friday, 11 February 2028 · From 8
at night · NEPTUNE HALL · Churchgate, Mumbai · Dress code: Deco glamour. All facts verbatim; 11 Feb 2028 is a Friday.

**Reception** (9 lines): Reception · The Mistry and Advani families · request the pleasure of your company · to
celebrate · Zenobia & Neil · Sunday, 13 February 2028 · From 8 at night · THE MOONSTONE ROOM · Worli Sea Face, Mumbai.
The hosts and the request are the slate's note, verbatim; "to celebrate" is the designer's connective. 13 Feb 2028 is
a Sunday.

## Checks

**Facts.** Names, parents, honorifics (Mrs./Mr. throughout, one system, both parents named by first name as
culture-type.md §3.1 asks), dates, times, venues and addresses all match the slate. I computed every weekday twice (JavaScript `Date` in UTC
and Zeller's congruence): Wed 9, Thu 10, Fri 11, Sat 12, Sun 13 February 2028, all as the slate and the cards give them.
Nothing is invented: the four invitation lines are the designer's English, which the handbook leaves to the designer.
Missing: the hashtag #ZenobiaWedsNeil is on no card (W2). 12 Feb 2028 is a consensus North Indian wedding date in
`calendar-2027.md`, clear of Kharmas and Holashtak, which matters for the Sindhi side.

**Non-Latin text.** The slate has no `script_lines` and the cards carry none: the only character outside ASCII on any
card is the middle dot U+00B7. Every page is `lang="en"`. Nothing to shape, track or tag.

**English.**
- Order: plate (in the invocation's place, which a universal card leaves empty) → hosts → request → names → date → time
  → venue → city on the wedding card; title → one invitation line → names → date → time → venue → city → optional line
  on the function cards (brief §3.0, poster register); hosts before the request on the Reception (brief §3.9). Right.
- Register: "honour of your presence" for the wedding ceremony, "pleasure of your company" for the Reception
  (culture-type.md §3.1). "At" for the two ceremonies (wedding, Haldi); "From" for the open functions; "onwards"
  nowhere. One invitation sentence per function card.
- Tone and clichés: none of culture-type.md §3.10's slogans, no exclamation marks, nothing that reads as translated in
  the designer's lines. "Join us to bless" suits a Haldi, which is a blessing.
- Length: at most twelve lines a card (wedding 12, Haldi 8, Mehendi 7, Sangeet 8, Reception 9). Four lines run past
  about 34 characters, all of them the slate's own wording: "At 11 in the morning · Brunch to follow" (39), "Ceremony
  at 6:30 pm · Dinner to follow" (38), "request the pleasure of your company" (36), "request the honour of your presence"
  (35). The tracked venue capitals stay inside the column (Mehendi's, the widest, runs x 126–960).
- Typography: no apostrophes or quotes are needed and there are no straight ones; no ranges, so no dashes; the hyphen in
  "Hi-tea" is the slate's word hyphen. Jost sets every figure with `lining-nums` (checked at 1:1: "12", "2028", "6:30");
  Limelight sets no figure. No `font-variant-caps` and no `text-transform`: the venue capitals are typed, as STUDIO.md
  allows for an all-caps line. Both ampersands are good: Limelight's Deco "Et" form in the names reads as "&" at 80 and
  140 px, and Jost's in the host lines is clean.

**Tradition.**
- Invocation: none, which is right. The slate says so, and culture-type.md §5.4 gives the same rule for interfaith and
  universal cards. This Parsi–Sindhi wedding also leaves its rite unnamed ("The Wedding", "Ceremony at 6:30 pm"), which
  is right for an interfaith couple: neither "Lagan" nor "Pheras" would fit both families.
- Art: architecture only (rail, grooves, terrazzo, a flat sun, frond shadows, portholes, a sea line). No deities,
  people or faces. The sun suits both families: it is honoured in Zoroastrian and Hindu practice alike. Black is only
  terrazzo pepper, and white only the cement band, so neither dominates a card (culture-type.md §5.2). The night-blue
  Sangeet fits an urban card. The one symbol at risk is the porthole cross (W1).
- Function names: the slate's pan-Indian Haldi, Mehendi, Sangeet and Reception are the right names for a template meant
  for city couples of any faith. Family-specific rites (the Parsi Madhavsaro or Adarni, the Sindhi Saanth or Berana)
  belong to a custom edit, not to this template. "Mehendi" is the slate's spelling, which culture-type.md §3.5 leaves to
  the family.

**design.json.** Headlines "The Wedding", "Haldi", "Mehendi", "Sangeet", "Reception" match the slate's cards and each
card's plate. The film's function order (haldi, mehendi, sangeet, wedding, reception) is the dates' order, 9–13 February,
and so this family's order, but the `order` key restates the engine's default (W4). Particles are `none` on every scene,
as the slate sets them: nothing this family would not throw, and no floating gold. `credits` is empty, which is right:
the art is all vector, with no museum piece.

**Film contact sheet.** The film opens on the names and date from frame 0. The plate, the hosts and the details then
arrive in `data-group` order. The functions follow in date order, then the wedding scene, the Reception, and a close on
the names and date. The close shows no hashtag because the wedding card has none (see W2). Every line in the film is the
card's own.

## Findings

### W1 · should · Sangeet · the three portholes at y 1470 (x 360, 540, 720)

**Problem.** `MD.porthole` glazes each porthole with an equal-armed brass cross (its default `bars: 2`). Under the text,
at phone size, the three read as ⊕ ⊕ ⊕, and they are the card's only ornament. The suite is built to carry no religious
mark (the slate: "a modern Indian language that belongs to no single faith … the cards carry no invocation";
culture-type.md §5.4) and is sold to couples of any faith. Hindu, Muslim or Parsi families can read three equal-armed
crosses in rings as a Christian mark (a consecration or wheel cross), and anyone can read them as gun-sight reticles,
which is wrong for a party card. The slate itself asks for "flat cream glass". The designer added the cross only
because plain discs read as buttons (S10-design.md §1.3).

**Fix.** Change sangeet.html to one upright bar, which `MD.porthole` already draws:
`[360, 540, 720].map((cx) => MD.porthole(P, { cx, cy: 1470, bars: 1 })).join('')`. Alternatively, make `bars = 1` the
default in `assets/marine.js`. Update the card's comment and the notes where they say "glazed with a 3 px brass cross".
Re-render and look at `sangeet.phone.png`. If the three now read as Φ rather than as windows, use `bars: 0` with a 3 px
brass inner ring at d 92 instead (the glass frame of a real porthole). Never the equal-armed cross.

### W2 · should · Reception (the suite) · a new line under "Worli Sea Face, Mumbai"

**Problem.** The slate gives the hashtag #ZenobiaWedsNeil, and no card carries it. S10-design.md §6.3 leaves it out "so
the suite stays consistent", so neither the template nor the film carries a hashtag. The pilot S01, S07 and S09
all set their hashtag on the party cards. For the city and NRI couples this design is for, the hashtag is the line
guests use most, and a customer editing the template expects its slot. The wedding card is already at the slate's
twelve lines. The Reception has room and no optional line yet, and the copy deck's Reception
(`functions.RECEPTION.en`) ends on its hashtag.

**Fix.** In reception.html, after the address, add
`<div class="tx light" data-role="hashtag" data-group="4" style="top:1373px">#ZenobiaWedsNeil</div>`.
That sets it on baseline y 1414, the suite's +84 optional-line step under the address (as "Wear yellow" and the
Sangeet's dress code are set). It is Jost Light 40 in ink, untracked: 16 characters, CamelCase, no year. The line sits
inside the film's safe area and the card's `textZone` (y 35–81 %), clear of the plinth grooves at y 1624, and the card
becomes ten lines. The film then shows the hashtag in its Reception scene. The close stays on the names and date, as
the pilot's does.

### W3 · could · Sangeet and Mehendi · the invitation line (top 709 px)

**Problem.** Each invitation line repeats the time-of-day word in the slate's time line three lines below:
"A night of music and dance for" against "From 8 at night", and "An afternoon of henna with" against "From 3 in the
afternoon · Hi-tea". The time lines are the slate's and cannot change, so the echo has to go from the invitation line.

**Fix.** On the Sangeet, use "An evening of music and dance for" (33 characters). It is copy-deck.json's Sangeet line,
"An evening of music and dance to celebrate", with the suite's "for". On the Mehendi, use "Join us for henna with"
(22 characters). Both stay Jost Light 40 at the same position.

### W4 · could · design.json · `film.order`

**Problem.** `film.order` is ["haldi", "mehendi", "sangeet", "wedding", "reception"], which is exactly what
`make-film.cjs` builds by default from these five cards (its `CHRONO` list). PRODUCTION.md says to set `order` "only
when this community holds its functions in another order". The order itself is right. The plan (S10-design.md §1.7,
§6.4) said no `order`, and §8 then added one.

**Fix.** Delete the `"order"` key from design.json's film block. The film does not change.

## For the art director (slate wording, used verbatim; no action for the finisher)

- "From 8 at night" (Sangeet and Reception) leans towards a calque of "raat 8 baje se". "From 8 in the evening" is the
  more idiomatic English for an 8 pm start. The cards use the slate's line, as they must.
- The wedding's "The Wedding" plate over "at the wedding of" repeats the word, as copy-deck.json's own wedding block
  does. It is conventional and needs no change.

## Outside my lane (for the craft reviewer)

- The film's `film.json` gives a duration of 67.6 s; PRODUCTION.md asks 45–65 s for a suite. `make-film.cjs` does not
  warn about length.

## Scratch files

- `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S10/words.cjs` lists
  every `data-role` line with its code points and checks it against the slate.
- `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S10/crops1.png` holds the
  1:1 crops: names, host line, date and time, portholes.

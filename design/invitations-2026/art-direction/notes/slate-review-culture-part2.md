# Slate review: culture and calendar, part 2 (S07–S10, D16–D20)

Culture and calendar critic, 6 December 2026. Read against `art-direction/slate.json` as it stands today (the nine
designs are unchanged since its 18:20 save; `check-slate.cjs --no-fonts`: ok, 0 problems, 0 warnings). slate.json was
not edited.

Sources read: `culture-type.md`, `copy-deck.json`, brief.md §3 (3.0–3.14), PRODUCTION.md ("The words"),
`calendar-2027.json` and `.md`, SLATE-SPEC.md.

Checked for each design:
- **Fit:** the community, region and tradition fit.
- **Headlines:** headlines use the community's own function names, and the functions come in the community's order.
- **Invocation:** the invocation.
- **Script lines:** every `script_lines` entry, character by character:
  - code points, NFC, matras, conjuncts, nukta, visarga and dandas;
  - ZWJ/ZWNJ;
  - transliteration, meaning and source path.
- **Names:** names, honorifics, parents' lines and blessing lines.
- **Dates:**
  - weekdays;
  - the region's muhurat lists, published muhurat windows and the windows each tradition avoids;
  - the order and spacing of functions.
- **Times:** the customary hour; "at" for a ceremony and "from" or "to follow" only for a party or meal.
- **Venues:** fictional names, with short and real addresses.
- **Colours, motifs and symbols.**

Severity follows PRODUCTION.md:
- **must:** a client would reject it, or a fact or cultural detail is wrong.
- **should:** a professional would fix it before release.
- **could:** polish.

## Findings

| id | sev | design | field | problem (short) |
|---|---|---|---|---|
| S08-1 | must | Sanjhi Cutwork | events[wedding].time_line | Pheras at 10:40 pm on 23 Apr 2027 fall outside every published window (2:12–3:54 pm; 4:22–6:09 am) |
| S10-1 | must | Marine Drive Deco | concept | Groom's mother is "Kavita" in the concept, "Jyoti" in people.groom_parents |
| D19-1 | must | Calendar Leaf | concept | Groom's father is "Ramesh" in the concept, "Satish" in people.groom_parents |
| D16-1 | should | Postmark Edition | events[wedding].time_line | "Pheras at sunset, 6:15 pm": sunset at Sam on 5 Feb 2028 is about 6:32 pm |
| D17-1 | should | Two Inks | script_lines[1] (Kabir line 1) | "पोथी पढ़ि पढ़ि जग मुआ…" puts "died" on a wedding card and mocks the pandit |
| D18-1 | should | Godhuli Bela | palette.paper | The wedding ground #1b1f2d reads as black on a phone (culture-type.md §5.2) |
| S09-1 | should | Kinkhab Swatchbook | palette.per_function.haldi | Haldi on an indigo night board breaks the daylight Haldi signal |
| S07-1 | could | Panetar & Gharchola | risks (6) | The Jain variant is left to "the culture review": name it |
| S09-2 | could | Kinkhab Swatchbook | script_lines (wedding, compliments) | दर्शनाभिलाषी is followed by "The Rai family" in English |
| D18-2 | could | Godhuli Bela | events[wedding].notes | 23 May's published lagna is morning only; say where godhuli comes from |
| D18-3 | could | Godhuli Bela | risks | 23 May 2027 is in Jyeshtha (first-born rule) |
| D19-2 | could | Calendar Leaf | risks | 13 Jun 2027 is in Jyeshtha; the hero "13" can recall terahvin |
| D19-3 | could | Calendar Leaf | risks | The Hindi-family sample has no place for an optional Ganesh line |

All 31 script lines are spelled and encoded correctly, and each matches its cited deck source exactly. D17-1 removes
one line because of its meaning, and S09-2 adds one. D20 has no findings.

### S08-1 (must): the pheras fall outside the date's muhurat
- **Field:** `events[wedding].time_line`, "Baraat at 7 pm · Pheras at 10:40 pm" on Friday, 23 April 2027. The concept
  quotes the same line.
- **Problem:** 23 April 2027 is on the North consensus list, but every published window for it falls in the afternoon
  or before dawn:
  - afternoon (Anuradha):
    - Kundli GPT, 2:11–3:35 pm;
    - three other almanacs, 2:12–3:54 pm, 2:13–3:53 pm and 2:15–3:50 pm;
  - before dawn: one almanac, 4:22–6:09 am on 24 April;
  - Shubh Panchang gives the day Vyatipata yoga.

  No list has a window anywhere near 10:40 pm. A Braj family's pandit, or anyone who looks the date up, will see this
  at once. This is the same standard as part 1's D11-1.
- **Fix:**
  - `time_line`: "Baraat at 9 pm · Pheras at 4:30 am" (34 characters).
  - Concept: "“Baraat at 7 pm · Pheras at 10:40 pm”" becomes "“Baraat at 9 pm · Pheras at 4:30 am”".
  - Event note: "The time prints on one line (34 characters). 23 April’s lagna runs from about 4:22 am on 24 April, before sunrise
    (5:47 am in Mathura), so by the Hindu day the pheras are still Friday’s and the card keeps Friday’s date, as North
    Indian cards do; draft until the family’s panchang confirms it."
  - If evening pheras matter more:
    - Move the wedding to "Sunday, 25 April 2027" (iso 2027-04-25), which is on the North consensus list. FNP Venues
      lists a Mula window from 3:35 pm to 6:14 am.
    - Keep "Baraat at 7 pm · Pheras at 10:40 pm".
    - Shift the suite by two days: Mehendi on Friday 23, Haldi and Sangeet on Saturday 24, the Reception on Monday
      26 April.
    - Confirm that window on a second list first.

### S10-1 (must): the groom's mother has two names
- **Field:** `concept` …“Mrs. Kavita & Mr. Haresh Advani” in Jost at 40 px…
- **Problem:** `people.groom_parents` is "Mrs. Jyoti & Mr. Haresh Advani". Anyone who sets the wedding card from the
  concept will print the wrong name.
- **Fix:** In the concept, change "Mrs. Kavita & Mr. Haresh Advani" to "Mrs. Jyoti & Mr. Haresh Advani".

### D19-1 (must): the groom's father has two names
- **Field:** `concept` …“Smt. Sangeeta & Shri Ashok Gupta / and Smt. Mamta & Shri Ramesh Dubey / request the honour of
  your presence”…
- **Problem:** `people.groom_parents` is "Smt. Mamta & Shri Satish Dubey".
- **Fix:** In the concept, change "and Smt. Mamta & Shri Ramesh Dubey" to "and Smt. Mamta & Shri Satish Dubey".

### D16-1 (should): sunset is at about 6:30 pm, not 6:15 pm
- **Field:** `events[wedding].time_line`, "Pheras at sunset, 6:15 pm · Dinner under the stars". The concept quotes the same
  line.
- **Problem:** Sunset at the Sam dunes (26.83 N, 70.50 E) on Saturday, 5 February 2028 is about 6:32 pm IST, and in
  Jaisalmer town about 6:30 pm (NOAA solar algorithm, zenith 90.833°). The card names sunset and then prints a time a
  quarter of an hour before it. D18 checked its own godhuli time against the sunset; this card should get the same care.
- **Fix:**
  - `time_line`: "Pheras at sunset, 6:30 pm · Dinner under the stars".
  - Concept: "“Pheras at sunset, 6:15 pm”" becomes "“Pheras at sunset, 6:30 pm”".
  - Add to the event note: "Sunset at Sam on 5 February 2028 is about 6:32 pm."

### D17-1 (should): "मुआ" on a wedding card
- **Field:** `script_lines[1]` (wedding, note), "पोथी पढ़ि पढ़ि जग मुआ, पंडित भया न कोय ।", and the concept's "the Kabir
  couplet in plum at 44 px on two lines".
- **Problem:**
  - The line is spelled and encoded correctly: ढ़ is U+0922 U+093C, the NFC form, and the danda is U+0964. The problem
    is its meaning.
  - It says "the world died (मुआ) reading books, and no one became a pandit". That puts death in the first verse line
    of an auspicious card.
  - It mocks book learning and the pandit, in front of two devout families: a Hindu pandit, and a priest for the
    Catholic family, may well be at this wedding.
  - All of the couplet's love is in line 2, which the save-the-date already prints alone.
  - culture-type.md §2.7 and copy-deck `invocations[43]` give the full couplet. Their note should also say that
    wedding cards print line 2 alone; that is a follow-up for the deck, which this review does not edit.
- **Fix:**
  - Delete `script_lines[1]`.
  - Keep `script_lines[2]` (wedding, note) with text "ढाई आखर प्रेम का, पढ़े सो पंडित होय ॥" and change its meaning to
    "Whoever reads the two and a half letters of love is wise (Kabir)".
  - Concept: "Kabir’s couplet on the two and a half letters of love is the only verse" becomes "Kabir’s line on the two
    and a half letters of love is the only verse".
  - Concept: "the Kabir couplet in plum at 44 px on two lines (y 300–436)" becomes "Kabir’s line in plum at 44 px,
    broken after the comma (y 300–436)". The two half-lines are "ढाई आखर प्रेम का," and "पढ़े सो पंडित होय ॥".
  - Risks (5) becomes "Kabir’s line ends in ॥ (U+0965), never a pipe."
  - `why_not_ai`: "with its danda and double danda" becomes "with its double danda".

### D18-1 (should): the wedding card reads as black
- **Field:** `palette.paper` #1b1f2d. This is also `per_function.save-the-date.ground`, and the concept and
  craft_system name it.
- **Problem:**
  - #1b1f2d has a relative luminance of 0.014. That is darker than S09's charcoal Sangeet board (#262629, 0.020) and
    than D16's night blue (#1e2b42, 0.024), and on a phone it reads as black.
  - culture-type.md §5.2: "Avoid as the dominant colour on traditional Hindu wedding or Haldi cards: black
    (inauspicious)".
  - The painting is black-grounded (photographed at #262324, and the frieze crop confirms it). The levels move pulls it
    toward indigo but stops short of indigo.
  - brief.md §3.8 allows "pichwai navy" for modern Gujarati and Marwari families, which is what the concept means by
    "deep indigo".
- **Fix:**
  - Change the ground to #1f2a44, the brief's indigo anchor, within a point of D16's ground:
    - `palette.paper`: #1b1f2d becomes #1f2a44.
    - `palette.per_function.save-the-date.ground`: #1b1f2d becomes #1f2a44.
    - Concept: "on pichhwai indigo #1b1f2d" becomes "on pichhwai indigo #1f2a44".
    - craft_system: "back to the indigo #1b1f2d it was dyed" becomes "to the indigo #1f2a44".
    - craft_system: "filled with flat #1b1f2d" becomes "filled with flat #1f2a44".
  - Recompute the per-channel levels so that #262324 lands on #1f2a44, and check at 100% that the gold and silver leaf
    still read as gold and silver.
  - Restate the contrasts in palette.notes:

    | colour | contrast on #1f2a44 |
    |---|---|
    | cow-white #f0e4c7 | 11.29:1 |
    | #e8e1d0 | 10.94:1 |
    | gold #c99b4f | 5.62:1 |
    | godhuli ochre #b58a55 | 4.57:1 |
    | silver #8e9095 | 4.46:1 (sets no type) |

### S09-1 (should): a night board for the Haldi
- **Field:** `palette.per_function.haldi` {ground #24324f, ink #f3e7cf, accent #d9a441}, with `cards[haldi].mood` and
  the concept.
- **Problem:**
  - Indigo #24324f with cream type makes the Haldi a night card. brief.md §3.0 sets the suite colour code guests
    already read:
    - the Haldi is the daylight card: turmeric or marigold with a rani accent;
    - navy and indigo are the Sangeet's signal;
    - §3.4 keeps turmeric on white or cream.
  - With the Sangeet on charcoal, this suite has two dark cards and no sunny one.
  - The swatch itself is right: cleveland:108090 is saffron-orange with ivory butas, and its crop note says it "pairs
    with turmeric yellow". The board is wrong.
- **Fix:**
  - `palette.per_function.haldi` becomes {ground #f3dc9a, ink #2b1416, accent #8a1832}. The ink is 12.78:1 and the
    accent 6.87:1. Saffron #d9a441 is 1.66:1 on this board, so it carries no type.
  - `cards[haldi].mood` becomes "Saffron-and-ivory brocade on a turmeric board: warm and bright."
  - Concept: "हल्दी with an ivory-and-gold spray on an indigo board" becomes "हल्दी with an ivory-and-gold spray on a
    turmeric board".
  - palette.notes: "indigo (haldi)" becomes "turmeric (haldi)".
  - palette.notes: "Haldi: #f3e7cf on indigo #24324f 10.43:1, saffron #d9a441 5.68:1." becomes "Haldi: #2b1416 on
    turmeric #f3dc9a 12.78:1, crimson #8a1832 6.87:1."

### S07-1 (could): name the Jain variant
- **Field:** `risks` (6) "Jain families take a different invocation, set by the culture review."
- **Problem:** The review was asked to decide, and three things change for a Jain family:
  - **The invocation follows the sect.** Gujarati Jains are mostly Svetambara, who write the Navkar's first line with
    a dental n (नमो, so in Gujarati script નમો). The deck carries only the Digambara-style Devanagari
    ॥ णमो अरिहंताणं ॥ (`invocations[13]`).
  - **Ganesh Sthapan** has no place on a Jain card.
  - **The dinner hour:** a family that keeps chauvihar eats before sunset.

  The Ganesh line is right for this Desai–Trivedi sample.
- **Fix:** Change risks (6) to:

  > (6) A Jain family's version: the sect sets the invocation (Gujarati Svetambara families usually write
  > ॥ નમો અરિહંતાણં ॥; the deck has only the Devanagari ॥ णमो अरिहंताणं ॥, invocations[13], so the Gujarati line needs
  > a native check before it is added), ગણેશ સ્થાપન leaves the Pithi programme line, and Bhojan moves before sunset if
  > the family keeps chauvihar.

### S09-2 (could): the family line in Devanagari
- **Field:** the wedding card's foot, "दर्शनाभिलाषी" over “The Rai family” (concept and `events[wedding].notes`).
- **Problem:** दर्शनाभिलाषी is the Hindi section head, and the deck's line under it is "दर्शनाभिलाषी: समस्त शर्मा परिवार"
  (`functions.WEDDING.hi.lines[11]`). An English family name under a Hindi head reads as a half-translation.
- **Fix:**
  - Add a script line:

    | key | value |
    |---|---|
    | card | wedding |
    | role | compliments |
    | script | Devanagari |
    | lang | hi |
    | text | समस्त राय परिवार |
    | transliteration | Samast Rai parivar |
    | meaning | the whole Rai family (under दर्शनाभिलाषी) |
    | source | copy-deck.json functions.WEDDING.hi.lines[11], with the family's surname |

  - Concept: "दर्शनाभिलाषी over “The Rai family”" becomes "दर्शनाभिलाषी over समस्त राय परिवार".
  - Event note: "दर्शनाभिलाषी and “The Rai family” close the card." becomes "दर्शनाभिलाषी and समस्त राय परिवार close the
    card."

### D18-2 (could): say where the godhuli time comes from
- **Field:** `events[wedding].notes`.
- **Problem:** Every published list gives Sunday, 23 May 2027 a morning lagna only (Mula):
  - VedicFeed, 6:06–7:41 am;
  - GaneshaSpeaks, 5:58–7:38 am;
  - Astroica, 5:46–7:42 am;
  - FNP Venues, 6:02–7:41 am.

  calendar-2027.md's "an evening muhurat reads naturally" is a remark about comfort, not a published window. Godhuli is
  the evening lagna many Rajasthani and Marwari families take on a vivah date, so the card is right, but a reviewer
  checking the lists will ask.
- **Fix:** Add to the note: "Published lists give 23 May a morning lagna only (Mula, about 6:00–7:41 am); godhuli is the
  evening lagna Marwari families take on a vivah date, and the family’s pandit confirms 7:15 pm."

### D18-3 (could): Jyeshtha
- **Field:** `risks`.
- **Problem:** 23 May 2027 falls in Jyeshtha by North (purnimanta) reckoning, about 21 May to 19 June 2027 (Jyeshtha
  Purnima is 18 June). Many North Indian and Marwari families will not marry a first-born child in Jyeshtha. The
  lists still carry the date, because the rule depends on birth order.
- **Fix:** Add risk "(7) 23 May 2027 falls in Jyeshtha (North reckoning, about 21 May to 19 June 2027): many Marwari
  families will not marry a first-born child in Jyeshtha; the family’s pandit decides."

### D19-2 (could): Jyeshtha, and the 13
- **Field:** `risks`.
- **Problem:**
  - Sunday, 13 June 2027 is in Jyeshtha (North reckoning, as D18-3), and the same first-born rule applies.
  - The card's hero is a 420 px "13". culture-type.md §5.3 is right that India has no pan-Indian unlucky number, but
    for some UP families thirteen recalls terahvin, the thirteenth-day rite after a death.
  - Most families will not mind, but the gallery sample need not raise the question.
- **Fix:** Add risk:

  > (6) 13 June 2027 falls in Jyeshtha (North reckoning, about 21 May to 19 June 2027), when many UP families will not
  > marry a first-born child, and for some UP families a large 13 recalls terahvin. If the sample should avoid both,
  > use Sunday, 16 May 2027 (North consensus, Vaishakha): MAY 2027 on the band, 16 as the numeral, iso 2027-05-16 on
  > both cards, and the pheras time rechecked.

  No other slate design uses 16 May.

### D19-3 (could): room for an optional Ganesh line
- **Field:** `risks`.
- **Problem:** The design is UNIVERSAL, so it rightly prints no invocation (culture-type.md §5.4). But it is "set here
  for a Hindi-speaking family" and prints Baraat, Pheras and शुभ विवाह, and almost every Kanpur Hindu card opens with
  ॥ श्री गणेशाय नमः ॥. The family will ask where it goes.
- **Fix:** Add risk "(7) The Hindi-family version may switch on the app’s optional ॥ श्री गणेशाय नमः ॥ (copy-deck.json
  invocations[0]) in Hind at 36 px at y 76–112, above the chipboard; the universal sample prints none."

## Verdicts on the slate's open questions

**S08 risks (1), the name "Sanjhi": keep "Sanjhi Cutwork".**
- brief.md §3.8 lists Sanjhi stencils among the open North Indian lanes.
- The word names the craft and is never printed on a card.
- The design already keeps out Krishna, Radha and the Pitru Paksha context.
- The fallback "Kagaz Kaat" is not needed.

**D18 risks (3), cutting a pichhwai: acceptable for a Vaishnav family.**
- met:65576 is a CC0 museum painting, not a cloth in worship.
- My own crop of the frieze shows only cows and calves: the herders, the sun face and the sky band all lie outside it.
- Cows coming home are the Gopashtami picture itself and sit naturally on a Pushtimarg card.
- Keep risk (1)'s check at 100% and the provenance line (Deccan, Aurangabad (?); never Nathdwara).

**S07 risks (6): see S07-1.** The Ganesh invocation is right for the Desai–Trivedi sample.

**D17 risks (6) and D20 risks (3): leaving Konkani out is right.** It stays out until a native writer supplies it.

**D16 risks (6), Ramadan: the note is right.** About 28 January to 26 February 2028, per the calendar.

## What was checked and is right

### Script lines (31 lines across six designs): all correct
S10, D16 and D20 set no script lines.

- **Sources:** every line matches its cited copy-deck source character for character. All are NFC, with no ZWJ, ZWNJ,
  colon or pipe.
- **Invocations:** the visarga is U+0903 in the three Devanagari Ganesh lines (S08, S09, D18) and U+0A83 in S07's
  Gujarati line, never a colon. The dandas are U+0965 with spaces. `lang sa` on all four is right: the line is
  Sanskrit.
- **Gujarati (S07):**
  - ળ U+0AB3 in હસ્તમેળાપ; long ū in મુહૂર્ત.
  - Anusvara in મંડપ and સમારંભ.
  - Conjuncts ગ્ન, સ્થ, ર્ત, સ્ત and સ્ન are plain virama sequences.
  - The middle dots (U+00B7) in the Pithi programme line are spaced.
- **Hindi (S08, S09, D17, D18, D19):**
  - श्री, ल्दी, ध्या, प्री, स्वा and र्श are plain virama sequences.
  - In पढ़ि and पढ़े, ढ़ is U+0922 U+093C.
  - Kabir's dandas are U+0964 and U+0965.
  - रविवार is right for Sunday, 13 June 2027.
- **Transliterations and meanings:** all right. Pritibhoj, Sangeet Sandhya, Swagat Samaroh, Sneh Milan, Darshanabhilashi
  and Shubh vivah ki tithi are glossed accurately.

### Dates, weekdays, order and windows
Every `date_line` matches its iso date and weekday, every weekday in the concepts and notes is right, and no event falls
in an avoided window.

| design | wedding date | calendar and windows | suite |
|---|---|---|---|
| S07 | Sun 31 Jan 2027 | Gujarat consensus; after Kamurta (ends 14 Jan). Hast Melap at 7:21 pm is inside all four published windows (Kundli GPT 5:59–7:34 pm; GaneshaSpeaks to 7:31 pm; Vaya 7:33 pm; InstaAstro 7:34 pm). | Mehndi Wed 27 → Pithi (with Ganesh Sthapan and Mandap Muhurat) Fri 29 → Garba Sat 30 → wedding Sun 31 → Sneh Milan Mon 1 Feb in the groom's city: a Gujarati order. |
| S08 | Fri 23 Apr 2027 | North consensus; after Meen Kharmas (ends 14 Apr); Vaishakha. The time is S08-1. | 21–24 Apr, Reception in Delhi the day after. |
| S09 | Sun 12 Dec 2027 | North consensus; the last Sunday before Kharmas (16 Dec); Margashirsha. No published list gives a time window, so 10:30 pm stays the family's draft, as the note says. | 9–13 Dec. |
| S10 | Sat 12 Feb 2028 | North consensus; clear of Holashtak 2028 and Lent (from 1 Mar). | Wed 9 to Sun 13 Feb. |
| D16 | Sat 5 Feb 2028 | North consensus and Christian window-clear. | Stamps Thu 3, Fri 4, Sat 5, Sun 6 Feb are right. |
| D17 | Sat 20 Nov 2027 | North consensus (Chaturmas ends 10 Nov) and before Advent (28 Nov): right for both families. | — |
| D18 | Sun 23 May 2027 | North consensus. Godhuli at 7:15 pm against a computed Bikaner sunset of 7:23 pm is right. See D18-2 and D18-3. | — |
| D19 | Sun 13 Jun 2027 | North consensus; before Shukra asta (6/7 Jul) and Chaturmas. No published night window was found, so 11 pm stays a draft. See D19-2. | — |
| D20 | Sat 8 Jan 2028 | Christmas season, clear of Advent and Lent. Kharmas does not apply. | — |

### Times
- **Ceremonies take "at":**
  - Jaan Aagman, Hast Melap, the Pithi ("Beginning at 9:30 in the morning") and Haldi;
  - Baraat and Pheras;
  - "Ceremony at 6:30 pm" (S10, D17);
  - "Nuptial Mass at 4 pm".
- **Parties and meals take "from" or "to follow":**
  - "Bhojan from 8:30 pm" and "Raas-Garba from 8:30 at night · Dinner";
  - "From 3 in the afternoon · Hi-tea";
  - "From 7:30 in the evening" and "From 8 at night";
  - "Reception from 7:30 pm";
  - "Dinner under the stars" and "Brunch / Lunch to follow".
- **Hours are customary:**
  - Haldi and Pithi from 9:30 to 11 am;
  - Mehendi at 3 pm;
  - Sangeet and Garba from 7:30 to 8:30 pm;
  - receptions from 7:30 to 8 pm;
  - a Goan Nuptial Mass in the afternoon.

### Communities, headlines, invocations, names
- **S07:** the headlines are the community's own: Shubh Lagna, Pithi, Garba, Sneh Milan, and the Gujarati programme
  words. The parents carry the -ben and -bhai forms. The Panetar and Gharchola, the Kanku party plot, chaniya choli
  and kediyu are all authentic.
- **S08:** Goyal and Bansal are two different Agarwal gotras, a proper match. Pritibhoj and Sangeet Sandhya are right.
- **S09:** Swagat Samaroh is from the deck.
- **S10:** the Parsi names (Zenobia, Delnaz, Farokh Mistry) and Sindhi names (Neil, Jyoti, Haresh Advani) are
  plausible. It carries no invocation and uses the neutral "Ceremony".
- **D18:** Rathi and Daga are Bikaner Maheshwari surnames; the Ganesh line is the Marwari default.
- **D20:**
  - The names are Goan, with the Portuguese "Conceição".
  - Fathers come first, as culture-type.md §4.1's Goan sample has it.
  - "Nuptial Mass" is used, with "With the blessings of the Lord" under a plain drawn cross: the only blessing line in
    the nine, and correctly so.
- **All nine:**
  - Each card uses one honorific system.
  - The hashtags are CamelCase, 24 characters or fewer, with no year.
  - The universal and interfaith cards (S10, D16, D17) carry no invocation (culture-type.md §5.4).

### Venues
No search turned up any of these names: Kanku Party Plot, Lehar Banquets, Yamuna Pulin Lawns, Kesar Kunj Banquets,
Resham Bagh Lawns, Mrigdav Banquets, The Seaface Lawns, Sea Breeze Court, Neptune Hall, The Moonstone Room, Sonar Dunes
Camp, Neelkamal Lawns, Ratan Bagh Haveli, Aamrai Lawns and the Church of Our Lady of the Seven Joys.

The nearest real names are different enough:
- Kamuba Party Plot (Ahmedabad);
- Neelkanth Lawn (Lucknow);
- Vrindavan Lawn (Kanpur);
- Sea Green Lawns (Malad, not Marine Drive);
- the Sea Breeze buildings in Juhu and Bandra (none on Marine Drive).

Goyal Niwas and Rai Niwas are family homes. Every address is a real locality or road and short: Sindhu Bhavan Road,
Satellite, Alkapuri, Mathura-Vrindavan Marg, Krishna Nagar, Pitampura, Sigra, Mahmoorganj, Sarnath, Marine Drive,
Churchgate, Worli Sea Face, Sam Road, Gomti Nagar Extension, Jaipur Road (Bikaner), Civil Lines (Kanpur) and Siolim,
Bardez.

### Colours, motifs, symbols
- **No figures:** no deity is drawn. S08 keeps Krishna and Radha out of the Sanjhi grove, and D18's crop holds only
  cows.
- **Christian and civic marks:** D20's cross is plain (no crucifix, rays or doves). D16 has no State Emblem, "India",
  "Postage" or face value. S10 names no real building.
- **Colour signals:** D19's red Sunday numeral matches Indian wall calendars. S07's red-and-white Panetar ground and
  S08's sindoor, turmeric, henna, night and aubergine underlays follow the suite colour code.
- **Dark grounds:**
  - D18's wedding ground: D18-1.
  - S09's Haldi board: S09-1.
  - S09's charcoal and S10's ink-blue Sangeet boards and D16's night-blue destination card are fine: dark grounds for a
    Sangeet or a universal card are what the brief allows.

## Method and sources

**Computation**
- Weekdays, code points, NFC and cross-field consistency (concept against people and events) were checked with small
  scripts on copies of the nine designs in the scratchpad.
- Sunrise and sunset use the NOAA general solar position algorithm (zenith 90.833°, IST):
  - Sam on 5 Feb 2028: 6:32 pm;
  - Bikaner on 23 May 2027: 7:23 pm;
  - Mathura sunrise on 24 Apr 2027: 5:47 am.
- Contrast is WCAG 2.x relative luminance.
- The Jyeshtha span was cross-checked against mean lunar phases.

**Limits**
- drikpanchang.com and vedicfeed.com could not be fetched from this session, so muhurat windows come from search
  results that quote them.

**Muhurat windows**
- 23 Apr 2027:
  - [Kundli GPT 2027](https://kundligpt.com/shubh-muhurat/2027/marriage/);
  - [Shubh Panchang, 23 Apr 2027](https://shubhpanchang.com/calendar/2027-04-23);
  - [PanchangBodh, 23 Apr 2027](https://panchangbodh.com/hi/nakshatra-today?date=2027-04-23);
  - [Astroica 2027](https://www.astroica.com/vedic-astrology/shubh-muhurat/marriage-muhurat-2027.php);
  - [GaneshaSpeaks 2027](https://www.ganeshaspeaks.com/muhurat/2027/marriage-muhurat/).
- 24 and 25 Apr 2027 and 23 May 2027:
  - [FNP Venues](https://www.fnpvenues.com/?p=52548);
  - [InstaAstro 2027](https://instaastro.com/shubh-muhurat-2027/marriage/);
  - [VedicFeed, May 2027](https://vedicfeed.com/shubh-marriage-dates/may-2027/).
- 31 Jan 2027: [VedicFeed, January 2027](https://vedicfeed.com/shubh-marriage-dates/january-2027/), with Kundli GPT,
  GaneshaSpeaks and InstaAstro.
- 13 Jun and 12 Dec 2027:
  - [Tempora 2027](https://www.tempora.ltd/findings/marriage-muhurat-2027);
  - [PanchangBodh vivah 2027](https://panchangbodh.com/vivah-muhurat?year=2027);
  - [Drik Panchang 2027](https://www.drikpanchang.com/shubh-dates/shubh-marriage-dates-with-muhurat.html?year=2027).
- 5 Feb 2028: only a Suva (Fiji) computation was found
  ([Dekho Panchang](https://dekhopanchang.com/en/muhurta/marriage/2028/february/fiji)).

**Jyeshtha and the first-born rule**
- [Astrobix, prohibited periods](https://astrobix.com/hindi/366-marriage-muhurat.aspx);
- [Bhakti Bharat, Jyeshtha](https://www.bhaktibharat.com/amp/festival/jyestha-maas);
- [Patrika](https://www.patrika.com/worship-pooja-path/jyeshtha-me-kya-nahi-karna-chahiye-jyeshtha-me-kya-hota-hai-name-secret-not-do-elder-child-marriage-4-tuesday-work-19594379);
- [Drik Panchang, Jyeshtha Purnima](https://www.drikpanchang.com/purnima/jyeshtha/jyeshtha-purnima-date-time.html);
- [Hindu Blog, Jyeshtha month](https://www.hindu-blog.com/2010/06/marathi-jyeshta-maas-2010-jyeshtha.html?m=0).

**Navkar spelling**
- [Namokar Mantra, Wikipedia](https://en.wikipedia.org/wiki/Namokar_Mantra) (Svetambara नमो, Digambara णमो);
- [Oshwal Association, Navkar Mantra](https://oshwal.org.uk/wp-content/uploads/2024/09/2024-10%20-%20Navkar%20Mantra%20&%20Meaning.pdf).

**Venue searches (nearest real names)**
- [Kamuba Party Plot](https://www.wedmegood.com/wedding-venues/Kamuba-Party-Plot-576395);
- [Neelkanth Lawn](https://wedmegood.com/wedding-venues/Neelkanth-Lawn-And-Banquet-4725715);
- [Vrindavan Lawn, Kanpur](https://www.wedmegood.com/wedding-venues/Vrindavan-Lawn-568794);
- [Marine Lines lawns](https://www.venuelook.com/wedding-lawns-venues-in-mumbai/locality/marine-lines);
- [Sea Green Lawns](https://wedmegood.com/wedding-venues/Sea-Green-Lawns-36938);
- [Sarnath venues](https://www.wedmegood.com/vendors/varanasi/wedding-venues/sarnath/banquet-hall/);
- [Pitampura banquets](https://www.venuelook.com/wedding-banquet-halls-venues-in-delhi/locality/pitampura);
- [Sam dunes camps](https://thrillophilia.com/desert-camps-in-sam-sand-dunes);
- [Bikaner havelis](https://www.incredibleindia.gov.in/en/rajasthan/bikaner/rampuria-haveli);
- [Goa churches](https://www.goa.gov.in/what_to_see/churches/).

**Museum art**
- My own crops of met:65576 (frieze, border, whole) and cleveland:108090, checked against `catalog.json`.

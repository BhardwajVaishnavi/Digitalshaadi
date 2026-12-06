# Slate review: culture and calendar, part 1 (S02–S06, D11–D15)

Culture and calendar critic, 6 December 2026. Read against `art-direction/slate.json` as it stands today
(`check-slate.cjs --no-fonts`: ok, 0 problems, 0 warnings). slate.json was not edited.

Checked for each design: the community, region and tradition fit; headlines (the community's own function names) and
the order of the functions; the invocation; every `script_lines` entry, character by character (code points, NFC,
matras, conjuncts, nukta, visarga, dandas, chillus, ZWJ/ZWNJ, transliteration, meaning, source path); names, honorifics
and parents' lines; dates (weekdays, the region's muhurat lists in `calendar-2027.json`, the windows each tradition
avoids, order and spacing); times (customary hour, "at" for a ceremony, prayer-relative for Muslim cards, "onwards" only
for parties and meals); venues (fictional, with short, real addresses); colours, motifs and symbols.

Severity follows PRODUCTION.md: **must** (a client would reject it, or a fact or cultural detail is wrong), **should**
(a professional would fix it before release), **could** (polish).

## Findings

| id | sev | design | field | problem (short) |
|---|---|---|---|---|
| D11-1 | must | Shagun Thaal | events[wedding].time_line | Pheras at 11:30 pm fall after 9 May 2027's muhurat closes (about 7:40 pm) |
| D11-2 | should | Shagun Thaal | events[wedding].venue | "Gulmohar Greens" is a real wedding-venue name |
| D12-1 | should | Kasavu & Cross | community | Says Syro-Malabar, Orthodox and Marthoma; every fact on the cards is Syro-Malabar Catholic |
| D12-2 | should | Kasavu & Cross | wedding + engagement, head | No blessing line under the cross |
| D15-1 | should | Two Scripts | events[wedding].time_line | Thursday 9.00–10.30 am is Kuligai (Gulika) |
| S03-1 | should | Lal Mejhe | people.bride_parents, groom_parents | "Shri" is the Hindi-belt spelling; Bengali cards write Sri (or Mr./Mrs.) |
| S05-1 | should | Bidri Inlay | wedding card, date | No "Insha’Allah" before the Nikah date |
| D11-3 | could | Shagun Thaal | events[engagement].time_line | Roka at 12:30 pm on a Wednesday sits in the printed Rahu kaal |
| S03-2 | could | Lal Mejhe | events[haldi].time_line | Bride's Gaye Holud at 7:30 am is very early after the groom's |
| S03-3 | could | Lal Mejhe | palette.per_function.sangeet | Black-oxide Sangeet ground: make the slate's own fallback the default |
| S05-2 | could | Bidri Inlay | people.bride.full | A Syed daughter is usually written "Syeda" |
| S05-3 | could | Bidri Inlay | palette | No non-black option for families who avoid black at a wedding |
| S06-1 | could | Kanchi Korvai | parents' honorifics vs Janavasam | Thiru./Tmt. with Janavasam and a kutcheri mixes two Tamil registers |
| S04-1 | could | Nani’s Phulkari | risks (4) | Says ਮਾਈਆਂ has an addak; it has none |
| D14-1 | could | Kalam & Madder | cards[wedding].headline | "Shubhalekha": Telugu cards spell it "Subhalekha" |
| D15-2 | could | Two Scripts | script_lines[engagement/title].transliteration | "Nichayathartham" vs the headline's "Nischayathartham" |
| D15-3 | could | Two Scripts | script_lines (invocation) | No உ on a Tamil-mandapam muhurtham card: offer it |

No script line needs a correction. S02 and D13 have no findings.

### D11-1 (must): pheras outside the date's muhurat
- **Field:** `events[wedding].time_line` "Baraat at 8 pm · Pheras at 11:30 pm" on Sunday, 9 May 2027.
- **Problem:** 9 May 2027 is a north consensus date, but its vivah muhurat is a daytime window that closes at about
  7:40 pm: VedicFeed 6:12 am–7:42 pm, GaneshaSpeaks 6:04 am–7:39 pm, FNP Venues 6:07 am–7:42 pm (Mrigashira); the
  Drik-style window starts at 2:07 pm. Mrigashira gives way to Ardra at about 8 pm in Delhi (PanchangBodh; my own lunar
  computation puts it at about 8:10 pm IST), and Ardra is not a marriage nakshatra. The night of 9 May has no window at
  all (the next is 13 May). Pheras at 11:30 pm are therefore outside any muhurat, which a Delhi family's pandit, or anyone
  who looks the date up, will see at once. (The 21 January 2028 pheras on S02 were checked the same way and are fine.)
- **Fix:** `time_line` "Baraat at 5 pm · Pheras at 6:45 pm" (34 characters), and the event note "Pheras inside 9 May's
  window, which closes at about 7:40 pm." If the design wants late-night pheras instead, move the wedding to
  "Friday, 7 May 2027" (iso 2027-05-07, on the north consensus list; VedicFeed's window 11:42 pm–6:12 am, Rohini) with
  "Baraat at 9 pm · Pheras at 11:50 pm", after confirming that window on a second list; update the concept text too.

### D11-2 (should): a real venue name
- **Field:** `events[wedding].venue` "Gulmohar Greens Farmhouse" (also quoted in the concept).
- **Problem:** "Gulmohar Greens" is a real wedding lawn (Sanand, Ahmedabad, listed on WeddingWire), and Delhi NCR has
  Gulmohar Farm (Sector 92, Gurugram) and Gulmohar Gardens (Rohini). The slate's rule is fictional venues.
- **Fix:** "Kachnar Greens Farmhouse" (kachnar is Delhi's spring-flowering bauhinia; no venue of that name turned up
  in Delhi listings), address "Chhattarpur, New Delhi" unchanged; change the name in the concept as well.

### D12-1 (should): the community string promises more than the cards hold
- **Field:** `community` "Kerala Syrian Christian (Syro-Malabar, Orthodox, Marthoma)".
- **Problem:** every fact on the cards follows the Syro-Malabar Catholic pattern: Manasammatham (the consent rite the
  Catholic parishes hold, culture-type.md §2.6) after Holy Qurbana with the banns read afterwards, the betrothal in the
  bride's parish and the wedding in the groom's (the Eastern Catholic norm, as the slate's risk (7) says), and a bride's
  parish dedicated to the Infant Jesus, a Catholic devotion no Orthodox, Jacobite or Marthoma church carries. Sold to an
  Orthodox or Marthoma family, the sample shows another church's customs.
- **Fix:** `community` "Kerala Syrian Christian (Syro-Malabar Catholic)". Add to `risks`: "Orthodox, Jacobite and
  Marthoma families swap the engagement headline and its Malayalam title for their own word for the betrothal (many
  cards simply say Betrothal or Engagement) and their own parish names."

### D12-2 (should): no blessing line
- **Field:** wedding and engagement cards, the line under the Nasrani cross (concept: the hosts follow the cross).
- **Problem:** brief §3.13 sets the Christian order as "Cross and blessing → hosts → …", and culture-type.md §2.6
  gives "With the blessings of the Lord" under a small drawn cross as the default. Neither card has it.
- **Fix:** add "With the blessings of the Lord" (text face, about 32 px, ink #3b3326) centred under the lotus on the
  wedding card, and on the Manasammatham card, which has room. The wedding card becomes thirteen lines, as S04 already
  is; find the space in the gap between the cross and the hosts, never by dropping a house name.

### D15-1 (should): muhurtham in Kuligai
- **Field:** `events[wedding].time_line` "Muhurtham 9.00 to 10.30 am" on Thursday, 9 December 2027.
- **Problem:** Thursday's Kuligai (Gulika) is 9.00–10.30 am in every printed Tamil daily calendar, and about
  9.22–10.49 am by Coimbatore's sunrise (about 6.30 am). Tamil families avoid marriage in Kuligai (whatever begins then
  is believed to repeat), and Kerala panchangams treat Gulika as inauspicious, and this couple has both sides.
- **Fix:** "Muhurtham 8.00 to 9.00 am": clear of Yamagandam, Kuligai and Rahu kalam by both the printed table and the
  local sunrise. Revati, the date's nakshatra, runs through the whole morning (from about 4.20 pm on 8 December to about
  5.40 pm on 9 December, Shukla Dashami to Ekadashi, by my computation).

### S03-1 (should): Bengali honorific spelling
- **Fields:** `people.bride_parents` "Smt. Mitali & Shri Prabir Basu", `people.groom_parents` "Smt. Sharmila & Shri
  Tapas Ghosh".
- **Problem:** "Shri" is how the Hindi belt romanises শ্রী; Bengali families write "Sri" (as in the bride's own name,
  Srijita), and culture-type.md §4's Bengali sample uses "Mrs. … & Mr. …". The slate's rule is honorifics as the
  community writes them.
- **Fix:** "Smt. Mitali & Sri Prabir Basu" and "Smt. Sharmila & Sri Tapas Ghosh" (or, following §4, "Mrs. Mitali &
  Mr. Prabir Basu" and "Mrs. Sharmila & Mr. Tapas Ghosh").

### S05-1 (should): "Insha’Allah" before the Nikah date
- **Field:** the Nikah card's date line ("Saturday, 18 December 2027"; concept and risk (6)).
- **Problem:** brief §3.10 orders the Nikah card "… parents → ‘Insha’Allah’ and the date → prayer-relative time …"
  (culture-type.md: "Insha’Allah before the date is common"); the slate goes straight to the date.
- **Fix:** add "Insha’Allah" as its own short line directly above the date on the Nikah card (and on the Walima card if
  it fits). To keep the date above y 1300, take the star from 360 to 320 px, which risk (1) already allows.

### D11-3 (could): Roka in Rahu kaal
- **Field:** `events[engagement].time_line` "At 12:30 pm · Lunch to follow" on Wednesday, 3 February 2027.
- **Problem:** Wednesday's Rahu kaal is 12.00–1.30 pm in the printed table (about 12.39–2.01 pm by Delhi's sunrise);
  many Punjabi families have the pandit set the roka tilak outside it.
- **Fix:** "At 11:30 am · Lunch to follow".

### S03-2 (could): Gaye Holud hour
- **Field:** `events[haldi].time_line` "At 7:30 in the morning".
- **Problem:** the bride's Gaye Holud follows the groom's: the turmeric he was touched with comes from his house (in
  Behala) with the tattwa. 7:30 am leaves the groom's side a pre-dawn ceremony plus the drive across Kolkata. (Dodhi
  Mongol stays at dawn and off the card.)
- **Fix:** "At 9 in the morning".

### S03-3 (could): black at a Bengali wedding
- **Field:** `palette.per_function.sangeet.ground` #211f1c (black oxide).
- **Problem:** the slate's own risk (7) says some Bengali families avoid black at a wedding and keeps #1d2b25 ready.
  A sample in the gallery is the default most families will take.
- **Fix:** make #1d2b25 the Sangeet ground (ink #efe7d7 at 12.0:1, accent #d9b866 at 7.7:1) and offer black oxide as
  the option; reword risk (7) to match.

### S05-2 (could): Syeda
- **Field:** `people.bride.full` "Areeba Hussaini".
- **Problem:** her father is "Janab Syed Mujtaba Hussaini" and the groom is "Syed Adnan Quadri"; a Syed family in
  Hyderabad usually writes the daughter as "Syeda" when the son carries "Syed".
- **Fix:** `bride.full` "Syeda Areeba Hussaini" (the first name stays Areeba; "Areeba with Adnan" is unchanged).

### S05-3 (could): a non-black option
- **Field:** `palette` (gunmetal #1e1d21 on the Nikah, Manjha and Walima; #231e1d on the Dholki).
- **Problem:** Bidri black is the concept and reads as metal, not mourning, but many South Asian Muslim families,
  Shia families above all, keep black away from a wedding.
- **Fix:** add to the palette notes and risks: a ready variant of the Nikah and Walima on the Mehndi's green patina
  #173a2e (ink #ece8e0 at 10.2:1, silver inlay) for families who avoid black.

### S06-1 (could): two Tamil registers
- **Fields:** `people.bride_parents` / `groom_parents` (Thiru. … & Tmt. …) with `events[reception].time_line`
  "Janavasam at 5.30 pm · Varaverpu from 6.30 pm" and the veena kutcheri.
- **Problem:** Thiru./Tmt. is the register of most non-Brahmin Tamil cards (culture-type.md §4), while Janavasam is the
  Tamil Brahmin (Iyer and Iyengar) name for the groom's eve procession and a kutcheri is mostly a Brahmin-family custom.
  A Chennai client will read the card as two communities at once.
- **Fix:** either `bride_parents` "Sri S. Venkatesan & Smt. V. Uma" and `groom_parents` "Sri R. Krishnan &
  Smt. K. Kalyani", or keep Thiru./Tmt. and set the reception `time_line` to "Mappillai Azhaippu at 5.30 pm · Varaverpu
  from 6.30 pm" (the two parts already stack on two lines).

### S04-1 (could): the shaping note names a mark that is not there
- **Field:** `risks` (4) "check ਮਾਈਆਂ (bindi and addak) and ਮਹਿੰਦੀ (tippi) at 300%".
- **Problem:** ਮਾਈਆਂ is ਮ ਾ ਈ ਆ ਂ: one bindi on the final ਆ and no addak (ੱ). The designer would look for a mark that
  does not exist. (The slate's text itself is right.)
- **Fix:** "(4) Gurmukhi shaping: check ਮਾਈਆਂ (the bindi on ਆਂ; there is no addak) and ਮਹਿੰਦੀ (the sihari before ਹ,
  and the tippi) at 300%."

### D14-1 (could): Subhalekha
- **Fields:** `cards[wedding].headline` "Shubhalekha" and the wedding title line's `transliteration` "Shubhalekha".
- **Problem:** Telugu usage writes శుభలేఖ "Subhalekha" in English (K. Viswanath's film Subhalekha; printers' cards),
  as the design itself writes "Srirastu Subhamastu". "Shubhalekha" reads as a Hindi-belt transliteration.
- **Fix:** headline "Subhalekha"; script line (wedding, title) transliteration "Subhalekha".

### D15-2 (could): one spelling
- **Field:** `script_lines` (engagement, title, நிச்சயதார்த்தம்) `transliteration` "Nichayathartham".
- **Problem:** the card's headline is "Nischayathartham" (culture-type.md §3.3 spells it so); the two disagree.
- **Fix:** transliteration "Nischayathartham".

### D15-3 (could): offer உ
- **Field:** `script_lines` (no invocation on either card).
- **Problem:** the wedding is a Hindu muhurtham in a Tamil kalyana mandapam, and Tamil cards almost always open with
  உ (culture-type.md §2.2). The couple-invites, no-invocation stance is valid for a modern UNIVERSAL card, but the Tamil
  family may want it.
- **Fix:** offer it as the family's opt-in: script line `{ card: "wedding", role: "invocation", script: "Tamil",
  lang: "ta", text: "உ", transliteration: "U (pillaiyar suzhi)", meaning: "the auspicious first mark, for Ganesha",
  source: "copy-deck.json invocations[9] (culture-type.md §2.2)" }`, set small at the head of the specimen column.

## What was checked and is right

### Script lines (44 lines across the ten designs): all correct
Every line is NFC, uses only its script's characters and matches its source in copy-deck.json or culture-type.md.
Spot points: Devanagari visarga U+0903 in नमः (S02, D11) and Bengali visarga U+0983 in নমঃ (S03), never a colon;
double dandas U+0965 in ॥ श्री गणेशाय नमः ॥, ॥ श्री गणेश प्रसन्न ॥ and the Telugu honorifics చి॥ల॥సౌ॥ / చి॥; the Bengali danda
U+0964 at the end of পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।; য় stored as U+09AF + U+09BC (the NFC form: U+09DF is a
composition exclusion) in প্রজাপতয়ে, গায়ে, হৃদয়ে, নিমন্ত্রণের…; Gurmukhi ਮਾਈਆਂ (bindi), ਮਹਿੰਦੀ (sihari, tippi), ਜਾਗੋ;
ੴ alone on S04; the Arabic Bismillah with Arabic ه and ي, and the Urdu lines with keheh ک, Farsi yeh ی, heh goal ہ,
tteh ٹ, do-chashmi ھ and yeh barree ے; Tamil pulli in சுப முகூர்த்தம், வரவேற்பு, நிச்சயதார்த்தம்; Malayalam
മനസ്സമ്മതം (two viramas, no chillu needed) and ശുഭമുഹൂർത്തം with the atomic chillu ർ U+0D7C; no ZWJ or ZWNJ anywhere,
and none is needed. Every font named for these designs covers its lines (cmap check), and every source path resolves.

### Dates, weekdays, order and windows
All 35 date lines carry the right weekday. Every Hindu wedding and engagement is on its region's list in
calendar-2027.json and clear of that tradition's windows:
- **S02** (north): Mehendi Tue 18, Sangeet Wed 19, Haldi Thu 20, wedding Fri 21, reception Sat 22 January 2028, after
  Kharmas ends (15 January). 21 January's window on the Drik-family lists runs 12:54 pm to 7:14 am on 22 January
  (Anuradha), so "Pheras at 11:15 pm" is inside it.
- **S03** (bengal): Mehendi Wed 10, Sangeet Thu 11 (Saraswati Puja; no clash for an evening Sangeet), Gaye Holud and
  Biye Fri 12 February 2027 (28 Magh 1433, consensus), Bou Bhaat Sun 14 after Kalratri on the 13th. The 8:42 pm lagna
  could not be checked against a 1433 lagna table (none was found online); it stays the family's draft.
- **S04** (Sikh, no muhurat): Maiyan Thu 18, Mehndi Fri 19, Jaggo Sat 20 at night, Anand Karaj Sun 21 in the morning
  (Milni 8:30, Anand Karaj 9:30, langar), reception Mon 22 November 2027. Guru Nanak's Gurpurab falls about a week
  earlier.
- **S05** (Muslim): Dholki Tue 14, Manjha Wed 15, Mehndi Thu 16, Nikah Sat 18, Walima Sun 19 December 2027 (Walima after
  the Nikah; about 19 Rajab 1449, clear of Ramadan from about 28 January 2028 and of Muharram). Prayer times in
  Hyderabad mid-December (my computation, Hanafi Asr): Asr about 4:10 pm, Maghrib about 5:45 pm, Isha about 7:00 pm, so
  "after Asr, 4:30 pm", "after Maghrib, 6:30 pm" and "after Isha, 8:30 pm" all hold.
- **S06** (tamil): Mehendi and Kutcheri Wed 3, Janavasam and Varaverpu Thu 4 (the eve, as Tamil families hold it),
  Mangala Snanam Fri 5 at 6 am, Muhurtham Fri 5 November 2027 (Aippasi; valarpirai consensus; Uttara Ashadha). Friday's
  9.00–10.30 am is clear of the printed table (Kuligai 7.30–9.00, Rahu 10.30–12.00); by Chennai's sunrise Rahu begins
  about 10.25, so the family's purohit should confirm the end of the window (no change asked).
- **D11** (north): Roka Wed 3 February 2027 (north engagement consensus), wedding Sun 9 May 2027 (consensus; the time
  is D11-1).
- **D12** (Christian): Manasammatham Sat 11 September 2027, after the Ettu Nombu (1–8 September), banns on the Sundays
  between, Holy Matrimony Sat 16 October 2027 (window-clear list), outside Lent and Advent.
- **D13** (maharashtra): Sakharpuda Sun 14 March 2027, Shubhvivah Sat 22 May 2027 (Marathi consensus), before
  Simhastha closes the Marathi lists on 26 June 2027; 11:35 am is clear of Saturday's Rahu kaal (9.00–10.30).
- **D14** (telugu): Nischitartham Wed 10 February 2027 (after Pushya masam, 8 January–6 February), wedding Wed 10 March
  2027 (Phalguna, consensus). Jeelakarra Bellam at 10.32 am is clear of Rahu kalam (12.00–1.30), Yamagandam (7.30–9.00)
  and the Wednesday durmuhurtham (about 11.54–12.42), in Uttara Bhadrapada.
- **D15** (tamil and kerala): Nischayathartham Wed 20 October 2027 (Tamil consensus, Aippasi), wedding Thu 9 December
  2027 (Tamil valarpirai and Kerala consensus; Karthigai and Vrischikam, before Margazhi). The hour is D15-1.

### Communities, headlines, invocations, names
- Headlines are each community's own: Shubh Vivah, Haldi, Mehendi, Mahila Sangeet, Aashirwad Samaroh (S02); Shubho
  Bibaho, Gaye Holud, Mehendi, Sangeet Sondhya, Bou Bhaat (S03); Anand Karaj, Maiyan, Mehndi, Jaggo, Reception (S04);
  Nikah, Manjha, Mehndi, Dholki, Dawat-e-Walima (S05); Muhurtham, Mangala Snanam, Mehendi, Kutcheri, Varaverpu (S06);
  Roka, Manasammatham, Sakharpuda, Nischitartham, Nischayathartham for the engagements.
- Invocations: ॥ श्री गणेशाय नमः ॥ (S02, D11), ওঁ প্রজাপতয়ে নমঃ (S03), ੴ alone (S04), the typed Bismillah (S05, Nikah and
  Walima only; the family evenings carry none), உ (S06), ॥ श्री गणेश प्रसन्न ॥ (D13), శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు (D14).
  D12's blessing is D12-2; D15 is D15-3.
- Names and honorifics: Smt./Shri (S02, Hindi belt); Sardarni/Sardar with Kaur and Singh (S04); Janab/Mohtarma, father
  first (S05); Tamil initials, the wife taking the husband's initial (V. Janani, K. Aravind, V. Uma, K. Kalyani) (S06);
  Mrs./Mr. (D11); house names under each parent (D12, and the Malayali side of D15); Sau./Shri. with चि. सौ. कां. and
  चि. (D13); family name first, Sri/Smt., చి॥ల॥సౌ॥ / చి॥ (D14). No design prints a blessings line for elders, and none is
  in the slate.
- Times: ceremonies take "at" or a window (Pheras, Lagna, Anand Karaj, Muhurtham, Shubhmuhurt, Jeelakarra Bellam,
  Holy Matrimony); the Nikah, Manjha and Mehndi are prayer-relative; "onwards" appears only on S02's Sangeet and
  reception and S03's Bou Bhaat feast.

### Venues
All venue names were searched and none was found as a real venue except D11's (D11-2): Kesariya Vatika Marriage Lawns
and Amaltas Banquet Hall (Patna); Kadambini Banquets and Sudhamoyee Smriti Bhavan (Kolkata); Gurdwara Sri Guru Har Rai
Sahib, Model Town Extension, and Bagh-e-Punjab Banquet Lawns (Ludhiana, Jalandhar); Gulshan-e-Deccan Hall and Zafraan
Gardens (Hyderabad); Thirumagal Kalyana Mandapam and Kalaivani Hall (Chennai); St. Ephrem’s Church, Changanassery and
Infant Jesus Church, Thiruvathukkal; Shubhada and Swanand Mangal Karyalaya (Pune); Sri Satya Convention and
Krishnaveni Function Hall (Vijayawada); Sri Valli Kalyana Mandapam (Coimbatore). Every address is a real locality,
short enough for the card.

### Colours, motifs, symbols
No deity, Guru, Khanda, Golden Temple, swastika, Om-as-ornament or currency is drawn; S05 has no figurative art and no
Quranic calligraphy as ornament; D12's cross is the drawn Nasrani cross on a lotus (never †); D14's palampore crops
hold no bird or animal; S06 and D15 use no black. Black appears only on S03's Sangeet (S03-3) and as S05's Bidri
gunmetal (S05-3).

## Method and sources
- Weekdays, script code points, NFC, font coverage and source paths were checked with small scripts in the scratchpad
  (`work/culture-review/`). Nakshatra and tithi times are my own low-precision lunar computation (Lahiri ayanamsa),
  good to about ten minutes; prayer times are computed for Hyderabad (Hanafi Asr).
- drikpanchang.com and vedicfeed.com could not be fetched from this session (outside the allowed network), so the
  muhurat windows come from search results quoting them.
- Muhurat windows: [VedicFeed, May 2027](https://vedicfeed.com/shubh-marriage-dates/may-2027/),
  [GaneshaSpeaks 2027](https://www.ganeshaspeaks.com/muhurat/2027/marriage-muhurat/),
  [FNP Venues](https://www.fnpvenues.com/?p=52548),
  [PanchangBodh, 8 May 2027](https://panchangbodh.com/nakshatra-today?date=2027-05-08),
  [Drik Panchang 2027](https://www.drikpanchang.com/shubh-dates/shubh-marriage-dates-with-muhurat.html?year=2027),
  [Velvet Knot 2028](https://velvetknot.in/marriage-dates-2028/),
  [BirthAstro 2028](https://www.birthastro.com/shubh-dates/auspicious-hindu-marriage-dates-2028),
  [AstroVidhi 2028](https://www.astrovidhi.com/muhurat/vivah-muhurat-2028/).
- Kuligai and marriage: [tamildot, Thursday Kuligai](https://tamildot.com/?p=4821),
  [templesinindiainfo, Kuligai](https://templesinindiainfo.com/?p=40589).
- Venues: [Gulmohar Greens, WeddingWire](https://weddingwire.in/wedding-lawns-farmhouses/gulmohar-greens--e62738),
  [Gulmohar Farm, Gurugram](https://wedmegood.com/wedding-venues/Gulmohar-Farm-25073555),
  [Gulmohar Garden, Rohini](https://venuemonk.com/venues/Delhi/gulmohar-garden-rohini).
- Gaye Holud: [Wikipedia](https://en.wikipedia.org/wiki/Gaye_holud),
  [WeddingWire, Bengali wedding](https://www.weddingwire.in/wedding-tips/bengali-wedding--c2477).
- Kerala Christian betrothal and parish custom: [Kerala Tourism](https://www.keralatourism.org/christianity/marriage-system/22),
  [Knanayology Q&A](https://knanayology.org/?p=7646).

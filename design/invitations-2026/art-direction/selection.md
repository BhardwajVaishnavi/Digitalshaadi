# Slate selection: S02 to D20

The art director's selection for the 2026–27 collection, 6 December 2026. This file explains
`art-direction/slate.json`: which of the 28 proposals each design is built from, what I changed and why, every
date and the calendar list it comes from, how the nineteen cover the collection's requirements, and the one
proposal I did not use.

**Checker.** `node design/invitations-2026/tools/check-slate.cjs`, with the Google Fonts lookups, on the final
slate: `ok: true`, **0 problems, 0 warnings**. Its counts:

- site styles across S01–D20: ROYAL 5, TRADITIONAL 3, ILLUSTRATED 3, FLORAL 2, MODERN 3, MINIMAL 4;
- every score preset used one to three times across S01–D20;
- Cormorant and Pinyon Script in S01 only;
- 5 designs on museum art;
- 16 of the nineteen with a prominent line in an Indian script (the checker needs 7);
- 4 of the twenty on warm ivory or cream paper.

There are no warnings to answer, so `slate.json` carries no `warning_answers`. Section 7 lists the choices a
reviewer may still question, with the reasons.

**Calendar.** Every date comes from the consolidated calendar the task names: `research/notes/calendar-2027.json`
in the scratchpad research folder. A byte-identical copy now also sits in `design/invitations-2026/research/notes/`.
The calendar existed when I allocated the dates, so the researchers' part files (`_calendar-north-west.json`,
`_calendar-east-south.json`) were not used.

- Every Hindu wedding is on its region's `recommended` list with `suite_week_ok: true`. It is also on the
  region's `consensus` list, which the checker tests.
- Every Hindu engagement is on its region's `consensus` list. D11's Roka is also on `engagement_consensus`.
- The Sikh, Muslim and Christian weddings are on `recommended.sikh`, `recommended.muslim` and
  `recommended.christian`.
- No function falls in a window its own tradition avoids. For a Hindu design that means its region's
  `avoid_windows`; Muslim and Christian designs use `muslim.avoid_windows` and `christian.avoid_windows`; the Sikh
  list is empty.
- The UNIVERSAL designs are held to the lists their dates come from:
  - the north windows for S10, D16, D17 and D19, plus the Christian windows for D16 and D17;
  - the Tamil and Kerala windows for D15.

**Also read.** Two sources changed the slate after the first allocation (section 2):

- `art-direction/notes/S01-review-culture.md`, the pilot's culture review, dated 6 December 2026;
- the film engine itself (`films/make-film.cjs` and `films/_engine/invite.js`).

## 1. The nineteen at a glance

| id | title | from (base first) | tradition · community | style | ground | type (display / text / Indian script) | art | score · transition | wedding |
|---|---|---|---|---|---|---|---|---|---|
| S02 | Kalava Knot | cd-a-01 | HINDU · North Indian Hindu, Hindi belt | TRADITIONAL | ivory cotton `#f7efe1` | Bodoni Moda / Rozha One | vector | bhupali-santoor · fade | Fri 21 Jan 2028 |
| S03 | Lal Mejhe | cd-b-01, cd-a-02 | HINDU · Bengali Hindu | ILLUSTRATED | red oxide floor `#8b2a1e` | Fraunces / Tiro Bangla / Galada | vector | khamaj-bansuri · mandala | Fri 12 Feb 2027 |
| S04 | Nani’s Phulkari | cd-b-03, cd-a-03 | SIKH · Punjabi Sikh | TRADITIONAL | surmai (kohl blue) `#29324a` | Alegreya SC / Alegreya / Tiro Gurmukhi | mixed (cleveland:119762, cleveland:107844) | pahadi-bansuri · arch cusped | Sun 21 Nov 2027 |
| S05 | Bidri Inlay | cd-a-04, cd-b-04 | MUSLIM · Deccani and Hyderabadi Muslim | ROYAL | gunmetal black `#1e1d21` | Marcellus / Amiri / Noto Nastaliq Urdu | vector | hijaz-qanun · arch pointed | Sat 18 Dec 2027 |
| S06 | Kanchi Korvai | cd-b-02, cd-a-05 | HINDU · Tamil Hindu | ROYAL | arakku lac red `#7a1b25` | Bodoni Moda / Tiro Tamil | vector | mohanam-veena · fade | Fri 5 Nov 2027 |
| S07 | Panetar & Gharchola | cd-b-05, cd-a-06 | HINDU · Gujarati Hindu | TRADITIONAL | Panetar white `#f3eee3` | Shrikhand / Rasa | vector | kafi-dholak · mandala | Sun 31 Jan 2027 |
| S08 | Sanjhi Cutwork | cd-b-06 | HINDU · North Indian Hindu, Braj Vaishnav families | FLORAL | white cut paper `#f3f1ea` | Libre Caslon Display / Libre Caslon Text / Rozha One | vector | bhupali-santoor · fade | Fri 23 Apr 2027 |
| S09 | Kinkhab Swatchbook | cd-b-07 | HINDU · North Indian Hindu with a Banarasi trousseau | ROYAL | stone-grey board `#e3e0d8` | Eczar / EB Garamond | museum (cleveland:107863, cleveland:108090, met:698602, cleveland:108099, cleveland:108171) | yaman-sitar · fade | Sun 12 Dec 2027 |
| S10 | Marine Drive Deco | cd-b-08, cd-a-08 | UNIVERSAL · City couples of any faith, inter-community and NRI | MODERN | rose lime plaster `#efd3cf` | Limelight / Jost | vector | charukeshi-santoor · fade | Sat 12 Feb 2028 |
| D11 | Shagun Thaal | cd-a-09 | HINDU · Punjabi Hindu | ILLUSTRATED | bridal red `#8e1b2c` | DM Serif Display / Figtree / Yatra One | vector | kafi-dholak · fade | Sun 9 May 2027 |
| D12 | Kasavu & Cross | cd-a-10 | CHRISTIAN · Kerala Syrian Christian | MINIMAL | kasavu off-white `#f4efe2` | Gilda Display / Forum / Noto Serif Malayalam | mixed (met:86139) | bilawal-chimes · fade | Sat 16 Oct 2027 |
| D13 | Paithani Shot Silk | cd-b-09, cd-a-11 | HINDU · Marathi Hindu | ROYAL | green shot silk `#24502f` | Yeseva One / Tiro Devanagari Marathi | vector | charukeshi-santoor · fade | Sat 22 May 2027 |
| D14 | Kalam & Madder | cd-b-10, cd-a-14 | HINDU · Telugu Hindu | FLORAL | palampore cotton `#e3c9a0` | IM Fell French Canon / Sorts Mill Goudy / Ramaraja | mixed (met:446817) | hamsadhwani-veena · fade | Wed 10 Mar 2027 |
| D15 | Two Scripts | cd-b-11 | UNIVERSAL · A Tamil family and a Malayali family | MINIMAL | specimen white `#f5f5f1` | Arima | type | mohanam-veena · fade | Thu 9 Dec 2027 |
| D16 | Postmark Edition | cd-a-12 | UNIVERSAL · Destination and NRI couples of any faith | MINIMAL | night blue `#1e2b42` | Gloock / Outfit | vector | pahadi-bansuri · fade | Sat 5 Feb 2028 |
| D17 | Two Inks | cd-a-13 | UNIVERSAL · A Hindu family and a Mangalorean Catholic family | MODERN | uncoated white `#f3f0e8` | Anek Devanagari | type | yaman-sitar · fade | Sat 20 Nov 2027 |
| D18 | Godhuli Bela | cd-b-12 | HINDU · Marwari and Rajasthani Vaishnav Hindu | ILLUSTRATED | pichhwai indigo `#1b1f2d` | Gilda Display / Vesper Libre | mixed (met:65576) | pahadi-bansuri · fade | Sun 23 May 2027 |
| D19 | Calendar Leaf | cd-b-13 | UNIVERSAL · Any Indian couple (Hindi by default) | MODERN | newsprint white `#f3f1eb` | Big Shoulders Display / Hind | vector | kafi-dholak · fade | Sun 13 Jun 2027 |
| D20 | Goan Azulejo | cd-b-14 | CHRISTIAN · Goan Catholic | MINIMAL | lime-wash white `#f1efe9` | Gloock / Crimson Pro | vector | bilawal-chimes · arch round | Sat 8 Jan 2028 |

27 of the 28 proposals are in the slate, as a base or as a graft. The only one not used is cd-a-07 (section 9).

## 2. Decisions that apply across the slate

1. **Base and graft.** The directors converged on eight ideas: phulkari, Gharchola, Paithani, Bombay Deco,
   Telugu kalamkari, the Bengali suite, the Tamil suite and the Muslim suite.
   - The base is the proposal with the stronger and more ownable device.
   - The graft is one to three specific things the other proposal did better: a headline, a time block, a type
     choice, a function detail or a transition.
   - Each graft serves the base's device; none adds a second device.

   Section 4 lists what I left out of each grafted proposal.
2. **The film is what the engine does today.** The engine moves only these things:
   - the camera's slow push-in;
   - a slight parallax between layers;
   - the text: names and card titles ink in left to right, other lines fade up, and a `divider` draws outward
     from its centre;
   - one shimmer pass over the names;
   - particles;
   - the transition between scenes.

   Several proposals asked for more: a bagh that embroiders itself, bandhani dots that untie, a loom weave-up,
   a postmark that strikes, discs that slide into register. PRODUCTION.md ground rule 1 does not let designers
   edit `films/_engine/`, so every `film.treatment` in the slate describes the engine as it is. Each motion the
   engine cannot do yet is kept in the film block's `engine_work` field as a central decision, not a task for
   the designer (section 8). Where a concept or reference mentions such a motion (S04, S07, D13), it says the
   motion is held as engine work.
3. **Film settings follow brief 6.5–6.6, PRODUCTION.md and the S01 review (W2).**
   - `particles` are set for every scene, including open and close.
   - Across the nineteen films, particles move on one scene only: D14's wedding card, where leaves fall from the
     painted palampore crown. The proposals asked for marigolds on cards with no marigold, jasmine on silk and
     petals on cut paper. Nothing drawn on those cards could shed them, so there are none.
   - There are no flakes and no dust. cd-b-05's mirror flakes and cd-b-12's ochre dust are gone: brief 6.8 bans
     floating gold dust, and PRODUCTION.md says both read as floating gold.
   - `vignette` is 0 everywhere.
   - `parallax` is 0 for textiles, geometry, architecture and the alpana floor. It is 0.2 for the two cut-paper
     designs (S08, D11), under brief 6.5's limit of 0.25.
   - `shimmer` is 0.3 on S06 alone, the one design with foil names.
   - The arch and mandala wipes draw a double rule in `film.gold`, set to the design's own line colour:
     - rice-paste white on S03;
     - the kesri thread on S04;
     - silver on S05;
     - zari on S07;
     - cobalt on D20 (its accent, which is the engine's default).
   - Seven suites hold their functions in a different order from haldi → mehendi → sangeet → wedding →
     reception: S02, S03, S05, S06, S07, S08 and S09. Their films set `order`, so no film plays the dates
     backwards. The engine's default order ignores the dates.
   - S05 takes no particles. Its daf-only and quiet versions are rendered automatically, so `beds` is left out.
4. **In the suites, the invocation appears once, on the wedding card.**
   - The proposals for S04, S06, S07 and S08 put it on every card, and cd-b-01 offered that as an option for S03.
   - I followed S01: its culture review endorses "once, at the top of the wedding card; none on the function
     cards". The brief also marks the invocation as rare on a haldi card (§3.4).
   - For S04, culture-type.md cites the Southall guidelines behind "ੴ alone". They argue against printing
     Gurbani on cards that are later thrown away. Printing ੴ once rather than on five cards follows the same
     care.
   - S05 types the Bismillah on two cards: the Nikah card and the Walima card, the two families' formal
     invitations. The three home functions carry none.
   - The singles with an engagement card keep the invocation on both cards (D11, D13, D14). cd-b-09 and cd-b-10
     ask for this, and the deck's Roka wording opens with ॥ श्री गणेशाय नमः ॥.
5. **Type follows the brief's font rules (§4).** Four fonts from the proposals are gone:
   - Suravaram (D14), on the brief's never-use list, gives way to Ramaraja, taken from cd-a-14.
   - Anek Tamil (D17) and Khand (S10) are dropped, because neither couple needs the line they would set. Anek
     Tamil is on the never-use list where a danda appears. Khand is not among the brief's audited Devanagari
     faces.
   - Martel (S02) is dropped, because every Hindi line on S02 is a Rozha One headline at 70 px or more.

   The brief's rules on how fonts are used are written into each `fonts.notes`:
   - Rozha One is never set under 70 px.
   - Marcellus never sets figures.
   - IM Fell and Vesper Libre take their figures from a face with lining figures.
   - EB Garamond gets no small caps.
   - The Bismillah is set in Amiri's Naskh.
   - Urdu is set in Noto Nastaliq Urdu at line-height 2.2.
6. **Scores follow the brief's table (6.7).**
   - mohanam-veena ("Tamil and Kerala") goes to the Tamil suite S06. cd-b-02 had hamsadhwani.
   - hamsadhwani-veena ("Telugu and Kannada") goes to the Telugu D14. cd-b-10 had mohanam.
   - charukeshi-santoor ("city and Marathi") goes to D13. cd-b-09 had bhupali, which S02 and S08 already use.

   No two films share a preset in the same key, and every seed is different, S01's included.
7. **Contrast.** Every card's ink is at least 7:1 on its ground. The lowest is S03's Gaye Holud card at 7.1:1.
   To get there I deepened four function grounds:
   - S02 Mehendi, now `#434e24` (7.7:1);
   - S03 Gaye Holud, now `#d29a38` with ink `#24140a` (7.1:1);
   - S03 Mehendi, now `#34523c` (7.5:1);
   - S06 Mehendi, now `#225428` (7.4:1).
8. **Every Indian-script line is copied exactly.** Each one comes from `culture-type.md` or `copy-deck.json`
   and carries its source in `script_lines`. Designers may not add non-Latin text, so I did not invent any.
   Where the deck has no line for a function's own name, that headline stays in Latin:
   - Mehendi and Sangeet Sondhya on S03;
   - Reception on S04 (the deck has no Punjabi reception line; cd-a-03 also asks for a native check before
     ਰਿਸੈਪਸ਼ਨ);
   - Manjha and Dholki on S05;
   - Mangala Snanam, Mehendi and Kutcheri on S06;
   - Mehndi and Garba on S07;
   - Sakharpuda on D13;
   - Nischitartham on D14.
9. **Times are drafts.** The calendar lists days, not muhurat windows. The cards that print a minute-exact time
   carry one because that is how Bengali, Gujarati, Marathi and Telugu cards are written:
   - 8:42 pm on S03;
   - 7:21 pm on S07;
   - 11:35 am on D13;
   - 10:32 am on D14.

   The family's panchang replaces each of them, and the event notes say so.

## 3. Design by design

### S02 Kalava Knot · cd-a-01 (base, whole)

- **Why.** North Indian Hindu families are the biggest market (SLATE-SPEC). This suite gives them something
  calm and traditional, built on the red-and-saffron kalava every Hindi-belt family ties at every puja. One
  twisted cord frames each card and ties a different knot per function:
  - a gathbandhan for the wedding;
  - a wrist wind for the Haldi;
  - a braid for the Mehendi;
  - a ghungroo string for the Mahila Sangeet;
  - a bow with latkans for the Aashirwad Samaroh.

  It looks nothing like S01's architecture. It is pure SVG (cord, knots, latkans) and can be built in a day.
- **Taken.**
  - the cord and its five knots;
  - the ivory, turmeric, henna, indigo and merlot palette;
  - Bodoni Moda with Rozha One;
  - bhupali-santoor with a fade.
- **Changed.**
  - The design uses two families. Martel is dropped, and every Devanagari line is a Rozha One headline at
    70 px or more.
  - The Sangeet card is the Mahila Sangeet instead of cd-a-01's संगीत. The deck gives it as an alternative,
    and culture-type.md §3.6 lists it for UP and Rajasthan. The Reception keeps cd-a-01's Aashirwad Samaroh.
  - The Mehendi ground is now `#434e24`.
  - cd-a-01's rose, marigold and leaf particles are gone, because no flower or leaf is drawn on these cards.
  - Parallax is 0.
  - The knot tightening and the latkans swaying (cd-a-01's stretch film) are engine work.
- **Dates.** The Shubh Vivah is on Fri 21 Jan 2028, pheras at 11:15 pm. It is on `recommended.north`: "First
  Friday after Kharmas ends (15 Jan 2028, about 3:20 am) … Suite 16-22 Jan is clear."
  - Mehendi: Tue 18 Jan.
  - Mahila Sangeet: Wed 19 Jan.
  - Haldi: Thu 20 Jan.
  - Aashirwad Samaroh: Sat 22 Jan 2028.

  Every function falls after the north Kharmas window (`hindu.north.avoid_windows`, 16 Dec 2027 to
  14 Jan 2028). Film order: mehendi → sangeet → haldi → wedding → reception.

### S03 Lal Mejhe · cd-b-01 (base), cd-a-02 (graft)

- **Why this base.** Both directors proposed a Bengali alpana suite. cd-b-01 draws the alpana as a
  finger-drawn rice-paste line on flat red-oxide floors above a black skirting band: the floor of a Kolkata
  house on the wedding morning. That is the more original and more Bengali picture. cd-a-02 sets the alpana as
  a self-drawing ornament on an alta-red ground, which is nearer to what generators already make.
- **Grafted from cd-a-02.**
  - The prajapati butterfly, the emblem every Bengali family looks for on a wedding card. Its wing fillings
    change per function.
  - The ILLUSTRATED label, which balances the styles.
- **Changed.**
  - Two function grounds are deepened to reach 7:1: Gaye Holud is `#d29a38` with ink `#24140a`, and Mehendi
    is `#34523c`.
  - cd-b-01 had jasmine, marigold and leaf particles on three scenes, one more than the brief allows. Nothing
    on a floor drawing sheds petals or leaves, so there are none.
  - Parallax is 0, against cd-b-01's 0.15.
  - The rosette wipe is ruled in rice-paste white, so it reads as one more ring of alpana (brief T5).
- **Dates.** The Shubho Bibaho is on Fri 12 Feb 2027, lagna at 8:42 pm. It is on `recommended.bengal`:
  "Friday, 28 Magh; Benimadhab Sil (re-checked) and banglapanjika."
  - Mehendi: Wed 10 Feb.
  - Sangeet Sondhya: Thu 11 Feb.
  - Gaye Holud: the wedding morning, Fri 12 Feb at 7:30 am.
  - Bou Bhaat: Sun 14 Feb, two days after the wedding.

  Every function is clear of the Bengali windows: Poush runs to 15 Jan and Chaitra starts on 16 Mar. Film
  order: mehendi → sangeet → haldi → wedding → reception.

### S04 Nani’s Phulkari · cd-b-03 (base), cd-a-03 (graft)

- **Why this base.** Both directors proposed a phulkari suite for Sikh families. cd-b-03 photographs a real
  nineteenth-century phulkari (Cleveland, CC0) and tacks it onto the card with a kesri running stitch. Its crop
  keeps the offset seam and the one nazar break, so the card shows the grandmother's cloth as an heirloom:
  something no generator can fake and no competitor shows. cd-a-03 redraws the bagh as vector geometry, the
  look the market already has.
- **Grafted from cd-a-03.** A drawn bagh diamond on the Anand Karaj card, and the gaagar of diyas on the Jaggo
  card, its best function detail.
- **Changed.**
  - ੴ appears once, alone, at the top of the Anand Karaj card. cd-b-03 had it on every card (section 2.4).
  - cd-b-03 had marigold on the Maiyan, leaves on the Mehndi and rose on the Reception. Nothing on a tacked
    textile sheds them, so there are no particles.
  - Parallax is 0, against cd-b-03's 0.3.
  - The cusped-arch wipe is ruled in the kesri thread colour on surmai.
  - Alegreya SC is declared as the small-caps cut.
  - The film uses instrumental folk only, never Gurbani or a shabad melody (brief 6.7).
- **Dates.** The Anand Karaj is on Sun 21 Nov 2027 in the gurdwara, with the Milni at 8:30 am and the Anand
  Karaj at 9:30 am. It is on `recommended.sikh`: "Sunday-morning Anand Karaj." There is no muhurat, and
  `sikh.avoid_windows` is empty.
  - Maiyan: Thu 18 Nov, at the Dhillon home in Ludhiana.
  - Mehndi: Fri 19 Nov, at the Dhillon home.
  - Jaggo: Sat 20 Nov, from the Dhillon home.
  - Reception: Mon 22 Nov in Jalandhar, hosted by the groom's family.

  The film keeps the default order.

### S05 Bidri Inlay · cd-a-04 (base), cd-b-04 (graft)

- **Why this base.** Both directors proposed a Muslim suite. Bidri, silver inlaid into blackened metal, is the
  Deccan's own craft, so it belongs to Hyderabad and Bidar. It is aniconic by nature. Its gunmetal and silver
  also stand apart from the emerald, ivory and gold that market.md finds in Muslim card listings, and from
  Canva's "green, gold and cream ornamental-style Muslim wedding invitation". cd-b-04's pietra-dura plant on
  white marble is beautiful, but it sits closer to the familiar floral look.
- **Grafted from cd-b-04.**
  - The ruled rectangular cartouche that holds the text.
  - Urdu lines that fade up instead of wiping. The Urdu headlines carry the `subtitle` role, because the engine
    inks titles in left to right, and brief 6.5 says a wipe on Urdu runs right to left.
  - The Dawat-e-Walima headline.
  - The hijaz tonic and seed.
  - The pointed-arch transition, one of the two arches brief T6 names. It replaces cd-a-04's rosette wipe.
- **Changed.**
  - The arch is ruled in silver.
  - cd-a-04's shimmer is dropped, and its light pass is engine work.
  - There are no particles; cd-b-04 had leaves on the Mehndi.
  - The music-free versions are made automatically.
  - Noto Nastaliq Urdu stays rather than cd-b-04's Gulzar. Gulzar lacks the Allah ligature ﷲ (the brief's
    script table, and cd-a-04's glyph audit).
- **Dates.** The Nikah is on Sat 18 Dec 2027, after Asr prayers at 4:30 pm. It is on `recommended.muslim`:
  "Winter-season Saturday."
  - Dholki: Tue 14 Dec.
  - Manjha: Wed 15 Dec, after Maghrib.
  - Mehndi: Thu 16 Dec, after Isha.
  - Dawat-e-Walima: Sun 19 Dec, hosted by the groom's family.

  Every function is clear of `muslim.avoid_windows`. Film order: sangeet (Dholki) → haldi (Manjha) → mehendi →
  wedding → reception.

### S06 Kanchi Korvai · cd-b-02 (base), cd-a-05 (graft)

- **Why this base.** Both directors proposed a Tamil suite. cd-b-02 builds it on the Kanchipuram korvai, where
  the border is woven separately and joined to the body by interlocking temple teeth. The device is precise,
  ownable and true to how the silk is made. cd-a-05's kolam would repeat S03's floor drawing in the same
  collection.
- **Grafted from cd-a-05.**
  - The muhurtham time set in its own block on the wedding card.
  - Mangala Snanam as the name of the haldi card, the name culture-type.md §3.4 gives. cd-b-02 had Nalangu
    there; cd-a-05 gives Nalangu to the evening card instead.
- **Changed.**
  - The score is mohanam-veena.
  - உ appears once, on the wedding card.
  - cd-b-02 had jasmine on two cards and leaves on a third. No jasmine or leaf is drawn on the silk, so there
    are no particles.
  - Parallax is 0.
  - `shimmer` is 0.3 on the foil names: the collection's only foil-names film.
  - The Mehendi ground is now `#225428`.
  - cd-a-05's getti-melam swell is left as a central music decision.
- **Dates.** The Muhurtham is on Fri 5 Nov 2027, 9.00 to 10.30 am. It is on `recommended.tamil`: "Friday,
  valarpirai, Aippasi; on both lists (re-checked). Purattasi ended 17 Oct."
  - Mehendi and the veena Kutcheri: Wed 3 Nov.
  - Varaverpu, with the Janavasam: Thu 4 Nov, the eve of the muhurtham, as the event note says Tamil families
    hold it. `reception_before_wedding` is true.
  - Mangala Snanam: Fri 5 Nov at 6 am, for the family.

  Film order: mehendi → sangeet → reception → haldi → wedding.

### S07 Panetar & Gharchola · cd-b-05 (base), cd-a-06 (graft)

- **Why this base.** Both directors proposed the Gharchola grid. cd-b-05 lays the white Panetar with its red
  edge over the Gharchola's zari grid. These are the two saris a Gujarati bride wears, one from her maternal
  uncle and one from her in-laws, so the device carries the ritual. cd-a-06 has the grid alone.
- **Grafted from cd-a-06.** The hast melap time block on the wedding card.
- **Changed.**
  - The invocation appears once, on the wedding card. cd-b-05 had it on every card.
  - cd-b-05 had marigold on two cards, leaves on the Mehndi and mirror flakes at the Garba. Nothing on the
    cloth would shed them, so there are no particles.
  - Parallax is 0, against cd-b-05's 0.3.
  - The ring wipe is ruled in zari gold on cream, like a garba circle closing.
- **Dates.** The Shubh Lagna is on Sun 31 Jan 2027, hast melap at 7:21 pm. It is on `recommended.gujarat`:
  "Sunday on ShubhPanchang and the Gujarati Prokerala list (re-checked)."
  - Mehndi: Wed 27 Jan.
  - Pithi: Fri 29 Jan.
  - Garba: Sat 30 Jan.
  - Sneh Milan: Mon 1 Feb 2027, in Vadodara.

  Every function falls after Kamurta (`hindu.gujarat.avoid_windows`, to 14 Jan 2027). Film order: mehendi →
  haldi → sangeet → wedding → reception.

### S08 Sanjhi Cutwork · cd-b-06 (base, whole)

- **Why.** Sanjhi is the Braj craft of cutting paper stencils with scissors. One continuous cut sheet lies over
  a flat coloured underlay that shows only through the cuts. It is a real making tradition, crisp in SVG and on
  no competitor's shelf, and it gives North India a second suite that is nothing like S02.
- **Changed.**
  - The site style is FLORAL instead of ILLUSTRATED. The cut groves are kadamb, marigold and creepers, and the
    collection needs a second FLORAL design (section 7).
  - The invocation appears once, on the wedding card. It is set in Rozha One at 70 px, the face's floor;
    cd-b-06 had 52 px.
  - The Sangeet Sandhya headline is the deck's संगीत संध्या. cd-b-06's standalone संगीत is not in the deck.
  - The Sangeet card, and the concept, have a cut full moon instead of a crescent. The S01 review (W1) found
    that a lone crescent on a Hindu card reads as another community's symbol.
  - cd-b-06 had marigold on the Haldi and leaves on the Mehendi. The flowers here are white cut paper, so
    there are no particles.
  - Parallax is 0.2. cd-b-06 asked for 0.5; brief 6.5 allows 0.25 at most.
- **Dates.** The Shubh Vivah is on Fri 23 Apr 2027, pheras at 10:40 pm. It is on `recommended.north`:
  "First Friday after Meen Kharmas (ends 14 Apr)."
  - Mehendi: Wed 21 Apr.
  - Haldi and Sangeet Sandhya: Thu 22 Apr, the Haldi in the morning and the Sangeet in the evening.
  - Pritibhoj: Sat 24 Apr 2027, in Delhi.

  Film order: mehendi → haldi → sangeet → wedding → reception.

### S09 Kinkhab Swatchbook · cd-b-07 (base, whole)

- **Why.** Real Banarasi brocades (Cleveland and the Met, CC0) are shown as pinked swatches tipped onto a board
  with linen hinge tapes, like a weaver's sample book. The museum art is used as an object and never redrawn.
  It is for families proud of a Banarasi trousseau, and it is the collection's one design built wholly on
  museum art.
- **Changed.**
  - The headline is शुभ विवाह. cd-b-07's शुभ परिणय is not in the copy deck, so it could not be sourced.
  - The Reception card is Swagat Samaroh, the deck's alternative, because S02 has Aashirwad Samaroh.
  - Parallax is 0, because a swatch is a textile. cd-b-07 asked for 0.4, over the brief's 0.25.
  - cd-b-07's faint names shimmer (0.1) is dropped, because shimmer is S06's alone.
- **Dates.** The Shubh Vivah is on Sun 12 Dec 2027, pheras at 10:30 pm. It is on `recommended.north`: "Last
  Sunday before Kharmas (16 Dec) … Reception on 13 Dec is still clear."
  - Mehendi: Thu 9 Dec.
  - Sangeet Sandhya: Fri 10 Dec.
  - Haldi: Sat 11 Dec.
  - Swagat Samaroh: Mon 13 Dec 2027.

  Film order: mehendi → sangeet → haldi → wedding → reception.

### S10 Marine Drive Deco · cd-b-08 (base), cd-a-08 (graft)

- **Why this base.** Both directors proposed Bombay Deco. cd-b-08 draws a specific Marine Drive front
  elevation as a flat survey drawing: pastel plaster, a brass ship-rail, terrazzo with brass strips. cd-a-08's
  sunrise fan is the stock Deco motif.
- **Grafted from cd-a-08.** Re-timing the building for each function, so the colour changes with every fade:
  - noon on the terrace for the Haldi;
  - a verandah afternoon for the Mehendi;
  - lit portholes for the Sangeet;
  - a dusk sea line for the Reception.
- **Changed.** Khand is dropped, because the design is UNIVERSAL and needs no Indian-script line. Parallax
  stays 0.
- **Dates.** The wedding is on Sat 12 Feb 2028. It is on `recommended.north`: "Holashtak 2028 starts only
  about 3 Mar."
  - Haldi: Wed 9 Feb.
  - Mehendi: Thu 10 Feb.
  - Sangeet: Fri 11 Feb.
  - Reception: Sun 13 Feb 2028.

  A UNIVERSAL design gets no muhurat check, but a family may still ask for an auspicious date. The calendar's
  Marathi list stops in June 2027 and its Gujarati list in February 2027, so I took a north recommended date.
  It is also clear of the Marathi windows.

### D11 Shagun Thaal · cd-a-09 (base, whole)

- **Why.** The Roka and the wedding are shown as the trays the family lays out, seen from above in cut paper:
  - the Roka tray holds mithai, a red chunni, a coconut and a coin;
  - the wedding tray holds the chooda and the kalire.

  It is specific to Punjabi Hindu families in Delhi, warm and buildable, and nothing like the ring-and-heart
  engagement cards on the market.
- **Changed.**
  - cd-a-09 had marigold and rose. Nothing on the tray would shed them, so there are no particles.
  - Parallax is 0.2, for the cut-paper layers.
  - The objects settling one by one is engine work.
  - The palette keeps cd-a-09's own shift: bridal red for the wedding, soft pink for the Roka.
- **Dates.** The Shubh Vivah is on Sun 9 May 2027, from `recommended.north`: "Summer-season Sunday on the
  Drik-style list, Prokerala and GaneshaSpeaks; May list re-checked." The Roka is three months earlier, on Wed 3 Feb 2027 at
  12:30 pm, family only. That date is on `hindu.north.engagement_consensus` and `hindu.north.consensus`.

### D12 Kasavu & Cross · cd-a-10 (base, whole)

- **Why.** This is the Kerala Syrian Christian card: a photographed white-and-gold kasavu border (Met, CC0)
  with a single-line Nasrani cross on a lotus as the only emblem. It is white on white with one gold, which is
  right for the community, and nothing like the glowing gold crosses on the market.
- **Changed.**
  - cd-a-10's shimmer pass and the motes in its light beam are dropped. T8 takes no particles, and shimmer is
    S06's alone.
  - The window light is engine work.
  - Parallax is 0.
- **Dates.** Holy Matrimony is on Sat 16 Oct 2027, from `recommended.christian`: "Saturday after the monsoon,
  clear of every window."

  The Manasammatham is on Sat 11 Sep 2027, after Holy Qurbana at 10:30 am:
  - It is five weeks before the wedding, so the banns can be read on the Sundays between, as the event note
    says.
  - It falls after 8 September, so it is clear of Ettu Nombu, the eight-day fast (1–8 Sep) that many Syrian
    Christian families keep. The calendar does not list that fast (section 8).

  Both dates are clear of `christian.avoid_windows`.

### D13 Paithani Shot Silk · cd-b-09 (base), cd-a-11 (graft)

- **Why this base.** Both directors proposed a Paithani engagement card. cd-b-09 draws the pallu on a true
  weave grid, so the bangdi mor and the asawali creeper step along the weft in visible picks, under a plain
  shot-silk body: the loom's own logic. cd-a-11's roundel layout is closer to stock peacock art.
- **Grafted from cd-a-11.** The narali (coconut-tooth) edge on the pallu.
- **Changed.**
  - The invocation is the Marathi ॥ श्री गणेश प्रसन्न ॥ (copy-deck `invocations[6]`; culture-type.md §2.2,
    Maharashtra) instead of cd-b-09's Hindi default ॥ श्री गणेशाय नमः ॥. cd-a-11 notes that many families
    want the Hindi line, so the family chooses.
  - The score is charukeshi-santoor.
  - cd-b-09 had mogra (jasmine) on the wedding card. None is drawn, so there are no particles.
  - cd-b-09's shimmer (0.2) and parallax (0.15) are both 0.
  - The shot-silk colour turn and the weave-up are engine work.
- **Dates.** The Shubhvivah is on Sat 22 May 2027, muhurt at 11:35 am. It is on `recommended.maharashtra`:
  "Saturday on all three Marathi lists (re-checked 6 Dec 2026)."

  The Sakharpuda is ten weeks earlier, on Sun 14 Mar 2027. It is on `hindu.maharashtra.consensus` and is a
  Marathi recommended date too: "Marathi lists ignore Kharmas and Holashtak, so a 15 Mar reception is fine on
  a Marathi card (not on a North Indian one)."

### D14 Kalam & Madder · cd-b-10 (base), cd-a-14 (graft)

- **Why this base.** Both directors proposed Telugu kalamkari. cd-b-10's device is the double kalam outline: a
  pair of hand-wobbled iron-black lines with a madder channel between them, framing a masked crop of a real
  palampore (Met, CC0). It is both the craft and the frame. cd-a-14's full-bleed canopy is closer to the
  printed kalamkari backgrounds sold everywhere.
- **Grafted from cd-a-14.**
  - The Shubhalekha headline (శుభలేఖ, the Telugu name for the wedding invitation).
  - Ramaraja for the Telugu.
  - The cream text panel edged with the double line.
- **Changed.**
  - Ramaraja replaces Suravaram, which the brief bans.
  - The score is hamsadhwani-veena.
  - cd-b-10 had jasmine on the wedding card and leaves on the engagement. The slate keeps only the leaves and
    moves them to the wedding card, where they fall from the painted crown. This is the nineteen films' one
    moving-particle scene.
  - `text_blur` is 4, the brief's T2 soak-in.
  - Parallax is 0, against cd-b-10's 0.3, because the art is a textile.
- **Dates.** The wedding is on Wed 10 Mar 2027, Jeelakarra Bellam at 10:32 am. It is on `recommended.telugu`:
  "Phalguna; both lists (re-checked); inside Eenadu's Phalguna window (10 Mar-2 Apr)."

  The Nischitartham is a month earlier, on Wed 10 Feb 2027, and is on `hindu.telugu.consensus` and
  `recommended.telugu`. That entry's `suite_week_ok` is false only because "the haldi days fall partly in
  Pushya masam (to 6 Feb): fine for a wedding-only card". A single evening function on 10 Feb is clear of it.

### D15 Two Scripts · cd-b-11 (base, whole)

- **Why.** A type-specimen sheet for a Tamil family and a Malayali family: one shared word in both scripts at
  matched weights on one baseline grid. Arima is one family drawn for Tamil, Malayalam and Latin, so this is
  the most disciplined system in the slate, and a real answer for an inter-community couple.
- **Changed.**
  - The hero word is the one both languages share for the wedding's moment, Shubha Muhurtham: சுப முகூர்த்தம்
    and ശുഭമുഹൂർത്തം, both copied from the deck. cd-b-11's கல்யாணம் and കല്യാണം are not in the deck.
  - cd-b-11's indigo-and-vermilion two-plate print is replaced by pine ink and terracotta, so it does not
    repeat D17's two inks.
- **Dates.** The Shubha Muhurtham is on Thu 9 Dec 2027. It is on `recommended.kerala` and on
  `hindu.tamil.consensus`, so both families' lists agree.

  The Nischayathartham is seven weeks earlier, on Wed 20 Oct 2027, and is on `hindu.tamil.consensus`. The
  Tamil family hosts it at home in Coimbatore. It is not on the Kerala list (section 8).

### D16 Postmark Edition · cd-a-12 (base, whole)

- **Why.** A destination wedding announced as a commemorative stamp issue:
  - the save-the-date is one oversized perforated stamp, cancelled by a postmark that names the city and the
    year;
  - the wedding card is a sheetlet of four event stamps.

  It suits NRI and destination families, carries no religious content, and is crisp in SVG.
- **Changed.** The postmark strike is engine work, and the stamps sit still (parallax 0). Nothing else of
  substance changed.
- **Dates.** The wedding is on Sat 5 Feb 2028, pheras at sunset in Jaisalmer. The date is on
  `hindu.north.consensus` and on `recommended.christian` ("Saturday before Lent 2028"), so it suits a Hindu or
  a mixed destination wedding. The sheetlet's other stamps are 3, 4 and 6 Feb 2028, all clear. The
  save-the-date carries the wedding date.

### D17 Two Inks · cd-a-13 (base, whole)

- **Why.** Two overlapping discs, one ink for each family, overprint to make a third colour where the date
  sits. It is the simplest statement of two families becoming one, and it is the slate's interfaith design.
- **Changed.**
  - It is set for a Hindu family and a Mangalorean Catholic family, in Lucknow. There is no invocation, only
    "Together with their families".
  - It carries the Kabir couplet that culture-type.md §2.7 suggests for interfaith cards. SLATE-SPEC lists
    every non-Latin line, and the deck breaks the couplet after the danda, so it is set in Devanagari as two
    script lines.
  - Anek Tamil is dropped, because this couple does not need Tamil.
  - The discs never move, so parallax is 0. They are geometry, and brief 6.5 forbids a hold that breathes. The
    slide into register is engine work.
- **Dates.** The wedding is on Sat 20 Nov 2027. It is on two lists:
  - `recommended.north`: "First Saturday of the post-Chaturmas season (weddings reopen 10 Nov)";
  - `recommended.christian`: "Last Saturday before Advent (28 Nov)".

  Strictly, 27 Nov is the last Saturday before Advent, but 20 Nov is clear of Advent either way, so both
  families' calendars agree.

### D18 Godhuli Bela · cd-b-12 (base, whole)

- **Why.** Godhuli, the cow-dust hour, is the muhurat many Rajasthani families choose. The card is a frieze of
  gold-leaf and silver cows cropped from a real Nathdwara pichhwai (Met, CC0), so that only the cows walk
  across it. The subject is Vaishnav with no figures, and the art is the real painting, never a redrawing.
- **Changed.**
  - cd-b-12's ochre dust is gone, with no drawn motes in its place. Brief 6.8 bans floating gold dust, and
    PRODUCTION.md says dust reads as floating gold. The hour is already there in the cows and the indigo.
  - Parallax is 0, with a fade. cd-b-12 had 0.2 and a vignette.
  - The light moving across the gold is engine work.
- **Dates.** The wedding is on Sun 23 May 2027, pheras at godhuli, 6:55 pm. It is on `recommended.north`:
  "Hot month: an evening muhurat reads naturally."

### D19 Calendar Leaf · cd-b-13 (base, whole)

- **Why.** The tear-off day-calendar leaf every Indian home has: one giant red numeral, with the weekday in
  English and in Devanagari. It is a printed object that is the date itself. It is MODERN and universal, and
  the weekday can follow any family's language.
- **Changed.**
  - The weekday follows the date: रविवार, because 13 June 2027 is a Sunday. cd-b-13's example was शनिवार.
  - The headline is "13 · Shubh Vivah", where the proposal left "(the date)".
  - The stubs stirring is engine work.
  - Parallax is 0, against the 0.3 proposed.
- **Dates.** The wedding is on Sun 13 Jun 2027. It is on `recommended.north`: "Last strong June Sunday before
  Shukra asta (6/7 Jul) and Chaturmas".

### D20 Goan Azulejo · cd-b-14 (base, whole)

- **Why.** This is the hand-painted cobalt azulejo nameplate on a Goan house, set into a lime-washed wall above
  a laterite plinth, with a small plain cross on the top tile. It is Goan and Catholic, not the
  Portuguese-souvenir blue-and-white repeat.
- **Changed.**
  - The headline is Nuptial Mass, where the proposal had Holy Matrimony. culture-type.md and brief §3.13 say
    Catholic cards say "Nuptial Mass".
  - The jasmine is dropped, because none is drawn.
  - Parallax is 0, against cd-b-14's 0.2. The `text_blur` of 4 is kept from cd-b-14.
- **Dates.** The Nuptial Mass is on Sat 8 Jan 2028 at 4 pm. It is on `recommended.christian`: "Saturday after
  Christmas, clear of Advent and Lent."

## 4. What I left out of each grafted proposal

| graft | used | left out, and why |
|---|---|---|
| cd-a-02 Prajapati Alpana → S03 | the prajapati butterfly; the ILLUSTRATED label | the alta-red ground with an inverted reception card (two colour systems would fight the oxide floors); the self-drawing alpana and breathing wings (engine work); Libre Caslon (S08 uses it); its jasmine, marigold and leaf particles (nothing on a floor drawing sheds them) |
| cd-a-03 Phulkari Bagh → S04 | the bagh diamond on the Anand Karaj card; the Jaggo gaagar | the redrawn vector phulkari and its selvedge strip (the photographed panel is the point); its shimmer (S06's alone); Yeseva One and Tenor Sans (Alegreya keeps S04 at two families); the self-embroidering bagh and flickering diyas (engine work); its marigold and leaf particles |
| cd-b-04 Parchin Kari → S05 | the ruled cartouche; Urdu lines that fade up; the Dawat-e-Walima headline; the hijaz tonic and seed; the pointed arch | white marble and the inlaid plant (Mughal florals are already familiar in Muslim cards, market.md; Bidri is the Deccan's own); Gulzar (lacks ﷲ); Spectral; the leaves on the Mehndi |
| cd-a-05 Kolam & Kaavi → S06 | the muhurtham block; Mangala Snanam for the haldi card | the kolam (it would repeat S03's floor drawing); the kaavi stripes; Spectral and Spectral SC; hamsadhwani (it goes to the Telugu D14); its jasmine and leaf particles; the getti-melam swell (a central music decision) |
| cd-a-06 Gharchola Grid → S07 | the hast melap time block | the grid without the Panetar; its photographed museum textiles in the grid cells; Prata; its shimmer; the dots that untie and the dandiya shadows on the Garba card (engine work) |
| cd-a-08 Bombay Deco → S10 | re-timing the facade per function | the sunrise fan (the stock Deco motif) and its rising sun; Italiana and Josefin Sans; bilawal-chimes; the Mehendi leaves; the porthole lights and tracking moves (engine work) |
| cd-a-11 Paithani Pallu → D13 | the narali edge | the roundel layout; Noto Serif Display; its shimmer; rose on the engagement; the loom weave-up (engine work) |
| cd-a-14 Kalamkari Canopy → D14 | the Shubhalekha headline; Ramaraja; the cream panel edged with the double line | the full-bleed canopy; Alegreya (S04 uses it); jasmine on the wedding card; its పెళ్లి save-the-date (D14 is a wedding and engagement single) |

## 5. Coverage

| requirement (SLATE-SPEC, rules the reviewers enforce) | designs that meet it |
|---|---|
| North Indian Hindu, the biggest market: several designs | S02 (Bihar and UP), S08 (Braj), S09 (Varanasi), D11 (Punjabi Hindu, Delhi), D18 (Marwari, Rajasthan); D19 is Hindi by default; and S01 |
| At least two South Indian designs, one of them a suite | S06 Tamil suite; D14 Telugu; D12 Malayali (Kerala Syrian Christian); D15 Tamil and Malayali |
| One Bengali suite | S03 |
| At least one Gujarati or Marathi design | S07 Gujarati suite; D13 Marathi |
| One Sikh suite | S04 |
| One Muslim (Nikah) suite | S05 |
| At least one Christian single | D12 (Kerala Syrian Christian), D20 (Goan Catholic) |
| At least two modern or UNIVERSAL designs | S10, D15, D16, D17, D19 |
| At least one fusion or inter-community design | D17 (interfaith: Hindu and Mangalorean Catholic), D15 (Tamil and Malayali); S10 is written for inter-community couples too |
| Nothing repeats S01's jharokha arch window or its Pinyon Script with Cormorant Garamond | no design frames its card with an arch window (S04, S05 and D20 use an arch only as a transition, as S01 does); Pinyon Script and Cormorant are in S01 only; no later design uses a script face |
| No two designs share a signature device | the checker's word-overlap test: highest pair 0.13 (S03 and S10), against a limit of 0.4; the two type-led cards are kept apart (D15 is a two-script specimen on a hairline grid, D17 a two-ink overprint in one script) |
| From a real making tradition or a disciplined system | kalava thread, alpana, phulkari, bidri, Kanchi korvai, Panetar and Gharchola with bandhani, sanjhi, kinkhab brocade, Bombay Deco elevation, ritual-tray cut paper, kasavu, Paithani, kalamkari, a type specimen, a commemorative stamp, a two-ink overprint, a pichhwai, a day-calendar leaf, azulejo |
| Culture: function names, invocations, wording, honorifics, times, symbols | every invocation and script line copied from culture-type.md or the deck; honorifics per community (Smt./Shri, Sardarni/Sardar with Kaur and Singh, Mohtarma/Janab, Tmt./Thiru, Sau./Shri., Sri, Mr./Mrs.); Hindu weddings on their region's muhurat list; Sikh: ੴ alone at the top, Anand Karaj at 9:30 am, no muhurat language; Muslim: the typed Bismillah in Amiri, prayer-relative times, no figurative art, no particles; no deities or people drawn (D18's crop keeps to cows) |
| Buildable in a day | everything is SVG, CSS and live Google Fonts text, plus CC0 museum pieces that are cropped and toned, never redrawn; every family resolved on Google Fonts in the checker |

| checker rule | result |
|---|---|
| each site style at least twice across S01–D20 (more than six warns) | ROYAL 5, TRADITIONAL 3, ILLUSTRATED 3, FLORAL 2, MODERN 3, MINIMAL 4 |
| at most three families per design | 1 (D15, D17); 2 (S02, S04, S06, S07, S09, S10, D13, D16, D18, D19, D20); 3 (S03, S05, S08, D11, D12, D14) |
| Cormorant in at most three designs | S01 only |
| a script face in at most three designs | Pinyon Script in S01 only |
| the Indian face covers its script | every face resolved and covered: Rozha One, Galada, Tiro Bangla, Tiro Gurmukhi, Noto Nastaliq Urdu, Tiro Tamil, Shrikhand, Eczar, Yatra One, Noto Serif Malayalam, Tiro Devanagari Marathi, Ramaraja, Arima, Anek Devanagari, Vesper Libre, Hind (Amiri sets the Bismillah) |
| at least seven designs with a prominent Indian-script line | 16 (all but S10, D16, D20) |
| at least four designs on museum art | 5: S04, S09, D12, D14, D18 |
| every preset one to three times | yaman-sitar 3 (S01, S09, D17); bhupali-santoor 2 (S02, S08); khamaj-bansuri 1 (S03); pahadi-bansuri 3 (S04, D16, D18); hijaz-qanun 1 (S05); mohanam-veena 2 (S06, D15); kafi-dholak 3 (S07, D11, D19); charukeshi-santoor 2 (S10, D13); bilawal-chimes 2 (D12, D20); hamsadhwani-veena 1 (D14) |
| transitions arch, fade or mandala; never doors | fade 14; arch 3 (S04 cusped, S05 pointed, D20 round); mandala 2 (S03, S07) |
| dates | see the date checks below |
| ink on paper at least 4.5:1 | every card at least 7:1 (lowest 7.1:1) |
| warm ivory or cream papers: at most ten of twenty | 4: S01, S02, S07, D12 |

The date checks:

- every date is inside 15 Jan 2027 – 29 Feb 2028;
- weekdays match their dates;
- functions come before the wedding and the reception after it (S06's reception is the one before the
  wedding, by custom);
- every suite falls within a week;
- engagements come before the wedding (here one month to just over three months, inside the one to six months
  the allocation asked for);
- save-the-dates carry the wedding date;
- no window warnings;
- every Hindu wedding and engagement is on its region's list.

## 6. Variety

- **Grounds.**
  - Deep, 8: S03 red oxide, S04 surmai, S05 gunmetal, S06 arakku, D11 bridal red, D13 green silk, D16 night
    blue, D18 indigo.
  - Warm ivory or cream, 4 counting S01: S01, S02, S07, D12.
  - Cool or neutral whites, 5: S08, D15, D17, D19, D20.
  - Stone grey: S09.
  - Pastel: S10's rose plaster.
  - Earth: D14's palampore cotton.

  Within the suites, every function card shifts the ground again.
- **Type.**
  - Nineteen different display and text pairings.
  - Four families appear twice, always in a different role or pairing:
    - Bodoni Moda: S02's names and text; S06's names only, beside Tiro Tamil.
    - Rozha One: the Devanagari headlines on S02 and S08, beside Bodoni and Caslon.
    - Gilda Display: D12's names beside Forum; D18's names and figures beside Vesper Libre.
    - Gloock: D16's names and big date beside Outfit; D20's painted tile names beside Crimson Pro.
  - No design after S01 uses a script face.
- **Art.**
  - Hand-drawn vector, 12.
  - Museum, 1: S09.
  - Mixed museum and vector, 4: S04, D12, D14, D18.
  - Type alone, 2: D15, D17.
- **Film.**
  - Ten presets, each used one to three times; every seed different.
  - Transitions: fade 14, arch 3 (cusped, pointed, round), mandala 2.
  - Treatments, seven of the brief's eight:
    - T1 Gilded Light: S06, S09, D13, D18.
    - T2 Pigment Bloom: D14.
    - T3 Editorial Type: S10, D15, D16, D17, D19.
    - T4 Block-Print Press: S02, S04, S07, S08, D11.
    - T5 Kolam & Lamp: S03.
    - T6 Girih Construct: S05.
    - T8 Paper & Light: D12, D20.
- **Season.** Wedding dates by period:
  - Early 2027: S07 31 Jan, S03 12 Feb, D14 10 Mar.
  - Spring and summer 2027: S08 23 Apr, D11 9 May, D13 22 May, D18 23 May, D19 13 Jun.
  - Autumn 2027: D12 16 Oct.
  - November and December 2027: S06 5 Nov, D17 20 Nov, S04 21 Nov, D15 9 Dec, S09 12 Dec, S05 18 Dec.
  - January and February 2028: D20 8 Jan, S02 21 Jan, D16 5 Feb, S10 12 Feb.

  The engagements add 3 Feb, 10 Feb, 14 Mar, 11 Sep and 20 Oct 2027.

## 7. Deliberate choices (no checker warnings; for the reviewers)

- **S08 is labelled FLORAL, not ILLUSTRATED.** Every style needs at least two designs, and four proposals were
  labelled FLORAL:
  - cd-b-10, D14's base;
  - cd-a-14, grafted onto D14;
  - cd-b-04, grafted onto S05, a ROYAL design;
  - cd-a-07, not used.

  That leaves one FLORAL base. The Sanjhi cards are cut flower groves, so FLORAL describes them honestly, and
  ILLUSTRATED still has three designs (S03, D11, D18).
- **Four families appear in two designs each** (section 6). The checker allows it, and each pair differs in
  partner and role. Each is the face its proposal built the design on.
- **The films are quiet.** There is one moving-particle scene in nineteen films, and no shimmer except on S06.
  This is brief 6.5–6.8 and PRODUCTION.md read strictly: every motion needs a cause on the card, and floating
  gold is the generated look the collection stands apart from. The richer motion the directors imagined is not
  lost: it is kept in `engine_work` for a central decision.
- **The UNIVERSAL designs still sit on muhurat dates.** S10, D16, D17 and D19 are on the north lists, D16 and
  D17 also on Christian recommended dates, and D15 on the Tamil and Kerala lists. A template's sample date
  should work for as many of its buyers as it can.
- **The invocation is once per suite** (section 2.4). Four suite proposals asked for it on every card, and
  cd-b-04 asked the same for the Bismillah. S01 and its culture review set the precedent.
- **S06's reception comes before the wedding** (`reception_before_wedding: true`). The event note gives this
  as the Tamil custom: the Varaverpu on the eve of the muhurtham.

## 8. Open items

**For the culture review.**

1. **S08.** Sanjhi is made in Vrindavan temples during the Shraddh fortnight. The card uses only the
   paper-cutting technique and the garden vocabulary: no Krishna, and nothing of Pitru Paksha. Confirm with a
   Braj family that it reads as festive.
2. **S04.**
   - ੴ appears once, on the Anand Karaj card only.
   - Which spelling to print: ਆਨੰਦ ਕਾਰਜ (the deck) or ਅਨੰਦ ਕਾਰਜ.
3. **S05.**
   - Sanchaq or Dholki for Hyderabadi families, with the spelling checked by a native reader.
   - The prayer-relative times, confirmed with the family.
   - The Bismillah on the Nikah and Walima cards only.
4. **S06.**
   - A Mangala Snanam card for a dawn, family-only rite.
   - The Janavasam time.
   - The colour pairs, which must stay real Kanchi pairs.
5. **D12.**
   - Ettu Nombu (1–8 Sep) as the reason the Manasammatham sits on 11 Sep. The calendar does not list it.
   - The Nasrani cross on a lotus: verify it with the community, as the brief asks.
   - The wording for each denomination (Holy Qurbana, Holy Matrimony).
6. **D18.** The pichhwai shows Krishna and gopis outside the crop. Every crop must keep to the cows and the
   floral border; check at 100% that no hand or hoof of a figure enters.
7. **D17.** The Kabir couplet is the only line in an Indian script, on a card for a Hindu and a Catholic
   family. If the Catholic family wants Konkani, it must come from a native writer.
8. **D15.** The engagement date is on the Tamil list only, because the Tamil family hosts it.
9. **Deck gaps.** Some headlines stay in Latin because the deck has no line for them (section 2.8). If the deck
   grows, they can become bilingual.

**For a central decision (engine and music work; never for the designers).**

| design | engine work recorded in `film.engine_work` |
|---|---|
| S02 | the knot tightening once after the names land; the latkans swaying |
| S03 | the alpana drawing itself at an uneven hand speed (T5 stroke draw-on); a short shankha and ulu cue recorded from real sources (brief 6.7) |
| S04 | one bagh diamond embroidering itself row by row; the Jaggo diyas flickering |
| S05 | hairline construction lines fading as the silver settles; one slow light pass along the inlay; a right-to-left ink reveal so Urdu headlines could take the title role |
| S06 | a getti-melam swell in the score as the muhurtham block arrives |
| S07 | the bandhani dots opening cell by cell, like tied resist untied |
| S08 | a raking light, so the cut edges throw moving hairline shadows |
| S10 | the portholes lighting one by one on the Sangeet card; the small caps settling their tracking |
| D11 | the objects settling onto the thaal one by one, stepped on twos |
| D12 | window light with mullion shadows crossing the kasavu band over 6–8 s |
| D13 | the shot-silk body turning between its two colours; the bangdi mor weaving up pick by pick |
| D14 | the kalam double lines tracing themselves around the panel, iron line first and madder after |
| D16 | the postmark landing once at 1 s, with a little ink spread and a soft thud |
| D17 | the discs sliding in from the two edges and stopping in register |
| D18 | a low band of evening light moving across the gold-leaf cows over a foil mask |
| D19 | the torn stubs stirring once in a draught |
| D20 | morning light crossing the lime wall |

## 9. The proposal not used

- **cd-a-07 Phulwari Plates** (a North Indian Hindu FLORAL suite of museum flower plates on pastel album mounts).
  Not used because:
  - its device, one museum piece mounted on a ruled leaf per card, is S09's swatch-on-a-board in another
    material;
  - its pastel-floral mood is the look its own proposal calls the market's most AI-saturated;
  - North Indian Hindu was already the best-covered community (S02, S08, S09, D11, D18).

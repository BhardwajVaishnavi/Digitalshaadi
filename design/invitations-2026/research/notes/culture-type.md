# Culture, copy and type for the invitation templates

Research notes for the 2026–27 invitation and e-invite set (cards are 1080×1920, text-free art, app-drawn text).
Machine-readable companion: `copy-deck.json` in this folder (45 invocations, 13 functions in en/hi plus pa/ur/ta/te/kn/ml/bn/gu/mr samples, names, 54 fonts, 12 pairings, calendar, sensitivities). It was built and linted by `scratchpad/tools/type/build-copy-deck.py`.

Status words used below and in the JSON:

- **verified**: seen in a cited source during this research.
- **standard**: scripture or liturgy quoted from a named edition. Proof it before shipping.
- **common-practice**: general knowledge of Indian card conventions, not re-checked this session.
- **draft-native**: wording I drafted in a regional language. A native speaker must read it before it ships.

---

## 0. The short version

1. **Invocation slot.** Use the tradition's own first line: ॥ श्री गणेशाय नमः ॥, ੴ, the Bismillah, or "With the blessings of the Lord". Exact Unicode is in §2.
   - Place it top centre at 28–36 px; a glyph on its own goes at 44–64 px.
   - Never crop, rotate, repeat or warp it.
   - Several common choices do not fit the app's 80-character limit (§7). The app needs a separate verse field.
2. **Sikh default.** The current default `ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ` is Gurbani. The Sri Guru Singh Sabha Southall guidelines (V1.2, Jan 2024) ask couples not to print Gurbani in Gurmukhi on invitations. **ੴ alone** is the safer default.
3. **Muslim cards.**
   - Keep the typed Bismillah. Offer 786 only as an option, because scholars disagree about it.
   - Never use figurative art.
   - The Quran text available from KFGQPC sources uses non-standard code points for open tanween. I converted it (§2.5).
4. **Copy should sound like a family wrote it.** Use parents' first names, the right honorific for the region and practical lines ("Langar to follow", "After Asr prayers", "Wear yellow…"). Leave out the slogans listed in §3.10.
5. **Small caps.** Google Fonts and `@fontsource` strip `smcp`, `c2sc`, `onum`, `swsh`, `salt` and `ss**` from every font I checked, so every CSS `small-caps` line in the pilot is faked by the browser. Use **Cormorant SC**.
6. **The `lang` attribute changes shaping.**
   - Martel under `lang="mr"` loses reph and conjuncts in Chromium (श्री becomes शरी).
   - Kurale breaks Devanagari in every language.
   - Set `lang` and `dir` per text run, and test each font with the tag it will actually get.
7. **Never letter-space Indic or Arabic text.** The pilot's `.deva` has `letter-spacing:.02em`.
8. **Dates and times.**
   - Intl gives Latin "pm"/"PM" inside Hindi, Punjabi and Urdu times. Format those times by hand (प्रातः/सायं … बजे, ਸਵੇਰੇ … ਵਜੇ, شام … بجے).
   - `mr-IN`, `bn-IN` and `ur-IN` default to native digits.
9. **Calendar.**
   - Kharmas runs 16 Dec 2026 to 14 Jan 2027. The app's Save-the-Date sample engagement on 20 Dec 2026 falls inside it.
   - The pilot wedding on Saturday 13 Feb 2027 is on none of the three muhurat lists checked.
10. **Fonts.** All 54 shortlisted fonts are on Google Fonts and `@fontsource` (5.3.x). I could **not** confirm whether each is in Canva. Check the font menu, and if one is missing, upload the OFL file to the Brand Kit (the account is an owner).

---

## 1. Method and limits

- **Web research.** WebSearch with citations, until the session's search budget ran out. After that, no more searching was possible: anything not verified is marked *common-practice* or *draft-native*. If more checking is wanted, send a follow-up message to continue the search, or raise `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION`.
- **Blocked hosts.**
  - WebFetch could not resolve `kingofcards.in` (South Indian card guide) or `www.urbancompany.com` (wording guides). Those hosts have to be allowed in the session's network settings. I will fetch them again only once the user says they are allowed. I relied on their search snippets.
  - `www.canva.com` font pages returned 403 (bot challenge). I did not retry.
- **Local verification.**
  - Fonts: Google Fonts CSS2 API in Chromium, the npm registry (`@fontsource`, `@fontsource-variable`) and a fontTools cmap/GSUB/GPOS audit. Outputs: `_type-work/font-check.json`, `_type-work/glyph-audit.json`.
  - Rendering: specimen sheets in Chromium (Playwright), in `_type-work/specimens/*.png`.
  - Quran text: the `quran-json@3.1.2` npm package (Uthmani text from quranenc.com with the Sahih International translation, CC-BY-4.0).
  - `Intl`: Node 22.23 with ICU 78.3.
- **Copy proof.** Every regional string in the deck was rendered in its recommended font (`_type-work/specimens/copy-proof-{a,b,c}.png`), and every code point was checked against that font's cmap.
  - The only gap was ੴ on the Hindi Anand Karaj card. It must be set in a Gurmukhi font (§6.1).
  - The lint is clean: no colon used as visarga, no pipe used as danda, no Arabic letters inside Urdu, no KFGQPC marks, no straight quotes in copy, and every weekday matches its date.
- **Style research only.** Nothing here copies a specific card. Wording patterns are generic conventions.

---

## 2. Invocations and blessings

**Placement rules (all traditions):**

- First line, top centre, in the accent ink.
- Sizes:
  - A single line: 28–36 px.
  - A two-line shloka: 26–30 px with line-height 1.5–1.6.
  - A glyph on its own (ੴ, உ, ﷽, ☬): 44–64 px.
  - Arabic with full harakat: 34–44 px with line-height of at least 2.0. Nastaliq: at least 2.2.
- Never in the footer, never repeated as a pattern, never cropped or overlapping art, never outlined, gradient-filled, warped or mirrored.
- Set the invocation in a font for **its own script**, not the card's language.

### 2.1 Hindu: pan-Indian and North

| id | Text (exact) | Transliteration / meaning | Status |
|---|---|---|---|
| hindu-ganesh | `॥ श्री गणेशाय नमः ॥` | śrī gaṇeśāya namaḥ: salutations to Ganesha | verified (app default) |
| hindu-om-ganesh | `॥ ॐ श्री गणेशाय नमः ॥` | as above, with Om (U+0950) | common-practice |
| hindu-vakratunda | `वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।`<br>`निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥` | "O Lord of the curved trunk and mighty body, radiant as a million suns, keep all my undertakings free of obstacles, always." Exactly 80 UTF-16 units with the newline. | verified (shlokam.org, mantra.tips) |
| hindu-mangalam-vishnu | `मङ्गलम् भगवान विष्णुः मङ्गलम् गरुडध्वजः ।`<br>`मङ्गलम् पुण्डरीकाक्षः मङ्गलाय तनो हरिः ॥` | Vaishnava/Marwari favourite. 82 units, so it does not fit the slot. | common-practice: pandit to check |
| hindu-rigveda-samanjantu | `समञ्जन्तु विश्वे देवाः समापो हृदयानि नौ ।` | RV 10.85.47 (first half): "may the gods and the waters unite our hearts". | common-practice: verify |

- **Code points that matter:**
  - Double danda U+0965 and danda U+0964, with spaces inside the dandas in invocations.
  - Visarga U+0903 in नमः. Never a colon: "नम:" is the single most common amateur error.
  - Never use `|` or `||` as dandas.
- **Fonts:**
  - Shlokas: Tiro Devanagari Sanskrit.
  - Hindi: Tiro Devanagari Hindi.
  - Leave out Vedic accent marks (U+0951/U+0952). Yatra One, Kalam, Laila, Hind, Gajraj One and Poppins lack them.

### 2.2 Hindu: regional

| Region | Text | Notes | Status |
|---|---|---|---|
| Maharashtra | `॥ श्री गणेश प्रसन्न ॥` then `॥ श्री <कुलदेवता> प्रसन्न ॥` | The family deity line is family-specific: ask, never guess. Use Tiro Devanagari Marathi with `lang="mr"`. | common-practice |
| Gujarat | `॥ શ્રી ગણેશાય નમઃ ॥` | Gujarati visarga U+0A83; shared dandas. The card is called a kankotri. Kids' section: ટહુકો (tahuko). | verified (tahuko); invocation common-practice |
| Bengal | `ওঁ প্রজাপতয়ে নমঃ` | "Om, salutations to Prajapati". Almost always with a butterfly motif; conch motifs are also common. | verified (WeddingWire c1609) |
| Tamil Nadu | `உ` (U+0B89), optionally `சிவமயம்` on the next line | Pillaiyar Suzhi, "Ganesha's curl", heads auspicious documents. Saivite families add சிவமயம்; others add a deity line. | verified (Wikipedia) |
| Andhra / Telangana | `శ్రీరస్తు శుభమస్తు అవిఘ్నమస్తు` | "May there be prosperity, auspiciousness, no obstacles." The card is called శుభలేఖ. | verified (Telugu card, Scribd 424136620) |
| Karnataka | `ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ` | Kannada visarga U+0C83. A family-deity "… ಪ್ರಸನ್ನ" line is common. | common-practice |
| Kerala (Hindu) | no single standard | Often a family-deity line or a nilavilakku (lamp) motif. Ask the family. | unverified |

### 2.3 Jain

| Text | Notes | Status |
|---|---|---|
| `॥ णमो अरिहंताणं ॥` | First line of the Navkar Mantra; the ceremony opens with it. | verified (jainqq.org) |
| `॥ श्री महावीराय नमः ॥` | Simple alternative. | common-practice |
| `मंगलं भगवान वीरो, मंगलं गौतमो गणी ।`<br>`मंगलं स्थूलिभद्राद्या, जैन धर्मोऽस्तु मंगलम् ॥` | Śvetāmbara Mangal verse, used in the Jain wedding. 82 units. | verified (jainqq.org) |
| `मंगलं भगवान वीरो, मंगलं गौतमो गणी ।`<br>`मंगलं कुन्दकुन्दार्यो, जैनधर्मोऽस्तु मंगलम् ॥` | Digambara variant. 81 units. | common-practice |

Ask which sect the family follows. Use no Ganesh imagery on Jain cards. The Jain emblem (a hand with a wheel, which includes a swastika) is Jain-appropriate. The avagraha in धर्मोऽस्तु is U+093D.

### 2.4 Sikh

| Text | Notes | Status |
|---|---|---|
| `ੴ` (U+0A74, one code point, never ੧+ਓ) | **Recommended default.** Set it alone at 48–64 px. | verified (123weddingcards) |
| `ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ` | Current app default. This is Gurbani: see the Southall guidance in §0. | verified |
| `ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖ਼ਾਲਸਾ ॥ ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫ਼ਤਹਿ ॥` | The Fateh greeting; also works as a closing line. ਖ਼ and ਫ਼ carry the nukta (NFC stores base + U+0A3C). | common-practice |
| `ਸਤਿਨਾਮ ਵਾਹਿਗੁਰੂ` | | common-practice |
| `☬` Khanda (U+262C) | Draw it as vector art; the font glyphs are weak. Mukta Mahee lacks it. | verified |
| SGGS Ang 788: ਧਨ ਪਿਰੁ ਏਹਿ ਨ ਆਖੀਅਨਿ ਬਹਨਿ ਇਕਠੇ ਹੋਇ ॥ ਏਕ ਜੋਤਿ ਦੁਇ ਮੂਰਤੀ ਧਨ ਪਿਰੁ ਕਹੀਐ ਸੋਇ ॥੩॥ | Print the English by default: "They are not called husband and wife who merely sit together. They alone are called husband and wife who have one light in two bodies." Verify the Gurmukhi against the SGGS before use. | standard |

Sources: the Southall guidelines (sgsss.org PDF) and a 2008 Sikh blog post on printed beadbi (mistakesingh) both argue against Gurbani on disposable cards, and suggest transliteration or translation instead.

### 2.5 Muslim

| Text | Notes | Status |
|---|---|---|
| `بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ` | Current app default. Its code points are standard (U+0652 sukun, U+0670 dagger alef, U+0671 alef wasla). Set it in Amiri at 34–44 px with line-height 2.0. | verified |
| `﷽` (U+FDFD) | **Avoid unless measured.** It renders completely differently per font: a very wide stretched line in Amiri and Noto Naskh Arabic, a tiny cartouche in Scheherazade New and Lateef, a stacked form in Gulzar, and it is missing in Markazi Text, Mirza, Aref Ruqaa, Reem Kufi and El Messiri. | verified (specimen) |
| `786` | Opt-in only. Darul Uloom Deoband advises not printing sacred text on cards as a precaution; Darul Iftaa Birmingham allows 786 where disrespect is feared; others say 786 is no substitute or call it an innovation. | verified (islamqa.org fatwas) |
| `وَخَلَقۡنَٰكُمۡ أَزۡوَٰجࣰا` | Qur'an 78:8, "And We created you in pairs." 26 units, so it fits the slot. Good under the Bismillah. | standard |
| Qur'an 30:21 (full text in the JSON) | The most-quoted Nikah verse. 187 units, so it needs a verse field. If shortening, stop only at the waqf mark after `وَرَحۡمَةًۚ`. | standard |
| `وَمِن كُلِّ شَيۡءٍ خَلَقۡنَا زَوۡجَيۡنِ` | Qur'an 51:49 (first part). | standard |
| `بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ` | The Nikah dua (Abu Dawud 2130, Tirmidhi 1091). 71 units. It is grammatically addressed to the groom; it is used on cards anyway. | verified |
| `بفضلِ تعالیٰ` | Urdu opener, "by the grace of the Almighty". Set it in Nastaliq. | common-practice |

**Two Unicode traps:**

1. **Quranic marks.**
   - Quranic text copied from quranenc/KFGQPC-encoded sources (including the popular `quran-json` package) stores open tanween as U+0657 (inverted damma) and U+0656 (subscript alef). Amiri, Scheherazade New and Noto Naskh Arabic then draw the **wrong vowel marks**: see `_type-work/specimens/quran-marks.png`.
   - Convert these to U+08F0 and U+08F2 (done in the deck), or use Tanzil-encoded text.
   - Ask a qualified reader to proof the verse in the final font.
2. **Urdu letters.**
   - Urdu must use ک U+06A9, ی U+06CC, ہ U+06C1, ے U+06D2 and ھ U+06BE, not Arabic ك ي ه. Text typed on an Arabic keyboard layout gives wrong letterforms in Nastaliq.
   - Urdu digits are U+06F0–06F9, the year takes ء, the full stop is ۔ (U+06D4) and the comma is ، (U+060C).
   - Keep the Qur'anic Bismillah in Arabic code points.

### 2.6 Christian

| Text | Notes | Status |
|---|---|---|
| With the blessings of the Lord | App default. Put a small **drawn** cross above it, never the dagger †. | verified |
| By the grace of God | | common-practice |
| "What therefore God hath joined together, let not man put asunder." — Mark 10:9 | KJV (public domain in India). 79 units. | standard |
| "Love is patient, love is kind." — 1 Corinthians 13:4 | NIV wording, the one Indian cards most often quote. NIV is copyrighted; short quotes are fine with the version named. KJV reads "Charity suffereth long…". | standard |
| "A threefold cord is not quickly broken." — Ecclesiastes 4:12 | KJV. | standard |
| "This is the day which the LORD hath made; we will rejoice and be glad in it." — Psalm 118:24 | KJV. 93 units. Set LORD in real small caps. | standard |
| "We love him, because he first loved us." — 1 John 4:19 | KJV. | standard |
| "I found him whom my soul loveth." — Song of Solomon 3:4 | KJV, part verse. | standard |
| "जिसे परमेश्वर ने जोड़ा है, उसे मनुष्य अलग न करे।" — मरकुस 10:9 | Close to the Hindi O.V. Check against the family's edition. | draft-native |

- **Catholic:** "Nuptial Mass".
- **Protestant (CSI, CNI, Mar Thoma):** "in Holy Matrimony" or "will be solemnised at". Sources: WeddingWire forum threads.
- **Kerala Christian:** betrothal in church is മനസ്സമ്മതം (Manasammatham); the tying of the minnu is മിന്നുകെട്ട്. The St Thomas cross is a fitting motif.
- **Goan Catholic:** "Ros" (the Haldi equivalent).

### 2.7 Universal

- **Lines:**
  - "Together with their families" (app fallback, verified).
  - "With the blessings of our elders".
  - Hindi: `बड़ों के आशीर्वाद से`.
- **Kabir, for non-religious or interfaith cards:** `पोथी पढ़ि पढ़ि जग मुआ, पंडित भया न कोय ।` / `ढाई आखर प्रेम का, पढ़े सो पंडित होय ॥` ("…whoever reads the two and a half letters of *love* is wise"). 78 units.
- **Bengali couples:** Tagore, `তুমি রবে নীরবে হৃদয়ে মম`. Tagore's works are public domain in India.

---

## 3. Wording per function

The full lines for every function are in `copy-deck.json → functions.<FUNCTION>.{en,hi,…}`. Each block has `lines` (the card in reading order), `slots` (mapped to the app's invocation / hostLine / inviteLine / couple / function / date / time / venue / hashtag / extras) and `alternatives`.

The sample family:

- Ananya Sharma and Vihaan Rathore.
- Bride's parents: Mrs. Sunita & Mr. Rajesh Sharma. Groom's parents: Mrs. Meenakshi & Mr. Arvind Rathore.
- Venue: Kesar Bagh, Udaipur.
- Dates, avoiding Kharmas and inside the muhurat lists:
  - Roka: Sunday 17 Jan 2027.
  - Engagement: Sunday 24 Jan 2027.
  - Mehendi and Cocktails: Thursday 25 Feb.
  - Haldi and Sangeet: Friday 26 Feb.
  - Wedding: Saturday 27 Feb.
  - Reception: Sunday 28 Feb 2027.

### 3.1 Shared building blocks

- **Host line.**
  - Name both parents by first name: "Mrs. Sunita & Mr. Rajesh Sharma". Hindi: `श्रीमती सुनीता एवं श्री राजेश शर्मा`.
  - Never "Mr. & Mrs. Rajesh Sharma".
  - Couple-hosted cards: "Together with their families".
- **Ceremony versus social register** (common etiquette):
  - "request the honour of your presence" for the religious ceremony (Pheras, Nikah, Anand Karaj, church).
  - "request the pleasure of your company" for Sangeet, Reception and the like.
- **Bride's card versus groom's card.**
  - Bride's: "…their daughter Ananya with Vihaan, son of …". Groom's: "…their son Vihaan with Ananya, daughter of …".
  - Hindi uses सुपुत्री / सुपुत्र. Bride honorific: आयुष्मती, or सौभाग्यकांक्षिणी (सौ. कां.). Groom: चिरंजीव (चि.).
  - Marathi: चि. सौ. कां. (bride) and चि. (groom).
  - Tamil: திருவளர்செல்வி (bride) and திருநிறைச்செல்வன் (groom).
  - Telugu: చి॥ల॥సౌ॥ (bride) and చి॥ (groom).
  - Bengali: কল্যাণীয়া / কল্যাণীয়.
  - Gujarati: ચિ. for both.
  - Urdu: صاحبزادی / صاحبزادے, with ولد / بنت (son of / daughter of).
- **Family list at the foot.** This needs an optional `familyLine` slot after the venue.
  - Hindi: `दर्शनाभिलाषी:` (eager for your darshan), `स्वागतोत्सुक:` (eager to welcome), `विनीत`, `निवेदक`.
  - Muslim cards in Devanagari: `मुंतज़िर` / `आमद के मुंतज़िर`.
  - Urdu: `دعاؤں کے طالب` (seekers of your prayers), `منجانب` (from).
  - English: "With best compliments from" + "The Sharma, Mehta and Bansal families".
  - Sources (verified): Patrika (Sanskrit card), Aaj Tak, invitemart, and Pinterest notes in `pin-other-functions.md`.
- **Kids' line** (optional, 28–32 px, near the foot).
  - Hindi: `बाल मनुहार: मेरी दीदी की शादी में ज़रूर आना — कियान, मायरा`.
  - Hinglish: "Meri Ananya Didi ki shaadi mein zaroor aana" (WeddingWire, verified pattern).
  - Gujarati: `ટહુકો: મારા ભાઈના લગ્નમાં જરૂર આવજો` (verified).
  - Punjabi: `ਮੇਰੇ ਵੀਰ ਦੇ ਵਿਆਹ ’ਤੇ ਜ਼ਰੂਰ ਆਉਣਾ` (draft-native).
  - Watch the agreement: "Meri … Didi", not "Mere … Didi".
- **Deceased relatives.**
  - English: "With the heavenly blessings of Late Smt. Kamla Devi & Late Shri Hari Prasad Sharma" (Urban Company and Paperless Post, verified).
  - Hindi `स्व.`, Marathi `कै.`, Urdu `مرحوم` (male) / `مرحومہ` (female), Hindi-script Muslim `मरहूम` / `मरहूमा`.
  - Place them in a blessing line, never as hosts.
  - Grandparents: paternal only by tradition; both sides on modern cards.
- **RSVP.** "RSVP · Rohan Sharma · +91 98XXX XXXXX" (Indian 5+5 grouping). Hindi: `संपर्क सूत्र:`. Many traditional Hindi cards carry no RSVP at all.
- **Hashtag.**
  - One per card, CamelCase, 24 characters or fewer, no year.
  - Hinglish particles read naturally: #AnanyaWedsVihaan, #AaravKiAnanya, #JasleenDaGurveer, #ParthNiDhruvi.
  - Set it in the small caps or sans, never in the script.

### 3.2 Save the Date (SAVE_THE_DATE)

- **English**
  - Headline: "Save the Date".
  - Lines: "Ananya & Vihaan / are getting married / Saturday, 27 February 2027 / Udaipur / Invitation to follow".
  - Alternatives: "ask you to save the date for their wedding" (close to the app's default line); casual "would love you there".
- **Hindi**
  - Keep the headline transliterated: `सेव द डेट`.
  - Lines: `अनन्या और विहान` / `परिणय सूत्र में बंधने जा रहे हैं` / `शनिवार, 27 फ़रवरी 2027` / `उदयपुर` / `निमंत्रण पत्र शीघ्र ही`.

### 3.3 Roka and Engagement (ROKA, ENGAGEMENT)

- **Roka** is North Indian and Punjabi, small, family-only and usually followed by lunch.
  - English: "The Sharma and Rathore families / invite you to celebrate the Roka of / Ananya & Vihaan / Sunday, 17 January 2027 / 12:30 pm · Lunch to follow".
  - Hindi: `अनन्या और विहान की रोका रस्म में आपको सादर आमंत्रित करते हैं` · `दोपहर 12:30 बजे · रस्म के बाद भोजन`.
- **Engagement**
  - English: "invite you to the engagement of their daughter … with Vihaan, son of … / 7:00 pm · Dinner to follow".
  - Hindi: `अपनी सुपुत्री अनन्या की सगाई चि. विहान … के साथ होने के शुभ अवसर पर आपको सपरिवार आमंत्रित करते हैं` · `प्रीतिभोज रात्रि 8 बजे से`.
- **Regional names:** Sagai or Mangni (North), Chunni Chadhana (Punjabi), Tilak (UP and Bihar, at the groom's home), Gol Dhana (Gujarati), Sakharpuda (Marathi), Nischayathartham / நிச்சயதார்த்தம் (Tamil), Nischitartham (Telugu), Ashirbad (Bengali), ನಿಶ್ಚಿತಾರ್ಥ (Kannada).

### 3.4 Haldi (HALDI)

- **English:** "invite you to the Haldi of their daughter", or "Join us for Ananya's Haldi". Then "10:30 am · Brunch to follow", and "Wear yellow, and something you don't mind getting turmeric on."
- **Dress-code lines seen on Pinterest:** "Yellows and Oranges", "Shades of Sunshine". "Wear yellow and bring your sparkle!" is too cute. A plain "Dress code: Yellow" is my own suggestion.
- **Hindi:** `हल्दी की रस्म में आपको सादर आमंत्रित करते हैं` · `प्रातः 10:30 बजे · साथ में जलपान` · `पहनावा: पीले रंग के कपड़े`.
- **Regional names** (verified: WeddingWire c886, Wikipedia):
  - Gaye Holud / গায়ে হলুদ (Bengali).
  - Pithi / પીઠી (Gujarati and Rajasthani).
  - Mangala Snanam (Tamil and Telugu); Pelli Kuthuru (Telugu bride ceremony).
  - Haldi or हळद (Marathi).
  - Vatna or Maiyan / ਵਟਣਾ, ਮਾਈਆਂ (Punjabi).
  - Manjha or Ubtan (Hyderabadi and North Indian Muslim).

### 3.5 Mehendi (MEHENDI)

- **Spelling:** Hindu North families use "Mehendi"; Punjabi and Muslim families usually "Mehndi"; South Indian English often "Mehandi". Let the family choose.
- **English:** "invite you to the Mehendi of their daughter / 3:00 pm onwards · Hi-tea / Dress code: Garden festive" (also "Colourful", "Festive pastels").
- **Hindi:** `मेहंदी की रस्म में आपको सादर आमंत्रित करते हैं` · `दोपहर 3 बजे से` · `पहनावा: रंग-बिरंगे परिधान`.
- **Urdu:** `رسمِ حنا` / `رسمِ مہندی` (draft-native).

### 3.6 Sangeet and Cocktails (SANGEET, OTHER)

- **Sangeet**
  - English: "An evening of music and dance to celebrate Ananya & Vihaan / 7:30 pm · Dinner to follow / Dress code: Indo-western" (or "Glitz & glam").
  - Hindi: `अनन्या और विहान के शुभ विवाह के उपलक्ष्य में आयोजित संगीत संध्या में आप सादर आमंत्रित हैं` · `पहनावा: इंडो-वेस्टर्न`.
  - Variants: महिला संगीत (UP and Rajasthan); Jaggo / ਜਾਗੋ (Punjabi); Garba or Dandiya night (Gujarati); Dholki (Punjabi and Muslim).
- **Cocktails**
  - English: "Join us for cocktails and dinner on the eve of the wedding of … / 8:30 pm onwards / Dress code: Cocktail".
  - Do not offer cocktail wording by default on Jain, Muslim or Sikh templates: Islam and the Sikh Rehat Maryada forbid alcohol, and many Jain and observant Hindu families avoid it. Offer "Dinner" or "Sangeet & Dinner" instead.

### 3.7 Wedding and Pheras (WEDDING)

- **English, bride's card:** "॥ श्री गणेशाय नमः ॥ / Mrs. Sunita & Mr. Rajesh Sharma / request the honour of your presence at the wedding of their daughter / Ananya / with / Vihaan / son of Mrs. Meenakshi & Mr. Arvind Rathore / Saturday, 27 February 2027 / Baraat 7:00 pm · Pheras 10:15 pm / Kesar Bagh, Lake Pichola Road, Udaipur / #AnanyaWedsVihaan".
- **Hindi.** This is the natural formal structure:
  ```
  श्रीमती सुनीता एवं श्री राजेश शर्मा
  अपनी सुपुत्री आयुष्मती अनन्या का शुभ विवाह
  चिरंजीव विहान (सुपुत्र श्रीमती मीनाक्षी एवं श्री अरविंद राठौड़)
  के साथ शनिवार, 27 फ़रवरी 2027 को होना निश्चित हुआ है।
  इस मांगलिक अवसर पर आप सपरिवार सादर आमंत्रित हैं।
  बारात आगमन: सायं 7 बजे · फेरे: रात्रि 10:15 बजे
  दर्शनाभिलाषी: समस्त शर्मा परिवार
  ```
- **Hindi programme words** (verified on a Sanskrit-language card, Patrika):
  - Use `विनायक स्थापना`, `वरमाला`, `फेरे` / `पाणिग्रहण संस्कार`, `प्रीतिभोज`, `विदाई`.
  - The groom's card says `बारात प्रस्थान` (departure); the bride's card says `बारात आगमन` (arrival).
- **Pheras / Muhurtham.**
  - The time is the family's muhurat. The app must never suggest one.
  - North India: "Pheras at the auspicious hour of 10:15 pm" / `शुभ मुहूर्त: रात्रि 10:15 बजे`.
  - Tamil: `சுப முகூர்த்தம்: காலை 9.00 மணி முதல் 10.30 மணி வரை` (a window; Tamil Nadu and Kerala write "9.00").
  - Telugu: to the minute, around జీలకర్ర బెల్లం.
  - Kannada: ಧಾರಾ ಮುಹೂರ್ತ (verified).
  - Marathi: `शुभमुहूर्त: सकाळी ११ वा. ३५ मि.`.
  - Bengali: the lagna time, plus শুভদৃষ্টি and সম্প্রদান.
- **Regional full-card drafts** in the JSON (all draft-native):
  - Tamil: initials first; the Tamil year, month, nakshatra and lagnam come from the panchangam.
  - Telugu: classic `మీరు సకుటుంబ సపరివార సమేతంగా విచ్చేసి వధూవరులను ఆశీర్వదించవలసిందిగా ప్రార్థన`.
  - Kannada.
  - Malayalam: add the house name under each parent's name.
  - Bengali: sadhu-bhasha, ending `পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।` and `বিনীত`.
  - Gujarati: `…ના શુભ લગ્ન … નિર્ધાર્યા છે` and `પધારશોજી`.
  - Marathi: `…यांचा शुभविवाह … करण्याचे योजिले आहे`, ending `ही नम्र विनंती`.
- **Christian variants:** Catholic Nuptial Mass in Goa, Kerala Holy Matrimony with house names, and a Universal couple-hosted card.

### 3.8 Nikah and Walima (WEDDING / RECEPTION with renamed titles)

- **Who sends what.** The bride's family sends the Nikah card; the groom's family hosts the Walima. Three layouts are common: one card, two cards, or a Nikah card with a Walima insert (Zola, Paperlust, 123weddingcards).
- **Nikah, English:** "Bismillah / Mr. Mohammad Arif & Mrs. Nasreen Siddiqui / request the honour of your presence at the Nikah of their daughter / Mehreen / with / Faizan / son of Mr. Tariq & Mrs. Shabana Qureshi / Insha'Allah on Friday, 5 February 2027 / After Asr prayers, 4:30 pm / Gulmohar Lawns, Lucknow / Dinner to follow".
  - Tying the time to a prayer (Asr, Maghrib, Isha) is very Indian-Muslim and very human. Allow free text in the time field.
- **Hindi (Hindustani):**
  - Lines: `बिस्मिल्लाहिर्रहमानिर्रहीम` … `इंशाअल्लाह, शुक्रवार, 5 फ़रवरी 2027` · `बाद नमाज़-ए-अस्र` · `आपकी तशरीफ़आवरी हमारे लिए बाइस-ए-मसर्रत होगी` · `मुंतज़िर: सिद्दीक़ी परिवार`.
  - Keep the nuktas.
- **Urdu** (draft-native):
  ```
  بفضلِ تعالیٰ
  ہماری صاحبزادی مہرین کا عقدِ مسنون
  فیضان ولد جناب طارق قریشی کے ہمراہ
  ان شاء اللہ بتاریخ ۵ فروری ۲۰۲۷ء بروز جمعہ بعد نمازِ عصر
  قرار پایا ہے۔
  بمقام: گل مہر لانز، لکھنؤ
  آپ کی تشریف آوری ہمارے لیے باعثِ مسرت ہوگی۔
  دعاؤں کے طالب: محمد عارف صدیقی و اہلِ خانہ
  ```
- **Walima:**
  - Headline "Dawat-e-Walima" / `दावत-ए-वलीमा` / `دعوتِ ولیمہ`.
  - Urdu: `ہمارے صاحبزادے فیضان کی شادی خانہ آبادی کی خوشی میں` · `بوقت آٹھ بجے شب`.
  - English: "request the pleasure of your company at the Walima of their son".

### 3.9 Anand Karaj (WEDDING renamed) and Reception (RECEPTION)

- **Anand Karaj, English:** "ੴ / Sardarni Harpreet Kaur & Sardar Kulwant Singh Sandhu / request the honour of your presence at the Anand Karaj of their daughter / Jasleen Kaur / with / Gurveer Singh / … / Milni 8:30 am · Anand Karaj 9:30 am / Gurdwara Sahib, Sector 34, Chandigarh / Langar to follow · Please cover your head in the Gurdwara Sahib".
- **Anand Karaj, Punjabi** (draft-native): `ਵਾਹਿਗੁਰੂ ਜੀ ਦੀ ਅਪਾਰ ਕਿਰਪਾ ਨਾਲ` … `ਦੀ ਸਪੁੱਤਰੀ ਜਸਲੀਨ ਕੌਰ ਦਾ ਆਨੰਦ ਕਾਰਜ` … `ਮਿਲਣੀ: ਸਵੇਰੇ 8:30 ਵਜੇ · ਆਨੰਦ ਕਾਰਜ: ਸਵੇਰੇ 9:30 ਵਜੇ` · `ਆਪ ਜੀ ਨੂੰ ਪਰਿਵਾਰ ਸਮੇਤ ਹਾਰਦਿਕ ਸੱਦਾ ਹੈ` · `ਲੰਗਰ ਉਪਰੰਤ`.
- **Anand Karaj rules:**
  - It takes place only in a gurdwara, before Guru Granth Sahib.
  - It is usually in the morning and over by noon; this is custom, not rule.
  - No muhurat or horoscope: SGPC calls consulting horoscopes for the date a sacrilege.
  - Since 2023 the Akal Takht bars taking the saroop to destination venues (ThePrint, Tribune).
  - Put **Kaur / Singh** in every name.
- **Reception**
  - English, groom's family: "request the pleasure of your company at the reception to celebrate the wedding of their son / 7:30 pm onwards / Dress code: Evening formal".
  - Hindi: `आशीर्वाद समारोह` (alternatives: `स्वागत समारोह`, `प्रीतिभोज`) · `नवदंपति को आशीर्वाद देने अवश्य पधारें`.
  - Regional: বৌভাত (Bengali), ಆರತಕ್ಷತೆ (Kannada, verified), வரவேற்பு (Tamil), સ્નેહ મિલન (Gujarati).

### 3.10 Copy that reads as AI or template (avoid)

- **From the market notes:** "Two hearts, one beautiful journey", "Together in tradition forever", "A beautiful beginning", "Let's paint the day in shades of love, laughter and haldi!", "Your presence will make our day brighter!", "With love, the Bride & Groom".
- **Also avoid:**
  - "embark on a journey", "where two souls become one", "a love story written in the stars", "happily ever after", "tie the knot" puns.
  - Exclamation marks and emoji.
  - English glosses on Indian-only cards, such as "Haldi (Turmeric Ceremony)". Offer the gloss as a toggle for international guests.
  - Honorifics mixed inside one card (Mr./Shri/Sardar).
  - Missing Kaur/Singh, mother's name dropped, a weekday that does not match the date, numeric dates like 11/02/2027 (ambiguous for NRI guests).
  - Straight quotes (D'Souza should be D’Souza) and hyphens for ranges.

---

## 4. Names, venues, dates and times

### 4.1 Sample names (fictional; full parents and notes in the JSON)

| Tradition / region | Couple | Parents (bride / groom) | Notes |
|---|---|---|---|
| North Indian Hindu | Ananya Sharma & Vihaan Rathore | Mrs. Sunita & Mr. Rajesh Sharma / Mrs. Meenakshi & Mr. Arvind Rathore | the pilot family |
| Punjabi Hindu | Riya Khanna & Kabir Malhotra | Mrs. Neelam & Mr. Ashok Khanna / Mrs. Ritu & Mr. Sanjay Malhotra | |
| Marwari | Aditi Agarwal & Kunal Maheshwari | Smt. Sushila & Shri Ramesh Agarwal / … | Shri/Smt. |
| Gujarati | Dhruvi Patel & Parth Shah | Bhavnaben & Hiteshbhai Patel / Nehaben & Jigneshbhai Shah | -ben / -bhai |
| Marathi | Sayali Gokhale & Aniket Kulkarni | Sau. Madhuri & Shri. Prakash Gokhale / Sau. Anjali & Shri. Milind Kulkarni | चि. सौ. कां. |
| Bengali | Ishani Chatterjee & Souvik Banerjee | Mrs. Sutapa & Mr. Debasish Chatterjee / Mrs. Rupa & Mr. Partha Banerjee | চট্টোপাধ্যায় / বন্দ্যোপাধ্যায় |
| Tamil | R. Meenakshi & S. Karthik | Thiru. K. Raghavan & Tmt. R. Lalitha / Thiru. P. Sundaram & Tmt. S. Vasanthi | father's initial first |
| Telugu | Kolluru Sravya & Gollapudi Sai Charan | Sri Kolluru Venkata Ramana & Smt. Padmavathi / … | family name first |
| Kannada | Spoorthi Hegde & Pranav Bhat | Smt. Sudha & Sri Ganesh Hegde / … | |
| Malayali Hindu | Lakshmi Nair & Arjun Menon | Mr. Suresh Kumar & Mrs. Sreelatha ('Sreevalsam', Thrissur) / … | house names |
| Kerala Christian | Ann Mariya Joseph & Jerin Thomas | Mr. Joseph Mathew & Mrs. Mercy Joseph, Kunnathu House, Kottayam / … | |
| Goan Catholic | Joanne Rodrigues & Rohan Pereira | Mr. Anthony & Mrs. Philomena Rodrigues / Mr. Joseph & Mrs. Lourdes Pereira | |
| Sikh | Jasleen Kaur Sandhu & Gurveer Singh Grewal | Sardarni Harpreet Kaur & Sardar Kulwant Singh Sandhu / … | always Kaur/Singh |
| Muslim, North | Mehreen Siddiqui & Faizan Qureshi | Janab Mohammad Arif Siddiqui & Mohtarma Nasreen Siddiqui / … | walad / bint |
| Muslim, Hyderabadi | Sana Fatima & Mohammed Abdul Raheem | Janab Mohammed Abdul Kareem & Mohtarma Rehana Begum / … | |
| Muslim, Kerala | Fathima Hiba & Muhammed Ajmal | Mr. Abdul Rasheed & Mrs. Sajitha / … | |
| Jain | Khushi Jain & Rishabh Doshi | Smt. Sarita & Shri Mahendra Jain / … | sect matters |
| Universal | Tara Iyer & Sameer Kapoor | "Together with their families" | inter-regional, interfaith |

- Avoid sample names that match famous people. I dropped a Marathi writer's name and a well-known cricketer's name for this reason.
- The app's Sikh sample "Simran and Harpreet" is ambiguous, because Harpreet (and Simran) are unisex without Kaur/Singh.

### 4.2 Venue vocabulary

| Region | Words |
|---|---|
| North | Marriage Garden, Lawns, Banquet, Farmhouse, palace hotels |
| Punjab | Gurdwara Sahib (Anand Karaj), hotel (reception) |
| Gujarat | Party Plot, Vadi |
| Maharashtra | Mangal Karyalaya, Lawns |
| Tamil Nadu | Kalyana Mandapam |
| Karnataka | Kalyana Mantapa |
| Telangana / Andhra | Function Hall, Convention Centre |
| Kerala | Auditorium, Convention Centre, temple |
| Goa | church, then hotel lawns |

### 4.3 Date and time formats (checked with Node 22 / ICU 78.3)

| Locale | `Intl` long date (27 Feb 2027) | `Intl` time | What the card wants |
|---|---|---|---|
| en-IN | Saturday, 27 February 2027 | 7:30 pm | same. Use "onwards" for open events and "at" for ceremonies (the app adds "onwards" everywhere). |
| hi-IN | शनिवार, 27 फ़रवरी 2027 (Latin digits) | 7:30 pm | `सायं 7:30 बजे`: prefix प्रातः / दोपहर / सायं / रात्रि and add बजे |
| mr-IN | शनिवार, २७ फेब्रुवारी, २०२७ (Devanagari digits by default) | ७:३० PM | `शनिवार, दि. २७ फेब्रुवारी २०२७`; `सकाळी ११ वा. ३५ मि.` |
| pa-IN | ਸ਼ਨੀਵਾਰ, 27 ਫ਼ਰਵਰੀ 2027 | 7:30 PM | `ਸ਼ਾਮ 7:30 ਵਜੇ` / `ਸਵੇਰੇ 9:30 ਵਜੇ` |
| ur-IN | ہفتہ، ۲۷ فروری، ۲۰۲۷ (Extended Arabic-Indic digits by default; ur-PK uses Latin) | ۷:۳۰ PM | `بتاریخ ۲۷ فروری ۲۰۲۷ء بروز ہفتہ` · `بعد نمازِ عصر` / `بوقت آٹھ بجے شب` |
| bn-IN | শনিবার, ২৭ ফেব্রুয়ারি, ২০২৭ (Bengali digits by default) | ৭:৩০ PM | `সন্ধ্যা ৭টা ৩০ মিনিট` |
| ta-IN | சனி, 27 பிப்ரவரி, 2027 (the bare day name, even for `long`) | 7:30 PM | `21.02.2027 ஞாயிற்றுக்கிழமை` · `காலை 9.00 மணி` |
| te-IN | 27, ఫిబ్రవరి 2027, శనివారం | 7:30 PM | write by hand |
| kn-IN | ಶನಿವಾರ, ಫೆಬ್ರವರಿ 27, 2027 (month before day) | 7:30 PM | write by hand |
| ml-IN | 2027 ഫെബ്രുവരി 27, ശനിയാഴ്‌ച (contains ZWNJ) | 7:30 PM | write by hand |

Two rules follow:

1. Choose digits explicitly with `-u-nu-latn` or `-u-nu-deva`.
2. Never use `Intl` for non-English times.

**February 2027 weekdays:** Tue 2, Wed 10, Sat 13, Sun 14, Mon 15, Sun 21, Sat 27, Sun 28. The Vikram Samvat is 2083 (general knowledge).

---

## 5. Taboos, sensitivities and calendar

### 5.1 Calendar windows, 2026–27

| Window | Dates | Affects | Source |
|---|---|---|---|
| Kharmas | 16 Dec 2026 10:25 am to 14 Jan 2027 9:10 pm | North Indian Hindu weddings, engagements and roka | PanchangBodh, Hindupad (verified) |
| Vivah muhurat, Feb 2027 | On all three lists: 2, 10, 15, 21, 27, 28. North India lists: 2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27, 28 | Hindu sample dates | PanchangBodh, VedicFeed, Hindu-blog (verified) |
| Ramadan | about 9 Feb to 10 Mar 2027; Eid al-Fitr about 9–11 Mar (moon-dependent) | Muslim weddings are rarely held in Ramadan | Gulf News, timeanddate (dates verified; practice common-practice) |
| Lent | Ash Wednesday 10 Feb to Easter 28 Mar 2027 | Catholic weddings are discouraged | days.to (verified dates) |
| Muharram / Ashura | 1 Muharram about 6 Jun 2027; Ashura about 15 Jun | Shia families avoid weddings (often in Safar too). IslamQA calls the wider subcontinent belief a superstition. | IslamQA; imam-us.org; SeekersGuidance |
| Aadi / Ashada / Karkidakam | roughly mid-Jul to mid-Aug | South Indian weddings avoided | Hindupad, Hindutone |
| Sikh | none | No muhurat: any date the families agree | SGPC Rehat Maryada |

Pitru Paksha, Chaturmas and Holashtak are also avoided in many North Indian families (common-practice; dates not checked). The app should only warn gently, never block.

### 5.2 Colours

- **Auspicious:** red, maroon, saffron, yellow, green and gold (Hindu).
- **Avoid as the dominant colour on traditional Hindu wedding or Haldi cards:** black (inauspicious) and stark white (mourning). Ivory and cream grounds are fine and very common.
- **Where white is right:** Kerala Hindu and Christian brides wear white/off-white kasavu, and Bengali red-and-white is bridal.
- **Where dark grounds are fine:** urban Sangeet and Cocktail cards.
- Sources (verified): Kaash, Marvelof, Aza, Wikipedia (Kasavu).

### 5.3 Symbols and imagery

- **No deities, people or faces** (per the brief). Deity images on disposable cards upset many families: some refuse to bin Ganesha cards, which is why seed-ball Ganesha cards exist (The Better India; Hindu Janajagruti Samiti).
- **Muslim designs:**
  - No figurative art: no birds, peacocks, elephants or people.
  - Never Quranic text as texture or pattern, never pseudo-Arabic squiggles.
  - Never crop, overlap, rotate or mirror sacred words.
  - Arches, jaali, geometry, lanterns and florals are fine.
- **Swastika:** Hindu and Jain form only.
  - Upright, arms turning clockwise, with the four dots. Never tilted 45°.
  - Consider omitting it on cards for international guest lists.
  - Sources: HAF explainer, Hinduism Today, NPR and NBC coverage.
- **Sikh:**
  - ੴ and the Khanda at the top only, never as a repeat pattern.
  - No Guru images.
- **Bengali:** butterfly (prajapati) and conch. **Tamil and South:** banana leaves, kolam, kalash, mango leaves.
- **Christian:** a plain drawn cross, doves, rings, olive. Never use † as a cross.
- **Numbers:**
  - 786 for Muslim cards (opt-in).
  - Shagun amounts end in 1 (₹501, ₹1100). This is gifting, not card copy.
  - There is no pan-Indian unlucky number to design around.

### 5.4 Wording sensitivities

- **Gendered wording:**
  - Name both parents.
  - Offer "Pheras" rather than "Kanyadaan" as a heading.
  - Do not assume the bride's family is the host. The app's `whose` handles this.
- **Deceased relatives** go in a blessing line (§3.1).
- **Jain:**
  - Use the sect-specific invocation.
  - Meals before sunset may matter.
  - Add a "Jain food available" line if the family wants it.
- **Muslim:** prefer prayer-relative times. "Insha'Allah" before the date is common.
- **Sikh:** "Langar to follow" and the head-covering note are practical, and families appreciate them.
- **Interfaith and Universal:** "Together with their families", no religious invocation, Kabir or Tagore as an optional verse.

---

## 6. Typography

### 6.1 Findings that change the recipe

1. **There are no real small caps from Google Fonts or `@fontsource`.**
   - The WOFF2 files Chromium receives, and the TTFs, carry no `smcp`, `c2sc`, `onum`, `swsh`, `salt` or `ss**` features.
   - `font-variant-caps` therefore produces synthesised caps that are lighter and narrower: see `_type-work/specimens/smallcaps.png` and `pilot-hosts-crop.png`.
   - **Fix:** use the **Cormorant SC** family and type mixed case.
   - Its figures are full cap height. Shrink digits to about 78% in small-caps lines, or keep the date line in mixed case.
2. **Figures.**
   - Cormorant Garamond defaults to old-style figures, so "11 Feb" reads like "ıı Feb". Use `lnum`; the feature exists in Cormorant Garamond, Cormorant SC, Cormorant Upright, Pinyon Script, Imperial Script, Ballet, Playfair Display, Alegreya, Rasa and the Tiro fonts. Cormorant Infant has no `lnum` but is lining by default.
   - `onum` is absent everywhere, so the pilot's `oldstyle-nums` does nothing.
   - Prata's "1" reads as "l". Marcellus's "0" reads as "O". Keep both away from dates.
3. **`lang` changes glyphs and can break fonts.**
   - Martel with `lang="mr"`: श्री becomes शरी and the reph is lost (`_type-work/specimens/langtest.png`).
   - Noto Serif Devanagari switches to Marathi forms of श and ल with `mr`, and to Nepali forms of ५ and ८ with `ne`.
   - Kurale is broken in every language: no reph and no श्र conjunct.
   - Canva cannot set `lang`, so for Marathi use Tiro Devanagari Marathi, which has Marathi forms by default.
4. **Never track Devanagari, Gurmukhi, Bengali, Gujarati or Arabic.** Letter-spacing breaks the headline bar (shirorekha) and Arabic joins.
5. **Line-height.**
   - Devanagari, Gurmukhi, Bengali and Gujarati: 1.5–1.6.
   - South Indian scripts: 1.6–1.7.
   - Naskh with harakat: at least 2.0.
   - Nastaliq: at least 2.2. At 1.6, Noto Nastaliq Urdu collided with the next line in the specimen.
6. **Mixed-script runs.**
   - ੴ on a Hindi card has to be set in Tiro Gurmukhi; the only cmap gap in the copy proof was this case.
   - The Bismillah on an English card has to be set in Amiri.
   - Give each run its own `lang`, `dir` and font.
7. **﷽ and Quranic marks:** see §2.5.
8. **Danda and dotted-circle coverage** decides fonts for South Indian and Gujarati text: see `avoid_fonts` in the JSON.
   - A missing danda in చి॥ or after a shloka falls back to another font's glyph.
   - Missing a dotted circle or ZWNJ: Gurajada, Suravaram, Sree Krushnadevaraya, NTR, Kavivanar, Pavanam, Kumar One and Farsan. Farsan also lacks ૐ.

### 6.2 Shortlist

All are on Google Fonts and on `@fontsource` (5.3.x). Package names, missing glyphs and features for each are in `copy-deck.json → fonts`.

| Group | Use | Notes |
|---|---|---|
| Formal scripts (names only) | Pinyon Script, Corinthia, Imperial Script, Mrs Saint Delafield, Mea Culpa, Monsieur La Doulaise, Ballet | One script per card. Names at 120–220 px. Never all caps, never sentences or addresses. |
| Calligraphic upright | Cormorant Upright | Christian names and verse |
| High-contrast serifs | Bodoni Moda, Gilda Display, Italiana, Libre Caslon Display | 60 px+ for hairlines |
| Old-style / text serifs | Cormorant Garamond, Cormorant Infant, EB Garamond, Alegreya, Spectral, Libre Caslon Text | 30–36 px for details |
| Small caps / sans | Cormorant SC (real small caps); Jost, Josefin Sans for tracked details | Tracking 0.08–0.2em, Latin only |
| Devanagari | Tiro Devanagari Hindi / Sanskrit / Marathi, Noto Serif Devanagari, Martel (not with mr), Eczar, Rozha One (display), Mukta | Avoid Kurale |
| Gurmukhi | Tiro Gurmukhi, Noto Serif Gurmukhi (Mukta Mahee lacks ☬) | |
| Arabic / Urdu | Amiri, Scheherazade New, Noto Naskh Arabic (Naskh); Noto Nastaliq Urdu, Gulzar (Nastaliq) | Amiri Quran has no Urdu letters |
| Tamil | Noto Serif Tamil, Tiro Tamil, Arima (display) | |
| Telugu | Tiro Telugu, Noto Serif Telugu, Ramaraja (display) | |
| Kannada | Tiro Kannada, Noto Serif Kannada | |
| Malayalam | Noto Serif Malayalam, Manjari (display) | Atomic chillus present |
| Bengali | Tiro Bangla, Noto Serif Bengali, Galada (display) | |
| Gujarati | Noto Serif Gujarati, Rasa (Gujarati + Latin), Shrikhand (display) | |

### 6.3 Twelve pairings

Each pairing uses at most three families. Sizes are for a 1080×1920 card. Full specs are in `copy-deck.json → pairings`.

| # | Name | Functions / traditions | Names | Text | Small caps / details | Indic / Arabic |
|---|---|---|---|---|---|---|
| P01 | Rajwada classic | Wedding, Pheras, Engagement · Hindu/Jain/Universal | Pinyon Script 150–200 | Cormorant Garamond 500, 32–36, `lnum` for dates | Cormorant SC 600, 30–34, +0.1em | Tiro Devanagari Hindi 32–36, lh 1.55, no tracking |
| P02 | Evening formal | Reception, Engagement, Cocktail | Bodoni Moda caps 90–130 | Jost 28–32, caps +0.14em | | Noto Serif Devanagari 34 |
| P03 | Haldi daylight | Haldi | Mrs Saint Delafield 150–190 | Alegreya 32–36 | | Eczar heading, Tiro Hindi text |
| P04 | Mehendi garden | Mehendi (Hindu/Muslim/Universal) | Corinthia 160–200 | Spectral 30–34 | | Martel (hi only) or Tiro Hindi; Noto Nastaliq for Muslim |
| P05 | Sangeet night | Sangeet, Cocktail | Italiana caps 90–130 | Josefin Sans 28–32, +0.12em | | Mukta 32; Rozha One headline |
| P06 | Chapel | Christian | Cormorant Upright 120–160 | EB Garamond 30–34 | Cormorant SC for LORD and hosts | Noto Serif Malayalam (Kerala) / Tiro Hindi |
| P07 | Hindi-first | Hindi-only cards | Rozha One 90–140 (Devanagari names) | Tiro Devanagari Hindi 34–38, lh 1.6 | | Cormorant Garamond for any English line |
| P08 | Marathi lagna | Marathi Wedding, Pheras | Pinyon Script or Tiro Marathi 90–120 | Tiro Devanagari Marathi 34, `lang="mr"` | Mukta 28–32 | Never Martel |
| P09 | Gurmukhi | Anand Karaj, Sikh events | Pinyon Script 150–190 | Cormorant Garamond 32–36 | | Tiro Gurmukhi 34–38; ੴ 48–64 |
| P10 | Nikah | Nikah, Walima, Muslim Mehndi | Imperial Script 140–180 (or Gilda caps) | Gilda Display 32–36 | | Amiri 34–44 lh 2.0; Noto Nastaliq Urdu 34–40 lh 2.2 (drop the script if Urdu is present) |
| P11 | South Indian | Tamil/Telugu/Kannada/Malayalam | (Latin names optional) | EB Garamond or Libre Caslon Text 30–34 | | Noto Serif Tamil + Arima; Tiro Telugu + Ramaraja; Tiro Kannada; Noto Serif Malayalam + Manjari; lh 1.6–1.7 |
| P12 | East and West | Bengali and Gujarati | (Latin names optional) | Spectral 30–34 (Bengali) | | Tiro Bangla + Galada; Rasa (covers Latin) + Shrikhand |

### 6.4 Amateur tells in type

- **Scripts misused:**
  - More than one script on a card.
  - A script in all caps, or used for sentences, addresses, hashtags or jokes.
  - Gold bevelled brush-script headlines.
  - The overused Canva defaults: Great Vibes, Allura, Alex Brush, Parisienne, Montserrat.
- **Faked styles:** faux bold, faux italic or faux small caps.
- **Too many styles:** four or five type styles per card, or more than three families.
- **Layout and legibility:**
  - Everything centred with no axis.
  - Text under 26 px.
  - Low-contrast gold text.
  - Text over busy art.
  - Gradient, glow or bevel on text.
- **Indic errors:**
  - Indic text in a Latin font (fallback glyphs).
  - Dotted circles, or a danda from a different fallback font.
  - Colon instead of visarga; `|` instead of `।` / `॥`.
  - Tracked Devanagari.
  - Broken conjuncts from the wrong `lang`.
- **Arabic and Urdu errors:**
  - Disconnected Arabic or pseudo-Arabic.
  - Arabic code points in Urdu.
  - Cramped Nastaliq.
  - A mis-sized ﷽.
  - Wrong Quranic marks.
- **Figures and punctuation:**
  - Old-style "11" in dates; Prata's "1" and Marcellus's "0".
  - Straight quotes; hyphens for ranges.
  - Mixed date formats, or a weekday that does not match the date.
- **Also:** emoji icons.

### 6.5 What reads as premium

- Two inks plus paper.
- One idea per card.
- Two or three families, with hierarchy built from size and case rather than colour.
- Real small caps for host and venue lines.
- Lining figures and en dashes.
- Correctly shaped Indic text in its own fonts.
- The right invocation and honorifics for the region and sect.
- Practical lines a family would actually write.
- Generous line-height for Indic and Arabic.
- Restrained bilingual layout where the Hindi line has the same weight as the English.

### 6.6 Canva notes (from the Canva Help connector)

- **Language filter.** The font menu has a language filter ("Fonts in your language"). Use it to find Devanagari, Gurmukhi and Arabic fonts.
- **Right-to-left pages.** The page-mirroring setting for RTL lives under Translate.
- **Font uploads.**
  - Upload accepts OTF, TTF and WOFF on Pro, Teams, Business, Education, Enterprise and Nonprofits plans.
  - On a team, only owners, admins and brand designers can upload. The connected account is an owner.
- **Library coverage.** Help could not confirm that Canva carries the whole Google Fonts library, so STUDIO.md's line "every family is also in Canva" is unverified.
  - Check each family in the editor.
  - Upload the OFL files that are missing, with Cormorant SC, the Tiro fonts, Noto Nastaliq Urdu and Gulzar first.
- **Layer-separation import.** Confirm that the small-caps lines arrive as Cormorant SC rather than as Cormorant Garamond in caps.

---

## 7. Flags for the app and the pilot

1. **Kharmas.** `SAVE_THE_DATE_SAMPLE` puts the engagement on 2026-12-20, inside Kharmas. Move it to Sunday 24 Jan 2027 (or before 16 Dec). The Roka on 2026-12-12 is fine.
2. **Pilot wedding date.** The pilot wedding (Saturday 13 Feb 2027) is on none of the three muhurat lists checked.
   - Sunday 14 Feb is on two of the three.
   - Sunday 21, Saturday 27 and Sunday 28 Feb are on all three.
   - The pilot's weekdays are otherwise correct (11 Thu, 12 Fri, 13 Sat, 14 Sun).
3. **Other samples.**
   - The app's Hindu sample (Sunday 14 Feb) is fine.
   - The Muslim sample (4–6 Feb) is before Ramadan, which is fine.
   - The Christian sample (9 Jan) is before Lent, which is fine. Keep Catholic samples out of 10 Feb – 28 Mar 2027.
   - The Sikh sample (gurdwara, morning, no muhurat) is correct, but add Kaur/Singh to "Simran and Harpreet".
4. **Sikh default.** `DEFAULT_INVOCATION.SIKH` is Gurbani. Consider `ੴ` alone, and offer the longer line as an option. This is a product decision to take with Sikh users.
5. **Invocation limit.** The 80-unit limit fits the Ganesh line (19), Vakratunda (80, exactly), Qur'an 78:8 (26), the dua (71), Mark 10:9 KJV (79) and Kabir (78). These do not fit:
   - Mangalam Vishnu (82).
   - The Jain Mangal verses (81–82).
   - Psalm 118:24 (93).
   - Ang 788 in English (164).
   - Qur'an 30:21 (187).

   Add an optional `verse` field of about 200 characters with its own lang/dir/font, rather than raising the invocation limit.
6. **Font per run.** The invocation font must follow the invocation's script, not the card language (ੴ needs Gurmukhi, the Bismillah needs Amiri). Set `lang` and `dir` per run.
7. **Times.**
   - `formatTime` always appends "onwards". Ceremonies (Pheras, Nikah, Anand Karaj, church) need "at", or a free-text time ("After Asr prayers").
   - Non-English times need a hand-written formatter (§4.3).
   - If mr, bn or ur dates are added, choose the digit system explicitly.
8. **Apostrophe.** The Christian sample "D'Souza" uses a straight apostrophe. Use ’ (U+2019).
9. **Missing slot.** There is no slot for the family line (दर्शनाभिलाषी / With best compliments from / دعاؤں کے طالب). Add an optional `familyLine` after the venue.
10. **Pilot CSS** (`design/invitations-2026/designs/01-rajwada-dusk/*.html`):
    - `.sc` and `.scm` produce faux small caps. Switch them to Cormorant SC.
    - `.deva` has `letter-spacing:.02em`. Set it to 0.
    - `.tx` uses `oldstyle-nums`, which has no effect. Watch the old-style "11" in any date not set in `.sc`.
11. **Pheras invite line.** The default invite line for a renamed WEDDING event reads "invite you to the Pheras ceremony of …". Drop "ceremony" when the title already names one (Pheras, Anand Karaj, Nikah).

---

## 8. Open questions

1. Which of the 54 fonts are already in the connected Canva library? Someone needs to check this in the editor. Then upload the missing OFL files to the Brand Kit, Cormorant SC and the Tiro fonts first.
2. Sikh default: keep `ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ` or switch to `ੴ`? Should a Gurbani line be offered on downloadable or printable PDFs at all?
3. Should 786 be offered as an option (opt-in), given the scholarly disagreement?
4. Who proofs the Quranic and Gurbani lines and the regional drafts (pa, ur, ta, te, kn, ml, bn, gu, mr) before release? Every *draft-native* string needs a native reader.
5. Bible translation policy: KJV (public domain) or NIV with the version named?
6. Native digits on Marathi, Bengali and Urdu cards: default them on, or leave the choice to the family?
7. The blocked sources: allow `kingofcards.in` and `www.urbancompany.com` in the session's network settings if the South Indian and wording guides should be read in full. I will fetch them only once that is confirmed.

---

## 9. Sources

- **Invocations and regional:**
  - Shlokam (https://shlokam.org/shloka/vakrathunda-mahakaya.htm); Mantra.tips (https://mantra.tips/en/mantras/vakratunda-mahakaya).
  - WeddingWire India: Bengali cards (https://www.weddingwire.in/wedding-tips/bengali-wedding-cards--c1609), Gujarati cards (https://weddingwire.in/wedding-tips/gujarati-wedding-cards--c2209), Kannada wedding (https://weddingwire.in/wedding-tips/kannada-wedding--c10179), Tamil wedding (https://www.weddingwire.in/wedding-tips/tamil-wedding--c4921), Haldi (https://www.weddingwire.in/wedding-tips/grand-haldi-ceremony--c886), Kerala Christian (https://www.weddingwire.in/wedding-tips/kerala-christian-wedding--c1287), Hindu wording (https://www.weddingwire.in/wedding-tips/hindu-wedding-invitation-wording--c4087).
  - Wikipedia: Pillaiyar Suzhi (https://en.wikipedia.org/wiki/Pillaiyar_Su%E1%B8%BBi), Gaye holud (https://www.wikipedia.org/wiki/Gaye_holud), Kasavu (https://en.wikipedia.org/wiki/Kasavu), Anand Karaj (https://en.wikipedia.org/wiki/Anand_Karaj).
  - Alar Kannada dictionary for ಆರತಕ್ಷತೆ (https://alar.ink/dictionary/kannada/english/%E0%B2%86%E0%B2%B0%E0%B2%A4%E0%B2%95%E0%B3%8D%E0%B2%B7%E0%B2%A4%E0%B3%86).
  - Telugu invitation, Scribd document 424136620 (seen via search).
  - Marathi lagna patrika structure (https://www.theblogchatter.com/blogrolls/the-ultimate-guide-to-writing-a-lagna-patrika-in-marathi-a-step-by-step-approach, seen via search).
- **Jain:** jainqq.org, Jain Marriage Ceremony (https://jainqq.org/booktext/Jain_Marriage_Ceremony/290008 ; https://jainqq.org/booktext/Jain_Marriage_Ceremony_English/034156).
- **Sikh:**
  - SGSSS Anand Karaj Guidelines V1.2 (https://sgsss.org/wp-content/uploads/2024/01/SGSSS-Anand-Karaj-Guidelines-V1.2-Jan-24.pdf).
  - SGPC Rehat Maryada (https://old.sgpc.net/rehat_maryada/section_four_chap_eleven.html ; https://old.sgpc.net/sikhism/anand-sanskar.asp).
  - ThePrint (https://theprint.in/india/akal-takht-bans-installing-guru-granth-sahib-for-destination-weddings/1806427/); Tribune (https://www.tribuneindia.com/news/punjab/akal-takht-bans-taking-guru-granth-sahib-saroop-outdoor-for-destination-weddings-553803/amp).
  - 123weddingcards (https://www.123weddingcards.com/blog/different-features-of-a-sikh-wedding-invitation-card/amp); mistakesingh (http://mistakesingh.blogspot.com/2008/02/wedding-cards-and-printed-beadbi.html).
- **Muslim:**
  - IslamQA, Deoband 24748 (https://islamqa.org/hanafi/darulifta-deoband/24748/kya-gunah-hoga-agar-shadi-ke-kardo-par-allah-ka-nam-786-aur-bissmillah-sharif-na-print-karain/), Birmingham (https://islamqa.org/hanafi/daruliftaa-birmingham/19333/786-2/), Mahmoodiyah (https://islamqa.org/hanafi/mahmoodiyah/53258/writing-786-in-place-of-bismillah-3/), Zambia (https://islamqa.org/hanafi/daruliftaazambia/134665/does-786-represent-bismillah/), the newlywed dua (https://islamqa.org/hanafi/hadithanswers/119514/the-dua-when-congratulating-and-supplicating-for-the-newlywed/).
  - Zola (https://zola.com/expert-advice/invites-paper/invitation-wording/the-traditional-muslim-wedding-invitation); Paperlust (https://paperlust.co/blog/muslim-wedding-invitations/); invitemart (https://invitemart.com/blogs/wordings/muslim-wedding-invitation-wording); 123weddingcards (https://www.123weddingcards.com/blog/islamic-wedding-invitation-guide).
  - Aaj Tak (https://www.aajtak.in/visualstories/education/viral-wedding-card-on-social-media-wrote-bride-and-groom-degree-muslim-shadi-card-viral-pvpw-211741-23-02-2025).
  - Quran text: quran-json 3.1.2 on npm (quranenc.com Uthmani, Sahih International).
- **Hindi and English wording:**
  - Patrika, Sanskrit card from Sikar (https://www.patrika.com/sikar-news/viral-wedding-card-of-sikar-government-teacher-unique-invitation-card-in-sanskrit-language-20525004).
  - Urban Company guides (https://www.urbancompany.com/blog/wedding-invite-wordings-guide-rsvp-compliments-gifts-with-examples-from-real-wedding-cards). These were snippets only; the host was not reachable.
  - Paperless Post (https://www.paperlesspost.com/blog/indian-wedding-invitation-wording/).
  - WeddingWire India samples (https://www.weddingwire.in/wedding-tips/wedding-invitation-wording-samples--c1749).
  - Christian wording: WeddingWire forums (https://www.weddingwire.com/wedding-forums/catholic-wedding-invitation-wording-nuptial-mass-version/c5d6c0b944198fea.html ; https://www.weddingwire.com/wedding-forums/holy-matrimony-on-invites/264f12e939307eee.html); Zola Christian (https://zola.com/expert-advice/traditional-christian-wedding-invitations).
- **Colours and symbols:**
  - Kaash (https://kaashcollection.com/blogs/fashion-guide/indian-wedding-outfit-color-guide); Marvelof (https://marvelof.com/fashion/colours-to-avoid-at-an-indian-wedding-and-why).
  - The Better India (https://www.thebetterindia.com/77487/bengaluru-startup-eco-friendly-wedding-cards/).
  - Hinduism Today on the swastika (https://hinduismtoday.com/magazine/april-may-june-2005/2005-04-the-auspicious-swastika/); HAF Swastika Explainer 2022 (hinduamerican.org).
- **Calendar:**
  - PanchangBodh Kharmas (https://panchangbodh.com/kharmas-start-end-date-dos-and-donts) and muhurat (https://panchangbodh.com/vivah-muhurat?year=2027); Hindupad (https://hindupad.com/khar-maas/); VedicFeed (https://vedicfeed.com/shubh-marriage-dates/february-2027).
  - Gulf News, Ramadan 2027 (https://gulfnews.com/uae/ramadan/when-is-ramadan-2027-the-expected-date-moon-sighting-and-eid-explained-1.500630523); days.to, Lent (https://days.to/when-is/lent-catholic).
  - imam-us.org (https://imam-us.org/can-i-get-married-during-muharram); SeekersGuidance (https://seekersguidance.org/answers/general-counsel/is-it-permissible-to-refrain-from-having-a-wedding-in-muharram/).
  - Hindupad, Ashada (https://hindupad.com/ashada-masam-importance-why-ashad-month-is-inauspicious/).
- **Canva:** Canva Help, via the Canva connector's help tool (font language filter, upload rules, RTL mirroring).

## 10. Files

- **Deck:** `research/notes/copy-deck.json`, the machine-readable deck.
- **Specimens** in `research/notes/_type-work/specimens/`:
  - `devanagari`, `shloka`, `marathi`, `gurmukhi`, `arabic`, `south_east`, `latin_scripts` and `latin_serifs` (`.png`).
  - `langtest.png`, `quran-marks.png`, `smallcaps.png`, and `copy-proof-{a,b,c}.png`.
- **Font data:** `_type-work/font-check.json` (Google Fonts subsets and `@fontsource` versions) and `_type-work/glyph-audit.json` (cmap and OpenType features).
- **Tools** in `scratchpad/tools/type/`: `check-fonts.cjs`, `glyph-audit.py`, `woff2-urls.cjs`, `woff2-features.py`, `specimen.cjs`, `langtest.cjs`, `quran-marks.cjs`, `copy-proof.cjs`, `copy-proof-split.cjs` and `build-copy-deck.py`.

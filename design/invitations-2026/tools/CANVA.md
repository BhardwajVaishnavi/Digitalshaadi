# Putting a card into Canva as an editable design

Canva's own "create design" redraws a card with AI and changes it, so it is not used. The faithful
route is Canva's **layer separation**: upload the full render as an image and let Canva split it into a
background, ornament images and live text. The result keeps the 1080×1920 size, the art pixel for pixel,
and the text as editable text in matching fonts (Devanagari, Gurmukhi, Bengali and Urdu included; Tamil,
Malayalam, Telugu and Gujarati are not read: see "Limits").

## Steps (Canva MCP tools)

1. Render the card: `node tools/render-card.cjs designs/<NN-slug>/<fn>.html --out designs/<NN-slug>/out`
   and use `<fn>.full.png` (the card with its text).
2. `create-upload-url` → a single-use `upload_url`.
3. Upload the bytes (raw body, one POST, nothing else):
   ```bash
   curl -sS -X POST -H 'Content-Type: application/octet-stream' --data-binary @designs/<NN-slug>/out/<fn>.full.png '<upload_url>'
   ```
   The response holds the asset id: `{"mediaId": "M…"}` for an image. A used or expired URL fails:
   ask for a new one, never retry the same URL.
4. `separate-image-layers` with `asset_id` = that id and `title` = `S01 Rajwada Dusk · Haldi`
   (design number from the folder name, design name, function; e.g. `D14 Kerala Kasavu · Wedding` for a
   single design numbered 11–20). It returns `job_id` + `continuation_token`.
5. Poll `get-separate-image-layers-job` with both, waiting `polling_policy.wait_seconds` between calls,
   until it completes. It returns the new design's id and edit URL.
6. `read-design` on the new design (fields `design_metadata`, `design_content`, `thumbnails`) and check
   that every line came through as text:
   `node tools/canva-textcheck.cjs designs/<NN-slug>/out/<fn>.qa.json @<file>` (write the design_content to a file first; quotes in the text break a shell argument)
   The check fails on a missing line and on a line read letter by letter (`spacing`: "U d a i p u r").
   If a line is missing, look at the thumbnail: the separation sometimes paints a small, low-luminance
   line out of the art and drops it (the S01 sangeet's 30 px gold hashtag, twice). Retrying the same image
   gives the same result; enlarge or strengthen that line in the card (34 px or more for a lone short
   line), re-render, upload and separate again. Move the superseded design into the
   `zz Replaced imports (safe to delete)` folder. Never fix an import by editing the Canva design
   (edits need the user's approval before they are saved).
7. `move-item-to-folder` into the function's folder (below). Also file the uploaded source image into
   the folder's `_sources` subfolder, or leave it in Uploads.

## Limits and known misreadings (December 2026)

- **AI allowance.** Layer separation is Canva's Magic Layers, which draws on the account's monthly AI
  allowance (it resets on the subscription renewal date). Once the allowance is used up it keeps working
  with short pauses: `separate-image-layers` then answers `{"status":"failed","failure":{"code":
  "quota_cooldown"}}`. Wait a minute or two and call it again with the same asset id (no new upload).
  Run imports one at a time, never in parallel. On 7 December 2026 the allowance ran out: cards then went
  through after 1 to 16 cooldowns of 90 s each, so allow up to half an hour a card, and do not retry a
  separation for anything this file says retrying cannot fix.
- **The cooldown grows.** Later the same day the gap between successful separations doubled with each one:
  about 4 minutes for eight imports (02:59 to 03:31 UTC), then 10, 17, 33 and 61 minutes, and then more than
  an hour and a half with none (63 refusals in a row at 90 s intervals). Calling every 90 s does not get a card
  through sooner. Once the gaps start to grow, make one call about when the next window is due and then one
  every 20 to 30 minutes, spend each success on the card that matters most (a design's wedding card before its
  other cards), and keep an import that drops a line instead of spending a second separation on it (record the
  line under `fix_in_canva`).
- **No other route without AI.** `create-upload-url` also takes a PDF, but the upload answers with a
  `fileId` (not a `mediaId`) and makes no design; the only tool that takes that id is `create-design`, which
  redraws with AI and is not used. `import-design-from-url` needs a public URL, and generated files are never
  put on public hosting to get one. A person can still import a card's PDF (`out/<fn>.pdf`, live text with
  the fonts embedded) by hand in the Canva app, which makes an editable design without the AI allowance; that
  route is untested here.
- **Wide tracking.** Short lines tracked wider than about 0.16em are read letter by letter
  ("U d a i p u r", once with a dotless "ı"), which leaves stray spaces in the editable text. Keep
  tracking at 0.16em or less on lines that must import as text.
- **Visarga.** The visarga in नमः (U+0903) can come back as an ASCII colon (नम:). The text check reports
  it as missing. Retrying gives the same result, and small changes to the line only shuffle which
  characters are misread. Keep the import if every other line is right, and record the character in
  canva.json under `fix_in_canva`: it is put right in Canva only with the user's approval. On the S02 wedding
  (7 December 2026) it happened in Tiro Devanagari Sanskrit at 44 px, whose ॥ came through as U+0965, while
  the same face at 40 px read the S08 wedding's visarga right, so the face alone does not decide it.
- **Scripts the separation cannot read.** It reads Latin, Devanagari, Gurmukhi, Bengali and Urdu, but not Tamil,
  Malayalam, Telugu or Gujarati (7 December 2026: S06 and D15 for Tamil and Malayalam, D14 for Telugu, S07 for
  Gujarati, whose five lines all came back as Devanagari look-alikes, શુભ લગ્ન as ‘शुद्ध पृभ्त’). Such a line is
  erased from the art and comes back as live text in another script, different on each try: Gurmukhi,
  Cyrillic, Odia, Thai, Bengali, Devanagari. Round Thai letters can pass for Malayalam, and a Bengali line
  for Telugu, at a glance, so check those lines by reading (code point by code point), not by eye. A short
  line can also be erased and dropped outright, with no text box at all (D14's 44 px చి॥ at 9.2:1), so the
  dropped-line remedy below (enlarge, strengthen) does not apply to these scripts. Retrying does not help,
  and no change to the card (size, contrast, tracking) does either. Do not retry for such a line: keep the
  import if every other line is right, and record each such line under `fix_in_canva` with the exact string,
  its font, size, colour and place, to be retyped in Canva (with the user's approval). Where the erased
  line touched other art (a rule under a word), the art layer is left paler there; note it. Bengali came
  through on the S03 wedding (7 December 2026): ওঁ প্রজাপতয়ে নমঃ in Tiro Bangla 44 px and শুভ বিবাহ in Galada
  100 px matched the card code point for code point, including the visarga ঃ (U+0983) and the য় written as
  YA plus NUKTA (U+09AF U+09BC). Still check Bengali lines that way on every card. Kannada is untested: treat
  a wrong-script result the same way.
- **Quranic spelling in Arabic.** The Bismillah set in Amiri with its Quranic marks (بِسْمِ ٱللَّٰهِ
  ٱلرَّحْمَٰنِ ٱلرَّحِيمِ) comes back joined and right to left but respelt in the common print form: plain alef
  U+0627 for each alef wasla U+0671, no fatha before the dagger alef, and a sukun added on the ya of
  ٱلرَّحِيمِ (S05, the same in five imports; one stored the shadda before the fatha, which is canonically
  the same text). Retrying does not help: record it under `fix_in_canva`.
  Urdu in Noto Nastaliq comes through with its code points, though a single zer (kasra U+0650) can be
  dropped (S05's رسمِ حنا). Right code points can still be drawn wrong: Canva's face showed the S05 Nikah
  headline دعوتِ نکاح (52 px) as ‘دعوت ن اح’, the keheh missing and the joining broken, on the green patina
  card's first import and on a retry of the black card, though the black card's first import drew it whole.
  Look at every Urdu line on the thumbnail, and record a broken one under `fix_in_canva` (set it in Noto
  Nastaliq Urdu).
- **Curly apostrophes.** A right single quotation mark U+2019 (Insha’Allah, ladies’) can come back as a
  straight U+0027, on some cards and not others (S05). The text check reports the line; record the
  character under `fix_in_canva`. A retry can fix it but has also misread other lines (a name lost a
  letter), so keep the first import unless a retry is right in every line.
- **Words can lose a letter.** The S05 host's name Mujtaba (Amiri italic 34 px) came back as ‘Mujaba’ on
  two retries of the black Nikah and on the first import of the green patina Nikah, so it is not only a
  retry's fault, and the S02 wedding's venue Lawns (Bodoni Moda 40 px roman) came back as ‘Laws’. The text
  check reports the line; read every name and place letter by letter and record a misread word under
  `fix_in_canva`.
- **A middle dot read as a bullet.** The S02 wedding's time line Baraat 7:30 pm · Pheras at 11:15 pm
  (Bodoni Moda 40 px roman) came back with a bullet U+2022 for the middle dot U+00B7, while the S08
  wedding's middle dot came through. The text check reports the line; record the character under
  `fix_in_canva`.
- **Small capitals read as digits.** In a small-caps cut the capital-height I and L can be read as the
  digit 1: the S04 wedding's label Milni (Alegreya SC 400, 40 px, tracked .06em) came back as ‘M11N1’,
  while Anand Karaj on the same line and the 96 px names in the same family came through. The text check
  reports the line. Record the word under `fix_in_canva` rather than spend a second separation on it.
- **The double danda read as Latin letters or bars.** On the S09 wedding the invocation's ॥ (U+0965; Eczar
  500, 34 px) came back on both sides as ‘II’ (two U+0049), with the Devanagari between them right, its
  visarga included; on the D18 wedding (Vesper Libre 40 px) as ‘||’ (two U+007C), and there the visarga of
  नमः came back as a colon too (7 December 2026); and on the D11 wedding (Yatra One 44 px) as ‘II’ again, with
  the visarga as a colon, though Canva's face draws both so like ॥ and ः that the thumbnail does not show it.
  The same marks came through as U+0965 in Tiro Devanagari
  Hindi at 34 px (S01), in Tiro Devanagari Marathi at 44 px (D13), in Anek Devanagari at 44 px (the end
  of Kabir's line on the D17 wedding) and in Tiro Devanagari Sanskrit at 40 px (the S08 wedding's
  invocation, its visarga U+0903 included), so it depends on the face. The text
  check reports the line; record it under `fix_in_canva` rather than retry, and read every ॥ code point by
  code point.
- **Dropped lines.** A separation can drop a line it read correctly before (the S01 wedding's parents
  line, once, after an unrelated change at the top of the card). That is why every import is checked.
  The visarga came through correctly on the S01 wedding's 6 December import, so it is not a fixed rule.
  Nor is a light weight the cause by itself: the S10 Haldi's invitation (Jost Light 300, 40 px, 13.1:1 on
  its lemon wall) was erased with no text box, while the same setting came through on the S10 Wedding,
  Mehendi and Sangeet, the last in cream on a navy wall (7 December 2026).
- **Marks kept in the art.** A lone mark can stay in the art instead of becoming text: the S04 wedding's
  invocation ੴ (Tiro Gurmukhi 56 px, saffron), and the plum middle dot between शुभ विवाह and Wedding in the
  D17 wedding's title (Anek Devanagari 56 px), whose line came back as two text boxes, one on each side of
  the dot. The text check reports such a line as missing. Look at the thumbnail before taking it for a dropped
  line: where the mark is drawn in place, nothing needs doing, so record it in `notes`, not `fix_in_canva`.
- **The art can change a little.** Outside the type, a separation can alter the art itself: on the D20
  save-the-date the middle tile of the date panel's right column, beside the 8, came back with a faint, even
  grey cast, about 3 % darker than its neighbours and than on the card, the only change in its art (8 December
  2026). The thumbnail barely shows it; the difference map against the card does. Record it in `notes`.
- **Typography is Canva's nearest match.** The words come through exactly, but Canva sets them in its own
  font settings. Small caps from an SC cut (Cormorant SC) come back in roman or as tracked upper and lower
  case; lining figures come back old-style; a line typed in capitals can be stored in title case under
  Canva's uppercase setting, so it still shows in capitals and passes the text check, which ignores case
  (S10's SEA BREEZE COURT came back as ‘Sea Breeze Court’, D16's cancel JAISALMER as ‘Jaisalmer’), its
  tracking kept on the S10 Mehendi but lost on the S10 Haldi (about 18 % narrower); a medium weight can come
  back as the regular one (the S10 Reception's date and venue, Jost Medium 500, kept about 70 % of their ink
  on the thumbnail where its other lines kept about 90 %, while the S10 Mehendi and Sangeet kept the medium
  weight); a short line set under another (a city under a venue) can be
  merged into one text box in the first line's style, though on the D12 wedding the merged 36 px house lines
  kept their smaller size. The other way round, a line with a word set in another size (D12's names line
  Aleena with Abin, ‘with’ smaller) comes back as one text box per run, placed as on the card. Upright
  cursives such as Cormorant Upright come back as an upright roman: the single-storey a becomes double-storey
  and the f no longer drops below the line. A true italic can come back upright too: every Bodoni Moda
  italic line on the S02 wedding (the hosts, the invitation, the 140 px names, the parents) came back in an
  upright roman didone, while the S08 wedding's and the D20 save-the-date's italics stayed italic. A script face
  Canva lacks is replaced by one of its own: D20's Corinthia names came back, on the wedding and the
  save-the-date, in another script with other forms for the L, the C and the g and a shorter tail on the g, at
  the same width. None of this fails the text check. Write it in the
  card's canva.json `notes` (not `fix_in_canva`, which is for misread characters); a family editing the
  template sees correct words in a slightly plainer setting. Changing it means editing the Canva design,
  which needs the user's approval.

## Folders

```
DigitalShaadi Invitations · Season 2026-27
  01 Wedding            the 10 suite wedding cards + the 10 single wedding designs
  02 Haldi
  03 Mehendi
  04 Sangeet
  05 Reception
  06 Engagement & Save the Date
  07 E-invite videos    for the films, uploaded by hand (see below)
  zz Replaced imports (safe to delete)
```
Folder ids are in `tools/canva-folders.json`.

## Films

Canva's upload for agents takes images and documents but rejects video ("Unsupported file format" for
MP4, MOV and WebM, tested December 2026), and its other video tools either generate video with AI (never
used here) or import only Claude Motion projects. So the films are delivered with the gallery page, and a
person who wants one in Canva uploads the MP4 in the Canva app (Uploads, Upload files) and moves it into
`07 E-invite videos`.

## Import log

Every import is recorded in `designs/<NN-slug>/canva.json`:
`{ "<fn>": { "design_id", "edit_url", "asset_id", "folder", "title", "text_ok": true, "notes",
"replaced": [<superseded design ids>], "fix_in_canva": [<characters Canva misread, if any>] } }`.

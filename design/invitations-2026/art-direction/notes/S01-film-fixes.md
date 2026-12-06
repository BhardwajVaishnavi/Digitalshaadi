# S01 Rajwada Dusk: film fixes

## Round 1: film finisher, 6 December 2026

Source: `S01-film-review.md` (F1 to F12). This round was given the two design-owned findings, F3 (must) and F12
(could), and both are fixed. The other ten (F1, F2, F4 to F11) are engine-owned (`films/_engine`, `films/_music`,
`render.cjs`) and central. This round did not touch them; they are listed at the end, with the places where this round's
change meets them.

**Result.**
- One change to the design: `design.json → film` gains `"bpm": 97` and `"bars"`. No card changed, and no fact, line or
  other film setting changed.
- `make-film.cjs` re-ran in full and exited 0 with no warnings. It rewrote `film.json` and `beats.json` (97 bpm, 25 bars,
  64.856 s); neither file was edited by hand.
- `film-check.cjs` printed no problems:
  - master: 1080×1920, 64.86 s, 21.4 MB, −16.0 LUFS, −2.7 dBTP;
  - WhatsApp copy: 720×1280, 64.86 s, 6.5 MB (the limit is 16 MB), −16.0 LUFS, −2.2 dBTP;
  - both H.264 Main, yuv420p, BT.709, no B-frames; `poster.jpg` and `contact.png` written.
- Evidence (sheets, summary and measurements):
  - `film-frames` sheets: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix0-01-rajwada-dusk/`;
  - their summary: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix0-01-rajwada-dusk.json`;
  - my timing and motion measurements: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix0-check/`.

### F3 (must, design): fixed

**Change.** In `design.json → film`: `"bpm": 97` and
`"bars": {"open": 3, "haldi": 4, "mehendi": 4, "sangeet": 4, "wedding": 4, "reception": 4, "close": 2}`, as the review
asks. 25 bars of 2.474 s plus the 3 s ring make 64.86 s, inside 6.3's 45–65 s for a five-card suite (it was 63.0 s).

**Reading time.** A window runs from the moment the last line lands to the start of the next wipe. The planned
column uses the review's method (the engine's text plan, `invite.js` read-only). The measured column comes from the
master's frames, from the moment the text visibly stops changing to the moment the wipe is visibly under way.

| Scene | Before (84 bpm, 21 bars) | After (97 bpm, 25 bars), planned | After, measured |
|---|---|---|---|
| Open | 0–8.57 s: 3.07 s | 0–7.42 s: 2.66 s | 2.8–2.9 s |
| Haldi | 8.57–17.14 s: 6.01 s | 7.42–17.32 s: 7.68 s | 7.9 s |
| Mehendi | 17.14–25.71 s: 6.01 s | 17.32–27.22 s: 7.68 s | 7.9 s |
| Sangeet | 25.71–34.29 s: 5.92 s | 27.22–37.11 s: 7.61 s | 7.8 s |
| Wedding | 34.29–45.71 s: 7.95 s | 37.11–47.01 s: 6.88 s | 7.1 s |
| Reception | 45.71–54.29 s: 5.92 s | 47.01–56.91 s: 7.61 s | 7.8–7.9 s |
| Close (to the end) | 54.29–63.0 s: 6.33 s | 56.91–64.86 s: 5.88 s | 6.1 s |

- The function cards now give about 2.5 s each to the date, the time and the venue (2.0 s before), or about 1.0–1.1 s a
  line for all seven or eight detail lines (0.74–0.86 s before).
- The arch wipe is 0.77 s (it was 0.89 s). It is still one type, the ogee window, landing on the bar line. No sampled
  transition frame is darker than luma 37.7 (the cut into the merlot Reception, as before).
- The score re-composed to the new grid: yaman-sitar in D, seed 11, Keherwa at 97 bpm.
  - The alaap fills the 3-bar open, and the theka starts at 7.42 s.
  - The tihai lands on the final sam at 59.38 s, one bar into the close.
  - The Sa rings out to 64.86 s. Over the last 2 s the level falls from about −24 to −98 dB, so the film ends quiet.
- **Frame 0 and the open.** Frame 0 is still the poster, with the names and the date. The venue is in by 4.0 s.
  `poster.jpg` is now taken at 6.22 s, before the first wipe, and shows the whole card.
- **Close and end.** The close holds the names and the date from 58.97 s to the end. The film ends on a held frame:
  steps are 0.05 or less, apart from the 64.0 s keyframe (F10).
- **Holds.** The holds are still. Haldi, Mehendi, Sangeet, the wedding and the Reception measure 0.00–0.05 mean (the
  worst tile is 0.2). The open's and the close's sample windows cross a 2 s keyframe (F10) and read 0.49 and 0.33.
- Every settled frame reads at 480p (`holds-480p.png`), and no text changed.

**What it costs.** Every cost is in engine-owned motion, and each is still open centrally.
- **F2 (must, engine, not landed).** Card-scene arrivals are counted in beats, so they shrink with the tempo.
  - A line now arrives in 0.37 s (it was 0.43 s), 74 ms after the one above it (86 ms before), with 0.26 s between groups.
  - On the master, Haldi's date line goes from invisible to 93% in about 0.21 s (8.20 to 8.41 s), and to 98% by 8.43 s.
    The review measured 0.23 s to 93% at 84 bpm.
  - The review asked for F2 to land first or with F3. F2 is central and nobody in this run edits the engine, so F3
    lands alone.
  - I judge the trade right. The details flashed in as one block before, and they still do. What a family lacked was
    reading time, and that rose by 27% (6.0 s to 7.6–7.7 s).
  - F2's central fix times arrivals in seconds, which removes the link to the tempo. Once it lands, re-run `make-film.cjs`
    (no design change is needed). The cards will then read for about 7 s.
- **F8 (could, engine).** The open's settle is timed from the scene's length and the close's in beats, so both now run
  faster.
  - Open: the peak at the jharokha's bottom edge is about 9.8 px/s, computed from `invite.js` (8.7 px/s by the same
    formula at 84 bpm, where the review measured about 8). Measured on 0.5 s windows, it is 11 ± 3 px/s.
  - Close: about 11 px/s in the half second after the wipe (it was about 10).
  - Both movements are in the frame's lowest 100 px, below all text. The text itself moves 2–5 px/s.
  - F8's central fix (a `settle: 0` switch, or the close's 2.5% spread over the whole close) removes both.
- **The wedding's window.** It shrinks from 7.95 to 6.88 s, or 2.3 s each for the date, the time and the venue.
  - The same card's date and venue are also on screen in the open (from 0 s and 4.0 s), and its date in the close.
  - So it stays at 4 bars. A fifth bar would take the film to 67.3 s.
- **The open's venue.** The open gives its venue 2.66 s (it was 3.07 s) before the first wipe. The same card returns at
  37.1 s.

**Not taken.** The review's alternative keeps 84 bpm and adds only the bars:
- The film becomes 74.4 s, and the windows 8.8–8.9 s.
- Arrivals stay at 0.43 s.
- It needs the art director to accept a film 9.4 s over 6.3's 45–65 s.
- If they prefer it, it is a one-line change: delete `"bpm": 97` and re-run `make-film.cjs`.

**Hand-off for delivery.** No five-card film under 90 s can give 2.5 s to each of seven lines.
- The message that carries the film should repeat each function's date, time and venue.
- This matters most for the two Thursday functions, which differ only in time and venue: Haldi at 10 am in The
  Courtyard, and Mehendi at 4 pm on Lakeside Lawns.
- This design's folder holds no message text, so the message belongs with delivery.

### F12 (could, design): fixed

- **Deleted.** `films/01-rajwada-dusk/out/stills/`: `t3.00.png`, `t4.00.png`, `t5.00.png` and `t5.60.png`, written
  at 12:59.
- **Checked first.** I looked at them before deleting: they are the superseded pilot, with a pink jharokha, "request
  the pleasure of your company" and floating marigolds.
- **Not back.** Only `render.cjs --at` writes that folder. `make-film.cjs` does not, and the folder did not come back
  with this round's render.
- **What `out/` holds now.** Only the deliverables: the master, the WhatsApp copy, `poster.jpg` and `contact.png`.

### Engine findings: central, not in this round

These were not touched:
- F1 (must): the ink reveal on twelve lines.
- F2 (must): card-scene arrivals; see F3 above.
- F4 (should): line order inside a group.
- F5 (should): the temple bell.
- F6, F7, F8, F9, F10 and F11 (could).

**Three observations for the engine and brief owners.**
- **Video and audio lengths no longer match to the frame.**
  - The film's length is no longer a whole number of frames: 64.856 s × 30 = 1945.7.
  - `render.cjs` renders 1946 frames and muxes with `-shortest`. The video stream ends at 64.833 s (1945 frames) and the
    AAC audio at 64.856 s.
  - Viewers cannot see this: the last frame holds over a −98 dB tail.
  - The workflow's `film-frames.cjs` takes its end frames from the container's duration. Its last seek, at 64.806 s,
    comes after the last frame starts (64.800 s), so it gets no frame and the script stops.
  - I ran a copy in my work folder that bounds the last seek by the video stream's length:
    `film-fix0-check/film-frames-vdur.cjs`, a one-line change. The shared script was not changed.
  - Rendering whole frames to the audio's end, or trimming the audio to the last frame, would remove the mismatch.
- **True peak.** The WhatsApp copy now measures −2.2 dBTP (−1.2 dBTP before) and the master −2.7 dBTP. That comes
  from the new score; it is not a fix for F11.
- **The research brief.** Sections 6.2 and 6.3 still quote the pilot at 63 s. It now runs 64.9 s.

## Round 2: film finisher, 6 December 2026

Source: `S01-film-verify.md` (round 1). It left two design-owned findings open, FV3 (should) and FV4 (could). Both
are fixed. Every engine finding it lists is central, and this round did not touch any of them (end of this section).

**Result.**
- **Cards.** One attribute on four cards: the names line of `haldi.html`, `mehendi.html`, `sangeet.html` and
  `reception.html` goes from `data-group="3"` to `data-group="2"`. No word, style or position changed, and
  `wedding.html` is untouched.
  - `render-design.cjs --only haldi,mehendi,sangeet,reception --no-pdf`: 0 problems, 0 warnings. A full render of all
    five cards (with PDFs) followed, so that `out/check.json` lists every card again: 0 problems, 0 warnings.
  - Every `.full.png`, `.art.png` and `.phone.png` and both sheets are identical to round 1's, pixel for pixel, and
    every `qa.json` and `check.json` is unchanged. Only `tools/export-layers.cjs` and the film engine read
    `data-group`, so the cards, Canva and the website see no change.
- **Film.** `make-film.cjs` re-ran in full and exited 0 with no warnings.
  - The film block did not change, so `film.json` and `beats.json` are byte-identical to round 1's (97 bpm, 25 bars,
    64.856 s).
  - The only change in the exported layers is the names line's group on the four function cards.
- **`film-check.cjs`: no problems.**
  - master: 1080×1920, 64.86 s, 21.4 MB, −16.0 LUFS, −2.7 dBTP;
  - WhatsApp copy: 720×1280, 64.86 s, 6.5 MB, −16.0 LUFS, −2.2 dBTP;
  - both H.264 Main, yuv420p, BT.709, 30 fps, no B-frames; `poster.jpg` and `contact.png` written.
- **What changed in the picture, and nothing else.**
  - Decoded at 1/8 size, the new master differs from round 1's only at 7.67–8.93 s, 17.83–18.83 s, 27.43–28.80 s and
    47.53–48.60 s: the four function cards' arrivals. Every other frame is within 6 grey levels (encoder noise).
  - The soundtrack is identical on both copies (the same decoded samples), and `poster.jpg` is byte-identical.
  - The `film-frames` summary (holds, transitions, the end, the audio) matches the verifier's round-1 summary, apart
    from encoder noise: the wedding's hold reads 0.01 / 0.05 (0.00 / 0.09 before), and one transition frame's luma
    215.7 (215.8).
- **New file.** `films/01-rajwada-dusk/whatsapp-message.txt` (FV4).
- **Evidence.**
  - `film-frames` sheets: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix1-01-rajwada-dusk/`;
    their summary: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix1-01-rajwada-dusk.json`.
  - The shared `film-frames.cjs` stopped at the end sheet with "Error: frame at 64.856" (FV5;
    `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix1-01-rajwada-dusk.err`).
    Round 1's local copy (`film-fix1-check/film-frames-vdur.cjs`), which bounds the last seek by the video stream's
    length (one line), wrote every sheet into the same folder. The shared script was not changed.
  - Measurements, scripts and round 1's files, kept for comparison:
    `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix1-check/`
    (`arrivals.py`, `oldnew.py`, `measure.cjs`, `windows.cjs`, `cmp-cards.cjs`, `check-message.cjs`; `before-cards/`,
    `before-film/`).

### FV3 (should, design): fixed

**Change.** `data-group="2"` on the names line ("Ananya & Vihaan", CSS top 604) of the four function cards.
- STUDIO.md makes `data-group` the designer's override for arrival order, and no function card used group 2 before.
- The title stays in group 3 and the details in group 4. Each card now arrives in three steps: who, what, then when
  and where.
- The open and the close draw the wedding card, so they are unchanged.
- F4's central sort (by the ink top) would not change these cards: groups 2 and 3 now hold one line each.
- FV3 could be declined only if F4's central sort landed first. It has not: the engine is unchanged since the review's
  render.

**Arrival order.** The planned starts come from the engine's text plan (`invite.js`, read-only). The measured onsets
are the first frame in which a line's band changes strongly on the master. An ink reveal's soft edge starts off the
glyphs, so it shows about 0.13–0.19 s after its planned start; a fade-up shows within 0.05 s.

| Card | Round 1, measured onsets | Round 2, planned starts | Round 2, measured onsets |
|---|---|---|---|
| Haldi | title 7.67, names line 7.77, details 8.11 s | names line 7.52, title 7.98, details 8.24 s | names line 7.71, title 8.11, details 8.27 s |
| Mehendi | names line 17.60, title 17.87, details 18.00 s | 17.41, 17.87, 18.13 s | 17.60, 18.00, 18.17 s |
| Sangeet | title 27.43, names line 27.57, details 27.87 s | 27.31, 27.77, 28.03 s | 27.50, 27.90, 28.07 s |
| Reception | names line 47.29, title 47.53, details 47.66 s | 47.10, 47.56, 47.82 s | 47.29, 47.69, 47.86 s |

- All four cards now agree, top to bottom: the names line 0.09 s into the scene, the title at 0.55 s, the details from
  0.81 s.
- Haldi and Sangeet no longer write the title before the names line above it.
- The arrival sheets show it (`arrival-1-haldi.png`, `arrival-2-mehendi.png`, `arrival-3-sangeet.png`,
  `arrival-5-reception.png`). At 8.02 s, 17.92 s, 27.82 s and 47.61 s the names line stands alone in the arch, and the
  title is written after it.

**Reading time.** The method is round 1's: planned from the text plan; measured on the master, from the moment the
text stops changing to the moment the wipe is visibly under way.

| Scene | Round 1, planned / measured | Round 2, planned / measured |
|---|---|---|
| Haldi | 7.68 / 7.87 s | 7.49 / 7.73 s |
| Mehendi | 7.68 / 7.93 s | 7.49 / 7.73 s |
| Sangeet | 7.61 / 7.83 s | 7.42 / 7.67 s |
| Reception | 7.61 / 7.80 s | 7.42 / 7.63 s |
| Open, wedding, close | 2.66 / 2.93, 6.88 / 7.07, 5.88 / 6.15 s | unchanged |

- **The cost** is the one FV3 named. The details land 0.19 s later as planned, and 0.14–0.20 s later as measured.
- Each function card still gives about 2.5 s each to the date, the time and the venue (7.63–7.73 s for the three),
  which is F3's target. The WhatsApp copy measures 7.67–7.73 s.
- The length does not change (64.856 s), because the bars are set in the film block.
- **Not taken: the zero-cost alternative** (`data-group="4"` on the title).
  - It keeps the windows, but the details would then follow the title by 74 ms, as if it were one more detail line.
  - In this round's order they follow it by 0.26 s, close to brief 6.5.4's 300–400 ms between groups.
- **After F2 lands centrally.** Arrivals will be timed in seconds and will take longer, and each function card now has
  one more group step. Re-measure the function-card windows then: the verifier expects about 7 s, less this round's
  0.19 s.
- **Still F4's (engine).** In the wedding scene and the close, Vihaan is still written before "with". A design override
  cannot move "with" without dropping it from the close, which keeps only group 3.

### FV4 (could, design): fixed

**File.** `films/01-rajwada-dusk/whatsapp-message.txt` is the message that carries the film, ready to paste.
- It opens with the wedding card's invitation as one sentence: the hosts, the invitation lines, the couple and the
  groom's parents.
- Then it lists each function in date order. Each one gets its name in WhatsApp bold (`*Haldi*`), its date and time,
  its venue and city, and its dress code where the card has one.
- The hashtag comes last.
- Every fact is copied from the cards. `check-message.cjs` compares each line with the cards' own text
  (`out/<card>.qa.json`) and finds no difference.
- It runs to 718 characters, so it can go as the video's caption or as a message of its own.

**Where.** The file sits beside the film, not in the design folder.
- `render-design.cjs` (line 90) warns about any file at the design folder's root other than `design.json`,
  `canva.json`, `assets/`, `out/` and the cards' HTML ("stray file in the design folder"). The design is at 0 warnings.
- The film folder is committed, apart from `cards/`, `out/`, `audio/`, `beats.json` and `index.html`
  (`design/invitations-2026/.gitignore`).
- `make-film.cjs` and `render.cjs` never clear the film folder's root, and `film-check.cjs` does not list it.

**Hand-off for delivery** (this replaces round 1's).
- Send `films/01-rajwada-dusk/whatsapp-message.txt` with the WhatsApp copy (`out/01-rajwada-dusk-whatsapp.mp4`) and
  the poster (brief 6.9).
- It repeats what the film cannot hold for long, above all the two Thursday functions: Haldi at 10 am in The
  Courtyard, and Mehendi at 4 pm on Lakeside Lawns.
- **Declined here (central).** Two steps are outside this round's lane:
  - naming the file in brief 6.9 (the research brief);
  - showing it beside the film on the gallery page (`tools/make-gallery.cjs` and `tools/gallery.html`).
  - One rule would serve every film: "each film folder holds `whatsapp-message.txt`, sent with the WhatsApp copy".

### Engine findings: declined (engine: central)

These were not touched (`films/_engine`, `films/_music`, `make-film.cjs`, `render.cjs`, `tools/`):
- F1 (must): the ink reveal on twelve lines. FV3 adds and removes no reveal; it changes only the order.
- F2 (must): card-scene arrivals take 0.37 s a line, 74 ms apart.
- F4 (should): the "with" in the wedding scene and the close. FV3 fixed the function-card half.
- F5 (should): the temple bell.
- F8 (should, raised by the verifier): the camera settles in the open and the close.
- FV1 (should): the bells stop dead.
- FV2 (should): the last two seconds do not fall.
- F6, F7, F9 and F10 (could).
- FV5 (could): the length is not a whole number of frames. The shared `film-frames.cjs` still stops at the end sheet on
  this film.
- F11 (could) does not reproduce: the WhatsApp copy measures −2.2 dBTP, as it did for the verifier.

Once F1 and F2 land, re-run `make-film.cjs` (no design change is needed) and re-measure the function-card windows.

## Round 3: film finisher, 6 December 2026

Source: `S01-film-verify.md` (round 2). It left three design-owned findings open: FW2 (should), FW1 (should) and FW3
(could). All three are fixed. One step of FW1, the Canva re-import, is handed on to the Canva importer, because this
stage does not use Canva (as with C11 in `S01-fixes.md`). The engine findings are central, and this round did not touch
any of them (end of this section).

**Result.**
- **Message (FW2, FW3).** `films/01-rajwada-dusk/whatsapp-message.txt` gains the street, the invocation and the
  Reception's hosts. It runs to 824 characters (it was 718). No render was needed for it.
- **Card (FW1).** One CSS value in `wedding.html`, line 33: the connector "with" moves from `top:911px` to
  `top:903px`. No word, size or style changed, and the other four cards are untouched.
  - `render-design.cjs --only wedding --no-pdf`: 0 problems, 0 warnings. A full render of all five cards (with PDFs)
    followed, so that `out/check.json` lists every card again and `wedding.pdf` carries the move: 0 problems,
    0 warnings, and `check.json` is identical to round 2's.
  - Against round 2's renders:
    - the four function cards' `.full.png`, `.art.png`, `.phone.png` and `.qa.json` are byte-identical;
    - the wedding's `.art.png` is byte-identical, so the website's art does not change;
    - its `.full.png` and `.phone.png` differ only at the word "with" (card x 513–566, y 908–941);
    - in `wedding.qa.json` only the connector changes: y 910 to 902, contrast 9.01:1 to 9.04:1 (worst 8.68 to 8.76);
    - in `wedding.pdf`, "with" rises 6 pt (8 px at 0.75 pt a pixel), and Ananya and Vihaan stay where they were.
- **Film.** `make-film.cjs` re-ran in full and exited 0 with no warnings.
  - The film block did not change, so `film.json` and `beats.json` are byte-identical to round 2's (97 bpm, 25 bars,
    64.856 s).
  - In the wedding card's exported layers only the connector's box moves (y 896 to 888). Every layer and text image
    is byte-identical.
- **`film-check.cjs`: no problems.**
  - master: 1080×1920, 64.86 s, 21.4 MB, −16.0 LUFS, −2.7 dBTP;
  - WhatsApp copy: 720×1280, 64.86 s, 6.5 MB, −16.0 LUFS, −2.2 dBTP;
  - both H.264 Main, yuv420p, BT.709, 30 fps, no B-frames; `poster.jpg` and `contact.png` written.
- **What changed in the picture, and nothing else.**
  - **Lossless.** I rendered 29 instants straight from the engine, once with round 2's wedding `layers.json` and once
    with this round's (`lossless.cjs`, run on scratch copies of the film page, so the repository was not touched).
    - The frames differ only in the box of "with" (x 512–568, y 908–943), and in Vihaan's box (x 362–726,
      y 908–1076) only while it is written (38.35–38.70 s and 58.10–58.40 s).
    - At 7.0, 12, 37.6, 38.0, 50, 57.0 and 57.5 s the frames are identical. In the open and the close nothing else
      differs, camera settle included.
  - **Encoded.** On the master the rest of the frame differs from round 2's by encoder noise: at most 3.5 grey levels
    at 1/8 size, except where the picture moves.
    - The open's camera settle (0.2–4.8 s): up to 8.2, on the jharokha's edges.
    - The wipe out of the wedding scene (46.2–48.0 s): up to 7.0.
    - The close's settle (57.6–59.6 s): up to 8.0.
    - The differences stop when the camera stops, and the lossless frames at those moments differ only at "with".
  - The soundtrack is identical on both copies (the same decoded samples), and the stream lengths are unchanged.
  - `poster.jpg` differs only around "with", and `contact.png` only in the 22 tiles that show it (0–6, 39–46 and
    58–64 s).
  - The `film-frames` summary (holds, transitions, the end, the audio) matches the verifier's round-2 summary, apart
    from encoder noise: the open's hold reads 0.50 / 0.88 (0.49 / 0.86 before), the wedding's 0.00 / 0.07
    (0.01 / 0.05), and four transition lumas move by 0.1.
  - Sheets looked at: `poster.png`, `arrival-0-open.png`, `arrival-4-wedding.png`, `arrival-6-close.png`,
    `holds-480p.png`, `end.png` and the contact sheet. Every line still reads at 480p.
- **Evidence.**
  - `film-frames` sheets: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix2-01-rajwada-dusk/`;
    their summary: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix2-01-rajwada-dusk.json`.
  - The shared `film-frames.cjs` stopped at the end sheet with "Error: frame at 64.856" (FV5;
    `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix2-01-rajwada-dusk.err`).
    The one-line local copy that bounds the last seek by the video stream's length
    (`film-fix2-check/film-frames-vdur.cjs`) wrote every sheet into the same folder. The shared script was not
    changed.
  - Measurements, scripts and round 2's files, kept for comparison:
    `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-fix2-check/`
    - `check-message.cjs`: the message against the cards;
    - `couple.py` (`couple-before.txt`, `couple-after.txt`): the couple's onsets;
    - `lossless.cjs` (`lossless.txt`, `lossless/`, `sim-old/`, `sim-new/`): the engine frames;
    - `oldnew.py`, `where.py` (`oldnew-master.txt`, `where-master.txt`): the encoded masters;
    - `desc.cjs`, `pixdiff.cjs`, `diffrows.cjs`: spacing and card diffs;
    - `film-check.json`, `make-film.log`;
    - crops: `names-block-before-after-2x.png`, `with-before-after-4x.png`, `poster-names-before-after-2x.png`,
      `wedding-after-half.png`;
    - round 2's files: `before-cards/`, `before-film/`.

### FW2 (should, design): fixed

**Change.** In the message's *Wedding* block, "Kesar Bagh Palace, Udaipur" becomes
"Kesar Bagh Palace, Lake Pichola Road, Udaipur".
- These are the wedding card's own words from before C7, which set "Kesar Bagh Palace" over
  "Lake Pichola Road, Udaipur" (`wedding.html` at commit fa13392).
- So the street that C7 took off the card is now in the message, as `S01-fixes.md` (central step 3), `S01-verify.md`
  (central step 2) and the wedding's `canva.json` notes say it must be.
- The message keeps the suite's "Kesar Bagh Palace", where the copy deck has "Kesar Bagh, Lake Pichola Road, Udaipur".
- The other four functions are in the same palace, so their venue lines stay as their cards have them.

### FW1 (should, design): fixed; the Canva re-import is handed on

**Change.** `wedding.html` line 33: `top:911px` becomes `top:903px` on the connector "with".
- F4's central sort has not landed (`films/_engine/invite.js` is unchanged since commit 0eb0985), so FW1's condition for
  declining does not hold.
- **Sort keys.** `cards/wedding/layers.json` now starts the connector's box at y 888, ahead of the groom's 891 (it
  was 896). The engine orders group 3 as Ananya, "with", Vihaan, the parents (it was Ananya, Vihaan, "with", the
  parents). The open shows all three from frame 0, so the order does not matter there.

**Timing.** Planned from the engine's text plan (`invite.js`, read-only) at 0.6186 s a beat. Measured on the master as
the first frame in which a line's band holds 5% of its final ink (`couple.py`, which gives the verifier's round-2
onsets within two frames). The WhatsApp copy agrees within a frame.

| Scene | Line | Round 2, planned / measured | Round 3, planned / measured |
|---|---|---|---|
| Wedding | Ananya | 37.84 / 38.08 s | 37.84 / 38.08 s |
| | "with" | 38.46 / 38.52 s | 38.15 / 38.22 s |
| | Vihaan | 38.15 / 38.38 s | 38.22 / 38.48 s |
| | the parents, the date | 38.53, 38.76 s | unchanged |
| Close | Ananya | 57.12 / 57.48 s | 57.12 / 57.48 s |
| | "with" | 58.08 / 58.15 s | 57.60 / 57.65 s |
| | Vihaan | 57.60 / 57.95 s | 57.72 / 58.08 s |
| | the date | 58.36 s | unchanged |

- "With" takes Vihaan's old slot, and Vihaan follows 74 ms later in the wedding scene and 124 ms later in the close, as
  FW1 predicted.
- The parents, the date and every later line start when they did. The text settles at the same moment (39.35 s in the
  wedding scene, 58.97 s in the close), so the reading windows do not change (6.88 s and 5.88 s, planned).
- The lossless frames agree: at 38.5 and 38.7 s the only differences lie in the names' box, above the parents.
- Vihaan's reveal now ends at 38.78 s (38.71 s before), well before the last detail line settles.
- **On the sheets.**
  - `arrival-4-wedding.png`: "Ananya" and "with" stand alone at 38.31 s, and Vihaan is being written at 38.46 s.
  - `arrival-6-close.png`: "Ananya" and "with" hold from 57.66 to 57.96 s, Vihaan is written from 58.11 s, and the
    date follows at 58.41 s.

**Spacing.** Nearest ink on the exported text layers (the verifier's `desc.cjs`):
- Ananya to "with": 40.8 → 37.6 px;
- "with" to Vihaan: 23.2 → 31.1 px.
- "With" now sits about midway between the names; it sat nearer Vihaan. The card crops at 2× and 4× and frame 0 at 2×
  show it.

**Card check.** 0 problems, 0 warnings.
- The connector's line box now overlaps the bride's by 5 px (bride y 732–907, connector y 902–943 in
  `wedding.qa.json`). `render-card.cjs` ignores overlaps under half the smaller box (20.5 px here) between stacked
  roles.
- The connector and the groom no longer touch: a 9 px gap between their boxes (it was 1 px).

**Canva: handed on.** The card moved by 8 px, so the Canva template `DAHc-RPwBnM` no longer matches it at that word.
This stage does not use Canva, so the re-import is a central step (below), and `canva.json` is untouched.

### FW3 (could, design): fixed

**Change.**
- The message now opens on "॥ श्री गणेशाय नमः ॥" and a blank line, exactly as the wedding card writes it.
  - The characters are copied from the card's rendered text (`out/wedding.qa.json`).
  - नमः ends in the visarga U+0903, not a colon.
- The *Reception* block now opens on "The Sharma and Rathore families invite you to bless the newlyweds", the Reception
  card's two lines joined. Both families now appear as hosts where they host.
- The function notes stay out: FW3 calls them flavour, and they would lengthen the message.
- With FW2, the message is 824 characters (859 bytes) on 30 lines; FW3 estimated about 825. It can still go as the
  video's caption or as a message of its own (round 2's hand-off).

**Check.** `check-message.cjs` (round 3) compares every line of the message with the cards' own text
(`out/<card>.qa.json`) and finds no difference. It checks:
- the invocation, code point by code point;
- the opening sentence, each function's date, time, venue, city and dress code, the Reception's hosts and the hashtag;
- the street, against the wedding card before C7 (commit fa13392);
- the functions' order, and that there are no straight quotes or exclamation marks.

### Engine findings: declined (engine: central)

These were not touched (`films/_engine`, `films/_music`, `make-film.cjs`, `render.cjs`, `tools/`):
- F1 (must): the ink reveal on twelve lines. FW1 adds and removes no reveal.
- F2 (must): card-scene arrivals are counted in beats (0.37 s a line, 74 ms apart).
- F4 (should): line order inside a group.
  - This film no longer shows it: FV3 fixed the function cards and FW1 the wedding scene and the close, both from the
    cards.
  - The central sort (by the ink top) is still worth making for every other film.
- F5 (should): the temple bell. FV1 (should): the bells stop dead. FV2 (should): the last two seconds do not fall.
  The soundtrack is unchanged.
- F8 (should): the camera settles in the open and the close.
- F6, F7, F9 and F10 (could).
- FV5 (could): the length is not a whole number of frames (video 64.833 s, audio 64.856 s). The shared
  `film-frames.cjs` stopped at the end sheet again.
- F11 (could) still does not reproduce: the WhatsApp copy measures −2.2 dBTP.

### For the central steps

1. **Canva (FW1).** Re-import the wedding card from `designs/01-rajwada-dusk/out/wedding.full.png`
   (`tools/CANVA.md`, steps 1–7).
   - Run `canva-textcheck.cjs`, and look again at the two lines that earlier imports put at risk: the parents line
     and the visarga in नमः.
   - Record the import in `canva.json`, and move `DAHc-RPwBnM` into `zz Replaced imports (safe to delete)`.
2. **Delivery.** Round 2's hand-off stands: send `whatsapp-message.txt` with the WhatsApp copy and the poster. Naming
   it in brief 6.9 and showing it on the gallery page stay central.
3. **Once F1 and F2 land,** re-run `make-film.cjs` for S01 (no design change is needed) and re-measure the windows.
4. **For the tool owners: card renders are not always pixel-identical.**
   - This round's first `--only wedding` render differed from a second render of the same HTML in 141 pixels (at
     most 20 grey levels), along the arch's inner hairline and the top of the invocation (y 520–532).
   - The renders kept here have no such difference from round 2's.
   - A pixel-for-pixel comparison of card renders should allow for it, or render twice.

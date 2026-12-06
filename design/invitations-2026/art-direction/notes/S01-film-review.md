# S01 Rajwada Dusk: film review

Film reviewer, 6 December 2026. This review covers the rendered film in `films/01-rajwada-dusk/out/`. The master was
written at 17:58 and the WhatsApp copy at 17:59, both newer than `design.json` (17:47), the cards (17:48) and
`film.json` (17:56). I judged it against brief 6.1–6.9, A25 and P25, and PRODUCTION.md ("The film", "Ground rules").

The sheets from `film-frames.cjs`, my frame crops and my audio measurements are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-01-rajwada-dusk/`.
I edited, rendered and filmed nothing. I could not listen to the score: the music findings come from `_music/`
and from spectra measured on `audio/music.wav`.

## Verdict

**Not ready to release.** The encodes are clean and the design's film settings are right, but the engine breaks
two of brief 6.5's rules, and the four function cards leave the screen before a family can read them.

What passes:
- `film-check.cjs` printed no problem.
- Frame 0 is the poster, with the names and the date.
- Every hold is still.
- One ogee-arch transition runs throughout, and nothing goes dark.
- Every line reads at 480p and sits inside the safe areas.
- The film ends on a held frame.
- The yaman-sitar score starts cleanly and ends on a tihai and a ringing Sa.

What needs work:
- **Engine, must.** The ink reveal is used on twelve lines (F1), and lines on the card scenes arrive in 0.43 s
  (F2).
- **Design, must.** Haldi, Mehendi, Sangeet and Reception leave 5.9–6.0 s after their last line, for seven or
  eight lines of details (F3). That is under 1 s a line, against about 2.5 s.
  - The fix inside 6.3: `"bpm": 97` and 4-bar function cards. The film becomes 64.9 s, and each card reads for
    7.6–7.7 s.
  - If the art director accepts a longer film, keep 84 bpm with the same bars: 74.4 s and 8.8–8.9 s.

## Findings

### F1 · must · engine · the ink reveal is used on twelve lines (brief 6.5.7)

- **Where.**
  - Haldi 8.68–9.41 s, Mehendi 17.25–18.03 s, Sangeet 25.82–26.55 s, Reception 45.82–46.61 s: the function title
    and the small-caps names line.
  - Wedding 35.13–36.13 s and close 54.54–56.09 s: Ananya and Vihaan.
  - `films/_engine/invite.js` line 335 sends every `names`, `bride` and `groom` line, and every card-scene
    `title`, through `inkReveal`. That is a soft left-to-right "written" wipe with a 2.5% scale settle.
- **Problem.**
  - Brief 6.5.7 allows one special name treatment per film, "not one per line", and names "an ink reveal" as one.
  - `notes/video.md` 3.3 gives it one place, the couple.
  - Here it runs twelve times in six scenes.
- **Fix (central).**
  - Keep the ink reveal for the couple's names once, in the wedding scene (35.1–36.1 s).
  - Bring the function titles, the function cards' names line and the close's names in with `fadeUp`.
  - A film-block switch would let a design choose the scene (for example `"name_reveal": "wedding" | "close"`).
  - The design cannot change this.

### F2 · must · engine · card-scene lines arrive in 0.43 s, 86 ms apart (brief 6.5.3, 6.5.4)

- **Where.**
  - Every card scene. For example, all seven of Haldi's detail lines land between 9.30 and 10.24 s.
  - `invite.js` lines 306 and 321 give card scenes a stagger of 0.12 beats (86 ms) and a line duration of
    0.6 beats (429 ms).
  - `fadeUp` (line 343) ramps opacity linearly to full in 0.27 s.
- **Problem.**
  - Brief 6.5.3 asks 600–900 ms a line with a strong ease-out, and 6.5.4 asks 100–150 ms between lines.
  - Measured on the master, Haldi's date line goes from invisible to 93% in 0.23 s (9.50 to 9.73 s), on a straight
    ramp.
  - The details block flashes up almost as one piece instead of being set line by line.
  - The open and the close use 0.71 s a line, inside the rule.
- **Fix (central).**
  - Time card-scene arrivals in seconds, not beats, so a faster tempo (F3) cannot shorten them. At 97 bpm today's
    values give 0.37 s a line, 74 ms between lines and 0.26 s between groups.
  - Use 0.65 s for lines and titles (now 0.43 s), 0.9 s for names, 0.12 s between lines (now 86 ms) and 0.35 s
    between groups (now 0.30 s).
  - Ease the opacity (outCubic over the first 60%) instead of `p × 1.6`.
  - Haldi's text-in then grows from 1.67 s to about 2.2 s, which takes about 0.6 s from each card's reading time
    (F3).

### F3 · must · design · Haldi, Mehendi, Sangeet and Reception leave before they can be read

- **Where.** No `bars` or `bpm` are set in `design.json → film`, so each function card gets 3 bars at 84 bpm:

  | Scene | Last line lands | Arch wipe starts |
  |---|---|---|
  | Haldi | 10.24 s | 16.25 s |
  | Mehendi | 18.81 s | 24.82 s |
  | Sangeet | 27.47 s | 33.39 s |
  | Reception | 47.47 s | 53.39 s |

- **Problem.**
  - Each card gives 6.0 s of reading after its last line (5.9 s on Sangeet and Reception).
  - Each carries seven or eight lines of details:
    - Haldi and Mehendi: two note lines, date, time, venue, city and dress code.
    - Sangeet: the same plus the hashtag.
    - Reception: hosts, invite, date, time, venue, city and hashtag.
  - That is 0.74–0.86 s a line, against this review's rule of about 2.5 s a detail line after the last line lands.
    Even date, time and venue alone get only 2.0 s each.
  - The engine's own rule (detail characters ÷ 17 + 0.5 s) asks 9.5–9.7 s for these cards. `make-film.cjs` caps
    it at 6 s, as brief 6.1 describes.
  - The two Thursday cards differ only in time and venue (10 am, The Courtyard; 4 pm, Lakeside Lawns), the lines
    a hurried reader drops.
  - The wedding scene is fine: 7.95 s for its date, time and venue lines. So is the close.
  - The open gives its venue 3.1 s, but the same card returns at 34.3 s.
- **Fix (design).**
  - In `design.json → film` add `"bpm": 97` and
    `"bars": {"open": 3, "haldi": 4, "mehendi": 4, "sangeet": 4, "wedding": 4, "reception": 4, "close": 2}`.
  - That is 25 bars of 2.47 s plus the 3 s ring: 64.9 s, inside 6.3's 45–65 s. At 84 bpm the film has only 2.0 s
    of headroom and a bar is 2.86 s; 97 bpm is the slowest tempo at which 25 bars fit.
  - The function cards then read for 7.6–7.7 s: 2.5 s each for date, time and venue, or about 1.1 s a line for all
    seven. The wedding reads for 6.9 s and the open for 2.7 s, and the close holds the names and date for 5.9 s.
  - The final sam stays one bar into the close (59.4 s), and the arch wipe shortens to 0.77 s.
  - Land F2 first or with it. The engine counts card arrivals in beats, so at 97 bpm today's 0.43 s lines would
    become 0.37 s. After F2 the cards read for about 7 s.
  - If the art director prefers the Yaman at 84 bpm and accepts a longer film, add only the bars. The film becomes
    74.4 s (inside 6.3's 90 s ceiling, 9.4 s over its 45–65 s), and the cards read for 8.8–8.9 s.
  - Re-run `make-film.cjs`: the score re-composes to the new bars and tempo.
  - No five-card film under 90 s can give 2.5 s to each of seven lines (17.5 s a card). The rest belongs in the
    WhatsApp message that carries the film, where the brief already sends long addresses.

### F4 · should · engine · lines arrive out of order inside a group

- **Where.**
  - Wedding: "with" arrives at 35.84 s, after Vihaan starts at 35.48 s.
  - Close: "with" arrives at 55.64 s, after Vihaan starts at 55.09 s.
  - Haldi's title starts at 8.68 s, before the names line above it (8.76 s). Sangeet does the same (25.82 s and
    25.91 s).
  - Mehendi and Reception run the other way: the names line first, then the title 0.35 s later.
  - `invite.js` line 63 sorts each group by `y`, the top of the exported image box, and that box includes the
    script's padding:
    - Vihaan's box starts at y 891 while its ink starts at 964, so it sorts ahead of "with" (box 896, ink 916).
    - Haldi's box starts at 582 while its ink starts at 692, ahead of the names line (box 587, ink 616).
- **Problem.**
  - The engine's own rule is top to bottom ("'son of…' cannot appear before the groom's name").
  - The couple read "Ananya … Vihaan … with" in the main scene and the close.
  - The four function cards disagree about which comes first.
- **Fix (central).**
  - Sort by the ink top: compute it when the image loads, or have `tools/export-layers.cjs` store it beside x, y,
    w and h. The element's CSS top would also work.
  - The design cannot change this.

### F5 · should · engine · the temple bell is a church bell and drowns the alaap and the final Sa

- **Where.**
  - Open 0–5 s and close 57.1–63.0 s.
  - `films/_music/instruments.py` line 371: the partials of `bell("temple")`.
  - `films/_music/score.py` lines 399–401: the bell on Pa (A3, 220 Hz) at 0.0 s with gain 0.55, and at the final
    sam (57.14 s) with velocity 0.8 and gain 0.5.
- **Problem.**
  - The partial table is the European tuned bell: hum, prime, a minor-third tierce (1.19), quint and nominal. The
    bell therefore sounds an A–C–E minor chord.
  - In `music.wav` over 0.05–1.0 s:
    - the seven strongest peaks are all bell partials (110, 220, 262, 330, 440, 552 and 587 Hz);
    - its C4 tierce (262 Hz) is −3 dB against its prime;
    - the sitar's opening Ni (C♯4, 277 Hz) is −28 dB.
  - So the first pitch a family hears clearly is C♮, komal Ni, which is outside Yaman and a semitone under the
    raga's own Ni. The alaap is buried.
  - Over 58.2–62.5 s, the bell's A and C match or beat the final Sa (Sa and the tierce both sit 6–8 dB under the
    bell's hum). After 61 s, Sa is no longer among the strongest partials.
  - The cadence (P25) is real, but it decays into the bell's minor colour.
  - Every temple-bell preset (bhupali, mohanam, hamsadhwani) has the same clash.
- **Fix (central).**
  - Drop the 1.19 tierce partial from the temple bell.
  - Cut both temple-bell hits by about 9 dB: gain 0.55 → 0.2 at 0 s, and 0.5 → 0.18 at the final sam.
  - The sitar's alaap then leads the open and the final Sa leads the end.
  - Check the spectrum of the first second and the last three again.

### F6 · could · engine · the open builds the whole wedding card that the wedding scene builds again

- **Where.**
  - Open 0.5–4.6 s and wedding 34.4–36.9 s: the same invocation, hosts, invite, parents, time and venue lines
    arrive twice.
  - The close brings back the names and the date a third time.
  - `invite.js` line 299 keeps groups 1–3 and the when-and-where in the open.
- **Problem.**
  - 3 bars (8.6 s, 14% of the film) repeat what the wedding scene shows, in a film whose function cards are short
    of reading time (F3).
  - 6.3 asks only for the names, date and venue in the first 10 s.
- **Fix (central).**
  - Make the open the poster plus the invocation and the time and venue, in 2 bars.
  - That frees one bar towards F3.

### F7 · could · engine · frame 0 has no invocation and no place

- **Where.**
  - 0.00 s: frame 0 shows the names and the date only.
  - The invocation arrives at 0.50–1.21 s and the venue at 3.9–4.6 s.
  - `invite.js` line 309 lists the poster's items.
- **Problem.**
  - WhatsApp uses frame 0 as the chat preview: an arch with the names, the date, an empty lower third, and no city.
  - `notes/video.md` 3.3's poster carries the invocation and the city.
  - In a Hindu film, the couple are on screen for half a second before श्री गणेशाय नमः, which traditionally comes
    first.
- **Fix (central).**
  - Put the invocation and the venue line in the poster.
  - It stays inside the safe areas: venue ink at y 1463–1505 at frame 0's 1.03 zoom.

### F8 · could · engine · the camera settles in the open and the close

- **Where.**
  - Open 0–5 s: 3%. The jharokha's bottom edge moves from 1839 to 1811 px, its top from 76 to 99 px, peaking at
    about 8 px/s.
  - Close 53.6–57.9 s: 2.5%. The brackets move from 1824 to 1819 px in 54.30–54.80 s, about 10 px/s, just after
    the wipe.
  - `invite.js` lines 250–251.
- **Problem.**
  - S01's jharokha is where T1 (Gilded Light) comes from, and T1's idea is "the camera never moves". The pilot has
    no assigned treatment and brief 6.1 accepts a 2.5% push, so this is polish, but the settles have no cause
    (6.5.9, P25).
  - The close's settle is squeezed into 4.3 s, so it runs at 6.5.5's 10 px/s limit. Brief 6.1 describes 2.5% over a
    whole card, about 2 px/s.
- **Fix (central).**
  - Add a film-block switch (for example `"settle": 0`) that holds the zoom at 1.0 in the open and the close, for T1
    designs.
  - Or spread the close's 2.5% over the whole close (8.7 s, 5 px/s or less at the edges).

### F9 · could · engine · the same bell and run on every cut

- **Where.**
  - 8.57, 17.14, 25.71, 34.29, 45.71 and 54.29 s.
  - At each cut, a ghanti (D7, partials near 5.4 and 10 kHz, ringing about 2 s) strikes on the downbeat, after a
    six-note santoor run over the half beat before it.
  - `score.py` lines 402–414.
- **Problem.**
  - A small bell at a scene change is allowed (`notes/video.md` 9.6: at most one effect a scene).
  - The same bell and the same run on all six cuts is the pattern brief 6.8 warns against ("a whoosh on every
    cut"). By the fourth cut it is predictable.
- **Fix (central).**
  - Keep the run and the ghanti for the cuts into the wedding (34.29 s) and the close (54.29 s).
  - Let the other cuts land on the tabla fill alone.

### F10 · could · engine · a grain tick every 2 s on every hold

- **Where.**
  - Every hold, at each 2 s keyframe (for example 24.0, 32.0, 44.0, 52.0 and 62.0 s).
  - `invite.js` line 472 cycles four grain tiles per frame, and `render.cjs` encodes with `-g 60`.
- **Problem.**
  - The WhatsApp encode drops the grain cycle: consecutive P-frames are identical (mean difference 0, maximum 1
    level).
  - It then redraws the grain at each keyframe: 3–3.5% of pixels change by more than 4 levels (up to 36), along the
    arch, the stars and the letters.
  - That is the only change in the holds. `film-frames.cjs` measures 0.29–0.33 on holds that cross a keyframe and
    0.01 on holds that do not.
  - It is invisible to most viewers, but it is a 0.5 Hz tick on a still print, and paper grain does not move (A22).
- **Fix (central).** Pick the grain tile by scene, not by frame, so a hold is bit-still and each keyframe matches it.

### F11 · could · engine · the WhatsApp copy's true peak is −1.2 dBTP

- **Where.**
  - The whole of `01-rajwada-dusk-whatsapp.mp4`: −1.2 dBTP, against −2.4 dBTP on the master.
  - `render.cjs` lines 49 and 181–182 encode the −3 dBTP master WAV at 128 kbps.
- **Problem.**
  - Brief 6.1 states −2 dBTP, and `notes/video.md` 9.6 asks for −1.5 dBTP so the audio survives WhatsApp's own
    re-encode.
  - `film-check.cjs` only flags a peak above −1 dBTP.
- **Fix (central).** Master the 128k copy to TP −4.5 (a second `loudnorm` pass), then confirm it measures −2 dBTP or
  lower after encoding.

### F12 · could · design · out-of-date stills in the film folder

- **Where.** `films/01-rajwada-dusk/out/stills/` (`t3.00.png`, `t4.00.png`, `t5.00.png`, `t5.60.png`, written at
  12:59).
- **Problem.**
  - They show the superseded pilot: a pink jharokha, "request the pleasure of your company" and floating marigolds
    on the Haldi.
  - They sit beside the deliverables in `out/`.
  - No tool ships them (`films/*/out/` is gitignored), but a person sending files by hand could.
- **Fix (design).** Delete the folder before delivery.

## Evidence

### Files: `film-check.cjs` printed no problem

| Copy | Size and format | Length | Loudness | Other |
|---|---|---|---|---|
| Master | 1080×1920, H.264 Main, yuv420p, BT.709, 30 fps | 63.0 s, 21.2 MB | −16.0 LUFS, −2.4 dBTP | 0 B-frames |
| WhatsApp copy | 720×1280, same codec settings | 63.0 s, 6.4 MB | −16.1 LUFS, −1.2 dBTP | under 16 MB |

- Keyframes every 2 s.
- `poster.jpg` and `contact.png` are present.

### Poster (P25)

- Frame 0 is the wedding card at a 1.03 zoom, with Ananya, "with", Vihaan and "Saturday, 27 February 2027".
- Nothing is cut off or half-drawn.
- The date's ink bottom is at y 1297, inside 1300.
- `poster.jpg` is the full card: a better thumbnail, though not frame 0.

### Holds (6.5.5)

| Scene | Mean | Worst tile |
|---|---|---|
| Open | 0.01 | 0.08 |
| Haldi | 0.01 | 0.05 |
| Mehendi | 0.30 | 0.66 |
| Sangeet | 0.29 | 0.60 |
| Wedding | 0.33 | 0.69 |
| Reception | 0.29 | 0.54 |
| Close | 0.33 | 0.71 |

- Every value is under 0.6 and 2.5.
- The non-zero ones are the keyframe refresh (F10). The picture does not move: no particles, parallax 0, no
  shimmer.

### Safe areas and 480p (6.4)

- All text sits in x 232–867 and y 509–1544 of 1080×1920.
- Wedding names: y 757–1076. Wedding date: y 1251–1285, or 1262–1297 at frame 0's zoom.
- Function cards: names line y 615–642, dates y 1171–1205.
- In the WhatsApp copy scaled to 480 px, every date, time, venue, city, note and dress-code line reads.
- Contrast in the held frames runs from 4.7:1 (the Haldi title) to 11.4:1. The Reception hashtag is 6.7:1.
- No banding or blocking on the navy and merlot grounds.

### Transitions (6.5.8)

- One type six times: the ogee-arch window with a gold, paper, gold edge, 0.89 s long, landing on the bar line.
- The lowest luma is 37.7, between the wedding and the Reception (into a dark card), so there is no fade to black.
- No ghosting, no doors.

### Arrival (6.5.2)

- Group order holds: invocation, hosts, names and parents, then details.
- The Devanagari invocation fades up as one line.
- Nothing types on, glitches, glows or bounces. See F1, F2 and F4.

### Reading time

Each window runs from the moment the last line lands to the start of the next wipe.

| Scene | Seconds | Window | Detail lines | Needed at 2.5 s a line |
|---|---|---|---|---|
| Open | 0–8.57 | 3.1 s | time, venue (date from frame 0) | 5 s; the card returns at 34.3 s |
| Haldi | 8.57–17.14 | 6.0 s | 7 | 17.5 s (12.5 s for date, time, venue, city, dress) |
| Mehendi | 17.14–25.71 | 6.0 s | 7 | 17.5 s (12.5 s) |
| Sangeet | 25.71–34.29 | 5.9 s | 8 | 20 s (12.5 s) |
| Wedding | 34.29–45.71 | 7.95 s | 3 | 7.5 s |
| Reception | 45.71–54.29 | 5.9 s | 7 | 17.5 s (10 s for date, time, venue, city) |
| Close | 54.29–63.0 | 6.3 s to the end | the date | 2.5 s |

With F3's fix (97 bpm, 4-bar function cards) the windows become: function cards 7.6–7.7 s, wedding 6.9 s, open
2.7 s and close 5.9 s, in a 64.9 s film. These scale today's measured text-in (2.3–2.5 beats on function cards) to
the new beat and take off a 0.77 s wipe.

### End (P25)

- The camera settles by 57.9 s, and the frame holds to 63.0 s.
- The steps between frames are 0.04 or less, apart from the keyframe at 62.0 s.
- The last luma is 195. There is no fade-out.

### Audio

- The audio starts at sample 0 from zero, with steps in the first 5 ms inside the body's range, so there is no
  click.
- The tihai and the final Sa land on 57.14 s, one bar into the close.
- The ring decays to 63.0 s with a 1.2 s fade. The last 2 s fall from −22 to −120 dB.
- There is one version (a Hindu design), and it is the same length as the picture.

### Music (6.7)

- yaman-sitar in D (seed 11), Keherwa on tabla at 84 bpm.
- That suits a North Indian Hindu wedding at dusk: no film song, no vocals, no qanun.
- The collection uses yaman-sitar three times, in three keys: S01 in D, S09 in E, D17 in G.

### Order and length (6.3)

- The order is the open (the wedding poster), then:
  - Haldi: Thursday 25 February, 10 am.
  - Mehendi: the same day, 4 pm.
  - Sangeet: Friday 26 February, 7:30 pm.
  - Wedding: Saturday 27 February.
  - Reception: Sunday 28 February.
- Then the close. It is chronological, and the weekdays are right.
- The names, the date and the venue are readable by 4.6 s.
- The film runs 63.0 s, inside 45–65 s for a five-card suite.

### Film block (6.5, PRODUCTION.md)

- Particles are none on all seven scenes.
- `vignette` is 0, `parallax` is 0 and `shimmer` is unset (0).
- The transition is `arch` with an ogee arch; there are no doors.
- All as the brief asks.

# S01 Rajwada Dusk: film verification

## Round 1: film verifier, 6 December 2026

This is an adversarial verify pass on the rendered film in `films/01-rajwada-dusk/out/`. It follows
`S01-film-review.md` (F1 to F12) and `S01-film-fixes.md` (round 1, which fixed F3 and F12).

**Standard.** The film is held to:
- brief 6.1–6.9, A25 and P25;
- PRODUCTION.md: "The film", "Ground rules" and "Review severity".

**What I touched.** I edited, rendered and committed nothing. This file is my only write.

**Audio method.** I could not listen to the score. The music findings come from spectra and waveforms measured on:
- the master and the WhatsApp copy;
- `films/01-rajwada-dusk/audio/music.wav`;
- the score's stems, which I regenerated with `score.py --stems`. That run's `music.wav` is byte-identical to the
  film's.

**Files checked.**

| File | Written |
|---|---|
| Master | 18:39:05 |
| WhatsApp copy | 18:39:25 |
| `poster.jpg` | 18:39:26 |
| `contact.png` | 18:37:11 |

- All four are newer than `design.json` (18:36) and than `film.json` and `beats.json` (18:37).
- `films/_engine/invite.js` is unchanged since the review's render (commit 0eb0985).
- S01 has one film folder.

### Verdict

**Not ready to release (pass: false).**
- `film-check.cjs` printed no problem.
- The design's two findings from the review are done:
  - F3 (must) is fixed in the render: each function card now reads for 7.8–7.9 s, about 2.5 s each for the date,
    the time and the venue;
  - F12 (could) is fixed.
- **Two engine musts remain.**
  - F1: the ink reveal runs on twelve lines.
  - F2: card-scene lines arrive in 0.37 s, 74 ms apart. That is worse than at the review's 84 bpm, because the pace
    is counted in beats.
  - Nobody edits the engine in this run, so these two hold the film until the central fixes land and
    `make-film.cjs` is re-run.
- **One design-owned should is open: FV3.**
  - The review said the design cannot fix F4's order.
  - For the four function cards it can, with the documented `data-group` override: four one-attribute edits.
- **New engine findings.**
  - FV1: the bells stop dead.
  - FV2: the last 2 s rise before they fall.
  - FV5: the length is not a whole number of frames, which crashes `film-frames.cjs`.
- **Raised.** F8 rises from could to should. At 97 bpm the close's settle runs faster than the 10 px/s that brief
  6.1 sets at the edges.

What passes:
- **Frame 0 and the poster.** Frame 0 is the poster: Ananya, "with", Vihaan and "Saturday, 27 February 2027" at
  luma 192.8. `poster.jpg` shows the whole card at 6.22 s.
- **Text.** Every line sits inside the safe areas and reads at 480p.
- **Holds.** Every hold is still.
- **Transitions.** There is one transition type, the ogee arch. The darkest sampled frame is luma 37.7, and nothing
  ghosts.
- **Arrival.** Lines arrive in data-group order. The Devanagari invocation arrives as one line and is shaped
  correctly. No line types on, glitches, glows or bounces.
- **The end.** The film ends on a held frame. It is not dark and does not fade out.
- **Audio.** The audio starts cleanly. There is one version, and both copies run 64.86 s.
- **Order and facts.** The functions run in date order, and every weekday is right for 2027.
- **Music.** yaman-sitar fits a Rajasthani Hindu wedding. There are no vocals and no qanun.
- **Length.** 64.86 s, inside 6.3's 45–65 s for a five-card suite.

### Checks run

**`film-check.cjs`.** I ran
`node /tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/wf/film-check.cjs films/01-rajwada-dusk`.
It printed no problems.

| | Master | WhatsApp copy |
|---|---|---|
| Size in pixels | 1080×1920 | 720×1280 |
| Length | 64.86 s | 64.86 s |
| File size | 21.4 MB | 6.5 MB |
| Loudness | −16.0 LUFS | −16.0 LUFS |
| True peak | −2.7 dBTP | −2.2 dBTP |

Both copies are H.264 Main, yuv420p, BT.709 and 30 fps, with no B-frames and with faststart.

**`film-frames.cjs`.** I ran
`node /tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/wf/film-frames.cjs films/01-rajwada-dusk /tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify0-01-rajwada-dusk`.
- It stopped at the end sheet with "Error: frame at 64.856" (see FV5).
- I re-ran a local copy into the same folder:
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify0-check/film-frames-vdur.cjs`.
  - The copy changes one line: it bounds the last seek by the video stream's length.
  - It wrote every sheet.
- The shared script is unchanged.

**My own measurements.**
- Frame differencing, to time arrivals, wipe starts and the camera settles.
- Grain tiles.
- Audio band tracks, the bell cut and the click.
- The score's stems.

Evidence:
- Sheets: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify0-01-rajwada-dusk/`.
- Summary: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify0-01-rajwada-dusk.json`.
- The crash, from the shared script: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify0-01-rajwada-dusk.err`.
- Measurements and scripts: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify0-check/`.
  - `fdiff2.py`, `settle/`, `grain/` and `tiles/`: the picture.
  - `audio_an.py`, `bellcut.py`, `click.py`, `chop.py`, `peaks.py`, `stems.py` and `stems-film/`: the audio.

**Timeline** (97 bpm, 25 bars, 64.856 s):

| Scene | Seconds |
|---|---|
| Open | 0–7.42 |
| Haldi | 7.42–17.32 |
| Mehendi | 17.32–27.22 |
| Sangeet | 27.22–37.11 |
| Wedding | 37.11–47.01 |
| Reception | 47.01–56.91 |
| Close | 56.91–64.86 |

### Sheet by sheet

**Poster.**
- Frame 0 shows Ananya, "with", Vihaan and the date. Nothing is cut off.
- It has no invocation and no place (F7, open).

**Holds at 480p and the safe areas.** The limits are x 72–1008 and y 144–1700, with the names and the date in
y 600–1300.
- All text sits in x 232–867 and y 509–1544.
- The function cards' names line sits at y 615–642 and their date at 1171–1205.
- The wedding's date ink sits at y 1251–1285 at zoom 1.
  - At frame 0's 1.03 zoom it sits at 1262–1297.1, which is 2.9 px inside the band.
  - Any larger opening zoom would push it out.
- Every line reads at 480p, including the merlot Sangeet and Reception cards (crops at 2×).

**Holds diff.** Each hold is measured as mean difference / worst tile.

| Scene | Mean / worst tile |
|---|---|
| Open | 0.49 / 0.86 |
| Haldi | 0.00 / 0.06 |
| Mehendi | 0.00 / 0.03 |
| Sangeet | 0.01 / 0.06 |
| Wedding | 0.00 / 0.09 |
| Reception | 0.05 / 0.20 |
| Close | 0.33 / 0.63 |

- Every hold is under 0.6 / 2.5.
- The open's and the close's sample windows cross a 2 s keyframe (F10). Inside a GOP the steps are 0.00–0.03.

**Transitions.** There is one type, the ogee arch window, 0.773 s long and landing on the bar line.

| Cut | Luma across the wipe |
|---|---|
| Open to Haldi | 193.8–217.1 |
| Haldi to Mehendi | 215.2–217.0 |
| Mehendi to Sangeet | 214.8 → 45.0 |
| Sangeet to wedding | 47.3 → 196.6 |
| Wedding to Reception | 193.7 → 37.7 |
| Reception to close | 40.2 → 195.5 |

- The low values are the dark Sangeet and Reception grounds arriving, not a dip to black.
- Nothing falls under 20, and nothing ghosts.
- There are no doors, envelopes, seals, curtains or scrolls.

**Arrival.**
- Every scene follows data-group order.
- The invocation fades in as one line (0.43–1.05 s) and is shaped correctly.
- Two rules fail:
  - 6.5.7: there are twelve ink reveals (F1);
  - 6.5.3 and 6.5.4: line duration and spacing (F2).
- The order inside a group is wrong in places (F4, FV3):

| Scene | First | Then |
|---|---|---|
| Haldi | title, 7.52 s | names line above it, 7.59 s |
| Mehendi | names line, 17.41 s | title, 17.72 s |
| Sangeet | title, 27.31 s | names line above it, 27.38 s |
| Wedding | Vihaan, 38.15 s | "with" above him, 38.46 s |
| Reception | names line, 47.10 s | title, 47.41 s |
| Close | Vihaan, 57.60 s | "with", 58.08 s |

**End.**
- The last 2 s are held. Every step is 0.00–0.05, apart from 0.33 / 0.63 across the 64.0 s keyframe.
- The last frame's luma is 195.1. There is no fade-out.

**Audio.**
- **Start.** Clean.
  - The samples start at 0.
  - The steps in the first 5 ms stay inside the body's 99.9th percentile.
  - The first 50 ms measure −13.6 dB, which is the bell's strike.
- **End.** `ends_quiet` is true, but the last 2 s do not fall (see FV2). Sampled every 250 ms:
  −28.5, −23.5, −26.2, −32.7, −38.9, −46.0, −57.9, −98.1 dB.
- **Versions.** There is one version (Hindu design: no daf or quiet version). Both copies run 64.86 s.

**Whole film.**
- **Order of functions.** Haldi (Thu 25 Feb, 10 am) and Mehendi (Thu 25 Feb, 4 pm), then Sangeet (Fri 26), the
  wedding (Sat 27) and the Reception (Sun 28). This is chronological, and the weekdays are right for 2027.
- **Music fit.** yaman-sitar suits North Indian weddings (6.7). S01, S09 and D17 make three yaman films, inside 6.7's
  "one to three times".
- **Length.** 64.86 s, with 0.14 s of headroom under 65 s.
- **Causes of motion.**
  - The ink reveal and the wipe have a cause.
  - The two camera settles do not (F8).

### Reading time

A window runs from the moment the last line lands to the start of the next wipe. The planned values come from
the text plan in `invite.js`. The measured values come from the master's frames.

| Scene | Last line lands | Next wipe | Window, planned | Window, measured | Lines in the last group |
|---|---|---|---|---|---|
| Open | 3.99 s (venue) | 6.65 s | 2.66 s | 2.93 s | time, venue; names and date from 0 s |
| Haldi | 8.87 s | 16.55 s | 7.68 s | 7.83 s | 7 (one is a divider) |
| Mehendi | 18.76 s | 26.44 s | 7.68 s | 7.87 s | 7 (one is a divider) |
| Sangeet | 28.74 s | 36.34 s | 7.61 s | 7.80 s | 8 (one is a divider) |
| Wedding | 39.35 s | 46.24 s | 6.88 s | 7.07 s | date, divider, time, venue |
| Reception | 48.53 s | 56.13 s | 7.61 s | 7.80 s | 8 (one is a divider) |
| Close | 58.97 s (date) | end | 5.89 s | 6.10 s to the end | date |

- **Function cards.** Each gives about 2.5 s to the date, the time and the venue, which is F3's target.
- **2.5 s for every line is out of reach.** It would take 17.5–20 s a card. That cannot fit inside 6.3 (0.14 s of
  headroom), or even inside 90 s, so the finisher's decline holds.
- **The wedding.** It gives about 2.4 s each to its three lines. The open shows the same date from 0 s and the venue
  from 4.0 s, and the close repeats the date.
- **No room for more bars.** More bars are the usual fix for reading time, but the film is already 0.14 s under
  6.3's 65 s, and one more bar on any card would take it to 67.3 s. The other lever is the message that carries
  the film (FV4).
- **After F2's central fix.** Arrivals will take longer, so the function-card windows will fall to about 7 s.
  - Re-measure them then.
  - FV3 takes a further 0.19 s.

### The review's findings

| Finding | Severity, owner | Status in this render |
|---|---|---|
| F1: the ink reveal on twelve lines | must, engine | **Open.** Twelve reveals: four function titles, four names lines, and the bride and groom in the wedding scene and again in the close. |
| F2: card-scene arrivals | must, engine | **Open, and worse.** 0.37 s a line, 74 ms apart, 0.26 s between groups. Haldi's details land in 8.05–8.87 s. |
| F3: function cards leave before they can be read | must, design | **Fixed.** The windows measure 7.80–7.87 s, which is about 2.5 s each for the date, the time and the venue. 2.5 s for every line was declined, for a reason that holds. |
| F4: line order inside a group | should, engine | **Open.** The function-card half can be fixed in the design now (FV3). |
| F5: the temple bell | should, engine | **Open.** Re-measured below. |
| F6: the open builds the wedding card twice | could, engine | **Open.** |
| F7: frame 0 has no invocation and no place | could, engine | **Open.** |
| F8: the camera settles | could, engine | **Open, and raised to should** (below). |
| F9: the same bell and run on every cut | could, engine | **Open.** The cuts are now at 7.42, 17.32, 27.22, 37.11, 47.01 and 56.91 s. |
| F10: a grain tick every 2 s | could, engine | **Open.** |
| F11: true peak on the WhatsApp copy | could, engine | **Does not reproduce.** The WhatsApp copy measures −2.2 dBTP. The central fix is still worth doing for other films. |
| F12: out-of-date stills | could, design | **Fixed.** `out/` holds only the master, the WhatsApp copy, `poster.jpg` and `contact.png`. |

**F5, re-measured** (relative to the bell's A3, 220 Hz):

| Window | Bell, A3 | Bell, A2 | Bell, C4 tierce | Sitar |
|---|---|---|---|---|
| 0.05–1.0 s | 0 dB | −3.3 dB | −6.3 dB | C♯4, the opening Ni: −30.2 dB. Sa: −28.1 dB. |
| 59.5–61.5 s | 0 dB | −4.0 dB | −8.5 dB | the final Sa (D4): −17.7 dB |

### F8, raised to should (engine)

**Where.**
- **Open.** The zoom eases from 1.03 to 1.0 over the first 4.45 s (`invite.js` line 250).
  - The jharokha's bottom edge moves from 1839 to 1811 px.
  - The peak is about 9.8 px/s by the formula and about 10 px/s measured over 2.0–3.0 s. It was about 8 at 84 bpm.
- **Close.** The zoom eases from 1.025 to 1.0 between beat −1 and beat 5, which is 56.29–60.00 s (`invite.js`
  line 251).
  - After the wipe, the brackets move from 1823 to 1817 px in 57.0–57.5 s. That is about 12 px/s, and it stays
    above 10 px/s until about 57.29 s.
  - Mid-wipe it reaches about 19 px/s, mostly hidden by the wipe.

**Why should.**
- Brief 6.1 puts the limit at the edges ("about 2 px/s at the edges, inside the 10 px/s limit"), and the close now
  goes past it.
- T1 takes its idea from this jharokha, and T1 says the camera never moves.
- Neither settle has a cause (6.5.9, P25).
- F3's tempo change raised both speeds.
- No design setting can bring them down without undoing F3: the close's settle is counted in beats, and
  `close_full` is meant only for one-card cuts (it drops the wipe into the close).

**Fix (central).** Either of these:
- add a film-block switch such as `"settle": 0` that holds the zoom at 1.0 in the open and the close for T1
  designs;
- or time both settles in seconds: spread the close's 2.5% over the whole close (7.95 s, 5 px/s or less at the
  edges) and run the open's at the same speed.

### New findings

#### FV1 · should · engine · the bells stop dead

**Where.**
- **The temple bell:** 5.50 s, in the open, while the alaap plays.
- **The ghanti:** 2.2 s after each cut, at 9.62, 19.52, 29.42, 39.31, 49.21 and 59.11 s.
- **The code.**
  - `films/_music/instruments.py`, `bell()`, lines 368–398: each kind is rendered into a fixed buffer (temple 5.5 s,
    ghanti 2.2 s, manjira 1.4 s, chime 2.6 s) and returned with no fade.
  - `string()` (line 182), by comparison, ends with a 50 ms `fade_tail`.
  - The bells are placed in `score.py` lines 398–407.

**Problem.**
- The temple bell's hum has a 5.0 s decay constant, so at 5.5 s it is still only about 10 dB under its strike.
- **In the bell stem.** The signal goes from −25.8 dB to silence between two samples at 5.500 s (−0.0562 → 0).
- **In the mix.**
  - The bell's 110 and 220 Hz partials stand 14 dB above everything else at that moment. They fall about 20 dB
    within one 85 ms analysis window.
  - The band under 300 Hz falls 7.6 dB: from −29.1 to −36.7 dB in `music.wav`, and from −25.7 to −33.5 dB on the
    WhatsApp copy.
  - The whole track falls 3.3 dB within 10 ms.
  - The waveform steps by 0.037–0.043 of full scale in one sample.
- **The ghanti.** Its 5.4 kHz partial falls about 25 dB in 50 ms at each of its cuts.
- **What a listener hears.** On earphones, the open's bell stops dead 5.5 s in. A struck bell never stops like
  that: it is a synthesis tell, and A25's "no real ending" in miniature.
- **The close's temple bell.** It is struck at 59.38 s and would ring until 64.88 s, past the film's end, so the
  end fade cuts it instead (FV2).
- **Scope.** Every preset that uses a bell has the same cut.

**Fix (central).**
- Give `bell()` a release:
  - render the temple bell into about 8 s and end it with `fade_tail` over the last 1.5 s;
  - render the ghanti into about 3.5 s and end it with a 0.8 s `fade_tail`;
  - give the manjira and the chime the same treatment.
- Check a band track across 5.5 s: the 110 and 220 Hz partials should decay smoothly.
- F5's 9 dB gain cut makes this quieter but does not remove it.

#### FV2 · should · engine · the last two seconds do not fall

**Where.** The close, 59.38–64.86 s. In `films/_music/score.py`:
- line 320 holds the final note for max(d, TAIL + bar_t × 0.5), which is 4.24 s;
- line 269 makes the santoor roll long notes;
- line 330 keeps plucking the tanpura `while t < duration - 1.0`;
- lines 429–430 end the mix with a 1.2 s squared fade.

**Problem.**
- The sitar's final Sa has decayed to −100 dB by 62.0 s.
- The santoor keeps rolling Sa at a flat level: about −32 dB on its stem, with 35 strikes from 59.38 to 63.48 s.
- The tanpura is plucked again at 59.60, 61.21, 62.26 and 63.31 s.
- The 63.31 s pluck lifts the mix from −29.5 to −23.4 dB. The fade from 63.66 s then pulls a still-sounding
  texture to silence.
- Measured every 250 ms over the last 2 s, the level rises 5 dB before it falls. So `ends_quiet` is true, but the
  check's "last 2 s falling" fails.
- The cadence itself is real: the tihai lands on Sa at 59.38 s, so P25 holds. After it, though, the ear hears a
  drone being faded rather than a note ringing out.

**Fix (central).**
- Stop new tanpura plucks at the final sam (`t_final`, 59.38 s).
- End the santoor's roll on the final Sa by the end of the last bar (`music_end`, 61.86 s), so the last 3 s are
  decay only.
- Keep the 1.2 s fade as a guard.
- Confirm that every 250 ms value in the last 2 s is lower than the one before it.

#### FV3 · should · design · the function cards can arrive in reading order now

**Where.**
- Haldi (7.52 s, 7.59 s) and Sangeet (27.31 s, 27.38 s) bring the title in before the names line above it.
- Mehendi (17.41 s, 17.72 s) and Reception (47.10 s, 47.41 s) run the other way.
- The cards are `designs/01-rajwada-dusk/haldi.html`, `mehendi.html`, `sangeet.html` and `reception.html`:
  - the names line is `data-role="names" data-group="3"`, at CSS top 604;
  - the title is `data-role="title" data-group="3"`, at CSS top 686–700.
- Both lines are in group 3, so the engine sorts them by their padded clip y (see F4).

**Problem.**
- F4's order flips from one function card to the next, and the review said "The design cannot change this".
- For these four cards it can. STUDIO.md lines 82–84 make `data-group` the designer's override for arrival order.
- Only the film reads `data-group` (`tools/export-layers.cjs` line 41, `make-film.cjs` and `invite.js`). The cards'
  look, Canva and the website do not use it.
- The open and the close draw the wedding card, so they are not affected.
- While the engine is frozen, this is the only way to make the four cards agree.

**Fix (design).**
- Set `data-group="2"` on the names line in `haldi.html`, `mehendi.html`, `sangeet.html` and `reception.html`.
  No function card has a group 2 yet.
- Re-render the cards and re-run `make-film.cjs`.
- **Result.** Every function card then arrives in three steps, timed from the scene's start:
  - the names line at 0.09 s;
  - the title at 0.55 s;
  - the details from 0.81 s.
- **Cost.**
  - The details land 0.19 s later.
  - The planned windows become 7.49 s (Haldi, Mehendi) and 7.42 s (Sangeet, Reception), or about 7.6–7.7 s
    measured.
  - The film's length does not change.
- **An alternative at no cost.** Set `data-group="4"` on the title instead. The title then leads the details, 74 ms
  ahead of the first one. I prefer the names in group 2, because who, what, and when-and-where each get their own
  step.
- **What this cannot fix.** The wedding's and the close's "with" cannot be moved this way without dropping it from
  the close, which keeps only group 3. They stay with F4.
- **When to decline.** If F4's central sort lands before delivery, this can be declined.

#### FV4 · could · design · F3's hand-off lives only in a notes file

**Where.**
- `S01-film-fixes.md`, under "Hand-off for delivery".
- Neither `designs/01-rajwada-dusk/` nor `films/01-rajwada-dusk/` holds any message text.

**Problem.**
- F3's decline holds only if the WhatsApp message repeats each function's date, time and venue: no five-card film
  under 90 s can give 2.5 s to every line.
- That matters most for the two Thursday functions:
  - Haldi: 10 am, The Courtyard;
  - Mehendi: 4 pm, Lakeside Lawns.
- Delivery (6.9: the MP4s and the poster go to Ayush with the gallery page) does not read this notes folder.

**Fix.**
- Write the ready-to-paste message beside the design, for example `designs/01-rajwada-dusk/film-message.txt`, or as
  the gallery entry's caption.
- Copy the five functions' dates, times and venues from the cards.
- Point 6.9's hand-off at it.

#### FV5 · could · engine · the film's length is not a whole number of frames

**Where.**
- The end, 64.83–64.86 s.
- 64.856 s × 30 = 1945.7 frames:
  - the video stream ends at 64.833 s (1945 frames);
  - the audio and the container end at 64.856 s.
- The causes:
  - `score.py` line 226 rounds the length to the millisecond;
  - `render.cjs` muxes with `-shortest` (lines 178–181).

**Problem.**
- Viewers cannot see it: the last frame holds over a −98 dB tail.
- Tools that seek near the container's end get no frame. The workflow's `film-frames.cjs` stops on this film with
  "Error: frame at 64.856".
- Players report 64.86 s for 64.83 s of picture.

**Fix (central).**
- Round the length up to a whole frame in `score.py`: `ceil((music_len + TAIL) × fps) / fps`, which is 64.867 s
  here. Then render exactly that many frames.
- Or trim the audio to the last frame.
- Separately, bound `film-frames.cjs`'s last seek by the video stream's length. That is the one-line change in my
  local copy.

### What remains, in order

| # | Finding | Severity | Owner |
|---|---|---|---|
| 1 | F1 | must | engine |
| 2 | F2 | must | engine |
| 3 | F4 | should | engine |
| 4 | FV3 | should | design |
| 5 | F5 | should | engine |
| 6 | FV1 | should | engine |
| 7 | FV2 | should | engine |
| 8 | F8 | should | engine |
| 9 | F6, F7, F9, F10 | could | engine |
| 10 | FV4 | could | design |
| 11 | FV5 | could | engine |

**Next design round.** FV3: four attributes, then re-render the cards and re-run `make-film.cjs`. FV4 if wanted.

**Central owners.** F1 and F2 block release.
- Once they land, re-run `make-film.cjs` for S01. No design change is needed for them.
- Then re-measure the function-card windows. They will fall to about 7 s.

### Outside S01, for the art director

The qanun leads more than one film.
- Brief 6.7 says the qanun "is Arab and Turkish rather than Indian, so hijaz-qanun is used once, for a Muslim
  design, never as the default".
- But `bilawal-chimes` also leads with the qanun: in `score.py` lines 145–146, its lead and its run are both the
  qanun.
- `slate.json` gives that preset to D12 and D20, and hijaz-qanun to S05. That makes three films led by the qanun.
- The brief's own preset table gives bilawal-chimes a qanun lead, so this may be intended. It deserves a decision,
  above all for D12, a Kerala Syrian Christian design.
- This is not an S01 finding.

## Round 2: film verifier, 6 December 2026

This is the second adversarial verify pass. It checks the render that `S01-film-fixes.md` round 2 left in
`films/01-rajwada-dusk/out/`, where the finisher fixed FV3 and FV4. It holds that render against
`S01-film-review.md` (F1 to F12) and round 1 above (FV1 to FV5).

**Standard.** As in round 1: brief 6.1–6.9, A25 and P25; PRODUCTION.md's "The film", "Ground rules" and "Review
severity".

**What I touched.** I edited, rendered and committed nothing. This section is my only write.

**Audio method.** Measured, not heard, as in round 1. The soundtrack has not changed since round 1:
`audio/music.wav` has the same MD5, and the master's decoded samples are byte-identical to the ones I decoded then.
Every audio number below re-measures the same signal.

**Files checked.**

| File | Written |
|---|---|
| Master | 19:31:24 |
| WhatsApp copy | 19:31:43 |
| `poster.jpg` | 19:31:44 |
| `contact.png` | 19:29:18 |
| `whatsapp-message.txt` | 19:28:58 |

- The film is newer than the four edited cards (19:26), `film.json` and `beats.json` (19:29:08) and `design.json`
  (18:36).
- Against git HEAD, the four function cards differ only in the names line's `data-group` (3 to 2). `wedding.html` is
  untouched. `design.json` carries round 1's `bpm` and `bars`.
- `films/_engine/invite.js` and `films/_music/score.py` are unchanged since commit 0eb0985.

### Verdict

**Not ready to release (pass: false).**
- `film-check.cjs` printed no problem.
- Every design-owned finding raised so far is done in the render:
  - F3 (must): fixed. The function cards read for 7.5–7.6 s, about 2.5 s each for the date, the time and the venue.
    2.5 s for every line stays declined, for a reason that still holds (see Reading time);
  - F12 (could): fixed;
  - FV3 (should): fixed. All four function cards now arrive names line, title, details, at the same offsets;
  - FV4 (could): fixed, but the message it added has two gaps (FW2, FW3).
- **Two engine musts remain, unchanged: F1 and F2.** They hold the film until the central fixes land and
  `make-film.cjs` is re-run.
- **Three new design findings.**
  - FW1 (should): the "with" in the wedding scene and the close can be put in reading order from the card. Round 1
    and the round-2 finisher both said only the engine could do it. An 8 px move does it, and the timing stays as it
    is.
  - FW2 (should): the message leaves out "Lake Pichola Road", which C7 took off the wedding card on the promise that
    the message would carry it.
  - FW3 (could): the message leaves out the invocation and the Reception's hosts.
- **Engine findings still open.** Shoulds: F4, F5, F8, FV1, FV2. Coulds: F6, F7, F9, F10, FV5.

What passes:
- **Frame 0 and the poster.** Frame 0 is the poster: Ananya, "with", Vihaan and "Saturday, 27 February 2027", at
  luma 192.8. `poster.jpg` shows the whole card at 6.22 s.
- **Text.** Every line sits inside the safe areas and reads at 480p.
- **Holds.** Every hold is still.
- **Transitions.** One type, the ogee arch, which brief 6.6 gives T1 ("the design's own arch shape"). The darkest
  sampled frame is luma 37.7, and nothing ghosts.
- **Arrival.** Every scene follows data-group order, and the four function cards now agree. The Devanagari invocation
  arrives as one line and is shaped correctly. No line types on, glitches, glows or bounces.
- **The end.** A held frame at luma 195.1, with no fade-out.
- **Audio.** A clean start. One version; both copies run 64.86 s.
- **Order and facts.** The functions run in date order, the weekdays are right for 2027, and every line on screen
  matches its card.
- **Music.** yaman-sitar suits a North Indian evening wedding. There are no vocals and no qanun, and it ends on a
  cadence.
- **Length.** 64.86 s, inside 6.3's 45–65 s.

### Checks run

**`film-check.cjs`.** I ran
`node /tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/wf/film-check.cjs films/01-rajwada-dusk`.
It printed no problems.

| | Master | WhatsApp copy |
|---|---|---|
| Size in pixels | 1080×1920 | 720×1280 |
| Length | 64.86 s | 64.86 s |
| File size | 21.4 MB | 6.5 MB |
| Loudness | −16.0 LUFS | −16.0 LUFS |
| True peak | −2.7 dBTP | −2.2 dBTP |

Both copies are H.264 Main, yuv420p, BT.709 and 30 fps, with no B-frames and with faststart.

**`film-frames.cjs`.** I ran
`node /tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/wf/film-frames.cjs films/01-rajwada-dusk /tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify1-01-rajwada-dusk`.
- It stopped at the end sheet again, with "Error: frame at 64.856" (FV5).
- Round 1's one-line copy, which bounds the last seek by the video stream's length, wrote every sheet into the same
  folder. The shared script is unchanged.

**My own measurements**, on both copies:
- row-band onsets for every line, and the reading windows;
- the couple's three lines, frame by frame, in the wedding scene and the close;
- the camera settles, tracked on the jharokha's bracket feet;
- hold steps inside and across GOPs, and the grain;
- audio band tracks at the bell cut, the ghanti cuts and the last 2 s;
- the wedding card's sort keys (`films/01-rajwada-dusk/cards/wedding/layers.json`) and its text boxes
  (`designs/01-rajwada-dusk/out/wedding.qa.json`);
- every card line against `whatsapp-message.txt`.

### Sheet by sheet

**Poster.**
- Frame 0 shows Ananya, "with", Vihaan and the date. Nothing is cut off.
- It has no invocation and no place (F7, open).

**Holds at 480p and the safe areas.** The limits are x 72–1008 and y 144–1700, with the names and the date in
y 600–1300.
- All text ink sits in x 234–867 and y 520–1544.
- The wedding's names sit at y 757–907 (Ananya) and 964–1076 (Vihaan), and its date at 1251–1285 (1262–1297 at
  frame 0's 1.03 zoom). The function cards' names line sits at 615–642 and their date at 1171–1205.
- Every line reads at 480p, including the invocation and the merlot Sangeet and Reception cards.

**Holds diff** (mean / worst tile):

| Scene | Round 2 |
|---|---|
| Open | 0.49 / 0.86 |
| Haldi | 0.00 / 0.06 |
| Mehendi | 0.00 / 0.03 |
| Sangeet | 0.01 / 0.06 |
| Wedding | 0.01 / 0.05 |
| Reception | 0.05 / 0.20 |
| Close | 0.33 / 0.63 |

- Every hold is under 0.6 / 2.5.
- Inside a GOP the steps are 0.00–0.07. Across a 2 s keyframe they reach 0.20–0.47 (F10).

**Transitions.** The luma across each wipe matches round 1's table to the decimal.
- There is one type, the ogee arch, 0.773 s long and landing on the bar line.
- Nothing falls under 20. The lows (45.0, 37.7) are the dark Sangeet and Reception grounds arriving.
- Nothing ghosts: the arch's edge is a crisp gold, paper, gold line (crop at 3× from 46.55 s).
- There are no doors, envelopes, seals, curtains or scrolls.

**Arrival** (onsets on the master; the WhatsApp copy agrees within a frame):

| Scene | Order on screen | Onsets |
|---|---|---|
| Haldi | names line, title, details | 7.73, 8.13, 8.27 s |
| Mehendi | names line, title, details | 17.63, 18.03, 18.17 s |
| Sangeet | names line, title, details | 27.53, 27.93, 28.07 s |
| Reception | names line, title, details | 47.33, 47.73, 47.87 s |
| Wedding | invocation, hosts, Ananya, **Vihaan, "with"**, parents, details | 37.23, 37.50, 38.07, 38.37, 38.50, 38.57, from 38.77 s |
| Close | Ananya, **Vihaan, "with"**, date | 57.47, 57.93, 58.10, 58.37 s |

- FV3 holds. Each function card arrives in three steps, 0.31, 0.71 and 0.85 s into its scene, the same on all four.
- The wedding scene and the close still write Vihaan before "with" (F4, FW1).
- Two rules still fail:
  - 6.5.7: there are twelve ink reveals (F1);
  - 6.5.3 and 6.5.4: 0.37 s a line, 74 ms apart, on a linear opacity ramp (F2).

**End.**
- The last 2 s are held, with steps of 0.00/0.05, 0.00/0.01, 0.33/0.63 (across the 64.0 s keyframe) and 0.00/0.03.
- The last frame's luma is 195.1. There is no fade-out.

**Audio.**
- **Start.** Clean. The first 50 ms measure −13.8 dB, which is the bell's strike. The largest step in the first 5 ms
  is 0.071 of full scale, under the body's 99.9th percentile (0.110).
- **End.** `ends_quiet` is true (the last 100 ms measure −79.9 dB), but the last 2 s rise before they fall (FV2).
  Sampled every 250 ms: −28.5, −23.5, −26.2, −32.7, −38.9, −46.0, −57.9, −98.1 dB, as in round 1.
- **Versions.** There is one version (a Hindu design: no daf or quiet version). Both copies run 64.86 s.

### The whole film

Judged against A25, P25, 6.3, 6.5, 6.7 and 6.8.
- **Order of functions.** Haldi (Thu 25 Feb, 10 am) and Mehendi (Thu 25 Feb, 4 pm), then Sangeet (Fri 26), the
  wedding (Sat 27) and the Reception (Sun 28). This is chronological, and the weekdays are right for 2027.
- **Length.** 64.86 s, 0.14 s under 6.3's 65 s. The names, the date and the venue are readable in the first 10 s:
  the venue lands at 3.9 s and holds 2.8 s before the first wipe.
- **Music fit.**
  - yaman-sitar in Keherwa, with sitar and santoor, is right for a Rajasthani evening wedding. There are no vocals and
    no qanun.
  - The tihai lands on Sa at 59.38 s, so P25's cadence holds.
  - A25's "no real ending" still shows twice in miniature: the bells stop dead (FV1), and the last 2 s are a drone
    being faded (FV2).
  - The bell's minor tierce still colours the first second and the last three (F5).
- **Causes of motion (6.5.9, P25).** The ink reveal and the arch wipe have causes. The camera settles do not (F8):
  - open: up to 9.8 px/s at the jharokha's bracket feet, over 2.0–2.5 s;
  - close: 12.5 px/s just after the wipe (56.90–57.17 s), above 6.5.5's 10 px/s, then under it.
- **Banned clichés (6.8).** None: no opener, no fade to black, no particles, no Ken Burns zoom on every scene and no
  long fade-out. The same ghanti and santoor run on all six cuts (F9) is the nearest thing to "a whoosh on every
  cut".
- **Repetition.** The open's three bars still build the wedding card that the wedding scene builds again (F6).

### Reading time

A window runs from the moment the last line settles to the moment the next wipe shows. The planned values are the
finisher's, from the text plan. The measured ones are mine, on the master; the WhatsApp copy gives the same.

| Scene | Text settles | Next wipe shows | Window, planned | Window, measured | Detail lines |
|---|---|---|---|---|---|
| Open | 3.90 s | 6.73 s | 2.66 s | 2.83 s | time, venue; names and date from 0 s |
| Haldi | 9.00 s | 16.57 s | 7.49 s | 7.57 s | 6 and a divider |
| Mehendi | 18.87 s | 26.47 s | 7.49 s | 7.60 s | 6 and a divider |
| Sangeet | 28.83 s | 36.37 s | 7.42 s | 7.53 s | 7 and a divider |
| Wedding | 39.30 s | 46.33 s | 6.88 s | 7.03 s | date, divider, time, venue |
| Reception | 48.63 s | 56.17 s | 7.42 s | 7.53 s | 7 and a divider |
| Close | 58.87 s | the last frame, 64.83 s | 5.88 s | 5.97 s | date |

- **Function cards.** They give about 2.5 s each to the date, the time and the venue, which is F3's target. Counting
  every detail line, that is about 1.1–1.25 s a line.
- **2.5 s for every detail line is still out of reach.**
  - It needs a 15–17.5 s window, or about 7–8 bars a function card. That takes the film to about 95–104 s, past
    6.3's 65 s and past its 90 s ceiling.
  - More bars are the usual fix, but the film has 0.14 s of room.
  - So the finisher's decline holds. The message carries the details (FV4), once FW2 closes its gap.
- **The wedding** gives 7.0 s to its date, time and venue. The open shows the date from 0 s and the venue from
  3.4 s, and the close repeats the date.
- **After F2 lands centrally.**
  - F2's fix uses 0.65 s lines, 0.9 s names, 0.12 s between lines and 0.35 s between groups.
  - With it, a function card's text takes about 2.5 s to arrive instead of 1.6 s (three groups since FV3).
  - The windows then fall to about 6.6–6.8 s, which is about 2.2 s each for the date, the time and the venue.
  - That is the art director's call: accept it, or add one bar to each function card (about 74.7 s, past 6.3's 65 s
    but inside 90 s).
  - A 1-bar close is not a clean lever: it moves the final cadence onto the cut.

### The review's findings, and round 1's

| Finding | Severity, owner | Status in this render |
|---|---|---|
| F1: the ink reveal on twelve lines | must, engine | **Open.** Four function titles, four names lines, and the bride and groom in the wedding scene and again in the close. |
| F2: card-scene arrivals | must, engine | **Open.** 0.37 s a line, 74 ms apart, 0.26 s between groups, on a linear opacity ramp. Haldi's details arrive between 8.27 and 9.00 s. The open, also counted in beats, puts 0.22 s between lines, outside 6.5.4's 100–150 ms; time it in seconds with the rest. |
| F3: function cards leave before they can be read | must, design | **Fixed.** Windows of 7.53–7.60 s. The strict 2.5 s for every line is declined, for a reason that holds. |
| F4: line order inside a group | should, engine | **Half fixed** by FV3, on the function cards. The wedding scene (Vihaan 38.37 s, "with" 38.50 s) and the close (Vihaan 57.93 s, "with" 58.10 s) are still out of order. FW1 fixes them from the card. |
| F5: the temple bell | should, engine | **Open.** The soundtrack is unchanged. |
| F6: the open builds the wedding card twice | could, engine | **Open.** |
| F7: frame 0 has no invocation and no place | could, engine | **Open.** |
| F8: the camera settles | should (raised in round 1), engine | **Open.** 9.8 px/s in the open, 12.5 px/s in the close. |
| F9: the same bell and run on every cut | could, engine | **Open.** The cuts are at 7.42, 17.32, 27.22, 37.11, 47.01 and 56.91 s. |
| F10: a grain tick every 2 s | could, engine | **Open.** 0.20–0.47 across a keyframe, 0.00–0.07 inside a GOP. |
| F11: true peak on the WhatsApp copy | could, engine | **Does not reproduce.** −2.2 dBTP. |
| F12: out-of-date stills | could, design | **Fixed.** `out/` holds only the master, the WhatsApp copy, `poster.jpg` and `contact.png`. |
| FV1: the bells stop dead | should, engine | **Open.** At 5.50 s the whole track drops 3.2 dB in 10 ms, and the band under 300 Hz drops 9.4 dB (−25.0 to −34.4 dB on the master). The ghanti band drops 13–15 dB in 25 ms at 9.62, 29.42, 39.31 and 49.21 s. |
| FV2: the last 2 s do not fall | should, engine | **Open.** The tanpura pluck at 63.3 s lifts the mix from −28.9 to −24.0 dB just before the 1.2 s fade. |
| FV3: function cards in reading order | should, design | **Fixed** (see Arrival). No side effects: the card renders are pixel-identical to the ones before FV3, `check.json` shows 0 problems and 0 warnings, and only `tools/export-layers.cjs` and the film read `data-group`. |
| FV4: F3's hand-off in a notes file | could, design | **Fixed.** `films/01-rajwada-dusk/whatsapp-message.txt` is 718 characters and is not gitignored, and every line in it is on a card. It has two gaps: FW2 and FW3. |
| FV5: the length is not a whole number of frames | could, engine | **Open.** The shared `film-frames.cjs` crashed again. |

### New findings

#### FW1 · should · design · the "with" can be put in reading order from the card

**Where.**
- The wedding scene: Ananya from 38.07 s, Vihaan from 38.37 s, then "with" from 38.50 s (it lands at 38.70 s).
- The close: Ananya from 57.47 s, Vihaan from 57.93 s, then "with" from 58.10 s (it lands at about 58.5 s).
- `designs/01-rajwada-dusk/wedding.html` line 33:
  `<div class="tx it" data-role="connector" data-group="3" style="top:911px">with</div>`. The groom is line 34, at
  `top:963px`.
- `films/01-rajwada-dusk/cards/wedding/layers.json`: the connector's box starts at y 896, the groom's at y 891.

**Problem.**
- `invite.js` line 63 sorts a group's lines by the top of their padded export box. `tools/export-layers.cjs` line 66
  pads each box by 35% of its height, so Vihaan's tall script box starts above the small "with" box.
- So the couple read "Ananya … Vihaan … with", in the main scene and in the close.
- Round 1 (FV3) and the round-2 finisher said the design could not fix this, because a `data-group` change would drop
  "with" from the close, which keeps only group 3. But the sort key is the box's top, and the card sets that.

**Fix (design).**
- In `wedding.html` line 33, change `top:911px` to `top:903px`.
  - The connector's box then starts at y 888, ahead of Vihaan's 891, and the engine writes Ananya, "with", Vihaan in
    both scenes.
  - The timing does not change. "With" takes Vihaan's slot after Ananya, and Vihaan follows 74 ms later (124 ms in
    the close). The parents and the date start when they do now.
  - It also evens the spacing. The nearest ink of Ananya is now 41 px from "with", and of Vihaan 23 px. Moving "with"
    up 8 px makes these 38 and 31 px.
  - The card check stays clean. The bride's and the connector's line boxes would overlap by 5 px, and
    `render-card.cjs` ignores overlaps under half the smaller box between stacked roles.
  - 6 px is the least that clears the groom without relying on a tie. 8 px leaves a margin.
- Then:
  - re-render the wedding card (0 problems, 0 warnings);
  - check that `layers.json` puts the connector's box above the groom's (888 < 891);
  - re-run `make-film.cjs`;
  - re-import the wedding card into Canva, since the card moves by 8 px.
- **When to decline.** If F4's central sort (by the ink top) lands first.

#### FW2 · should · design · the message drops Lake Pichola Road

**Where.**
- `films/01-rajwada-dusk/whatsapp-message.txt`, the *Wedding* block: "Kesar Bagh Palace, Udaipur".
- `S01-fixes.md` central step 3: "'Lake Pichola Road, Udaipur' has left the wedding card (C7). Carry it in the WhatsApp
  message that goes out with the invitation."
- `S01-verify.md` central step 2: the message "carries 'Lake Pichola Road, Udaipur', which left the card under C7".
  The wedding card's `canva.json` notes say the same.

**Problem.**
- C7 took the street off the wedding card on one condition: that the message carry it. FV4's message is that
  message, and it copies the wedding card, so the street is now in neither.
- The collection's copy deck (`research/notes/copy-deck.json`, WEDDING) gives the venue as "Kesar Bagh, Lake Pichola
  Road, Udaipur".
- A guest looking for the palace has only the city.
- The finisher's `check-message.cjs` checks each message line against the cards, not against the hand-off steps, so it
  could not catch this.

**Fix (design).** In the message's *Wedding* block, change "Kesar Bagh Palace, Udaipur" to
"Kesar Bagh Palace, Lake Pichola Road, Udaipur". The message becomes 737 characters. No render is needed.

#### FW3 · could · design · the message drops the invocation and the Reception's hosts

**Where.** `whatsapp-message.txt` leaves out these card lines:
- the wedding card's invocation, "॥ श्री गणेशाय नमः ॥";
- the Reception card's hosts, "The Sharma and Rathore families / invite you to bless the newlyweds";
- the function notes: "Join us to bless the couple" (Haldi), "Henna and songs by the lake, …" (Mehendi) and "An
  evening of music and dance" (Sangeet).

**Problem.**
- The card opens on Ganesh's name, but the message opens on the hosts.
- The message's only hosts are the bride's parents, in its first sentence. The Reception, which both families host,
  names no host at all.
- The notes are flavour and can stay out.

**Fix (design).**
- Put "॥ श्री गणेशाय नमः ॥" on the message's first line, exactly as on the card (नमः with the visarga U+0903), then
  a blank line.
- Add "The Sharma and Rathore families invite you to bless the newlyweds" as the first line under *Reception*.
- With FW2, the message runs to about 825 characters.

### What remains, in order

| # | Finding | Severity | Owner |
|---|---|---|---|
| 1 | F1 | must | engine |
| 2 | F2 | must | engine |
| 3 | FW2 | should | design |
| 4 | FW1 | should | design |
| 5 | F4 | should | engine |
| 6 | F5 | should | engine |
| 7 | FV1 | should | engine |
| 8 | FV2 | should | engine |
| 9 | F8 | should | engine |
| 10 | FW3 | could | design |
| 11 | F6, F7, F9, F10 | could | engine |
| 12 | FV5 | could | engine |

**Next design round.**
- FW2 and FW3 are text in `whatsapp-message.txt`, with no render.
- FW1 is one CSS value, then the wedding card's render, `make-film.cjs` and the Canva re-import.

**Central owners.** F1 and F2 block release.
- Once they land, re-run `make-film.cjs` for S01. No design change is needed for them.
- Then re-measure the function-card windows. Expect about 6.6–6.8 s, and give the art director the choice above.
- F4's central sort makes FW1 unnecessary, and it is still worth doing for every other film.

### Evidence

- Sheets: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify1-01-rajwada-dusk/`.
- Summary: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify1-01-rajwada-dusk.json`.
- The crash, from the shared script: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify1-01-rajwada-dusk.err`.
- Measurements and scripts: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify1-check/`.
  - `film-frames-vdur.cjs`: the one-line copy that wrote the sheets.
  - `arrivals.py`, `with.py`, `settle.py`, `holds.py`, `fdiff.py`, `grain.cjs` and `grain/`: the picture.
  - `audio_an.py` and `audio/`: the audio.
  - `gaps.cjs`, `desc.cjs` and `inkbox.cjs`: FW1's sort keys and spacing.
  - Crops: `names-block-2x.png`, `inv-master-3x.png`, `inv-480p-4x.png`, `wipe-edge-3x.png` and `contact-1600.png`.

## Round 3: film verifier, 6 December 2026

This is the third adversarial verify pass. It checks the render that `S01-film-fixes.md` round 3 left in
`films/01-rajwada-dusk/out/`, where the finisher fixed FW1 (in the wedding card and the film) and FW2 and FW3 (in the
message). It holds that render against `S01-film-review.md` (F1 to F12) and rounds 1 and 2 above (FV1 to FV5, FW1 to
FW3).

**Standard.** As before: brief 6.1–6.9, A25 and P25; PRODUCTION.md's "The film", "Ground rules" and "Review
severity".

**What I touched.** I edited, rendered and committed nothing. This section is my only write.

**Audio method.** Measured, not heard. `audio/music.wav` has the same MD5 as in rounds 1 and 2
(`edbafdf2d8edcdba9dcd13adca8d7e15`), so every audio number below re-measures the same signal.

**Files checked.**

| File | Written |
|---|---|
| Master | 20:19:26 |
| WhatsApp copy | 20:19:46 |
| `poster.jpg` | 20:19:46 |
| `contact.png` | 20:17:26 |
| `whatsapp-message.txt` | 20:13:30 |

- The film is newer than `wedding.html` (20:13:53), `film.json` and `beats.json` (20:17:17) and `design.json` (18:36).
- Against git HEAD the design differs in three places only: `design.json` (round 1's `bpm` and `bars`), the four
  function cards' names line (`data-group` 3 to 2, FV3) and `wedding.html` line 33 (`top:911px` to `top:903px`, FW1).
- `films/_engine/invite.js`, `films/_music/score.py`, `make-film.cjs` and `render.cjs` are unchanged since commit
  0eb0985.
- `cards/wedding/layers.json` starts the connector's box at y 888, ahead of the groom's 891.

### Verdict

**Not ready to release (pass: false).** Only the engine holds it now.
- `film-check.cjs` printed no problem.
- Every design-owned finding raised in the three rounds is done in the render or in the message:
  - FW1 (should): fixed. The couple now arrive Ananya, "with", Vihaan in the wedding scene and in the close
    (onsets below). Its last step, the Canva re-import, is handed on to the Canva importer, and that hand-off holds
    (see "For the central steps").
  - FW2 (should): fixed. The *Wedding* block reads "Kesar Bagh Palace, Lake Pichola Road, Udaipur".
  - FW3 (could): fixed. The message opens on "॥ श्री गणेशाय नमः ॥", code point for code point the card's (नमः ends in
    the visarga U+0903), and the *Reception* block names both families as its hosts.
  - F3, F12, FV3 and FV4 stay fixed.
- **Two engine musts remain, unchanged: F1 and F2.** Nobody in this run edits the engine, so they hold the film until
  the central fixes land and `make-film.cjs` is re-run.
- **Engine shoulds still open:** F5, F8, FV1 and FV2. **Coulds:** F6, F7, F9, F10 and FV5, and one new one, FX1 (the
  arch wipe pops in over the text).
- **No new design finding.** I looked for one in the film block, the cards' text in the film, the message and the
  deliverables, and found none.

What passes:
- **Frame 0 and the poster.** Frame 0 (luma 192.8) shows Ananya, "with", Vihaan and "Saturday, 27 February 2027".
  Nothing is cut off or half-drawn. `poster.jpg` (1080×1920) is the whole card at 6.22 s.
- **Text.** Every line sits inside the safe areas and reads at 480p, including the invocation, "with", the dress codes
  and both hashtags (1:1 crops of `holds-480p.png`). The invocation is shaped correctly on the master and at 480p.
- **Holds.** Every hold is still.
- **Transitions.** One type, the ogee arch, six times. Nothing falls under luma 37.7, and nothing ghosts.
- **Arrival.** Every scene follows data-group order, now including the "with" in the wedding scene and the close. The
  invocation arrives as one line. Nothing types on, glitches, glows or bounces.
- **The end.** A held frame at luma 195.1, with no fade-out.
- **Audio.** A clean start. One version; both copies run 64.86 s.
- **Colour.** The held frames sit 2–4 levels under the card renders in every channel (ΔE about 1), decoded with the
  BT.709 matrix. TV range, square pixels, and no metadata beyond the encoder's tags.
- **Order, facts, music and length.** As in round 2: the functions run in date order with the right 2027 weekdays;
  yaman-sitar (no vocals, no cymbals, no qanun) suits a Rajasthani evening wedding; 64.86 s is inside 6.3's 45–65 s.

### Checks run

**`film-check.cjs`.** No problems.

| | Master | WhatsApp copy |
|---|---|---|
| Size in pixels | 1080×1920 | 720×1280 |
| Length | 64.86 s | 64.86 s |
| File size | 21.4 MB | 6.5 MB |
| Loudness | −16.0 LUFS | −16.0 LUFS |
| True peak | −2.7 dBTP | −2.2 dBTP |

Both copies are H.264 Main, yuv420p, BT.709 and 30 fps, with no B-frames, faststart and a keyframe every 2.0 s.

**`film-frames.cjs`.** The shared script stopped at the end sheet for the third round running, with "Error: frame at
64.856" (FV5). The same one-line local copy as rounds 1 and 2, which bounds the last seek by the video stream's
length, wrote every sheet into the same folder. The shared script is unchanged.

**My own measurements**, on both copies:
- each line's onset, by row band, with a blank-paper noise floor subtracted (otherwise a 2 s keyframe moves every band
  at once and fakes an onset);
- the reading windows;
- this master against round 2's (kept in `film-fix2-check/before-film/out/`), at 1/8 size;
- colour against the card renders;
- the grain inside a hold, at full size;
- the first frames of every wipe;
- the camera settles, on the bracket feet (round 2's tracker);
- the audio's first samples, the bell cut at 5.5 s and the last 2 s, at 48 kHz;
- the message against the cards' own text (`designs/01-rajwada-dusk/out/<card>.qa.json`).

**This master against round 2's.** At 21 instants they differ only in the box of "with" (card x 512–567,
y 904–943) and, while it is being written, in Vihaan's (38.6 and 58.2 s). Everything else matches to 0 levels at 1/8
size, apart from encoder noise during the open's settle. No other line, card or timing moved.

### Sheet by sheet

**Poster.** As above. Frame 0 still has no invocation and no place (F7, open).

**Holds at 480p and the safe areas.** All text ink sits in x 234–867 and y 520–1544, and the names and the dates in
y 600–1300 (the wedding's date at 1262–1297 at frame 0's 1.03 zoom). At 1:1 every date, time and venue line reads,
and so do the invocation, "with", the dress codes and the hashtags, the Reception's muted rose one included.

**Holds diff** (mean / worst tile):

| Scene | Round 3 |
|---|---|
| Open | 0.50 / 0.88 |
| Haldi | 0.00 / 0.06 |
| Mehendi | 0.00 / 0.03 |
| Sangeet | 0.01 / 0.06 |
| Wedding | 0.00 / 0.07 |
| Reception | 0.05 / 0.20 |
| Close | 0.33 / 0.63 |

- Every hold is under 0.6 / 2.5.
- The open's window (5.05–6.05 s) and the close's (63.26–64.26 s) cross a keyframe (F10). Their diff pictures light
  every edge of the card evenly, which is a re-coded frame, not a moving part: the open's settle ends at 4.45 s.

**Transitions.**

| Cut | Luma across the wipe |
|---|---|
| Open to Haldi | 193.7–217.1 |
| Haldi to Mehendi | 215.2–217.0 |
| Mehendi to Sangeet | 214.8 → 45.0 |
| Sangeet to wedding | 47.3 → 196.6 |
| Wedding to Reception | 193.8 → 37.7 |
| Reception to close | 40.2 → 195.4 |

- One type, 0.773 s long, ending on the bar line. The lows are the navy and merlot cards arriving.
- Mid-wipe the edge is a clean gold, paper, gold rule (3× crop at 26.90 s), and the WhatsApp copy shows no blocking in
  the wipes into the dark cards.
- The first frame of every wipe is new to this round: FX1.

**Arrival** (on the master, 10% / 50% / 95% of each line's final ink):

| Scene | Line | Onsets |
|---|---|---|
| Wedding | invocation | 37.23 / 37.33 / 37.43 s |
| | hosts | 37.50 / 37.60 / 37.70 s |
| | Ananya | 38.10 / 38.17 / 38.27 s |
| | "with" | 38.20 / 38.30 / 38.40 s |
| | Vihaan | 38.47 / 38.53 / 38.63 s |
| | parents | 38.57 / 38.67 / 38.77 s |
| | date, time, venue | from 38.80 s; the venue lands at 39.23 s |
| Close | Ananya | 57.50 / 57.63 / 57.77 s |
| | "with" | 57.67 / 57.80 / 57.97 s |
| | Vihaan | 58.10 / 58.20 / 58.33 s |
| | date | 58.40 / 58.57 / 58.73 s |

- **FW1 holds.** "With" is written between the names in both scenes. In round 2 Vihaan came first (38.37 s against
  38.50 s, and 57.93 s against 58.10 s).
- At 2× on the master, "with" sits midway between the names and clear of Ananya's descender.
- The four function cards still arrive names line, title, details, at the same offsets as in round 2 (Haldi: 7.72,
  8.16 and 8.26 s at 10%).
- Still failing:
  - 6.5.7: twelve ink reveals (F1);
  - 6.5.3 and 6.5.4: a detail line goes from 10% to 95% of its ink in 0.20 s (Haldi's date, 8.42–8.62 s), about
    70 ms after the line above it (F2).

**End.** Held. The steps are 0.00/0.04, 0.00/0.01, 0.33/0.63 (across the 64.0 s keyframe) and 0.00/0.03, and the last
frame's luma is 195.1.

**Audio.**
- **Start.** Clean. The decoded master starts within 0.005 of zero, and its largest step in the first 5 ms (0.100 of
  full scale) is under the body's 99.9th percentile (0.156).
- **The first 50 ms are the bell's strike,** at −13.8 dB on `film-frames`' scale: within 1 dB of the loudest 50 ms in
  the film (−12.8 dB). See F5.
- **End.** `ends_quiet` is true (the last 100 ms at −79.9 dB), but the last 2 s rise before they fall (FV2):
  −28.5, −23.5, −26.2, −32.7, −38.9, −46.0, −57.9, −98.1 dB. At 48 kHz in 250 ms windows: −25.2, −23.3, −21.9,
  −27.1, −33.5, −40.4, −49.6, −66.1 dB.
- **Versions.** One (a Hindu design: no daf or quiet version). Both copies run 64.86 s.
- **Spectrogram.** The open's bell is a solid block under 340 Hz that ends on a straight vertical edge at 5.5 s (FV1),
  and the close's returns at 59.4 s.

### The whole film

As a family sees it on a phone, against A25, P25, 6.3, 6.5, 6.7 and 6.8.
- **Order of functions.** Haldi (Thursday 25 February, 10 am) and Mehendi (the same day, 4 pm), Sangeet (Friday 26),
  the wedding (Saturday 27: Baraat at 7 pm, Pheras at 9:30 pm) and the Reception (Sunday 28). This is chronological
  and right for a North Indian Hindu suite. The wedding card opens and closes the film.
- **Length.** 64.86 s, 0.14 s under 6.3's 65 s. The names, the date and the venue read by 4.0 s.
- **Music fit.** yaman-sitar in D: Keherwa on tabla at 97 bpm, sitar and santoor over a tanpura. It is right for a
  Rajasthani evening wedding: no film song, no vocals, no cymbals, no qanun. The tihai lands on Sa at 59.38 s (P25).
  The bells are still the weak point: the temple bell's minor tierce (F5), its cut at 5.5 s (FV1) and the late pluck
  (FV2).
- **Causes of motion (6.5.9, P25).** The ink reveal and the arch wipe have causes; the two camera settles do not (F8).
  Measured on the bracket feet:
  - close: 12.0 px/s just after the wipe (56.93–57.07 s), above 6.5.5's 10 px/s until about 57.3 s;
  - open: at most 9.8 px/s (2.0–2.5 s).
- **Banned clichés (6.8).** None: no opener, no fade to black, no particles, no Ken Burns on every scene, no long
  fade-out. The same ghanti and santoor run on all six cuts (F9) is the nearest.
- **Repetition.** The open still builds the wedding card that the wedding scene builds again (F6).

### Reading time

A window runs from the moment the last line lands (95% of its ink, on the master) to the start of the next wipe.

| Scene | Last line lands | Next wipe | Window, measured | Window, planned | Detail lines |
|---|---|---|---|---|---|
| Open | about 3.9 s | 6.65 s | about 2.8 s | 2.66 s | time, venue; names and date from 0 s |
| Haldi | 8.92 s | 16.55 s | 7.62 s | 7.49 s | 5, a two-line note and a divider |
| Mehendi | 18.79 s | 26.44 s | 7.66 s | 7.49 s | 5, a two-line note and a divider |
| Sangeet | 28.82 s | 36.34 s | 7.52 s | 7.42 s | 6, a two-line note and a divider |
| Wedding | 39.23 s | 46.24 s | 7.01 s | 6.88 s | date, time, venue |
| Reception | 48.61 s | 56.13 s | 7.52 s | 7.42 s | 7 and a divider |
| Close | 58.73 s | the last frame, 64.83 s | 6.10 s | 5.88 s | date |

- These match round 2: FW1 moves no line in time on the function cards, and the wedding's last line lands when it did.
- **The function cards** give the date, the time and the venue about 2.5 s each. **The wedding** gives its three lines
  about 2.3 s each, and its date and venue are also on screen in the open, its date again in the close.
- **2.5 s for every detail line is still out of reach, and the decline holds.**
  - It needs 12.5–17.5 s a card. More bars are the fix, but the film has 0.14 s of room under 6.3's 65 s: one more bar
    anywhere makes it 67.3 s.
  - Moving a bar between scenes does not help. The open needs its 3 bars to hold the venue (6.3's first 10 s). A
    3-bar wedding would give its own date, time and venue 1.5 s each. A 1-bar close puts the final cadence on the cut.
    A faster tempo only makes the bars shorter.
  - The message now carries every line (FW2, FW3), which is what the decline rests on.
- **After F2 lands centrally.** A function card's text will take about 2.5 s to arrive instead of 1.6 s, and the
  windows will fall to about 6.5 s. That is the art director's call then: accept it, or add a bar to each function card
  (about 74.7 s, past 6.3's 65 s but inside its 90 s).

### The findings so far

| Finding | Severity, owner | Status in this render |
|---|---|---|
| F1: the ink reveal on twelve lines | must, engine | **Open.** Four function titles, four names lines (Haldi 7.72–8.26 s, for example), and the bride and the groom in the wedding scene (38.10–38.63 s) and again in the close (57.50–58.33 s). |
| F2: card-scene arrivals | must, engine | **Open.** A detail line goes from 10% to 95% in 0.20 s, about 70 ms after the one above, on a linear opacity ramp. The open puts 0.22 s between lines. |
| F3: function cards leave before they can be read | must, design | **Fixed** as far as 6.3 allows: 7.52–7.66 s after the last line. The strict 2.5 s for every line stays declined, for a reason that holds (Reading time). |
| F4: line order inside a group | should, engine | **No longer visible in S01.** FV3 and FW1 fixed it from the cards. The central sort by the ink top is still worth making for every other film. |
| F5: the temple bell | should, engine | **Open.** The soundtrack is unchanged. The opening strike is also the film's loudest moment (above); F5's 9 dB cut fixes both. |
| F6: the open builds the wedding card twice | could, engine | **Open.** |
| F7: frame 0 has no invocation and no place | could, engine | **Open.** |
| F8: the camera settles | should, engine | **Open.** 12.0 px/s in the close just after the wipe, above 10 px/s until about 57.3 s; 9.8 px/s in the open. |
| F9: the same bell and run on every cut | could, engine | **Open.** The cuts are at 7.42, 17.32, 27.22, 37.11, 47.01 and 56.91 s. |
| F10: a grain tick every 2 s | could, engine | **Open.** 0.33–0.50 across a keyframe, 0.00–0.05 inside a GOP. New evidence below. |
| F11: true peak on the WhatsApp copy | could, engine | **Does not reproduce.** −2.2 dBTP. |
| F12: out-of-date stills | could, design | **Fixed.** `out/` holds only the master, the WhatsApp copy, `poster.jpg` and `contact.png`. |
| FV1: the bells stop dead | should, engine | **Open.** Under 300 Hz the master falls from −21.8 to −29.5 dB between 5.48 and 5.50 s, and the whole track from −19.2 to −23.0 dB. |
| FV2: the last 2 s do not fall | should, engine | **Open.** See Audio. |
| FV3: function cards in reading order | should, design | **Fixed.** |
| FV4: F3's hand-off in a notes file | could, design | **Fixed.** |
| FV5: the length is not a whole number of frames | could, engine | **Open.** The video stream ends at 64.833 s (1945 frames), the audio at 64.856 s, and the shared `film-frames.cjs` crashed for the third round running. |
| FW1: the "with" in reading order | should, design | **Fixed** in the card, the layers and the film (Arrival). The Canva re-import is handed on. |
| FW2: the message drops Lake Pichola Road | should, design | **Fixed.** |
| FW3: the message drops the invocation and the Reception's hosts | could, design | **Fixed.** The message is 824 characters on 30 lines, and every date, time, venue, city, dress code, host line and hashtag in it matches its card. |

**F10, new evidence: the master's grain.** The WhatsApp copy drops the per-frame grain inside a GOP (0.00% of pixels
change by more than 2 levels from one frame to the next). The master does not.
- In the Haldi hold at 14.5 s, 1.6–2.0% of its pixels change by more than 2 levels from one frame to the next, at most
  18 levels.
- They cluster in scattered 16 px blocks: 16% of the pixels in the toran's band (y 360–479) and 12% in the parapet's
  (y 1680–1799).
- It shows only at ×10, so it stays a could. It is the same root cause, a paper grain that moves (A22), and F10's fix
  (pick the grain tile by scene, not by frame) removes it too.
- While the engine is frozen, a design could also set `"grain": 0` in its film block. These cards carry their own paper
  tooth, so a test render for banding on the navy and merlot grounds would decide it. This is an option, not a finding.

### New finding

#### FX1 · could · engine · the arch wipe pops in over the text

**Where.**
- The first frame of every wipe: 6.67, 16.57, 26.47, 36.37, 46.27 and 56.17 s.
- For example, the wedding to the Reception: at 46.27 s a merlot arch 121 px wide and 212 px tall (card scale) appears
  on "Vihaan" and "son of Mrs. Meenakshi", rimmed in gold. By 46.40 s it is still only 164 px wide.
- On the function cards the same arch lands on the divider and the date (card y 1025–1237).
- `films/_engine/invite.js`, `transition()`: `w = 120 * Math.pow((W * 2.2) / 120, E.inOutSine(p))`, centred at
  x 540 and about y 1130. The gold edge is at full strength from the first frame (`fadeEdge = 1 − inCubic(p)`).

**Problem.**
- The window does not open. It appears at 121 px wide in one frame and then hangs over the middle of the text block for
  about 0.15 s, while `inOutSine` starts slowly.
- On the cuts into and out of the navy and merlot cards it reads as a small dark door stamped on the names or the date.
- A window that opens has no first frame of that size. It is polish, because the whole wipe lasts 0.77 s and lands on
  the bar.

**Fix (central).**
- Start the window from a sliver: w from about 8 px (`8 * Math.pow((W * 2.2) / 8, e)`), or fade the window and its edge
  in over the first 3 frames (0.1 s).
- Keep the 0.773 s length and the landing on the bar line.
- Check the first 6 frames of the wipe into the Reception.

### What remains, in order

| # | Finding | Severity | Owner |
|---|---|---|---|
| 1 | F1 | must | engine |
| 2 | F2 | must | engine |
| 3 | F5 | should | engine |
| 4 | FV1 | should | engine |
| 5 | FV2 | should | engine |
| 6 | F8 | should | engine |
| 7 | F6, F7, F9, F10 | could | engine |
| 8 | FV5 | could | engine |
| 9 | FX1 | could | engine |

**Next design round.** None is needed: no design-owned finding is open in the film.

### For the central steps

1. **Engine: F1 and F2 block release.** Once they land, re-run `make-film.cjs` for S01 (no design change is needed),
   re-measure the function-card windows (expect about 6.5 s) and give the art director the choice above.
2. **Canva (FW1's last step).** Re-import the wedding card from `designs/01-rajwada-dusk/out/wedding.full.png`
   (`tools/CANVA.md`, steps 1–7), run `canva-textcheck.cjs`, record it in `canva.json` and move `DAHc-RPwBnM` into
   `zz Replaced imports (safe to delete)`.
   - The hand-off holds: this stage does not use Canva, and PRODUCTION.md gives the import to the Canva importer.
   - Until then, the template sets "with" 8 px lower than the card, the PDF and the film. That is the card's spacing
     before FW1, so it is inconsistent, not wrong. It must happen before the Canva folder goes out.
3. **Delivery.** Send `films/01-rajwada-dusk/whatsapp-message.txt` with the WhatsApp copy and the poster. Naming it in
   brief 6.9 and showing it on the gallery page stay central.
4. **The workflow's `film-frames.cjs`** has crashed on this film in every round (FV5). Bounding its last seek by the
   video stream's length is one line; rounding the film's length up to a whole frame in `score.py` removes the cause.

### Evidence

- Sheets: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify2-01-rajwada-dusk/`.
- Summary: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify2-01-rajwada-dusk.json`.
- The crash, from the shared script: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify2-01-rajwada-dusk.err`.
- Measurements and scripts: `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/S01/film-verify2-check/`.
  - `film-frames-vdur.cjs`: the one-line copy that wrote the sheets.
  - `onsets.py` and `windows.py`: the arrivals and the reading windows.
  - `colour.cjs` and `frames/`: colour against the cards.
  - `settle.py`: the camera settles.
  - `wipe/wipe-start-8frames.png` and `trans/`: FX1 and the wipes into the dark cards (`edge-26.90-3x.png`).
  - `grain/toran-2frames-diffx10-3x.png`: F10 on the master.
  - `settle/parapet-settle-3x.png`: the jaali during the open's settle (no shimmer).
  - `audio/`: the decoded tracks.
  - Crops: `holds480-text-1x.png`, `names-block-2x.png`, `inv-both.png`, `poster-half.png` and `contact-half.png`.

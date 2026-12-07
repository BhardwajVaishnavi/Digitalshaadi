# Engine fix: the sound

The shared film engine's sound, fixed once for every score preset in the staging copy
`design/invitations-2026/films-next/` (git-excluded; the live `films/` is replaced from it once both fixes are
verified). The picture is fixed separately (`engine-fix-picture.md`). The decisions S1–S7 answer
`S01-engine-findings.md` (F5, F9, F11, FV1, FV2, FV5). The test film is `films-next/01-rajwada-dusk-sound/`: S01
Rajwada Dusk (yaman-sitar in D, seed 11, 97 bpm, 25 bars), rendered with the picture fixer's engine, so only its
sound, lengths and encodes are judged here. The sweep (S7) covers all ten presets.

Files changed in this area:

- `films-next/_music/score.py`: the bells' pitches and gains, the two marked cuts, the ending, the drums' tuning,
  damping and phase, the opening guard, whole-frame lengths, the cues in beats.json, `--stems`.
- `films-next/_music/instruments.py`: the bells (partials held to the raga, buffers ending in releases), a release on
  every fixed-length sound, the drums' buffers and heads, the ghungroo on given notes, the fountain's recession.
- `films-next/_music/check_music.py` (new): the sweep.
- `films-next/render.cjs`: the sound (mastering, encodes, checks) and the film's length. Not the poster line, which
  is the picture fixer's; its comment (line 296) now reads "frame 0 (or film.json "poster")", as the picture fixer
  asked the owner of the file to do.

## Round 1 (6–7 December 2026)

All seven decisions are done. One part is declined, with the measurements: S2's 10 ms test on the ambient bed (a
fountain, no music), which the sweep reports but does not judge. One premise of S6 did not hold: the review's
−1.2 dBTP came from film-check's own method, not another one.

Unless a line says otherwise, numbers come from the sweep on the final code (`check_music.py`: tonic D, seed 1; open
2 bars, haldi 4, wedding 4, reception 3, close 2; open_card wedding), and "the pilot" is the test film's full render.

### S1 (F5): bells in the raga

Asked: drop the temple bell's 1.19 tierce; check every bell or struck instrument's partials per preset (a partial
outside the raga goes, or sits at least 24 dB under the prime); temple-bell gains 0.55 → 0.2 at 0 s and 0.5 → 0.18 at
the final sam, the chime presets alike; the first 200 ms at least 6 dB under the loudest 50 ms.

Done:
- `BELLS["temple"]` has no 1.19 partial: hum 0.5, prime 1, quint 1.5, nominal 2, then 2.51, 2.67, 3.0 and 4.06.
- `bell()` takes the raga (`scale`, `sa`). `bell_partials()` holds every partial more than 30 cents from a note of
  the raga 30 dB under the prime (`OFF_RAGA_DB`), beyond the 24 dB the decision allows. Every bell in score.py is
  given the raga.
- Each bell's prime is a note of the raga:
  - the temple bell opens on Pa below Sa and answers on the final sam on Sa an octave lower (see below);
  - the chime opens and closes on Sa two octaves up;
  - the ghanti accent sits on Sa three octaves up, the chime accent two;
  - the manjira sits on the raga's note nearest its old 2650 Hz (`raga_hz()`);
  - the ghungroo's pings ring on the raga's notes between 4.2 and 7.8 kHz (±8 cents, as no two bells match), not
    anywhere in that band.
- Gains: the opening strike 0.2 and the final strike 0.18, for the temple bell and the chime alike.
- The drums' heads that ring at one pitch moved from fixed pitches to the raga's Sa or Pa nearest them: the dholak's
  treble head (420 Hz), the daf's dum and tek (68 and 330 Hz) and the mridangam's thom (95 Hz). The open strokes of
  the tabla's dayan and the mridangam's right head were already on Sa. A membrane's inharmonic overtones, gone within
  20–120 ms, are its colour and stay (open question 1).
- *Corrected in round 2.* This round did not tune every drum, as the bullet above once claimed. The tabla's bayan and
  the dholak's bass head still glided to fixed pitches (about 121, 136 and 148 Hz; 122 and 144 Hz), outside the raga
  in most keys, and the closed strokes sat sharp of Sa: 1.02 × Sa on the tabla (34 cents), 1.01 × Sa on the
  mridangam (17 cents). The bayan's 120 Hz, 42 cents flat of Dha, was the strongest partial in the second after the
  main film's final sam (56.95–57.95 s). Round 2 (R1) tunes all of them.
- The final strike moved from Pa to Sa. On Pa, the bell's hum and prime ring far longer than a string, so they were
  the strongest peaks of the last 3 s and buried the final Sa (F5's complaint about the end). On Sa, the final Sa is
  the strongest peak of the last 3 s on all ten presets.
- The opening has two guards. score.py's `open_quietly()` brings the first 1.5 s down along a raised cosine when the
  first 200 ms are less than 7.5 dB under the loudest 50 ms. The extra 1.5 dB is there because render.cjs's limiter
  takes up to a dB of margin off the loudest moments. render.cjs's `master()` measures the margin again after its
  limiter, and dips the opening by any shortfall under 6.5 dB. `checkFile()` stops the render if a delivered file
  has less than 6.0 dB.

Measured:
- The first second, strongest peaks (0.05–1.0 s, within 24 dB):
  - The review's score: 220 Hz (Pa) 0 dB, 440 Hz −1.9, 262 Hz −3.2, 110 Hz −5.6, 330 Hz −8.1, 552 Hz −8.6. The
    262 Hz peak is the tierce: C natural, outside Yaman. This is the 63.0 s score, rebuilt with the live engine.
  - The new pilot: 220 Hz (Pa) 0, 110 Hz (Pa) −3.9, 440 Hz (Pa) −8.1, 330 Hz (Re) −12.6, 552 Hz (Ni) −14.0,
    588 Hz (Sa) −14.7, 1762 Hz (Pa) −22.1. A 2055 Hz peak at −19.7 is the 7th harmonic of Sa (293.7 Hz). Every
    peak is in Yaman.
- The bell stems: every peak 10 dB proud and within 24 dB of the strongest (Welch average, 60 Hz–16 kHz) is in the
  raga, on every preset (table below, "Bell peaks").
  - The pilot's temple bell: 220, 110, 147, 73, 440, 294, 330, 552, 587 and 369 Hz (Pa, Pa, Sa, Sa, Pa, Sa, Re,
    Ni −7 cents, Sa, Ga −7 cents). Its ghanti: 2349 Hz (Sa).
  - The ghungroo is judged on forty strikes, since its hiss leaves chance peaks in two.
- The opening margin is 7.4–10.2 dB in the scores (table). The pilot's two encodes: 6.8 dB. film-frames gives the
  first 200 ms at −19.5 to −20.2 dB against a loudest 50 ms of −12.4.

### S2 (FV1): nothing stops dead

Asked: bell() rings out with a fade tail (temple about 8 s with 1.5 s, ghanti about 3.5 s with 0.8 s, manjira and
chime alike); check every fixed-length instrument and every boundary cut; on the master, in 10 ms windows, no fall
of more than 4 dB (full band and below 300 Hz) except in the last 50 ms.

Done:
- Bells: each kind has a buffer and a release, ending along a raised cosine (`release()`).

  | Bell | Buffer | Release |
  |---|---|---|
  | temple | 8 s | 1.5 s |
  | ghanti | 3.5 s | 0.8 s |
  | manjira | 2.6 s | 0.6 s |
  | chime | 5 s | 1.1 s |

  Each partial is a doublet, so the bell warbles as it dies.
- Every fixed-length sound now ends with a release:
  - strings, over the last quarter of the note (`_string()`);
  - the bansuri, with a breath tail;
  - the harmonium's reeds, with cosine attacks and releases;
  - the daf's jingles, over 0.1 s;
  - the ghungroo, over 0.25 s;
  - the fountain recedes after the music at 16 dB a second.
- The drums (`_membrane()`):
  - No mode dies faster than 2.2 dB in 10 ms (`MODE_MIN_DECAY`, 0.04 s).
  - The buffer runs until the slowest mode is 60 dB down (6.9 times its decay), then ends with a release over its
    last quarter. At 40 dB down, the old length, a muted bayan slap's release fell 10–13 dB in 10 ms on charukeshi.
- Boundary cuts:
  - The bass heads (the tabla's bayan, the dholak's bass): each stroke takes the membrane over from the last. The
    palm damps the old ring over 25 ms (3.5 dB per 10 ms), as a hand does, not at once (12 dB in 10 ms on a muted
    slap). Before, two rings at different pitches beat against each other: falls of 6–7 dB in 10 ms below 300 Hz.
  - The tuned heads: a stroke on a head still ringing joins the ring in phase. Its onset moves by under half a
    period: 1.7 ms on Sa4, under 7 ms on the daf's dum, inside the timing's own 4 ms spread. Struck against the ring,
    the two had cancelled: a 'tha' on a ringing 'nam' fell 6.5 dB in 10 ms below 300 Hz and stayed down.
  - Scene cuts: nothing is muted at a cut; the accent bells ring across it and end by their own releases.
  - The film's end: the final bell strike ends by its own release (S3); the final string note rings to the end and
    ends with its release; the 1.2 s closing fade is only a guard.
- The test, check_music.py `no_cut`, is described under S7.

Measured:
- The sweep finds no stop on any preset, full band or below 300 Hz (table).
  - Falls of more than 4 dB from one 10 ms window to the next still happen: 4–191 per preset in the full band (worst
    8.1 dB) and 10–1194 below 300 Hz (worst 21.7 dB).
  - Each is a sound starting (a pluck's thump falling back), two notes beating, or sounds meeting out of phase. The
    test sorts these from stops with the stems; S7 has the details.
- The live engine, same test, on the score FV1 measured: below 300 Hz it finds FV1's stop at 5.50 s, where the
  temple bell's buffer ends. The bells stem falls 49.1 dB in 10 ms; the master falls 11.1 dB. It also finds four drum
  stops of 4.0–4.9 dB (43.65, 46.44, 48.59 and 51.07 s; the drums stem). Nothing in the full band. So the test
  catches what FV1 heard.
- The pilot's two encodes, decoded: no stop. The stems explain 1 full-band and 4 low falls on the master as sounds
  meeting, and 1 and 9 on the WhatsApp copy.

### S3 (FV2): the ending rings out

Asked: no drone re-articulation after the final sam; rolls end by music_end; the last 3 s decay only; the last 2 s in
250 ms windows strictly falling; the last 100 ms at least 30 dB under the loudest 50 ms; the 1.2 s fade only a guard.

Done:
- The tanpura plucks only before the final sam.
- The harmonium's Sa and Pa are held on the bellows through the whole piece, never sounded again, and close over
  2.5 s after the music. The top voice's last note is held from its bar to the end in the same way. The celeste reeds
  close over the last bar. The bellows' breath dips only at bar lines inside the music.
- The final string note rings undamped to the end of the film (four times its usual sustain) and ends with its
  release.
- A santoor or qanun roll on the final note stops by music_end.
- The bansuri's final note breathes out by music_end.
- The final bell strike's buffer is cut to the time left in the film (`bell(..., length=duration − t_final)`). It now
  dies by its own 1.5 s release by the last frame.
  - The temple bell's 8 s outlasted every film, so the closing fade had been what ended it.
  - With the fade removed, the four temple-bell presets' last 100 ms sat only 25.4–27.8 dB under the loudest 50 ms;
    with the fix and still no fade, 57.9–60.1.
  - The buffer is drawn whole and then cut, so the rest of the score draws the same random numbers as before.
- The closing fade (1.2 s, squared) is unchanged, and its comment says it is a guard.

Measured:
- Every preset's last 2 s fall in every 250 ms window (yaman: −36.9, −37.6, −38.4, −41.1, −48.5, −58.9, −75.0,
  −111.2 dB). The last 100 ms is digital zero in every 16-bit score.
- From music_end to the end, no 250 ms window is louder than the one before on any preset.
- The final Sa is the strongest peak of the last 3 s on every preset, and every peak there is in the raga.
- Without the closing fade (a scratch copy of score.py with the fade line removed), every preset still passes the
  ring-out and decay tests. Its last 100 ms sits 51.6–86.6 dB under the loudest 50 ms (table, in brackets). So the
  fade is only a guard.
- The pilot:
  - The master, decoded, last 2 s: −32.8, −33.4, −34.4, −37.2, −44.6, −55.4, −71.7, −107.6 dB. The WhatsApp copy is
    the same to 0.1 dB.
  - film-frames: −32.7, −33.7, −35, −39.3, −48.3, −61.7, −85.2, −120 dB. The last 100 ms is at its floor (−120 dB),
    against a loudest 50 ms of −12.4, and `ends_quiet` is true.
  - From music_end (61.86 s), no 250 ms window rises.

### S4 (F9): the accent marks two cuts

Asked: the accent marks at most two cuts (into the open_card scene, and into the close); the others get the
percussion fill alone.

Done:
- score.py marks two cuts: the cut into the first card scene named by `open_card` (default wedding), and the cut into
  the close.
- The accent (ghanti, chime, manjira or ghungroo) and the run play there, on their own buses (`accents`, `runs`).
- beats.json `cues` lists the accent's kind, pitch and times, the run's instrument and times, and `marked_cuts`.

Measured:
- On all ten presets, the accent and run stems sound at the wedding and the close only (table).
- The pilot: the ghanti (2349 Hz, Sa) and the santoor run land at 37.11 s (wedding) and 56.91 s (close). The cuts
  at 7.42, 17.32, 27.22 and 47.01 s land on the tabla's fill alone.
- bilawal-chimes has no percussion, so its unmarked cuts land on the music alone (open question 3).

### S5 (FV5): whole frames

Asked: duration = ceil((music_len + TAIL) × 30)/30 in film.json and beats.json; render.cjs renders round(duration ×
fps) frames and pads or trims every audio track to that; ffprobe's video and audio within one frame + 25 ms of each
other and of film.json.

Done:
- score.py sets `duration = ceil((music_len + TAIL) × 30)/30` (to six decimals) and writes it to film.json and to
  beats.json, with `frames` and `fps`. music.wav and the beds are exactly frames × 1600 samples.
- render.cjs takes the film's length from film.json: `FILM_DUR = round(duration × 30)/30`. It warns if the picture's
  `DURATION` differs by half a frame or more. It renders that many frames.
- `master()` pads or trims every track to that many samples before the encode (apad, atrim): the master's, the
  WhatsApp copy's and each bed's two.
- Each file is muxed by stream copy, without `-shortest`.
- `checkFile()` stops the render if the picture, the sound and film.json differ by more than a frame + 25 ms.

Measured:
- On every preset, the wav is a whole number of frames, equal to film.json and beats.json (table, "Frames").
- The pilot: 1946 frames, and film.json and beats.json give 64.866667 s. ffprobe gives:
  - video 64.866667 s (1946 frames);
  - audio 64.866 s (3042 AAC frames; the mp4 edit list counts in milliseconds);
  - container 64.866667 s.

  film-check finds no problem, and film-frames reads the last frame (64.82 s).
- The beds, on the pilot: all four files have the picture's 64.866667 s and 64.866 s of sound.
- Every preset's encodes are within 0.7 ms of their frames.

### S6 (F11): −2 dBTP on every file

Asked: true peak ≤ −2.0 dBTP on every delivered file (master AAC 192k, WhatsApp AAC 128k, each bed's two files),
measured with ebur128=peak=true, at the brief's loudness (main −16, daf −17, quiet −20 LUFS, ±0.5 LU); find which
"other method" the review used and meet the limit by both; fix it in render.cjs and stop with an error if a file is
still over.

Which method:
- The review's −1.2 dBTP is film-check.cjs's own measure (ffmpeg `ebur128=peak=true`), on that round's 63.0 s score.
- film-check did not flag it because it then flagged only peaks above −1 dBTP (F11 says so; it flags above −2 now).
- The fixer's later −2.2 dBTP is the same measure on the next score (64.86 s).
- I rebuilt the 63.0 s score, mastered it as the old render.cjs did (two-pass loudnorm, TP −3) and encoded it at
  128k. Five methods give the same peak:

  | Method | Peak |
  |---|---|
  | ebur128 true peak | −1.2 |
  | loudnorm input_tp | −1.19 |
  | ebur128 sample peak | −1.2 |
  | astats | −1.19 |
  | a 4× oversampled peak in numpy | −1.18 |

  So there was no second method. The encoder's peak changes with the score.

Why:
- ffmpeg's AAC encoder replaces bands it judges noise-like with noise (perceptual noise substitution, on by default).
- On that master at 128k, it put samples up to 0.348 of full scale off the source, with 57 samples off by more than
  0.2. That made the peak −1.2 dBTP.
- With `-aac_pns 0` the same master encodes to −2.5 dBTP (−2.53, −2.5, −2.53 and −2.52 by the other four methods).
  The errors reach 0.203, with one sample over 0.2.
- A −3 dBTP master leaves too little headroom while PNS is on.
- The old loudnorm pass was also not a plain gain: when its true-peak target stops a linear gain, it falls back to
  riding the gain.

Done (render.cjs):
- `master(wav, lufs, ceil, nS, out)`:
  - a static gain to the target loudness;
  - `alimiter` run at 192 kHz, so it sees the peaks between samples, with its ceiling at `ceil`;
  - back to 48 kHz, padded or trimmed to the film's length, as 32-bit float;
  - the gain re-measured until the loudness is within 0.05 LU;
  - the opening dip (S1).
- `encodeSound()`:
  - encodes AAC with `-aac_pns 0` and measures it with ebur128;
  - while the true peak is over −2.1 dBTP, lowers the limiter's ceiling by the excess and encodes again;
  - throws if the encode is still over −2.0 dBTP, or more than 0.5 LU off.
- Each delivered file gets its own encode, muxed by stream copy: the WhatsApp copy no longer re-encodes the master's
  sound.
- `checkFile()` measures every delivered file again (true peak, loudness, opening, lengths) and stops the render on
  a failure.
- The beds take the same path (`makeBeds()`); `--beds-only` needs film.json's duration.

Measured:
- The pilot: film-check finds no problem on any of the six files. Each file measured five ways:

  | File | LUFS | ebur128 true peak | loudnorm input_tp | ebur128 sample peak | astats | numpy 4× |
  |---|---|---|---|---|---|---|
  | master, 192k | −16.0 | −2.8 | −2.81 | −2.8 | −2.83 | −2.80 |
  | WhatsApp copy, 128k | −16.0 | −2.3 | −2.31 | −2.3 | −2.31 | −2.30 |
  | daf, 192k | −17.1 | −3.5 | −3.48 | −3.8 | −3.78 | −3.47 |
  | daf, WhatsApp | −17.1 | −2.2 | −2.22 | −2.5 | −2.48 | −2.22 |
  | quiet, 192k | −20.1 | −5.1 | −5.13 | −5.1 | −5.13 | −5.13 |
  | quiet, WhatsApp | −20.0 | −4.9 | −4.88 | −4.9 | −4.95 | −4.88 |

  The test film has no beds. For one `render.cjs --beds-only` run I added `"beds": ["daf", "ambient"]` to its
  film.json; afterwards film.json was restored and the bed files removed. The beds' decoded sound passes the same
  tests as the score's:
  - the daf: opening 7.6 dB, no stop, digital silence over the last 2 s;
  - the fountain: last 2 s falling, ending at −130 dB.
- Every preset's encodes, from render.cjs's own `master()` and `encodeSound()` on the sweep's scores: 24 files.
  - The highest peak by any of the five methods is −2.09 dBTP: yaman-sitar's 128k, after one retry with the limiter
    at −3.5. kafi-dholak's 128k also took one retry, at −3.45.
  - Loudness is within 0.1 LU of the target.
  - Opening margins are 6.5–10.2 dB on the scores and 7.3–7.5 on the daf bed.
  - Lengths are within 0.7 ms.

  | Preset | Track | 192k: LUFS, dBTP (highest of five methods), opening margin | 128k: same |
  |---|---|---|---|
  | bhupali-santoor | score | −16.0, −2.8 (−2.80), 7.6 | −16.0, −2.7 (−2.70), 7.5 |
  | bilawal-chimes | score | −16.0, −3.6 (−3.60), 7.5 | −16.0, −3.7 (−3.70), 7.6 |
  | charukeshi-santoor | score | −16.0, −2.9 (−2.90), 8.1 | −16.0, −2.8 (−2.80), 8.0 |
  | hamsadhwani-veena | score | −16.0, −2.8 (−2.80), 7.4 | −16.0, −2.9 (−2.88), 7.4 |
  | hijaz-qanun | ambient bed | −20.1, −5.9 (−5.90), 46.2 | −20.0, −5.7 (−5.67), 46.3 |
  | hijaz-qanun | daf bed | −17.0, −3.2 (−3.20), 7.5 | −17.0, −3.0 (−3.00), 7.3 |
  | hijaz-qanun | score | −16.0, −3.1 (−3.05), 10.2 | −16.0, −3.2 (−3.18), 10.2 |
  | kafi-dholak | score | −16.0, −2.9 (−2.90), 10.2 | −16.1, −2.8 (−2.76), 10.1 |
  | khamaj-bansuri | score | −16.0, −3.0 (−3.00), 7.7 | −16.0, −3.0 (−3.00), 7.6 |
  | mohanam-veena | score | −16.1, −3.0 (−3.00), 7.5 | −16.1, −3.1 (−3.10), 7.5 |
  | pahadi-bansuri | score | −16.0, −3.6 (−3.55), 7.4 | −16.0, −3.4 (−3.38), 7.6 |
  | yaman-sitar | score | −16.0, −2.2 (−2.20), 6.6 | −16.1, −2.1 (−2.09), 6.5 |

### S7: check_music.py

Asked: a uv script (numpy and scipy only) with an out-dir argument; the ten presets on the timeline open 2, haldi 4,
wedding 4, reception 3, close 2 (open_card wedding); it runs score.py (and the daf and ambient beds for hijaz-qanun),
measures S1–S4 and prints JSON with pass and fail.

Done: `films-next/_music/check_music.py`. For each preset it writes a small film folder, runs score.py with
`--stems` (and both beds for hijaz-qanun), and measures every wav:

| Test | Decision | What it measures |
|---|---|---|
| opening | S1 | the first 200 ms (each 50 ms window) at least 6 dB under the loudest 50 ms, at 48 kHz and as film-frames measures it (mono, 8 kHz) |
| raga_open | S1 | the first second's strongest peaks in the raga, or harmonics of a stronger peak that is |
| raga_end | S1 | the same over the last 3 s, with the final Sa within 10 dB of the strongest peak |
| bell_partials | S1 | the bell and accent stems: every peak within 24 dB of the strongest, in the raga, with no harmonic excuse |
| no_cut | S2 | stops dead, as described below |
| ring_out | S3 | the last 2 s falling in 250 ms windows; the last 100 ms 30 dB under the loudest 50 ms; the same as film-frames samples it |
| decay | S3 | no 250 ms window after music_end louder than the one before (0.5 dB grace) |
| accents | S4 | which cuts carry the accent and the run (their stems, and a rise in the accent's band on the mix) |
| length | S5 | whole frames, equal to film.json and beats.json |

It prints each test's numbers and pass, a summary per preset and an overall pass. Options: `--preset a,b`,
`--tonic`, `--seed`, `--keep` (to keep the wavs).

The S2 test as built:
- It works in 10 ms windows, at two offsets 5 ms apart, on each channel and the mono sum, for the full band and
  below 300 Hz. It skips the last 50 ms, and any window more than 40 dB under the band's loudest.
- Read literally, "no fall of more than 4 dB" fails every film ever made: two notes a fourth apart beat slower than
  10 ms, a pluck's thump falls back as it came, and a reverb's 10 ms level flutters by 5 dB.
- So a stop is a fall of more than 4 dB after the level held for 30 ms, which does not come back within 4 dB in the
  next 50 ms. That is what FV1 heard: a bell held, fell and stayed down.
- Each stop is then checked against the stems: each bus at its dry gain, the drums by head, and the room.
  - If no instrument stem stops at that moment, and the stems' sum falls with the mix (within 2 dB), it is sounds
    meeting out of phase. It is reported as interference and does not fail.
  - The room never counts as stopping: a reverb cannot stop.
- Every literal fall is still counted and reported.

Measured: `uv run --quiet design/invitations-2026/films-next/_music/check_music.py <scratch>/sweep-dev` passes on
all ten presets. The run takes about 3.5 minutes.

| Preset | Opening margin, dB | Bell peaks (outside the raga) | Stops, full and <300 Hz (sounds meeting) | Last 2 s, first and last 250 ms, dB | Last 100 ms under the loudest 50 ms, dB (without the closing fade) | Accent and run at | Frames |
|---|---|---|---|---|---|---|---|
| yaman-sitar | 7.6 | bells 10 (0), accent 1 (0) | 0, 0 (3, 30) | −36.9, −111.2 | zero (60.1) | wedding, close (ghanti) | 1376 |
| bhupali-santoor | 7.5 | bells 9 (0), accent 1 (0) | 0, 0 (0, 0) | −37.0, −109.9 | zero (59.3) | wedding, close (ghanti) | 1440 |
| khamaj-bansuri | 7.5 | bells 1 (0), accent 1 (0) | 0, 0 (1, 0) | −50.0, zero | zero (86.6) | wedding, close (ghanti) | 1590 |
| kafi-dholak | 10.2 | bells 2 (0), accent 5 (0) | 0, 0 (0, 0) | −27.2, −102.9 | zero (54.0) | wedding, close (ghungroo) | 1129 |
| hijaz-qanun | 10.2 | no bell | 0, 0 (0, 0) | −28.8, −102.6 | zero (54.0) | wedding, close (run only) | 1376 |
| hijaz-qanun, daf bed | 7.5 | | 0, 0 (1, 5) | zero, zero | zero | | the score's |
| hijaz-qanun, ambient bed | 45.9 | | 70, 55 (0, 0), not judged | −47.0, −126.3 | zero | | the score's |
| mohanam-veena | 7.5 | bells 9 (0), accent 1 (0) | 0, 0 (0, 9) | −35.4, −106.7 | zero (58.0) | wedding, close (manjira) | 1318 |
| hamsadhwani-veena | 7.5 | bells 10 (0), accent 1 (0) | 0, 0 (0, 1) | −36.2, −109.4 | zero (57.9) | wedding, close (manjira) | 1264 |
| pahadi-bansuri | 7.4 | bells 1 (0), accent 6 (0) | 0, 0 (0, 0) | −45.4, zero | zero (77.1) | wedding, close (ghungroo) | 1512 |
| charukeshi-santoor | 8.8 | bells 1 (0), accent 1 (0) | 0, 0 (2, 41) | −45.9, zero | zero (73.7) | wedding, close (ghanti) | 1475 |
| bilawal-chimes | 7.5 | bells 1 (0), accent 1 (0) | 0, 0 (0, 0) | −24.9, −100.3 | zero (51.6) | wedding, close (chime) | 1590 |

"zero" means digital silence in the 16-bit score: the ring has died below its last bit. Bell peaks are counted per
stem, as peaks within 24 dB (outside the raga in brackets). "Sounds meeting" counts the falls the stems explain.

### Declined: S2's 10 ms test on the ambient bed

The ambient bed is hijaz-qanun's "-quiet" version: a courtyard fountain over room tone, with no music. It has 70 such
"stops" in the full band (worst 7.6 dB) and 55 below 300 Hz (worst 9.5 dB). Nothing in it can stop, and the test
fails it anyway:
- **Below 300 Hz.** Stationary noise with the bed's own spectrum, with no droplets and no events, makes such stops:
  7, 10 and 12 in three seeds (worst 6.9–10.5 dB). A 10 ms window of low-passed noise has too few cycles for a
  steady level.
- **Full band.** The stops are the droplets' own decay. A bubble's damping is d = 0.043 f + 0.0014 f^1.5 (f in Hz),
  so a 1 kHz bubble falls 7.6 dB in 10 ms and a 600 Hz one 4.0 dB. Halving and quartering the damping takes the stops
  from 38 to 13 and 5 in a 32 s stretch of the fountain. That shows the stops are the drops, but slower drops sound
  like plucked strings.
- Stationary noise alone has 0, 4 and 3 full-band stops (worst 6.2 dB or less).

So the sweep reports the bed's numbers and does not judge them (`pass: null`, with the reason). Everything else is
judged: the bed's opening, ring-out, decay and length, and the daf bed's stops, which number none.

### Also changed

- score.py `--stems` writes each bus at its gain in the dry mix, the drums by head and the room, as 32-bit float.
  They sum to the mix as it enters the master chain. check_music.py reads them.
- The daf bed's first bar and the alaap's first bar are softer (vel 0.3 and 0.5), for the opening margin.
- The fountain's bed recedes after music_end at 16 dB a second and still ends with its 1.2 s fade.

### Tests

- The sweep: `uv run --quiet design/invitations-2026/films-next/_music/check_music.py
  /tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/engine/sweep-dev`, on
  the final code. It passes all ten presets.
- The pilot: score.py, then `nice -n 15 node films-next/render.cjs films-next/01-rajwada-dusk-sound` on the final
  code, then film-check.cjs and film-frames.cjs. The sweep's tests were also run on the two decoded encodes.
- The beds on the pilot: one `render.cjs --beds-only` run with `"beds": ["daf", "ambient"]` added to its film.json
  for that run alone, then film-check.cjs, the five peak methods and the sweep's tests on the four bed files. The
  film.json was restored and the bed files removed afterwards.
- The encodes of every preset and of both beds, from render.cjs's own `master()` and `encodeSound()` (loaded from the
  file), each measured five ways.
- The live engine's score of the same film, with stems, under the new S2 test, to check that it catches FV1.
- The review's 63.0 s score, rebuilt, encoded with and without PNS, measured five ways.
- Without the closing fade (scratch copies of score.py), all ten presets.
- Scratch, which may be cleared, is in
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/engine/`:
  - sweep-dev.json, the sweep;
  - pilot-film-check.json, pilot-film-frames.json and pilot-tests.out, the pilot;
  - enc-all.out, the encodes;
  - tools/tp-methods.sh, the five peak methods;
  - audio/harness.cjs, render.cjs's sound functions on any wav;
  - exp/nofade*, the guard check.

### Left for others

- The live `films/` keeps the old sound until films-next replaces it: loudnorm at TP −3, PNS on, `-shortest`, lengths
  to the millisecond. Films already rendered from it should be rendered again after the swap. Their WhatsApp copies
  can peak over −2 dBTP (−1.2 on the review's score), and their sound can run past the last frame.
- Brief 6.1's sentence on the audio is in this round's doc_updates.

### Open questions for the art director

1. "Every bell or struck instrument": the partial rule is applied to the bells, the manjira, the chime and the
   ghungroo, which ring for seconds. *Corrected in round 2:* in this round the bayan, the dholak's bass head and the
   closed strokes were not tuned (S1 above); since round 2 every drum head's pitch is the raga's Sa or Pa, and the
   sweep checks it. The drums' inharmonic overtones are left as their colour when they die within 120 ms; one still
   ringing after that must be in the raga or sit 24 dB under the prime (round 2, R2). String harmonics are harmonics.
   Is that the scope you meant, and do you accept the 120 ms rule?
2. The temple bell answers the final sam on Sa an octave below (it opened on Pa), so the final Sa leads the last
   3 s. Confirm the change.
3. bilawal-chimes has no percussion, so its four unmarked cuts land on the music alone. Should it get a soft fill (a
   single chime, or the qanun's run without the accent)?
4. The drums' phase snapping moves a stroke by up to half a period of its head (under 7 ms on the daf's dum), and the
   palm damps the bass head over 25 ms. Both are inside the timing's spread and sound natural to me. A listening check
   is welcome.
5. The mridangam's thom ignores velocity: every thom is the same loudness. This predates this round, and I left it.
6. The opening is guarded twice, in score.py (7.5 dB on the score) and in render.cjs (6.5 dB after the limiter).
   Keep both, or keep only the render's? *Round 2:* the arrangement now opens at least 7.5 dB under on its own (R3),
   so score.py's guard does nothing on the sweep's films; it stays as a safety.
7. kafi's manjira has a 2.09 partial at komal Ga −24 cents. That is inside the ±30 cents counted as in the raga, but close
   to the edge. Tighten the tolerance? *Round 2:* tightened to 20 cents for the bells (R5).

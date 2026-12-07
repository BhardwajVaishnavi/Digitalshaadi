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
  given the raga. *Round 2:* more than 20 cents (R5).
- Each bell's prime is a note of the raga:
  - the temple bell opens on Pa below Sa and answers on the final sam on Sa an octave lower (see below);
  - the chime opens and closes on Sa two octaves up;
  - the ghanti accent sits on Sa three octaves up, the chime accent two;
  - the manjira sits on the raga's note nearest its old 2650 Hz (`raga_hz()`);
  - the ghungroo's pings ring on the raga's notes between 4.2 and 7.8 kHz (±8 cents, as no two bells match), not
    anywhere in that band.
- Gains: the opening strike 0.2 and the final strike 0.18, for the temple bell and the chime alike. *Round 2:* the
  opening strike is 0.15, and the lead enters 0.25 s after it (R3).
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
- The daf bed's first bar and the alaap's first bar are softer (vel 0.3 and 0.5), for the opening margin. *Round 2:*
  the daf's is 0.2 (R3).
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

## Round 2 (7 December 2026)

The verifier (`engine-verify-sound.md`) failed one part of S1, the bass drums, and asked five things: R1 (must), R2
(should), R3, R4 and R5 (could). All five are done. R4 asked for a decline to be written down, S2's literal 10 ms
test, with its counts, for the art director to sign off. The sweep now runs in two keys, and the second key and the
films' own keys found seven more problems that D had hidden, six in the sound and one in the test. They are fixed too
("What the other keys found").

Unless a line says otherwise, numbers come from the sweep on the final code: D and G, seed 1, round 1's timeline. "The
main film" is the verifier's `01-rajwada-dusk` (yaman-sitar in D, 24 bars, final sam 56.907 s), scored again on the
final code. "The pilot" is `01-rajwada-dusk-sound`, rendered once in full on the final code.

Changed this round:
- `films-next/_music/instruments.py`: the bayan's glide ends, its slap and its octave mode; the dholak's bass head
  (`sa`); the closed strokes on Sa; the bells' tolerance (20 cents); the final bell strike's buffer; the bansuri's
  release and its final note; `roll_period()`.
- `films-next/_music/score.py`: the opening's constants (`OPEN_BELL_GAIN`, `LEAD_AFTER_BELL`, `DAF_FIRST_VEL`); the
  santoor's and the qanun's rolls in phase with the string (`ROLL_GAIN`); Sa passed to the dholak; each drum part's
  stroke times in `stem_drums.json` (with `--stems`).
- `films-next/_music/check_music.py`: `raga_sam`, `drum_partials`, two keys and `--pairs`, the margin before the
  guard, the glide rule in `no_cut`, the bells' 20 cents.
- `films-next/render.cjs`: not changed this round.

### R1 (must): every drum head on the raga

Asked: end the bayan's glides on the raga (`f_end = raga_hz(78 × (1 + g), sa)`, `f0 = f_end / (1 + g)`); the same for
the dholak's bass head, from 72 Hz, with Sa passed to `dholak()`; the closed dayan strokes on Sa; correct S1's
paragraph and open question 1. Done when `t_raga`, with the final Sa leading, passes on [final sam + 0.05 s, + 3 s] on
all ten presets in D and on yaman E, khamaj G, charukeshi B♭, kafi C and pahadi B♭, and every drum stem's strongest
partial is in the raga.

Done:
- The bayan's glides ('ge' 0.55, 'dhi' and 'dhin' 0.75, 'ghe' 0.9) end on the raga's Sa or Pa nearest where they
  ended untuned (121, 136.5 and 148 Hz), and start that far below it. Its slap ('ka', 'ke') sits on the Sa or Pa
  nearest 105 Hz.
- The dholak's bass head ends its glides on the Sa or Pa nearest 122 and 144 Hz. score.py passes it Sa.
- The closed strokes are on Sa: the tabla's ti, te, ra and ki (they were at 1.02 × Sa, 34 cents sharp) and the
  mridangam's (1.01 × Sa, 17 cents).
- Two more, which the ring test (R2) asked for:
  - The bayan's glide settles with a 0.07 s time constant, as the dholak's does (it was 0.1). At 0.1 its ring still
    sat 50 cents under its note 120 ms after the stroke: the ring's pitch was the glide's, not the raga's.
  - Its octave mode dies in 0.08 s (it was 0.12). That mode rings while the glide settles, 33–48 cents flat of the
    octave; at 0.12 it still sounded 23 dB under the prime 120 ms after the stroke.
- S1's paragraph and open question 1 carry the correction ("*Corrected in round 2*").

Measured:
- `raga_sam` passes on all twenty runs (ten presets in D and in G), on the five pairs asked for and on ten more pairs
  (tables below). On every run the strongest peak of the 3 s from the final sam is Sa, and every peak is in the raga.
- Every drum stem's prime is the raga's Sa or Pa, on every run ("Drum primes"). No ring after 120 ms has a partial
  outside the raga within 24 dB of its prime.
- The main film, from its final sam:
  - 56.95–57.95 s on the decoded 192k file, strongest peaks: round 1, 120 Hz (Dha −42 cents) 0 dB (the verifier's
    measure); now, by the verifier's script, 110 Hz (Pa) 0, 294 Hz (Sa) −1.9, 587 Hz (Sa) −3.3, 147 Hz (Sa) −5.2,
    880 Hz (Pa) −6.1.
  - `raga_sam`: round 1 failed on 121 Hz (Dha −37 cents, −10.2 dB); now it passes, led by 147 Hz (Sa) 0, 294 Hz (Sa)
    −3.6 and 73 Hz (Sa) −3.7.
- The pilot's final sam: 147 Hz (Sa) 0, 73 (Sa) −3.7, 587 (Sa) −4.8, 881 (Pa) −7.4, 294 (Sa) −9.0, 110 (Pa) −9.3,
  1173 (Sa) −11.3, 220 (Pa) −12.3, 368 (Ga −7 cents) −21.3, 1760 (Pa) −23.8. Its bayan's prime is 110 Hz (Pa), its
  dayan's 294 Hz (Sa).
- The strokes' overtones outside the raga, all gone by 120 ms, are listed and not judged (`attack_outside`):
  - the dayan's 2.3 mode, 42 cents sharp of Re (675 Hz in D), 21–23 dB under its prime, and its 3.7 mode, 35 cents
    flat of Ni, 23.6–23.8 dB under;
  - the dholak's treble head: its modes at 1.58 and 2.13 times its prime, 8.8–9.0 and 15.0–15.2 dB under it, fall
    outside the raga in kafi and in pahadi (in kafi in G, 619 Hz on komal Dha −8 cents and 834 Hz on komal Re +7
    cents);
  - the daf's tek, on Pa in G: 467 Hz (komal Ga +3 cents) 3.9 dB under its prime, and 675 Hz 6.3 dB under (in D
    too); its dum in G, 117 Hz (komal Ga +5 cents), 16.4 dB under.

  Open question 8 asks whether they may stay.

### R2 (should): check_music.py

Asked: a test of the final sam; a test of each drum stem (its prime in the raga; overtones 24 dB under the prime
unless they die within about 120 ms, if the art director accepts that rule); the sweep in a second key (G or B♭); the
opening margin before `open_quietly()` reported beside the one after it.

Done:
- `raga_sam`: `t_raga` on [final sam + 0.05 s, + 3 s], with Sa within 10 dB of the strongest peak; on the daf bed too.
- `drum_partials`, on each drum head's stem. With `--stems`, score.py writes each head apart and each part's stroke
  times (`stem_drums.json`).
  - The spectrum is the sum of the strokes' own spectra, each stroke up to the next on its head. A plain average of
    the stem shows the rhythm too: strokes struck in phase beat with it, which puts sidebands beside the pitch (11 Hz
    from a fill at 5.6 strokes a second, 20 dB down on the dayan).
  - The prime, the strongest partial of the strokes whole, must be in the raga (within 30 cents).
  - The ring, the strokes without their first 120 ms (`RING_AFTER`), may have no partial outside the raga within
    24 dB of the prime.
  - The overtones outside the raga in the whole strokes are listed (`attack_outside`). A stem without a partial (the
    daf's jingles) passes.
- Two keys: D and G by default (`--tonic`), each run in `<out>/<key>/<preset>/`. `--pairs yaman-sitar:E,...` runs the
  given pairs instead.
- The opening: score.py prints the margin before its guard and the guard's dip. The sweep reports both beside the
  margin after (`margin_unguarded_db`, `guard_db`), and fails a run whose arrangement opens less than 7.5 dB under its
  loudest 50 ms (`OPEN_UNGUARDED`, R3).
- `no_cut`, below 300 Hz: a stem whose note glides up out of the band is not stopping ("pahadi in A", below).
- The sweep takes 6.75 minutes in two keys.

### R3 (could): the openings without the guard

Asked: bilawal-chimes opened 3.41 dB under its loudest before the guard; lower the opening chime (0.2 to about 0.12),
or start the qanun after it, so the arrangement opens 7.5 dB under on its own; pahadi (5.86) and the daf bed (5.84)
relied on the guard too; keep `open_quietly()` as a safety only.

Done:
- Where a bell opens the film, the alaap's first note enters 0.25 s after the strike (`LEAD_AFTER_BELL`), not with it.
- The opening strike is 0.15 (`OPEN_BELL_GAIN`; it was 0.2), the temple bell and the chime alike. The final strike
  stays at 0.18.
- The daf bed's first bar is at 0.2 (`DAF_FIRST_VEL`; it was 0.3).
- `open_quietly()` is unchanged and stays as a safety. It does nothing on any run of the sweep (0 dB).

Measured, the margin before the guard in D / G, dB. "Round 1" is the opening with round 1's constants (the bell at
0.2, the lead entering with it, the daf's first bar at 0.3), measured this round before the change.

| Preset | Round 1 | Final |
|---|---|---|
| bilawal-chimes | 3.41 / 6.26 | 9.85 / 9.61 |
| pahadi-bansuri | 5.81 / 6.64 | 12.47 / 12.50 |
| hamsadhwani-veena | 6.29 / 4.68 | 10.45 / 9.56 |
| mohanam-veena | 6.33 / 4.98 | 10.61 / 9.92 |
| bhupali-santoor | 6.84 / 6.39 | 11.25 / 10.87 |
| khamaj-bansuri | 7.33 / 7.80 | 12.77 / 12.81 |
| yaman-sitar | 7.45 / 6.41 | 11.56 / 10.06 |
| charukeshi-santoor | 8.92 / 8.68 | 12.94 / 13.00 |
| kafi-dholak | not run | 9.93 / 8.88 |
| hijaz-qanun | 10.34 / not run | 10.34 / 9.01 |
| hijaz-qanun, daf bed | 5.84 / not run | 9.24 / 9.24 |
| the pilot (yaman-sitar in D) | 6.88 | 10.98 |

Why 0.15, and the wait:
- With the lead entering with the bell, the lead's first note filled the opening. A softer bell and a softer first
  bar together (0.13 and 0.35) still left bilawal in D at 6.88 dB.
- With the lead waiting 0.25 s, the bell is alone in the first 200 ms, and the margin moves with its gain. At 0.2, four
  runs stayed under 7.5 dB (bilawal 7.48 / 7.13, hamsadhwani in G 7.06, mohanam in G 7.42). At 0.12, the runs with a
  bell opened 11.5–15.0 dB under.
- At 0.15, every run opens 8.9–13.0 dB under, more than a dB clear of 7.5. The lowest are kafi in G (8.88) and hijaz
  in G (9.01), which open without a bell; of the runs with one, hamsadhwani in G (9.56). The strike is 2.5 dB softer
  than in round 1; 0.12 would have made it 4.4 dB softer.

On the delivered files: the pilot's two encodes open 10.1 and 10.2 dB under their loudest 50 ms (round 1: 6.8).
film-frames reads the first 200 ms at −23.1 to −22.5 dB against a loudest 50 ms of −12.6. The main film opens 11.93 dB
under before the guard.

### R4 (could): declined, S2's literal 10 ms test

Asked: write down the decline, with the main film's counts (47 literal falls in the full band and 202 below 300 Hz;
the worst 5.68 dB at 57.455 s and 12.03 dB at 57.645 s), the live engine's 295 and 738, and the reproduction of FV1
at 5.50 s, so that the art director signs off the changed test; measure the falls at 57.4–57.7 s again after R1.

S2 asked that on the master, in 10 ms windows, no level fall more than 4 dB from one window to the next, in the full
band or below 300 Hz, except in the last 50 ms. I decline that test. S2 is measured by the stop test instead (S7): a
fall of more than 4 dB after the level held for 30 ms, not back within 4 dB in the next 50 ms, and made by an
instrument's stem.

Why:
- The literal test fails sound in which nothing stops:
  - two notes a fifth apart below 300 Hz (Sa and Pa in D, 73 and 110 Hz) add to a wave that repeats every 27 ms, so
    its 10 ms level rises and falls by more than 4 dB;
  - a pluck's thump falls back as it came;
  - a reverb's or a noise's 10 ms level flutters by 5 dB (the ambient bed, round 1).

  Most of the counts below are these.
- The stop test finds what FV1 heard. On the live engine's `01-rajwada-dusk`, below 300 Hz, it finds the temple
  bell's buffer ending at 5.50 s: the master falls 11.1 dB in 10 ms, the bells stem 49.1 dB. The verifier's literal count holds the
  same fall (11.24 dB at 5.505 s, mono), among 738.

Counts by the verifier's method: L, R and mono; two phases 5 ms apart; windows within 40 dB of the band's loudest; the
last 50 ms left out. A "stop shape" is a fall that held for 30 ms and did not come back within 4 dB in 50 ms.

| File | Full band: falls (stop shapes); worst | Below 300 Hz: falls (stop shapes); worst |
|---|---|---|
| Live engine, `01-rajwada-dusk`, 192k | 295 (5) | 738 (53); FV1 11.24 dB at 5.505 s |
| Main film, round 1, 192k | 47 (0); 5.68 dB at 57.455 s | 202 (28); 12.03 dB at 57.645 s |
| Main film, round 2, 24-bar score (not the film that ships), 192k | 11 (0); 4.57 dB at 47.33 s | 104 (1); 7.23 dB at 57.73 s |
| Main film, round 2, 24-bar score (not the film that ships), 128k | 10 (0); 4.73 dB at 47.33 s | 97 (2); 6.85 dB at 57.73 s |
| **Main film as it ships** (25 bars), round 2, 192k | 43 (0); 5.45 dB at 59.945 s | 213 (13); 13.35 dB at 60.11 s |
| **Main film as it ships** (25 bars), round 2, 128k | 39 (0); 5.47 dB at 60.19 s | 225 (10); 13.46 dB at 60.11 s |
| Pilot, round 1, 192k / 128k | 31 (1) / 29 (1) | 169 (4) / 166 (9) |
| Pilot, round 2, 192k / 128k | 12 (0) / 11 (0); 4.38 / 4.39 dB at 46.615 s | 147 (11) / 153 (11); 9.94 / 9.62 dB at 51.295 s |

The main film's round-1 file is its score as the verifier rebuilt it (byte-identical to the delivered one), encoded
by render.cjs's own `encodeSound()`; it gives the verifier's counts exactly. Its round-2 "24-bar score" rows are a
24-bar score on round 2's final code, encoded the same way. The pilot's round-1 counts and the live engine's are the
verifier's own measurements (its `enc_tests.py`).

*Corrected in round 3 (V2):* the 24-bar rows are not the film that ships. `films-next/01-rajwada-dusk` has 25 bars
(final sam at 59.381 s); its sound was scored at 03:38 and encoded at 03:40 on round 2's final code. Its own files,
measured by the verifier (and again in round 3, the same counts), are the "as it ships" rows. The stop test is signed
off on them:

- In the full band it has no stop shape; the worst fall is 5.45 dB at 59.945 s (5.47 at 60.19 s at 128k).
- Below 300 Hz its 13 stop shapes (10 at 128k) all lie at 46.225–46.795 s, 22.9–34.4 dB under the band's loudest,
  the worst 7.16 dB at 46.775 s. The stop test calls every one of them sounds meeting: no stem stops at any of them,
  and the stems' sum falls with the mix (at 46.775 s the lead falls 4.6 dB, the room 2.4, the dayan 2.1, the stems'
  sum 7.1). They are deep: the band goes 17.03 dB under its level at 46.475 s and stays 6 dB or more under for
  70 ms (14.86 dB and 80 ms at 46.77 s, 12.67 dB and 60 ms at 46.625 s), the kind of meeting SQ10 asked to remove.
  On round 3's code the same timeline has none (round 3, SQ10).
- Its worst fall below 300 Hz is 13.35 dB at 60.11 s (13.46 dB at 128k), 0.73 s after the final sam: the 27 ms wave
  of the drone's Sa and Pa (73 and 110 Hz) under the final notes, falling and coming back. It is not a stop shape.

- At 0.45–0.85 s after the main film's final sam (57.36–57.76 s), where the verifier's worst sat: in the full band,
  13 falls become 0. Below 300 Hz, 37 become 24, the worst 12.03 dB becomes 7.23 (in the 24-bar score; in the film
  that ships the worst is 13.35 dB, the drone's wave above), and none is a stop shape. In round
  1 the bayan's last ring, at 121 Hz (Dha −40 cents), was the strongest low partial there, 26 Hz from the bell's Sa
  (147 Hz), and the two roughened the sum. On Pa (110 Hz) it joins the drone's Sa and Pa, and what is left is their
  27 ms wave.
- The main film's low stop shapes go from 28 to 1 in the 24-bar score (to 13 and 10 in the film that ships, above).
  The verifier traced the 28 to the closed strokes at 1.02 × Sa beating with the ringing Sa. The one left (51.22 s,
  4.65 dB, 28 dB under the band's loudest) is sounds meeting, by the stems.
- The pilot's low stop shapes go the other way, from 4 and 9 to 11 and 11: at 16.73 s and 26.77–26.96 s (and 11.65
  s on the WhatsApp copy), falls of 4.0–6.1 dB, 22–29 dB under the band's loudest. The score has the same 11. Each is
  the dayan's Sa, now in tune, ringing down through a held Sa in opposite phase (the sitar's at 16.73 s, the drone's
  at 26.8 s): one dip, where a stroke 34 cents sharp beat. No stem falls more than 2.3 dB at any of them, the stems'
  sum falls with the mix, and nothing falls 4 dB in the full band there. Open question 10 asks about them.

### R5 (could): bell partials within 20 cents

Asked: hold every bell partial more than 20 cents from a note of the raga at `OFF_RAGA_DB` (kafi's manjira 2.09 at
komal Ga −24 cents, the temple bell's 4.06 at +26).

Done: `BELL_TOL_CENTS = 20` in instruments.py (it was 30). `bell_partials()` holds every partial further than that
from a note of the raga 30 dB under the prime. check_music.py's bell test uses the same tolerance.

Measured, the partials now held, which sat 21–30 cents off (all seven film keys checked):

| Bell | Partial | Off by | dB under the prime | Where |
|---|---|---|---|---|
| temple, open and close | 4.06 | +26 cents (of Pa, of Sa) | 20.0 | yaman, bhupali, mohanam, hamsadhwani: every key |
| ghanti accent | 6.63 | −25 cents (of Dha) | 16.5 | yaman, bhupali, khamaj: every key |
| manjira | 2.09 | −24 cents | 9.1 | kafi in D (komal Ga) and G (komal Ni); hamsadhwani's accent in G and F (Sa) |
| manjira | 3.51 | −26 cents | 18.4 | kafi: every key; mohanam's accent in D, G and C; hamsadhwani's in D and C |

The sweep's bell test finds no peak outside the raga on any run.

### What the other keys found

D alone had hidden these. Each is fixed, and each fix is in the final sweep.

- **The bansuri's release** (bilawal in G, 26.7 s: 7.8 dB in 10 ms). Each note's release followed its own slur, the
  one from the note before. A note slurred into and followed by a breath ended at once, and a note followed by a slur
  dipped 9 dB into it. The release now follows whether the next note is slurred from this one. The live engine has
  the same fault.
- **The bansuri's final Sa** (in G). Its vibrato, 14 cents at 5.1 Hz, put sidebands 15 Hz either side of Sa5 (784 Hz;
  34 cents off) 23 dB under it: a note outside the raga at the final sam. The film's final note is now held nearly
  straight (7 cents), as a player holds the closing Sa.
- **The chime's final strike** (khamaj, pahadi and charukeshi in G). Its 5 s buffer stopped 1.3 s before the film's
  end. Its reverb's tail crossed its dry release, and the ring-out rose 0.5 dB in its last 2 s. `bell(..., length=)`
  now sets the buffer: the final strike rings to the last frame and dies by its own release there. Its random numbers
  are drawn as before.
- **The bayan's slap** (in G, on Sa at 98 Hz). Dying with a 0.04 s time constant, with its noise's flutter, it fell
  4.25 dB in 10 ms below 300 Hz: a stop. It now dies with 0.05 s.
- **The bayan's glide and octave mode** (the ring test, every key): see R1.
- **The santoor's and the qanun's rolls** (bhupali in E: `raga_open` failed on 672 Hz, Sa + 33 cents).
  - A roll was struck on the beat grid: four strokes to a matra on the santoor (16 a second in dadra at 80 bpm),
    three on the qanun. Struck so, it repeats at that rate, and a sound that repeats 16 times a second has lines only
    at multiples of 16 Hz. The rolled note sounded at the multiple nearest its pitch, up to half the rate off (Sa4 in
    D: 288 Hz for 294, 34 cents flat), with the next multiples beside it.
  - Now each stroke lands a whole number of the string's periods after the roll's first (`roll_period()`), at most
    half a period off the grid (3.4 ms at 147 Hz). The roll repeats with the string, and the note sounds at its own
    pitch.
  - A Karplus–Strong loop sounds 0.5 − damp_hi samples longer than its nominal period (0.1 sample here: 2.4 cents
    flat at 660 Hz). `roll_period()` uses the loop's period. It matches the measured pitch to 0.09 cents or better
    (six notes, 147–1760 Hz).
  - Strokes in phase build up, so a locked roll is louder. `ROLL_GAIN` (0.7 on the santoor) brings a rolled note to
    where strokes at random phases put it. On the grid the same notes sat 4.7 dB under that to 4.6 dB over it, by
    note and key. The qanun's slower roll builds up less and keeps 1.0.

  Single rolls, 3 s, the three strongest lines within a semitone and a half of the note (dB under the strongest):

  | Roll | On the grid | Locked | Level, locked (at `ROLL_GAIN`), against the grid |
  |---|---|---|---|
  | santoor, Sa5 in E, 16 a second | 656 Hz −9 c; 672 Hz +33 c, −16.1; 640 Hz −51 c, −18.3 | 658 Hz −2 c; 642 Hz −45 c, −22.0; 674 Hz +39 c, −22.4 | +0.9 dB |
  | santoor, Sa5 in D, 16 | 592 Hz +14 c; 576 Hz −34 c, −5.6; 608 Hz +60 c, −12.2 | 587 Hz −2 c; 571 Hz −50 c, −23.2; 603 Hz +44 c, −23.7 | +4.1 dB |
  | santoor, Sa5 in G, 16 | 784 Hz 0 c; 768 Hz −36 c, −20.9; 800 Hz +35 c, −22.5 | 783 Hz −3 c; 767 Hz −38 c, −20.2; 799 Hz +32 c, −20.4 | −4.6 dB |
  | santoor, Sa4 in D, 16 | 288 Hz −34 c; 304 Hz +60 c, −6.4; 293 Hz −2 c, −8.9 | 294 Hz −1 c; 277 Hz −98 c, −27.7; 309 Hz +91 c, −29.2 | +4.7 dB |
  | santoor, Dha4 in D, 16 | 496 Hz +8 c; 480 Hz −49 c, −13.9; 512 Hz +62 c, −17.5 | 493 Hz −2 c; 477 Hz −59 c, −24.5; 509 Hz +54 c, −25.2 | +2.4 dB |
  | santoor, Sa5 in E, 11.2 | 661 Hz +4 c; 650 Hz −26 c, −11.2; 672 Hz +33 c, −15.4 | 658 Hz −2 c; 647 Hz −32 c, −19.0; 670 Hz +27 c, −19.2 | +0.6 dB |
  | santoor, Pa4 in D, 11.2 | 437 Hz −13 c; 448 Hz +31 c, −10.1; 426 Hz −57 c, −14.0 | 440 Hz −1 c; 428 Hz −46 c, −22.5; 451 Hz +42 c, −23.0 | +2.2 dB |
  | qanun, Sa5 in D, 8.4 | 588 Hz +2 c; 585 Hz −6 c, −4.9; 580 Hz −23 c, −14.0 | 587 Hz −2 c; 584 Hz −10 c, −13.6; 592 Hz +14 c, −17.8 | −1.1 dB |
  | qanun, Ga4 in D, 8.4 | 370 Hz −2 c; 367 Hz −15 c, −7.3; 372 Hz +11 c, −8.5 | 370 Hz −1 c; 367 Hz −14 c, −7.1; 373 Hz +12 c, −8.9 | +0.7 dB |

  The qanun's lines lie within 23 cents of its note either way, so its rolls were in tune before and stay so.
- **pahadi in A** (`no_cut`, below 300 Hz, 1.59 s: 7.98 dB). The bansuri slides from 370 to 440 Hz, out of the band:
  the low-pass is 8 dB down at 370 Hz and 13.5 dB at 440, so the slide alone falls 5.5 dB there. The test now counts
  a stem whose strongest partial (150 Hz–1.2 kHz) rises 50 cents or more through the fall, its level holding, as
  gliding, not stopping (`glides`). It fires there (3 falls) and on no other run.

### The pilot

Rendered once in full on the final code (125 s), then film-check.cjs and film-frames.cjs, the sweep's tests on the
score and on both files decoded, the five peak methods and the verifier's literal count. The picture is the picture
fixer's and is not judged here.

- S5, lengths: 1946 frames; film.json and beats.json give 64.866667 s. ffprobe, both files: video 64.866667 s, sound
  64.866 s (3042 AAC frames; the mp4 edit list counts in milliseconds). film-check finds no problem.
- S6, true peak, at −16 LUFS on both files: render.cjs's own check gives −2.8 dBTP (192k) and −2.1 (128k), the limiter
  at −3 with no retry. Five methods (ebur128 true peak, loudnorm, ebur128 sample peak, astats, numpy 4×): 192k −2.8,
  −2.85, −2.8, −2.85, −2.84; 128k −2.1, −2.11, −2.2, −2.18, −2.11.
- S3, the ending: the last 2 s decoded, in 250 ms windows, −32.9, −33.5, −34.4, −37.2, −44.6, −55.3, −71.5, −106.6 dB
  on the 192k file (the 128k file the same to 0.1 dB). film-frames: −33.2, −33.4, −35, −39.4, −48, −61.6, −85.6,
  −120 dB, `ends_quiet` true, against a loudest 50 ms of −12.6. From music_end (61.86 s) no 250 ms window rises (the
  largest step −0.52 dB).
- S1: the opening (R3 above); the first second, the final sam and the last 3 s in Yaman; the bells stem's peaks 220,
  147, 110, 73, 294, 440, 330, 369, 552 and 587 Hz, all in the raga; the ghanti on Sa (2349 Hz).
- S4: the accent and the run at the wedding and the close only.
- S2, the stop test: the score and the 192k file have no stop. Below 300 Hz the stems explain 11 falls as sounds
  meeting (R4 above). The 128k file has one stop by the test: 6.11 dB at 16.73 s, below 300 Hz, on the left channel
  only.
  - The score falls 3.9 dB there and the 192k file 4.2. The stems' sum falls 3.6 dB, and no stem more than 2.0 (the
    dayan's ring, dying 1.7–2.0 dB every 10 ms).
  - The 128k codec deepens the dip by 2.2 dB, to 2.5 dB more than the stems' sum falls: past the 2 dB the test
    allows between the two.
  - Across the film, on the left channel, the 128k file's 10 ms levels below 300 Hz differ from the score's by
    0.13 dB at the median, 1.1 dB at the 99th percentile and up to 4.9 dB; the 192k file's by 0.10, 0.93 and 2.6.
  - I count it as sounds meeting, deepened by the codec, and have left the test as it is: the flag stands in the
    report (open question 10).

### The sweep, round 2

D and G, both of hijaz-qanun's beds in each key. Every run passes every test it is judged on (the ambient bed's stop
test is reported, not judged, as declined in round 1). No drum ring and no bell has a peak outside the raga on any
run, and score.py's guard does nothing on any of them.

| Preset | Key | Opening before the guard (after), dB | Final sam: strongest peaks, Hz | Drum primes, Hz | Stops, full and <300 Hz (sounds meeting) |
|---|---|---|---|---|---|
| yaman-sitar | D | 11.56 (11.6) | 147 Sa, 73 Sa, 881 Pa | bayan 110 Pa, dayan 294 Sa | 0, 0 (0, 5) |
| yaman-sitar | G | 10.06 (10.1) | 196 Sa, 98 Sa, 783 Sa | bayan 146 Pa, dayan 392 Sa | 0, 0 (1, 1) |
| bhupali-santoor | D | 11.25 (11.3) | 587 Sa, 147 Sa, 1175 Sa | bayan 109 Pa, dayan 294 Sa | 0, 0 (0, 0) |
| bhupali-santoor | G | 10.87 (10.9) | 784 Sa, 196 Sa, 98 Sa | bayan 146 Pa, dayan 392 Sa | 0, 0 (0, 0) |
| khamaj-bansuri | D | 12.77 (12.8) | 587 Sa, 1175 Sa, 1757 Pa | bayan 109 Pa, dayan 294 Sa | 0, 0 (0, 0) |
| khamaj-bansuri | G | 12.81 (12.8) | 784 Sa, 1568 Sa, 147 Pa | bayan 146 Pa, dayan 392 Sa | 0, 0 (0, 0) |
| kafi-dholak | D | 9.93 (9.9) | 294 Sa, 147 Sa, 220 Pa | bass 109 Pa, treble 440 Pa | 0, 0 (0, 0) |
| kafi-dholak | G | 8.88 (8.9) | 392 Sa, 294 Pa, 196 Sa | bass 146 Pa, treble 392 Sa | 0, 0 (0, 0) |
| hijaz-qanun | D | 10.34 (10.3) | 587 Sa, 147 Sa, 220 Pa | dum 73 Sa, tek 294 Sa | 0, 0 (0, 0) |
| hijaz-qanun, daf bed | D | 9.24 (9.2) | 74 Sa | dum 73 Sa, tek 294 Sa | 0, 0 (1, 5) |
| hijaz-qanun, ambient bed | D | (45.9) | | | 70, 55 (0, 0), not judged |
| hijaz-qanun | G | 9.01 (9.0) | 784 Sa, 294 Pa, 196 Sa | dum 73 Pa, tek 294 Pa | 0, 0 (2, 0) |
| hijaz-qanun, daf bed | G | 9.24 (9.2) | 74 Pa | dum 73 Pa, tek 294 Pa | 0, 0 (1, 5) |
| hijaz-qanun, ambient bed | G | (45.9) | | | 70, 55 (0, 0), not judged |
| mohanam-veena | D | 10.61 (10.6) | 587 Sa, 147 Sa, 1175 Sa | left 110 Pa, right 294 Sa | 0, 0 (0, 5) |
| mohanam-veena | G | 9.92 (9.9) | 784 Sa, 196 Sa, 392 Sa | left 98 Sa, right 392 Sa | 0, 0 (0, 0) |
| hamsadhwani-veena | D | 10.45 (10.5) | 147 Sa, 73 Sa, 587 Sa | left 110 Pa, right 294 Sa | 0, 0 (0, 0) |
| hamsadhwani-veena | G | 9.56 (9.6) | 196 Sa, 98 Sa, 392 Sa | left 98 Sa, right 392 Sa | 0, 0 (0, 0) |
| pahadi-bansuri | D | 12.47 (12.5) | 587 Sa, 1175 Sa, 1757 Pa | bass 109 Pa, treble 440 Pa | 0, 0 (0, 0) |
| pahadi-bansuri | G | 12.50 (12.5) | 784 Sa, 1568 Sa, 147 Pa | bass 146 Pa, treble 392 Sa | 0, 0 (0, 0) |
| charukeshi-santoor | D | 12.94 (12.9) | 587 Sa, 1175 Sa, 110 Pa | bayan 110 Pa, dayan 294 Sa | 0, 0 (0, 16) |
| charukeshi-santoor | G | 13.00 (13.0) | 784 Sa, 1573 Sa, 147 Pa | bayan 146 Pa, dayan 392 Sa | 0, 0 (0, 9) |
| bilawal-chimes | D | 9.85 (9.9) | 587 Sa, 294 Sa, 147 Sa | no drum | 0, 0 (0, 0) |
| bilawal-chimes | G | 9.61 (9.6) | 784 Sa, 294 Pa, 196 Sa | no drum | 0, 0 (0, 0) |

The five pairs R1 asked for, and ten more. Between them, the three runs cover every preset and key that the films in
`films/` use. All pass.

| Preset | Key | Opening before the guard (after), dB | Final sam: strongest peaks, Hz | Drum primes, Hz | Stops, full and <300 Hz (sounds meeting) |
|---|---|---|---|---|---|
| yaman-sitar | E | 10.08 (10.1) | 165 Sa, 82 Sa, 658 Sa | bayan 123 Pa, dayan 330 Sa | 0, 0 (0, 9) |
| khamaj-bansuri | G | 12.81 (12.8) | 784 Sa, 1568 Sa, 147 Pa | bayan 146 Pa, dayan 392 Sa | 0, 0 (0, 0) |
| charukeshi-santoor | B♭ | 12.12 (12.1) | 466 Sa, 931 Sa, 116 Sa | bayan 116 Sa, dayan 233 Sa | 0, 0 (0, 1) |
| kafi-dholak | C | 9.96 (10.0) | 262 Sa, 196 Pa, 523 Sa | bass 130 Sa, treble 392 Pa | 0, 0 (0, 0) |
| pahadi-bansuri | B♭ | 12.10 (12.1) | 466 Sa, 932 Sa, 1398 Pa | bass 116 Sa, treble 466 Sa | 0, 0 (2, 12) |
| bhupali-santoor | E | 10.43 (10.4) | 659 Sa, 165 Sa, 1319 Sa | bayan 122 Pa, dayan 330 Sa | 0, 0 (0, 0) |
| bhupali-santoor | F | 11.18 (11.2) | 698 Sa, 175 Sa, 1397 Sa | bayan 129 Pa, dayan 349 Sa | 0, 0 (0, 0) |
| pahadi-bansuri | A | 11.01 (11.0) | 440 Sa, 880 Sa, 1320 Pa | bass 109 Sa, treble 440 Sa | 0, 0 (0, 5, of them 3 glides) |
| mohanam-veena | C | 10.39 (10.4) | 523 Sa, 131 Sa, 65 Sa | left 98 Pa, right 262 Sa | 0, 0 (0, 3) |
| mohanam-veena | F | 10.42 (10.4) | 698 Sa, 175 Sa, 87 Sa | left 87 Sa, right 349 Sa | 0, 0 (0, 2) |
| kafi-dholak | A | 11.13 (11.1) | 220 Sa, 165 Pa, 110 Sa | bass 109 Sa, treble 440 Sa | 0, 0 (0, 0) |
| charukeshi-santoor | E | 11.96 (12.0) | 659 Sa, 1319 Sa, 124 Pa | bayan 123 Pa, dayan 330 Sa | 0, 0 (0, 5) |
| bilawal-chimes | F | 9.93 (9.9) | 698 Sa, 349 Sa, 1397 Sa | no drum | 0, 0 (0, 0) |
| hamsadhwani-veena | C | 10.37 (10.4) | 131 Sa, 523 Sa, 65 Sa | left 98 Pa, right 262 Sa | 0, 0 (0, 0) |

### Tests (round 2)

- The sweep: `uv run --quiet design/invitations-2026/films-next/_music/check_music.py <scratch>/sweep-dev` (D and G),
  405 s. It passes.
- The pairs: the same with `<scratch>/sweep-pairs --pairs
  yaman-sitar:E,khamaj-bansuri:G,charukeshi-santoor:Bb,kafi-dholak:C,pahadi-bansuri:Bb` (105 s), and `<scratch>/sweep-keys
  --pairs yaman-sitar:E,bhupali-santoor:E,bhupali-santoor:F,pahadi-bansuri:A,mohanam-veena:C,mohanam-veena:F,kafi-dholak:A,charukeshi-santoor:E,bilawal-chimes:F,hamsadhwani-veena:C`
  (202 s). Both pass.
- The pilot: score.py, `nice -n 15 node films-next/render.cjs films-next/01-rajwada-dusk-sound`, film-check.cjs,
  film-frames.cjs; the sweep's tests on the score (with stems from a `--stems` copy) and on both files decoded; the
  five peak methods; the verifier's literal count (its `enc_tests.py`).
- The main film: its film.json scored on the final code, with stems; encoded by render.cjs's own `encodeSound()`
  (audio/harness.cjs); counted by the verifier's method (r2/r4/r4.py).
- R3's alternatives: r2/r3x.py, with the constants set (r2/r3AB.txt, r3A2.txt, r3A3.txt). R5: r2/r5/r5.py over the
  seven keys. The rolls: r2/roll/roll2.py (single rolls) and r2/roll/ksf.py (the loop's pitch).
- Scratch, which may be cleared, in
  `/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/work/engine/`:
  sweep-dev.json, sweep-pairs.json and sweep-keys.json; pilot2-film-check.json, pilot2-film-frames.json,
  pilot2-tests.out, pilot2-tp.out and pilot2-r4-*.json; r2/.

### Left for others (round 2)

- The live `films/` has the bansuri's release fault and the rolls on the beat grid. The swap carries the fixes.
- Every film scored before the end of this round should be scored and rendered again after the swap, the main film
  `films-next/01-rajwada-dusk` included. *Corrected in round 3 (V2):* its music.wav was scored at 03:38 and encoded
  at 03:40, on this round's final code; only its `out/stills` (01:47) were from before. (Written here at first: "the
  picture fixer rendered it at 01:51 from the sound as it stood mid-round, its music.wav from 01:41".)
- The brief's 6.1 sentence on the audio is in this round's doc_updates again; it has not been changed yet.

### Open questions for the art director (round 2)

8. The drums' strongest overtones outside the raga die within 120 ms, so the ring test passes them: the daf's tek in
   G has one 3.9 dB under its prime (467 Hz, komal Ga), the dholak's treble one 8.9 dB under (619 Hz, komal Dha in
   kafi in G). They are the colour of a struck skin, and they are what question 1's 120 ms rule lets through. Keep
   them, or pull those modes onto the raga too?
9. Measured, not heard: the opening bell at 0.15 with the lead 0.25 s after it (bilawal-chimes shows it best), the
   locked rolls at 0.7 (bhupali-santoor, charukeshi-santoor) and the bansuri's straighter final Sa (khamaj-bansuri).
   A listening check is welcome.
10. The dayan in tune against a held Sa: on the pilot, falls of 4.0–4.8 dB in 10 ms below 300 Hz at 16.73 s and
    26.77–26.96 s (11 counts over L, R, mono and two phases), where its Sa rings down through the sitar's or the
    drone's in opposite phase. The WhatsApp codec deepens the one at 16.73 s to 6.1 dB, and the stop test then flags
    it. The stems call them sounds meeting, and the full band holds. Locking the dayan's strokes to the drone's Sa, as
    they are locked to their own ring, would take away the drone's share; I have not done it. Worth doing? And should
    the stop test on a decoded file allow for the codec (here up to 4.9 dB in a 10 ms window below 300 Hz at 128k), as
    its 2 dB between the mix and the stems' sum allows for the master chain?

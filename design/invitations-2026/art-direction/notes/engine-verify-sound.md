# Engine sound: verification

## Round 1: sound verifier, 7 December 2026

This is an adversarial verify pass on round 1 of the sound fixes. It covers `engine-fix-sound.md` (round 1) and the
changes in `films-next/_music/score.py`, `instruments.py`, `check_music.py` (new) and `films-next/render.cjs`, read as
`diff -u films/<file> films-next/<file>`. It holds them to decisions S1–S7 and then looks for what they broke.

**What I touched.** I wrote only this file. I made no render and no edit to `films/`, `films-next/`, the tools, the
studio or any other notes.

**Method.** I could not listen to the score. Every result below is measured, with ffmpeg (`ebur128=peak=true`, ffprobe,
decoded to 48 kHz float) and Python (numpy, scipy). I measured:
- the delivered encodes of the four staged films: `01-rajwada-dusk` (main, 24 bars), `01-rajwada-dusk-sound` (the
  fixer's pilot, 25 bars), `01-rajwada-dusk-wedding` (the cut) and `01-rajwada-dusk-beds` (main, daf, quiet). The beds
  film's main pair is byte-identical to the main film's;
- each film's `audio/music.wav`, and the score rebuilt with `score.py --stems`. That run's `music.wav` is
  byte-identical to the main film's and to the pilot's;
- the sweep: my re-run of four presets. I also made stems for the five other drum presets, and for five preset and
  tonic pairs that films in `films/` use: yaman E, khamaj G, charukeshi B♭, kafi C and pahadi B♭;
- the live engine's pilot (`films/01-rajwada-dusk`), as the "before".

### Verdict

**Fail, on one part of S1.**

- S2–S7 are met. S2 is met on the fixer's stop test, which I accept. The decision's literal 10 ms count is not zero
  (R4).
- S1 is met for every bell (temple, ghanti, manjira, chime, ghungroo), for the gains and for the opening margin. It is
  not met for the bass drums:
  - The tabla's bayan and the dholak's bass head still glide to fixed pitches in every key: 121, 136.5 and 148 Hz
    (bayan), 122 and 144 Hz (dholak).
  - The tabla's closed strokes sit at 1.02 × Sa, 34 cents sharp.
  - The bayan's 120 Hz lies outside the raga on all four tabla presets and in every film key I tried.
  - It is the strongest partial of the main film's final sam.
  - The notes say the drum heads are tuned. These three are not, and no decline covers them.
- Nothing else is broken. Lengths, loudness, true peak, the beds, the ring-out and the cuts hold on every file.

### The decisions

| | Decision | Verdict | Deciding measurement |
|---|---|---|---|
| S1 | bells in the raga | **fail on the bass drums**; bells pass | The bayan's 119–120 Hz (d+42 to +46 cents) is its stem's strongest peak on yaman, bhupali, khamaj and charukeshi. It is the strongest peak of 56.95–57.95 s in the delivered main: 0 dB, ahead of Sa (294 Hz) at −1.5 |
| S2 | nothing stops dead | pass | Stop shapes on the master: 0 full band; 28 below 300 Hz, each a sum cancelling. The same test finds FV1 on the live master at 5.50 s (11.2 dB) |
| S3 | the ending rings out | pass | The last 2 s fall strictly, from −32.9 to −105.6 dB. The last 100 ms is digital zero. The largest 250 ms step after the music ends is −0.53 dB |
| S4 | the accent on two cuts | pass | The accent and run stems are −240 dB at haldi, mehendi, sangeet and reception, and present at wedding and close |
| S5 | whole frames | pass | main: 1872 frames; video 62.400000 s; audio 62.400000 s; music.wav 2,995,200 samples |
| S6 | −2 dBTP on every file | pass | The worst file is −2.3 dBTP (the pilot's WhatsApp copy). Every file is within 0.2 LU of its target |
| S7 | check_music.py | pass, as specified | All ten presets pass, and my re-run of four is byte-identical. The sweep cannot hear the cadence, the drums or other keys (R2) |

### S1: bells in the raga (fail, on the bass drums)

Met:
- `BELLS["temple"]` has no 1.19 partial. Every bell's partials within 24 dB of its prime are in the raga, on every
  preset, or held at −30 dB (`OFF_RAGA_DB`). The closest kept are 20–26 cents off (R5).
- Both strikes are at the decided gains, 0.2 at the open and 0.18 at the final sam, for the temple bell and the chime
  alike.
- The first second of the delivered main (0.05–1.0 s, peaks within 24 dB): 220 Hz Pa 0 dB, 110 Pa −3.8, 440 Pa −8.1,
  330 Re −12.5, 552 Ni −14.0, 588 Sa −17.4 and 2055 (7 × Sa) −20.7. There is no 262 Hz. The live engine has its
  262 Hz komal Ni at −5.9.
- The bell leads the first second, as a strike does. On the stems, in 250 ms windows, it is 6–8 dB over the sitar
  where the sitar plays (the windows at 0, 0.75 and 1.0 s). The sitar comes within 2 dB at 1.25 s (−19.8 against
  −17.8) and rises over the bell from 2.25 s (−17.0 against −20.5, then −15.6 against −21.2).
- Opening margins, decoded (the first 200 ms under the loudest 50 ms, master / WhatsApp):
  - main 6.96 / 7.00 dB;
  - pilot 6.79 / 6.80;
  - cut 6.51 / 6.39;
  - daf bed 7.48 / 7.55;
  - quiet bed 49.7 / 49.8.

  The live engine's margin is 0.94.

Not met: the drums.
- Drum stems at tonic D, with check_music's own `partial_peaks` (peaks within 24 dB of the stem's strongest):

  | Preset | Drum part | Off the raga |
  |---|---|---|
  | yaman, bhupali, khamaj, charukeshi | tabla bayan | 119–120 Hz (d+42 to +46 c), 0 dB: the stem's strongest |
  | charukeshi | tabla dayan | 690 Hz (g−22 c), −23.4 dB: the 2.3 mode of the closed strokes on 1.02 × Sa |
  | kafi, pahadi | dholak treble | 936 Hz (d+6 c), −17.0 dB; on pahadi also 696 Hz (g−7 c), −10.5 dB |
  | hijaz | daf tek | 675 Hz (R+42 c), −7.0 dB |
  | mohanam, hamsadhwani | mridangam | none |

- In the keys the films use (stems, same test), the bass heads' strongest partial is outside the raga each time:
  - the bayan's 119–120 Hz is M+42 c in yaman E, g+45 c in khamaj G and S+43 c in charukeshi B♭;
  - the dholak's bass, 121 Hz, is N−28 c in kafi C and r−29 c in pahadi B♭.
- Across the film, I ran check_music's `t_raga` on 1 s windows of the main score (hop 0.5 s):
  - 108 of 123 windows have an off-raga peak within 24 dB, and 51 within 6 dB;
  - without the bayan stem, 73 and 3;
  - without both tabla stems, 1 and 0.

  So the rest of the arrangement passes a whole-film raga scan; the tabla does not.
- At the cadence, I ran `t_raga` with `sa_leads` on the 3 s from the final sam. It fails:
  - on all four tabla presets in D: 121 Hz, D−37 c, at −9.2 to −22.5 dB;
  - on yaman E and charukeshi B♭;
  - on khamaj G, which also shows 799 Hz at S+34 c (the closed strokes);
  - on kafi C, with the dholak's bass at 122 Hz, N−15 c.

  The decision's own window, the last 3 s, starts after the bayan has died, so the sweep passes.
- The decoded main at 56.95–57.95 s: 120 Hz (D−42 c) 0 dB, 294 Hz Sa −1.5, 147 Hz Sa −3.2 and 880 Hz Pa −4.3. The
  cadence's strongest partial is the bayan, a quarter-tone flat of Dha. In the 250 ms window from 57.0 s it is also the
  loudest stem: −8.6 dB, against the bell's −17.3 and the sitar's −14.8.
- Why:
  - The bayan is `_membrane(78, …, glide=g)`, which settles at 78 × (1 + g) whatever the key: 120.9 Hz for dha and ge,
    136.5 for dhi and dhin, 148.2 for ghe. Its fundamental decays with a 0.34 s time constant, so it rings for about a
    second, not the 20–120 ms that open question 1 excuses.
  - The dholak's bass is `_membrane(72, …, glide=0.7 or 1.0)`: 122.4 and 144 Hz.
  - The closed dayan strokes are `_membrane(sa * 1.02, …)`.
  - The notes say "The drum heads are tuned to Sa or Pa" and "The tabla's dayan … already on Sa". None of these three
    is.

### S2: nothing stops dead (pass on the stop test; the literal count is not zero)

- The buffers and releases in `BELLS` match the decision: temple 8 / 1.5 s, ghanti 3.5 / 0.8, manjira 2.6 / 0.6 and
  chime 5 / 1.1. Every fixed-length sound ends on `release()`, and the drums run until 60 dB down before their
  release.
- The delivered main, in 10 ms windows: L, R and mono, two phases, windows within 40 dB of the loudest, the last 50 ms
  left out.
  - Literal falls of more than 4 dB: 47 in the full band (worst 5.68 dB at 57.455 s) and 202 below 300 Hz (worst
    12.03 dB at 57.645 s). The worst of both come back within 50 ms: roughness, not a stop.
  - Stop shapes (held for 30 ms, falling more than 4 dB, not back within 4 dB in 50 ms): none in the full band. Below
    300 Hz there are 28, at 14.29–14.60 s and 34.07–34.40 s, 24–30 dB under the loudest.
  - check_music on the stems files the same events as interference: 29, worst 6.79 dB at 34.07 s, with no stem falling
    more than 4.9 dB. They are the closed strokes on 1.02 × Sa beating with the ringing Sa (R1).
- The live engine's master, same method: 295 and 738 literal falls. Below 300 Hz, FV1's stop at 5.50–5.505 s: 11.2 dB,
  held, not back. The stop test finds what FV1 heard, and the new engine has none.
- The pilot has 1 full-band and 4 low stop shapes on the master, and 1 and 9 on the WhatsApp copy. These are the
  fixer's numbers.
- The worst literal falls after the sam (57.45–57.65 s) come from the bayan's last ring (121 Hz) roughening against
  the bell's Sa (147 Hz), 26 Hz apart. They go with R1.
- The decision asked for no literal fall. The fixer replaced the test with a stop test, gave the reasons and counts, but
  did not list the change under "Declined" (R4).

### S3: the ending rings out (pass)

- The main's last 2 s, in 250 ms windows: −32.9, −33.6, −34.4, −37.1, −44.5, −54.8, −71.0 and −105.6 dB, strictly
  falling. The last 100 ms is digital zero. After the music's end (59.381 s) no 250 ms window rises; the largest step
  is −0.53 dB.
  - The pilot, the cut and the WhatsApp copies have the same shape. The cut runs from −31.9 to −105.4.
  - The live engine rises over its last 2 s (−28.2, −26.3, −24.9) and climbs 2.33 dB after its music ends.
- After the final sam, on all ten presets (`Bus.add` logged), nothing new starts except:
  - the final notes and the final bell;
  - the tihai's last stroke;
  - roll strokes, none after the music's end. yaman's last starts at 42.76 s, before 42.857, and rings out by
    43.66 s.

  The tanpura's last pluck comes before the sam (yaman: 39.70 s, sam at 40.0). The harmonium is one held buffer.
- The fade is only a guard. The stems' sum, which is the mix before the fade, already falls over the last 2 s: −26.5,
  −27.2, −28.0, −29.7, −33.1, −38.2, −46.8 and −61.8 dB against its loudest 50 ms. That passes the ring-out test on
  its own. The fade takes a further 5–37 dB off the last second, from a tail already 33 dB down.
- The daf bed ends on its tihai and is digital silence for its last 2 s. The quiet bed recedes from −50.7 to −129.5 dB.

### S4: the accent on two cuts (pass)

- The main's cues are at 34.6392 s (wedding) and 54.433 s (close); `marked_cuts` is [wedding, close].
  - The accent and run stems are at −240 dB at haldi, mehendi, sangeet and reception.
  - The mix's accent band (2349 Hz ± 1.5 %) rises 26.5 dB at haldi. The stems show this is the tabla coming in, not an
    accent.
- In the pilot, the accents stem is silent at 7.42, 17.32, 27.22 and 47.01 s. It is at −35.0 dB at 37.11 s and −34.3
  dB at 56.91 s. The band rises at 7.42 s (+12.3 dB) and 47.01 s (+11.1 dB) are the santoor and the room.
- The cut has one marked cut, into the close at 4.9485 s (band +33.1 dB).
- On all ten presets, accents and runs are added only at the wedding and close cuts. hijaz has the run only; kafi's
  ghungroo shake starts 80 ms early, by design. The unmarked cuts fall on the tala's fill. bilawal-chimes has no fill
  (open question 3).

### S5: whole frames (pass)

| Film | Frames | Video (s) | Audio (s) | film.json / beats.json |
|---|---|---|---|---|
| main | 1872 | 62.400000 | 62.400000 | 62.4 / 1872 |
| pilot | 1946 | 64.866667 | 64.866000 | 64.866667 / 1946 |
| cut | 462 | 15.4 | 15.4 | 15.4 / 462 |
| beds (three pairs) | 1872 | 62.4 | 62.4 | 62.4 / 1872 |

- `music.wav` and both bed wavs hold 2,995,200 samples each (62.4 s at 48 kHz).
- Every cut lands on a bar line. The bar is 2.47425 s, and the cuts fall after bars 2, 6, 10, 14, 18 and 22.

### S6: −2 dBTP on every file (pass)

| File | Integrated (target) | True peak, ebur128 | True peak, 4× numpy |
|---|---|---|---|
| main | −16.0 (−16) | −2.8 | −2.77 |
| main, WhatsApp | −16.1 (−16) | −2.5 | −2.54 |
| pilot | −16.0 (−16) | −2.8 | −2.80 |
| pilot, WhatsApp | −16.0 (−16) | −2.3 | −2.30 |
| cut | −16.0 (−16) | −2.8 | −2.77 |
| cut, WhatsApp | −16.0 (−16) | −2.7 | −2.73 |
| daf bed | −17.0 (−17) | −4.5 | −4.52 |
| daf bed, WhatsApp | −17.0 (−17) | −3.8 | −3.85 |
| quiet bed | −20.2 (−20) | −5.0 | −5.02 |
| quiet bed, WhatsApp | −20.1 (−20) | −4.7 | −4.71 |

- The beds film's main pair is byte-identical to the main film's.
- The review's −1.2 dBTP came from film-check's own ebur128 on the live engine's WhatsApp copy (the evidence table in
  `S01-film-review.md`). The fixer found it.
- `render.cjs` retries at −2.1 dBTP. It throws on a file over −2.0 dBTP, more than 0.5 LU off target, under a 6.0 dB
  opening margin, or of the wrong length.
- Noted, not a defect: the new chain does about 3 dB of peak limiting. `music.wav` is at −19.0 LUFS and −3.0 dBTP, and
  is raised 3 dB into a −3 dBTP ceiling.

### S7: check_music.py (pass, as specified)

- The sweep runs ten presets on the decision's timeline, with open_card wedding and beds for hijaz-qanun. It writes JSON
  per preset and per test, and every test passes.
- I re-ran yaman-sitar, kafi-dholak, charukeshi-santoor and hijaz-qanun (with its beds) by hand. The JSON is
  byte-identical.
- On the main score its tests agree with my own measures:
  - opening: 7.8 dB on the score, 6.96 on the master;
  - no_cut: 0 stops and 29 interference;
  - ring_out and decay: as under S3.
- Its blind spots (R2):
  - `raga_end` reads the last 3 s, after the music has ended, so it never hears the cadence;
  - `bell_partials` reads only the bells and accents stems, so it never tests the drums;
  - every preset runs in D, while the films use C, D, E, F, G, A and B♭;
  - `opening` is measured after `open_quietly()`, which forces 7.5 dB, so it cannot fail.

### What else the changes touched

- The opening guard does real work on several presets. Margins before `open_quietly()`, with the duck it applies:

  | Preset | Margin before | Duck |
  |---|---|---|
  | bilawal-chimes | 3.41 dB | 4.09 dB |
  | hijaz with the daf bed | 5.84 | 1.66 |
  | pahadi | 5.86 | 1.64 |
  | hamsadhwani | 6.28 | 1.22 |
  | mohanam | 6.33 | 1.17 |
  | bhupali | 6.76 | 0.74 |
  | khamaj | 7.23 | 0.27 |
  | yaman, kafi, hijaz, charukeshi | — | 0 |

  On bilawal-chimes the 1.5 s recovery adds about 0.3 dB per 100 ms to the rise from 0.2 to 0.5 s: +2.5, +2.5 and
  +1.6 dB, against +2.2, +2.2 and +1.3 unguarded. It is a gentle swell (R3).
- The ending now belongs to the bell. From 57.5 s the temple bell's Sa (147 and 73 Hz) sits over the sitar's final
  Sa (stems): by 4 dB at 57.5 s, 15 dB at 59 s and 25 dB at 61 s. It is on Sa, so the last 3 s pass. Whether the bell
  or the string should end the film is open question 2.
- The final strike on D3 / D2 now sits in the bayan's register. That is where the 26 Hz roughness at 57.45–57.65 s
  comes from, and R1 removes it.
- The beds are the score's length and each has its own ending (S3, S5). I accept the decline on the ambient bed's 10 ms
  test. My plain stop test finds 81 full-band and 76 low "stops" in it, all fountain droplets.

### What remains, in order

1. **R1 · must · `films-next/_music/instruments.py` `tabla()` and `dholak()`, `score.py` (S1).**
   - **Problem.** The bayan and the dholak's bass glide to fixed pitches (121, 136.5 and 148 Hz; 122 and 144 Hz), and
     the closed dayan strokes sit at 1.02 × Sa. The bayan is outside the raga on every tabla preset and in every key
     tried, and it is the strongest partial of the final sam. The notes describe all drum heads as tuned.
   - **Fix.**
     - Tune each bass glide's end to the raga: `f_end = raga_hz(78 * (1 + g), sa)` and `f0 = f_end / (1 + g)` for the
       bayan; the same from 72 Hz for the dholak's bass. Pass `sa_hz` to `dholak()`.
     - Put the closed strokes on `sa`, or hold their tonal modes 24 dB under the open stroke's prime.
     - Correct the notes' S1 paragraph and open question 1.
     - Done means: `t_raga` with `sa_leads` on [t_final + 0.05, t_final + 3] passes on all ten presets in D and on
       yaman E, khamaj G, charukeshi B♭, kafi C and pahadi B♭, and every drum stem's strongest partial is in the raga.
2. **R2 · should · `films-next/_music/check_music.py` (S7).**
   - **Problem.** The sweep cannot see R1. It never checks the cadence, the drum stems or any key but D, and its
     opening test measures the guard rather than the arrangement.
   - **Fix.**
     - Add a `raga_sam` test: `t_raga` with `sa_leads` on the 3 s from the final sam.
     - Add a drum-stem partial test: the prime in the raga, and overtones 24 dB under it unless they die within
       120 ms, if the art director accepts that.
     - Run the sweep in a second tonic as well (G or B♭).
     - Report the margin before `open_quietly()` next to the margin after it.
3. **R3 · could · `score.py`, bilawal-chimes.**
   - **Problem.** The opening meets its margin only through a 4.1 dB fader ride (3.4 dB unguarded), which adds a small
     swell over 0.2–1.5 s. pahadi (5.9 dB) and hijaz with the daf bed (5.8 dB) also rely on the guard.
   - **Fix.** Lower bilawal's opening chime (gain 0.2 to about 0.12), or let the qanun enter after the chime, so the
     arrangement reaches 7.5 dB unguarded. Keep the guard as a safety only (open question 6).
4. **R4 · could · `engine-fix-sound.md` (S2).**
   - **Problem.** The decision's literal 10 ms test was replaced by a stop test without being listed as declined. The
     delivered main still has 47 full-band and 202 low literal falls (worst 5.7 and 12.0 dB, at 57.455 and
     57.645 s).
   - **Fix.** Add "Declined: S2's literal 10 ms test" with those counts, the live engine's 295 and 738, and the
     reproduction of FV1 at 5.50 s, so that the art director signs off the changed test. Re-measure the falls at
     57.4–57.7 s after R1.
5. **R5 · could · `instruments.py` `in_raga` / `bell_partials` (S1; open question 7).**
   - **Problem.** The ±30 cent tolerance admits loud partials near its edge: kafi's manjira 2.09 partial at g−24 c is
     only 9 dB under its prime, and the temple bell's 4.06 sits at +26 c, −20 dB. The dholak's bass passes in D by 1–2
     cents (D−28 c and −29 c).
   - **Fix.** Hold partials more than 20 cents from the raga at `OFF_RAGA_DB` when they are within 24 dB of the prime,
     or retune kafi's 2.09 ratio.

### Evidence

Scripts and outputs are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/verify-sound-r1/`:

| What | Script | Output |
|---|---|---|
| decoded-file measures | `enc_tests.py` | `main192.json`, `main128.json`, `01-rajwada-dusk-*.json`, `live192.json` |
| check_music on the main score's stems | `run_checks.py` | `main-score-checks.json` |
| drum partials, tonic D | `drum_peaks.py` | `drum_peaks_all.txt` |
| drum partials, the films' keys | `drum_peaks_key.py` | `drum_peaks_keys.txt` |
| raga from the final sam | `raga_at_sam.py` | `raga_at_sam.txt` |
| whole-film raga scan | `raga_scan_stems.py` | `raga_scan_main.txt` |
| decoded spectra, open and sam | `seg_peaks.py` | `seg_peaks_main.txt` |
| events after the sam, accents, drone | `events_after_sam.py` | `ev/events-sweep.json` |
| opening guard depth | `guard_depth.py` | `guard/guard-sweep.json` |
| | `fade_share.py`, `open_lead.py`, `acc_band_stems.py`, `stem_windows.py`, `bell_table.py` | |

## Round 2: sound verifier, 7 December 2026

This is an adversarial verify pass on round 2 of the sound fixes. It covers `engine-fix-sound.md` (round 2) and the
changes in `films-next/_music/score.py`, `instruments.py`, `check_music.py` and `films-next/render.cjs`, read as
`diff -u films/<file> films-next/<file>`. It holds them to decisions S1–S7 and to round 1's R1–R5, and then looks for
what they broke.

**What I touched.** I appended this section and wrote nothing else. I made no render and no edit to `films/`,
`films-next/`, the tools, the studio or any other notes. The scores and sweep runs I rebuilt are in my scratch folder.

**Method.** As in round 1, nothing here was heard. Every result is measured, with ffmpeg (`ebur128=peak=true`,
ffprobe, decoded to 48 kHz float) and Python (numpy, scipy). I measured:
- the delivered encodes of the four staged films, all made on the final code: `01-rajwada-dusk` (main, now 25 bars),
  `01-rajwada-dusk-sound` (the fixer's pilot), `01-rajwada-dusk-wedding` (the cut) and `01-rajwada-dusk-beds` (main,
  daf, quiet). The beds film's main pair is byte-identical to the main film's;
- each film's `audio/music.wav` and bed wavs, against the score rebuilt on the final code. Every rebuild is
  byte-identical to the delivered wav. I rebuilt the main, the pilot and the daf bed with `--stems`;
- the sweep: the fixer's runs (ten presets in D and G, hijaz-qanun's two beds, fifteen preset and key pairs), and my
  re-run of four presets (kafi-dholak G, mohanam-veena G, bilawal-chimes D, hijaz-qanun G) and two pairs
  (pahadi-bansuri B♭, yaman-sitar E);
- the stems, 10 ms at a time, wherever a test flags a fall.

### Verdict

**Pass.**

- S1–S7 are met. S2 is met on the stop test. Its literal 10 ms test is now declined in writing (R4) and waits for the
  art director, with open questions 8–10.
- R1 is done: every drum head's prime and ring are in the raga on every run, and Sa leads the 3 s from the final sam
  on every run. R2, R3 and R5 are done. R4 is done, but its counts are not those of the film that ships (V2).
- Nothing is broken. Lengths, loudness, true peak, the beds, the ring-out, the cadence and the cuts hold on every
  file, and the sweep is correct where I re-ran it.
- Two things want the art director's ear before sign-off: in-tune sounds meeting in opposite phase, deeper than open
  question 10 says (V1), and the bayan's glide (V4).

### The decisions

| | Decision | Verdict | Deciding measurement |
|---|---|---|---|
| S1 | bells in the raga | pass | No bell or drum stem rings outside the raga on any run. The main's 3 s from the final sam: 147 Hz Sa 0 dB, 73 Sa −3.7, 294 Sa −4.6, 881 Pa −6.0, 586 Sa −6.9 and 110 Pa −9.6, nothing outside. Every delivered file opens 8.75–10.29 dB under its loudest 50 ms (the quiet bed 50.3), and the guard is 0 dB everywhere |
| S2 | nothing stops dead | pass on the stop test; the literal test is declined | The main's master: no stop shape in the full band; 13 below 300 Hz, and by the score's stems all 13 are sounds meeting, none a stem stopping. No buffer cut in any stem I built |
| S3 | the ending rings out | pass | The main's last 2 s fall strictly, from −33.0 to −107.0 dB, and the last 100 ms is digital zero. No 250 ms window rises after the music's end (largest step −0.59 dB). The stems' sum passes before the fade (its last 100 ms is 63.6 dB under its loudest) |
| S4 | the accent on two cuts | pass | The accent stem starts at 34.6392 s (wedding) and 56.9072 s (close) and is −240 dB at the four other cuts. The pilot: wedding and close only. The cut: one marked cut, into the close |
| S5 | whole frames | pass | main, pilot and beds: 1946 frames, video 64.866667 s, audio 64.866 s, film.json and beats.json 64.866667 s, every wav 3,113,600 samples. The cut: 387 frames, 12.9 s, 619,200 samples |
| S6 | −2 dBTP on every file | pass | The worst is −2.1 dBTP (the pilot's WhatsApp copy, −2.11 at 16× in numpy), then the main at −2.2 (−2.16). Every file is within 0.1 LU of its target |
| S7 | check_music.py | pass | 20 runs in D and G, both beds and 15 pairs pass. My re-runs of four presets and two pairs give the same test JSON, and its numbers match my own measures |

### S1: bells in the raga (pass)

- `BELLS["temple"]` has no 1.19 partial. R5 is in: a partial more than 20 cents (`BELL_TOL_CENTS`) from a note of the
  raga is held at `OFF_RAGA_DB` (−30 dB). The main's bells stem: 220 Hz Pa 0 dB, 147 Sa −0.4, 110 Pa −2.8, 73 Sa
  −3.3, 294 Sa −8.3 and 440 Pa −8.6, nothing outside. The accents stem is one peak, 2349 Hz Sa.
- The gains. The opening strike is 0.15 (`OPEN_BELL_GAIN`), under the decided 0.2: at 0.2, bilawal, hamsadhwani and
  mohanam opened only 7.1–8 dB under their loudest, so the guard (7.5 dB) still acted. I accept it. The decision's aim
  was a strike well under the film's loudest moment, and 0.15 is further under. The final sam's strike is 0.18, as
  decided. The temple bell and the chime take the same path.
- The main's first second, decoded (0.05–1.0 s): 220 Hz Pa 0 dB, 110 Pa −3.8, 440 Pa −8.3, 553 Ni −12.2, 330 Re −12.7
  and 587 Sa −13.8. My own peak list flags only 2056 Hz (7 × Sa, −17.4 dB) and 1385 Hz (5 × Ni, −19.5 dB). They are
  harmonics of notes in the raga, and `t_raga` names them as such.
- Openings, the first 200 ms under the loudest 50 ms (master / WhatsApp):
  - main 10.29 / 10.27 dB;
  - pilot 10.09 / 10.25;
  - cut 9.17 / 9.19;
  - daf bed 8.84 / 8.75;
  - quiet bed 50.4 / 50.3.

  On the sweep, 8.9–13.0 dB, and `open_quietly()` takes 0 dB on every run: the arrangement meets the margin by itself
  (R3). Where a bell opens, it is alone for 250 ms (`LEAD_AFTER_BELL`).
- R1, the drums (round 1's fail):
  - main: the bayan's prime is 110 Hz, Pa −7 cents (its ring −4 c), and the dayan's is 294 Hz, Sa +0 c, closed
    strokes included. The dayan's 2.3 mode (675 Hz, R+42 c, −21.8 dB) sounds in the attack only and is gone from the
    ring: open question 8's 120 ms rule;
  - daf bed: the dum on 73 Hz Sa and the tek on 294 Hz Sa. The tek's 467 and 675 Hz (−3.8 and −6.3 dB) are also attack
    only (−31.1 and −33.5 dB in the ring);
  - `raga_sam` passes on every run in D and G and on all fifteen pairs, the films' keys among them. In round 1 it
    failed on all four tabla presets;
  - over the whole main (`t_raga` on 1 s windows, hop 0.5 s, on the stems' sum), 25 of 128 windows have an off-raga
    peak within 6 dB of their strongest, against 51 of 123 in round 1. Without the bayan, 1; without both tabla stems,
    0. What is left is the bayan's glide (V4).

### S2: nothing stops dead (pass on the stop test; the literal test is declined)

- The bell buffers and releases are as in round 1: temple 8 / 1.5 s, ghanti 3.5 / 0.8, manjira 2.6 / 0.6 and chime
  5 / 1.1. The final strike now rings to the last frame and ends on its own release there.
- A buffer-cut detector (a jump in the samples or in their slope, then 20 dB down within 20 ms; tested on synthetic
  cuts at a zero crossing and at a peak, and on the main's bells stem cut dead) finds no cut in any stem of the main,
  the pilot, the daf bed or my six sweep re-runs.
- The delivered files, by round 1's method (10 ms windows; L, R and mono; two phases 5 ms apart; windows within 40 dB
  of the band's loudest; the last 50 ms left out):

  | File | Full band: falls (stop shapes); worst | Below 300 Hz: falls (stop shapes); worst |
  |---|---|---|
  | main, 192k | 43 (0); 5.45 dB at 59.945 s | 213 (13); 13.35 dB at 60.11 s |
  | main, 128k | 39 (0); 5.47 dB at 60.19 s | 225 (10); 13.46 dB at 60.11 s |
  | pilot, 192k / 128k | 12 (0) / 11 (0); 4.38 / 4.39 dB at 46.615 s | 147 (11) / 153 (11); 9.94 / 9.62 dB at 51.295 s |
  | cut, 192k / 128k | 4 (0) / 2 (0); 4.08 / 4.09 dB at 8.2 s | 120 (0) / 122 (0); 7.83 / 8.11 dB at 8.255 s |
  | daf bed, 192k / 128k | 393 (0) / 400 (0); 7.25 / 7.61 dB at 60.635 s | 441 (2) / 459 (2); 7.84 / 8.15 dB at 60.635 s |

- Every stop shape is sounds meeting:
  - check_music's `t_no_cut`, with the score's stems, on the decoded main: 0 stops; 13 (192k) and 10 (128k)
    interference, all at 46.2–46.8 s, where the sitar, the dayan's Sa and the room meet before the reception cut;
  - on the pilot's score: 0 stops and 11 interference (open question 10);
  - on the daf bed's wav: 0 stops and 2 interference (59.185 s, the tek and the room). Its 192k file has one stop shape
    the wav does not, at 57.97 s (5.4 dB, 27.5 dB under the band's loudest). That one is the codec's, as in open
    question 10's second half.
- The main's worst literal falls, at 59.9–60.2 s just after the final sam, are the 27 ms wave of the bell's Sa (147 and
  73 Hz) and the bayan's Pa (110 Hz). In 10 ms windows the bells stem holds near −28.5 dB and the bayan near −29 to
  −32 dB, and no stem falls. It is the case the decline itself cites.
- The decline is written and sound (R4). Its table is not the film that ships (V2).
- The sweep's literal worst on bilawal-chimes D, 27.35 dB at 0.01 s below 300 Hz, is the chime's strike thump in the
  film's first 10 ms (−59 dB below 300 Hz, 33 dB under the full band there). The full band holds: −25.7, −25.3 and
  −25.2 dB.
- The ambient bed's decline from round 1 stands. The quiet bed's master has 101 full-band stop shapes, fountain
  droplets.

### S3: the ending rings out (pass)

- The main's last 2 s, in 250 ms windows: −33.0, −33.7, −34.6, −37.4, −44.8, −55.6, −71.7 and −107.0 dB, strictly
  falling. The last 100 ms is digital zero. After the music's end (61.856 s) no window rises; the largest step is
  −0.59 dB.
  - The pilot (−32.9 to −106.6), the cut (−31.0 to −104.3) and every WhatsApp copy have the same shape.
  - The quiet bed recedes from −51.1 to −130.3 dB. The daf bed rings out from its tihai to −80.5 dB by 61.86 s and is
    digital silence from about 62.9 s.
- The fade is only a guard. The stems' sum before it falls over the last 2 s from −27.0 to −62.3 dB under its loudest
  50 ms, and its last 100 ms is 63.6 dB under. On my sweep re-runs the same last 100 ms is 52–57 dB under (bilawal D
  −52.1, mohanam G −55.0, kafi G −56.3, hijaz G −57.4).
- Nothing is sounded after the final sam but the final notes, the final bell and the tihai's last stroke:
  - the tanpura's last pluck comes before the sam (its loop stops at `t_final`), and the drone stem's largest 250 ms
    step after the sam is −0.44 dB;
  - on the harmonium presets the top voice moves to Sa on the sam itself. After it the drone only beats (its celeste
    reeds close over the last bar) and releases. On kafi G and bilawal D the drone stem dips 5–7 dB as the top note
    changes, under the final strike;
  - the rolls end by the music's end: bilawal D's last qanun roll ends at 49.85 s, before 50.0.
- The cadence. The main's sitar comes down …R G M P M G R to Sa at 59.40 s, on the sam (59.381). The tihai's last
  stroke lands on it (dayan 59.385, bayan 59.383; the daf bed's 59.387), and so does the temple bell's Sa (D3). Sa
  leads the 3 s from the sam (S1), and the last 3 s hold only Sa and Pa: 147 Hz Sa 0 dB, 73 Sa −1.5, 294 Sa −15.7 and
  220 Pa −17.5.

### S4: the accent on two cuts (pass)

- The main: `marked_cuts` is [wedding, close]. The accent stem starts at 34.6392 s and 56.9072 s, on the cuts, and the
  run stem 0.31 s before each (34.330 and 56.598 s). Both are −240 dB at haldi, mehendi, sangeet and reception. Each
  of those four cuts lands on the tala's fill: the dayan's four strokes over the last beat, the dha on the downbeat
  within ±6 ms.
- The pilot, with its stems rebuilt: accent and run only at the wedding (37.113 s) and the close (56.907 s), −240 dB
  at the other four.
- The cut: one marked cut, into the close at 4.9485 s. The accent band rises 30.7 dB there on the master.
- The mix band's rise at the main's haldi (+24.4 dB) is the tabla coming in, as in round 1.
- The picture: `invite.js` ends each arch wipe on its cut (the wipe starts `transLen` before it, 0.77 s at 97 bpm), so
  the accent lands as the card arrives. The wipe settles about two frames before the bar.

### S5: whole frames (pass)

| Film | Frames | Video (s) | Audio (s) | film.json / beats.json (s) | wav samples |
|---|---|---|---|---|---|
| main | 1946 | 64.866667 | 64.866 | 64.866667 | 3,113,600 |
| pilot | 1946 | 64.866667 | 64.866 | 64.866667 | 3,113,600 |
| cut | 387 | 12.9 | 12.9 | 12.9 | 619,200 |
| beds (three pairs) | 1946 | 64.866667 | 64.866 | 64.866667 | 3,113,600 each (music, daf, ambient) |

- 25 bars of 2.474227 s and the 3 s tail make 64.856 s, and ceil(64.856 × 30) / 30 = 64.866667. Picture and sound
  agree within 0.7 ms. Decoded, the AAC stream runs 8 ms longer (64.874667 s): the encoder's padding past the
  stream's stated length.
- Every section starts on a bar line, within 50 µs.
- make-film's warning that the wedding scene is 0.39 s short of its 8 s hold is the picture's (the bars set in
  design.json), not the sound's.

### S6: −2 dBTP on every file (pass)

| File | Integrated (target) | True peak, ebur128 | True peak, 4× / 16× numpy |
|---|---|---|---|
| main | −16.0 (−16) | −2.2 | −2.15 / −2.16 |
| main, WhatsApp | −16.0 (−16) | −2.3 | −2.32 / −2.32 |
| pilot | −16.0 (−16) | −2.8 | −2.84 / −2.85 |
| pilot, WhatsApp | −16.0 (−16) | −2.1 | −2.11 / −2.11 |
| cut | −16.0 (−16) | −2.9 | −2.91 / −2.92 |
| cut, WhatsApp | −16.0 (−16) | −2.3 | −2.26 / −2.26 |
| daf bed | −17.0 (−17) | −4.4 | −4.40 / −4.40 |
| daf bed, WhatsApp | −17.0 (−17) | −3.8 | −3.77 / −3.77 |
| quiet bed | −20.1 (−20) | −5.1 | −5.13 / −5.13 |
| quiet bed, WhatsApp | −20.0 (−20) | −4.9 | −4.88 / −4.88 |

- The beds film's main pair is byte-identical to the main film's.
- `render.cjs` measures every encode with ebur128 and redoes it with a lower limiter ceiling while it reads over
  −2.1 dBTP (`encodeSound()`). It throws on a file over −2.0 dBTP, more than 0.5 LU off target, under the opening
  margin or of the wrong length (`checkFile()`).
- The main and its WhatsApp copy are 0.6 and 0.2 dB nearer the limit than in round 1 (−2.8 and −2.5 then), and the
  pilot's WhatsApp copy is 0.11 dB inside it by 16× oversampling (V3).

### S7: check_music.py (pass)

- The sweep runs the ten presets in D and G, hijaz-qanun with both beds, and fifteen preset and key pairs. Every run
  passes. Between them they cover all 19 preset and key pairs of the 20 film blocks in `designs/*/design.json` (I
  checked). R2 is in: `raga_sam` (the 3 s from the final sam, Sa leading), `drum_partials` (each head's prime in the
  raga, and its ring after 120 ms in the raga), the second tonic, and the opening margin before and after the guard,
  with the guard's depth.
- My re-runs give the same test JSON as the fixer's: kafi-dholak G, mohanam-veena G, bilawal-chimes D and hijaz-qanun
  G, and the pairs pahadi-bansuri B♭ and yaman-sitar E.
- Its numbers against my own, on those runs:
  - openings 8.9 / 8.88 dB (kafi G), 9.9 / 9.92 (mohanam G), 9.9 / 9.85 (bilawal D) and 9.0 / 9.01 (hijaz G);
  - the last 2 s windows and the decay's largest step identical;
  - literal counts below 300 Hz identical (1130, 86, 247 and 175);
  - at the sam my peak list flags only 5 × and 7 × harmonics of notes in the raga (1468 Hz = 5 × 294 Hz on kafi and
    hijaz in G, 1028 Hz = 7 × 147 Hz on bilawal D), which `t_raga` names as harmonics.
- On the main score it agrees with my measures: opening 10.7 dB on the score (10.29 on the master), `raga_sam` and
  `raga_end` as above, `no_cut` 0 stops and 11 interference (13 on the 192k master), `ring_out` and `decay` as under
  S3.
- What it does not report is how deep and how long its interference falls are. It counts them, and the deepest are
  9–10.5 dB below 300 Hz (V1).

### Round 1's R1–R5

| | Asked | Now |
|---|---|---|
| R1 · must | the bass glides and the closed strokes on the raga | done (S1) |
| R2 · should | check_music: the sam, the drums, a second tonic, the opening before the guard | done (S7) |
| R3 · could | openings that meet the margin without the guard | done: the guard is 0 dB on every run, and bilawal-chimes opens 9.85 dB under unguarded in D (3.41 in round 1) |
| R4 · could | write down the literal test's decline | done; its table is not the film that ships (V2) |
| R5 · could | bell partials within 20 cents | done (`BELL_TOL_CENTS` 20) |

### What else the changes touched

- **In-tune sounds meeting.** With the drums on Sa and Pa (R1), more sounds share exact pitches with the drone and the
  lead. Where one starts in opposite phase to another already ringing, the band below 300 Hz drops while the full band
  holds. check_music files each one as interference (no stem stops, and the stems' sum falls with the mix), which is
  right by its rule, but it reports only the count. The deepest, below 300 Hz:

  | Run | Time | Fall in 10 ms; time 6 dB or more down | What meets |
  |---|---|---|---|
  | pahadi-bansuri B♭ (pair) | 26.64 s | 10.5 dB; 190 ms, at worst 17.4 dB down | a tanpura pluck on the dholak's bass ringing on Sa |
  | mohanam-veena D | 30.27 s | 9.4 dB | a tanpura pluck and the veena |
  | yaman-sitar D | 16.895 s | 9.3 dB | the dayan's Sa and its room |
  | hijaz-qanun D and G, daf bed | 39.755 s | 8.4 dB | the dum, the tek and their room |
  | charukeshi-santoor D | 30.235 s | 7.7 dB | a tanpura pluck on the dayan's Sa |
  | main, delivered 192k | 46.775 s | 7.2 dB; 70 ms | a sitar note leaving, the dayan's Sa and the room |
  | yaman-sitar E (pair) | 16.705 s | 7.0 dB; 70 ms | a sitar note starting on the dayan's Sa |
  | pilot | 16.73 and 26.785 s | 4.9 dB (score), 6.1 dB at 128k; 120 and 50 ms | the dayan's Sa through the sitar's and the drone's |

  Where I measured it, the full band stays within 2.2 dB of its level before. Open question 10 asks only about the
  pilot (V1).
- **The bayan's glide.** Each bayan stroke now ends on Sa or Pa, but it rises there from well below: dha and ge from
  71 Hz to 110 Hz with a 0.07 s time constant, while the fundamental decays over 0.34 s. About three quarters of the
  fundamental's energy sounds more than 20 cents flat of where it lands (115 cents flat at 120 ms). The whole-film
  scan's near peaks are this glide, at 97–108 Hz, shuddha Ma (100 Hz, m+41 c) among them, a note Yaman leaves out. In
  three windows (27.0, 29.5 and 32.0 s) the glide is the strongest peak. `raga_sam` and `drum_partials` pass it,
  because they read the ring from 120 ms on and the 3 s from the sam (V4).
- **The opening.** Every preset now opens on the arrangement alone, 8.9–13.0 dB under its loudest. Round 1's swell on
  bilawal (R3) is gone.
- **True peak.** The main's peaks are nearer −2 dBTP than in round 1 (V3).
- **The length.** The main is now 25 bars, 64.867 s (round 1: 24 bars, 62.4 s). The sound follows the bars set in
  design.json, and every length agrees (S5).

### What remains, in order

1. **V1 · should · `films-next/_music/check_music.py` `t_no_cut`; `engine-fix-sound.md` open question 10 (S2).**
   - **Problem.** In-tune sounds meet in opposite phase. The band below 300 Hz falls by up to 10.5 dB in 10 ms and
     stays 6 dB or more down for up to 190 ms (pahadi-bansuri B♭ at 26.64 s: a tanpura pluck on the dholak's bass
     ringing on Sa), while the full band holds. The sweep passes them as interference and reports only a count, and
     open question 10 shows the art director only the pilot's 4.0–4.8 dB dips at the dayan.
   - **Fix.**
     - In `t_no_cut`, give each interference row its depth and how long the band stays 6 dB or more under its level
       before, and list the five deepest in the sweep's summary.
     - Extend open question 10 with the table above, each case with a 2 s excerpt to listen to.
     - If the art director wants them gone: where a tuned stroke or pluck starts while the same pitch rings in another
       bus within 6 dB of it, start it in phase with that partial (the fixer's own idea in question 10, for the
       plucks as well as the strokes). Then re-run the sweep and the pairs and compare the depths.
2. **V2 · should · `engine-fix-sound.md`, R4's table and "Left for others (round 2)" (S2, S5).**
   - **Problem.** The "Main film, round 2" rows (11 (0), 4.57 dB; 104 (1), 7.23 dB at 192k) are the 24-bar score, not
     the 25-bar film that ships. The shipped film has 43 (0), worst 5.45 dB at 59.945 s, and 213 (13), worst 13.35 dB
     at 60.11 s, at 192k; 39 (0) and 225 (10) at 128k. So "the worst 12.03 dB becomes 7.23" and "the main film's low
     stop shapes go from 28 to 1" do not hold for it. The handover line that the main film's `music.wav` is from 01:41
     is out of date: it was scored at 03:38 and encoded at 03:40 on the final code. Only its `out/stills` (01:47) are
     from before.
   - **Fix.** Put the shipped film's rows in the table. Say that its 13 low stop shapes (46.2–46.8 s) are sounds
     meeting by the stems and that its worst fall is the 27 ms wave after the sam, so that the art director signs off
     the test on the film that ships. Correct the handover line.
3. **V3 · could · `films-next/render.cjs` `encodeSound()` (S6).**
   - **Problem.** The loop stops as soon as ebur128 reads −2.1 dBTP, on a meter that reads to 0.1 dB. The main (192k)
     is at −2.15 dBTP by 4× oversampling and −2.16 by 16×, and the pilot's WhatsApp copy at −2.11: 0.11–0.16 dB inside
     the decision, which another decoder or a platform's meter may not grant.
   - **Fix.** Aim at −2.5 dBTP and keep −2.0 as the throw: `if (m.tp <= TP_MAX - 0.5) break;` and
     `ceil -= m.tp - (TP_MAX - 0.5) + 0.05;` (or start the ceiling at −3.3). It costs at most 0.4 dB more limiting on
     the loudest peaks.
4. **V4 · could · `films-next/_music/instruments.py` `tabla()`, the bayan; open question 9 (S1).**
   - **Problem.** The bayan's glide (dha and ge from 71 to 110 Hz, `glide_t` 0.07 s against a 0.34 s decay) leaves
     about three quarters of its fundamental more than 20 cents flat, passing through shuddha Ma (100 Hz) on Yaman. A
     1 s raga scan of the main finds an off-raga peak within 6 dB in 25 of 128 windows, 24 of them gone without the
     bayan. The tests pass it because they read the ring after 120 ms.
   - **Fix.** Add the bayan to open question 9's listening check. If it sounds sour, set `glide_t` to 0.04 s (a little
     over half the energy flat instead of three quarters), or give dha and ge a smaller glide (0.55 to 0.3, from 85 Hz
     rather than 71). Either way, add the whole-film 1 s raga scan to check_music's report, reported and not judged,
     so the next change to the drums shows in it.

### Evidence

Scripts and outputs are in
`/tmp/claude-0/-home-user-Digitalshaadi/bd83a5ae-b6d9-5d02-93ec-056d4040904d/scratchpad/verify-sound-r2/`:

| What | Script | Output |
|---|---|---|
| decoded-file measures, and the daf bed's wav | `enc2.py` | `main192.json`, `main128.json`, `pilot192.json`, `pilot128.json`, `cut192.json`, `cut128.json`, `beds-main192.json`, `beds-main128.json`, `bed-daf.json`, `bed-daf-whatsapp.json`, `bed-quiet.json`, `bed-quiet-whatsapp.json`, `bed-daf-wav.json` |
| check_music on a score, or on a decoded file with the score's stems | `score_checks.py` | `main-score-checks.json`, `pilot-stems-checks.json`, `nc-main192.wav.json`, `nc-main128.wav.json` |
| the daf bed's tests with its stems | `bed_nocut.py` (the wav), `bed_nocut_wav.py` (a decoded encode) | `bed-daf-nocut.json` |
| the sweep re-run | `check_music.py` | `sweep-rerun.json`, `pairs-rerun.json`; my own measures of the same runs in `ind-*.json` |
| depth and length of the meetings | `hole.py` | |
| whole-film raga scan | `raga_scan_stems.py`, `raga_scan_detail.py` | |
| buffer cuts | `abrupt_end3.py` (tested with `mk_synth.py`, `mk_synth2.py`) | |
| stems and levels, 10 ms at a time | `stem_env.py`, `lev.py`, `after_sam.py`, `unguarded_end.py`, `onsets.py`, `notes.py` | |
| the picture around the cuts | `fdiff.py` | |

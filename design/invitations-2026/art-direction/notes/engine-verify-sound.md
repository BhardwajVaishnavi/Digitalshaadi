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

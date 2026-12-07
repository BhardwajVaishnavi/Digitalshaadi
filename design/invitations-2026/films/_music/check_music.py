# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "scipy"]
# ///
"""Sweep every score preset through the sound checks and print the result as JSON.

    uv run design/invitations-2026/films/_music/check_music.py <out-dir> [--preset a,b] [--tonic D,G] [--seed 1] [--keep]
                                                                         [--bpm 84] [--timeline open:2,close:1]
    uv run design/invitations-2026/films/_music/check_music.py <out-dir> --pairs yaman-sitar:E,kafi-dholak:C:88 [...]
    uv run design/invitations-2026/films/_music/check_music.py <out-dir> --film design/invitations-2026/films/<slug>

For each preset in score.py, in each tonic (by default D and G: the films use C, D, E, F, G, A and Bb), it writes a
small film folder, <out-dir>/<tonic>/<preset>/ (film.json: open 2 bars, card haldi 4, card wedding 4, card reception
3, close 2; open_card "wedding"), runs score.py on it with --stems (and the daf and ambient beds for hijaz-qanun), and
measures every wav it writes. --pairs runs the given preset:tonic pairs instead (preset:tonic:bpm sets a tempo).
--bpm plays every run at that tempo instead of the preset's own (the tempo check: film production may raise a film's
tempo, brief 6.3); --timeline replaces the sweep's timeline with scene:bars pairs ("open" and "close" are those
scenes, any other name a card; open:2,close:1 is a save-the-date cut with a 1-bar close). Each changes the run's
folder name (<preset>@<bpm>, <preset>~<timeline>).

--film checks a rendered film instead: its score (with stems: score.py --stems on a copy of its film.json in
<out-dir>, checked to be the film's own music.wav) and each delivered file in its out/, decoded, by the tests that
apply to a file (opening, raga_*, no_cut against the score's stems, ring_out, decay, raga_scan), with the loudness,
true peak and lengths ffmpeg reads. Only there does no_cut allow for the codec (CODEC_ALLOW_DB).

  opening   S1  the first 200 ms (each 50 ms window) at least 6 dB under the loudest 50 ms of the film; measured at
                48 kHz and as film-frames.cjs does (mono, 8 kHz). Also the margin before score.py's guard
                (open_quietly, which score.py reports): the arrangement itself must open OPEN_UNGUARDED dB under, so
                the guard is only a safety for other timelines
  raga_open S1  the strongest spectral peaks of 0.05-1.0 s (60 Hz-4 kHz, up to 12, within 24 dB of the strongest, the
                margin S1 allows a bell's partial outside the raga):
                each within 30 cents of a note of the preset's raga, or a harmonic (2nd-16th, within 15 cents) of a
                stronger peak that is (a drone's 5th and 7th harmonics are its timbre, not notes), or the bansuri
                passing through it: its stem carries the peak (within GLIDE_CARRY_DB of all the stems' level there) and
                its pitch sits within GLIDE_BAND_C cents of it GLIDE_DWELL_S or less in all, sounding as it comes in
                and as it goes out (a slur or a kan between two notes; 'glides' lists them). A note held, started or
                stopped there still fails
  raga_sam  S1  the same over the 3 s from the final sam (0.05 s after it), the cadence, where the last strokes of
                the drums ring with the final note and bell; and a peak on Sa within 10 dB of the strongest
  raga_end  F5  the same over the last 3 s, and a peak on Sa within 10 dB of the strongest: the final Sa is heard to
                the end (the bell on Pa may ring over it, but must not bury it)
  bell_partials S1  the bell stems (the opening bell and the manjira; the cut accent), whole, as a Welch average:
                every partial from 60 Hz to 16 kHz (a peak standing 10 dB over the lowest point on each side within a
                sixth of an octave) within 24 dB of the strongest lies within 20 cents of a note of the raga
                (instruments.BELL_TOL_CENTS; no harmonic excuse: a bell's partials are not harmonics). 0.68 s frames,
                the peak placed by a parabola. The ghungroo on forty strikes of it with the preset's notes
  drum_partials S1  each drum stem (score.py --stems: each head apart, with its stroke times): its prime (the
                strongest partial of the whole stem, as for the bells) in the raga; and its ring (every stroke with its
                first RING_AFTER s, 120 ms, taken out) has no partial outside the raga within 24 dB of the ring's
                strongest. A drum's inharmonic overtones are the colour of its stroke; one that still rings after
                120 ms is a note. The overtones outside the raga within 24 dB of the prime in the whole stem are
                listed ('attack_outside'). A stem with no partial passes. The daf's jingles (noise) are judged on
                forty strikes of them, as the ghungroo is: a short film's dozen leave a chance peak of the noise
                standing proud, taken for a prime
  no_cut    S2  in 10 ms windows (two phases, 5 ms apart; each channel and the mono sum), full band and below 300 Hz,
                anywhere but the last 50 ms, from a window within 40 dB of the band's loudest: no sound stops dead, a
                fall of more than 4 dB from one window to the next after the level held for 30 ms, not coming back
                within 4 dB in the next 50 ms. Each such stop is checked against the stems (the buses, the drums by
                head, the room): one that no stem makes by the same measure, while the stems' sum falls with the mix,
                is sounds meeting out of phase, reported as interference and not failed; so is one below 300 Hz whose
                stem's note glides up out of the band, its strongest partial rising 50 cents or more while its level
                holds ('glides': a flute sliding from 370 to 440 Hz falls 5.5 dB there). Every literal fall of more
                than 4 dB is counted and reported too (two notes beating, a noise's flutter, a pluck's onset thump
                fall that far without anything stopping). Each stop and each interference row has its depth (the
                lowest 10 ms window under the band's level before the fall: the mean of the three windows up to it)
                and how long the band stays 6 dB or more under that level; 'interference_deepest' lists the five
                deepest meetings (one row per moment, from whichever channel and phase is deepest; a glide is not a
                meeting, and its moment is left out), and the sweep's summary the five deepest of all its runs. On a
                decoded file (--film) the stems are the score's, and
                below 300 Hz the file's fall may exceed the stems' sum's by CODEC_ALLOW_DB more than the mix's may:
                the codec moves a 10 ms window below 300 Hz by up to that much. A mix gets no such allowance
  ring_out  S3  the last 2 s in 250 ms windows, each quieter than the one before; the last 100 ms at least 30 dB under
                the loudest 50 ms; and the same as film-frames.cjs samples it (a 50 ms window every 250 ms, at 8 kHz).
                Windows at or under -90 dBFS count as silence, which passes (the daf bed's drum stops on the sam)
  decay     S3  from the end of the last bar (music_end) to the end, no 250 ms window more than 0.5 dB louder than the
                one before: the last 3 s are decay only
  accents   S4  which cuts carry the accent (bell, cymbal or ghungroo: its stem, and a rise in its band on the mix) and
                which carry the run (its stem): only the cut into the main card's scene and the cut into the close may.
                A preset without percussion (bilawal-chimes) strikes a soft fill at every other cut (its 'fills' stem,
                SQ3): there must be one at each, at least FILL_UNDER_DB under the accent, and none at a marked cut
  after_sam S3  nothing new sounds after the final sam but the final notes: in each instrument's stem, from 0.6 s
                after the final sam (past the strike, the tihai's last stroke and a ghungroo's shake) to the end, a
                50 ms window that rises more than 3 dB over the one before is a new sound, unless it is a string's or
                a bell's own final note sounding on (its strongest partial is one the stem held in the 0.6 s from the
                sam: a qanun's or santoor's roll on the final Sa, a sitar's sympathetic swell). The room (the reverb
                of all the others) is not counted: its windows beat by up to 6 dB on a held note
  cadence   VP9 the melody cadences into the final sam: the lead's notes (its stem, a harmonic-product pitch every
                50 ms on 100 ms centred there, a note counting when it holds two steps) move through at least 3 notes
                in the bar before the sam, the last of them not Sa, and arrive on Sa within 0.1 s of the sam (its
                attack read as its own 3rd, 5th or 6th harmonic counting as the Sa), holding it to 0.5 s after;
                and the drums' last stroke lands within 30 ms of the sam, with none after it. A save-the-date cut's
                1-bar close must pass it as a 2-bar close does
  length    S5  the wav is a whole number of 30 fps frames long, and film.json and beats.json give that length
  raga_scan V4  reported, not judged: t_raga on every 1 s window of the film (0.5 s apart), on the stems' sum and on
                it without the drums: how many windows hold a peak outside the raga within 24 dB and within 6 dB of
                their strongest, and the windows within 6 dB, so a change to the drums (the bayan's glide) shows

A test fails with its numbers; the summary lists the failures. --keep leaves the film folders (they are removed
otherwise, apart from film.json, beats.json and stem_drums.json).
"""
import hashlib
import json
import math
import re
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

HERE = Path(__file__).resolve().parent
SCORE = HERE / "score.py"
sys.path.insert(0, str(HERE))
import score as S  # noqa: E402  (PRESETS, RAGAS, TONIC, scale_of)

FPS = 30
TIMELINE = [{"scene": "open", "bars": 2}, {"scene": "card", "card": "haldi", "bars": 4},
            {"scene": "card", "card": "wedding", "bars": 4}, {"scene": "card", "card": "reception", "bars": 3},
            {"scene": "close", "bars": 2}]
NOTES = "S r R g G m M P d D n N".split()


def db(x):
    return 10 * np.log10(np.asarray(x, dtype=np.float64) + 1e-20)


def win_db(x, w, offset=0):
    """mean-square level of consecutive windows of w samples, in dB (x 1-D)."""
    x = x[offset:]
    n = len(x) // w
    return db((x[:n * w].reshape(n, w) ** 2).mean(1))


def run_score(film, *extra):
    """Runs score.py; returns the JSON line it prints (with the opening margin before its guard)."""
    cmd = (["uv", "run", "--quiet", str(SCORE)] if shutil.which("uv") else [sys.executable, str(SCORE)]) + [str(film), *extra]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        raise RuntimeError(f"score.py {' '.join(extra)} failed on {film}: {r.stderr[-2000:]}")
    lines = [ln for ln in r.stdout.splitlines() if ln.strip().startswith("{")]
    return json.loads(lines[-1]) if lines else {}


def load(p):
    sr, x = wavfile.read(p)
    x = x.astype(np.float64) / (32768.0 if x.dtype == np.int16 else 1.0)
    return sr, (x if x.ndim == 2 else x[:, None])


# ------------------------------------------------------------------ the tests

OPEN_UNGUARDED = 7.5   # dB: the margin the arrangement reaches before score.py's guard (its OPEN_MARGIN_DB), so the
                       # guard does nothing on the sweep's timeline: it is a safety, not the means (R3)


def t_opening(x, sr, guard=None):
    mono = x.mean(1)
    w = win_db(mono, sr // 20)
    first, loud = float(w[:4].max()), float(w.max())
    m8 = signal.resample_poly(mono, 1, sr // 8000)          # film-frames.cjs: mono at 8 kHz, 50 ms windows
    w8 = win_db(m8, 400)
    f8, l8 = float(w8[:4].max()), float(w8.max())
    res = {"pass": first <= loud - 6 and f8 <= l8 - 6, "first_200ms_db": round(first, 1), "loudest_50ms_db": round(loud, 1),
           "margin_db": round(loud - first, 1), "margin_8k_db": round(l8 - f8, 1)}
    if guard and "open_margin_unguarded_db" in guard:   # before score.py's guard, and the dip the guard applied
        res["margin_unguarded_db"] = guard["open_margin_unguarded_db"]
        res["guard_db"] = guard["open_guard_db"]
        res["pass"] = res["pass"] and guard["open_margin_unguarded_db"] >= OPEN_UNGUARDED - 0.005
    return res


def spectral_peaks(x, sr, t0, t1, fmin=60.0, fmax=4000.0, k=12, within=30.0, sep_cents=40.0):
    seg = x[int(t0 * sr):int(t1 * sr)].mean(1)
    N = 1 << (int(np.ceil(np.log2(len(seg)))) + 1)
    X = np.abs(np.fft.rfft(seg * np.hanning(len(seg)), N))
    f = np.fft.rfftfreq(N, 1 / sr)
    i = np.where((f >= fmin) & (f <= fmax))[0]
    i = i[(X[i] > X[i - 1]) & (X[i] >= X[i + 1])]
    out = []
    for j in i[np.argsort(-X[i])]:
        if all(abs(1200 * math.log2(f[j] / f[o])) > sep_cents for o in out):
            out.append(j)
        if len(out) >= k:
            break
    ref = X[out[0]]
    return [(float(f[j]), float(20 * np.log10(X[j] / ref))) for j in out if 20 * np.log10(X[j] / ref) >= -within]


def pitch(fr, sa_hz):
    c = (1200 * math.log2(fr / sa_hz)) % 1200
    k = int(round(c / 100))
    return k % 12, c - 100 * k


def in_raga(fr, scale, sa_hz, tol=30.0):
    k, dev = pitch(fr, sa_hz)
    return k in scale and abs(dev) <= tol


def harmonic_of(fr, parents, tol=15.0):
    """The in-raga peak this one is a harmonic of (2nd to 16th, within tol cents), or None: the 5th and 7th harmonics
    of a drone's Sa and Pa (a pure third and a flat seventh) are its timbre, not notes it plays. The parent may be the
    weaker of the two (the tanpura's bridge buzz makes its upper harmonics louder than its fundamental)."""
    for fp, lp in parents:
        n = round(fr / fp)
        if 2 <= n <= 16 and abs(1200 * math.log2(fr / (n * fp))) <= tol:
            return fp, n
    return None


SA_WITHIN = 10.0   # dB: the final Sa's strongest peak in the last 3 s against the strongest peak there

# The bansuri glides: a slur takes it through the pitches between two notes (its pitch follows the notes through a 9 Hz
# low-pass), and a kan (a touch of the note above before a long note, 60 ms) turns just short of that note and comes
# back. In a 1 s window a glide's pitches add up to peaks between the notes: S03's opening (khamaj in G, at 84 and 88
# bpm) held one at 1012 Hz, Ga+42 cents, 17-21 dB under the strongest, from a kan from Sa through ma to Ga; S04's (pahadi
# in D, 88 bpm) one at 478 Hz, 23.3 dB under, from a slur from Pa to Dha. Round 2's code gave the same. They are not
# notes, so the raga windows pass them (glide_through); a note held between the raga's notes still fails
GLIDE_BAND_C = 25.0     # cents: the bansuri sits on a peak while its pitch is this close to it ...
GLIDE_DWELL_S = 0.05    # s: ... and a glide sits on it this long at most in the window, in all (the glides measured
                        # sat 5-27.5 ms; the bansuri planted on komal Ga in G, slurred in and out, sat 110 ms when held
                        # 150 ms and 65 ms when held 100 ms, and fails; held 60-80 ms it would pass as a kan does)
GLIDE_CARRY_DB = 3.0    # dB: the bansuri's stem carries a peak when its level there is this close to all the stems'
                        # (not the mix's: the mix is the stems after the master's gain, 1.2-1.7 dB over them in openings)
GLIDE_FRAME_S = 0.025   # s: its pitch is tracked in frames this long ...
GLIDE_HOP_S = 0.0025    # s: ... this far apart


def level_at(y, sr, t0, t1, fr):
    """y's level at fr (dB) in [t0, t1], read as spectral_peaks reads the mix (the same window and length)."""
    seg = y[int(t0 * sr):int(t1 * sr)]
    seg = seg.mean(1) if seg.ndim > 1 else seg
    N = 1 << (int(np.ceil(np.log2(len(seg)))) + 1)
    X = np.abs(np.fft.rfft(seg * np.hanning(len(seg)), N))
    j = int(round(fr * N / sr))
    return 20 * np.log10(X[max(0, j - 2):j + 3].max() + 1e-30)


def glide_through(y, sr, t0, t1, fr):
    """How the bansuri meets fr in [t0, t1]. y is its stem, tracked by its strongest partial within a semitone and a
    half of fr (frames GLIDE_FRAME_S long, GLIDE_HOP_S apart, while that partial is within 20 dB of its loudest there).
    Returns (whether it only passes through fr, ms within GLIDE_BAND_C cents of fr). It passes through when it sits
    there GLIDE_DWELL_S or less in all and comes in and goes out sounding each time: a note held there, or one that
    starts or stops there, does not."""
    seg = y[int(t0 * sr):int(t1 * sr)]
    seg = seg.mean(1) if seg.ndim > 1 else seg
    w, hop, N = int(GLIDE_FRAME_S * sr), int(GLIDE_HOP_S * sr), 1 << 16
    f = np.fft.rfftfreq(N, 1 / sr)
    band = np.where((f >= fr * 2 ** (-1.5 / 12)) & (f <= fr * 2 ** (1.5 / 12)))[0]
    win = np.hanning(w)
    cents, lev = [], []
    for s in range(0, len(seg) - w + 1, hop):
        X = np.abs(np.fft.rfft(seg[s:s + w] * win, N))
        j = band[np.argmax(X[band])]
        if j in (band[0], band[-1]) or X[j] <= 0:   # the band's strongest is the skirt of a partial outside it
            cents.append(np.nan)
            lev.append(-np.inf)
            continue
        a, b, c = np.log(X[j - 1:j + 2] + 1e-30)
        p = 0.5 * (a - c) / (a - 2 * b + c) if a - 2 * b + c < 0 else 0.0
        cents.append(1200 * math.log2((f[j] + p * (f[1] - f[0])) / fr))
        lev.append(20 * math.log10(X[j]))
    cents, lev = np.array(cents), np.array(lev)
    if not np.isfinite(lev).any():
        return False, 0.0
    sounding = lev >= lev.max() - 20
    on = sounding & (np.abs(np.nan_to_num(cents, nan=1e9)) <= GLIDE_BAND_C)
    if not on.any():
        return False, 0.0
    dwell = on.sum() * GLIDE_HOP_S
    i = np.where(on)[0]
    starts, ends = i[np.r_[True, np.diff(i) > 1]], i[np.r_[np.diff(i) > 1, True]]
    through = all(a > 0 and sounding[a - 1] and b + 1 < len(on) and sounding[b + 1] for a, b in zip(starts, ends))
    return bool(through and dwell <= GLIDE_DWELL_S + 1e-9), round(float(dwell) * 1000, 1)


def t_raga(x, sr, t0, t1, scale, sa_hz, sa_leads=False, within=24.0, glides=None):
    """The strongest peaks of the mix in [t0, t1] against the raga. A peak outside the raga passes only as a harmonic of
    a stronger peak that is in it (the mix carries strings and reeds, whose harmonics are not notes), or as the
    bansuri's glide: glides is ({bus: stem} of the buses the bansuri plays on, the sum of all the stems); a bus carries
    the peak (its level there within GLIDE_CARRY_DB of the sum's) and its pitch only passes through it
    (glide_through)."""
    rows, bad, excused, glided = [], [], [], []
    pk = spectral_peaks(x, sr, t0, t1, within=within)
    parents = [(f, l) for f, l in spectral_peaks(x, sr, t0, t1, k=40, within=45.0) if in_raga(f, scale, sa_hz)]
    for fr, lv in pk:
        k, dev = pitch(fr, sa_hz)
        rows.append(f"{fr:.0f} Hz {NOTES[k]}{dev:+.0f}c {lv:.1f} dB")
        if in_raga(fr, scale, sa_hz):
            continue
        h = harmonic_of(fr, parents)
        if h:
            excused.append(f"{rows[-1]} = {h[1]} x {h[0]:.0f} Hz")
            continue
        g = None
        if glides:
            buses, whole = glides
            all_at = level_at(whole, sr, t0, t1, fr)
        for bus, y in (glides[0] if glides else {}).items():
            if level_at(y, sr, t0, t1, fr) >= all_at - GLIDE_CARRY_DB:
                ok, ms = glide_through(y, sr, t0, t1, fr)
                g = (bus, ok, ms)
                break
        if g and g[1]:
            glided.append(f"{rows[-1]} = the bansuri's glide ({g[0]}): {g[2]:g} ms within {GLIDE_BAND_C:g} c")
        else:
            bad.append(rows[-1] + (f" (the bansuri's, {g[2]:g} ms within {GLIDE_BAND_C:g} c)" if g else ""))
    res = {"pass": not bad, "window_s": [round(t0, 2), round(t1, 2)], "peaks": rows, "outside": bad, "harmonics": excused}
    if glides is not None:
        res["glides"] = glided
    if sa_leads:   # the final Sa is heard to the end: a peak on Sa within SA_WITHIN dB of the strongest
        sa_pk = [lv for fr, lv in pk if pitch(fr, sa_hz)[0] == 0 and abs(pitch(fr, sa_hz)[1]) <= 30]
        res["sa_db"] = round(max(sa_pk), 1) if sa_pk else None
        res["sa_heard"] = bool(sa_pk) and max(sa_pk) >= -SA_WITHIN
        res["pass"] = res["pass"] and res["sa_heard"]
    return res


PROUD_DB = 10.0           # a partial stands this far over its surroundings ...
PROUD_SPAN = 2 ** (1 / 6)  # ... within a sixth of an octave of it
MERGE_CENTS = 40.0        # and a weaker peak this close to a stronger partial is part of it (a sidelobe, a ripple)


def partial_lines(y, sr):
    """Every partial of y's spectrum from 60 Hz to 16 kHz, as (Hz, PSD in dB), strongest first: a Welch average (0.68 s
    frames), so a short ping's spectral skirt is smooth; a peak standing PROUD_DB proud (lines_of); a weaker one within
    MERGE_CENTS of a stronger one dropped; placed between bins by a parabola through the bin and its neighbours."""
    f, P = signal.welch(y, sr, nperseg=32768, noverlap=24576)
    return lines_of(f, 10 * np.log10(P + 1e-30))


def _nearest_higher(a, step):
    """For each bin, the nearest bin on one side (step -1: below, +1: above) that is higher than it (-1 or len(a): none)."""
    n = len(a)
    out = np.full(n, -1 if step < 0 else n)
    st = []
    for i in (range(n) if step < 0 else range(n - 1, -1, -1)):
        while st and a[st[-1]] <= a[i]:
            st.pop()
        if st:
            out[i] = st[-1]
        st.append(i)
    return out


def _range_min(a):
    """A sparse table of minima: query(lo, hi) is min(a[lo:hi]) for arrays of non-empty ranges."""
    levels = [a]
    while 2 ** len(levels) <= len(a):
        p, k = levels[-1], 2 ** (len(levels) - 1)
        levels.append(np.minimum(p[:-k], p[k:]))
    width = len(a)
    tab = np.full((len(levels), width), np.inf)
    for k, lv in enumerate(levels):
        tab[k, :len(lv)] = lv

    def query(lo, hi):
        k = np.floor(np.log2(np.maximum(hi - lo, 1))).astype(int)
        return np.minimum(tab[k, lo], tab[k, hi - 2 ** k])
    return query


def lines_of(f, Pd):
    """The partials of a power spectrum (Pd in dB on the bins f), as partial_lines finds them: the local maxima from
    60 Hz to 16 kHz that stand PROUD_DB proud within a sixth of an octave either side, in either of two ways.
    - Its prominence, as a map's: over the higher of its two cols, each the lowest point between it and the nearest
      higher point on that side (or the sixth of an octave, if none is nearer).
    - The highest point within the sixth of an octave either side, over the lowest point on one side or the other: a
      gliding drum's settled pitch has its glide smeared just under it, so its col on that side is high.
    Round 1 measured against the whole band (its edges padded at -400 dB): the top of a noise band (the daf's
    jingles, a hiss) always stood out and counted. Round 2's first version took every peak over the lowest point on
    one side: a ripple on the skirt of a ping or of a vibrato's hump counted (the ghungroo's 4594 Hz, 17 dB under
    its pitch 105 Hz away, from forty strikes)."""
    i = np.where((f >= 60) & (f <= 16000))[0]
    i = i[(Pd[i] > Pd[i - 1]) & (Pd[i] >= Pd[i + 1])]
    if not len(i):
        return []
    lo = np.searchsorted(f, f[i] / PROUD_SPAN)
    hi = np.searchsorted(f, f[i] * PROUD_SPAN, side="right")
    below, above = _nearest_higher(Pd, -1)[i], _nearest_higher(Pd, +1)[i]
    rmin = _range_min(Pd)
    l0 = np.maximum(lo, below + 1)          # the col below: from the nearer of the higher point and the span's edge
    r1 = np.minimum(hi, above)              # the col above, likewise (exclusive)
    col_lo = np.where(l0 < i, rmin(np.minimum(l0, i - 1), i), Pd[i])
    col_hi = np.where(i + 1 < r1, rmin(np.minimum(i + 1, r1 - 1), r1), Pd[i])
    highest = (below < lo) & (above >= hi)
    ok = (Pd[i] - np.maximum(col_lo, col_hi) >= PROUD_DB) | (highest & (Pd[i] - np.minimum(col_lo, col_hi) >= PROUD_DB))
    keep = i[ok]
    out = []
    for j in sorted(keep, key=lambda j: -Pd[j]):
        fq = float(f[j] + (f[1] - f[0]) * 0.5 * (Pd[j - 1] - Pd[j + 1]) / (Pd[j - 1] - 2 * Pd[j] + Pd[j + 1]))
        if all(abs(1200 * math.log2(fq / g)) > MERGE_CENTS for g, _ in out):
            out.append((fq, float(Pd[j])))
    return out


def partial_peaks(y, sr, sa_hz=None, within=24.0):
    """The partials of y (partial_lines) within `within` dB of the strongest, as (Hz, dB under the strongest), strongest
    first, up to 16."""
    lines = partial_lines(y, sr)
    if not lines:
        return []
    top = lines[0][1]
    return [(fq, lv - top) for fq, lv in lines if lv >= top - within][:16]


def row_of(fr, lv, sa_hz):
    k, dev = pitch(fr, sa_hz)
    return f"{fr:.0f} Hz {NOTES[k]}{dev:+.0f}c {lv:.1f} dB"


RING_AFTER = 0.12   # s: a drum's overtone that has died this long after its stroke is the stroke's colour, not a note


def stroke_spectrum(y, sr, onsets, skip=0.0, nfft=65536):
    """A drum stem's power spectrum (dB) as the sum of its strokes' own: each stroke from `skip` s after it to the next
    stroke on the same head (at most nfft samples, 1.37 s), weighted by a window, its power scaled by the window's (a
    periodogram, as Welch's average takes one, so a stroke counts by its length) and summed. Two things a plain average
    of the stem would show are not the drum's: strokes struck in phase (score.py) beat with the rhythm, which puts
    sidebands a few hertz either side of the head's pitch (11 Hz from a fill at 5.6 strokes a second, 20 dB down on the
    dayan); and a cut puts a window's sidelobes beside it. The windows:
    - the whole stroke (skip 0): a 5 ms rise (the stroke starts there itself), level to its middle, then falling to zero
      along a raised cosine;
    - the ring (skip > 0), which the cut at `skip` would start abruptly: rising along a raised cosine over its first
      quarter and falling along one over the rest. With the whole stroke's window, rings of 0.22 s (strokes 0.34 s
      apart, the mridangam's right head) showed sidelobes 8 Hz either side of the pitch, 15-22 dB down, as partials 45
      cents off; this one shows none within 40 dB.
    Scaled by the windows' sums instead (each stroke's mean amplitude, every stroke alike), the bayan's shortest strokes,
    all glide, pulled its prime to Ma."""
    on = sorted(set(onsets))
    acc = np.zeros(nfft // 2 + 1)
    rise = int(0.005 * sr)
    for k, t in enumerate(on):
        a = max(0, int(round((t + skip) * sr)))
        b = min(len(y), a + nfft, int(round(on[k + 1] * sr)) if k + 1 < len(on) else len(y))
        m = b - a
        if m < 4 * rise:
            continue
        w = np.ones(m)
        if skip > 0:
            r = m // 4
            w[:r] = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, r))
            w[r:] = 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, m - r))
        else:
            w[:rise] = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, rise))
            fall = m // 2
            w[-fall:] = 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, fall))
        acc += np.abs(np.fft.rfft(y[a:b] * w, nfft)) ** 2 / (w ** 2).sum()
    return np.fft.rfftfreq(nfft, 1 / sr), 10 * np.log10(acc + 1e-30)


def t_drum_partials(where, scale, sa_hz, within=24.0):
    """S1 on the drums (struck instruments too): each drum stem (score.py --stems, a head apart) and its stroke times
    (stem_drums.json), as the sum of its strokes' spectra (stroke_spectrum).
    - The prime, the strongest partial of the strokes whole, lies in the raga (as a bell's: within 30 cents).
    - The ring: the strokes without their first RING_AFTER s. No partial of it outside the raga may come within
      `within` dB of the prime (the two summed alike, so they compare): an overtone outside the raga must have died by
      RING_AFTER, or sit `within` dB under the prime.
    The overtones outside the raga within `within` dB of the prime in the whole strokes, the colour of the strokes, are
    listed as 'attack_outside'. 'welch_prime' is the stem's strongest partial as partial_peaks finds it (a plain
    average of the stem, the measure the bells use). The daf's jingles are measured on forty strikes of them
    (jingle_events), not on the stem."""
    parts = sorted(where.glob("stem_drums-*.wav"))
    if not parts:
        return {"pass": None, "note": "no drum in this preset"}
    onp = where / "stem_drums.json"
    onsets = json.loads(onp.read_text()) if onp.exists() else {}
    res = {"pass": True, "ring_after_s": RING_AFTER}
    for p in parts:
        part = p.stem[len("stem_drums-"):]
        sr, y = load(p)
        y = y.mean(1)
        on = onsets.get(part) or [0.0]       # no stroke times: the stem as one stroke
        row = {"strokes": len(onsets.get(part, []))}
        if part == "jingles":   # the daf's jingles, a noise band: judged on forty strikes of them (jingle_events)
            sr, y, on = jingle_events()
            row["measured_on"] = f"{len(on)} strikes of the daf's jingles"
        lines = lines_of(*stroke_spectrum(y, sr, on))
        wp = partial_peaks(y, sr)
        row["welch_prime"] = row_of(*wp[0], sa_hz) if wp else None
        if not lines:   # noise only (the daf's jingles): nothing to tune
            row.update({"pass": True, "partials": [], "note": "no partial: a noise band"})
            res[part] = row
            continue
        top = lines[0][1]
        whole = [(fr, lv - top) for fr, lv in lines if lv >= top - within][:16]
        prime_ok = in_raga(whole[0][0], scale, sa_hz)
        ring = [(fr, lv - top) for fr, lv in lines_of(*stroke_spectrum(y, sr, on, RING_AFTER))][:16]
        row.update({"prime": row_of(*whole[0], sa_hz), "prime_in_raga": prime_ok,
                    "partials": [row_of(fr, lv, sa_hz) for fr, lv in whole],
                    "attack_outside": [row_of(fr, lv, sa_hz) for fr, lv in whole if not in_raga(fr, scale, sa_hz)],
                    "ring": [row_of(fr, lv, sa_hz) for fr, lv in ring if lv >= -within - 12],
                    "ring_outside": [row_of(fr, lv, sa_hz) for fr, lv in ring if lv >= -within and not in_raga(fr, scale, sa_hz)]})
        row["pass"] = bool(prime_ok and not row["ring_outside"])
        res["pass"] = res["pass"] and row["pass"]
        res[part] = row
    return res


def ghungroo_events(scale, sa_hz, reps=40):
    """The ghungroo as the score strikes it (score.py: 0.5 s, 70 pings a second, on the raga's notes in octaves 7-9 of
    Sa), struck `reps` times: two strikes in a film leave its noise (the jingle's hiss) too few frames to average, and
    its chance peaks stand 10 dB proud; forty show the pings' pitches alone."""
    import instruments as I
    I.seed(7)
    notes = [sa_hz * 2 ** (o + p / 12) for o in range(3, 6) for p in scale]
    return np.concatenate([np.concatenate([I.ghungroo(0.5, 70, 0.9, notes), np.zeros(I.SR // 4)]) for _ in range(reps)])


def jingle_events(reps=40):
    """The daf's jingles as the score strikes them (instruments.daf: white noise band-passed 5-11 kHz, dying in 0.05 s),
    struck `reps` times 0.65 s apart: (sr, signal, strike times). A short film strikes them too few times to average
    their noise, and a chance peak of it stands PROUD_DB proud and is taken for the prime (hijaz in D, 3-bar cuts,
    round 3: 6123 Hz in the score at 80 bpm, 12 strikes; 9599 Hz in the daf bed at every tempo). Of twenty draws of 8
    strikes, 19 showed such a line; of 12, 2; of 16 or more, none. Forty show that there is no partial to tune."""
    I = S.I
    I.seed(7)
    x = [I.daf("tek", heads=True)["jingles"] for _ in range(reps)]
    step = max(len(j) for j in x) + I.SR // 4
    y = np.zeros(step * reps)
    for k, j in enumerate(x):
        y[k * step:k * step + len(j)] = j
    return I.SR, y, [k * step / I.SR for k in range(reps)]


BELL_TOL = S.I.BELL_TOL_CENTS   # cents: a bell's partial is in the raga this close to a note of it (R5: 20, not 30)


def t_bell_partials(film, scale, sa_hz, cues=None, within=24.0):
    """S1 on the bells themselves: the spectrum of the bell stems (the opening bell and the manjira; the cut accent; the
    fill at the other cuts), every partial from 60 Hz to 16 kHz within `within` dB of the strongest must lie within
    BELL_TOL cents of a note of the raga (no harmonic excuse: a bell's partials are not harmonics). The ghungroo is
    judged on forty strikes of it (ghungroo_events)."""
    res = {"pass": True}
    for name in ("bells", "accents", "fills"):
        st = stem_level(film, name)
        if st is None or not np.any(st[1]):
            continue
        sr, y = st
        how = "stem"
        if name == "accents" and ((cues or {}).get("accent") or {}).get("kind") == "ghungroo":
            y, how = ghungroo_events(scale, sa_hz), "40 strikes of the ghungroo with this raga's notes"
        pk = partial_peaks(y, sr, sa_hz, within)
        rows = [row_of(f_, l, sa_hz) for f_, l in pk]
        out = [r for (f_, l), r in zip(pk, rows) if not in_raga(f_, scale, sa_hz, BELL_TOL)]
        res[name] = {"measured_on": how, "peaks": rows, "outside": out}
        res["pass"] = res["pass"] and not out
    if len(res) == 1:
        res["pass"] = None
        res["note"] = "no bell in this preset"
    return res


FLOOR_DB = 40.0   # no_cut judges a fall only where the window it falls from is within this many dB of the loudest
                  # 10 ms window in that band: below it a sound is inaudible under the music (and two quiet sounds
                  # beating, or a reverb tail rounding to zero in 16 bits, is not a cut)


GLIDE_CENTS = 50.0   # no_cut, below 300 Hz: a stem's strongest partial rising this much through a fall is a note gliding


def glides_up(z, sr, t):
    """True when z (one channel of a stem, full band) is a note gliding up and out of the low band at t: over the 30 ms
    before t and the 40 ms after it, its strongest partial between 150 Hz and 1.2 kHz (43 ms frames, 10 ms apart) rises
    by GLIDE_CENTS or more, never by more than 3 semitones from one frame to the next nor falling more than 30 cents, and
    its level holds within 4 dB of where it was at t. The low band's filter (4th order Butterworth, run forwards and
    backwards) is 8 dB down at 370 Hz and 13.5 dB at 440 Hz: a flute sliding from one to the other falls 5.5 dB below
    300 Hz, while its note goes on (pahadi in A, 1.59 s). A sound that stops, or one that stops while another goes on
    in the same stem, does not rise steadily and hold."""
    n = 2048
    win = np.hanning(n)
    f = np.fft.rfftfreq(n, 1 / sr)
    band = (f >= 150) & (f <= 1200)
    fr, lv = [], []
    for j in range(-3, 5):
        c = int(round((t + j * 0.01) * sr))
        seg = z[c - n // 2:c + n // 2] if c >= n // 2 else np.zeros(0)
        if len(seg) < n:
            return False
        X = np.abs(np.fft.rfft(seg * win)) + 1e-12
        i = int(np.argmax(np.where(band, X, 0)))
        a, b, cc = np.log(X[i - 1:i + 2])
        fr.append((i + 0.5 * (a - cc) / (a - 2 * b + cc)) * sr / n)
        lv.append(10 * np.log10(np.mean(seg ** 2) + 1e-20))
    steps = 1200 * np.log2(np.array(fr[1:]) / np.array(fr[:-1]))
    rise = 1200 * np.log2(fr[-1] / fr[0])
    return bool(rise >= GLIDE_CENTS and np.all(steps <= 300) and np.all(steps >= -30) and min(lv[3:]) >= lv[3] - 4.0)


CODEC_ALLOW_DB = 5.0   # no_cut on a decoded file (--film), below 300 Hz: AAC at 128k moves a 10 ms window there by up to
                       # 4.9 dB (round 2, the pilot's WhatsApp copy), so there the file's fall may exceed the stems' sum's
                       # by this much more than the mix's may. The mix itself gets no such allowance (SQ10, V1)
DEEP_SPAN_S = 0.6      # no_cut: how long after a fall its depth and its time 6 dB under are followed
SAME_MOMENT_S = 0.025  # rows this close in time (other channels, the other phase) are one meeting in the deepest lists


def hole(d, k):
    """The fall from window k to k+1 of the 10 ms levels d (dB): (its depth, its time under). The band's level before
    it is the mean of windows k-2..k; the time under is how long the band then stays 6 dB or more under that level
    (followed up to DEEP_SPAN_S), and the depth how far under it the lowest window of that time goes (the next window
    alone, when the band never stays 6 dB under). The verifier's hole.py, round 2."""
    ref = float(np.mean(d[max(0, k - 2):k + 1]))
    n, top = 0, min(len(d), k + 1 + int(round(DEEP_SPAN_S * 100)))
    while k + 1 + n < top and d[k + 1 + n] <= ref - 6.0:
        n += 1
    return round(ref - float(np.min(d[k + 1:k + 1 + max(n, 1)])), 2), n * 10


def deepest(rows, n=5):
    """The n deepest rows (depth_db), one per moment: a row within SAME_MOMENT_S of a deeper one is the same meeting.
    A glide (a stem's note rising out of the band, 'stems_gliding_up') is not a meeting and is left out, with every row
    within SAME_MOMENT_S of one: the same fall read in another channel or phase, where the gliding stem falls less than
    the 4 dB that marks it. The bansuri's line leaving the band below 300 Hz goes as deep as the sounds meeting do
    (pahadi in B flat, 0.665 s: 11.8 dB and 100 ms 6 dB under; at 0.67 s, the other phase, 10.5 dB and 70 ms)."""
    gl = [r["t"] for r in rows if r.get("stems_gliding_up")]
    out = []
    for r in sorted((r for r in rows if all(abs(r["t"] - g) >= SAME_MOMENT_S for g in gl)), key=lambda r: -r["depth_db"]):
        if all(abs(r["t"] - o["t"]) >= SAME_MOMENT_S for o in out):
            out.append(r)
        if len(out) >= n:
            break
    return out


def t_no_cut(x, sr, stems=None, codec_allow=0.0):
    """S2 on the mix. 'literal': every fall of more than 4 dB from one 10 ms window to the next (from a window within
    FLOOR_DB of the band's loudest). 'stops': those of them that are a sound stopping dead: the level had held for the
    30 ms before (no window quieter than 4 dB under the one it falls from) and does not come back within 4 dB of it in
    the next 50 ms. A noise's own flutter and the thump at a pluck's onset fall and come back, or fall with nothing
    held before them; a bell's buffer ending holds, falls and stays down.
    stems ({name: samples x 2}, score.py --stems: each bus at the gain the dry mix gives it, and the room, the
    reverb's share; they sum to the mix as it enters the master chain) sort the stops: a stop that no instrument's
    stem (within 30 dB of the loudest stem there) makes by the same measure -- held, falling more than 4 dB, staying
    down -- while the stems' own sum falls with the mix (to within 2 dB), is sounds meeting, not a sound stopping: a
    drum's ring decaying through a held note of the same pitch; two notes a fourth apart, whose sum repeats at their
    difference, slower than 10 ms; a pluck's thump on a quiet bass, falling back as it came; the room's tail, a noise
    whose 10 ms level flutters by 5 dB and more (a reverb cannot stop). It is reported as 'interference'. Below 300 Hz
    a stem that falls so because its note glides up out of the band (glides_up) is not stopping either: such stops are
    counted as 'glides', and reported with the interference. The test passes when no other stop falls more than 4 dB.
    Every stop and interference row has its depth and its time 6 dB or more under (hole); 'interference_deepest' lists
    the five deepest meetings. codec_allow (dB, decoded files only): below 300 Hz the fall may exceed the stems' sum's
    by this much more."""
    lo_sos = signal.butter(4, 300, "lowpass", fs=sr, output="sos")
    w = sr // 100
    tail = int(0.05 * sr)
    res = {"pass": True}
    names = sorted(stems) if stems else []
    for band in ("full", "below_300hz"):
        y = x if band == "full" else signal.sosfiltfilt(lo_sos, x, axis=0)
        chans = [y[:, c] for c in range(y.shape[1])] + ([y.mean(1)] if y.shape[1] > 1 else [])
        ys = {}
        if names:
            for nm in names:
                z = stems[nm] if band == "full" else signal.sosfiltfilt(lo_sos, stems[nm], axis=0)
                ys[nm] = [z[:, c] for c in range(z.shape[1])] + ([z.mean(1)] if z.shape[1] > 1 else [])
        lit, n_lit, found = (0.0, 0.0), 0, []
        for ci, ch in enumerate(chans):
            for off in (0, w // 2):
                d = win_db(ch[:len(ch) - tail], w, off)
                fall = d[:-1] - d[1:]
                floor = max(-80.0, float(d.max()) - FLOOR_DB)
                fall[d[:-1] < floor] = 0
                ds = None
                for k in np.where(fall > 4.0)[0]:
                    t = (off + (k + 1) * w) / sr
                    n_lit += 1
                    if fall[k] > lit[0]:
                        lit = (float(fall[k]), t)
                    held = k >= 3 and np.all(d[k - 3:k] >= d[k] - 4.0)
                    back = np.any(d[k + 1:k + 6] >= d[k] - 4.0)
                    if not held or back:
                        continue
                    row = {"t": round(t, 3), "fall_db": round(float(fall[k]), 2),
                           "chan": ["L", "R", "mono"][ci] if len(chans) == 3 else "mono", "interference": False}
                    row["depth_db"], row["under_6db_ms"] = hole(d, k)
                    if names:
                        if ds is None:
                            ds = {nm: win_db(ys[nm][ci][:len(ch) - tail], w, off) for nm in names}
                            ds["(sum)"] = win_db(sum(ys[nm][ci] for nm in names)[:len(ch) - tail], w, off)
                        top = max(ds[nm][k] for nm in names)
                        present = [nm for nm in names if ds[nm][k] >= top - 30.0]
                        row["stem_falls_db"] = {nm: round(float(ds[nm][k] - ds[nm][k + 1]), 1) for nm in present}
                        stopping = [nm for nm in present if nm != "room" and ds[nm][k] - ds[nm][k + 1] > 4.0
                                    and np.all(ds[nm][k - 3:k] >= ds[nm][k] - 4.0) and not np.any(ds[nm][k + 1:k + 6] >= ds[nm][k] - 4.0)]
                        if band != "full" and stopping:
                            gliding = [nm for nm in stopping if glides_up(
                                stems[nm][:, ci] if ci < stems[nm].shape[1] else stems[nm].mean(1), sr, t)]
                            if gliding:
                                row["stems_gliding_up"] = gliding
                                stopping = [nm for nm in stopping if nm not in gliding]
                        sum_fall = float(ds["(sum)"][k] - ds["(sum)"][k + 1])
                        row["stems_stopping"] = stopping
                        row["stems_sum_fall_db"] = round(sum_fall, 1)
                        allow = codec_allow if band != "full" else 0.0
                        row["interference"] = bool(not stopping and sum_fall >= fall[k] - 2.0 - allow)
                    found.append(row)
        found.sort(key=lambda r: -r["fall_db"])
        real = [r for r in found if not r["interference"]]
        inter = [r for r in found if r["interference"]]
        res[band] = {"stops_worst_db": real[0]["fall_db"] if real else 0.0, "stops_at_s": real[0]["t"] if real else 0.0,
                     "stops": real[:6], "stops_count": len(real), "interference_count": len(inter),
                     "glides": sum(1 for r in inter if r.get("stems_gliding_up")),
                     "interference_worst": inter[:3], "interference_deepest": deepest(inter),
                     "literal_worst_db": round(lit[0], 2), "literal_at_s": round(lit[1], 3), "literal_count": n_lit}
        if codec_allow and band != "full":
            res[band]["codec_allow_db"] = codec_allow
        res["pass"] = res["pass"] and not real
    return res


SILENT_DB = -90.0   # a window this quiet is silence: a bed whose drum has stopped "falls" no further


def falling(q):
    q = np.asarray(q)
    return bool(np.all((np.diff(q) < 0) | ((q[1:] <= SILENT_DB) & (q[:-1] <= SILENT_DB))))


def t_ring_out(x, sr):
    mono = x.mean(1)
    loud = float(win_db(mono, sr // 20).max())
    last = mono[-2 * sr:]
    q = win_db(last, sr // 4)
    falls = falling(q)
    end = float(db((mono[-sr // 10:] ** 2).mean()))
    m8 = signal.resample_poly(mono, 1, sr // 8000)          # film-frames.cjs: 50 ms windows at 8 kHz, every 5th of the last 40
    w8 = win_db(m8, 400)
    ff = w8[-40:][4::5]
    ff_falling = falling(ff)
    ff_last = float(w8[-2:].max())
    return {"pass": falls and end <= loud - 30 and ff_falling and ff_last < float(w8.max()) - 30,
            "last_2s_250ms_db": [round(float(v), 1) for v in q], "last_100ms_under_loudest_db": round(loud - end, 1),
            "film_frames_last_2s_db": [round(float(v), 1) for v in ff], "film_frames_ends_quiet": ff_last < float(w8.max()) - 30}


def t_decay(x, sr, music_end):
    seg = x[int(music_end * sr):].mean(1)
    q = win_db(seg, sr // 4)
    dq = np.diff(q)
    dq[(q[1:] <= SILENT_DB) & (q[:-1] <= SILENT_DB)] = 0.0
    rise = float(np.max(dq)) if len(q) > 1 else 0.0
    return {"pass": rise <= 0.5, "from_s": round(music_end, 3), "windows_db": [round(float(v), 1) for v in q],
            "largest_rise_db": round(rise, 2)}


def stem_level(film, name):
    p = film / "audio" / f"stem_{name}.wav"
    if not p.exists():
        return None
    sr, y = load(p)
    return sr, y.mean(1)


FILL_UNDER_DB = 9.0   # the fill at an unmarked cut (bilawal-chimes, SQ3) peaks at least this far under the accent
                      # (score.py strikes it FILL_UNDER_DB 10 under; a dB for the bells' different partials)


def stem_hit(st, t0, t1):
    """The level of a stem in [t0, t1] against its own peak (dB), and whether it sounds there (within 40 dB)."""
    ssr, y = st
    pk = np.abs(y).max() + 1e-12
    hit = np.sqrt(np.mean(y[max(0, int(t0 * ssr)):int(t1 * ssr)] ** 2)) / pk
    return round(float(20 * np.log10(hit + 1e-12)), 1), bool(hit > 10 ** (-40 / 20))


def t_accents(film, x, sr, beats, cfg):
    """Which cuts carry the accent and the run. The accent and run stems (score.py --stems) say it directly; the mix
    says it through a rise in the accent's band around its prime (or 7-12 kHz for the ghungroo). A preset with a fill
    (cues 'fill') must strike it at every unmarked cut, at none of the marked ones, FILL_UNDER_DB under the accent."""
    secs = beats["sections"]
    main = cfg.get("open_card", "wedding")
    allowed = {round(s["t"], 4) for s in secs[1:] if s["scene"] == "close" or (s["scene"] == "card" and s["name"] == main)}
    cues = beats.get("cues", {})
    acc = cues.get("accent") or {}
    f_acc, kind = acc.get("hz"), acc.get("kind")
    st_acc, st_run, st_fill = stem_level(film, "accents"), stem_level(film, "runs"), stem_level(film, "fills")
    if st_fill is not None and not np.any(st_fill[1]):
        st_fill = None
    want_fill = bool(cues.get("fill"))
    no_fill, fill_marked = [], []
    mono = x.mean(1)
    f, tt, Z = signal.stft(mono, sr, nperseg=4096, noverlap=4096 - 480)
    P = np.abs(Z) ** 2
    if kind == "ghungroo":
        band = (f >= 7000) & (f <= 12000)
    elif f_acc:
        band = (f >= f_acc * 0.985) & (f <= f_acc * 1.015)
    else:
        band = None
    beat = beats["period"]
    rows, bad = [], []
    for s in secs[1:]:
        t = s["t"]
        row = {"cut": s["name"], "t": round(t, 3), "allowed": round(t, 4) in allowed}
        if band is not None:
            bp = P[band].sum(0)
            pre = np.median(bp[(tt >= t - 0.65) & (tt <= t - 0.15)])
            post = np.median(bp[(tt >= t + 0.15) & (tt <= t + 0.65)])
            row["mix_band_rise_db"] = round(float(db(post) - db(pre)), 1)
        if st_acc:
            row["accent_stem_db"], row["accent"] = stem_hit(st_acc, t - 0.12, t + 0.3)
        if st_run:
            row["run_stem_db"], row["run"] = stem_hit(st_run, t - beat * 0.5 - 0.03, t + 0.05)
        if st_fill:
            row["fill_stem_db"], row["fill"] = stem_hit(st_fill, t - 0.12, t + 0.3)
        if (row.get("accent") or row.get("run")) and not row["allowed"]:
            bad.append(row["cut"])
        if want_fill and not row["allowed"] and not row.get("fill"):
            no_fill.append(row["cut"])
        if row.get("fill") and row["allowed"]:
            fill_marked.append(row["cut"])
        rows.append(row)
    res = {"pass": not bad, "accent_kind": kind, "accent_hz": f_acc, "cuts": rows, "marked_but_not_allowed": bad}
    if want_fill or st_fill:
        res["fill"] = {"kind": (cues.get("fill") or {}).get("kind"), "hz": (cues.get("fill") or {}).get("hz"),
                       "unmarked_without_fill": no_fill, "marked_with_fill": fill_marked}
        if st_fill and st_acc and np.any(st_acc[1]):
            under = float(20 * np.log10((np.abs(st_acc[1]).max() + 1e-12) / (np.abs(st_fill[1]).max() + 1e-12)))
            res["fill"]["under_accent_db"] = round(under, 1)
            res["fill"]["pass"] = bool(not no_fill and not fill_marked and under >= FILL_UNDER_DB)
        else:
            res["fill"]["pass"] = bool(not no_fill and not fill_marked)
        res["pass"] = res["pass"] and res["fill"]["pass"]
    if st_acc is None and st_run is None:
        res["pass"] = None
        res["note"] = "no accent or run stem (score.py without them): judged on the mix band only"
    return res


AFTER_SAM_FROM = 0.6   # s after the final sam: past the strike on it, the tihai's last stroke and a ghungroo's shake
AFTER_SAM_RISE = 3.0   # dB: a stem's 50 ms window rising more than this over the one before is a sound starting
AFTER_SAM_HELD = ("lead", "lead_b", "drone", "bells")   # stems whose final notes may sound on (a roll, a swell)
AFTER_SAM_CENTS = 30.0   # a rise whose strongest partial is this close to one the stem held from the sam is that note


def t_after_sam(stems, sr, t_final):
    """S3 by instrument: nothing new sounds after the final sam but the final notes (the verifier's round-2 reading).
    In each stem (mono, 50 ms windows) from AFTER_SAM_FROM after the final sam to the end, counting only windows within
    FLOOR_DB of the stems' sum's loudest 50 ms, a window rising more than AFTER_SAM_RISE dB over the one before is a
    sound starting. In a drum, accent, fill or run stem every such rise is a new sound. In a string, drone or bell stem
    it is the final note sounding on (a roll's strokes on the final Sa, a sympathetic swell) when its strongest partial
    (100 ms from the rise) is within AFTER_SAM_CENTS of one of the stem's partials in the AFTER_SAM_FROM from the sam;
    otherwise a new note. The room is skipped: it is the reverb of the others, and beats by up to 6 dB on a held
    note. Reports each stem's largest rise and the new sounds."""
    if not stems:
        return {"pass": None, "note": "no stems"}
    w = sr // 20
    total = sum(stems.values())
    floor = float(win_db(total.mean(1), w).max()) - FLOOR_DB
    k0 = int(math.ceil((t_final + AFTER_SAM_FROM) * sr / w))
    res = {"pass": True, "from_s": round(k0 * w / sr, 3), "largest_rise_db": {}, "final_note_rises": {}, "new": []}
    for nm, y in sorted(stems.items()):
        if nm == "room":
            continue
        d = win_db(y.mean(1), w)[k0:]
        if len(d) < 2:
            continue
        r = np.diff(d)
        r[d[1:] < floor] = -np.inf
        j = int(np.argmax(r))
        if not np.isfinite(r[j]):
            continue
        res["largest_rise_db"][nm] = [round(float(r[j]), 2), round((k0 + j + 1) * w / sr, 2)]
        rises = np.where(r > AFTER_SAM_RISE)[0]
        if not len(rises):
            continue
        held = []
        if nm in AFTER_SAM_HELD and float(np.abs(y[int(t_final * sr):int((t_final + AFTER_SAM_FROM) * sr)]).max()) > 0:
            held = [f for f, _ in spectral_peaks(y, sr, t_final, t_final + AFTER_SAM_FROM, fmax=8000.0, k=16, within=40.0)]
        n_final = 0
        for i in rises:
            t = (k0 + i + 1) * w / sr
            top = spectral_peaks(y, sr, t, t + 0.1, fmax=8000.0, k=1)
            fr = top[0][0] if top else 0.0
            if fr and any(abs(1200 * math.log2(fr / h)) <= AFTER_SAM_CENTS for h in held):
                n_final += 1
            else:
                res["new"].append({"stem": nm, "t": round(t, 2), "rise_db": round(float(r[i]), 2),
                                   "hz": round(fr, 1)})
                res["pass"] = False
        if n_final:
            res["final_note_rises"][nm] = n_final
    return res


CADENCE_NEAR = 0.1    # s: the lead arrives on the final Sa this close to the final sam
CADENCE_STROKE = 0.03  # s: the tihai's last stroke lands this close to it


HARMONIC_ATTACK = (3, 5, 6)   # an attack read as its own 3rd, 5th or 6th harmonic (t_cadence) ...
ATTACK_CENTS = 30.0           # ... within this many cents of it


def f0_track(y, sr, t0, t1, hop=0.05, span=0.1, fmin=70.0, fmax=2500.0):
    """The pitch of a melodic stem every `hop` s from t0 to t1, each read on the `span` s centred there, by the
    harmonic product spectrum (the product of the spectrum and its 2x to 5x compressions peaks at the fundamental, which
    a plucked string's strongest partial often is not). A window with nothing in it gives None.
    Five terms, not three: with three, a bright attack read as its own 3rd harmonic for 150 ms (the sitar's final Sa
    in E, its 5th and 6th harmonics the strongest: yaman-sitar in E failed the cadence, arriving 0.143 s late), and the
    readings named the score's own note (stem_align.json, the string-led runs of the sweep, 12131 windows) in 91.7% of
    the windows; with five, 94.7%. Centred, not from the time: a window that ends in the first 13 ms of a pluck could
    read the pluck, 0.09 s before it sounded (hijaz-qanun in G, with five terms: Sa read from 0.107 s before the sam)."""
    out = []
    z = y.mean(1) if y.ndim == 2 else y
    n, N = int(span * sr), 1 << 15
    f = np.fft.rfftfreq(N, 1 / sr)
    band = (f >= fmin) & (f <= fmax)
    t = t0
    while t <= t1 + 1e-9:
        a = int(round((t - span / 2) * sr))
        seg = z[a:a + n] if a >= 0 else z[:0]
        if len(seg) < n or not np.any(seg):
            out.append((round(t, 3), None))
        else:
            X = np.abs(np.fft.rfft(seg * np.hanning(n), N))
            L = len(X) // 5
            hps = X[:L] * X[::2][:L] * X[::3][:L] * X[::4][:L] * X[::5][:L]
            k = int(np.argmax(np.where(band[:L], hps, 0)))
            out.append((round(t, 3), float(f[k]) if hps[k] > 0 else None))
        t += hop
    return out


def t_cadence(stems, sr, t_final, bar_t, sa_hz, drum_onsets=None):
    """VP9: the film cadences into its final sam (a save-the-date cut's 1-bar close as a 2-bar close does). On the
    lead's stem: its notes in the bar before the sam (each pitch held for at least two 50 ms steps, as sargam) move
    through at least 3 notes and do not sit on Sa at the end; it holds Sa from within CADENCE_NEAR of the sam to 0.5 s
    after. The drums' last stroke (stem_drums.json) lands within CADENCE_STROKE of the sam, and no stroke follows.
    The Sa's first readings may be one of its own harmonics, its attack (HARMONIC_ATTACK, within ATTACK_CENTS): they
    count as the Sa. The sitar's final Sa reads as its 3rd harmonic (Pa) for its first 100 ms even with five terms, and
    arrived 0.093 s after the sam in D and in E (with them counted, 0.007 s before it)."""
    lead = (stems or {}).get("lead")
    if lead is None:
        return {"pass": None, "note": "no lead stem"}
    track = f0_track(lead, sr, t_final - bar_t, t_final + 0.6)
    names = []
    for t, fr in track:
        names.append((t, None if fr is None else NOTES[pitch(fr, sa_hz)[0]]))
    before = [nm for t, nm in names if t < t_final - 0.05 and nm]
    phrase = []
    for i, nm in enumerate(before):          # a note counts when it holds for two steps (a pluck's attack is one)
        if i + 1 < len(before) and before[i + 1] == nm and (not phrase or phrase[-1] != nm):
            phrase.append(nm)
    first = None
    for i, (t, nm) in enumerate(names):
        if t >= t_final - 0.3 and all(n2 == "S" for t2, n2 in names[i:] if t2 <= t_final + 0.5):
            first = i
            break
    sa_from = None
    if first is not None:
        f_s = float(np.median([fr for t2, fr in track[first:] if fr and t2 <= t_final + 0.5]))
        j = first
        while j > 0 and track[j - 1][0] >= t_final - 0.3 and track[j - 1][1] and \
                min(abs(1200 * np.log2(track[j - 1][1] / (h * f_s))) for h in HARMONIC_ATTACK) <= ATTACK_CENTS:
            j -= 1
        sa_from = track[j][0]
    res = {"approach": " ".join(phrase), "approach_notes": len(set(phrase)),
           "arrives_on_sa_s": sa_from, "final_sam_s": round(t_final, 3)}
    ok = len(set(phrase)) >= 3 and (not phrase or phrase[-1] != "S") and sa_from is not None \
        and abs(sa_from - t_final) <= CADENCE_NEAR
    if drum_onsets:
        last = max(max(v) for v in drum_onsets.values() if v)
        res["last_stroke_s"] = round(last, 3)
        ok = ok and abs(last - t_final) <= CADENCE_STROKE
    res["pass"] = bool(ok)
    return res


def t_raga_scan(stems, sr, scale, sa_hz, x=None):
    """V4, reported and not judged: t_raga on every 1 s window of the film, 0.5 s apart, on the stems' sum and on it
    without the drums (on the mix when there are no stems): how many windows hold a peak outside the raga (not a
    harmonic of one in it) within 24 dB of their strongest, how many within 6 dB, and those windows. The verifier's
    raga_scan_stems.py, round 2 (the main film: 25 of 128 windows within 6 dB, 24 of them gone without the bayan)."""
    if stems:
        whole = sum(stems.values())
        variants = {"stems": whole}
        drums = [k for k in stems if k.startswith("drums")]
        if drums:
            variants["without_drums"] = whole - sum(stems[k] for k in drums)
    else:
        variants = {"mix": x}
    res = {"pass": None, "window_s": 1.0, "hop_s": 0.5}
    for name, y in variants.items():
        T = len(y) / sr
        n = bad = 0
        near = []
        t = 0.0
        while t + 1.0 <= T + 1e-9:
            r = t_raga(y, sr, t, t + 1.0, scale, sa_hz)
            n += 1
            if not r["pass"]:
                bad += 1
                close = [o for o in r["outside"] if float(re.search(r"(-?[\d.]+) dB", o).group(1)) >= -6.0]
                if close:
                    near.append(f"{t:.1f} s: " + ", ".join(close))
            t += 0.5
        res[name] = {"windows": n, "outside_within_24db": bad, "outside_within_6db": len(near), "near": near}
    return res


def t_length(film, x, sr, beats):
    cfg = json.loads((film / "film.json").read_text())
    n = len(x)
    frames = n * FPS / sr
    dur_f, dur_b = cfg.get("duration"), beats.get("duration")
    ok = abs(frames - round(frames)) < 1e-6 and dur_f is not None and abs(dur_f * FPS - round(frames)) < 1e-3 \
        and dur_b is not None and abs(dur_b * FPS - round(frames)) < 1e-3
    return {"pass": bool(ok), "samples": n, "frames": round(frames, 4), "film_json_duration": dur_f, "beats_duration": dur_b}


# ------------------------------------------------------------------ the sweep

def drum_onsets_of(where):
    f = where / "stem_drums.json"
    return json.loads(f.read_text()) if f.exists() else None


def bansuri_stems(P, stems):
    """t_raga's glides: the stems of the buses the bansuri plays on (the lead, lead_b) and the sum of all the stems, or
    None when it does not play."""
    buses = {b: stems[b] for b, (inst, _) in (("lead", P["lead"]), ("lead_b", P["lead_b"]))
             if inst == "bansuri" and stems and b in stems}
    return (buses, sum(stems.values())) if buses else None


def score_tests(film, P, tonic, guard=None):
    """The tests on a scored film folder (score.py --stems has run on it): its music.wav, stems and beats.json."""
    cfg = json.loads((film / "film.json").read_text())
    beats = json.loads((film / "beats.json").read_text())
    scale = S.scale_of(P["raga"])
    sa_hz = 440.0 * 2 ** ((S.TONIC[tonic] - 69) / 12)
    t_final = beats["downbeats"][-2]                 # the final sam: the last bar's downbeat
    sr, x = load(film / "audio" / "music.wav")
    stems = {p.stem[5:]: load(p)[1] for p in sorted((film / "audio").glob("stem_*.wav"))}
    fl = bansuri_stems(P, stems)
    tests = {
        "opening": t_opening(x, sr, guard),
        "raga_open": t_raga(x, sr, 0.05, 1.0, scale, sa_hz, glides=fl),
        "raga_sam": t_raga(x, sr, t_final + 0.05, t_final + 3.0, scale, sa_hz, sa_leads=True, glides=fl),
        "raga_end": t_raga(x, sr, len(x) / sr - 3.0, len(x) / sr - 0.05, scale, sa_hz, sa_leads=True, glides=fl),
        "bell_partials": t_bell_partials(film, scale, sa_hz, beats.get("cues")),
        "drum_partials": t_drum_partials(film / "audio", scale, sa_hz),
        "no_cut": t_no_cut(x, sr, stems),
        "ring_out": t_ring_out(x, sr),
        "decay": t_decay(x, sr, beats["music_end"]),
        "accents": t_accents(film, x, sr, beats, cfg),
        "after_sam": t_after_sam(stems, sr, t_final),
        "cadence": t_cadence(stems, sr, t_final, beats["bar"], sa_hz, drum_onsets_of(film / "audio")),
        "length": t_length(film, x, sr, beats),
        "raga_scan": t_raga_scan(stems, sr, scale, sa_hz, x),
    }
    return {"raga": P["raga"], "tonic": tonic, "sa_hz": round(sa_hz, 2), "bpm": beats["bpm"],
            "bars": len(beats["downbeats"]) - 1, "duration": beats["duration"], "tests": tests}, (sr, x, beats, scale, sa_hz, t_final)


def bed_tests(film, beats, x, bed_guard, scale, sa_hz, t_final, beds):
    out = {}
    for b in beds:
        sr, y = load(film / "audio" / f"bed-{b}.wav")
        bed_stems = {p.stem[5:]: load(p)[1] for p in sorted((film / "audio" / f"bed-{b}").glob("stem_*.wav"))}
        nc = t_no_cut(y, sr, bed_stems or None)
        if b == "ambient":   # S2's 10 ms test declined for the fountain (engine-fix-sound.md): reported, not judged
            nc.update({"pass": None, "note": "not judged: the bed is noise and droplets, with nothing to stop; stationary "
                       "noise with its own spectrum makes such stops below 300 Hz, and its full-band ones are the "
                       "droplets' own decay (a 1 kHz bubble falls 7.6 dB in 10 ms)"})
        bt = {"opening": t_opening(y, sr, bed_guard.get(b) if b == "daf" else None), "no_cut": nc,
              "ring_out": t_ring_out(y, sr),
              "decay": t_decay(y, sr, beats["music_end"]),
              "length": {"pass": len(y) == len(x), "samples": len(y), "score_samples": len(x)}}
        if b == "daf":   # the daf alone, in the raga's tuning: its heads, and its last strokes from the final sam
            bt["drum_partials"] = t_drum_partials(film / "audio" / "bed-daf", scale, sa_hz)
            bt["raga_sam"] = t_raga(y, sr, t_final + 0.05, t_final + 3.0, scale, sa_hz)
            bt["after_sam"] = t_after_sam(bed_stems, sr, t_final)
        out[b] = bt
    return out


def fails_of(res):
    fails = [k for k, v in res["tests"].items() if v.get("pass") is False]
    fails += [f"{b}.{k}" for b, bt in res.get("beds", {}).items() for k, v in bt.items() if v.get("pass") is False]
    return fails


def parse_timeline(spec):
    """'open:2,haldi:4,close:1' -> a film.json timeline ("open" and "close" are those scenes, any other name a card)."""
    tl = []
    for part in spec.split(","):
        name, bars = part.split(":")
        tl.append({"scene": name, "bars": int(bars)} if name in ("open", "close") else
                  {"scene": "card", "card": name, "bars": int(bars)})
    return tl


def run_label(preset, tonic, bpm=None, timeline=None):
    tag = f"@{bpm:g}" if bpm else ""
    if timeline:
        tag += "~" + "-".join(f"{s.get('card') or s['scene']}{s['bars']}" for s in timeline)
    return tonic + tag


def check_preset(out, preset, tonic, seed, bpm=None, timeline=None):
    film = out / tonic / (preset + run_label(preset, "", bpm, timeline))
    if film.exists():
        shutil.rmtree(film)
    film.mkdir(parents=True)
    P = S.PRESETS[preset]
    music = {"preset": preset, "tonic": tonic, "seed": seed, **({"bpm": bpm} if bpm else {})}
    cfg = {"title": f"sweep {preset}", "slug": f"sweep-{preset}", "open_card": "wedding", "close_card": "wedding",
           "music": music, "timeline": timeline or TIMELINE}
    beds = ["daf", "ambient"] if preset == "hijaz-qanun" else []
    if beds:
        cfg["beds"] = beds
    (film / "film.json").write_text(json.dumps(cfg, indent=1))
    guard = run_score(film, "--stems")
    bed_guard = {b: run_score(film, "--bed", b, "--stems") for b in beds}
    res, (sr, x, beats, scale, sa_hz, t_final) = score_tests(film, P, tonic, guard)
    if beds:
        res["beds"] = bed_tests(film, beats, x, bed_guard, scale, sa_hz, t_final, beds)
    res["fails"] = fails_of(res)
    res["pass"] = not res["fails"]
    return res


# ------------------------------------------------------------------ a rendered film (--film)

LUFS = {"music": -16.0, "daf": -17.0, "ambient": -20.0}   # render.cjs: the score, the daf bed, the quiet bed
TP_MAX = -2.0     # dBTP: render.cjs throws over this (its encodes aim at -2.5)


def ff_measure(f):
    """Integrated loudness and true peak as render.cjs measures them (ffmpeg ebur128, peak=true), and the lengths."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(f), "-vn", "-af", "ebur128=peak=true", "-f", "null",
                        "-"], capture_output=True, text=True)
    s = r.stderr[r.stderr.rfind("Summary:"):]
    i, p = re.search(r"I:\s+(-?[\d.]+) LUFS", s), re.search(r"Peak:\s+(-?[\d.]+) dBFS", s)
    q = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,duration",
                        "-of", "json", str(f)], capture_output=True, text=True)
    info = json.loads(q.stdout or "{}")
    dur = {st["codec_type"]: float(st.get("duration", "nan")) for st in info.get("streams", [])}
    return {"lufs": float(i.group(1)) if i else None, "tp": float(p.group(1)) if p else None,
            "container_s": float(info.get("format", {}).get("duration", "nan")), "video_s": dur.get("video"),
            "audio_s": dur.get("audio")}


def decode(f, wav):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(f), "-map", "0:a:0", "-ac", "2", "-ar", "48000",
                    "-c:a", "pcm_f32le", str(wav)], check=True)
    return load(wav)


def check_film(out, src):
    """--film: the rendered film in src. Its film.json is scored again with stems in <out>/<slug>/ (and its music.wav
    compared with the film's own, so the stems are this film's score); then every file in its out/ is decoded and
    tested as a delivered file. Only here does no_cut allow for the codec (CODEC_ALLOW_DB below 300 Hz)."""
    cfg = json.loads((src / "film.json").read_text())
    mus = cfg.get("music", {})
    preset, tonic = mus.get("preset", "yaman-sitar"), mus.get("tonic", "D")
    P = S.PRESETS[preset]
    film = out / src.name
    if film.exists():
        shutil.rmtree(film)
    film.mkdir(parents=True)
    (film / "film.json").write_text(json.dumps(cfg, indent=1, ensure_ascii=False))
    beds = [b for b in cfg.get("beds", []) if b in ("daf", "ambient")]
    guard = run_score(film, "--stems")
    bed_guard = {b: run_score(film, "--bed", b, "--stems") for b in beds}
    res, (sr, x, beats, scale, sa_hz, t_final) = score_tests(film, P, tonic, guard)
    if beds:
        res["beds"] = bed_tests(film, beats, x, bed_guard, scale, sa_hz, t_final, beds)
    md5 = lambda p: hashlib.md5(p.read_bytes()).hexdigest() if p.exists() else None
    same = md5(film / "audio" / "music.wav") == md5(src / "audio" / "music.wav")
    res["score_is_the_films"] = same
    res["fails"] = fails_of(res) + ([] if same else ["score_is_the_films"])
    stems = {p.stem[5:]: load(p)[1] for p in sorted((film / "audio").glob("stem_*.wav"))}
    files = {}
    for f in sorted((src / "out").glob("*.mp4")):
        kind = "daf" if "-daf" in f.stem else "ambient" if "-quiet" in f.stem else "music"
        st = stems if kind == "music" else {p.stem[5:]: load(p)[1] for p in sorted((film / "audio" / "bed-daf").glob(
            "stem_*.wav"))} if kind == "daf" else None
        m = ff_measure(f)
        sr, y = decode(f, film / f"{f.stem}.wav")
        y = y[:len(x)] if len(y) >= len(x) else np.concatenate([y, np.zeros((len(x) - len(y), y.shape[1]))])
        dur = cfg.get("duration")
        lengths_ok = dur is not None and all(v is not None and abs(v - dur) <= 1 / FPS + 0.025
                                             for v in (m["container_s"], m["video_s"], m["audio_s"]))
        nc = t_no_cut(y, sr, st or None, codec_allow=CODEC_ALLOW_DB)
        if kind == "ambient":
            nc.update({"pass": None, "note": "not judged (the fountain: see the beds)"})
        ft = {"loudness": {"pass": bool(m["lufs"] is not None and abs(m["lufs"] - LUFS[kind]) <= 0.5 and m["tp"] is not None
                                        and m["tp"] <= TP_MAX), "lufs": m["lufs"], "true_peak_dbtp": m["tp"],
                           "wanted": f"{LUFS[kind]} LUFS +-0.5, {TP_MAX} dBTP or under"},
              "lengths": {"pass": bool(lengths_ok), "film_json": dur, **{k: m[k] for k in ("container_s", "video_s", "audio_s")}},
              "opening": t_opening(y, sr), "no_cut": nc, "ring_out": t_ring_out(y, sr),
              "decay": t_decay(y, sr, beats["music_end"])}
        if kind == "music":
            fl = bansuri_stems(P, st)
            ft.update({"raga_open": t_raga(y, sr, 0.05, 1.0, scale, sa_hz, glides=fl),
                       "raga_sam": t_raga(y, sr, t_final + 0.05, t_final + 3.0, scale, sa_hz, sa_leads=True, glides=fl),
                       "raga_end": t_raga(y, sr, len(y) / sr - 3.0, len(y) / sr - 0.05, scale, sa_hz, sa_leads=True,
                                          glides=fl),
                       "raga_scan": t_raga_scan(None, sr, scale, sa_hz, y)})
        ft["fails"] = [k for k, v in ft.items() if isinstance(v, dict) and v.get("pass") is False]
        files[f.name] = ft
        res["fails"] += [f"{f.name}.{k}" for k in ft["fails"]]
        (film / f"{f.stem}.wav").unlink()
    res["files"] = files
    res["pass"] = not res["fails"]
    return res


def deepest_of(report):
    """The five deepest interference meetings of all the runs (score and beds; and decoded files, with --film)."""
    rows = []
    for p, rs in report["presets"].items():
        for lab, r in rs.items():
            srcs = [("score", r["tests"]["no_cut"])] + [(f"bed {b}", bt["no_cut"]) for b, bt in r.get("beds", {}).items()]
            srcs += [(name, ft["no_cut"]) for name, ft in r.get("files", {}).items()]
            for what, nc in srcs:
                for band in ("full", "below_300hz"):
                    for row in nc.get(band, {}).get("interference_deepest", []):
                        rows.append({"run": f"{p}:{lab}", "of": what, "band": band, "t": row["t"], "chan": row["chan"],
                                     "fall_db": row["fall_db"], "depth_db": row["depth_db"],
                                     "under_6db_ms": row["under_6db_ms"]})
    out = []
    for r in sorted(rows, key=lambda r: -r["depth_db"]):
        if all(not (r["run"] == o["run"] and r["of"] == o["of"] and abs(r["t"] - o["t"]) < SAME_MOMENT_S) for o in out):
            out.append(r)
        if len(out) >= 5:
            break
    return out


def main():
    args = sys.argv[1:]
    if not args or args[0].startswith("--"):
        sys.exit(__doc__)
    out = Path(args[0]).resolve()
    out.mkdir(parents=True, exist_ok=True)

    def opt(name, default):
        return args[args.index(name) + 1] if name in args else default

    seed = int(opt("--seed", "1"))
    if "--film" in args:
        src = Path(opt("--film", "")).resolve()
        r = check_film(out, src)
        preset = json.loads((src / "film.json").read_text()).get("music", {}).get("preset", "yaman-sitar")
        report = {"out": str(out), "film": str(src), "presets": {preset: {src.name: r}}}
        report["summary"] = {src.name: "pass" if r["pass"] else "FAIL " + ", ".join(r["fails"])}
        report["interference_deepest"] = deepest_of(report)
        report["pass"] = r["pass"]
        print(json.dumps(report, indent=1, ensure_ascii=False))
        return
    bpm = float(opt("--bpm", "0")) or None
    timeline = parse_timeline(opt("--timeline", "")) if "--timeline" in args else None
    if "--pairs" in args:
        runs = []
        for pr in opt("--pairs", "").split(","):
            if pr:
                bits = pr.split(":")
                runs.append((bits[0], bits[1], float(bits[2]) if len(bits) > 2 else bpm))
    else:
        runs = [(p, t, bpm) for t in opt("--tonic", "D,G").split(",") for p in opt("--preset", ",".join(S.PRESETS)).split(",")]
    for p, t, _ in runs:
        if p not in S.PRESETS or t not in S.TONIC:
            sys.exit(f"unknown preset or tonic: {p}:{t}")
    report = {"out": str(out), "runs": [f"{p}:{t}" + (f":{b:g}" if b else "") for p, t, b in runs], "seed": seed,
              "timeline": [f"{s.get('card') or s['scene']} {s['bars']}" for s in (timeline or TIMELINE)], "presets": {}}
    for p, t, b in runs:
        lab = run_label(p, t, b, timeline)
        report["presets"].setdefault(p, {})[lab] = check_preset(out, p, t, seed, b, timeline)
        if "--keep" not in args:
            for f in (out / t / (p + run_label(p, "", b, timeline)) / "audio").rglob("*.wav"):
                f.unlink()
    report["summary"] = {p: {lab: ("pass" if r["pass"] else "FAIL " + ", ".join(r["fails"])) for lab, r in rs.items()}
                         for p, rs in report["presets"].items()}
    report["interference_deepest"] = deepest_of(report)
    report["pass"] = all(r["pass"] for rs in report["presets"].values() for r in rs.values())
    print(json.dumps(report, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    main()

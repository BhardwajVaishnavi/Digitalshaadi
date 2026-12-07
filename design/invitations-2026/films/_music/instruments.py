"""Instruments for the invitation film scores: every sound is synthesised here.

Nothing is sampled or copied. Strings are Karplus-Strong physical models, drums are tuned
membrane modes plus noise, the flute is additive synthesis with breath. Same seed, same audio.
48 kHz, mono float arrays unless a function says stereo.
"""
from functools import lru_cache

import numpy as np
from scipy import signal

SR = 48000
_rng = np.random.default_rng(1)


def seed(n):
    global _rng
    _rng = np.random.default_rng(n)


def rnd():
    return _rng


def tv(n):
    return np.arange(n) / SR


def ns(sec):
    return max(1, int(round(sec * SR)))


def filt(x, kind, f, order=2):
    return signal.sosfilt(signal.butter(order, f, btype=kind, fs=SR, output="sos"), x)


def peq(x, f0, gain_db, q=1.0):
    A = 10 ** (gain_db / 40)
    w = 2 * np.pi * f0 / SR
    al = np.sin(w) / (2 * q)
    b = np.array([1 + al * A, -2 * np.cos(w), 1 - al * A])
    a = np.array([1 + al / A, -2 * np.cos(w), 1 - al / A])
    return signal.lfilter(b / a[0], a / a[0], x)


def shelf(x, f0, gain_db, high=True):
    """RBJ shelving EQ (S = 1)."""
    A = 10 ** (gain_db / 40)
    w = 2 * np.pi * f0 / SR
    c, s = np.cos(w), np.sin(w)
    al = s / 2 * np.sqrt(2)
    sq = 2 * np.sqrt(A) * al
    if high:
        b = [A * ((A + 1) + (A - 1) * c + sq), -2 * A * ((A - 1) + (A + 1) * c), A * ((A + 1) + (A - 1) * c - sq)]
        a = [(A + 1) - (A - 1) * c + sq, 2 * ((A - 1) - (A + 1) * c), (A + 1) - (A - 1) * c - sq]
    else:
        b = [A * ((A + 1) - (A - 1) * c + sq), 2 * A * ((A - 1) - (A + 1) * c), A * ((A + 1) - (A - 1) * c - sq)]
        a = [(A + 1) + (A - 1) * c + sq, -2 * ((A - 1) + (A + 1) * c), (A + 1) + (A - 1) * c - sq]
    b, a = np.array(b), np.array(a)
    return signal.lfilter(b / a[0], a / a[0], x)


def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def fade_tail(x, sec=0.02):
    n = min(len(x), ns(sec))
    x[-n:] *= np.linspace(1, 0, n)
    return x


def release(x, sec):
    """End a sound the way a hand stops it: the last `sec` seconds fall to silence along a raised cosine, so nothing
    stops dead (a struck bell or drum never does: research brief A25)."""
    n = min(len(x), ns(sec))
    if n > 1:
        x[-n:] *= 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, n))
    return x


def in_raga(hz, sa, scale, tol=30.0):
    """True if a frequency lies within `tol` cents of a note of the raga (scale: pitch classes above Sa, 0-11)."""
    c = (1200 * np.log2(hz / sa)) % 1200
    k = int(round(c / 100))
    return (k % 12) in scale and abs(c - 100 * k) <= tol


def raga_hz(near, sa, notes=(0, 7)):
    """The note of the raga nearest to `near` Hz (by default Sa or Pa, which every raga here has): for tuning a drum
    head or a cymbal that would otherwise sit at a fixed frequency, outside the raga in most keys."""
    best = None
    for oc in range(-5, 5):
        for k in notes:
            f = sa * 2 ** (oc + k / 12)
            if best is None or abs(np.log2(f / near)) < abs(np.log2(best / near)):
                best = f
    return best


# ------------------------------------------------------------------ strings (Karplus-Strong)

def _ks(f, dur, excitation, decay, bright, damp_hi=0.5):
    """Linear Karplus-Strong through lfilter (fast): a delay line of L + frac samples with a
    two-point loss filter. decay = seconds to -60 dB at the fundamental."""
    n = ns(dur)
    P = SR / f
    L = int(P - 0.5)
    frac = P - 0.5 - L
    g = 10 ** (-3 / (decay * f))
    # loss filter (1-d)/2... blended with the fractional delay: taps at L, L+1, L+2
    d = damp_hi
    loop = np.convolve([1 - frac, frac], [d, 1 - d]) * g
    a = np.zeros(L + 3)
    a[0] = 1
    a[L:L + 3] -= loop
    x = np.zeros(n)
    e = excitation[:n]
    x[:len(e)] = e
    y = signal.lfilter([1.0], a, x)
    # brightness: a gentle lowpass on the output, tracking pitch
    y = filt(y, "lowpass", min(SR * 0.45, f * (4 + 26 * bright)), 1)
    return y


def _pluck_excite(f, bright, pos=0.13, rng=None):
    rng = rng or rnd()
    P = int(SR / f)
    noise = rng.standard_normal(P)
    noise = filt(noise, "lowpass", 1500 + 9000 * bright, 1)
    # pluck position: a comb that removes harmonics with a node at the pluck point
    k = max(1, int(pos * P))
    ex = noise.copy()
    ex[k:] -= noise[:-k]
    ex -= ex.mean()
    return ex / (np.abs(ex).max() + 1e-9)


def _hammer_excite(f, bright, rng=None):
    rng = rng or rnd()
    # a hard wooden mallet: a very short pulse, a little rebound and some contact noise
    w = max(2, ns(0.00007 + 0.00025 * (1 - bright)))
    ham = np.hanning(w * 2 + 2)[1:-1]
    P = int(SR / f)
    ex = np.zeros(max(P, len(ham) * 3))
    ex[:len(ham)] += ham
    k = int(0.31 * P)
    if k + len(ham) < len(ex):
        ex[k:k + len(ham)] -= 0.45 * ham     # the hammer strikes a point on the string, not the end
    ex[:P] += 0.18 * filt(rng.standard_normal(P), "highpass", 2000, 1)
    ex -= ex.mean()
    return ex / (np.abs(ex).max() + 1e-9)


def jawari(y, amount, f):
    """The buzzing bridge of sitar and tanpura, approximated: harmonics from a soft clipper that
    grow with amplitude, passed through a slowly sweeping formant so the buzz 'swirls'."""
    if amount <= 0:
        return y
    pk = np.abs(y).max() + 1e-9
    z = y / pk
    nl = np.tanh(3.2 * z) - z * 0.85
    nl = filt(nl, "highpass", max(900, f * 3), 2)
    n = len(y)
    fc = np.geomspace(1600, 4200, n)
    out = np.zeros(n)
    blk = 256
    zi = None
    for s in range(0, n, blk):
        f0 = fc[min(s + blk // 2, n - 1)]
        sos = signal.butter(1, [f0 * 0.6, min(f0 * 1.7, SR * 0.45)], btype="band", fs=SR, output="sos")
        if zi is None:
            zi = signal.sosfilt_zi(sos) * 0
        out[s:s + blk], zi = signal.sosfilt(sos, nl[s:s + blk], zi=zi)
    env = np.abs(signal.hilbert(z)) if n < 400000 else np.abs(z)
    env = filt(env, "lowpass", 30, 1)
    return y + amount * pk * (out * 0.6 + nl * 0.25) * np.clip(env, 0, 1)


KINDS = ("sitar", "tanpura", "veena", "tumbi", "santoor", "qanun")
STRUCK_DAMP = 0.4   # the santoor's and the qanun's loop damping (damp_hi): the strings score.py rolls


def roll_period(m):
    """Seconds per cycle of a santoor or qanun note as its Karplus-Strong loop sounds it: the loop runs 0.5 - damp_hi
    samples longer than the nominal period (0.1 sample: 2.4 cents flat at 660 Hz). score.py lands each stroke of a roll
    a whole number of these after the first, so the strokes ring in phase with the string."""
    return (SR / midi_hz(m) + 0.5 - STRUCK_DAMP) / SR


@lru_cache(maxsize=512)
def _string(kind, m, dur, variant, sustain=1.0):
    f = midi_hz(m)
    rng = np.random.default_rng(int(m) * 1009 + variant * 7919 + KINDS.index(kind) * 104729)
    s = sustain                    # > 1 lets the note ring longer: the final note, left undamped, its sympathetic strings ringing
    dt = 1.0 / s ** 2              # and its courses ring in tune: their slow beat would swell and fade over the ring-out
    if kind == "sitar":
        y = _ks(f, dur, _pluck_excite(f, 0.75, 0.1, rng), decay=2.6 * s, bright=0.55, damp_hi=0.42)
        y = jawari(y, 0.55, f)
    elif kind == "tanpura":
        y = _ks(f, dur, _pluck_excite(f, 0.35, 0.22, rng), decay=6.0 * s, bright=0.3, damp_hi=0.48)
        y = jawari(y, 0.85, f)
    elif kind == "veena":
        y = _ks(f, dur, _pluck_excite(f, 0.55, 0.18, rng), decay=3.2 * s, bright=0.4, damp_hi=0.45)
        y = jawari(y, 0.25, f)
    elif kind == "tumbi":
        y = _ks(f, dur, _pluck_excite(f, 0.95, 0.06, rng), decay=0.9 * s, bright=0.9, damp_hi=0.35)
        y = jawari(y, 0.35, f)
    elif kind == "santoor":
        y = sum(_ks(f * det, dur, _hammer_excite(f, 0.8, rng), decay=2.4 * s, bright=0.75, damp_hi=STRUCK_DAMP)
                for det in (1 - 0.0011 * dt, 1 + 0.0009 * dt))
        y = peq(y, 2600, 2.5, 0.8)
    elif kind == "qanun":
        y = sum(_ks(f * det, dur, _pluck_excite(f, 0.7, 0.12, rng), decay=1.8 * s, bright=0.65, damp_hi=STRUCK_DAMP)
                for det in (1 - 0.0006 * dt, 1, 1 + 0.0007 * dt))
    else:
        raise ValueError(kind)
    y = y - y.mean()
    # a string sounds nothing below its fundamental: the pluck's or hammer's first period carries a thump down there,
    # which at a note's onset falls away in 10 ms like a cut; take it out under half the fundamental
    y = filt(y, "highpass", 0.5 * f, 2)
    y *= 1 - np.exp(-tv(len(y)) / 0.0006)
    # the note's buffer ends with a damping over its last quarter (at least 50 ms), so a short ring (a roll stroke, a
    # run note, a grace note) dies away instead of stopping while it is still sounding
    return release(y / (np.abs(y).max() + 1e-9), max(0.05, 0.25 * dur))


def string(kind, m, dur=2.0, vel=1.0, variant=0, sustain=1.0):
    """A plucked/hammered string note (cached by pitch and variant)."""
    y = _string(kind, int(round(m)), round(dur, 2), variant % 3, round(sustain, 2)).copy()
    # softer strokes are darker
    if vel < 0.85:
        y = filt(y, "lowpass", 2500 + 9000 * vel, 1)
    return y * vel


# ------------------------------------------------------------------ flute (bansuri)

def bansuri(events, total, breath=0.07, vib_cents=14, vib_hz=5.1):
    """events: list of (start_s, dur_s, midi, vel, slur[, release_s]). One continuous breath line: glides
    between slurred notes, kan (grace) notes, vibrato that grows on held notes, breath noise. A note that is not
    slurred into the next ends on a short breath release; release_s, when given, is a longer diminuendo to silence
    inside the note (the final note of a film)."""
    n = ns(total)
    t = tv(n)
    pitch = np.full(n, np.nan)
    vib = np.zeros(n)
    amp = np.zeros(n)
    for i, ev in enumerate(events):
        s, d, m, v, slur = ev[:5]
        long_rel = ev[5] if len(ev) > 5 else 0.0
        a, b = ns(s), min(n, ns(s + d))
        if a >= n:
            continue
        seg = np.arange(a, b)
        pitch[seg] = m
        # vibrato builds after 0.3 s on long notes. The film's final note, the Sa held to the end, is held nearly
        # straight (7 cents), as a bansuri player holds the closing Sa: at 14 cents and 5.1 Hz, its sidebands 15 Hz
        # either side of Sa5 in G (784 Hz, 34 cents) were 23 dB under it, a 'note' outside the raga at the final sam
        tt = (seg - a) / SR
        depth = np.clip((tt - 0.3) / 0.6, 0, 1) * (vib_cents / 100) * (1 if d > 0.55 else 0.3) * (0.5 if long_rel else 1)
        vib[seg] = depth * np.sin(2 * np.pi * vib_hz * tt + i)
        # envelope: soft attack, swell on long notes, release unless slurred into the next
        # a slurred note is not tongued: the breath carries on through the change of finger (a dip of 15% at most),
        # where a fresh attack from silence would dip the line at every note
        att = 1 - 0.15 * np.exp(-tt / 0.02) if slur else 1 - np.exp(-tt / 0.06)
        # whether the next note is slurred from this one (each event's slur is from the note before it). The release
        # used to follow this note's own slur: a note slurred into from the last and followed by a breath ended at once
        # (bilawal in G, 26.7 s: 7.8 dB in 10 ms), and one followed by a slur dipped 9 dB into it
        nxt = events[i + 1] if i + 1 < len(events) else None
        into_next = bool(nxt is not None and nxt[4])
        swell = 1 + 0.18 * np.clip(tt / max(d, 0.1), 0, 1) * (d > 0.8)
        if long_rel > 0:   # a diminuendo to nothing over the note's last long_rel seconds
            u = np.clip((d - tt) / long_rel, 0, 1)
            amp[seg] = np.maximum(amp[seg], v * att * swell * (0.5 - 0.5 * np.cos(np.pi * u)))
            continue
        # a note not slurred into the next eases off over its last 90 ms (to -9 dB), then the breath dies away after
        # it at 2.6 dB per 10 ms for 250 ms (to about -65 dB): a breath never stops at once
        rel_len = 0.09
        rel = np.clip((d - tt) / rel_len, 0, 1) if not into_next else np.ones_like(tt)
        amp[seg] = np.maximum(amp[seg], v * att * swell * (0.355 + 0.645 * rel))
        if not into_next:
            k = min(ns(0.25), n - b)
            if k > 0:
                end = v * att[-1] * swell[-1] * 0.355 if len(seg) else 0.0
                tail = np.exp(-tv(k) / 0.033) * (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, k))) ** 0.25
                amp[b:b + k] = np.maximum(amp[b:b + k], end * tail)
    # glide: fill gaps inside slurs by holding, then smooth pitch for portamento
    valid = ~np.isnan(pitch)
    if not valid.any():
        return np.zeros(n)
    idx = np.where(valid, np.arange(n), 0)
    np.maximum.accumulate(idx, out=idx)
    pitch = pitch[idx]
    first = np.argmax(valid)
    pitch[:first] = pitch[first]
    pitch = filt(pitch - pitch[first], "lowpass", 9, 1) + pitch[first] + vib
    f = midi_hz(pitch)
    ph = np.cumsum(f) / SR
    tone = (np.sin(2 * np.pi * ph) + 0.32 * np.sin(4 * np.pi * ph + 0.3) + 0.1 * np.sin(6 * np.pi * ph + 1.1)
            + 0.045 * np.sin(8 * np.pi * ph + 2.0) + 0.02 * np.sin(10 * np.pi * ph))
    noise = rnd().standard_normal(n)
    br = signal.sosfilt(signal.butter(2, [900, 5200], btype="band", fs=SR, output="sos"), noise)
    # breath follows the pitch a little (resonance near the 2nd harmonic)
    amp_s = filt(amp, "lowpass", 40, 1)
    y = tone * amp_s + breath * br * (amp_s ** 0.7) * 3.2
    # chiff at note onsets
    for ev in events:
        s, d, m, v, slur = ev[:5]
        if slur:
            continue
        a = ns(s)
        k = min(ns(0.04), n - a)
        if k > 0:
            y[a:a + k] += 0.25 * v * br[a:a + k] * np.exp(-np.arange(k) / (0.008 * SR))
    return y * 0.8


# ------------------------------------------------------------------ reed (harmonium, shehnai-free)

def harmonium(midis, dur, cutoff=2400, vel=1.0, attack=0.12, release_s=0.3, bass_reed=True, reeds=None):
    """A held chord. attack and release_s shape the bellows: the chord sounds in `attack` seconds and dies over the
    last `release_s` seconds of `dur` (a raised cosine when it is longer than the usual 0.3 s, as a player lets the
    bellows close at the end of a piece). bass_reed: the reed an octave below each note (off for a drone under a
    drum, whose bass head glides through those pitches and beats against them). reeds: [(detune, gain)] to sound
    instead of the usual three (the main reed, the celeste reed a little sharp that beats against it, the bass)."""
    n = ns(dur)
    t = tv(n)
    x = np.zeros(n)
    for m in midis:
        for det, gain in reeds or ((1.0, 1.0), (1.0042, 0.8), (0.5, 0.35 if bass_reed else 0.0)):
            if gain == 0.0:
                continue
            ph = (midi_hz(m) * det * t + rnd().uniform()) % 1
            x += gain * (np.where(ph < 0.34, 1.0, -0.5) - 0.0)
    x = filt(x, "lowpass", cutoff, 2)
    bellows = 1 + 0.06 * np.sin(2 * np.pi * 0.7 * t + rnd().uniform(0, 6))
    up = np.clip(t / attack, 0, 1)
    if attack > 0.12:
        up = 0.5 - 0.5 * np.cos(np.pi * up)
    down = np.clip((dur - t) / release_s, 0, 1)
    if release_s > 0.3:
        down = 0.5 - 0.5 * np.cos(np.pi * down)
    return x * up * down * bellows * vel / max(1, len(midis))


# ------------------------------------------------------------------ drums

MODE_MIN_DECAY = 0.04   # s: no mode of a drum dies faster than 2.2 dB in 10 ms, even a closed stroke (a damped
                        # membrane still sounds for some 100 ms; faster reads as a stop, research brief A25)
BAYAN_GLIDE = 0.3       # the tabla's dha and ge: the bayan rises by this much onto its note (V4: by 0.55 before). The
                        # note is the one it had: the raga's Sa or Pa nearest 121 Hz, where the untuned glide ended. In D
                        # it rises from 84.6 to 110 Hz (from 71 Hz before), in G from 112.9 to 146.8 Hz (from 94.7)
BAYAN_GLIDE_T = 0.04    # s: and settles this fast (0.07 before, as the other bayan strokes still do). With the smaller
                        # glide at 0.07 the whole stroke's prime read 37-38 cents flat of Pa in G (144 Hz: khamaj-bansuri
                        # at 84 and 88 bpm failed drum_partials), and 42-48 cents flat in every key with strokes 0.357 s
                        # apart; at 0.04 it reads 4-7 cents flat in the scores, and 14-26 so spaced
THOM_VEL_REF = 0.63     # the mridangam's thom follows the stroke's velocity (SQ5), as loud as it always was at this
                        # velocity: the theka's mean (0.62-0.74 over the film, times 0.85-1.0), where the thom sounds


def _membrane(f0, modes, length, glide=0.0, glide_t=0.08, noise=0.0, noise_band=(1500, 7000), noise_t=0.004):
    """Sum of decaying modes [(ratio, amp, decay_s)] on a (possibly gliding) fundamental. The buffer runs at least
    until the slowest mode is 60 dB down and ends with a release over its last quarter, so the release starts 45 dB
    down and its steep end lies under anything audible: a drum is never cut off (at 40 dB down, the release of a
    muted bayan slap on a quiet bass fell 10-13 dB in 10 ms)."""
    modes = [(r, a, max(d, MODE_MIN_DECAY)) for r, a, d in modes]
    length = max(length, 6.9 * max(d for _, _, d in modes))
    n = ns(length)
    t = tv(n)
    f = f0 * (1 + glide * (1 - np.exp(-t / glide_t)))
    ph = np.cumsum(f) / SR
    x = np.zeros(n)
    for r, a, d in modes:
        x += a * np.sin(2 * np.pi * r * ph + rnd().uniform(0, 0.3)) * np.exp(-t / d)
    if noise:
        x += noise * filt(rnd().standard_normal(n), "bandpass", list(noise_band), 2) * np.exp(-t / noise_t)
    # the hand or stick is on the head for a millisecond or two: a 1.5 ms onset, not a click that splashes into the bass
    return release(x * (1 - np.exp(-t / 0.0015)), 0.25 * length)


def tabla(bol, sa=587.33, vel=1.0, heads=False):
    """Tabla strokes. dayan (right) tuned to Sa: its syahi makes the modes near-harmonic. The bayan (left) glides up as
    the wrist presses the skin, and each glide ends on the raga's Sa or Pa nearest where it would end untuned (about
    121, 136 and 148 Hz). heads=True returns the two drums apart, {"dayan": x, "bayan": y} (the parts the stroke uses),
    so a new stroke on the bayan can take over its membrane from the last one (score.py damps the old ring) instead of
    ringing beside it at another pitch."""
    def dayan(kind):
        if kind == "na":
            return _membrane(sa, [(1, 1, 0.2), (2, 0.6, 0.12), (3, 0.38, 0.08), (4, 0.2, 0.05), (5, 0.1, 0.03)], 0.7, noise=0.45, noise_t=0.003)
        if kind == "tin":
            return _membrane(sa, [(1, 0.5, 0.32), (2, 0.85, 0.22), (3, 0.3, 0.09), (4.02, 0.15, 0.05)], 0.8, noise=0.25)
        if kind == "tun":
            return _membrane(sa, [(1, 1, 0.45), (2, 0.3, 0.15), (3, 0.1, 0.06)], 0.9, noise=0.15)
        # ti / ta / ra / ki: closed, damped strokes, on Sa like the open ones (at 1.02 x Sa they sat 34 cents sharp);
        # their inharmonic modes die within 120 ms (MODE_MIN_DECAY)
        return _membrane(sa, [(1, 0.5, 0.025), (2.3, 0.4, 0.018), (3.7, 0.3, 0.012)], 0.2, noise=0.7, noise_t=0.006,
                         noise_band=(1800, 8000))

    def bayan(kind, glide=0.55, land=None, glide_t=0.07):
        if kind == "ka":
            # the flat-hand slap that mutes the bayan: a dull thud, its two modes far enough apart in level that their
            # beating does not flutter, its noise dying with them; on the raga's Sa or Pa nearest its 105 Hz. It dies
            # with a 0.05 s time constant: at 0.04 its own decay, with the flutter of its noise, fell up to 4 dB in
            # 10 ms (on G's Sa, 98 Hz, a 'stop' of 4.25 dB below 300 Hz: check_music.py no_cut)
            return _membrane(raga_hz(105, sa), [(1, 0.6, 0.05), (1.6, 0.08, 0.03)], 0.2, noise=0.6, noise_band=(150, 1200),
                             noise_t=0.03)
        # the glide rises by `glide` from f0 and settles on the raga: f_end on the Sa or Pa nearest `land`, where the
        # untuned glide from 78 Hz ended (78 x (1 + glide) for dhi and ghe; 121 Hz for dha and ge, whose glide is now
        # smaller: BAYAN_GLIDE). It
        # settles with a `glide_t` time constant: 0.07 s, as the dholak's bass does (at 0.1 s, the ring still sat 50
        # cents under its note 120 ms after the stroke: check_music.py drum_partials, so the ring's pitch was the
        # glide's, not the raga's); dha and ge settle in BAYAN_GLIDE_T.
        # Its octave mode dies in 0.08 s (0.12 before): it rings mostly while the glide settles, 33-48 cents flat of
        # the octave, and at 0.12 s it still sounded 23 dB under the prime 120 ms after the stroke
        f_end = raga_hz(land or 78 * (1 + glide), sa)
        return np.tanh(1.3 * _membrane(f_end / (1 + glide), [(1, 1, 0.34), (2, 0.25, 0.08), (3, 0.08, 0.06)], 0.9,
                                       glide=glide, glide_t=glide_t, noise=0.5, noise_band=(60, 700), noise_t=0.005))

    # dha and ge, the bayan's commonest strokes, glide by BAYAN_GLIDE onto the note they had, settling in BAYAN_GLIDE_T
    # (V4: by 0.55, from 71 Hz in D, three quarters of the fundamental's energy sounded more than 20 cents flat of where
    # it lands, and the glide passed through notes outside the raga, shuddha Ma in Yaman, the strongest peak of some 1 s
    # windows); dhi, dhin and ghe keep their wider glides
    parts = {   # bol -> (dayan, bayan)
        "dha": lambda: (dayan("na") * 0.75, bayan("ge", BAYAN_GLIDE, 78 * 1.55, BAYAN_GLIDE_T)),
        "dhi": lambda: (dayan("tin") * 0.65, bayan("ge", 0.75)),
        "dhin": lambda: (dayan("tin") * 0.65, bayan("ge", 0.75)),
        "ge": lambda: (None, bayan("ge", BAYAN_GLIDE, 78 * 1.55, BAYAN_GLIDE_T)), "ghe": lambda: (None, bayan("ge", 0.9)),
        "ka": lambda: (None, bayan("ka")),
        "ke": lambda: (None, bayan("ka")),
        "na": lambda: (dayan("na"), None), "ta": lambda: (dayan("na"), None), "tin": lambda: (dayan("tin"), None),
        "tun": lambda: (dayan("tun"), None), "ti": lambda: (dayan("ti"), None), "te": lambda: (dayan("ti"), None),
        "ra": lambda: (dayan("ti") * 0.7, None), "ki": lambda: (dayan("ti") * 0.8, None),
    }
    return _heads(("dayan", "bayan"), parts.get(bol, parts["na"])(), vel, heads)


def dholak(bol, vel=1.0, treble_hz=None, sa=None, heads=False):
    """Dholak: rope-tuned barrel drum; the bass head has paste inside and a wide glide. treble_hz tunes the treble
    head (by default about 410 Hz whatever the key; score.py tunes it to the raga's Sa or Pa). sa (Hz): the bass
    head's glide ends on the raga's Sa or Pa nearest where it would end untuned (122 and 144 Hz); without it, there.
    heads=True returns {"treble": x, "bass": y}, as tabla() does."""
    def bass(g=0.7):
        # its 1.9 mode (a major seventh and 11 cents over the note: tivra Ma over Pa, Ni over Sa) dies in 0.06 s, so it
        # is 24 dB under the note 120 ms after the stroke (round 3; at 0.1 s it was 17 dB under then, and in 3-bar cuts
        # in D, with fewer and closer strokes to average, the ring held it 21.8-23.9 dB under the prime: drum_partials
        # failed pahadi at 72-88 bpm and kafi at 80-88)
        f_end = raga_hz(72 * (1 + g), sa) if sa else 72 * (1 + g)
        return np.tanh(1.5 * _membrane(f_end / (1 + g), [(1, 1, 0.3), (1.9, 0.3, 0.06), (2.8, 0.12, 0.05)], 0.8, glide=g,
                                       glide_t=0.07, noise=0.6, noise_band=(60, 600), noise_t=0.006))

    def treble(kind):
        if kind == "ta":
            return _membrane(treble_hz or 420, [(1, 0.7, 0.06), (1.58, 0.5, 0.04), (2.13, 0.35, 0.03), (2.65, 0.2, 0.02)], 0.3,
                             noise=1.0, noise_band=(1200, 7000), noise_t=0.008)
        if kind == "tin":
            return _membrane(treble_hz or 400, [(1, 1, 0.16), (1.59, 0.4, 0.08), (2.14, 0.2, 0.05)], 0.5, noise=0.4)
        return _membrane(treble_hz or 410, [(1, 0.9, 0.1), (1.58, 0.45, 0.06), (2.12, 0.25, 0.04)], 0.4, noise=0.6)

    parts = {"dha": lambda: (treble("na") * 0.7, bass()), "ge": lambda: (None, bass()), "ghe": lambda: (None, bass(1.0)),
             "ta": lambda: (treble("ta"), None), "na": lambda: (treble("na"), None), "tin": lambda: (treble("tin"), None),
             "ka": lambda: (treble("ta") * 0.5, None), "ti": lambda: (treble("ta") * 0.6, None)}
    return _heads(("treble", "bass"), parts.get(bol, parts["na"])(), vel, heads)


def daf(stroke, vel=1.0, dum_hz=None, tek_hz=None, heads=False):
    """Frame drum: deep 'dum' in the centre, bright 'tek' at the rim, with ring jingles. dum_hz and tek_hz tune the
    two pitches (by default 68 and 330 Hz whatever the key; score.py puts each on the raga's Sa or Pa nearest).
    heads=True returns {"head": x, "jingles": y}."""
    if stroke == "dum":
        x = _membrane(dum_hz or 68, [(1, 1, 0.28), (1.59, 0.35, 0.12), (2.14, 0.2, 0.07), (2.65, 0.1, 0.05)], 0.7, noise=0.5,
                      noise_band=(60, 900), noise_t=0.01)
    else:
        x = _membrane(tek_hz or 330, [(1, 0.5, 0.05), (1.59, 0.4, 0.03), (2.3, 0.3, 0.02)], 0.3, noise=1.0,
                      noise_band=(1500, 8000), noise_t=0.012)
    jn = ns(0.4)
    jing = release(filt(rnd().standard_normal(jn), "bandpass", [5000, 11000], 2) * np.exp(-tv(jn) / 0.05) * 0.25, 0.1)
    return _heads(("head", "jingles"), (x, jing), vel, heads)


def mridangam(bol, sa=440.0, vel=1.0, thom_hz=None, heads=False):
    """Mridangam: right head ringing near-harmonic (like the tabla's), left head a low 'thom' (by default 95 Hz
    whatever the key; score.py tunes it to the raga's Sa or Pa). heads=True returns {"right": x, "left": y}."""
    lo = thom_hz or 95
    if bol in ("thom", "tom"):   # the thom follows vel like every other stroke, at THOM_VEL_REF as loud as before (SQ5)
        return _heads(("right", "left"), (None, np.tanh(1.2 * _membrane(lo, [(1, 1, 0.22), (2, 0.2, 0.08)], 0.6, noise=0.5,
                                                                         noise_band=(80, 800))) / THOM_VEL_REF), vel, heads)
    if bol in ("tha", "ta"):
        parts = (_membrane(sa, [(1, 0.5, 0.04), (2, 0.5, 0.03), (3, 0.3, 0.02)], 0.25, noise=0.9, noise_t=0.006), None)
    elif bol in ("dhi", "dheem"):
        parts = (_membrane(sa, [(1, 0.8, 0.28), (2, 0.6, 0.18), (3, 0.3, 0.08)], 0.7, noise=0.3), 0.6 * _membrane(lo, [(1, 1, 0.2)], 0.5))
    elif bol == "nam":
        parts = (_membrane(sa, [(1, 1, 0.3), (2, 0.5, 0.2), (3, 0.25, 0.1), (4, 0.12, 0.06)], 0.8, noise=0.4), None)
    else:   # the closed strokes (ka, ki, mi), on Sa like the open ones (at 1.01 x Sa they sat 17 cents sharp)
        parts = (_membrane(sa, [(1, 0.5, 0.03), (2.3, 0.35, 0.02)], 0.2, noise=0.8), None)
    return _heads(("right", "left"), parts, vel, heads)


def _heads(names, parts, vel, apart):
    if apart:
        return {k: x * vel for k, x in zip(names, parts) if x is not None}
    return _mix(*[x for x in parts if x is not None]) * vel


def _mix(*xs):
    out = np.zeros(max(len(x) for x in xs))
    for x in xs:
        out[:len(x)] += x
    return out


# ------------------------------------------------------------------ bells and jingles

BELLS = {
    # kind: (default prime Hz, [(partial ratio, amplitude, decay s)], buffer s, release s)
    # a large brass ghanta: hum, prime, quint, nominal and the upper partials. The European tuned bell's minor-third
    # tierce (1.19) is left out: it sounded a minor chord over the raga (S01 film review, F5).
    "temple": (392.0, [(0.5, 0.6, 5.0), (1.0, 1.0, 3.4), (1.5, 0.35, 2.0), (2.0, 0.6, 1.8), (2.51, 0.22, 1.1),
                       (2.67, 0.2, 1.0), (3.0, 0.15, 0.8), (4.06, 0.1, 0.5)], 8.0, 1.5),
    "ghanti": (1480.0, [(1, 1, 1.6), (2.32, 0.5, 0.9), (4.25, 0.3, 0.5), (6.63, 0.15, 0.3), (9.38, 0.08, 0.2)], 3.5, 0.8),
    # the manjira's third partial is a minor ninth over its prime exactly (2 ** (13 / 12) = 2.1189, SQ7): on komal Ga
    # where the prime is on Re (kafi in D: 2637 and 5588 Hz). At 2.09 it sat 24 cents flat of komal Ga, outside the 20
    # cents, and was held OFF_RAGA_DB under in every key. Where the minor ninth is not a note of the raga, bell_partials
    # still holds it OFF_RAGA_DB under
    "manjira": (2650.0, [(1, 1, 1.1), (1.47, 0.45, 0.7), (2 ** (13 / 12), 0.35, 0.5), (2.76, 0.2, 0.35), (3.51, 0.12, 0.25)],
                2.6, 0.6),
    "chime": (1046.5, [(1, 1, 2.2), (2.76, 0.3, 0.9), (5.4, 0.12, 0.4)], 5.0, 1.1),   # a soft tuned chime (neutral)
}
OFF_RAGA_DB = -30.0   # a partial outside the raga sits this far under the prime (the rule: 24 dB at least, or gone)
BELL_TOL_CENTS = 20.0  # a bell's partial counts as in the raga within this many cents of a note: one 21-30 cents off
                       # (the temple bell's 4.06 at +26; kafi's manjira's 2.09 at komal Ga -24, now on it) is held
                       # OFF_RAGA_DB under


def bell_partials(kind, f, scale=None, sa=None):
    """The partials a bell sounds, [(Hz, amplitude, decay s)]: with a raga (scale: pitch classes above Sa; sa: Sa in
    Hz), each partial more than BELL_TOL_CENTS from a note of it is held OFF_RAGA_DB under the prime. Partials above
    0.45 SR are dropped."""
    f0, parts, _, _ = BELLS[kind]
    f = f or f0
    floor = 10 ** (OFF_RAGA_DB / 20)
    out = []
    for r, a, d in parts:
        fr = f * r
        if fr > SR * 0.45:
            continue
        if scale is not None and sa and not in_raga(fr, sa, scale, BELL_TOL_CENTS):
            a = min(a, floor)
        out.append((fr, a, d))
    return out


def bell(kind="temple", f=None, vel=1.0, scale=None, sa=None, length=None):
    """A struck bell: temple (ghanta), ghanti (hand bell), manjira (small cymbals) or chime. It rings for its whole
    buffer and dies over the last `release` seconds, never stopping while it sounds (temple 8 s with a 1.5 s release,
    ghanti 3.5 s with 0.8 s, manjira 2.6 s with 0.6 s, chime 5 s with 1.1 s). Give the raga (scale, sa) and every
    partial more than 20 cents from a note of it is held 30 dB under the prime. Each partial is a doublet a little
    apart in pitch, the slow warble of a real bell; both halves start in phase, as a strike excites them, so the swell
    comes later.
    `length` (s) sets the buffer, for the strike on the final sam (score.py): the bell rings to the film's last
    frame and dies by its own release there, not by the closing fade, and not before it. A chime's 5 s, shorter than
    most ring-outs, stopped 1.3 s before the end: its reverb's tail, left alone, crossed its dry release, and the
    ring-out rose 0.5 dB in its last 2 s (khamaj, pahadi and charukeshi in G)."""
    f0, _, full, rel = BELLS[kind]
    n = ns(full)   # the random numbers are drawn for the whole buffer, so a strike cut or rung on draws the same
    m = ns(length) if length is not None else n
    t = tv(max(n, m))
    x = np.zeros(len(t))
    depth = 0.35
    for fr, a, d in bell_partials(kind, f, scale, sa):
        # the doublet: a few hundredths of a hertz for the big bell and the chime, which ring under the film's last
        # seconds; about 1.4-2.8 Hz for the small bells, which ring for a moment at a cut
        slow = {"temple": 0.05, "chime": 0.03}.get(kind)
        split = (slow * fr / (f or f0) if slow else 0.0012 * fr) * rnd().uniform(0.5, 1.0) * rnd().choice([-1, 1])
        ph = rnd().uniform(0, 6)
        x += a * (np.sin(2 * np.pi * fr * t + ph) + depth * np.sin(2 * np.pi * (fr + split) * t + ph)) * np.exp(-t / d)
    strike = np.zeros(len(t))
    strike[:n] = filt(rnd().standard_normal(n), "highpass", 2500) * np.exp(-t[:n] / 0.002) * 0.3
    y = (x / (1 + depth) + strike) * (1 - np.exp(-t / 0.0007)) * vel
    return release(y[:max(1, m)], rel)


def ghungroo(length=0.5, density=60, vel=1.0, notes=None):
    """A cluster of tiny ankle bells: many short bright pings. notes (Hz): the pings ring on these pitches (the raga's
    notes between 4.2 and 7.8 kHz, a few cents apart, as no two bells match) instead of anywhere in that band."""
    n = ns(length + 0.6)
    x = np.zeros(n)
    k = max(3, int(density * length))
    pool = [f for f in (notes or []) if 4200 <= f <= 7800]
    for _ in range(k):
        s = int(rnd().uniform(0, length) ** 1.3 / max(length, 1e-3) ** 0.3 * SR)
        f = pool[rnd().integers(len(pool))] * 2 ** (rnd().uniform(-8, 8) / 1200) if pool else rnd().uniform(4200, 7800)
        m = ns(0.09)
        if s + m > n:
            continue
        tt = tv(m)
        x[s:s + m] += rnd().uniform(0.3, 1) * np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.018)
    x += 0.2 * filt(rnd().standard_normal(n), "bandpass", [6000, 12000], 2) * np.exp(-tv(n) / (length * 0.5 + 0.02))
    return release(x * vel * 0.5, 0.25)


# ------------------------------------------------------------------ space and mastering

def stereo(x, pan=0.0):
    a = (pan + 1) / 2
    return np.stack([x * np.sqrt(1 - a), x * np.sqrt(a)])


def reverb_ir(length=2.4, decay=0.9, damp=5500, seed_=7, predelay=0.018):
    r = np.random.default_rng(seed_)
    n = ns(length)
    t = tv(n)
    ir = np.stack([r.standard_normal(n), r.standard_normal(n)]) * np.exp(-t * 6.9 / (decay * 2.2))
    # high frequencies die sooner (air and soft walls)
    lo = np.stack([filt(ch, "lowpass", damp, 1) for ch in ir])
    w = np.exp(-t / (decay * 0.45))
    ir = lo * (1 - w) + ir * w * 0.6
    pre = ns(predelay)
    ir = np.concatenate([np.zeros((2, pre)), ir], axis=1)
    # a few early reflections
    for d, g, side in ((0.011, 0.5, 0), (0.017, 0.4, 1), (0.023, 0.35, 0), (0.031, 0.3, 1)):
        ir[side, ns(d)] += g
    return ir / np.sqrt((ir ** 2).sum(axis=1, keepdims=True))


def reverb(x, wet=0.25, **kw):
    ir = reverb_ir(**kw)
    w = np.stack([signal.fftconvolve(x[c], ir[c])[:x.shape[1]] for c in range(2)])
    w = filt(w, "highpass", 180, 1)
    return x + wet * w


class Bus:
    """A stereo track: add(sig, at_seconds, gain, pan)."""

    def __init__(self, seconds):
        self.n = ns(seconds)
        self.x = np.zeros((2, self.n + SR * 8))

    def add(self, sig, at, gain=1.0, pan=0.0):
        s = int(round(at * SR))
        if sig.ndim == 1:
            sig = stereo(sig, pan)
        if s < 0:
            sig = sig[:, -s:]
            s = 0
        e = min(s + sig.shape[1], self.x.shape[1])
        if e > s:
            self.x[:, s:e] += gain * sig[:, :e - s]


def compress(x, thresh_db=-18, ratio=2.5, attack=0.01, release=0.18):
    lvl = np.sqrt(filt(x.mean(axis=0) ** 2, "lowpass", 12, 1).clip(1e-12))
    db = 20 * np.log10(lvl)
    over = np.maximum(db - thresh_db, 0)
    gr = -over * (1 - 1 / ratio)
    # smooth gain reduction (attack/release)
    g = np.zeros_like(gr)
    a, r = np.exp(-1 / (attack * SR)), np.exp(-1 / (release * SR))
    k = 64
    grd = gr[::k]
    out = np.zeros_like(grd)
    e = 0.0
    ak, rk = a ** k, r ** k
    for i, v in enumerate(grd):
        e = ak * e + (1 - ak) * v if v < e else rk * e + (1 - rk) * v
        out[i] = e
    g = np.interp(np.arange(len(gr)), np.arange(len(grd)) * k, out)
    return x * 10 ** (g / 20)


def limit(x, ceiling_db=-1.5, look=0.004):
    c = 10 ** (ceiling_db / 20)
    pk = np.abs(x).max(axis=0)
    k = ns(look)
    from scipy.ndimage import maximum_filter1d, uniform_filter1d
    need = maximum_filter1d(pk, size=2 * k + 1)
    g = np.minimum(1, c / np.maximum(need, 1e-9))
    g = uniform_filter1d(g, size=k)
    g = np.minimum(g, c / np.maximum(need, 1e-9) + 1e-3)
    return x * g


def courtyard(seconds, fade_in=1.5, fade_out=1.2, recede=0.0, recede_db_s=16.0):
    """A courtyard fountain over room tone, the bed of a film without music (research brief 6.7). Stereo, peak -3 dBFS.
    recede: over the last `recede` seconds the fountain falls away at recede_db_s dB a second, the way the score rings
    out under the held last frame; fade_out stays as a guard at the very end.

    Droplets fall into the basin, each a small air bubble that rings as a damped sine whose pitch rises as it
    closes (Minnaert frequency, damping and rise after van den Doel, 'Physically based models for liquid
    sounds', 2005); the spray adds an irregular hiss and the room a low murmur. No birds: synthesised
    birdsong sounds like a toy."""
    r = rnd()
    n = ns(seconds)
    t = tv(n)
    drops = np.zeros((2, n + SR))
    for s in np.sort(r.uniform(0, seconds, r.poisson(80 * seconds))):
        f0 = 300 * (3500 / 300) ** (r.uniform() ** 1.15)   # bubble radius from about 11 mm down to 1 mm
        d = 0.043 * f0 + 0.0014 * f0 ** 1.5                  # damping, 1/s
        xi = r.uniform(0.08, 0.35)                            # how far the pitch rises as the bubble closes
        L = min(int(SR * 6 / d), SR)
        tt = np.arange(L) / SR
        y = np.sin(2 * np.pi * f0 * (tt + xi * d * tt ** 2 / 2)) * np.exp(-d * tt) * (1 - np.exp(-tt / 0.0008))
        y *= (300 / f0) ** 0.4 * r.lognormal(0, 0.45)
        pan = r.uniform(-0.55, 0.55)
        i = int(s * SR)
        drops[0, i:i + L] += np.cos((pan + 1) * np.pi / 4) * y
        drops[1, i:i + L] += np.sin((pan + 1) * np.pi / 4) * y
    drops = drops[:, :n]
    hiss = filt(r.standard_normal((2, n)), "bandpass", [900, 7000], 2)
    flutter = filt(r.standard_normal(n), "lowpass", 9, 2)            # the spray's splatter
    flutter = 0.6 + 0.4 * flutter / (np.abs(flutter).max() + 1e-9)
    swell = 1 + 0.15 * np.sin(2 * np.pi * t / r.uniform(7, 11) + r.uniform(0, 2 * np.pi))
    hiss *= flutter * swell
    room = filt(filt(r.standard_normal((2, n)), "lowpass", 150, 1), "lowpass", 400, 2)
    rms = lambda x: np.sqrt((x ** 2).mean()) + 1e-12
    if recede > 0:   # in the recede the droplets thin out first, twice as fast as the spray, so the fall is smooth
        rn = min(n, ns(recede))
        drops[:, -rn:] *= 10 ** (-recede_db_s * tv(rn) / 20)
    mix = drops * (0.06 / rms(drops)) + hiss * (0.03 / rms(hiss)) + room * (0.02 / rms(room))
    mix = reverb(mix, 0.3, length=1.4, decay=0.7, damp=7000)         # the basin's walls: a short, bright room
    mix = filt(mix, "highpass", 30, 2)
    mix /= np.abs(mix).max() + 1e-9
    fi, fo = ns(fade_in), ns(fade_out)
    mix[:, :fi] *= np.linspace(0, 1, fi) ** 2
    if recede > 0:
        rn = min(n, ns(recede))
        mix[:, -rn:] *= 10 ** (-recede_db_s * tv(rn) / 20)
    mix[:, -fo:] *= np.linspace(1, 0, fo) ** 2
    return limit(mix * 10 ** (-3 / 20), -3.0)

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


@lru_cache(maxsize=512)
def _string(kind, m, dur, variant):
    f = midi_hz(m)
    rng = np.random.default_rng(int(m) * 1009 + variant * 7919 + KINDS.index(kind) * 104729)
    if kind == "sitar":
        y = _ks(f, dur, _pluck_excite(f, 0.75, 0.1, rng), decay=2.6, bright=0.55, damp_hi=0.42)
        y = jawari(y, 0.55, f)
    elif kind == "tanpura":
        y = _ks(f, dur, _pluck_excite(f, 0.35, 0.22, rng), decay=6.0, bright=0.3, damp_hi=0.48)
        y = jawari(y, 0.85, f)
    elif kind == "veena":
        y = _ks(f, dur, _pluck_excite(f, 0.55, 0.18, rng), decay=3.2, bright=0.4, damp_hi=0.45)
        y = jawari(y, 0.25, f)
    elif kind == "tumbi":
        y = _ks(f, dur, _pluck_excite(f, 0.95, 0.06, rng), decay=0.9, bright=0.9, damp_hi=0.35)
        y = jawari(y, 0.35, f)
    elif kind == "santoor":
        y = sum(_ks(f * det, dur, _hammer_excite(f, 0.8, rng), decay=2.4, bright=0.75, damp_hi=0.4)
                for det in (1 - 0.0011, 1 + 0.0009))
        y = peq(y, 2600, 2.5, 0.8)
    elif kind == "qanun":
        y = sum(_ks(f * det, dur, _pluck_excite(f, 0.7, 0.12, rng), decay=1.8, bright=0.65, damp_hi=0.4)
                for det in (1 - 0.0006, 1, 1 + 0.0007))
    else:
        raise ValueError(kind)
    y = y - y.mean()
    y *= 1 - np.exp(-tv(len(y)) / 0.0006)
    return fade_tail(y / (np.abs(y).max() + 1e-9), 0.05)


def string(kind, m, dur=2.0, vel=1.0, variant=0):
    """A plucked/hammered string note (cached by pitch and variant)."""
    y = _string(kind, int(round(m)), round(dur, 2), variant % 3).copy()
    # softer strokes are darker
    if vel < 0.85:
        y = filt(y, "lowpass", 2500 + 9000 * vel, 1)
    return y * vel


# ------------------------------------------------------------------ flute (bansuri)

def bansuri(events, total, breath=0.07, vib_cents=14, vib_hz=5.1):
    """events: list of (start_s, dur_s, midi, vel, slur). One continuous breath line: glides
    between slurred notes, kan (grace) notes, vibrato that grows on held notes, breath noise."""
    n = ns(total)
    t = tv(n)
    pitch = np.full(n, np.nan)
    vib = np.zeros(n)
    amp = np.zeros(n)
    for i, (s, d, m, v, slur) in enumerate(events):
        a, b = ns(s), min(n, ns(s + d))
        if a >= n:
            continue
        seg = np.arange(a, b)
        pitch[seg] = m
        # vibrato builds after 0.3 s on long notes
        tt = (seg - a) / SR
        depth = np.clip((tt - 0.3) / 0.6, 0, 1) * (vib_cents / 100) * (1 if d > 0.55 else 0.3)
        vib[seg] = depth * np.sin(2 * np.pi * vib_hz * tt + i)
        # envelope: soft attack, swell on long notes, release unless slurred into the next
        att = 1 - np.exp(-tt / (0.03 if slur else 0.06))
        swell = 1 + 0.18 * np.clip(tt / max(d, 0.1), 0, 1) * (d > 0.8)
        rel_len = 0.09
        rel = np.clip((d - tt) / rel_len, 0, 1) if not slur else np.ones_like(tt)
        amp[seg] = np.maximum(amp[seg], v * att * swell * (0.2 + 0.8 * rel))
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
    for s, d, m, v, slur in events:
        if slur:
            continue
        a = ns(s)
        k = min(ns(0.04), n - a)
        if k > 0:
            y[a:a + k] += 0.25 * v * br[a:a + k] * np.exp(-np.arange(k) / (0.008 * SR))
    return y * 0.8


# ------------------------------------------------------------------ reed (harmonium, shehnai-free)

def harmonium(midis, dur, cutoff=2400, vel=1.0):
    n = ns(dur)
    t = tv(n)
    x = np.zeros(n)
    for m in midis:
        for det, gain in ((1.0, 1.0), (1.0042, 0.8), (0.5, 0.35)):
            ph = (midi_hz(m) * det * t + rnd().uniform()) % 1
            x += gain * (np.where(ph < 0.34, 1.0, -0.5) - 0.0)
    x = filt(x, "lowpass", cutoff, 2)
    bellows = 1 + 0.06 * np.sin(2 * np.pi * 0.7 * t + rnd().uniform(0, 6))
    env = np.clip(t / 0.12, 0, 1) * np.clip((dur - t) / 0.3, 0, 1)
    return x * env * bellows * vel / max(1, len(midis))


# ------------------------------------------------------------------ drums

def _membrane(f0, modes, length, glide=0.0, glide_t=0.08, noise=0.0, noise_band=(1500, 7000), noise_t=0.004):
    """Sum of decaying modes [(ratio, amp, decay_s)] on a (possibly gliding) fundamental."""
    n = ns(length)
    t = tv(n)
    f = f0 * (1 + glide * (1 - np.exp(-t / glide_t)))
    ph = np.cumsum(f) / SR
    x = np.zeros(n)
    for r, a, d in modes:
        x += a * np.sin(2 * np.pi * r * ph + rnd().uniform(0, 0.3)) * np.exp(-t / d)
    if noise:
        x += noise * filt(rnd().standard_normal(n), "bandpass", list(noise_band), 2) * np.exp(-t / noise_t)
    return x * (1 - np.exp(-t / 0.0005))


def tabla(bol, sa=587.33, vel=1.0):
    """Tabla strokes. dayan (right) tuned to Sa: its syahi makes the modes near-harmonic."""
    def dayan(kind):
        if kind == "na":
            return _membrane(sa, [(1, 1, 0.2), (2, 0.6, 0.12), (3, 0.38, 0.08), (4, 0.2, 0.05), (5, 0.1, 0.03)], 0.7, noise=0.45, noise_t=0.003)
        if kind == "tin":
            return _membrane(sa, [(1, 0.5, 0.32), (2, 0.85, 0.22), (3, 0.3, 0.09), (4.02, 0.15, 0.05)], 0.8, noise=0.25)
        if kind == "tun":
            return _membrane(sa, [(1, 1, 0.45), (2, 0.3, 0.15), (3, 0.1, 0.06)], 0.9, noise=0.15)
        # ti / ta / ra / ki: closed, damped strokes
        return _membrane(sa * 1.02, [(1, 0.5, 0.025), (2.3, 0.4, 0.018), (3.7, 0.3, 0.012)], 0.2, noise=0.7, noise_t=0.006,
                         noise_band=(1800, 8000))

    def bayan(kind, glide=0.55):
        if kind == "ka":
            return _membrane(105, [(1, 0.6, 0.03), (1.6, 0.3, 0.02)], 0.2, noise=0.9, noise_band=(150, 1000), noise_t=0.02)
        return np.tanh(1.3 * _membrane(78, [(1, 1, 0.34), (2, 0.25, 0.12), (3, 0.08, 0.06)], 0.9, glide=glide, glide_t=0.1,
                                       noise=0.5, noise_band=(60, 700), noise_t=0.005))

    parts = {
        "dha": lambda: _mix(dayan("na") * 0.75, bayan("ge")),
        "dhi": lambda: _mix(dayan("tin") * 0.65, bayan("ge", 0.75)),
        "dhin": lambda: _mix(dayan("tin") * 0.65, bayan("ge", 0.75)),
        "ge": lambda: bayan("ge"), "ghe": lambda: bayan("ge", 0.9), "ka": lambda: bayan("ka"), "ke": lambda: bayan("ka"),
        "na": lambda: dayan("na"), "ta": lambda: dayan("na"), "tin": lambda: dayan("tin"), "tun": lambda: dayan("tun"),
        "ti": lambda: dayan("ti"), "te": lambda: dayan("ti"), "ra": lambda: dayan("ti") * 0.7, "ki": lambda: dayan("ti") * 0.8,
    }
    return parts.get(bol, parts["na"])() * vel


def dholak(bol, vel=1.0):
    """Dholak: rope-tuned barrel drum; the bass head has paste inside and a wide glide."""
    def bass(g=0.7):
        return np.tanh(1.5 * _membrane(72, [(1, 1, 0.3), (1.9, 0.3, 0.1), (2.8, 0.12, 0.05)], 0.8, glide=g, glide_t=0.07,
                                       noise=0.6, noise_band=(60, 600), noise_t=0.006))

    def treble(kind):
        if kind == "ta":
            return _membrane(420, [(1, 0.7, 0.06), (1.58, 0.5, 0.04), (2.13, 0.35, 0.03), (2.65, 0.2, 0.02)], 0.3, noise=1.0,
                             noise_band=(1200, 7000), noise_t=0.008)
        if kind == "tin":
            return _membrane(400, [(1, 1, 0.16), (1.59, 0.4, 0.08), (2.14, 0.2, 0.05)], 0.5, noise=0.4)
        return _membrane(410, [(1, 0.9, 0.1), (1.58, 0.45, 0.06), (2.12, 0.25, 0.04)], 0.4, noise=0.6)

    parts = {"dha": lambda: _mix(treble("na") * 0.7, bass()), "ge": lambda: bass(), "ghe": lambda: bass(1.0),
             "ta": lambda: treble("ta"), "na": lambda: treble("na"), "tin": lambda: treble("tin"),
             "ka": lambda: treble("ta") * 0.5, "ti": lambda: treble("ta") * 0.6}
    return parts.get(bol, parts["na"])() * vel


def daf(stroke, vel=1.0):
    """Frame drum: deep 'dum' in the centre, bright 'tek' at the rim, with ring jingles."""
    if stroke == "dum":
        x = _membrane(68, [(1, 1, 0.28), (1.59, 0.35, 0.12), (2.14, 0.2, 0.07), (2.65, 0.1, 0.05)], 0.7, noise=0.5,
                      noise_band=(60, 900), noise_t=0.01)
    else:
        x = _membrane(330, [(1, 0.5, 0.05), (1.59, 0.4, 0.03), (2.3, 0.3, 0.02)], 0.3, noise=1.0, noise_band=(1500, 8000),
                      noise_t=0.012)
    jn = ns(0.25)
    jing = filt(rnd().standard_normal(jn), "bandpass", [5000, 11000], 2) * np.exp(-tv(jn) / 0.05) * 0.25
    return _mix(x, jing) * vel


def mridangam(bol, sa=440.0, vel=1.0):
    """Mridangam: right head ringing near-harmonic (like the tabla's), left head a low 'thom'."""
    if bol in ("thom", "tom"):
        return np.tanh(1.2 * _membrane(95, [(1, 1, 0.22), (2, 0.2, 0.08)], 0.6, noise=0.5, noise_band=(80, 800)))
    if bol in ("tha", "ta"):
        return _membrane(sa, [(1, 0.5, 0.04), (2, 0.5, 0.03), (3, 0.3, 0.02)], 0.25, noise=0.9, noise_t=0.006) * vel
    if bol in ("dhi", "dheem"):
        return _mix(_membrane(sa, [(1, 0.8, 0.28), (2, 0.6, 0.18), (3, 0.3, 0.08)], 0.7, noise=0.3),
                    0.6 * _membrane(95, [(1, 1, 0.2)], 0.5)) * vel
    if bol == "nam":
        return _membrane(sa, [(1, 1, 0.3), (2, 0.5, 0.2), (3, 0.25, 0.1), (4, 0.12, 0.06)], 0.8, noise=0.4) * vel
    return _membrane(sa * 1.01, [(1, 0.5, 0.03), (2.3, 0.35, 0.02)], 0.2, noise=0.8) * vel


def _mix(*xs):
    out = np.zeros(max(len(x) for x in xs))
    for x in xs:
        out[:len(x)] += x
    return out


# ------------------------------------------------------------------ bells and jingles

def bell(kind="temple", f=None, vel=1.0):
    if kind == "temple":           # a large brass ghanta: hum, prime, tierce, quint, nominal
        f = f or 392.0
        parts = [(0.5, 0.6, 5.0), (1.0, 1.0, 3.4), (1.19, 0.5, 2.6), (1.5, 0.35, 2.0), (2.0, 0.6, 1.8),
                 (2.51, 0.22, 1.1), (2.67, 0.2, 1.0), (3.0, 0.15, 0.8), (4.06, 0.1, 0.5)]
        length = 5.5
    elif kind == "ghanti":         # small hand bell
        f = f or 1480.0
        parts = [(1, 1, 1.6), (2.32, 0.5, 0.9), (4.25, 0.3, 0.5), (6.63, 0.15, 0.3), (9.38, 0.08, 0.2)]
        length = 2.2
    elif kind == "manjira":        # small cymbals, a clear 'ting'
        f = f or 2650.0
        parts = [(1, 1, 1.1), (1.47, 0.45, 0.7), (2.09, 0.35, 0.5), (2.76, 0.2, 0.35), (3.51, 0.12, 0.25)]
        length = 1.4
    elif kind == "chime":          # a soft tuned chime (neutral, for any tradition)
        f = f or 1046.5
        parts = [(1, 1, 2.2), (2.76, 0.3, 0.9), (5.4, 0.12, 0.4)]
        length = 2.6
    else:
        raise ValueError(kind)
    n = ns(length)
    t = tv(n)
    x = np.zeros(n)
    for r, a, d in parts:
        fr = f * r
        if fr > SR * 0.45:
            continue
        beat = 1 + 0.0012 * rnd().uniform(-1, 1)
        x += a * (np.sin(2 * np.pi * fr * t + rnd().uniform(0, 6)) + 0.6 * np.sin(2 * np.pi * fr * beat * t)) * np.exp(-t / d)
    strike = filt(rnd().standard_normal(n), "highpass", 2500) * np.exp(-t / 0.002) * 0.3
    return (x / 1.6 + strike) * (1 - np.exp(-t / 0.0007)) * vel


def ghungroo(length=0.5, density=60, vel=1.0):
    """A cluster of tiny ankle bells: many short bright pings."""
    n = ns(length + 0.3)
    x = np.zeros(n)
    k = max(3, int(density * length))
    for _ in range(k):
        s = int(rnd().uniform(0, length) ** 1.3 / max(length, 1e-3) ** 0.3 * SR)
        f = rnd().uniform(4200, 7800)
        m = ns(0.09)
        if s + m > n:
            continue
        tt = tv(m)
        x[s:s + m] += rnd().uniform(0.3, 1) * np.sin(2 * np.pi * f * tt) * np.exp(-tt / 0.018)
    x += 0.2 * filt(rnd().standard_normal(n), "bandpass", [6000, 12000], 2) * np.exp(-tv(n) / (length * 0.5 + 0.02))
    return x * vel * 0.5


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


def courtyard(seconds, fade_in=1.5, fade_out=1.2):
    """A courtyard fountain over room tone, the bed of a film without music (research brief 6.7). Stereo, peak -3 dBFS.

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
    mix = drops * (0.06 / rms(drops)) + hiss * (0.03 / rms(hiss)) + room * (0.02 / rms(room))
    mix = reverb(mix, 0.3, length=1.4, decay=0.7, damp=7000)         # the basin's walls: a short, bright room
    mix = filt(mix, "highpass", 30, 2)
    mix /= np.abs(mix).max() + 1e-9
    fi, fo = ns(fade_in), ns(fade_out)
    mix[:, :fi] *= np.linspace(0, 1, fi) ** 2
    mix[:, -fo:] *= np.linspace(1, 0, fo) ** 2
    return limit(mix * 10 ** (-3 / 20), -3.0)

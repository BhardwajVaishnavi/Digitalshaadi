# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "scipy"]
# ///
"""Original background score and beat grid for an invitation film.

    uv run design/invitations-2026/films/_music/score.py <film-dir> [--list]

Reads  <film>/film.json:
         "music":    {"preset": "yaman-sitar", "tonic": "D", "bpm": 84, "seed": 1}   (tonic, bpm, seed optional)
         "timeline": [{"scene": "open", "bars": 2}, {"scene": "card", "card": "haldi", "bars": 2}, ...,
                      {"scene": "close", "bars": 2}]
Writes <film>/audio/music.wav  48 kHz stereo, peak -3 dBFS (render.cjs masters it to -16 LUFS)
       <film>/beats.json       the grid the film animates on: bpm, period, bars, sections (one per scene)
and sets <film>/film.json "duration" to the music's length.

    uv run design/invitations-2026/films/_music/score.py <film-dir> --bed daf|ambient

writes only <film>/audio/bed-<daf|ambient>.wav, on the same grid and to the same length as the score: the
versions without melody that a Muslim family may prefer (research brief 6.7). "daf" is the frame drum alone,
in the score's tala, with its fills at the scene changes and its tihai on the last sam; "ambient" is a
courtyard fountain over room tone, no music at all.

Every note is composed here, in a raga, and synthesised by instruments.py: no samples, no loops,
nothing borrowed, so the music is ours to use. Melodies are written in sargam:
  S r R g G m M P d D n N  (lower case = komal; M = tivra Ma), '.S' lower octave, "S'" upper octave,
  '-' holds the previous note one matra, '_' is a rest, 'a+b' puts two notes in one matra.
"""
import json
import sys
from pathlib import Path

import numpy as np
from scipy.io import wavfile

sys.path.insert(0, str(Path(__file__).resolve().parent))
import instruments as I  # noqa: E402

NOTE = {"S": 0, "r": 1, "R": 2, "g": 3, "G": 4, "m": 5, "M": 6, "P": 7, "d": 8, "D": 9, "n": 10, "N": 11}
TONIC = {"C": 60, "C#": 61, "Db": 61, "D": 62, "D#": 63, "Eb": 63, "E": 64, "F": 65, "F#": 66, "G": 67, "G#": 68,
         "A": 57, "A#": 58, "Bb": 58, "B": 59}

# ------------------------------------------------------------------ ragas (our own compositions)
# A and B are four-bar phrases (the sthayi and its answer); "end" is the cadence (last bar = final Sa);
# "alaap" is the slow opening before the drums come in. 8 matras a bar in keherwa/adi, 12 in dadra.
RAGAS = {
    "yaman": {   # Kalyan thaat, evening; the classic wedding raga (tivra Ma)
        "alaap": [".N - - R G - - -", "R - - - S - - -", ".N - .D - .N R - -", "S - - - - - - -"],
        "A": [".N R G - R - S -", ".N .D .N R - - S -", ".N R G M P - M G", "R G M G R - S -"],
        "B": ["G M D N S' - - N", "D P M G M D N D", "N R' S' N D P M G", "R G M P M G R S"],
        "end": [".N R G M P M G R", "S - - - - - - -"],
    },
    "bhupali": {  # pentatonic S R G P D: sunny, devotional, simple
        "alaap": ["S - - - - - .D - - S - -", "R - - G - - R - - S - -", "G - - P - - G - R S - -", "S - - - - - - - - - - -"],
        "A": ["G - R S - .D S - R G - -", "P - G D - P G - R S - -", "S - R G - P D - S' D - P", "G - P D - P G - R S - -"],
        "B": ["P - D S' - - S' - R' S' - D", "P - G P - D P - G R - -", "G - P D - S' D - P G - R", "G - R S - .D S - - - - -"],
        "end": ["S - R G - P G - R S - .D", "S - - - - - - - - - - -"],
    },
    "khamaj": {   # light-classical, romantic (N rising, n falling)
        "alaap": ["S - - G - - m - - G - -", "R - - S - - - - - - - -", "G - - m - - P - - D - -", "m - - G - - R S - - - -"],
        "A": ["G - m P - - D - n D - P", "m - G R - G m - - G - -", "S - G m - P D - N S' - -", "n - D P - m G - R S - -"],
        "B": ["P - D N - S' - - R' S' - -", "n - D P - D m - G - - -", "G - m P - D n - D P - m", "G - R S - - .n .D - S - -"],
        "end": ["G m P D - n D P - m G -", "S - - - - - - - - - - -"],
    },
    "kafi": {     # folk and festive (komal Ga, komal Ni)
        "alaap": ["S - - - R - g -", "m - g R S - - -", "R - m - P - - -", "m - g - R S - -"],
        "A": ["S R g - m P - -", "m P D n D P m -", "g m P - m g R S", "R - g R S - - -"],
        "B": ["P D n S' - n D P", "m P D - P m g -", "R m P - n D P m", "g R S - .n S - -"],
        "end": ["S R g m P m g R", "S - - - - - - -"],
    },
    "hijaz": {    # the Hijaz colour (komal Re, shuddha Ga): Sufi and nikah music
        "alaap": ["S - - - r - G -", "m - G r S - - -", "G - m - P - - -", "m - G - r S - -"],
        "A": ["S r G - m - G r", "S - .n S r - S -", "G m P - d - P m", "G - r G r - S -"],
        "B": ["P d n S' - n d P", "m P d - P m G -", "r G m P m G r S", ".n S r - S - - -"],
        "end": ["G m P d P m G r", "S - - - - - - -"],
    },
    "mohanam": {  # Carnatic pentatonic (same notes as Bhupali), bright and temple-festive
        "alaap": ["S - - - .D - S -", "R - G - R - S -", "G - P - D - P -", "G - R - S - - -"],
        "A": ["S R G - P - G R", "S - .D S R - - -", "G P D - S' - D P", "G - P G R - S -"],
        "B": ["P D S' - R' S' D P", "G P D P G - R -", "S R G P D P G R", "G R S .D S - - -"],
        "end": ["G P D S' D P G R", "S - - - - - - -"],
    },
    "hamsadhwani": {  # Carnatic, auspicious openings (S R G P N): South Indian weddings
        "alaap": ["S - - - .N - S -", "R - G - R - S -", "G - P - N - P -", "G - R - S - - -"],
        "A": ["S R G - P - N P", "G - R S - .N S -", "G P N S' - N P G", "R G P G R - S -"],
        "B": ["P N S' R' S' - N P", "G P N - P G R -", "S R G P N S' N P", "G R S .N S - - -"],
        "end": ["G P N S' N P G R", "S - - - - - - -"],
    },
    "pahadi": {   # hill folk, lilting and romantic (low Pa and Dha)
        "alaap": [".P - - .D - - S - - R - -", "G - - R - - S - - .D - -", "S - - R - - G - - m - -", "G - - R - - S - - - - -"],
        "A": [".P - .D S - R G - - R - S", ".D - S R - G R - S .D - -", "G - m P - D P - m G - R", "G - R S - .D S - - - - -"],
        "B": ["P - D S' - - D - P m - G", "G - m P - D P - G R - -", "S - R G - P D - P G - R", "G - R S - .N .D - S - - -"],
        "end": ["S - R G - m G - R S - .D", "S - - - - - - - - - - -"],
    },
    "charukeshi": {  # komal Dha and Ni over a major lower half: romantic, a little wistful
        "alaap": ["S - - - R - G -", "m - G R S - - -", "G - m - P - d -", "P - m G R S - -"],
        "A": ["S R G - m P - -", "d - P m G - R -", "G m P d n - d P", "m G R G R - S -"],
        "B": ["P d n S' - n d P", "m P d - P m G -", "R G m P d P m G", "R - G R S - - -"],
        "end": ["G m P d P m G R", "S - - - - - - -"],
    },
    "bilawal": {  # the major scale, sung like a hymn: for church weddings and neutral designs
        "alaap": ["S - - - G - - -", "P - - - G - R -", "S - - - R - G -", "R - - - S - - -"],
        "A": ["S - G - P - G -", "R - G m G - R -", "S - G - P - D -", "P - m G R - - -"],
        "B": ["G - P - S' - N -", "D - P m G - - -", "S - G - P m G R", "G - R .N S - - -"],
        "end": ["G - P m G - R -", "S - - - - - - -"],
    },
}

TALAS = {
    # matras per beat, theka per bar (one token per matra; '+' splits a matra), the fill that
    # replaces a bar's last tokens before a scene change, and how many matras the fill covers
    "keherwa": {"mpb": 2, "theka": "dha ge na ti na ka dhi na", "fill": "ti+ra ki+ta dha", "tihai": ["ti+ra", "ki+ta", "dha"]},
    "dadra": {"mpb": 3, "theka": "dha dhi na dha ti na dha dhi na dha ti na", "fill": "ti+ra ki+ta dha", "tihai": ["ti+ra", "ki+ta", "dha"]},
    "dholak": {"mpb": 2, "theka": "dha - ta ge - na ta -", "fill": "ta+ta ge+na dha", "tihai": ["ta+ta", "ge+na", "dha"]},
    "daf": {"mpb": 2, "theka": "dum - tek - dum dum tek -", "fill": "tek+tek tek+tek dum", "tihai": ["tek+tek", "tek", "dum"]},
    "adi": {"mpb": 2, "theka": "tha dhi thom nam tha dhi thom nam", "fill": "ta+ka dhi+mi tha", "tihai": ["ta+ka", "dhi+mi", "tha"]},
    "dholak6": {"mpb": 3, "theka": "dha - ta ge na - dha - ta ge na -", "fill": "ta+ta ge+na dha", "tihai": ["ta+ta", "ge+na", "dha"]},
    "none": {"mpb": 2, "theka": "_ _ _ _ _ _ _ _", "fill": "_ _ _", "tihai": ["_", "_", "_"]},
}

# the daf bed (--bed daf) keeps the score's grid: a bar is four beats of 2 or 3 matras
DAF_TALA = {2: TALAS["daf"],
            3: {"mpb": 3, "theka": "dum - - tek - tek dum - tek tek - -", "fill": "tek+tek tek+tek dum", "tihai": ["tek+tek", "tek", "dum"]}}

PRESETS = {
    # lead plays A, lead_b answers in B, both play the cadence. oct: octave of the lead's Sa.
    "yaman-sitar": {"raga": "yaman", "tala": "keherwa", "drum": "tabla", "lead": ("sitar", 0), "lead_b": ("santoor", 1),
                    "drone": "tanpura", "open_bell": "temple", "accent": "ghanti", "run": "santoor", "bpm": 84},
    "bhupali-santoor": {"raga": "bhupali", "tala": "dadra", "drum": "tabla", "lead": ("santoor", 1), "lead_b": ("bansuri", 1),
                        "drone": "tanpura", "open_bell": "temple", "accent": "ghanti", "run": "santoor", "bpm": 80},
    "khamaj-bansuri": {"raga": "khamaj", "tala": "dadra", "drum": "tabla", "lead": ("bansuri", 1), "lead_b": ("santoor", 1),
                       "drone": "tanpura", "open_bell": "chime", "accent": "ghanti", "run": "santoor", "bpm": 72},
    "kafi-dholak": {"raga": "kafi", "tala": "dholak", "drum": "dholak", "lead": ("santoor", 1), "lead_b": ("tumbi", 1),
                    "drone": "harmonium", "open_bell": None, "accent": "ghungroo", "run": "santoor", "manjira": True, "bpm": 104},
    "hijaz-qanun": {"raga": "hijaz", "tala": "daf", "drum": "daf", "lead": ("qanun", 1), "lead_b": ("bansuri", 1),
                    "drone": "harmonium", "open_bell": None, "accent": None, "run": "qanun", "bpm": 84},
    "mohanam-veena": {"raga": "mohanam", "tala": "adi", "drum": "mridangam", "lead": ("veena", 0), "lead_b": ("bansuri", 1),
                      "drone": "tanpura", "open_bell": "temple", "accent": "manjira", "run": "veena", "bpm": 88},
    "hamsadhwani-veena": {"raga": "hamsadhwani", "tala": "adi", "drum": "mridangam", "lead": ("veena", 0), "lead_b": ("santoor", 1),
                          "drone": "tanpura", "open_bell": "temple", "accent": "manjira", "run": "veena", "bpm": 92},
    "pahadi-bansuri": {"raga": "pahadi", "tala": "dholak6", "drum": "dholak", "lead": ("bansuri", 1), "lead_b": ("santoor", 1),
                       "drone": "tanpura", "open_bell": "chime", "accent": "ghungroo", "run": "santoor", "bpm": 76},
    "charukeshi-santoor": {"raga": "charukeshi", "tala": "keherwa", "drum": "tabla", "lead": ("santoor", 1), "lead_b": ("bansuri", 1),
                           "drone": "tanpura", "open_bell": "chime", "accent": "ghanti", "run": "santoor", "bpm": 78},
    "bilawal-chimes": {"raga": "bilawal", "tala": "none", "drum": "none", "lead": ("qanun", 1), "lead_b": ("bansuri", 1),
                       "drone": "harmonium", "open_bell": "chime", "accent": "chime", "run": "qanun", "bpm": 72},
}

TAIL = 3.0  # seconds after the last bar for the final note and bell to ring out


def parse_bar(text, sa, mpb_bar):
    """-> list of (matra_start, matras, midi) for one bar of sargam."""
    toks = text.split()
    if len(toks) != mpb_bar:
        raise ValueError(f"bar has {len(toks)} matras, expected {mpb_bar}: {text!r}")
    notes = []
    for i, tok in enumerate(toks):
        if tok == "-":
            if notes and notes[-1][3]:
                s, d, m, live = notes[-1]
                notes[-1] = (s, d + 1, m, True)
            continue
        if tok == "_":
            if notes:
                notes[-1] = notes[-1][:3] + (False,)
            continue
        parts = tok.split("+")
        for j, p in enumerate(parts):
            notes.append((i + j / len(parts), 1 / len(parts), note_midi(p, sa), True))
    return [(s, d, m) for s, d, m, _ in notes]


def note_midi(tok, sa):
    octave = 0
    while tok.startswith("."):
        octave -= 1
        tok = tok[1:]
    while tok.endswith("'"):
        octave += 1
        tok = tok[:-1]
    return sa + NOTE[tok] + 12 * octave


def scale_of(raga):
    pcs = set()
    for sec in ("alaap", "A", "B", "end"):
        for bar in RAGAS[raga][sec]:
            for tok in bar.replace("+", " ").split():
                if tok not in "-_":
                    pcs.add(NOTE[tok.strip(".'")])
    return sorted(pcs)


def write_bed(film, bed, mix, duration):
    (film / "audio").mkdir(exist_ok=True)
    wavfile.write(film / "audio" / f"bed-{bed}.wav", I.SR, (mix.T * 32767).astype(np.int16))
    print(json.dumps({"film": str(film), "bed": bed, "duration": duration}))


def main():
    if "--list" in sys.argv:
        for k, v in PRESETS.items():
            print(f"{k:18s} raga {v['raga']:8s} tala {v['tala']:8s} {v['lead'][0]}/{v['lead_b'][0]}  {v['bpm']} bpm")
        return
    film = Path(sys.argv[1]).resolve()
    bed = sys.argv[sys.argv.index("--bed") + 1] if "--bed" in sys.argv else None
    if bed not in (None, "daf", "ambient"):
        sys.exit(f"--bed takes daf or ambient, not {bed!r}")
    cfg = json.loads((film / "film.json").read_text())
    mus = cfg.get("music", {})
    P = PRESETS[mus.get("preset", "yaman-sitar")]
    raga, tala = RAGAS[P["raga"]], TALAS[P["tala"]]
    bpm = float(mus.get("bpm", P["bpm"]))
    I.seed(int(mus.get("seed", 1)))
    rng = I.rnd()
    sa = TONIC[mus.get("tonic", "D")]          # Sa in octave 4
    beat = 60 / bpm
    mpb = tala["mpb"]
    matra = beat / mpb
    mbar = 4 * mpb                               # matras per bar (4 beats)
    timeline = cfg["timeline"]
    bars_total = sum(int(s["bars"]) for s in timeline)
    bar_t = 4 * beat
    music_len = bars_total * bar_t
    duration = round(music_len + TAIL, 3)

    # sections on the grid
    sections, b = [], 0
    for s in timeline:
        sections.append({"name": s.get("card") or s["scene"], "scene": s["scene"], "bar": b, "beat": b * 4,
                         "t": round(b * bar_t, 4), "bars": int(s["bars"])})
        b += int(s["bars"])
    open_bars = sections[0]["bars"] if timeline[0]["scene"] == "open" else 0
    close_bars = sections[-1]["bars"] if timeline[-1]["scene"] == "close" else 2
    main_bars = bars_total - open_bars - close_bars

    lead = I.Bus(duration)
    lead_b = I.Bus(duration)
    drums = I.Bus(duration)
    drone = I.Bus(duration)
    bells = I.Bus(duration)
    if bed == "ambient":
        return write_bed(film, bed, I.courtyard(duration, fade_out=1.2), duration)

    def play(bus, inst, octv, events, vel=0.8, pan=0.0, legato=True):
        """events: list of (t, dur_s, midi)."""
        base = 12 * octv
        if inst == "bansuri":
            ev = []
            for i, (t, d, m) in enumerate(events):
                slur = legato and i > 0 and abs(events[i - 1][0] + events[i - 1][1] - t) < 0.02
                v = vel * rng.uniform(0.9, 1.05)
                # kan: a touch of the note above before a long note
                if d > 2.2 * matra and rng.uniform() < 0.35 and t > 0.1:
                    up = next_up(m)
                    ev.append((t - 0.06, 0.06, up + base, v * 0.8, slur))
                    slur = True
                ev.append((t + rng.normal(0, 0.006), d, m + base, v, slur))
            bus.add(I.bansuri(ev, duration + 1), 0, 0.55, pan)
            return
        for i, (t, d, m) in enumerate(events):
            v = vel * rng.uniform(0.86, 1.02)
            tt = t + rng.normal(0, 0.007)
            ring = min(3.2, d + 1.6)
            if d > 2.2 * matra and rng.uniform() < 0.25:
                bus.add(I.string(inst, next_up(m) + base, 0.4, v * 0.55, i), tt - 0.055, 0.8, pan)
            bus.add(I.string(inst, m + base, ring, v, i), tt, 1.0, pan)
            # santoor and qanun roll long notes; plucked strings let them ring
            if inst in ("santoor", "qanun") and d >= 2 * matra - 1e-6:
                step = matra / 4 if inst == "santoor" else matra / 3
                k, x = 1, step
                while x < d - step * 0.5:
                    bus.add(I.string(inst, m + base, 0.9, v * (0.42 - 0.12 * x / d), i + k), tt + x, 1.0, pan)
                    k += 1
                    x += step

    scale = scale_of(P["raga"])

    def next_up(m):
        pc = (m - sa) % 12
        for s in scale:
            if s > pc:
                return m + s - pc
        return m + 12 + scale[0] - pc

    def bar_events(text, bar_index):
        t0 = bar_index * bar_t
        return [(t0 + s * matra, d * matra, m) for s, d, m in parse_bar(text, sa, mbar)]

    if bed != "daf":   # the daf bed is the drum alone
        # ---- melody plan
        inst_a, oct_a = P["lead"]
        inst_b, oct_b = P["lead_b"]
        al = raga["alaap"]
        alaap = (al[:open_bars - 1] + [al[-1]]) if open_bars <= len(al) else [al[i % (len(al) - 1)] for i in range(open_bars - 1)] + [al[-1]]
        for i, txt in enumerate(alaap if open_bars else []):
            play(lead, inst_a, oct_a, bar_events(txt, i), vel=0.7, pan=0.08)
        plan = []
        seq = raga["A"] + raga["B"]
        while len(plan) < main_bars:
            for k, txt in enumerate(seq):
                if len(plan) >= main_bars:
                    break
                which = "A" if k < 4 else "B"
                plan.append((which, txt))
        for j, (which, txt) in enumerate(plan):
            bi = open_bars + j
            if which == "A" or inst_b is None:
                play(lead, inst_a, oct_a, bar_events(txt, bi), vel=0.82, pan=0.08)
            else:
                play(lead_b, inst_b, oct_b, bar_events(txt, bi), vel=0.8, pan=-0.1)
        end = raga["end"]
        close_start = open_bars + main_bars
        end_bars = ([raga["B"][3]] * max(0, close_bars - len(end))) + end[-close_bars:] if close_bars else []
        for j, txt in enumerate(end_bars):
            bi = close_start + j
            ev = bar_events(txt, bi)
            if j == len(end_bars) - 1:   # the final Sa rings
                ev = [(t, max(d, TAIL + bar_t * 0.5), m) for t, d, m in ev]
            play(lead, inst_a, oct_a, ev, vel=0.85, pan=0.08)
            if inst_b:
                play(lead_b, inst_b, oct_b + (1 if inst_b == inst_a else 0), ev, vel=0.6, pan=-0.12)

        # ---- drone
        if P["drone"] == "tanpura":
            strings = [sa - 5, sa, sa, sa - 12]      # Pa, Sa, Sa, kharaj Sa
            t = -0.4
            k = 0
            while t < duration - 1.0:
                m = strings[k % 4]
                gap = 1.05 if k % 4 < 3 else 1.6
                v = rng.uniform(0.75, 0.95)
                drone.add(I.string("tanpura", m, 5.5, v, k % 4), max(0, t), 1.0, -0.25 + 0.15 * (k % 2))
                t += gap * rng.uniform(0.97, 1.03)
                k += 1
        else:   # harmonium: Sa + Pa held, re-voiced each bar, breathing between
            for bi in range(bars_total):
                notes = [sa - 12, sa - 5, sa] if bi % 2 == 0 else [sa - 12, sa - 5, sa + (3 if 3 in scale else 4)]
                drone.add(I.harmonium(notes, bar_t + 0.25, 1900, 0.9), bi * bar_t, 1.0, -0.2)
            drone.add(I.harmonium([sa - 12, sa - 5, sa], TAIL + 0.5, 1600, 0.9), music_len, 1.0, -0.2)

    # ---- percussion
    ptala = DAF_TALA[mpb] if bed == "daf" else tala
    pdrum = "daf" if bed == "daf" else P["drum"]

    def stroke(name, t, vel):
        if pdrum == "none" or name in ("_", "-"):
            return None
        if pdrum == "tabla":
            return drums.add(I.tabla(name, I.midi_hz(sa), vel), t + rng.normal(0, 0.004), 1.0, -0.05)
        if pdrum == "dholak":
            return drums.add(I.dholak(name, vel), t + rng.normal(0, 0.004), 1.0, -0.05)
        if pdrum == "daf":
            return drums.add(I.daf("dum" if name == "dum" else "tek", vel), t + rng.normal(0, 0.004), 1.0, 0.0)
        return drums.add(I.mridangam(name, I.midi_hz(sa), vel), t + rng.normal(0, 0.004), 1.0, -0.05)

    def play_tokens(tokens, t0, vel=0.8, accent_first=True):
        for i, tok in enumerate(tokens):
            if tok in ("-", "_"):
                continue
            parts = tok.split("+")
            for j, p in enumerate(parts):
                v = vel * (1.15 if (i == 0 and j == 0 and accent_first) else 1.0) * rng.uniform(0.85, 1.0)
                stroke(p, t0 + (i + j / len(parts)) * matra, v)

    theka = ptala["theka"].split()
    reps = mbar // len(theka) if len(theka) < mbar else 1
    theka = (theka * reps)[:mbar]
    fill = ptala["fill"].split()
    scene_ends = {s["bar"] + s["bars"] - 1 for s in sections}
    first_main = open_bars
    t_final = (bars_total - 1) * bar_t
    th = ptala["tihai"]
    length = 3 * len(th) + 2                     # three phrases, two one-matra gaps
    t_tihai = t_final - (length - 1) * matra     # its last stroke lands on the final sam
    # entry flourish into the first sam
    if open_bars and bed != "daf":
        t_sam = first_main * bar_t
        play_tokens(fill[:-1], t_sam - (len(fill) - 1) * matra, 0.6, accent_first=False)
    for bi in range(0 if bed == "daf" else first_main, bars_total - 1):   # the daf bed plays softly from the top
        t0 = bi * bar_t
        vel = 0.5 if bi < first_main else 0.62 + 0.12 * min(1, (bi - first_main) / max(1, main_bars))
        toks = list(theka)
        if bi in scene_ends:
            toks = toks[:mbar - (len(fill) - 1)] + fill[:-1]
        # the theka stops where the tihai begins
        keep = [tok if t0 + i * matra < t_tihai - 1e-6 else "_" for i, tok in enumerate(toks)]
        play_tokens(keep, t0, vel)
    for r in range(3):
        play_tokens(th, t_tihai + r * (len(th) + 1) * matra, 0.78 + 0.06 * r, accent_first=False)
    if P.get("manjira"):
        for bi in range(first_main, bars_total - 1):
            for k in range(4):
                bells.add(I.bell("manjira", vel=0.5 if k % 2 else 0.7), bi * bar_t + k * beat + rng.normal(0, 0.004), 0.18, 0.35)

    # ---- bells, accents and runs at scene changes
    if P["open_bell"]:
        bells.add(I.bell(P["open_bell"], I.midi_hz(sa - 12 + 7) if P["open_bell"] == "temple" else I.midi_hz(sa + 24)), 0.0, 0.55, 0.0)
        bells.add(I.bell(P["open_bell"], I.midi_hz(sa - 12 + 7) if P["open_bell"] == "temple" else I.midi_hz(sa + 24), 0.8),
                  t_final, 0.5, 0.0)
    for s in sections[1:]:
        t = s["t"]
        if P["accent"] == "ghungroo":
            bells.add(I.ghungroo(0.5, 70, 0.9), t - 0.08, 0.55, 0.25)
        elif P["accent"]:
            bells.add(I.bell(P["accent"], I.midi_hz(sa + 36) if P["accent"] == "ghanti" else None, 0.7), t, 0.22, 0.3)
        if P.get("run"):
            # a quick ascending run over the last half beat, landing on the new scene
            pcs = scale + [12]
            run = [sa + 12 + p for p in pcs[-6:]]
            dt = (beat * 0.5) / len(run)
            for k, m in enumerate(run):
                lead.add(I.string(P["run"], m, 0.9, 0.35 + 0.05 * k, k), t - beat * 0.5 + k * dt, 0.7, 0.2)

    # ---- mix
    n = I.ns(duration)
    if bed == "daf":   # the daf alone, in a little more room
        dry, send = drums.x[:, :n] * 0.6, drums.x[:, :n] * 0.3
    else:
        dry = (lead.x * 0.62 + lead_b.x * 0.55 + drums.x * 0.5 + drone.x * 0.24 + bells.x * 0.5)[:, :n]
        send = (lead.x * 0.45 + lead_b.x * 0.45 + drums.x * 0.12 + drone.x * 0.2 + bells.x * 0.5)[:, :n]
    wet = I.reverb(send, 1.0, length=3.0, decay=1.25)[:, :n] - send
    mix = dry + 0.32 * wet
    mix = np.stack([I.filt(ch, "highpass", 35, 2) for ch in mix])
    mix = np.stack([I.shelf(ch, 9000, -2.0) for ch in mix])
    mix = I.compress(mix, -22, 2.0)
    mix /= np.abs(mix).max() + 1e-9
    fade = I.ns(1.2)
    mix[:, -fade:] *= np.linspace(1, 0, fade) ** 2
    mix = I.limit(mix * 10 ** (-3 / 20), -3.0)
    if bed == "daf":   # a lone drum is all peak: 5 dB into the limiter brings it near the music's loudness (about -17 LUFS)
        mix = I.limit(mix * 10 ** (5 / 20), -3.6)
    if bed:
        return write_bed(film, bed, mix, duration)

    (film / "audio").mkdir(exist_ok=True)
    wavfile.write(film / "audio" / "music.wav", I.SR, (mix.T * 32767).astype(np.int16))
    if "--stems" in sys.argv:   # for debugging the arrangement
        for name, bus in (("lead", lead), ("lead_b", lead_b), ("drums", drums), ("drone", drone), ("bells", bells)):
            x = bus.x[:, :n]
            wavfile.write(film / "audio" / f"stem_{name}.wav", I.SR, (x.T / (np.abs(x).max() + 1e-9) * 0.7 * 32767).astype(np.int16))
    beats = [round(k * beat, 5) for k in range(int(duration / beat) + 1)]
    grid = {"bpm": bpm, "period": round(beat, 6), "offset": 0.0, "matra": round(matra, 6), "bar": round(bar_t, 6),
            "beats": beats, "downbeats": [round(k * bar_t, 5) for k in range(bars_total + 1)],
            "sections": sections, "duration": duration, "music_end": round(music_len, 4),
            "source": f"score.py preset {mus.get('preset', 'yaman-sitar')} ({P['raga']}, {P['tala']}) tonic {mus.get('tonic', 'D')}"}
    (film / "beats.json").write_text(json.dumps(grid, indent=1))
    cfg["duration"] = duration
    (film / "film.json").write_text(json.dumps(cfg, indent=1, ensure_ascii=False))
    print(json.dumps({"film": str(film), "duration": duration, "bars": bars_total, "bpm": bpm,
                      "preset": mus.get("preset", "yaman-sitar")}))


if __name__ == "__main__":
    main()

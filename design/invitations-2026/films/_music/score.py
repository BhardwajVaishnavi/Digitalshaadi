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
Writes <film>/audio/music.wav  48 kHz stereo, peak -3 dBFS (render.cjs masters it to -16 LUFS, -2 dBTP at most)
       <film>/beats.json       the grid the film animates on: bpm, period, bars, sections (one per scene), and the
                               cues: which cuts carry the accent and the run
and sets <film>/film.json "duration" to the film's length: the music and its ring-out, rounded up to a whole frame at
30 fps, so the picture, the sound and the container agree.

The ending rings out: nothing is struck or plucked after the final sam but the final note itself, a roll stops by the
end of the last bar, the bell struck on the final sam dies by its own release by the last frame, and the last three
seconds are decay only (the closing 1.2 s fade is only a guard). The raga's cadence phrase leads into the final Sa
even in a 1-bar close (a save-the-date cut), from the bar before it. The cut accent (a bell, the manjira or the
ghungroo) and the run mark two cuts only, into the main card's scene (film.json "open_card") and into the close; every
other cut lands on the percussion fill alone, or, with no percussion (bilawal-chimes), on a quiet chime. Bells and the
tuned drum heads sit in the raga, and every tuned stroke or pluck that starts while its pitch already rings starts in
phase with it.

    uv run design/invitations-2026/films/_music/score.py <film-dir> --bed daf|ambient

writes only <film>/audio/bed-<daf|ambient>.wav, on the same grid and to the same length as the score: the
versions without melody that a Muslim family may prefer (research brief 6.7). "daf" is the frame drum alone,
in the score's tala, with its fills at the scene changes and its tihai on the last sam; "ambient" is a
courtyard fountain over room tone, no music at all.

--stems also writes audio/stem_<bus>.wav (with --bed daf, audio/bed-daf/stem_<part>.wav): each bus at its gain in
the dry mix, the drums by head, and the room, as 32-bit float; they sum to the mix as it enters the master chain.
check_music.py reads them.

Every note is composed here, in a raga, and synthesised by instruments.py: no samples, no loops,
nothing borrowed, so the music is ours to use. Melodies are written in sargam:
  S r R g G m M P d D n N  (lower case = komal; M = tivra Ma), '.S' lower octave, "S'" upper octave,
  '-' holds the previous note one matra, '_' is a rest, 'a+b' puts two notes in one matra.
"""
import json
import math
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
                       "drone": "harmonium", "open_bell": "chime", "accent": "chime", "run": "qanun", "fill": "chime",
                       "bpm": 72},
}

TAIL = 3.0  # seconds after the last bar for the final note and bell to ring out
FPS = 30    # the films' frame rate: the length is rounded up to a whole frame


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


OPEN_BELL_GAIN = 0.15   # the opening strike. Where a bell opens the film, it is alone in the first 200 ms, and at 0.2
                        # it sat only 7.1-8 dB under the loudest 50 ms on bilawal, hamsadhwani and mohanam
LEAD_AFTER_BELL = 0.25  # s: where a bell opens the film, the alaap's first note enters this long after its strike
                        # (before, bilawal's qanun entered with the chime: 3.4 dB, and only the guard met the margin)
ALAAP_FIRST_VEL = 0.5   # the alaap's first bar (0.7 after it)
DAF_FIRST_VEL = 0.2     # the daf bed's first bar (0.5 after it; at 0.3 the bed opened 5.8 dB under its loudest)
ROLL_GAIN = {"santoor": 0.7, "qanun": 1.0}   # a roll's strokes ring in phase with the string (play()), so the
                        # santoor's build up: at 0.7 a rolled note is as loud as strokes at random phases make it, the
                        # middle of where the beat grid left it (4.7 dB softer to 4.6 dB louder, by note and key; seven
                        # notes at 11 and 16 strokes a second); the qanun's slower roll builds up less
OPEN_MARGIN_DB = 7.5   # the first 200 ms sit at least this far under the loudest 50 ms: S1 asks 6 on the delivered
                       # file, and render.cjs's limiter takes up to a dB of it (the loudest moments are its peaks)
ACCENT_GAIN = 0.22     # the cut accent's bell (velocity 0.7)
FILL_UNDER_DB = 10.0   # the fill at an unmarked cut (a preset with no percussion: bilawal-chimes) is struck this far
                       # under the accent, a fourth below it, on Pa (SQ3)
MEET_DB = 6.0          # SQ10: a tuned stroke or pluck that starts while its pitch rings within this many dB of it starts
ALIGN_SPAN = 0.6       # in phase with what rings there: compared over its first ALIGN_SPAN s (place_all)


def open_quietly(mix):
    """A guard on the opening, as a mixing engineer rides the fader: if the first 200 ms (50 ms windows, mono) are not
    OPEN_MARGIN_DB under the loudest 50 ms of the film, the first 1.5 s are brought down by the shortfall, easing back
    to full level along a raised cosine. The arrangement opens softly on its own (every preset and bed is at least
    OPEN_MARGIN_DB under on the sweep's timeline, in D and in G: check_music.py); this is a safety for any other
    timeline. Returns the mix and {the margin before the guard, the guard's dip}, which main() prints."""
    w = I.SR // 20
    m = mix.mean(axis=0)
    k = len(m) // w
    lv = 10 * np.log10((m[:k * w].reshape(k, w) ** 2).mean(axis=1) + 1e-20)
    margin = float(lv.max() - lv[:4].max())
    short = OPEN_MARGIN_DB - margin
    info = {"open_margin_unguarded_db": round(margin, 2), "open_guard_db": round(max(0.0, short), 2)}
    if short <= 0:
        return mix, info
    n = I.ns(1.5)
    g = np.ones(mix.shape[1])
    g[:n] = 10 ** (-short * (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, n))) / 20)
    return mix * g, info


def write_bed(film, bed, mix, duration, info=None):
    (film / "audio").mkdir(exist_ok=True)
    wavfile.write(film / "audio" / f"bed-{bed}.wav", I.SR, (mix.T * 32767).astype(np.int16))
    print(json.dumps({"film": str(film), "bed": bed, "duration": duration, **(info or {})}))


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
    t_final = (bars_total - 1) * bar_t             # the final sam
    # a whole number of frames: render.cjs renders round(duration * 30) frames and fits every audio track to them
    duration = round(math.ceil((music_len + TAIL) * FPS - 1e-6) / FPS, 6)
    sa_hz = I.midi_hz(sa)

    # sections on the grid
    sections, b = [], 0
    for s in timeline:
        sections.append({"name": s.get("card") or s["scene"], "scene": s["scene"], "bar": b, "beat": b * 4,
                         "t": round(b * bar_t, 4), "bars": int(s["bars"])})
        b += int(s["bars"])
    open_bars = sections[0]["bars"] if timeline[0]["scene"] == "open" else 0
    close_bars = sections[-1]["bars"] if timeline[-1]["scene"] == "close" else 2
    main_bars = bars_total - open_bars - close_bars
    # the cadence: the raga's end phrase closes the film, its last bar the final Sa on the final sam. A close shorter
    # than the phrase (a save-the-date cut's 1-bar close, VP9) takes the phrase's first bar from the bar before it, so
    # the film still cadences into Sa; never the film's first bar. Before, a 1-bar close played the final Sa alone,
    # and a 3-bar cut (open 2, close 1) held Sa in its last two bars
    cad_bars = max(close_bars, min(len(raga["end"]), bars_total - 1))
    alaap_bars = min(open_bars, bars_total - cad_bars)       # the melody's opening bars, before the cadence
    plan_bars = max(0, bars_total - cad_bars - open_bars)    # and its main body

    lead = I.Bus(duration)
    lead_b = I.Bus(duration)
    drums = I.Bus(duration)
    drone = I.Bus(duration)
    bells = I.Bus(duration)
    accents = I.Bus(duration)    # the cut accent, at the two marked cuts only
    runs = I.Bus(duration)       # the run into those two cuts
    fills = I.Bus(duration)      # the quiet strike at the other cuts, where a preset has no percussion to land on
    if bed == "ambient":   # the fountain recedes over the ring-out, as the score does
        return write_bed(film, bed, I.courtyard(duration, fade_out=1.2, recede=duration - music_len), duration)

    gain_dry = {"lead": 0.62, "lead_b": 0.55, "drums": 0.5, "drone": 0.24, "bells": 0.5, "accents": 0.5, "runs": 0.62,
                "fills": 0.5}
    gain_send = {"lead": 0.45, "lead_b": 0.45, "drums": 0.12, "drone": 0.2, "bells": 0.5, "accents": 0.5, "runs": 0.45,
                 "fills": 0.5}
    g_drums = 0.6 if bed == "daf" else gain_dry["drums"]
    named = {"lead": lead, "lead_b": lead_b, "drone": drone, "bells": bells, "accents": accents, "runs": runs,
             "fills": fills}

    # ---- placing the sounds (SQ10). A held sound (the flute's line, the harmonium) goes straight onto its bus; every
    # tuned stroke and pluck (strings, the tuned drum heads, the bells) is noted with its pitch and placed when the
    # whole arrangement is written, in time order (place_all), so that each can start in phase with what already rings
    # at its pitch in any bus. Struck at random against a ringing partial of its own pitch, two sounds cancel where
    # their levels cross: below 300 Hz the band fell up to 10.5 dB in 10 ms and stayed 6 dB under for up to 190 ms (a
    # tanpura pluck on the dholak's bass ringing on Sa; engine-verify-sound.md, V1). `mono` is the dry mix so far, both
    # channels summed, at the mix's gains: what a new sound meets
    mono = np.zeros(lead.x.shape[1])
    events = []

    def mono_add(sig, at, w):
        s0 = int(round(at * I.SR))
        if s0 < 0:
            sig, s0 = sig[-s0:], 0
        e = min(s0 + len(sig), len(mono))
        if e > s0:
            mono[s0:e] += w * sig[:e - s0]

    def pan_sum(pan):   # what I.stereo's pan leaves of a sound in the sum of the two channels
        a = (pan + 1) / 2
        return math.sqrt(1 - a) + math.sqrt(a)

    def put(where, sig, at, gain=1.0, pan=0.0, onset=True):
        """A sound onto its bus (a name in `named`, or ("drum", head)) and into `mono` (the daf bed's mix is its drum
        alone: nothing else goes into its `mono`)."""
        if isinstance(where, tuple):
            drum_add(where[1], sig * gain, at, pan, onset)
            mono_add(sig, at, gain * g_drums * pan_sum(pan))
        else:
            named[where].add(sig, at, gain, pan)
            if bed != "daf":
                mono_add(sig, at, gain * gain_dry[where] * pan_sum(pan))

    def later(where, sig, at, gain=1.0, pan=0.0, f=None, kind="note", group=None, follows=None):
        """A tuned stroke or pluck, placed by place_all: f is its pitch (Hz); a note that leads a group (its roll)
        gives the group's id, and the group's strokes follow it, moving with it."""
        events.append({"t": at, "where": where, "sig": sig, "gain": gain, "pan": pan, "f": f, "kind": kind,
                       "group": group, "follows": follows})

    def align(sig, t, f, w):
        """The shift (s, at most half a period of f either way) that starts `sig` (placed at t, weighted w in the dry
        mix) in phase with what already rings at f in `mono`; None when the two never come within MEET_DB of each
        other in its first ALIGN_SPAN s (while it sounds within 30 dB of its own peak there). Both are taken at f
        through Hann windows of 10 periods (40 ms at least) every 10 ms; the phase is their mean difference, weighted
        to where their levels are nearest each other (where they would cancel)."""
        a = int(round(t * I.SR))
        L = I.ns(max(0.04, 10.0 / f))
        m = min(len(sig), I.ns(ALIGN_SPAN), len(mono) - a)
        if a < 0 or m < L + I.ns(0.02):
            return None
        ph = np.exp(-2j * np.pi * f * np.arange(m) / I.SR)
        h = np.hanning(L)
        win = np.lib.stride_tricks.sliding_window_view
        X = win(sig[:m] * (w * ph), L)[::I.ns(0.01)] @ h
        Y = win(mono[a:a + m] * ph, L)[::I.ns(0.01)] @ h
        ax, ay = np.abs(X) + 1e-30, np.abs(Y) + 1e-30
        live = ax >= ax.max() * 10 ** (-30 / 20)
        near = live & (np.abs(20 * np.log10(ax / ay)) <= MEET_DB)
        if not near.any():
            return None
        c = np.sum(X * np.conj(Y) / (ax * ay) * (np.minimum(ax, ay) / np.maximum(ax, ay)) * live)
        return float(np.angle(c) / (2 * np.pi * f))

    def head_pitch(x):
        """A gliding bass head's pitch: where its glide ends, on the raga's Sa or Pa (instruments.py), found as the
        strongest partial from 50 to 400 Hz in its 80-400 ms."""
        seg = x[I.ns(0.08):I.ns(0.4)]
        if len(seg) < I.ns(0.1):
            return None
        X = np.abs(np.fft.rfft(seg * np.hanning(len(seg)), 1 << 15))
        fr = np.fft.rfftfreq(1 << 15, 1 / I.SR)
        return I.raga_hz(float(fr[np.argmax(np.where((fr >= 50) & (fr <= 400), X, 0))]), sa_hz)

    placed = {"tuned": 0, "aligned": 0, "largest_shift_ms": 0.0}
    align_log = []    # (time, where, Hz, shift in ms or None): --stems writes it as stem_align.json

    def place_all():
        """Places the noted strokes and plucks in time order. Each starts in phase with what rings at its pitch when
        that comes within MEET_DB of it (align); a roll's strokes move with their note; a tuned drum head that meets
        nothing keeps to its own ring's cycle (in_phase), as before. A bass head's new stroke first damps its last
        ring (choke)."""
        shift = {}
        for i in sorted(range(len(events)), key=lambda i: (events[i]["t"], i)):
            e = events[i]
            t = e["t"]
            if e["follows"] is not None:
                t += shift.get(e["follows"], 0.0)
            else:
                if e["kind"] == "bass":
                    choke(e["where"][1], t)
                d = None
                if e["f"]:
                    placed["tuned"] += 1
                    w = e["gain"] * pan_sum(e["pan"]) * (g_drums if isinstance(e["where"], tuple) else gain_dry[e["where"]])
                    if bed == "daf" and not isinstance(e["where"], tuple):
                        w = 0.0
                    d = align(e["sig"], t, e["f"], w) if w else None
                if e["f"]:
                    align_log.append([round(t, 4), e["where"] if isinstance(e["where"], str) else "drums-" + e["where"][1],
                                      round(e["f"], 2), None if d is None else round(d * 1000, 3)])
                if d is not None:
                    if t + d < 0:
                        d += 1 / e["f"]
                    t += d
                    placed["aligned"] += 1
                    placed["largest_shift_ms"] = max(placed["largest_shift_ms"], round(abs(d) * 1000, 2))
                elif e["kind"] == "head":
                    t = in_phase(e["where"][1], e["f"], t)
                if e["group"] is not None:
                    shift[e["group"]] = t - e["t"]
            t = max(0.0, t)
            put(e["where"], e["sig"], t, e["gain"], e["pan"])
            if e["kind"] == "bass":
                ringing[e["where"][1]] = (t, e["sig"] * e["gain"], e["pan"])

    groups = [0]

    def new_group():
        groups[0] += 1
        return groups[0]

    def play(bus, inst, octv, notes, vel=0.8, pan=0.0, legato=True, final=False):
        """notes: list of (t, dur_s, midi). final: the last note is the film's final note. A string then rings,
        undamped, from the final sam to the end of the film (a roll stops by the end of the last bar, dying away);
        the flute breathes out by the end of the last bar. Nothing sounds anew in the ring-out. bus: a name in
        `named`. A string's notes are placed by place_all (later); the flute's line goes straight onto its bus."""
        base = 12 * octv
        if inst == "bansuri":
            ev = []
            for i, (t, d, m) in enumerate(notes):
                slur = legato and i > 0 and abs(notes[i - 1][0] + notes[i - 1][1] - t) < 0.02
                v = vel * rng.uniform(0.9, 1.05)
                # kan: a touch of the note above before a long note
                if d > 2.2 * matra and rng.uniform() < 0.35 and t > 0.1:
                    up = next_up(m)
                    ev.append((t - 0.06, 0.06, up + base, v * 0.8, slur))
                    slur = True
                if final and i == len(notes) - 1:   # a diminuendo to nothing by the end of the last bar
                    d = max(0.3, music_len - t)
                    ev.append((max(0.0, t + rng.normal(0, 0.006)), d, m + base, v, slur, min(1.0, 0.6 * d)))
                else:   # (no note starts before the film: one cut off at its start clicks)
                    ev.append((max(0.0, t + rng.normal(0, 0.006)), d, m + base, v, slur))
            put(bus, I.bansuri(ev, duration + 1), 0, 0.55, pan)
            return
        for i, (t, d, m) in enumerate(notes):
            v = vel * rng.uniform(0.86, 1.02)
            tt = max(0.0, t + rng.normal(0, 0.007))   # no note starts before the film: one cut off at its start clicks
            last = final and i == len(notes) - 1
            ring = duration - max(0.0, tt) if last else min(3.2, d + 1.6)
            if d > 2.2 * matra and rng.uniform() < 0.25 and tt >= 0.055:
                later(bus, I.string(inst, next_up(m) + base, 0.4, v * 0.55, i), tt - 0.055, 0.8, pan,
                      f=I.midi_hz(next_up(m) + base))
            # the final note is left undamped, its sympathetic strings ringing: it rings four times as long
            g = new_group()
            later(bus, I.string(inst, m + base, ring, v, i, sustain=4.0 if last else 1.0), tt, 1.0, pan,
                  f=I.midi_hz(m + base), group=g)
            # santoor and qanun roll long notes; plucked strings let them ring. Each stroke lands a whole number of the
            # string's periods after the first (at most half a period, 3.4 ms at 147 Hz, off the beat grid), so it rings
            # in phase with the string. Struck on the grid alone, a roll is periodic at its rate, and a periodic sound has
            # lines only at multiples of that rate: the rolled note sounded at the multiple nearest it, its neighbours
            # beside it (a rolled Sa4 in D at 16 strokes a second: 288 Hz, 34 cents flat, with 304 Hz 6 dB under it)
            if inst in ("santoor", "qanun") and d >= 2 * matra - 1e-6:
                step = matra / 4 if inst == "santoor" else matra / 3
                per = I.roll_period(m + base)
                stop = min(d, music_len - tt) if last else d     # the final roll stops by the end of the last bar
                k, x = 1, step
                while x < stop - step * 0.5:
                    rv = (0.42 - (0.32 if last else 0.12) * x / stop) * ROLL_GAIN[inst]
                    later(bus, I.string(inst, m + base, 0.9, v * rv, i + k), tt + round(x / per) * per, 1.0, pan,
                          follows=g)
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
        alaap = (al[:alaap_bars - 1] + [al[-1]]) if alaap_bars <= len(al) else [al[i % (len(al) - 1)] for i in range(alaap_bars - 1)] + [al[-1]]
        for i, txt in enumerate(alaap if alaap_bars else []):   # the alaap begins softly and grows into the piece
            ev = bar_events(txt, i)
            if i == 0 and P["open_bell"] and LEAD_AFTER_BELL and ev and ev[0][0] < 1e-6 and ev[0][1] > 2 * LEAD_AFTER_BELL:
                ev[0] = (LEAD_AFTER_BELL, ev[0][1] - LEAD_AFTER_BELL, ev[0][2])
            play("lead", inst_a, oct_a, ev, vel=ALAAP_FIRST_VEL if i == 0 else 0.7, pan=0.08)
        plan = []
        seq = raga["A"] + raga["B"]
        while len(plan) < plan_bars:
            for k, txt in enumerate(seq):
                if len(plan) >= plan_bars:
                    break
                which = "A" if k < 4 else "B"
                plan.append((which, txt))
        for j, (which, txt) in enumerate(plan):
            bi = open_bars + j
            if which == "A" or inst_b is None:
                play("lead", inst_a, oct_a, bar_events(txt, bi), vel=0.82, pan=0.08)
            else:
                play("lead_b", inst_b, oct_b, bar_events(txt, bi), vel=0.8, pan=-0.1)
        end = raga["end"]
        cad_start = bars_total - cad_bars
        end_bars = ([raga["B"][3]] * max(0, cad_bars - len(end))) + end[-cad_bars:] if cad_bars else []
        for j, txt in enumerate(end_bars):
            bi = cad_start + j
            ev = bar_events(txt, bi)
            last = j == len(end_bars) - 1    # the final Sa rings to the end of the film
            play("lead", inst_a, oct_a, ev, vel=0.85, pan=0.08, final=last)
            if inst_b:
                play("lead_b", inst_b, oct_b + (1 if inst_b == inst_a else 0), ev, vel=0.6, pan=-0.12, final=last)

        # ---- drone
        if P["drone"] == "tanpura":
            strings = [sa - 5, sa, sa, sa - 12]      # Pa, Sa, Sa, kharaj Sa
            t, k = 0.65, 1    # the drone enters after the opening strike and the alaap's first note, on its second string
            while t < t_final:      # no pluck after the final sam: the drone rings out under the final note
                m = strings[k % 4]
                gap = 1.05 if k % 4 < 3 else 1.6
                v = rng.uniform(0.75, 0.95)
                later("drone", I.string("tanpura", m, 5.5, v, k % 4), max(0, t), 1.0, -0.25 + 0.15 * (k % 2), f=I.midi_hz(m))
                t += gap * rng.uniform(0.97, 1.03)
                k += 1
        else:   # harmonium: Sa and Pa held on the bellows through the piece, the top voice moving between Sa and ga
            # (or Ga) bar by bar. A held reed is not sounded again at each bar (two soundings of one reed meet at random
            # phases and cancel, a dip like a cut); the bass reed is off (the drum's bass head glides through its
            # pitches and beats against it); the bellows breathe at each bar line, a dip of 1.5 dB. The first chord
            # swells in slowly, so the film does not open on its loudest moment; the last is held from the final sam
            # to the end of the bar and the bellows close over 2.5 s, nothing sounded anew in the ring-out.
            end = music_len + 2.5
            hx = np.zeros(I.ns(end) + I.SR)
            # the main reeds sound to the end; the celeste reeds, which beat against them a little sharp, close over the
            # last bar, so the drone's release is a plain fall and not a beat swelling over it
            held = I.harmonium([sa - 12, sa - 5], end, 1900, 0.9 * 2 / 3, attack=0.8, release_s=2.5, reeds=((1.0, 1.0),))
            hx[:len(held)] += held
            cel = I.harmonium([sa - 12, sa - 5], music_len, 1900, 0.9 * 2 / 3, attack=0.8, release_s=bar_t, reeds=((1.0042, 0.8),))
            hx[:len(cel)] += cel
            tops = [sa if (bi % 2 == 0 or bi == bars_total - 1) else sa + (3 if 3 in scale else 4) for bi in range(bars_total)]
            b0 = 0
            while b0 < bars_total:
                b1 = b0
                while b1 + 1 < bars_total and tops[b1 + 1] == tops[b0]:
                    b1 += 1
                last = b1 == bars_total - 1
                kw = dict(attack=0.8 if b0 == 0 else 0.15)
                if last:   # the last top note: its celeste reed closes over the bar, its main reed with the bellows
                    seg = [I.harmonium([tops[b0]], (b1 + 1 - b0) * bar_t + 2.5, 1900, 0.9 / 3, release_s=2.5, reeds=((1.0, 1.0),), **kw),
                           I.harmonium([tops[b0]], (b1 + 1 - b0) * bar_t, 1900, 0.9 / 3, release_s=bar_t, reeds=((1.0042, 0.8),), **kw)]
                else:
                    seg = [I.harmonium([tops[b0]], (b1 + 1 - b0) * bar_t + 0.15, 1900, 0.9 / 3, release_s=0.3, bass_reed=False, **kw)]
                k0 = I.ns(b0 * bar_t)
                for top in seg:
                    hx[k0:k0 + len(top)] += top[:len(hx) - k0]
                b0 = b1 + 1
            th_ = I.tv(len(hx))
            breath = np.ones(len(hx))
            for bi in range(1, bars_total):
                u = np.clip((th_ - bi * bar_t) / 0.25, -1, 1)
                breath -= 0.16 * (0.5 + 0.5 * np.cos(np.pi * u))
            put("drone", hx * breath, 0.0, 1.0, -0.2)

    # ---- percussion
    ptala = DAF_TALA[mpb] if bed == "daf" else tala
    pdrum = "daf" if bed == "daf" else P["drum"]

    # every drum head is tuned to the raga's Sa or Pa: the heads that ring at one pitch here, nearest to where they sat
    # before (the tabla's dayan and the mridangam's right head on Sa, all their strokes, the closed ones too); the bass
    # heads that glide (the tabla's bayan, the dholak's bass) in instruments.py, where each glide ends on the raga's Sa
    # or Pa. A head's inharmonic overtones are the colour of its stroke: each dies within 120 ms of the stroke, and what
    # rings on after that lies in the raga (check_music.py, drum_partials)
    dholak_hz = I.raga_hz(420, sa_hz)
    dum_hz, tek_hz = I.raga_hz(68, sa_hz), I.raga_hz(330, sa_hz)
    thom_hz = I.raga_hz(95, sa_hz)

    # the bass heads glide in pitch (the palm presses the skin): each stroke takes the membrane over from the last,
    # instead of the old ring sounding on beside it at another pitch, where the two beat (falls of 6-7 dB in 10 ms
    # below 300 Hz). The palm damps the old ring the way a hand does, over a few of its cycles: 3.5 dB every 10 ms
    # (a 25 ms time constant), not at once, which is itself a stop when the new stroke is a muted slap (12 dB in
    # 10 ms). The tuned heads ring at one pitch and simply add, as a struck membrane does.
    ringing = {}
    drum_parts = {}   # the drums bus kept apart by head (the daf's dum and tek apart): --stems writes each
    drum_onsets = {}  # and each part's stroke times (stem_drums.json), for check_music.py's ring test

    def drum_add(part, x, t, pan, onset=True):
        if part not in drum_parts:
            drum_parts[part] = I.Bus(duration)
        drum_parts[part].add(x, t, 1.0, pan)
        if onset:
            drum_onsets.setdefault(part, []).append(round(float(t), 5))

    def choke(head, t):
        """The palm damps the head's last ring from t, where its next stroke lands: the ring, placed whole, is
        corrected by what the damping takes away."""
        prev = ringing.get(head)
        if prev is None:
            return
        t0, y, p0 = prev
        s0 = int(round(t0 * I.SR))
        k = int(round(t * I.SR)) - s0
        if 0 <= k < len(y):
            put(("drum", head), y[k:] * (np.exp(-I.tv(len(y) - k) / 0.025) - 1.0), (s0 + k) / I.SR, 1.0, p0, onset=False)

    # the tuned heads ring at one pitch, and a stroke on one still ringing joins the ring in phase: its onset moves, by
    # under half a period of the head's pitch (1.7 ms on Sa4, under 7 ms on the daf's dum: inside the timing's own
    # 4 ms spread), to where the ring starts a cycle. Struck against the ring, the two cancel at random (a 'tha' on a
    # ringing 'nam' fell 6.5 dB in 10 ms below 300 Hz and stayed down). Since round 3 a stroke that meets its pitch
    # ringing within MEET_DB (its own head's ring, or another instrument's note) starts in phase with all of it
    # (place_all); one that meets nothing keeps to its head's cycle here
    phase_ref = {}

    def in_phase(key, f, t):
        t0 = phase_ref.setdefault(key, t)
        return t0 + round((t - t0) * f) / f

    def stroke(name, t, vel):
        if pdrum == "none" or name in ("_", "-"):
            return None
        if pdrum == "tabla":
            hs, pan = I.tabla(name, sa_hz, vel, heads=True), -0.05
        elif pdrum == "dholak":
            hs, pan = I.dholak(name, vel, treble_hz=dholak_hz, sa=sa_hz, heads=True), -0.05
        elif pdrum == "daf":
            hs, pan = I.daf("dum" if name == "dum" else "tek", vel, dum_hz=dum_hz, tek_hz=tek_hz, heads=True), 0.0
        else:
            hs, pan = I.mridangam(name, sa_hz, vel, thom_hz=thom_hz, heads=True), -0.05
        tt = max(0.0, t + rng.normal(0, 0.004))
        pitch = {"right": ("right", sa_hz), "dayan": ("dayan", sa_hz), "treble": ("treble", dholak_hz),
                 "left": ("left", thom_hz), "head": ("dum", dum_hz) if name == "dum" else ("tek", tek_hz)}
        for head, x in hs.items():
            if head in ("bayan", "bass"):     # gliding onto Sa or Pa: placed by place_all, which chokes its last ring
                later(("drum", head), x, tt, 1.0, pan, f=head_pitch(x), kind="bass")
            elif head in pitch:
                later(("drum", pitch[head][0]), x, tt, 1.0, pan, f=pitch[head][1], kind="head")
            else:                              # untuned (the daf's jingles)
                put(("drum", head), x, tt, 1.0, pan)
        return None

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
    th = ptala["tihai"]
    length = 3 * len(th) + 2                     # three phrases, two one-matra gaps
    t_tihai = t_final - (length - 1) * matra     # its last stroke lands on the final sam
    # entry flourish into the first sam; like the theka, it stops where the tihai begins (in a 3-bar cut the first sam
    # is the final one, and the flourish doubled the tihai's strokes)
    if open_bars and bed != "daf":
        t_sam = first_main * bar_t
        t_fl = t_sam - (len(fill) - 1) * matra
        play_tokens([tok if t_fl + i * matra < t_tihai - 1e-6 else "_" for i, tok in enumerate(fill[:-1])], t_fl, 0.6,
                    accent_first=False)
    for bi in range(0 if bed == "daf" else first_main, bars_total - 1):   # the daf bed plays softly from the top
        t0 = bi * bar_t
        if bi < first_main:   # the daf bed's opening bars: its first bar softer still, so it opens quietly
            vel = DAF_FIRST_VEL if bi == 0 else 0.5
        else:
            vel = 0.62 + 0.12 * min(1, (bi - first_main) / max(1, main_bars))
        toks = list(theka)
        if bi in scene_ends:
            toks = toks[:mbar - (len(fill) - 1)] + fill[:-1]
        # the theka stops where the tihai begins
        keep = [tok if t0 + i * matra < t_tihai - 1e-6 else "_" for i, tok in enumerate(toks)]
        play_tokens(keep, t0, vel)
    for r in range(3):
        play_tokens(th, t_tihai + r * (len(th) + 1) * matra, 0.78 + 0.06 * r, accent_first=False)
    # every bell is pitched on a note of the raga, and any partial of it outside the raga is held 30 dB under its prime
    manjira_hz = I.raga_hz(2650, sa_hz, scale)      # the small cymbals: the raga's note nearest their old 2650 Hz
    if P.get("manjira"):
        for bi in range(first_main, bars_total - 1):
            for k in range(4):
                later("bells", I.bell("manjira", manjira_hz, 0.5 if k % 2 else 0.7, scale, sa_hz),
                      bi * bar_t + k * beat + rng.normal(0, 0.004), 0.18, 0.35, f=manjira_hz)

    # ---- the opening bell (0.15, from 0.55), struck again on the final sam (0.18, from 0.5), so the opening strike is
    # never the film's loudest moment. The temple bell opens on Pa and answers on the final sam on Sa: on Pa, its hum
    # and prime (which ring far longer than a string) would bury the final Sa
    if P["open_bell"]:
        temple = P["open_bell"] == "temple"
        f_open = I.midi_hz(sa - 5) if temple else I.midi_hz(sa + 24)
        f_close = I.midi_hz(sa - 12) if temple else f_open
        later("bells", I.bell(P["open_bell"], f_open, 1.0, scale, sa_hz), 0.0, OPEN_BELL_GAIN, 0.0, f=f_open)
        # the final strike rings to the last frame and dies by its own release there: a temple bell's 8 s would
        # outlast most films (leaving the closing fade to end it), and a chime's 5 s stopped before the end
        later("bells", I.bell(P["open_bell"], f_close, 0.8, scale, sa_hz, length=duration - t_final), t_final, 0.18, 0.0,
              f=f_close)

    # ---- the accent and the run mark two cuts: into the main card's scene and into the close. Every other cut
    # lands on the percussion fill alone, or (with no percussion) on a quiet chime. Where the close is a single bar,
    # its cut is the final sam: the run lands on it, and the accent is struck there unless the bell struck on the final
    # sam is the accent's own (bilawal-chimes: two chimes on one note at once would only add, or cancel)
    main_card = cfg.get("open_card", "wedding")
    into_main = next((s for s in sections[1:] if s["scene"] == "card" and s["name"] == main_card), None)
    marked = [s for s in sections[1:] if s is into_main or s["scene"] == "close"]
    acc = P["accent"]
    acc_hz = {"ghanti": I.midi_hz(sa + 36), "chime": I.midi_hz(sa + 24), "manjira": manjira_hz}.get(acc)
    ghungroo_notes = [sa_hz * 2 ** (o + p / 12) for o in range(3, 6) for p in scale]   # pings on the raga's notes
    acc_at = []
    for s in marked:
        t = s["t"]
        if acc == "ghungroo":
            put("accents", I.ghungroo(0.5, 70, 0.9, ghungroo_notes), t - 0.08, 0.55, 0.25)
            acc_at.append(t)
        elif acc and not (acc == P["open_bell"] and abs(t - t_final) < 1e-6):
            later("accents", I.bell(acc, acc_hz, 0.7, scale, sa_hz), t, ACCENT_GAIN, 0.3, f=acc_hz)
            acc_at.append(t)
        if P.get("run"):
            # a quick ascending run over the last half beat, landing on the new scene
            pcs = scale + [12]
            run = [sa + 12 + p for p in pcs[-6:]]
            dt = (beat * 0.5) / len(run)
            for k, m in enumerate(run):
                later("runs", I.string(P["run"], m, 0.9, 0.35 + 0.05 * k, k), t - beat * 0.5 + k * dt, 0.7, 0.2, f=I.midi_hz(m))
    # the fill (SQ3): a single quiet strike on each unmarked cut, FILL_UNDER_DB under the accent, on Pa
    unmarked = [s for s in sections[1:] if s not in marked]
    f_fill = I.midi_hz(sa + 19) if P.get("fill") else None
    for s in unmarked if f_fill else []:
        later("fills", I.bell(P["fill"], f_fill, 0.7, scale, sa_hz), s["t"], ACCENT_GAIN * 10 ** (-FILL_UNDER_DB / 20), 0.3,
              f=f_fill)
    cues = {"accent": {"kind": acc, "hz": round(acc_hz, 2) if acc_hz else None, "at": acc_at} if acc else None,
            "run": {"inst": P["run"], "at": [s["t"] for s in marked]} if P.get("run") else None,
            "fill": {"kind": P["fill"], "hz": round(f_fill, 2), "at": [s["t"] for s in unmarked]} if f_fill else None,
            "marked_cuts": [s["name"] for s in marked]}

    place_all()
    for part in drum_parts.values():
        drums.x += part.x

    # ---- mix
    n = I.ns(duration)
    buses = {"lead": lead, "lead_b": lead_b, "drums": drums, "drone": drone, "bells": bells, "accents": accents, "runs": runs}
    if f_fill:
        buses["fills"] = fills
    if bed == "daf":   # the daf alone, in a little more room
        dry, send = drums.x[:, :n] * 0.6, drums.x[:, :n] * 0.3
    else:
        dry = sum(bus.x * gain_dry[k] for k, bus in buses.items())[:, :n]
        send = sum(bus.x * gain_send[k] for k, bus in buses.items())[:, :n]
    wet = I.reverb(send, 1.0, length=3.0, decay=1.25)[:, :n] - send
    mix = dry + 0.32 * wet
    mix = np.stack([I.filt(ch, "highpass", 35, 2) for ch in mix])
    mix = np.stack([I.shelf(ch, 9000, -2.0) for ch in mix])
    mix = I.compress(mix, -22, 2.0)
    mix /= np.abs(mix).max() + 1e-9
    fade = I.ns(1.2)                   # a guard only: the music has rung out by now
    mix[:, -fade:] *= np.linspace(1, 0, fade) ** 2
    mix = I.limit(mix * 10 ** (-3 / 20), -3.0)
    if bed == "daf":   # a lone drum is all peak: 5 dB into the limiter brings it near the music's loudness (about -17 LUFS)
        mix = I.limit(mix * 10 ** (5 / 20), -3.6)
    mix, guard = open_quietly(mix)
    if "--stems" in sys.argv:   # for checking the arrangement: each bus at its gain in the dry mix (the drums by head),
        # and the room (the reverb's share), 32-bit float: they sum to the mix as it enters the master chain.
        # The score's in audio/, the daf bed's in audio/bed-daf/; stem_drums.json has each drum part's stroke times
        stems = [] if bed == "daf" else [(k, bus.x[:, :n] * gain_dry[k]) for k, bus in buses.items() if k != "drums"]
        stems += [(f"drums-{k}", part.x[:, :n] * g_drums) for k, part in drum_parts.items()]
        stems += [("room", 0.32 * wet)]
        where = film / "audio" / ("bed-daf" if bed == "daf" else "")
        where.mkdir(parents=True, exist_ok=True)
        for name, x in stems:
            wavfile.write(where / f"stem_{name}.wav", I.SR, x.T.astype(np.float32))
        (where / "stem_drums.json").write_text(json.dumps({k: sorted(v) for k, v in drum_onsets.items()}))
        (where / "stem_align.json").write_text(json.dumps(align_log))
    guard["phase_aligned"] = placed
    if bed:
        return write_bed(film, bed, mix, duration, guard)

    (film / "audio").mkdir(exist_ok=True)
    wavfile.write(film / "audio" / "music.wav", I.SR, (mix.T * 32767).astype(np.int16))
    beats = [round(k * beat, 5) for k in range(int(duration / beat) + 1)]
    grid = {"bpm": bpm, "period": round(beat, 6), "offset": 0.0, "matra": round(matra, 6), "bar": round(bar_t, 6),
            "beats": beats, "downbeats": [round(k * bar_t, 5) for k in range(bars_total + 1)],
            "sections": sections, "duration": duration, "frames": int(round(duration * FPS)), "fps": FPS,
            "music_end": round(music_len, 4), "cues": cues,
            "source": f"score.py preset {mus.get('preset', 'yaman-sitar')} ({P['raga']}, {P['tala']}) tonic {mus.get('tonic', 'D')}"}
    (film / "beats.json").write_text(json.dumps(grid, indent=1))
    cfg["duration"] = duration
    (film / "film.json").write_text(json.dumps(cfg, indent=1, ensure_ascii=False))
    print(json.dumps({"film": str(film), "duration": duration, "bars": bars_total, "bpm": bpm,
                      "preset": mus.get("preset", "yaman-sitar"), **guard}))


if __name__ == "__main__":
    main()

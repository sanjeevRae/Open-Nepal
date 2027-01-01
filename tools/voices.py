"""Rebuild the original synthetic cast clips. Pass a local Kokoro-82M model folder."""

import sys
import json, numpy as np, onnxruntime as ort, subprocess
from pathlib import Path

assets = Path(sys.argv[1])
o = ort.SessionOptions()
o.intra_op_num_threads = 3
sess = ort.InferenceSession(str(assets / "model.onnx"), o)
v = json.load(open(assets / "kokoro_onnx/config.json"))["vocab"]
# Body, brightness, pace. Blend published synthetic styles rather than imitating any real speaker.
profiles = [
    (0.24, 1, 1.04, "nəməsˈteː daːi!|uː maːtʰi ʤaːneː hoː?", "baːʈoː jətaː ʧʰə!"),
    (1.18, 0.99, 1.08, "aːunus!|taːto moːmoː kʰaːnus!", "aːʤə pəni moːmoː?"),
    (0.93, 0.91, 0.86, "nəməskaːr baːbu!|kətʰaː sunneː hoː?", "pʰeːri aːjau? raːmro!"),
    (1.78, 1.06, 1.02, "daːi!|nəjaː ʈoːpi ləɡaːuneː hoː?", "kun rəŋ mən pərʧʰə?"),
    (0.72, 0.96, 0.96, "eː daːi!|baːik biɡrijo!", "əlikəti səhaːjoːɡ ʧaːhijo!"),
    (1.56, 1.01, 1.07, "waː!|kəsto raːmro dɾisjə!", "pʰoʈo kʰiʧaũ?"),
    (0.6, 0.94, 0.94, "aːunus daːi.|baːik heːraũ?", "kun rəŋ ləɡaːuneː?"),
    (1.63, 0.9, 0.87, "aːu baːbu!|tʰaːkjau ki kjaː hoː?", "bəsə, paːni kʰaːu."),
    (0.06, 1.06, 1.12, "daːi!|kətaː ʤaːneː hoː?", "lə, hiɽaũ!"),
    (1.05, 0.95, 0.94, "nəməsˈteː!|dudʰ ʧiːjaː kʰaːnu hunʧʰə?", "ʧiːjaː paːkjoː!"),
    (0.46, 0.975, 1.11, "lə daːi!|təjaːr hunuhunʧʰə?", "lə, suru ɡəraũ!"),
    (0.82, 0.912, 0.93, "sun na daːi.|eːk peːɡ haːnna ʤaːũ?", "aːʤə ta ʤaːneː hoːlaː ni?"),
]
lines = {}
for i, (a, b, c, d, e) in enumerate(profiles):
    lines[f"local{i}"] = a, b, c, d
    lines[f"again{i}"] = a, b, c, e
for name, (text, speed) in {
    "delight": ("aːhaː!|kəsto raːmro!", 1.04),
    "hurt": ("aiʝaː!|oːhoː!", 1.1),
    "tired": ("uppʰ!|əli bəsaũ hai.", 0.9),
    "agree": ("hunʧʰə, mə ɡərʧʰu!", 1.06),
    "pet": ("aːu, aːu!|sjaːbaːs!", 1.1),
    "relief": ("lə, səkijoː!|raːmro bʰəjoː!", 1.05),
    "rush": ("lə, hiɽaũ hai!", 1.12),
}.items():
    lines[name] = 0.39, 0.997, speed, text.replace("ʝ", "j")
stories = [
    "sustaːri hiɽnus hai!|maːtʰi baːʈə kaːʈʰmaːɳɖu kəsto raːmro deːkʰinʧʰə!",
    "məsaːlaː? |jo ta mero aːmaː ko resipi ho!",
    "pəhileː jo upətjəkaː eːuʈaː ʈʰuːlo taːl tʰijo.|taːl maː kəməl pʰuljo.|mənʤusri le ʧobʰaːr kaːʈnubʰəjo.|paːni bəɡera ɡəjo!",
    "jo ɖʰaːkaː ko ʈoːpi!|tapaːi laːi suhaːũʧʰə!",
    "əi!|aːʤə pəni ʧeːn kʰuskiːjo!|kəsto din!",
    "aːhaː!|ɡʰaːm dubne beːlaː!|pʰoʈo raːmro aːũʧʰə!",
    "ʧeːn maː teːl haːlnus hai!|ənjətʰaː pʰeːri biɡrinʧʰə!",
    "həi baːbu!|timi ta mero ʧʰoraː ʤəstai ʧʰau!",
    "aːbuːi!|ɖʰilaː bʰəjo!|əlik ʧʰiʈo ʤaːũ na!",
    "əduwaː ra sukuːmel!|ʧiːjaː ko swaːd nai ərkai hunʧʰə!",
    "lə!|əbaː haːt maːtʰi!|eːk, dui, tiːn!|sjaːbaːs!",
    "kaːunʈərko maːnʧʰeːlaːi|meːro naːm nəbʰənə hai!",
]
for i, s in enumerate(stories):
    lines["story" + str(i)] = (*profiles[i][:3], s)
for name, (blend, pitch, speed, text) in lines.items():
    if len(sys.argv) > 2 and name not in sys.argv[2:]:
        continue
    path = Path("public/voice/" + name + ".mp3")

    parts = []
    voices = ["hm_psi", "hm_omega"] if blend <= 1 else ["hf_alpha", "hf_beta"]
    k = blend % 1
    for idx, s in enumerate(text.split("|")):
        s = s.strip()
        tokens = [v[c] for c in s]
        styles = [
            np.fromfile(
                assets / "package/voices" / (voice + ".bin"), dtype="float32"
            ).reshape(-1, 256)[len(tokens)]
            for voice in voices
        ]
        style = (1 - k) * styles[0] + k * styles[1]
        y = sess.run(
            None,
            {
                "input_ids": np.array([[0, *tokens, 0]], dtype="int64"),
                "style": style[None, :],
                "speed": np.array([speed * (1.03 if idx else 1)], dtype="float32"),
            },
        )[0].flatten()
        pos = np.flatnonzero(abs(y) > 0.014)
        if len(pos):
            y = y[max(0, pos[0] - 950) : pos[-1] + 1500]
        y *= 0.8 / max(0.01, np.max(np.abs(y)))
        # Stress the call, let the last syllable of a question rise, and let a statement settle.
        emphasis = s.endswith("!")
        lift = 1.095 if s.endswith("?") else 0.90 if emphasis else 0.947
        x = np.linspace(0, 1, len(y))
        contour = np.interp(
            x,
            [0, 0.09, 0.2, 0.48, 0.7, 0.88, 1],
            [0.97, 1.12 if emphasis else 1.05, 1.02, 0.96, 1.046, lift, lift],
        )
        timing = np.cumsum(contour * (0.956 if idx % 2 else 1.008))
        y = np.interp(timing[timing < len(y)], np.arange(len(y)), y)
        y *= np.interp(
            np.linspace(0, 1, len(y)),
            [0, 0.16, 0.51, 0.76, 1],
            [0.96, 1.16 if emphasis else 0.96, 0.86, 1.02, 0.78],
        )
        parts.extend([y, np.zeros(3700 if emphasis else 5250)])
    y = np.concatenate(parts).astype("float32")
    subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-y",
            "-f",
            "f32le",
            "-ar",
            "24000",
            "-ac",
            "1",
            "-i",
            "-",
            "-af",
            f"asetrate={int(24000 * pitch)},aresample=24000,highpass=f=80,acompressor=threshold=0.12:ratio=2:attack=9:makeup=1.35",
            "-b:a",
            "64k",
            str(path),
        ],
        input=y.tobytes(),
        check=True,
    )
    print(name, round(len(y) / 24000, 2), flush=True)

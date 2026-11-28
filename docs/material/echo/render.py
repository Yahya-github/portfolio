# Reads the takes from the codejam-16 repo, data/recordings/Yahya-github (second rep of takes t1, t9 and t5).
# The pull take (t3) was left out because it came out as mostly noise.
import json, sys, wave, glob
import numpy as np
from scipy.signal import stft
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap, to_rgb

REC = "/home/atlas/dev/competition/codejam-16/data/recordings/Yahya-github/"
OUT = sys.argv[1]
TAKES = {  # gesture -> take id (note: not the "live" runs)
    "push": "_PUSH_20cm_msi-katana-15-hx-b14wgk_t1_",
    "pull": "_PULL_20cm_msi-katana-15-hx-b14wgk_t3_",
    "wave": "_WAVE_20cm_msi-katana-15-hx-b14wgk_t9_",
    "undo": "_UNDO_20cm_msi-katana-15-hx-b14wgk_t5_",
}
BG = "#0b0b0b"
cmap = LinearSegmentedColormap.from_list("echo", [BG, "#2a1d3d", "#7a4fb0", "#c08ef2", "#f2e8ff"])
HALF = 120
FS = 48000

for name, key in TAKES.items():
    wav = glob.glob(REC + "*" + key + "*.wav")[0]
    meta = json.load(open(wav[:-4] + ".json"))
    w = wave.open(wav)
    x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").astype(np.float32) / 32768
    rep = meta["reps"][1]  # second rep: the settled one
    s0 = max(0, rep["start"] - 12000); s1 = rep["end"] + 12000
    seg = x[s0:s1]
    f, t, Z = stft(seg, fs=FS, nperseg=12288, noverlap=12288 - 240, window="hann", boundary=None, padded=False)
    m = (f > 20000 - HALF) & (f < 20000 + HALF)
    P = 20 * np.log10(np.abs(Z[m]) + 1e-9)
    fr = f[m]
    # hide the carrier ridge itself so the sidebands read
    P = P - np.median(P, axis=1, keepdims=True)
    lo, hi = np.percentile(P, 40), np.percentile(P, 99.7)
    fig = plt.figure(figsize=(8, 4.5), dpi=120, facecolor=BG)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_facecolor(BG)
    ax.imshow(P, origin="lower", aspect="auto", cmap=cmap, vmin=lo, vmax=hi,
              extent=[0, t[-1], fr[0] - 20000, fr[-1] - 20000], interpolation="bilinear")
    ax.axhline(0, color="#ffffff", lw=0.6, alpha=0.18)
    ax.set_axis_off()
    fig.savefig(f"{OUT}/echo-{name}.png", facecolor=BG)
    plt.close(fig)
    print(name, seg.shape, P.shape, round(lo,1), round(hi,1))

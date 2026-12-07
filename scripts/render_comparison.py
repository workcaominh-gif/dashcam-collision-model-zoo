"""Render a side-by-side mp4: a Nexar clip and the risk of several models over time (data from docs/data/clips.js).

  python scripts/render_comparison.py --clip 00665 --out media/zoo_00665.mp4
A model is shown as "warning" when its risk is at or above its own warning level (docs/data/clips.js, thresholds).
"""
import argparse, json, subprocess, tempfile, os
import cv2
import numpy as np

MODELS = [("teacher", "BADAS-Open (teacher)", (255, 200, 80)), ("student_kd", "ViT-S distilled from BADAS-Open", (200, 230, 40)),
          ("student", "ViT-S, no teacher", (80, 200, 255)), ("horizons", "two-frame + horizons", (60, 150, 255)), ("ttc", "time-to-collision rule", (170, 170, 170))]

ap = argparse.ArgumentParser(); ap.add_argument("--clip", required=True); ap.add_argument("--out", required=True)
ap.add_argument("--data", default="docs/data"); a = ap.parse_args()
s = open(f"{a.data}/clips.js").read(); D = json.loads(s[s.index("{"): s.rindex("}") + 1])
c = next(x for x in D["clips"] if x["id"] == a.clip)
cap = cv2.VideoCapture(f"{a.data}/{c['file']}"); fps = cap.get(cv2.CAP_PROP_FPS)
W, H = 560, 315; CW = 560
tmp = os.path.join(tempfile.mkdtemp(), "raw.mp4"); vw = cv2.VideoWriter(tmp, cv2.VideoWriter_fourcc(*"mp4v"), fps, (W + CW, H))
dur = c["duration"]; i = 0
while True:
    ok, f = cap.read()
    if not ok: break
    t = i / fps; i += 1
    img = np.full((H, W + CW, 3), 24, np.uint8); img[:, :W] = cv2.resize(f, (W, H))
    X = lambda s_: int(W + 20 + (CW - 40) * s_ / dur); Y = lambda v: int(H - 70 - (H - 110) * min(1, max(0, v)))
    for key, name, col in MODELS:
        se = c["series"].get(key)
        if not se: continue
        ts, vs = se["t"], se["v"]
        pts = [(X(a_), Y(b_)) for a_, b_ in zip(ts, vs) if a_ <= t]
        for p, q in zip(pts[:-1], pts[1:]): cv2.line(img, p, q, col, 2, cv2.LINE_AA)
    for sec, name, col in ((c.get("alert"), "annotator alert", (120, 220, 120)), (c["anchor"] if c["label"] else None, "collision", (60, 60, 230))):
        if sec: cv2.line(img, (X(sec), 20), (X(sec), H - 70), col, 1); cv2.putText(img, name, (X(sec) + 3, 32), cv2.FONT_HERSHEY_SIMPLEX, 0.4, col, 1, cv2.LINE_AA)
    for k, (key, name, col) in enumerate(MODELS):
        se = c["series"].get(key); th = D["thresholds"][key]["warn"]
        cur = 0.0
        if se:
            idx = max(0, np.searchsorted(se["t"], t, side="right") - 1); cur = se["v"][idx] if se["t"][0] <= t else 0.0
        warn = cur > th if th <= 0 else cur >= th
        y = H - 52 + (k % 5) * 0
        x0 = W + 12 + (k % 2) * 270; y0 = H - 50 + (k // 2) * 16
        cv2.putText(img, name[:28], (x0, y0), cv2.FONT_HERSHEY_SIMPLEX, 0.38, col, 1, cv2.LINE_AA)
        if warn: cv2.putText(img, "WARN", (x0 + 215, y0), cv2.FONT_HERSHEY_SIMPLEX, 0.38, (80, 80, 255), 1, cv2.LINE_AA)
    vw.write(img)
vw.release()
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-vcodec", "libx264", "-crf", "28", "-preset", "slow", "-pix_fmt", "yuv420p", a.out], check=True)
print("wrote", a.out)

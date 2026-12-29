"""The painted light behind the two tests on the New Year's Hack page: long soft folds from pale blue to white, like silk.
python scripts/hack2-light.py 8 public/hack2/light-plug.webp 1600  and  6 public/hack2/light-break.webp 1600"""
import sys

import cv2
import numpy as np

SEED = int(sys.argv[1]) if len(sys.argv) > 1 else 7
OUT = sys.argv[2] if len(sys.argv) > 2 else "public/hack2/light-plug.webp"
W = int(sys.argv[3]) if len(sys.argv) > 3 else 1800
H = W * 3 // 4
rng = np.random.default_rng(SEED)
rgb = lambda c: np.array([int(c[i:i + 2], 16) for i in (0, 2, 4)], np.float32)
# from the deepest shade to the lightest
RAMP = [(0, '8fb0e6'), (0.22, 'a9c3ef'), (0.44, 'c3d6f6'), (0.64, 'd9e5fa'), (0.84, 'eef3fc'), (1, 'ffffff')]


def noise(s, t, cells):
    """Smooth noise from -1 to 1 at any place."""
    grid = rng.standard_normal((cells, cells)).astype(np.float32)
    grid = cv2.resize(np.pad(grid, 2, mode="wrap"), None, fx=16, fy=16, interpolation=cv2.INTER_CUBIC)
    n = grid.shape[0]
    return cv2.remap(grid, np.mod(s * 16 + 32, n - 40).astype(np.float32), np.mod(t * 16 + 32, n - 40).astype(np.float32), cv2.INTER_CUBIC)


y, x = np.mgrid[0:H, 0:W].astype(np.float32) / W
tilt = np.deg2rad(34) - 0.42 * np.clip((y - 0.42) / 0.33, 0, 1) ** 2  # steep at the top, lying down towards the foot
s = x * np.cos(tilt) + y * np.sin(tilt)   # along the light
t = -x * np.sin(tilt) + y * np.cos(tilt)  # across it
t = t + 0.06 * np.sin(2.4 * s + rng.uniform(0, 6)) + 0.06 * noise(s * 1.0 + 3, t * 1.0 + 3, 24)
# long folds: slow along the light, quick across it
fold = 0.80 * noise(s * 1.0 + 5, t * 2.5 + 5, 40) + 0.24 * noise(s * 1.2 + 9, t * 6.0 + 9, 60) + 0.055 * noise(s * 1.4 + 4, t * 15 + 4, 90) + 0.02 * noise(s * 1.6 + 6, t * 36 + 30, 140)
tone = 0.43 + 0.29 * fold + 0.26 * (y * W / H - 0.5) + 0.07 * (x - 0.5)
# sheets of light: a soft edge on one side, fading away on the other; the last two are thin glints
for wide, edge, power in ((0.20, 0.05, 0.34), (0.15, 0.035, 0.30), (0.045, 0.02, 0.26), (0.03, 0.016, 0.24)):
    at, bend = rng.uniform(-0.15, 0.62), rng.uniform(-0.22, 0.22)
    d = t - at - bend * (s - 0.6) ** 2
    u = np.clip(d / edge, 0, 1); u = u * u * (3 - 2 * u)
    tone += power * u * np.exp(-np.maximum(d, 0) / wide) * np.clip(0.35 + 0.75 * noise(s * 1.9 + 8, t * 0.8 + 8, 24), 0, 1)
tone = np.clip(tone, 0, 1)
stops = np.array([a for a, _ in RAMP], np.float32)
pic = np.dstack([np.interp(tone, stops, [rgb(c)[k] for _, c in RAMP]) for k in range(3)]).astype(np.float32)
pic = cv2.GaussianBlur(pic, (0, 0), W / 300)
pic += rng.normal(0, 1.0, (H, W, 1)).astype(np.float32)  # a breath of grain, so there are no steps in the soft parts
cv2.imwrite(OUT, cv2.cvtColor(np.clip(pic, 0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_WEBP_QUALITY, 93])

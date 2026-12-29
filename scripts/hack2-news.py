"""The contour lines at both ends of the updates strip of New Year's Hack: one piece of a map, drawn once. The page shows it on the left and mirrored on the right.
The lines keep an even distance, because they follow the distance to the nearest peak, and every fourth is stronger, as on a printed map.
pip install numpy contourpy && python scripts/hack2-news.py  ->  public/hack2/news-lines.svg"""
import sys
from pathlib import Path
import contourpy
import numpy as np

W, H, PAD, STEP = 640, 48, 24, 1.0  # the strip is 48 high
GAP, STRONG = 4.6, 4  # how far apart the lines are, and which ones are stronger
PEAKS = [(92, 27, 4.6, 0), (268, 8, 5.4, 5), (418, 45, 5.0, 9)]  # x, y, how long its rings are, how much lower it is than the first

def field():
    X, Y = np.meshgrid(np.arange(-PAD, W + PAD + STEP, STEP), np.arange(-PAD, H + PAD + STEP, STEP))
    # a slow bend, so that the rings look like land and not like ellipses
    U = X + 13 * np.sin(Y / 15 + X / 88) + 7 * np.sin(X / 41 + 1.1)
    V = Y + 5.2 * np.sin(X / 47 + 0.6) + 2.6 * np.sin(X / 21 + Y / 19 + 2)
    away = [np.hypot((U - x) / long, V - y) + low for x, y, long, low in PEAKS]
    soft = 5.0
    return X, Y, -soft * np.log(sum(np.exp(-d / soft) for d in away))

def smooth(p, closed):
    """A line through the points as cubic curves (Catmull-Rom), in short relative commands."""
    n = len(p); at = lambda i: p[i % n] if closed else p[min(max(i, 0), n - 1)]
    d = f"M{p[0][0]:.1f} {p[0][1]:.1f}"
    for i in range(n if closed else n - 1):
        a, b, c, e = at(i - 1), at(i), at(i + 1), at(i + 2)
        u, v = b + (c - a) / 6, c - (e - b) / 6
        d += "c" + " ".join(f"{q:.1f}" for q in (*(u - b), *(v - b), *(c - b)))
    return d + ("z" if closed else "")

X, Y, Z = field(); lines = contourpy.contour_generator(X, Y, Z); thin, strong = [], []
for i, level in enumerate(np.arange(3.0, Z.max(), GAP)):
    for line in lines.lines(level):
        length = np.r_[0, np.cumsum(np.hypot(*np.diff(line, axis=0).T))]; closed = bool(np.allclose(line[0], line[-1]))
        if closed and length[-1] < 40 or line[:, 1].max() < 0 or line[:, 1].min() > H or line[:, 0].min() > W: continue
        n = max(10, round(length[-1] / 7)); at = np.linspace(0, length[-1], n + 1)
        points = np.c_[np.interp(at, length, line[:, 0]), np.interp(at, length, line[:, 1])]
        (strong if i % STRONG == 2 else thin).append(smooth(points[:-1] if closed else points, closed))
out = Path(sys.argv[1] if len(sys.argv) > 1 else "public/hack2/news-lines.svg")
out.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><g fill="none" stroke="#0f0f10"><path stroke-width=".6" stroke-opacity=".42" d="{"".join(thin)}"/><path stroke-width=".85" stroke-opacity=".72" d="{"".join(strong)}"/></g></svg>', encoding="utf8")
print(len(thin), "thin,", len(strong), "strong,", out.stat().st_size // 1024, "KB")

"""Packs the drawings of scripts/hack2-cup.mjs into the films of "how it goes": a silver object for each step, turning over a soft shadow on the pale blue of the page (--air in hack2.css), and its first frame as a still picture.
A panel shows the middle of its film and cuts what is too tall, so the object and its shadow stay clear of the top and the foot.
The round ones (ROUND in hack2-objects.mjs) turn at one even speed, a full turn every 9.2 seconds; the flat ones swing from one side to the other, so they never show just their edge:
  node scripts/hack2-cup.mjs <folder> 184 640 kickoff        && python scripts/hack2-steps.py <folder> kickoff      (firsttest the same, demoday 276 frames)
  node scripts/hack2-cup.mjs <folder> 121 640 submit -34 34  && python scripts/hack2-steps.py <folder> submit       (signup and workshops the same)"""
import subprocess
import sys
from math import cos, pi
from pathlib import Path

import numpy as np
from PIL import Image

folder, NAME = Path(sys.argv[1]), sys.argv[2]
out = Path("public/hack2/steps"); out.mkdir(parents=True, exist_ok=True)
W, H, FPS, SWING = 576, 768, 60, 6.4  # seconds for there and back
AIR, NAVY = [(0, "c9dcf9"), (0.58, "dfe9fb"), (1, "edf3fc")], (40, 62, 104)
SWINGS, STANDS = NAME in ("signup", "workshops", "submit"), NAME in ("signup", "workshops", "firsttest")

files = sorted(folder.glob("*.png"))
alphas = [Image.open(f).getchannel("A") for f in files]
boxes = [a.point(lambda p: 255 * (p > 6)).getbbox() for a in alphas]
left, top, right, bottom = min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes)
k = min(0.684 * W / (right - left), 0.54 * H / (bottom - top))
w, h = round((right - left) * k), round((bottom - top) * k)
x, y = (W - w) // 2, round(0.4424 * H - h / 2)


def load(f):
    """One drawing, cut and brought to size, its colours already multiplied by how solid it is."""
    a = np.asarray(Image.open(f).convert("RGBA").crop((left, top, right, bottom)), np.float32) / 255
    a = np.dstack([a[..., :3] * a[..., 3:], a[..., 3]])
    return np.dstack([np.asarray(Image.fromarray(a[..., c]).resize((w, h), Image.LANCZOS)) for c in range(4)]).clip(0, 1)


def sky():
    """The page's pale blue from top to foot. A breath of grain keeps its soft steps out of sight."""
    at = np.linspace(0, 1, H, dtype=np.float32)
    rows = np.stack([np.interp(at, [a for a, _ in AIR], [int(c[i:i + 2], 16) for _, c in AIR]) for i in (0, 2, 4)], 1)
    return ((rows[:, None] + np.random.default_rng(1).uniform(-0.5, 0.5, (H, W, 1))) / 255).astype(np.float32)


def shadow(middle, half):
    """A soft oval on the floor below it."""
    Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((X - middle) / half) ** 2 + ((Y - 0.804 * H) / (0.031 * H)) ** 2)
    return (0.34 * (1 - d.clip(0, 1)) ** 1.4).astype(np.float32)


def floor(i):
    """Where the shadow of drawing i lies and how wide it is."""
    a = np.asarray(alphas[i].crop((left, top, right, bottom)), np.float32)
    if STANDS: a = a[int(a.shape[0] * 0.55):]
    column = a.sum(0); solid = np.flatnonzero(a.max(0) > 6)
    return x + k * float((column * np.arange(column.size)).sum() / column.sum()), k * (solid[-1] - solid[0]) * (0.52 if STANDS else 0.40)


SKY = sky()
floors = [floor(i) for i in range(len(files))]
if not SWINGS: floors = [tuple(np.mean(floors, 0))] * len(files)
still = shadow(*floors[0]) if not SWINGS else None


def frame(at):
    """The picture at a place between two drawings."""
    i = min(int(at), len(files) - 1); part = at - i; j = min(i + 1, len(files) - 1)
    o = load(files[i]) if part < 0.01 else load(files[i]) * (1 - part) + load(files[j]) * part
    s = still if still is not None else shadow(*(np.array(floors[i]) * (1 - part) + np.array(floors[j]) * part))
    page = SKY * (1 - s[..., None]) + np.array(NAVY, np.float32) / 255 * s[..., None]
    page[y:y + h, x:x + w] = page[y:y + h, x:x + w] * (1 - o[..., 3:]) + o[..., :3]
    return (page.clip(0, 1) * 255 + 0.5).astype(np.uint8)


# the flat ones start where they stand still for a moment, turned to the right
count = round(SWING * FPS) if SWINGS else len(files)
places = [(0.5 + 0.5 * cos(2 * pi * n / count)) * (len(files) - 1) for n in range(count)] if SWINGS else range(count)
film = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
    "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-c:v", "libx264", "-preset", "slower", "-crf", sys.argv[3] if len(sys.argv) > 3 else "21", "-g", "600", "-movflags", "+faststart", str(out / f"{NAME}.mp4")], stdin=subprocess.PIPE)
for n, at in enumerate(places):
    f = frame(at)
    if n == 0: Image.fromarray(f).save(out / f"{NAME}.webp", quality=88, method=6)
    film.stdin.write(f.tobytes())
film.stdin.close(); film.wait()
print(NAME, count, "frames", f"{count / FPS:.2f} s", "object", f"{w}x{h}", *(f"{p.name} {p.stat().st_size // 1024} KB" for p in sorted(out.glob(f"{NAME}.*"))))

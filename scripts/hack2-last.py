"""Photos of the last Buildathon for the main page, printed in the blue of its mountain: python scripts/hack2-last.py
A dark ink in the shadows, the mountain's light blue between, almost white in the lights, with a fine grain. The originals stay in public/prev and are not published."""
import subprocess
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

SRC, OUT = Path("public/prev"), Path("public/hack2/last")


# dark blue ink, through the light blue of the mountain, to the lightest sky
AT, INKS = (0, 0.5, 1), np.array([(24, 40, 78), (114, 149, 208), (242, 246, 253)], np.float32)


def film(im):
    v = np.asarray(im.convert("L"))
    v = 0.5 * v + 0.5 * cv2.createCLAHE(2.2, (4, 5)).apply(v)  # opens up the faces
    lo, hi = np.percentile(v, (1, 99))
    v = np.clip((v - lo) / (hi - lo), 0, 1) ** 0.82
    v = np.clip(v + 0.5 * (v - cv2.GaussianBlur(v, (0, 0), 1.6)), 0, 1)
    v += np.random.default_rng(27).normal(0, 0.055, v.shape) * (0.5 + 2 * v * (1 - v))  # fine grain
    return Image.fromarray(np.dstack([np.interp(v, AT, INKS[:, i]) for i in range(3)]).astype(np.uint8))


for name, box, out in (
    ("IMG_1528.JPG", (0, 60, 4000, 5060), "thinking"), ("IMG_1835.JPG", (0, 100, 4000, 5100), "focus"),
    ("IMG_1844.JPG", (0, 900, 4000, 5900), "laptop"), ("demo.png", (0, 40, 579, 764), "demo"), ("pair.png", (0, 130, 579, 854), "pair"), ("MVI_1416.MP4", (330, 0, 2058, 2160), "team"), ("MVI_1480.png", (0, 330, 2160, 3030), "building"),
    ("IMG_2133.JPG", (0, 0, 3200, 4000), "room"), ("IMG_1834.JPG", (0, 500, 4000, 5500), "typing"),
):
    if name.endswith("MP4"):  # one still from the clip
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(SRC / name), "-frames:v", "1", ".scratch/nyw/still.png"], check=True)
        im = Image.open(".scratch/nyw/still.png")
    else:
        im = ImageOps.exif_transpose(Image.open(SRC / name))
    if out == "laptop":  # the badge shows a full name; that strip is softened
        strip = Image.new("L", im.size)
        ImageDraw.Draw(strip).polygon([(2365, 4865), (2640, 4935), (2610, 5060), (2320, 5030)], fill=255)
        im = Image.composite(im.filter(ImageFilter.GaussianBlur(26)), im, strip.filter(ImageFilter.GaussianBlur(6)))
    film(im.crop(box).resize((1000, 1250), Image.LANCZOS)).save(OUT / f"{out}.webp", quality=64, method=5)

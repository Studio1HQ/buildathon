"""The objects of /newyearhack in plain silver, for /hack2: python scripts/hack2-silver.py
The chrome stays as it is; the blue parts become brushed silver, and near-black parts are lifted so they show on a dark page."""
from pathlib import Path
import numpy as np
from PIL import Image

SRC, OUT = Path("public/newyearhack"), Path("public/hack2/silver")
OUT.mkdir(parents=True, exist_ok=True)
for name in ["art/tick", "art/heart", "art/gears", "art/plug", "art/lock", "art/gavel", "art/envelope", "art/shield", "trophy"]:
    a = np.asarray(Image.open(SRC / f"{name}.webp").convert("RGBA")).astype(float) / 255
    rgb, alpha = a[..., :3], a[..., 3]
    light = rgb @ [0.299, 0.587, 0.114]
    top, low = rgb.max(-1), rgb.min(-1)
    blue = np.clip((top - low) / np.maximum(top, 0.02) * 1.15, 0, 1) * np.clip(top * 1.6, 0, 1)
    silver = light * (1 - blue) + (0.2 + 0.5 * top + 0.55 * light) * blue * 0.92
    v = np.clip(0.13 + 0.87 * silver, 0, 1)
    # a trace of blue in the shade keeps the grey cool, as metal is
    tint = np.stack([v - 0.012 * (1 - v), v, v + 0.022 * (1 - v)], -1)
    im = Image.fromarray((np.dstack([np.clip(tint, 0, 1), alpha]) * 255).round().astype("uint8"))
    im = im.crop(im.getchannel("A").point(lambda p: 255 * (p > 8)).getbbox())
    im.thumbnail((760, 760), Image.LANCZOS)
    im.save(OUT / f"{Path(name).name}.webp", quality=88, method=6)

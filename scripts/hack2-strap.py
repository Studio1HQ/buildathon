"""One repeat of the woven Studio1 strap on /hack2/card: black twill with stitched edges and the logo printed on it. python scripts/hack2-strap.py <logo on black, 1338x320> <out.webp>"""
import sys
import numpy as np
from PIL import Image, ImageFilter

W, H, T = 256, 576, 8                      # three pixels per unit of the card; one thread is eight pixels
y, x = np.mgrid[0:H, 0:W].astype(float)
i, j = x // T, y // T
u, v = (x % T + .5) / T * 2 - 1, (y % T + .5) / T * 2 - 1
over = ((i + j) % 4) < 2                   # twill: two over, two under, one step along on each row
hem = np.minimum(x, W - 1 - x) < 2 * T     # the edges are woven plain and tighter
over = np.where(hem, (i + j) % 2 == 0, over)
# threads are round: the ones on top run along the strap, the others across it
high = np.where(over, np.sqrt(1 - .82 * u * u), .74 * np.sqrt(1 - .82 * v * v))
dx = (np.roll(high, -1, 1) - np.roll(high, 1, 1)); dy = (np.roll(high, -1, 0) - np.roll(high, 1, 0))
s = (x + .5) / W * 2 - 1
bend = -.42 * s ** 3 - .1 * s              # the ribbon curves a little towards its edges
n = np.stack([-dx * 1.25 - bend, -dy * 1.25, np.ones_like(dx)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
sun = np.array([-.42, -.55, .72]); sun /= np.linalg.norm(sun)
half = sun + [0, 0, 1]; half /= np.linalg.norm(half)
light = .34 + .86 * np.clip(n @ sun, 0, 1)
shine = np.clip(n @ half, 0, 1) ** 22
gap = .55 + .45 * np.clip((high - .3) / .6, 0, 1)
rim = np.minimum(x, W - 1 - x) / T
light *= gap * (1 - .4 * np.exp(-((rim - 2.05) / .22) ** 2)) * np.clip(.45 + rim * .7, 0, 1)

logo = Image.open(sys.argv[1]).convert('RGB').resize((348, 83), Image.LANCZOS).rotate(90, expand=True).filter(ImageFilter.GaussianBlur(.6))
ink = np.zeros((H, W, 3)); a, b = (H - logo.height) // 2, (W - logo.width) // 2
ink[a:a + logo.height, b:b + logo.width] = np.asarray(logo) / 255.
cover = np.clip(ink.max(-1) * 1.6, 0, 1)[..., None]
cloth = np.array([.105, .108, .116])
soft = light + (light.mean() - light) * .45  # ink fills the weave a little
out = cloth * light[..., None] * (1 - cover) + ink * np.clip(soft * 1.02, 0, 1.05)[..., None] * cover + (shine * gap)[..., None] * (.13 * (1 - cover) + .05 * cover)
Image.fromarray((np.clip(out, 0, 1) * 255).round().astype('uint8')).save(sys.argv[2], quality=92, method=6)

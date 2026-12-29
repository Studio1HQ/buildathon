"""The hero's mountain for /hack2: python scripts/hack2-mountain.py
The mountain of /newyearhack itself, printed in two inks, white and dark blue, as fine grain. The sky is cut away; the page puts its blue there."""
import cv2
import numpy as np
from PIL import Image

INK, SNOW = (20, 63, 138), (255, 255, 255)
W = 2400
src = np.asarray(Image.open("public/newyearhack/mountain.webp").convert("RGB"))[330:941, 235:1515]
clean = cv2.bilateralFilter(cv2.fastNlMeansDenoisingColored(src, None, 5, 8, 5, 15), 7, 28, 5)
size = (W, round(src.shape[0] * W / src.shape[1]))
big = cv2.resize(clean, size, interpolation=cv2.INTER_LANCZOS4).astype(np.float32)

# the rock: everything under the skyline
r, b = (cv2.GaussianBlur(big[..., i], (0, 0), 1.6) for i in (0, 2))
rock = ((b - r) < 62).astype(np.uint8)
_, lab, stat, _ = cv2.connectedComponentsWithStats(rock)
rock = np.maximum.accumulate((lab == 1 + stat[1:, 4].argmax()).astype(np.uint8), 0)
# cut a little inside the skyline, where the photo's own pale fringe ends
m = (cv2.GaussianBlur(rock.astype(np.float32), (0, 0), 2.4) > 0.5).astype(np.uint8)
m = (cv2.distanceTransform(m, cv2.DIST_L2, 5) > 5).astype(np.float32)

light = big @ np.array([0.299, 0.587, 0.114], np.float32) / 255
soft = lambda s, x=light: cv2.GaussianBlur(x * m, (0, 0), s) / np.maximum(cv2.GaussianBlur(m, (0, 0), s), 1e-3)
ramp = lambda x, a, c: np.clip((x - a) / (c - a), 0, 1)
# rock and snow stay sharp; around them the light falls off softly, as if airbrushed
near, mid, far = soft(1.2), soft(12), soft(46)
tone = 0.6 * ramp(near, 0.12, 0.92) + 0.25 * ramp(mid, 0.12, 0.86) + 0.15 * ramp(far, 0.1, 0.8)
tone += 0.75 * (near - soft(7)) + 0.35 * (soft(5) - soft(26))
shade = 1 - ramp(mid, 0.12, 0.42)
tone += shade * 2.2 * np.clip(soft(4) - far * 0.5 - 0.035, 0, 0.12)
tone = np.clip((tone - 0.08) / 0.96, 0, 1)

cream = tone > 0.03 + 0.94 * np.random.default_rng(27).random(tone.shape)
im = Image.fromarray(np.where(m > 0, np.where(cream, 2, 1), 0).astype(np.uint8), "P")
im.putpalette([31, 87, 174, *INK, *SNOW])
im.save("public/hack2/mountain-blue.png", transparency=0, optimize=True, bits=2)
# the page itself uses a lighter ink on a pale sky; the dark print stays for the share pictures
im.putpalette([214, 228, 250, 93, 138, 214, *SNOW])
im.save("public/hack2/mountain-light.png", transparency=0, optimize=True, bits=2)
print(im.size)

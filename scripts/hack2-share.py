"""Turns the pictures from scripts/hack2-share.mjs into the ones the site uses: python scripts/hack2-share.py <folder>. The grounds lose the card's empty name, which app/(hack)/in/picture writes."""
import sys
from PIL import Image, ImageDraw

src = sys.argv[1]
def half(name):
    return Image.open(f"{src}/{name}.png").convert("RGB")
half("og").resize((1200, 630), Image.LANCZOS).save("public/hack2/og.jpg", quality=93, optimize=True, subsampling=0)
for track in range(3):
    im = half(f"track-{track}")
    ImageDraw.Draw(im).rectangle((812 * 2 - 4, 458 * 2, 1084 * 2, 518 * 2), fill="#111111")
    im.resize((1200, 630), Image.LANCZOS).save(f"assets/hack2-share/track-{track}.jpg", quality=93, optimize=True, subsampling=0)
Image.open(f"{src}/wait.png").convert("RGBA").resize((1080, 1950), Image.LANCZOS).save("public/hack2/card/wait.webp", quality=90, method=6)

"""Packs the drawings of scripts/hack2-cup.mjs into public/hack2.
The turning cup, half a turn, 15 frames to a row, once for normal use and once at twice the size for zoomed pages:
  node scripts/hack2-cup.mjs <folder> 120 480 cup && python scripts/hack2-cup.py <folder> cup
The swaying objects, 61 frames, 8 to a row, and every second one at half the size for normal use:
  node scripts/hack2-cup.mjs <folder> 61 480 calendar -9 36 && python scripts/hack2-cup.py <folder> calendar
  (the plug and the lock of the test pages: 61 640 plug -18 36, 61 480 lock -18 36; the gift of the side quest: 61 480 gift -14 22; the badge of the judges: 61 480 badge -14 22)
Everything else stands still, so one frame is enough (the last number is its angle):
  node scripts/hack2-cup.mjs <folder> 1 1100 tick 34 && python scripts/hack2-cup.py <folder> tick"""
import sys
from pathlib import Path
from PIL import Image

folder, NAME = Path(sys.argv[1]), sys.argv[2]
out = Path("public/hack2")
frames = [Image.open(f).convert("RGBA") for f in sorted(folder.glob("*.png"))]
boxes = [f.getchannel("A").point(lambda p: 255 * (p > 6)).getbbox() for f in frames]
SWAY = ("calendar", "pin", "form", "plug", "lock", "gift", "badge")

if NAME != "cup" and NAME not in SWAY:
    one, name = frames[0].crop(boxes[0]), NAME
    if NAME == "star":
        side = max(one.size); square = Image.new("RGBA", (side, side)); square.paste(one, ((side - one.width) // 2, (side - one.height) // 2))
        one = square.resize((192, 192), Image.LANCZOS)
    elif NAME == "laurel":
        one = one.resize((round(one.width * 352 / one.height), 352), Image.LANCZOS)
    else:
        one.thumbnail((1000, 1000), Image.LANCZOS); name = f"silver/{NAME}"
    one.save(out / f"{name}.webp", quality=88, method=6)
    sys.exit(f"{name}.webp {one.size} {(out / f'{name}.webp').stat().st_size // 1024} KB")

# one crop for all frames, in the shape of a frame, with a little air on every side
W, H, ROW = {"cup": (256, 288, 15), "plug": (432, 336, 8)}.get(NAME, (288, 336, 8))  # multiples of 16, so that no block of the file holds parts of two frames
left, top, right, bottom = min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes)
w = max(right - left + 4, (bottom - top + 4) * W / H); h = w * H / W
x, y = round((left + right - w) / 2), round((top + bottom - h) / 2)
frames = [f.crop((x, y, x + round(w), y + round(h))) for f in frames]
frames[0 if NAME == "cup" else 12].resize((W, H), Image.LANCZOS).save(out / f"{NAME}.webp", quality=88, method=6)  # the one that looks straight ahead
for part, name in ((1, f"{NAME}-turn-large"), (2, f"{NAME}-turn")):
    fw, fh = W // part, H // part
    if part == 2 and NAME != "cup": frames = frames[::2]
    sheet = Image.new("RGBA", (fw * ROW, fh * -(-len(frames) // ROW)))
    for i, f in enumerate(frames):
        sheet.paste(f.resize((fw, fh), Image.LANCZOS), (i % ROW * fw, i // ROW * fh))
    sheet.save(out / f"{name}.avif", quality=58 if part == 2 else 54, speed=6)
    print(name, len(frames), "frames", sheet.size, (out / f"{name}.avif").stat().st_size // 1024, "KB")

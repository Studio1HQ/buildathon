"""Packs the frames of scripts/hack2-cup.mjs for app/hack2/Cup.tsx: one sheet with half a turn, 15 frames to a row, and a still picture of the first frame.
node scripts/hack2-cup.mjs .scratch/cup/f 120 240 && python scripts/hack2-cup.py .scratch/cup/f"""
import sys
from pathlib import Path
from PIL import Image

W, H, ROW = 128, 144, 15  # one frame and how many stand in a row, as in Cup.tsx; multiples of 16, so that no block of the file holds parts of two frames
frames = [Image.open(f).convert("RGBA") for f in sorted(Path(sys.argv[1]).glob("*.png"))]
boxes = [f.getchannel("A").point(lambda p: 255 * (p > 6)).getbbox() for f in frames]
left, top, right, bottom = min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes)
# one crop for all of them, in the shape of a frame, with a little air on every side
w = max(right - left + 4, (bottom - top + 4) * W / H); h = w * H / W
x, y = round((left + right - w) / 2), round((top + bottom - h) / 2)
frames = [f.crop((x, y, x + round(w), y + round(h))) for f in frames]
out = Path("public/hack2")
frames[0].save(out / "cup.webp", quality=90, method=6)
sheet = Image.new("RGBA", (W * ROW, H * -(-len(frames) // ROW)))
for i, f in enumerate(frames):
    sheet.paste(f.resize((W, H), Image.LANCZOS), (i % ROW * W, i // ROW * H))
sheet.save(out / "cup-turn.avif", quality=58, speed=4)
print(len(frames), "frames", sheet.size, "still", frames[0].size, *(f"{f.name} {f.stat().st_size // 1024} KB" for f in sorted(out.glob("cup*"))))

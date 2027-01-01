/** What a partner adds to the poster, in its units of 1080 by 1350: the logo in the middle of the empty space above the rings, with the name under it or in its place. */
export const W = 1080, H = 1350, MIDDLE = 540;
export type Look = { art: HTMLCanvasElement | null; name: string; under: boolean; size: number; at: { x: number; y: number } };
export type Box = { x: number; y: number; w: number; h: number };

/** Where the logo stands: as large as the space allows, times its size, moved by hand from there. */
export function place({ art, name, under, size, at }: Look): Box {
  const room = under && name ? { w: 760, h: 196, y: 364 } : { w: 780, h: 262, y: 408 }, k = Math.min(room.w / art!.width, room.h / art!.height) * size, w = art!.width * k, h = art!.height * k;
  return { x: MIDDLE + at.x - w / 2, y: room.y + at.y - h / 2, w, h };
}

const letters = (x: CanvasRenderingContext2D, font: string, size: number) => { x.font = `500 ${size}px ${font}`; x.letterSpacing = `${-0.055 * size}px`; x.fillStyle = "#0b0c0f"; x.textAlign = "left"; x.textBaseline = "alphabetic"; };
/** One line, centred. The gap after its last letter is not part of it. */
function line(x: CanvasRenderingContext2D, font: string, text: string, size: number, y: number) { letters(x, font, size); x.fillText(text, MIDDLE - (x.measureText(text).width + 0.055 * size) / 2, y); }
const wide = (x: CanvasRenderingContext2D, font: string, text: string) => { letters(x, font, 100); return x.measureText(text).width / 100; };

export function draw(x: CanvasRenderingContext2D, look: Look, font: string) {
  const { art, under } = look, name = look.name.trim();
  x.imageSmoothingQuality = "high";
  if (art) { const b = place({ ...look, name }); x.drawImage(art, b.x, b.y, b.w, b.h); if (under && name) line(x, font, name, Math.min(64, 944 / wide(x, font, name)), 538); return; }
  if (!name) return;
  const one = Math.min(150, 944 / wide(x, font, name)), words = name.split(/\s+/);
  if (one >= 104 || words.length < 2) return line(x, font, name, one, 408 + one * 0.3);
  // two lines, broken where they are most alike
  const [a, b] = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]).sort((p, q) => Math.max(...p.map((t) => wide(x, font, t))) - Math.max(...q.map((t) => wide(x, font, t))))[0], s = Math.min(138, 944 / Math.max(wide(x, font, a), wide(x, font, b)));
  line(x, font, a, s, 408 - s * 0.17); line(x, font, b, s, 408 + s * 0.77);
}

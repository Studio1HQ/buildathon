import type { Plate } from "./logo";

/** What a partner adds to the poster, in its units of 1080 by 1350: the logo on a white or black button in the middle of the empty space above the rings, with the name under it or in its place. */
export const W = 1080, H = 1350, MIDDLE = 540;
export type Look = { art: HTMLCanvasElement | null; plate: Plate | null; name: string; under: boolean; size: number; at: { x: number; y: number } };
export type Box = { x: number; y: number; w: number; h: number };

/** Where the logo stands, and the button that fits round it: as large as the space allows, times its size, moved by hand from there. */
export function place({ art, plate, name, under, size, at }: Look): { logo: Box; button: Box | null } {
  const low = !!(under && name), room = low ? { w: 800, h: 200, y: 358 } : { w: 840, h: 240, y: 402 }, flat = art!.width > art!.height * 1.7;
  const px = plate ? room.h * (flat ? 0.34 : 0.2) : 0, py = plate ? room.h * (flat ? 0.24 : 0.16) : 0, k = Math.min((room.w - 2 * px) / art!.width, (room.h - 2 * py) / art!.height) * size;
  const box = (w: number, h: number): Box => ({ x: MIDDLE + at.x - w / 2, y: room.y + at.y - h / 2, w, h }), w = art!.width * k, h = art!.height * k;
  return { logo: box(w, h), button: plate && box(w + 2 * px * size, h + 2 * py * size) };
}

/** The button: round ends for a wide logo and round corners for a square one, in white or black with a breath of light from above. */
function button(x: CanvasRenderingContext2D, { x: l, y: t, w, h }: Box, plate: Plate) {
  const shade = x.createLinearGradient(0, t, 0, t + h), [a, b] = plate === "white" ? ["#ffffff", "#eef3fc"] : ["#232428", "#0b0c0f"];
  shade.addColorStop(0, a); shade.addColorStop(1, b); x.beginPath(); x.roundRect(l, t, w, h, w > h * 1.5 ? h / 2 : h * 0.24); x.fillStyle = shade; x.fill();
}

const letters = (x: CanvasRenderingContext2D, font: string, size: number) => { x.font = `500 ${size}px ${font}`; x.letterSpacing = `${-0.055 * size}px`; x.fillStyle = "#0b0c0f"; x.textAlign = "left"; x.textBaseline = "alphabetic"; };
/** One line, centred. The gap after its last letter is not part of it. */
function line(x: CanvasRenderingContext2D, font: string, text: string, size: number, y: number) { letters(x, font, size); x.fillText(text, MIDDLE - (x.measureText(text).width + 0.055 * size) / 2, y); }
const wide = (x: CanvasRenderingContext2D, font: string, text: string) => { letters(x, font, 100); return x.measureText(text).width / 100; };

export function draw(x: CanvasRenderingContext2D, look: Look, font: string) {
  const { art, under } = look, name = look.name.trim();
  x.imageSmoothingQuality = "high";
  if (art) {
    const { logo: l, button: b } = place({ ...look, name });
    if (b) button(x, b, look.plate!);
    x.drawImage(art, l.x, l.y, l.w, l.h); if (under && name) line(x, font, name, Math.min(64, 944 / wide(x, font, name)), 538); return;
  }
  if (!name) return;
  const one = Math.min(150, 944 / wide(x, font, name)), words = name.split(/\s+/);
  if (one >= 104 || words.length < 2) return line(x, font, name, one, 408 + one * 0.3);
  // two lines, broken where they are most alike
  const [a, b] = words.slice(1).map((_, i) => [words.slice(0, i + 1).join(" "), words.slice(i + 1).join(" ")]).sort((p, q) => Math.max(...p.map((t) => wide(x, font, t))) - Math.max(...q.map((t) => wide(x, font, t))))[0], s = Math.min(138, 944 / Math.max(wide(x, font, a), wide(x, font, b)));
  line(x, font, a, s, 408 - s * 0.17); line(x, font, b, s, 408 + s * 0.77);
}

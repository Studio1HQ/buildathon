import type { Sky } from "./sky";

/** The picture people share: their ID card on a Studio1 strap, in front of a blue sky with drifting clouds. 1080 by 1350, the tallest size X and LinkedIn show in full. */
export const W = 1080, H = 1350;
/** How big the picture's units are on a canvas, so that all of its 1080 by 1350 shows. */
export const scale = (w: number, h: number) => Math.min(w / W, h / H);
export const PHOTO = { x: 40, y: 132, w: 580, h: 556 };
const CARD = { w: 660, h: 960, top: 286 }, SLOT = 24;

export const TRACKS = [["finally finish it", "tick"], ["build it for someone", "heart"], ["never do it by hand again", "gears"]] as const;
export type Person = { name: string; handle: string; track: number; photo: HTMLCanvasElement | null; zoom: number; at: { x: number; y: number } };
export type Kit = { still: HTMLImageElement; strap: HTMLImageElement; clip: HTMLImageElement; logo: HTMLImageElement; art: HTMLImageElement[]; sans: string; mono: string };

const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

export async function kit(el: HTMLElement): Promise<Kit> {
  const css = getComputedStyle(el), sans = css.getPropertyValue("--ny-sans"), mono = css.getPropertyValue("--ny-mono");
  const [still, strap, clip, logo, ...art] = await Promise.all(["/hack2/card/sky.webp", "/hack2/card/strap.webp", "/hack2/card/clip.webp", "/studio1-logo-on-dark.svg", ...TRACKS.map(([, a]) => `/hack2/silver/${a}.webp`)].map(load));
  await Promise.all([document.fonts.load(`600 60px ${sans}`), document.fonts.load(`400 27px ${sans}`), document.fonts.load(`500 20px ${mono}`)]);
  await document.fonts.ready;
  return { still, strap, clip, logo, art, sans, mono };
}

/** The photo as a blue print, like the photos on the page: its own light and dark, from near-black through the event's blue to white. */
export function print(img: ImageBitmap | HTMLImageElement) {
  const s = Math.min(1, 2600 / Math.max(img.width, img.height)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s));
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height), p = d.data, count = new Uint32Array(256);
  const light = (i: number) => (p[i] * 0.299 + p[i + 1] * 0.587 + p[i + 2] * 0.114) | 0;
  for (let i = 0; i < p.length; i += 4) count[light(i)]++;
  const level = (part: number) => { let t = 0; for (let v = 0; v < 256; v++) { t += count[v]; if (t >= (part * p.length) / 4) return v; } return 255; };
  const lo = level(0.01), hi = Math.max(lo + 40, level(0.99));
  const stops = [[0, 9, 15, 24], [0.42, 38, 92, 134], [0.7, 118, 172, 212], [1, 246, 250, 253]];
  const ramp = Array.from({ length: 256 }, (_, v) => {
    const t = Math.min(1, Math.max(0, (v - lo) / (hi - lo))), k = t < 0.42 ? 0 : t < 0.7 ? 1 : 2, [a, b] = [stops[k], stops[k + 1]], m = (t - a[0]) / (b[0] - a[0]);
    return [1, 2, 3].map((i) => a[i] + (b[i] - a[i]) * m);
  });
  for (let i = 0; i < p.length; i += 4) { const r = ramp[light(i)]; p[i] = r[0]; p[i + 1] = r[1]; p[i + 2] = r[2]; }
  x.putImageData(d, 0, 0);
  return c;
}

/** Where the photo sits in its window; `at` runs from -1 to 1 on each side, so the window is always full. */
export function fit(p: Person) {
  const s = Math.max(PHOTO.w / p.photo!.width, PHOTO.h / p.photo!.height) * p.zoom, w = p.photo!.width * s, h = p.photo!.height * s;
  return { w, h, x: PHOTO.x - ((w - PHOTO.w) / 2) * (1 + p.at.x), y: PHOTO.y - ((h - PHOTO.h) / 2) * (1 + p.at.y) };
}

function type(x: CanvasRenderingContext2D, font: string, size: number, weight: number, colour: string, gap: number) {
  x.font = `${weight} ${size}px ${font}`; x.fillStyle = colour; x.letterSpacing = `${gap * size}px`;
}
function box(x: CanvasRenderingContext2D, l: number, t: number, w: number, h: number, r: number) { x.beginPath(); x.roundRect(l, t, w, h, r); }

/** The card itself, flat, with `z` pixels to each unit so that it stays sharp at any size. */
export function card(p: Person, k: Kit, z: number) {
  const c = document.createElement("canvas"); c.width = Math.round(CARD.w * z); c.height = Math.round(CARD.h * z);
  const x = c.getContext("2d")!; x.scale(z, z); x.imageSmoothingQuality = "high";
  box(x, 0, 0, CARD.w, CARD.h, 30); x.fillStyle = "#111"; x.fill();
  const edge = x.createLinearGradient(0, 0, CARD.w, CARD.h); edge.addColorStop(0, "#8a8c8f"); edge.addColorStop(0.3, "#3a3b3c"); edge.addColorStop(0.7, "#2b2b2b"); edge.addColorStop(1, "#6d6f72");
  box(x, 1.25, 1.25, CARD.w - 2.5, CARD.h - 2.5, 28.8); x.strokeStyle = edge; x.lineWidth = 2.5; x.stroke();
  // the slot the steel loop goes through, with a thin cut edge
  x.globalCompositeOperation = "destination-out"; box(x, CARD.w / 2 - 58, SLOT, 116, 20, 10); x.fill(); x.globalCompositeOperation = "source-over";
  const cut = x.createLinearGradient(0, SLOT, 0, SLOT + 20); cut.addColorStop(0, "#050505"); cut.addColorStop(1, "#77797c");
  box(x, CARD.w / 2 - 58, SLOT, 116, 20, 10); x.strokeStyle = cut; x.lineWidth = 1.6; x.stroke();
  // the event on the left, Studio1 on the right
  type(x, k.sans, 35, 600, "#e4e4e1", -0.055); x.textBaseline = "alphabetic";
  x.fillText("new year’s hack", PHOTO.x, 102);
  const at = PHOTO.x + x.measureText("new year’s hack").width + 9;
  box(x, at, 76, 37, 28, 8); x.strokeStyle = "#e4e4e1"; x.lineWidth = 2.6; x.stroke();
  type(x, k.sans, 20, 600, "#e4e4e1", -0.03); x.textAlign = "center"; x.fillText("27", at + 18.2, 97.2); x.textAlign = "left";
  const lh = 31, lw = (lh * 669) / 160; x.drawImage(k.logo, PHOTO.x + PHOTO.w - lw, 74, lw, lh);
  type(x, k.sans, 23, 400, "#8d8d8b", -0.01); x.textAlign = "right"; x.fillText("by", PHOTO.x + PHOTO.w - lw - 9, 98); x.textAlign = "left";
  // the photo, or a place for it
  x.save(); box(x, PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h, 4); x.clip();
  const g = x.createRadialGradient(PHOTO.x + PHOTO.w, PHOTO.y + PHOTO.h, 0, PHOTO.x + PHOTO.w, PHOTO.y + PHOTO.h, 800);
  g.addColorStop(0, "#3a80b3"); g.addColorStop(0.35, "#245a83"); g.addColorStop(0.7, "#173850"); g.addColorStop(1, "#13212c");
  x.fillStyle = g; x.fillRect(PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h);
  if (p.photo) { const f = fit(p); x.imageSmoothingQuality = "high"; x.drawImage(p.photo, f.x, f.y, f.w, f.h); }
  else {
    const m = PHOTO.x + PHOTO.w / 2, c = PHOTO.y + PHOTO.h / 2 - 34;
    x.strokeStyle = "rgb(255 255 255 / 0.85)"; x.lineWidth = 2.5; x.beginPath(); x.arc(m, c, 42, 0, 7); x.moveTo(m - 15, c); x.lineTo(m + 15, c); x.moveTo(m, c - 15); x.lineTo(m, c + 15); x.stroke();
    type(x, k.sans, 27, 500, "#fff", -0.02); x.textAlign = "center"; x.fillText("your photo", m, c + 88); x.textAlign = "left";
  }
  x.restore();
  type(x, k.mono, 20, 500, "#fff", 0);
  const said = "I’M PARTICIPATING", tw = x.measureText(said).width + 32;
  x.fillStyle = "#3274a6"; x.fillRect(PHOTO.x, PHOTO.y + PHOTO.h - 46, tw, 46); x.fillStyle = "#fff"; x.fillText(said, PHOTO.x + 16, PHOTO.y + PHOTO.h - 16);
  // who it is; a long name gets smaller until it fits
  const name = p.name.trim() || "your name"; let size = 62;
  do type(x, k.sans, size, 600, p.name.trim() ? "#f1f1ee" : "#6f6f6d", -0.05); while (x.measureText(name).width > PHOTO.w && --size > 26);
  x.fillText(name, PHOTO.x - 2, 763, PHOTO.w);
  type(x, k.sans, 27, 400, "#9a9a98", -0.015); x.fillText(`@${p.handle || "handle"}`, PHOTO.x, 805, PHOTO.w);
  // the resolution they picked, with its silver object
  type(x, k.mono, 18, 400, "#8d8d8b", 0); x.fillText("MY RESOLUTION", PHOTO.x, 876);
  type(x, k.sans, 32, 600, "#e4e4e1", -0.04); x.fillText(TRACKS[p.track][0], PHOTO.x, 916);
  const a = k.art[p.track], as = Math.min(104 / a.height, 116 / a.width); x.drawImage(a, PHOTO.x + PHOTO.w - a.width * as, 889 - (a.height * as) / 2, a.width * as, a.height * as);
  return c;
}

/** The card on its strap, for a canvas of `cw` by `ch` pixels, with nothing behind it. It never moves, so it is drawn once and laid over the sky. `c` is the canvas it is drawn on. */
export function hang(c: HTMLCanvasElement, cw: number, ch: number, k: Kit, p: Person) {
  c.width = cw; c.height = ch; // also clears it
  const x = c.getContext("2d")!, s = scale(cw, ch), front = card(p, k, s), top = (ch / s - H) / 2 + CARD.top;
  x.scale(s, s); x.imageSmoothingQuality = "high"; x.translate(cw / s / 2, top);
  // the card hangs from the loop: the inside of the loop's lower end, 0.922 of the way down the picture, rests against the top of the slot
  const steel = 186, plate = SLOT + 0.5 - steel * 0.922, wide = k.strap.width / 3, part = k.strap.height / 3, across = (steel * k.clip.width) / k.clip.height;
  // the strap comes down from both shoulders: two woven bands that meet inside the steel clip, the one in front with its whole logo in view
  const band = (lean: number, shade: number) => {
    const long = (top + plate) / Math.cos(lean) + 80;
    x.save(); x.translate(0, plate + 22); x.rotate(lean);
    x.save(); x.shadowColor = "rgb(4 14 24 / 0.5)"; x.shadowBlur = 16 * s; x.shadowOffsetX = 3 * s; x.shadowOffsetY = 5 * s; x.fillStyle = "#101113"; x.fillRect(-wide / 2 + 1, -long, wide - 2, long); x.restore();
    x.save(); x.beginPath(); x.rect(-wide / 2, -long, wide, long); x.clip();
    for (let y = -part + 2; y > -long - part; y -= part) x.drawImage(k.strap, -wide / 2, y, wide, part + 0.5);
    const g = x.createLinearGradient(0, -long, 0, 0); g.addColorStop(0, `rgb(0 0 0 / ${shade})`); g.addColorStop(1 - 44 / long, `rgb(0 0 0 / ${shade})`); g.addColorStop(1 - 20 / long, "rgb(0 0 0 / 0.7)"); g.addColorStop(1, "rgb(0 0 0 / 0.7)");
    x.fillStyle = g; x.fillRect(-wide / 2, -long, wide, long); x.restore();
    x.restore();
  };
  band(0.2, 0.42); band(-0.13, 0);
  // the card, then the steel clip. The near side of its loop passes in front of the card, goes through the slot and comes up behind the card
  x.save(); x.shadowColor = "rgb(6 22 36 / 0.45)"; x.shadowBlur = 70 * s; x.shadowOffsetY = 30 * s; x.drawImage(front, -CARD.w / 2, 0, CARD.w, CARD.h); x.restore();
  // `near` is the part of the clip's picture left of the loop's lowest point: the plate's left half and the loop's near side
  const near = 0.463, mid = across * (near - 0.5);
  x.drawImage(k.clip, -across / 2, plate, across, steel);
  x.save(); x.beginPath(); x.rect(mid, 0, across, SLOT); x.clip(); x.drawImage(front, -CARD.w / 2, 0, CARD.w, CARD.h); x.restore();
  x.save(); x.beginPath(); x.rect(-CARD.w / 2, 1.5, CARD.w, SLOT - 2); x.clip(); x.shadowColor = "rgb(0 0 0 / 0.85)"; x.shadowBlur = 8 * s; x.shadowOffsetX = 4 * s; x.shadowOffsetY = 2 * s;
  x.drawImage(k.clip, 0, 0, k.clip.width * near, k.clip.height, -across / 2, plate, across * near, steel); x.restore();
  return c;
}

/** The sky at `time` seconds, on a canvas of any shape. It is soft, so 1350 pixels of height are enough unless `full` asks for every pixel. Without a live sky it is the still picture. */
export function air(x: CanvasRenderingContext2D, live: Sky | null, still: HTMLImageElement | null, time: number, loop = 0, full = false) {
  const w = x.canvas.width, h = x.canvas.height, s = scale(w, h), fine = full ? 1 : Math.min(1, 1350 / h);
  x.imageSmoothingQuality = "high";
  if (live) x.drawImage(live(Math.round(w * fine), Math.round(h * fine), w / s / H, h / s / H, time, loop), 0, 0, w, h);
  else if (still) { const z = Math.max(w / still.width, h / still.height); x.drawImage(still, (w - still.width * z) / 2, (h - still.height * z) / 2, still.width * z, still.height * z); }
}

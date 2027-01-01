/** A partner's logo, cleaned in the browser: its plain background goes, its edges stay smooth, and the empty margins are cut off so that it can stand exactly in the middle. Nothing is uploaded. */
export type Mode = "all" | "around" | "keep";
export type Source = { w: number; h: number; data: Uint8ClampedArray; clear: boolean; back: number[] | null };
export type Plate = "white" | "black";
export type Mark = { art: HTMLCanvasElement; on: Plate; solid: boolean };

const LONG = 1600, NEAR = 34; // pixels at the longest side; how far a colour may be from the background's and still count as it (photos of logos are never perfectly even)
const paper = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };

/** An SVG without a size of its own gets one from its viewBox, and any SVG is drawn large, so it stays sharp. */
async function vector(file: File) {
  const svg = new DOMParser().parseFromString(await file.text(), "image/svg+xml").documentElement, box = svg.getAttribute("viewBox")?.split(/[\s,]+/).map(Number);
  const w = box?.[2] || parseFloat(svg.getAttribute("width") ?? "") || 300, h = box?.[3] || parseFloat(svg.getAttribute("height") ?? "") || 150, k = LONG / Math.max(w, h);
  if (!box) svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("width", `${w * k}`); svg.setAttribute("height", `${h * k}`);
  return new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" });
}

export async function open(file: File): Promise<Source> {
  const url = URL.createObjectURL(/svg/.test(file.type) || /\.svg$/i.test(file.name) ? await vector(file) : file);
  try {
    const img = new Image(); img.src = url; await img.decode();
    const k = Math.min(1, LONG / Math.max(img.naturalWidth, img.naturalHeight)), w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
    const x = paper(w, h).getContext("2d", { willReadFrequently: true })!; x.imageSmoothingQuality = "high"; x.drawImage(img, 0, 0, w, h);
    const { data } = x.getImageData(0, 0, w, h), rim: number[] = [];
    for (let i = 0; i < w; i++) rim.push(i, (h - 1) * w + i);
    for (let i = 1; i < h - 1; i++) rim.push(i * w, i * w + w - 1);
    const solid = rim.filter((i) => data[i * 4 + 3] > 200), clear = solid.length < rim.length / 2;
    return { w, h, data, clear, back: clear ? null : plain(data, solid) };
  } finally { URL.revokeObjectURL(url); }
}

/** The one colour of the background, read from the picture's rim. None if the rim has many colours, as in a photo. */
function plain(p: Uint8ClampedArray, rim: number[]) {
  const count = new Map<number, number>(), key = (i: number) => ((p[i * 4] >> 4) << 8) | ((p[i * 4 + 1] >> 4) << 4) | (p[i * 4 + 2] >> 4);
  for (const i of rim) count.set(key(i), (count.get(key(i)) ?? 0) + 1);
  const [most] = [...count].sort((a, b) => b[1] - a[1])[0], some = rim.filter((i) => key(i) === most), mean = [0, 1, 2].map((c) => some.reduce((t, i) => t + p[i * 4 + c], 0) / some.length);
  return rim.filter((i) => far(p, i * 4, mean) <= NEAR).length >= rim.length * 0.7 ? mean : null;
}
const far = (p: Uint8ClampedArray, i: number, b: number[]) => Math.max(Math.abs(p[i] - b[0]), Math.abs(p[i + 1] - b[1]), Math.abs(p[i + 2] - b[2]));

/** How light a colour looks, from 0 to 1, as the rules for readable text measure it. */
const LINE = Array.from({ length: 256 }, (_, v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)), glow = (r: number, g: number, b: number) => 0.2126 * LINE[r] + 0.7152 * LINE[g] + 0.0722 * LINE[b];

/** A dark logo goes on white and a light one on black: `on` is the one on which more of it can be seen. `solid` is a picture that still has its own background.
 *  "all" also clears the background inside letters, "around" only what is connected to the rim, "keep" nothing. */
export function clean({ w, h, data, clear, back }: Source, mode: Mode): Mark {
  const p = new Uint8ClampedArray(data), n = w * h;
  if (back && mode !== "keep") {
    const gone = new Uint8Array(n);
    if (mode === "all") for (let i = 0; i < n; i++) gone[i] = +(far(data, i * 4, back) <= NEAR);
    else {
      const todo: number[] = [], look = (i: number) => { if (!gone[i] && far(data, i * 4, back) <= NEAR) { gone[i] = 1; todo.push(i); } };
      for (let i = 0; i < w; i++) { look(i); look(n - 1 - i); } for (let i = 0; i < h; i++) { look(i * w); look(i * w + w - 1); }
      while (todo.length) { const i = todo.pop()!, c = i % w; if (c) look(i - 1); if (c < w - 1) look(i + 1); if (i >= w) look(i - w); if (i < n - w) look(i + w); }
    }
    let left = 0; for (let i = 0; i < n; i++) left += 1 - gone[i];
    if (left > n * 0.002) for (let y = 0; y < h; y++) for (let c = 0; c < w; c++) { // a picture of nothing but its background stays as it is
      const i = y * w + c;
      if (gone[i]) { p[i * 4 + 3] = 0; continue; }
      // at an edge the background shines through: the strongest colour beside it is the logo's own, and how much of it is there says how solid the pixel is
      let edge = false, best = i, much = far(data, i * 4, back);
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
        const a = c + dx, b = y + dy; if (a < 0 || b < 0 || a >= w || b >= h) continue;
        const j = b * w + a; if (gone[j]) { if (Math.abs(dx) < 3 && Math.abs(dy) < 3) edge = true; } else { const f = far(data, j * 4, back); if (f > much) { much = f; best = j; } }
      }
      if (!edge || best === i) continue;
      let up = 0, down = 0; for (let k = 0; k < 3; k++) { const f = data[best * 4 + k] - back[k]; up += (data[i * 4 + k] - back[k]) * f; down += f * f; }
      for (let k = 0; k < 3; k++) p[i * 4 + k] = data[best * 4 + k];
      p[i * 4 + 3] = Math.round(data[i * 4 + 3] * Math.min(1, Math.max(0, up / down)));
    }
  }
  let l = w, t = h, r = -1, b = -1, onWhite = 0, onBlack = 0;
  for (let y = 0; y < h; y++) for (let c = 0; c < w; c++) { const i = (y * w + c) * 4; if (p[i + 3] < 20) continue; if (c < l) l = c; if (c > r) r = c; if (y < t) t = y; if (y > b) b = y; if (p[i + 3] > 128) { const l = glow(p[i], p[i + 1], p[i + 2]); onWhite += Math.min(4.5, 1.05 / (l + 0.05)); onBlack += Math.min(4.5, (l + 0.05) / 0.055); } }
  if (r < 0) { l = t = 0; r = w - 1; b = h - 1; }
  const art = paper(r - l + 1, b - t + 1); art.getContext("2d")!.putImageData(new ImageData(p, w, h), -l, -t);
  return { art, on: onWhite >= onBlack ? "white" : "black", solid: !clear && (!back || mode === "keep") };
}

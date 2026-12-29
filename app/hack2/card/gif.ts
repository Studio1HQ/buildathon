/** A small animated GIF writer: one palette of 255 colours for the whole loop, and after the first frame only the pixels that changed. */
const CLEAR = 256, END = 257, SAME = 255;

const keyOf = (r: number, g: number, b: number) => ((r >> 3) << 11) | ((g >> 2) << 5) | (b >> 3);

/** Median cut: keep splitting the busiest box of colours until there are 255. */
function palette(samples: Uint8ClampedArray[]) {
  const n = new Float64Array(65536), sum = [new Float64Array(65536), new Float64Array(65536), new Float64Array(65536)];
  for (const px of samples) for (let i = 0; i < px.length; i += 12) {
    const k = keyOf(px[i], px[i + 1], px[i + 2]);
    n[k]++; for (let c = 0; c < 3; c++) sum[c][k] += px[i + c];
  }
  type Box = { keys: number[]; score: number; axis: number };
  const at = (k: number, c: number) => sum[c][k] / n[k];
  const box = (keys: number[]): Box => {
    let axis = 0, span = 0, count = 0;
    for (const k of keys) count += n[k];
    for (let c = 0; c < 3; c++) {
      let lo = 255, hi = 0;
      for (const k of keys) { const v = at(k, c); if (v < lo) lo = v; if (v > hi) hi = v; }
      if (hi - lo > span) { span = hi - lo; axis = c; }
    }
    return { keys, axis, score: keys.length < 2 ? 0 : span * Math.sqrt(count) };
  };
  const all: number[] = [];
  for (let k = 0; k < 65536; k++) if (n[k]) all.push(k);
  const boxes = [box(all)];
  while (boxes.length < SAME) {
    let best = 0;
    boxes.forEach((b, i) => { if (b.score > boxes[best].score) best = i; });
    if (!boxes[best].score) break;
    const { keys, axis } = boxes[best];
    keys.sort((a, b) => at(a, axis) - at(b, axis));
    let half = 0, cut = 0;
    const total = keys.reduce((t, k) => t + n[k], 0);
    while (cut < keys.length - 1 && half < total / 2) half += n[keys[cut++]];
    boxes.splice(best, 1, box(keys.slice(0, Math.max(1, cut))), box(keys.slice(Math.max(1, cut))));
  }
  return boxes.map(({ keys }) => {
    let t = 0; const c = [0, 0, 0];
    for (const k of keys) { t += n[k]; for (let i = 0; i < 3; i++) c[i] += sum[i][k]; }
    return c.map((v) => Math.round(v / t));
  });
}

class Bytes {
  data = new Uint8Array(1 << 20); size = 0;
  push(...v: number[]) { for (const b of v) { if (this.size === this.data.length) { const d = new Uint8Array(this.size * 2); d.set(this.data); this.data = d; } this.data[this.size++] = b; } }
  word(v: number) { this.push(v & 255, (v >> 8) & 255); }
  text(t: string) { for (const c of t) this.push(c.charCodeAt(0)); }
}

const trie = new Int16Array(4096 * 256);
function lzw(px: Uint8Array, out: Bytes) {
  const block = new Uint8Array(255); let len = 0, bits = 0, held = 0, size = 9, next = END + 1;
  const flush = () => { if (len) { out.push(len); for (let i = 0; i < len; i++) out.push(block[i]); len = 0; } };
  const emit = (code: number) => {
    held |= code << bits; bits += size;
    while (bits >= 8) { block[len++] = held & 255; if (len === 255) flush(); held >>>= 8; bits -= 8; }
  };
  trie.fill(0); emit(CLEAR);
  let cur = px[0];
  for (let i = 1; i < px.length; i++) {
    const slot = (cur << 8) | px[i], seen = trie[slot];
    if (seen) { cur = seen; continue; }
    emit(cur);
    if (next === 4096) { emit(CLEAR); trie.fill(0); next = END + 1; size = 9; }
    else { if (next >= 1 << size) size++; trie[slot] = next++; }
    cur = px[i];
  }
  emit(cur); emit(END);
  if (bits) { block[len++] = held & 255; }
  flush(); out.push(0);
}

/** Lets the page draw between frames. A message and not a timer: browsers slow timers down to one a second while another window covers the page. */
const breath = () => new Promise<void>((go) => { const { port1, port2 } = new MessageChannel(); port1.onmessage = () => { port1.close(); go(); }; port2.postMessage(0); });

/** `frame(i)` gives the RGBA pixels of frame i; `delay` is in hundredths of a second. The page stays alive between frames. */
export async function gif(w: number, h: number, frames: number, delay: number, frame: (i: number) => Uint8ClampedArray, progress: (part: number) => void) {
  const colours = palette([0, 0.25, 0.5, 0.75].map((p) => frame(Math.floor(p * frames))));
  const near = new Int16Array(65536).fill(-1);
  const pick = (r: number, g: number, b: number) => {
    const k = keyOf(r, g, b);
    if (near[k] >= 0) return near[k];
    let best = 0, gap = Infinity;
    colours.forEach((c, i) => { const d = 2 * (c[0] - r) ** 2 + 4 * (c[1] - g) ** 2 + 3 * (c[2] - b) ** 2; if (d < gap) { gap = d; best = i; } });
    return (near[k] = best);
  };
  const out = new Bytes();
  out.text("GIF89a"); out.word(w); out.word(h); out.push(0xf7, 0, 0);
  for (let i = 0; i < 256; i++) out.push(...(colours[i] ?? [0, 0, 0]));
  out.push(0x21, 0xff, 11); out.text("NETSCAPE2.0"); out.push(3, 1, 0, 0, 0);
  const shown = new Uint8Array(w * h), now = new Uint8Array(w * h);
  for (let f = 0; f < frames; f++) {
    const px = frame(f);
    for (let i = 0, j = 0; i < now.length; i++, j += 4) {
      const c = pick(px[j], px[j + 1], px[j + 2]);
      now[i] = f && shown[i] === c ? SAME : c;
      shown[i] = c;
    }
    out.push(0x21, 0xf9, 4, 4 | (f ? 1 : 0)); out.word(delay); out.push(SAME, 0);
    out.push(0x2c); out.word(0); out.word(0); out.word(w); out.word(h); out.push(0, 8);
    lzw(now, out);
    progress((f + 1) / frames);
    await breath();
  }
  out.push(0x3b);
  return new Blob([out.data.subarray(0, out.size)], { type: "image/gif" });
}

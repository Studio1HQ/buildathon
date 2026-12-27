/** The sky behind the card, drawn live on the graphics card: a deep blue that gets lighter towards the horizon, and clouds made of layered noise.
 *  They drift slowly to the right while their edges form and fade. Lengths are in picture heights (1350 units), time is in seconds. */
const SEED = 1;
const SHAPE = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const SKY = `
uniform vec2 size;   // the canvas, in pixels
uniform vec2 room;   // what it shows, in picture heights
uniform float time;
uniform sampler2D dice; // random numbers: each dot holds its own and those of the dots right, above, and right above
#ifdef ROUND
uniform float loop;
#endif

float noise(vec2 p) {
  vec2 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.);
  vec4 r = texture2D(dice, (i + .5) / 256.);
  return mix(mix(r.x, r.y, f.x), mix(r.z, r.w, f.x), f.y);
}
float layers(vec2 p) { float v = 0., a = .5; for (int i = 0; i < 5; i++) { v += a * noise(p); p = mat2(1.62, 1.18, -1.18, 1.62) * p + 5.3; a *= .5; } return v / .96875; }

// how thick the cloud is at p: the big shapes, then finer fluff that moves a little faster and frays the edges
float cloud(vec2 p, float t) {
  vec2 q = p - vec2(t * .0085, 0.);
  q += .055 * vec2(layers(q * 2.1 + t * .006), layers(q * 2.1 + 7.7 - t * .005));
  float big = layers(q * vec2(2.5, 3.3) + 2.4), fluff = layers(q * vec2(7.5, 9.) - vec2(t * .012, 0.) + 11.);
  return big * .64 + fluff * .36 + (noise(q * 1.35 + 4.1) - .5) * .16;
}
// in a loop the sky slowly turns into itself one round earlier, so the last picture leads into the first
float sky(vec2 p) {
#ifndef ROUND
  return cloud(p, time);
#else
  float k = time / loop, a = cloud(p, time) - .5, b = cloud(p, time - loop) - .5;
  return .5 + (a * (1. - k) + b * k) / sqrt(k * k + (1. - k) * (1. - k));
#endif
}
void main() {
  vec2 v = gl_FragCoord.xy / size, p = (v - .5) * room;
  vec3 blue = mix(vec3(.40, .665, .865), vec3(.105, .365, .625), pow(v.y, .85));
  float d = sky(p), thick = smoothstep(.545, .665, d), lit = clamp(.62 + (d - sky(p + vec2(-.012, .022))) * 7., 0., 1.);
  vec3 white = mix(vec3(.70, .81, .91), vec3(1.), lit);
  gl_FragColor = vec4(mix(blue, white, thick * .95), 1.);
}`;

/** 256 by 256 random numbers, the same ones for everybody, so that the sky looks alike everywhere. */
function dice() {
  const N = 256, one = new Uint8Array(N * N), four = new Uint8Array(N * N * 4);
  let s = SEED;
  for (let i = 0; i < one.length; i++) { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; one[i] = (t ^ (t >>> 14)) >>> 24; }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (let c = 0; c < 4; c++) four[(y * N + x) * 4 + c] = one[((y + (c >> 1)) % N) * N + ((x + (c & 1)) % N)];
  return four;
}

/** Draws the sky at a moment, for a picture `w` by `h` pixels that shows `wide` by `tall` picture heights. `loop` is the length of a loop that has to close. */
export type Sky = (w: number, h: number, wide: number, tall: number, time: number, loop?: number) => CanvasImageSource;

/** The live sky, or null where the browser has no WebGL. `round` makes the one for loops.
 *  The graphics card needs a moment to prepare it; browsers that can do that in the background keep the page free meanwhile. */
export async function sky(round = false): Promise<Sky | null> {
  const c = document.createElement("canvas"), g = c.getContext("webgl", { alpha: false, antialias: false, preserveDrawingBuffer: true });
  if (!g) return null;
  const p = g.createProgram()!;
  for (const [kind, code] of [[g.VERTEX_SHADER, SHAPE], [g.FRAGMENT_SHADER, `precision highp float;\n${round ? "#define ROUND\n" : ""}${SKY}`]] as const) { const s = g.createShader(kind)!; g.shaderSource(s, code); g.compileShader(s); g.attachShader(p, s); }
  g.linkProgram(p);
  const ask = g.getExtension("KHR_parallel_shader_compile");
  while (ask && !g.isContextLost() && !g.getProgramParameter(p, ask.COMPLETION_STATUS_KHR)) await new Promise((r) => setTimeout(r, 25));
  if (!g.getProgramParameter(p, g.LINK_STATUS)) return null;
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  const a = g.getAttribLocation(p, "a"); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
  g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 256, 256, 0, g.RGBA, g.UNSIGNED_BYTE, dice());
  for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, k, g.NEAREST);
  const u = (n: string) => g.getUniformLocation(p, n), size = u("size"), room = u("room"), time = u("time"), loop = u("loop");
  return (w, h, wide, tall, t, length = 0) => {
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; g.viewport(0, 0, w, h); }
    g.uniform2f(size, w, h); g.uniform2f(room, wide, tall); g.uniform1f(time, t); if (round) g.uniform1f(loop, length); g.drawArrays(g.TRIANGLES, 0, 3);
    return c;
  };
}

// The turning silver objects of the New Year's Hack, real 3D models: the cup, a calendar, a map pin, a form and a gift, the glass star of the lists and the laurel branch of the sponsors.
// node scripts/hack2-cup.mjs <folder> [frames] [width] [object] [from] [to] : draws one loop as PNGs (half a turn, as the turning ones look the same from behind, or what ROUND says), or the angles in between two, in degrees. scripts/hack2-cup.py packs them.
// The objects themselves are in hack2-objects.mjs.
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { ROUND, SHAPES } from "./hack2-objects.mjs";
const [out, N = "100", W = "360", SHAPE = "cup", FROM = "0", TO = ""] = process.argv.slice(2), n = +N, w = +W, h = Math.round(w * 1.2);
mkdirSync(out, { recursive: true });
// glass instead of silver: light goes in, takes on a little blue on its way and comes out on the other side
const GLASS = `
vec3 around(vec3 d) { float g = room(d); return mix(vec3(.27, .47, .90), vec3(1.), smoothstep(.04, .66, g)) + max(g - 1., 0.) * .35; }
vec4 glass(vec2 uv) {
  vec3 ro = cam * vec3(0., 0., 9.2) + vec3(0., 1.22, 0.), rd = cam * normalize(vec3(uv, -5.05)), o = obj * (ro - vec3(0., 1.22, 0.)) + vec3(0., 1.22, 0.), r = obj * rd; float t = 6.5, hit = 0.;
  for (int i = 0; i < 170; i++) { float d = map(o + r * t).x; if (d < .0006) { hit = 1.; break; } t += d * .8; if (t > 12.5) break; }
  if (hit < .5) return vec4(0.);
  o += r * t; vec3 g = normal(o); float F = .04 + .96 * pow(1. - max(dot(-r, g), 0.), 5.), way = 0., left = 1. - F; vec3 sum = F * around(normalize((reflect(r, g) * obj) * cam));
  r = refract(r, g, 1. / 1.5); o -= g * .006;
  for (int k = 0; k < 6; k++) {
    float s = .004; for (int i = 0; i < 90; i++) { float d = -map(o + r * s).x; if (d < .0006) break; s += d * .8; }
    o += r * s; way += s; g = -normal(o); vec3 e = refract(r, g, 1.5); vec3 tint = exp(-way * vec3(.34, .15, .02));
    if (dot(e, e) > .1 || k == 5) { sum += left * tint * around(normalize(((dot(e, e) > .1 ? e : r) * obj) * cam)); break; }
    r = reflect(r, g); o += g * .006;
  }
  return vec4(sum, 1.);
}
void main() {
  float P = .16, T = turn + .10; cam = mat3(1., 0., 0., 0., cos(P), -sin(P), 0., sin(P), cos(P)); obj = mat3(cos(T), 0., sin(T), 0., 1., 0., -sin(T), 0., cos(T));
  vec4 c = vec4(0.); for (int i = 0; i < 9; i++) for (int j = 0; j < 9; j++) { vec2 u = (gl_FragCoord.xy + (vec2(i, j) + .5) / 9. - .5 - size / 2.) / size.y * 1.5; float R = .14; vec4 v = glass(mat2(cos(R), sin(R), -sin(R), cos(R)) * u); c += vec4(min(v.rgb, 1.25), v.a); }
  c /= 81.; gl_FragColor = vec4(min(c.rgb, vec3(c.a)), c.a);
}`;
const FRAG = `precision highp float;
uniform vec2 size; uniform float turn;
float smin(float a, float b, float k) { float e = max(k - abs(a - b), 0.) / k; return min(a, b) - e * e * k * .25; }
float bez(vec2 p, vec2 A, vec2 B, vec2 C) { // distance to a quadratic curve (after Inigo Quilez)
  vec2 a = B - A, b = A - 2. * B + C, c = a * 2., d = A - p; float kk = 1. / dot(b, b), kx = kk * dot(a, b), ky = kk * (2. * dot(a, a) + dot(d, b)) / 3., kz = kk * dot(d, a);
  float P = ky - kx * kx, q = kx * (2. * kx * kx - 3. * ky) + kz, H = q * q + 4. * P * P * P, r;
  if (H >= 0.) { H = sqrt(H); vec2 x = (vec2(H, -H) - q) / 2., u = sign(x) * pow(abs(x), vec2(1. / 3.)); float t = clamp(u.x + u.y - kx, 0., 1.); vec2 g = d + (c + b * t) * t; r = dot(g, g); }
  else { float z = sqrt(-P), v = acos(q / (P * z * 2.)) / 3., m = cos(v), s = sin(v) * 1.732050808; vec2 t = clamp(vec2(m + m, -s - m) * z - kx, 0., 1.); vec2 g = d + (c + b * t.x) * t.x, e = d + (c + b * t.y) * t.y; r = min(dot(g, g), dot(e, e)); }
  return sqrt(r);
}
float star(vec2 p, float r, float sharp) { const float an = 3.14159265 / 5.; float en = 3.14159265 / sharp; vec2 a = vec2(cos(an), sin(an)), e = vec2(cos(en), sin(en));
  float b = mod(atan(p.x, p.y), 2. * an) - an; p = length(p) * vec2(cos(b), abs(sin(b))); p -= r * a; p += e * clamp(-dot(p, e), 0., r * a.y / e.y); return length(p) * sign(p.x); }
float bowl(vec2 q, float R, float D) { float u = max(2.36 - q.y, 0.) / D, a = q.x / R, s = pow(u, 2.5) + a * a, f = sqrt(s); vec2 g = vec2(a / R, 1.25 * pow(u, 1.5) / D) / max(f, 1e-3); return (f - 1.) / max(length(g), .6); }
float box(vec2 p, vec2 b, float r) { vec2 k = abs(p) - b + r; return length(max(k, 0.)) + min(max(k.x, k.y), 0.) - r; }
float line(vec2 p, vec2 a, vec2 b) { p -= a; b -= a; return length(p - b * clamp(dot(p, b) / dot(b, b), 0., 1.)); }
float slab(float z, float outline, float h, float r) { vec2 e = vec2(outline, abs(z) - h) + r; return length(max(e, 0.)) + min(max(e.x, e.y), 0.) - r; } // an outline made h thick to the front and to the back
float swell(vec2 p) { return max(1. - dot(p, p) * .7, 0.); } // a flat mirror would show one tone only, so the faces are slightly round
vec2 spin(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, c * p.y - s * p.x); } // the object turned to the left by a
vec3 third(vec3 q) { float a = mod(atan(q.x, q.z) + 1.0471976, 2.0943951) - 1.0471976; return vec3(length(q.xz) * vec2(sin(a), cos(a)), q.y).xzy; } // what faces the front is there three times, all around
float rod(vec3 p, float R, float h, float r) { vec2 e = vec2(length(p.xz) - R, abs(p.y) - h) + r; return length(max(e, 0.)) + min(max(e.x, e.y), 0.) - r; } // a round bar standing up
float puff(float z, float outline, float r) { return length(vec2(max(outline + r, 0.), z)) - r; } // an outline blown up like a cushion
float sheet(vec3 p, vec3 a, vec3 b, vec3 c) { // distance to a triangle (after Inigo Quilez)
  vec3 ba = b - a, pa = p - a, cb = c - b, pb = p - b, ac = a - c, pc = p - c, n = cross(ba, ac); float k = sign(dot(cross(ba, n), pa)) + sign(dot(cross(cb, n), pb)) + sign(dot(cross(ac, n), pc)); vec3 e = ba * clamp(dot(ba, pa) / dot(ba, ba), 0., 1.) - pa, f = cb * clamp(dot(cb, pb) / dot(cb, cb), 0., 1.) - pb, g = ac * clamp(dot(ac, pc) / dot(ac, ac), 0., 1.) - pc;
  return sqrt(k < 2. ? min(min(dot(e, e), dot(f, f)), dot(g, g)) : dot(n, pa) * dot(n, pa) / dot(n, n)); }
float block(vec3 p, vec3 b, float r) { vec2 k = abs(p.xz) - b.xz + .16; float d = length(max(k, 0.)) + min(max(k.x, k.y), 0.) - .16; vec2 e = vec2(d, abs(p.y) - b.y) + r; return length(max(e, 0.)) + min(max(e.x, e.y), 0.) - r; }
${SHAPES[SHAPE]}vec3 normal(vec3 p) { vec2 e = vec2(.0007, -.0007); return normalize(e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x + e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x); }
float bar(float a, float c, float w, float s) { a = abs(mod(a - c + 3.14159265, 6.2831853) - 3.14159265); return 1. - smoothstep(w - s, w + s, a); }
float hash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
// a lamp behind a cloth: brightest in the middle, soft at its edges
float lamp(float a, float y, float c, float w, float lo, float hi, float s) { return bar(a, c, w, s) * smoothstep(lo - s, lo + s, y) * (1. - smoothstep(hi - s, hi + s, y)) * (.82 + .18 * bar(a, c, w * .5, w * .5)); }
// the photo studio around it: grey walls, large soft lamps, dark gaps between them and a pale table below
float room(vec3 d) {
  float a = atan(d.x, d.z), y = d.y, wall = mix(.30, .56, smoothstep(-.35, .75, y)) + .10 * cos(a * 1. + .5) + .05 * cos(a * 3. + 1.);
  wall = mix(wall, .06, .85 * bar(a, -1.12, .17, .12)); wall = mix(wall, .05, .9 * bar(a, 1.78, .30, .16)); wall = mix(wall, .10, .8 * bar(a, .74, .08, .09)); wall = mix(wall, .08, .8 * bar(a, -2.3, .3, .2));
  wall += 1.75 * lamp(a, y, -.62, .24, -.55, .80, .05) + 1.15 * lamp(a, y, 1.22, .17, -.55, .7, .05) + .9 * lamp(a, y, -1.75, .2, -.5, .6, .06) + .8 * lamp(a, y, 2.75, .35, -.4, .6, .08) + 1.3 * smoothstep(.80, .93, y);
  float table = mix(.34, .74, smoothstep(-.28, -.80, y)) + .10 * cos(a + .6);
  table *= 1. - .80 * bar(a, -1.12, .20, .09) - .84 * bar(a, 1.72, .34, .12) - .62 * bar(a, .70, .09, .07) - .75 * bar(a, -2.3, .3, .2); table += .75 * bar(a, -.60, .20, .06) + .5 * bar(a, 1.16, .10, .05);
  float edge = mix(.55, 1., smoothstep(.0, .07, abs(y + .60))); // the far edge of the table
  return mix(table, wall, smoothstep(-.66, -.55, y)) * edge;
}
mat3 cam; mat3 obj;
${SHAPE === "star" ? GLASS : `vec4 ray(vec2 uv, float id) {
  vec3 ro = cam * vec3(0., 0., 9.2), rd = cam * normalize(vec3(uv, -5.05)); ro += vec3(0., 1.22, 0.);
  vec3 o = obj * (ro - vec3(0., 1.22, 0.)) + vec3(0., 1.22, 0.), r = obj * rd; float gain = 1., sum = 0., hit = 0.;
  for (int k = 0; k < 5; k++) {
    float t = k == 0 ? 6.5 : .01, m = -1.; for (int i = 0; i < 170; i++) { vec2 s = map(o + r * t); if (s.x < .0006) { m = s.y; break; } t += s.x * .7; if (t > (k == 0 ? 12.5 : 5.)) break; }
    if (m < 0.) { if (k > 0) sum += gain * room(normalize((r * obj) * cam)); break; }
    hit = 1.; o += r * t; vec3 g = normal(o), n = vec3(hash(vec3(gl_FragCoord.xy, id + float(k) * 7.)), hash(vec3(gl_FragCoord.yx + 71., id + float(k) * 13.)), hash(vec3(gl_FragCoord.xy + 37., id * 3. + float(k)))) - .5; g = normalize(g + n * (m > .5 ? .03 : .035)); float f = pow(1. - max(dot(-r, g), 0.), 5.);
    if (m > .5) gain *= mix(.93, 1., f); else { vec3 L = normalize((g * obj) * cam); sum += gain * (.016 + .05 * max(dot(L, normalize(vec3(-.5, .75, .5))), 0.)); gain *= mix(.075, .9, f); }
    o += g * .004; r = reflect(r, g); if (k == 4) sum += gain * .3;
  }
  return vec4(vec3(sum) * hit, hit);
}
void main() {
  float P = ${SHAPE === "laurel" ? ".10" : ".36"}, T = ${ROUND[SHAPE] ? ".593" : "turn"}${SHAPE === "laurel" ? " + .39" : ""}; cam = mat3(1., 0., 0., 0., cos(P), -sin(P), 0., sin(P), cos(P)); // looks down a little; columns
  obj = mat3(cos(T), 0., sin(T), 0., 1., 0., -sin(T), 0., cos(T));
  vec4 c = vec4(0.); for (int i = 0; i < 9; i++) for (int j = 0; j < 9; j++) {
    vec2 u = (gl_FragCoord.xy + (vec2(i, j) + .5) / 9. - .5 - size / 2.) / size.y * 1.84 + vec2(.035, 0.); float R = ${SHAPE === "laurel" ? "0." : ".17"}; u = mat2(cos(R), sin(R), -sin(R), cos(R)) * u; vec4 v = ray(u, float(i * 9 + j)); c += vec4(min(v.rgb, 1.6), v.a); }
  // like film: the lights roll off softly instead of burning out
  c /= 81.; float g = c.r / max(c.a, .001); g *= 1.12; g = g * (2.51 * g + .03) / (g * (2.43 * g + .59) + .14); g = pow(clamp(g, 0., 1.), 1. / 1.28);
  vec3 tone = clamp(mix(vec3(.94, .985, 1.05), vec3(1.), smoothstep(.0, .75, g)) * g, 0., 1.); gl_FragColor = vec4(tone * c.a, c.a);
}`}`;
const page = `(()=>{const c=document.createElement('canvas');c.width=${w};c.height=${h};const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});const p=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,${JSON.stringify(FRAG)}]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))return g.getShaderInfoLog(o);g.attachShader(p,o)}g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.uniform2f(g.getUniformLocation(p,'size'),${w},${h});const T=g.getUniformLocation(p,'turn');g.enable(g.SCISSOR_TEST);
window.draw=a=>{g.uniform1f(T,a);for(let y=0;y<${h};y+=48){g.scissor(0,y,${w},48);g.drawArrays(g.TRIANGLES,0,3);g.finish()}return c.toDataURL('image/png').slice(22)};return 'ok'})()`;
const port = 9700 + Math.floor(Math.random() * 90), chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist", `--remote-debugging-port=${port}`, `--user-data-dir=${process.cwd()}/.scratch/chrome-nyw-obj`, "about:blank"]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
setTimeout(() => { console.log("too slow, stopped"); chrome.kill(); process.exit(1); }, 300000);
let tab; while (!tab) { await sleep(200); try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === "page"); } catch {} }
const ws = new WebSocket(tab.webSocketDebuggerUrl), wait = new Map(); let id = 0;
await new Promise((r) => ws.addEventListener("open", r));
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); wait.get(m.id)?.(m); });
const run = (expression) => new Promise((r) => { wait.set(++id, (m) => r(m.result?.result?.value)); ws.send(JSON.stringify({ id, method: "Runtime.evaluate", params: { expression, returnByValue: true } })); });
const said = await run(page), t0 = Date.now();
if (said !== "ok") console.log(said);
else for (let i = 0; i < n; i++) writeFileSync(`${out}/${String(i).padStart(3, "0")}.png`, Buffer.from(await run(`draw(${TO ? ((+FROM + ((+TO - +FROM) * i) / (n - 1)) * Math.PI) / 180 : (+FROM * Math.PI) / 180 + (((2 * Math.PI) / (ROUND[SHAPE] ?? 2)) * i) / n})`), "base64"));
console.log(n, "frames", Date.now() - t0, "ms"); ws.close(); chrome.kill(); process.exit(0);

"use client";
import { useEffect, useRef } from "react";

/* The moving sky behind the title. Drawn on the graphics chip at reduced size, about 30 times a second,
   and only while it is on screen. Without WebGL the CSS gradient under it stays. */
const VERT = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
const FRAG = `
precision highp float;
uniform vec2 size; uniform float time; uniform float unit;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
const mat2 turn = mat2(1.6, 1.2, -1.2, 1.6);
float cloud(vec2 p, float t) {
  float sum = 0.0, amp = 0.5;
  for (int i = 0; i < 6; i++) { sum += amp * noise(p); p = turn * p + vec2(t * 0.35, -t * 0.2); amp *= 0.5; }
  return sum;
}
void main() {
  vec2 px = gl_FragCoord.xy / unit;              /* css pixels, from the bottom left */
  float up = gl_FragCoord.y / size.y, across = gl_FragCoord.x / size.x;
  float down = size.y / unit - px.y;             /* css pixels from the top */
  float wide = smoothstep(380.0, 1300.0, size.x / unit);  /* 0 on phones, 1 on desktop */
  vec2 p = vec2(px.x, px.y * 1.45) / mix(175.0, 310.0, wide);
  p.x -= time * mix(0.045, 0.034, wide); p += 37.0;
  float t = time * 0.045;
  vec2 bend = vec2(noise(p * 1.3 + t), noise(p * 1.3 + 9.0 - t)) - 0.5;
  p += bend * 0.45;
  float d = cloud(p, t);
  float lit = cloud(p + vec2(0.05, 0.13), t);     /* a step toward the sun: less cloud there means a brighter edge */
  /* fewer clouds behind the words and the logos */
  vec2 c = vec2((across - 0.5) * size.x / unit / mix(230.0, 520.0, wide), (up - 0.5) * size.y / unit / mix(150.0, 250.0, wide));
  float calm = exp(-dot(c, c) * 1.1);
  float clear = 0.09 * calm + 0.3 * (1.0 - smoothstep(66.0, 150.0, down));
  float a = smoothstep(0.0, 0.17, d - clear - mix(0.48, 0.51, wide));
  vec3 sky = mix(vec3(0.42, 0.68, 0.92), vec3(0.10, 0.36, 0.70), smoothstep(0.0, 1.0, up));
  float shade = clamp(0.72 + (d - lit) * 2.6 - (d - 0.6) * 0.5, 0.0, 1.0);
  vec3 col = mix(sky, mix(vec3(0.62, 0.77, 0.93), vec3(0.86, 0.93, 1.0), shade), a * mix(0.88, 0.5, calm));
  /* melt into the light grey page below */
  float foot = smoothstep(130.0, 0.0, px.y + (d - 0.5) * 150.0);
  gl_FragColor = vec4(mix(col, vec3(0.9608), max(foot, smoothstep(26.0, 0.0, px.y))), 1.0);
}`;

export function Sky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    const gl = el?.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
    if (!el || !gl) return;
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    const [uSize, uTime, uUnit] = ["size", "time", "unit"].map((n) => gl.getUniformLocation(prog, n));

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, last = 0, time = 0, seen = true;
    const draw = () => { gl.uniform1f(uTime, time); gl.drawArrays(gl.TRIANGLES, 0, 3); el.dataset.on = ""; };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 31) return;
      time += Math.min(now - last, 100) / 1000; last = now;
      draw();
    };
    const play = () => {
      cancelAnimationFrame(raf); raf = 0;
      if (seen && !still.matches) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      const k = Math.min(1, 1100 / Math.max(w, h));
      el.width = Math.round(w * k); el.height = Math.round(h * k);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(uSize, el.width, el.height); gl.uniform1f(uUnit, el.width / w);
      draw();
    };
    const size = new ResizeObserver(fit); size.observe(el);
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; play(); }); view.observe(el);
    const lost = () => { cancelAnimationFrame(raf); delete el.dataset.on; };
    el.addEventListener("webglcontextlost", lost); still.addEventListener("change", play);
    return () => {
      cancelAnimationFrame(raf); size.disconnect(); view.disconnect();
      el.removeEventListener("webglcontextlost", lost); still.removeEventListener("change", play);
    };
  }, []);
  return <canvas ref={ref} className="ny-sky" aria-hidden />;
}

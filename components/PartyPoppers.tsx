"use client";

import { useEffect, useRef, useState } from "react";
import { applause, audio, popperSound, prepareCelebration, unlockAudio } from "@/lib/sound";

/**
 * Leaderboard celebration: two glossy party poppers, one striped (bottom left) and
 * one dotted (bottom right), slide in and burst. Curled paper, satin ribbons, stars
 * and beads fly out and drift down the page while a crowd claps in the background.
 *  - Runs on every visit to the page.
 *  - Browsers (Safari most strictly) block sound until the visitor taps, clicks or
 *    presses a key, and again after every reload. If the opening burst had to be
 *    silent, the first tap, however late, fires them again with pop and applause.
 *  - Skipped for visitors who prefer reduced motion. Never blocks clicks.
 */
// Red, orange, yellow, green, blue, deep blue, violet, pink
const COLORS = ["#ff1f2d", "#ff7a00", "#ffd500", "#00c853", "#1e9bff", "#1236ff", "#8f1dff", "#ff2fa0"];
const SATIN = COLORS;
const THEMES = [
  { body: "#e61e9c", mark: "#ffffff", dots: false, inside: "#7a35e8", rim: "#ffd84a", fringe: ["#ffb81f", "#ffdf5c"], band: "#ffd84a" },
  { body: "#1f74ea", mark: "#ffe04a", dots: true, inside: "#12b5a0", rim: "#ff6fb5", fringe: ["#e61e9c", "#ff86c4"], band: "#ff6fb5" },
];
const ENTER = 0.45; // seconds to slide in
const FIRE = 0.8; // the first popper bursts
const GAP = 0.14; // the second follows
const WAIT = 12; // how long the poppers wait for a tap when sound was blocked

type Paper = {
  x: number; y: number; vx: number; vy: number;
  drag: number; fall: number; // air resistance, terminal falling speed
  w: number; h: number; kind: "sheet" | "star" | "bead"; bend: number; color: string;
  rot: number; spin: number; flip: number; flipV: number;
  sway: number; swayV: number; swayA: number; age: number;
};
type Ribbon = { pts: { x: number; y: number; px: number; py: number }[]; seg: number; color: string; width: number; phase: number; fall: number; age: number };
type Puff = { x: number; y: number; vx: number; vy: number; r: number; age: number };

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/** Mix a #rrggbb colour with white (k > 0) or black (k < 0). */
function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const to = k > 0 ? 255 : 0;
  const m = (v: number) => Math.round(v + (to - v) * Math.abs(k));
  return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`;
}

/** The popper with its mouth at 0,0, firing towards -y and tipped so we look into the bowl. s is its length. */
function drawPopper(g: CanvasRenderingContext2D, s: number, side: 0 | 1, fired: boolean) {
  const c = THEMES[side];
  const r = s * 0.35; // mouth
  const e = 0.46; // how open the mouth looks
  const neck = s * 0.84;
  const nr = s * 0.06;

  // Flared paper tail behind the band
  g.beginPath();
  g.moveTo(-nr * 0.8, neck);
  g.lineTo(-nr * 1.7, s * 1.03);
  for (let i = 1; i <= 6; i++) g.lineTo(-nr * 1.7 + (nr * 3.4 * i) / 6, s * (i % 2 ? 1.0 : 1.035));
  g.lineTo(nr * 0.8, neck);
  g.closePath();
  g.fillStyle = shade(c.body, -0.12);
  g.fill();

  // Cone
  g.save();
  g.beginPath();
  g.moveTo(-r, 0);
  g.quadraticCurveTo(-r * 0.72, neck * 0.42, -nr, neck);
  g.lineTo(nr, neck);
  g.quadraticCurveTo(r * 0.72, neck * 0.42, r, 0);
  g.ellipse(0, 0, r, r * e, 0, 0, Math.PI);
  g.closePath();
  g.fillStyle = c.body;
  g.fill();
  g.clip();
  g.fillStyle = c.mark;
  if (c.dots) {
    for (let row = 0; row < 6; row++) {
      const y = s * (0.17 + row * 0.13);
      const w = r * (1 - y / neck) + nr;
      for (let k = -2; k <= 2; k++) {
        const a = (k + (row % 2 ? 0.5 : 0)) * 0.72;
        const dot = s * 0.03 * (1 - row * 0.09);
        g.beginPath();
        g.ellipse(Math.sin(a) * w, y + Math.cos(a) * w * e * 0.7, dot * Math.max(0.15, Math.cos(a)), dot, 0, 0, Math.PI * 2);
        g.fill();
      }
    }
  } else {
    // Spiral stripes, narrowing with the cone
    let y = -s * 0.06;
    for (let i = 0; i < 7; i++) {
      const h = s * 0.095 * (1 - i * 0.075);
      const bulge = r * e * 1.7 * Math.max(0.1, 1 - y / neck);
      g.beginPath();
      g.moveTo(-r, y + s * 0.07);
      g.quadraticCurveTo(0, y + bulge + s * 0.03, r, y - s * 0.09);
      g.lineTo(r, y - s * 0.09 + h);
      g.quadraticCurveTo(0, y + bulge + s * 0.03 + h, -r, y + s * 0.07 + h);
      g.closePath();
      g.fill();
      y += h * 2;
    }
  }
  // Glossy light down the left, shade on the right, shadow under the fringe
  const l = g.createLinearGradient(-r * 0.8, 0, r * 0.8, s * 0.12);
  l.addColorStop(0, "rgba(40,0,60,.22)");
  l.addColorStop(0.24, "rgba(255,255,255,.12)");
  l.addColorStop(0.34, "rgba(255,255,255,.55)");
  l.addColorStop(0.44, "rgba(255,255,255,.05)");
  l.addColorStop(1, "rgba(30,0,60,.42)");
  g.fillStyle = l;
  g.fillRect(-r, -r, r * 2, s * 1.2);
  const under = g.createLinearGradient(0, r * e * 0.6, 0, r * e + s * 0.16);
  under.addColorStop(0, "rgba(30,0,50,.38)");
  under.addColorStop(1, "rgba(30,0,50,0)");
  g.fillStyle = under;
  g.fillRect(-r, 0, r * 2, s * 0.4);
  g.restore();

  // Band round the neck
  const b = g.createLinearGradient(-nr * 1.4, 0, nr * 1.4, 0);
  b.addColorStop(0, shade(c.band, -0.3));
  b.addColorStop(0.35, shade(c.band, 0.6));
  b.addColorStop(1, shade(c.band, -0.35));
  g.fillStyle = b;
  g.beginPath();
  g.ellipse(0, neck, nr * 1.35, nr * 0.72, 0, 0, Math.PI * 2);
  g.fill();

  // Torn-paper fringe, two layers
  c.fringe.forEach((color, layer) => {
    const n = 44;
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const jag = Math.abs(Math.sin(i * 12.99 + layer * 4.1 + side * 7.7));
      const q = i % 2 ? 1.02 : 1.12 + jag * (layer ? 0.07 : 0.16);
      g.lineTo(Math.cos(a) * r * q, Math.sin(a) * r * q * e + (layer ? 0 : s * 0.018));
    }
    g.closePath();
    const f = g.createLinearGradient(-r, -r * e, r, r * e);
    f.addColorStop(0, shade(color, 0.25));
    f.addColorStop(1, shade(color, -0.2));
    g.fillStyle = f;
    g.fill();
  });

  // Rounded rim
  const rim = g.createLinearGradient(-r, -r * e, r * 0.8, r * e);
  rim.addColorStop(0, shade(c.rim, 0.7));
  rim.addColorStop(0.5, c.rim);
  rim.addColorStop(1, shade(c.rim, -0.25));
  g.fillStyle = rim;
  g.beginPath();
  g.ellipse(0, 0, r * 1.02, r * 1.02 * e, 0, 0, Math.PI * 2);
  g.fill();

  // Glossy bowl
  g.save();
  g.beginPath();
  g.ellipse(0, r * 0.012, r * 0.92, r * 0.9 * e, 0, 0, Math.PI * 2);
  g.clip();
  g.scale(1, e);
  const bowl = g.createRadialGradient(r * 0.1, r * 0.28, r * 0.05, 0, 0, r);
  bowl.addColorStop(0, shade(c.inside, -0.62));
  bowl.addColorStop(0.45, shade(c.inside, -0.3));
  bowl.addColorStop(0.85, c.inside);
  bowl.addColorStop(1, shade(c.inside, 0.35));
  g.fillStyle = bowl;
  g.fillRect(-r, -r, r * 2, r * 2);
  g.strokeStyle = "rgba(255,255,255,.4)";
  g.lineWidth = r * 0.07;
  g.lineCap = "round";
  g.beginPath();
  g.arc(0, 0, r * 0.76, 0.5, 1.5); // light caught on the near wall
  g.stroke();
  // Paper still packed inside; a few pieces stay behind after the burst
  for (let i = 0; i < (fired ? 6 : 30); i++) {
    const a = i * 2.4 + side;
    const q = r * 0.78 * Math.sqrt((i + 0.5) / 30) * (fired ? 1.7 : 1);
    g.save();
    g.translate(Math.cos(a) * q, Math.sin(a) * q);
    g.rotate(i * 1.7);
    g.fillStyle = shade(COLORS[i % COLORS.length], ((i % 5) - 2) * 0.12);
    g.fillRect(-r * 0.12, -r * 0.09, r * 0.24, r * 0.18);
    g.restore();
  }
  g.restore();
}

/** A puffy star: ten facets, lit from the top left. */
function drawStar(g: CanvasRenderingContext2D, r: number, color: string, rot: number) {
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5, b = ((i + 1) * Math.PI) / 5;
    const ra = i % 2 ? r * 0.5 : r, rb = i % 2 ? r : r * 0.5;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(Math.cos(a) * ra, Math.sin(a) * ra);
    g.lineTo(Math.cos(b) * rb, Math.sin(b) * rb);
    g.closePath();
    g.fillStyle = g.strokeStyle = shade(color, Math.cos((a + b) / 2 + rot + 2.3) * 0.32 + 0.06);
    g.lineWidth = r * 0.16;
    g.lineJoin = "round";
    g.fill();
    g.stroke();
  }
}

function drawBead(g: CanvasRenderingContext2D, r: number, color: string) {
  const l = g.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.05, 0, 0, r);
  l.addColorStop(0, shade(color, 0.85));
  l.addColorStop(0.35, shade(color, 0.12));
  l.addColorStop(1, shade(color, -0.38));
  g.fillStyle = l;
  g.beginPath();
  g.arc(0, 0, r, 0, Math.PI * 2);
  g.fill();
}

/** A sheet of glossy paper with a slight curl and a sheen that moves as it turns. */
function drawSheet(g: CanvasRenderingContext2D, q: Paper, c: number) {
  const x = q.w / 2, y = q.h / 2, b = q.bend * q.w;
  const base = c > 0 ? c * 0.05 : -0.05 + c * 0.06; // the back is a touch darker, never dull
  const at = 0.5 + 0.45 * Math.sin(q.flip * 0.9 + q.rot);
  const l = g.createLinearGradient(-x, -y, x, y);
  l.addColorStop(0, shade(q.color, base - 0.04));
  l.addColorStop(at, shade(q.color, base + 0.24));
  l.addColorStop(1, shade(q.color, base));
  g.fillStyle = l;
  g.beginPath();
  g.moveTo(-x, -y);
  g.quadraticCurveTo(0, -y + b, x, -y);
  g.lineTo(x, y);
  g.quadraticCurveTo(0, y + b, -x, y);
  g.closePath();
  g.fill();
}

export function PartyPoppers() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [visit, setVisit] = useState(0);

  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let W = 0, H = 0, raf = 0, last = 0, t = 0;
    let started = false, silent = false, again = false, heard = false, over = false;
    let enterAt = 0, leaveAt = Infinity;
    const papers: Paper[] = [];
    const ribbons: Ribbon[] = [];
    const puffs: Puff[] = [];
    let hush: (() => void) | null = null;
    let art: HTMLCanvasElement[] = [];
    const firedAt = [-1, -1];
    const queue: { side: 0 | 1; at: number; power: number }[] = [
      { side: 0, at: FIRE, power: 1 },
      { side: 1, at: FIRE + GAP, power: 1 },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      // The poppers are detailed, so draw each once and reuse the picture (Safari is slow otherwise)
      const { s } = pose(0);
      art = [0, 1, 2, 3].map((i) => {
        const o = document.createElement("canvas");
        o.width = Math.ceil(s * dpr);
        o.height = Math.ceil(s * 1.4 * dpr);
        const og = o.getContext("2d")!;
        og.setTransform(dpr, 0, 0, dpr, (s / 2) * dpr, s * 0.3 * dpr);
        drawPopper(og, s, (i % 2) as 0 | 1, i > 1);
        return o;
      });
    };

    /** Popper length, firing angle from vertical, and where its mouth rests. */
    const pose = (side: 0 | 1) => {
      const s = Math.max(78, Math.min(200, Math.min(W, H) * (W < 600 ? 0.215 : 0.23)));
      const lean = Math.max(0.3, Math.min(0.72, Math.atan2(W * 0.4, H * 0.8)));
      const dir = side ? -1 : 1;
      const len = s * 0.86;
      const x = s * 0.12 + Math.sin(lean) * len;
      return { s, a: lean * dir, dir, x: side ? W - x : x, y: H - s * 0.1 - Math.cos(lean) * len };
    };

    const burst = (side: 0 | 1, power: number) => {
      const p = pose(side);
      firedAt[side] = t;
      const n = Math.round(Math.max(70, Math.min(190, (W * H) / 6500)) * power);
      const reach = Math.min(H * 0.98, Math.hypot(W * 0.55, H * 0.85));
      const size = Math.max(0.7, Math.min(1.15, W / 1100));
      const launch = (spread: number) => {
        const a = p.a + (Math.random() + Math.random() - 1) * spread;
        return { ax: Math.sin(a), ay: -Math.cos(a) };
      };
      for (let i = 0; i < n; i++) {
        const { ax, ay } = launch(0.62);
        const drag = rand(1.7, 3);
        const v = reach * rand(0.3, 1.12) * drag;
        const roll = Math.random();
        const kind = roll < 0.12 ? "star" : roll < 0.22 ? "bead" : "sheet";
        const w = (kind === "star" ? rand(11, 17) : kind === "bead" ? rand(7, 10) : rand(9, 15)) * size;
        papers.push({
          x: p.x + rand(-0.2, 0.2) * p.s, y: p.y, vx: ax * v, vy: ay * v,
          drag, fall: H * (kind === "sheet" ? rand(0.12, 0.2) : rand(0.2, 0.28)),
          w, h: w * rand(0.8, 1.5), kind, bend: rand(-0.35, 0.35), color: pick(COLORS),
          rot: rand(0, 6.28), spin: rand(-5, 5), flip: rand(0, 6.28), flipV: rand(5, 13) * (Math.random() < 0.5 ? -1 : 1),
          sway: rand(0, 6.28), swayV: rand(1.6, 3.6), swayA: rand(18, 60), age: 0,
        });
      }
      const strips = Math.round((W < 600 ? 4 : 6) * power);
      for (let i = 0; i < strips; i++) {
        const { ax, ay } = launch(0.6);
        const v = reach * rand(0.7, 1.5);
        // Leaves the cone folded up, then pays out to its full length
        const pts = Array.from({ length: 14 }, (_, n) => {
          const x = p.x - ax * n * 0.6 + rand(-0.4, 0.4), y = p.y - ay * n * 0.6;
          return { x, y, px: x - (ax * v) / 60, py: y - (ay * v) / 60 };
        });
        ribbons.push({ pts, seg: rand(9, 14) * size, color: SATIN[(i + side * 3) % SATIN.length], width: rand(10, 15) * size, phase: rand(0, 6.28), fall: H * rand(0.13, 0.19), age: 0 });
      }
      for (let i = 0; i < 14; i++) {
        const { ax, ay } = launch(0.9);
        const v = p.s * rand(0.6, 3.4);
        puffs.push({ x: p.x, y: p.y, vx: ax * v, vy: ay * v, r: p.s * rand(0.08, 0.2), age: 0 });
      }
    };

    const step = (dt: number) => {
      for (const q of papers) {
        q.age += dt;
        const k = Math.exp(-q.drag * dt);
        q.vx *= k;
        q.vy = q.fall + (q.vy - q.fall) * k;
        const calm = Math.min(1, q.age / 1.4); // flutter grows as the blast dies away
        q.sway += q.swayV * dt;
        q.x += (q.vx + Math.cos(q.sway) * q.swayA * calm) * dt;
        // Paper falls faster edge-on than flat
        q.y += (q.vy + (Math.abs(Math.sin(q.flip)) - 0.5) * q.fall * 0.5 * calm) * dt;
        q.flip += q.flipV * (1 - calm * 0.45) * dt;
        q.rot += q.spin * (1 - calm * 0.6) * dt;
      }
      for (const r of ribbons) {
        r.age += dt;
        r.pts.forEach((p, i) => {
          // Heavier leading end; the tail lags and curls behind it
          const k = Math.exp(-(1.9 + i * 0.09) * dt);
          const fall = r.fall * dt;
          const vx = (p.x - p.px) * k + Math.sin(r.age * 3 + r.phase + i * 0.5) * 9 * dt * dt * 60 * 0.4;
          const vy = fall + (p.y - p.py - fall) * k;
          p.px = p.x;
          p.py = p.y;
          p.x += vx;
          p.y += vy;
        });
        for (let n = 0; n < 4; n++) {
          for (let i = 1; i < r.pts.length; i++) {
            const a = r.pts[i - 1], b = r.pts[i];
            const dx = b.x - a.x, dy = b.y - a.y;
            const d = Math.hypot(dx, dy);
            const lo = r.seg * Math.min(0.92, r.age * 4);
            if (d < 0.001 || (d <= r.seg && d >= lo)) continue;
            const m = (d - (d > r.seg ? r.seg : lo)) / d;
            a.x += dx * m * 0.3;
            a.y += dy * m * 0.3;
            b.x -= dx * m * 0.7;
            b.y -= dy * m * 0.7;
          }
          // Satin bends in soft waves, it does not crumple
          for (let i = 2; i < r.pts.length; i++) {
            const a = r.pts[i - 2], b = r.pts[i];
            const dx = b.x - a.x, dy = b.y - a.y;
            const d = Math.hypot(dx, dy);
            const lo = r.seg * 1.72 * Math.min(1, r.age * 3);
            if (d < 0.001 || d >= lo) continue;
            const m = ((d - lo) / d) * 0.25;
            a.x += dx * m;
            a.y += dy * m;
            b.x -= dx * m;
            b.y -= dy * m;
          }
        }
      }
      for (const p of puffs) {
        p.age += dt;
        const k = Math.exp(-4 * dt);
        p.vx *= k;
        p.vy = p.vy * k - 14 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    };

    const fade = (age: number) => Math.max(0, Math.min(1, (10 - age) / 1.5));

    const draw = () => {
      g.clearRect(0, 0, W, H);
      for (const p of puffs) {
        const k = p.age / 1.1;
        if (k >= 1) continue;
        const r = p.r * (0.6 + k * 2);
        const c = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        c.addColorStop(0, `rgba(176,176,186,${0.3 * (1 - k)})`);
        c.addColorStop(1, "rgba(176,176,186,0)");
        g.fillStyle = c;
        g.fillRect(p.x - r, p.y - r, r * 2, r * 2);
      }
      for (const r of ribbons) {
        g.globalAlpha = fade(r.age);
        const N = (r.pts.length - 1) * 5;
        const at = (i: number) => r.pts[Math.max(0, Math.min(r.pts.length - 1, i))];
        // Smooth centre line through the points, with a gentle wave
        const mid = Array.from({ length: N + 1 }, (_, i) => {
          const j = Math.min(r.pts.length - 2, Math.floor(i / 5));
          const f = i / 5 - j, f2 = f * f, f3 = f2 * f;
          const a = at(j - 1), b = at(j), c = at(j + 1), d = at(j + 2);
          const cr = (k: "x" | "y") =>
            0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f3);
          return { x: cr("x"), y: cr("y") };
        });
        let lx = 0, ly = 0, rx = 0, ry = 0;
        for (let i = 0; i <= N; i++) {
          const a = mid[Math.max(0, i - 1)], b = mid[Math.min(N, i + 1)];
          const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const nx = -(b.y - a.y) / d, ny = (b.x - a.x) / d;
          const th = i * 0.13 + r.phase + r.age * 1.6;
          const wave = Math.sin(i * 0.2 + r.phase + r.age * 2.4) * r.width * 0.5 * Math.min(1, r.age * 2);
          const face = Math.cos(th); // the band turns over along its length
          const half = (r.width / 2) * (face >= 0 ? Math.max(0.16, face) : Math.min(-0.16, face));
          const x = mid[i].x + nx * wave, y = mid[i].y + ny * wave;
          const x1 = x + nx * half, y1 = y + ny * half, x2 = x - nx * half, y2 = y - ny * half;
          if (i) {
            const sheen = Math.pow(Math.abs(Math.cos(th - 0.7)), 10) * 0.55;
            g.fillStyle = g.strokeStyle = shade(r.color, Math.max(-0.25, Math.min(0.6, sheen + (face > 0 ? face * 0.05 : -0.18))));
            g.lineWidth = 0.7;
            g.beginPath();
            g.moveTo(lx, ly);
            g.lineTo(x1, y1);
            g.lineTo(x2, y2);
            g.lineTo(rx, ry);
            g.closePath();
            g.fill();
            g.stroke(); // hides the hairline between segments
          }
          lx = x1; ly = y1; rx = x2; ry = y2;
        }
      }
      for (const q of papers) {
        const c = Math.cos(q.flip);
        g.globalAlpha = fade(q.age);
        g.save();
        g.translate(q.x, q.y);
        if (q.kind === "bead") drawBead(g, q.w / 2, q.color);
        else {
          g.rotate(q.rot);
          if (q.kind === "star") {
            g.scale(1, 0.55 + 0.45 * Math.abs(c));
            drawStar(g, q.w / 2, q.color, q.rot);
          } else {
            g.transform(1, c * 0.18, 0, Math.abs(c) < 0.08 ? 0.08 : c, 0, 0);
            drawSheet(g, q, c);
          }
        }
        g.restore();
      }
      g.globalAlpha = 1;

      for (const side of [0, 1] as const) {
        const p = pose(side);
        const inK = Math.min(1, (t - enterAt) / ENTER);
        const back = 1 + 2.2 * Math.pow(inK - 1, 3) + 1.2 * Math.pow(inK - 1, 2); // overshoot, settle
        const outK = Math.max(0, Math.min(1, (t - leaveAt) / 0.5));
        const hide = (1 - back + outK * outK) * p.s * 1.7;
        if (outK >= 1) continue;
        const since = firedAt[side] < 0 ? -1 : t - firedAt[side];
        const recoil = since >= 0 ? Math.exp(-since * 9) * Math.cos(since * 26) * p.s * 0.17 : 0;
        const next = queue.find((q) => q.side === side);
        const tense = next ? Math.max(0, 1 - (next.at - t) / 0.3) : 0;
        g.save();
        g.translate(p.x + Math.sin(t * 95) * tense * 2.2, p.y);
        g.rotate(p.a + Math.sin(t * 80) * tense * 0.025);
        g.translate(0, hide + recoil);
        g.drawImage(art[side + (since >= 0 ? 2 : 0)], -p.s / 2, -p.s * 0.3, p.s, p.s * 1.4);
        if (since >= 0 && since < 0.09) {
          const r = p.s * 0.55;
          const f = g.createRadialGradient(0, 0, 0, 0, 0, r);
          f.addColorStop(0, `rgba(255,244,200,${0.95 * (1 - since / 0.09)})`);
          f.addColorStop(1, "rgba(255,190,80,0)");
          g.fillStyle = f;
          g.fillRect(-r, -r, r * 2, r * 2);
        }
        g.restore();
      }
    };

    const prune = <T extends { age: number }>(a: T[], gone: (v: T) => boolean) => {
      for (let i = a.length - 1; i >= 0; i--) if (gone(a[i])) a.splice(i, 1);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.12, (now - last) / 1000 || 0);
      last = now;
      t += dt;
      while (queue.length && queue[0].at <= t) {
        const q = queue.shift()!;
        const c = audio(false);
        if (c?.state === "running") {
          popperSound(c, q.side ? 1 : -1);
          if (!q.side) {
            hush = applause(c, 0.25);
            heard = true;
          }
        }
        else silent = true;
        burst(q.side, q.power);
        if (!queue.length) leaveAt = t + (silent && !again ? WAIT : 2.4);
      }
      for (let n = Math.ceil(dt / 0.02), i = 0; i < n; i++) step(dt / n); // slow devices keep real-time speed
      prune(papers, (p) => p.y > H + 30 || p.age > 10);
      prune(ribbons, (r) => r.age > 10 || r.pts.every((p) => p.y > H + 20));
      prune(puffs, (p) => p.age > 1.1);
      draw();
      if (!queue.length && t > leaveAt + 0.6 && !papers.length && !ribbons.length) return finish();
      raf = requestAnimationFrame(frame);
    };

    // The opening burst was silent: fire both again as soon as sound is allowed.
    const replay = () => {
      if (heard || again || !silent || queue.some((q) => !q.side)) return;
      again = true;
      silent = false;
      if (over) return setVisit((v) => v + 1); // the poppers have gone: bring them back
      let wait = 0.12;
      if (t > leaveAt) {
        // On their way out: slide in again first
        enterAt = t;
        firedAt.fill(-1);
        wait = ENTER + 0.2;
      }
      leaveAt = Infinity;
      queue.length = 0;
      queue.push({ side: 0, at: t + wait, power: 0.7 }, { side: 1, at: t + wait + GAP, power: 0.7 });
    };
    const events = ["mousedown", "touchend", "click", "keydown"] as const;
    const onGesture = () => {
      if (heard) return;
      unlockAudio();
      if (audio()?.state === "running") replay();
    };
    // The browser may also start the sound a moment late, by itself or after a tap
    let sound: AudioContext | null = null;
    const onSound = () => {
      if (sound?.state === "running") replay();
    };

    const start = () => {
      if (started || document.hidden) return;
      started = true;
      document.removeEventListener("visibilitychange", start);
      cv.style.display = "block";
      resize();
      const c = (sound = audio()); // starts straight away where the browser already allows sound
      c?.addEventListener("statechange", onSound);
      if (c) prepareCelebration(c);
      window.addEventListener("resize", resize);
      events.forEach((e) => document.addEventListener(e, onGesture, true));
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const finish = () => {
      over = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
      cv.style.display = "none";
      cv.width = cv.height = 0;
    };

    // Let the page paint first; a tab opened in the background waits until it is seen.
    const timer = window.setTimeout(start, 350);
    document.addEventListener("visibilitychange", start);
    // Safari keeps pages alive for the Back button: celebrate again on return.
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) setVisit((v) => v + 1);
    };
    window.addEventListener("pageshow", onShow);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", onShow);
      events.forEach((e) => document.removeEventListener(e, onGesture, true));
      sound?.removeEventListener("statechange", onSound);
      hush?.();
      finish();
    };
  }, [visit]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 9999, pointerEvents: "none", display: "none" }}
    />
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { buildSound } from "@/lib/sound";

// When each letter settles: the brick-drop animation starts 70ms apart and lands about 330ms in.
const land = (i: number) => i * 0.07 + 0.33;
// Shuffle: colours change at once, then each letter hops 35ms apart and lands about 120ms in.
const hop = (i: number) => i * 0.035 + 0.12;
import { Voxel } from "./Voxel";

/**
 * "Buildathon" built from solid 3D toy bricks.
 * Each letter is a hand-drawn block glyph (so every stroke is clean and the
 * same thickness), and every glyph pixel becomes one big brick with its own colour. Letters drop in one by one when the footer
 * scrolls into view; Shuffle recolours them.
 */
const GLYPHS: Record<string, string[]> = {
  B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  u: [".....", ".....", "#...#", "#...#", "#...#", "#..##", ".##.#"],
  i: ["#", ".", "#", "#", "#", "#", "#"],
  l: ["##.", ".#.", ".#.", ".#.", ".#.", ".#.", ".##"],
  d: ["....#", "....#", ".####", "#...#", "#...#", "#...#", ".####"],
  a: [".....", ".....", ".###.", "....#", ".####", "#...#", ".####"],
  t: [".#..", ".#..", "####", ".#..", ".#..", ".#..", "..##"],
  h: ["#....", "#....", "#.##.", "##..#", "#...#", "#...#", "#...#"],
  o: [".....", ".....", ".###.", "#...#", "#...#", "#...#", ".###."],
  n: [".....", ".....", "#.##.", "##..#", "#...#", "#...#", "#...#"],
};
const WORD = ["B", "u", "i", "l", "d", "a", "t", "h", "o", "n"];
const KEYS = ["R", "O", "Y", "G", "B", "P", "V", "b", "g", "o"];

function rand(n: number) {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Colour themes. Every Shuffle moves to the next theme (and a new random
 * layout inside it), so each click looks clearly different.
 */
type Theme = (li: number, x: number, y: number, r: number) => string;
const pick = (keys: string[], r: number) => keys[Math.floor(r * keys.length) % keys.length];
const THEMES: Theme[] = [
  // patchwork: every colour, mixed
  (_l, _x, _y, r) => pick(KEYS, r),
  // one solid colour per letter, rainbow order
  (l) => ["R", "O", "Y", "G", "b", "B", "V", "P", "R", "O"][l],
  // warm
  (_l, _x, _y, r) => pick(["R", "O", "o", "Y", "y", "P"], r),
  // cool
  (_l, _x, _y, r) => pick(["B", "b", "D", "V", "G", "g"], r),
  // horizontal rainbow stripes
  (_l, _x, y) => ["R", "O", "Y", "G", "B", "V", "P"][y % 7],
  // two tone: blue letters with yellow sparks
  (_l, _x, _y, r) => (r > 0.82 ? "Y" : r > 0.4 ? "B" : "D"),
  // sunset diagonal
  (l, x, y) => ["P", "R", "o", "O", "y", "Y"][Math.floor((l * 5 + x - y + 40) / 6) % 6],
];

/** Glyph to voxel sprite: each glyph pixel becomes one big brick. */
function letterSprite(glyph: string[], li: number, seed: number) {
  const theme = THEMES[(seed - 1) % THEMES.length];
  const rows: string[] = [];
  glyph.forEach((line, y) => {
    let row = "";
    line.split("").forEach((ch, x) => {
      row += ch === "." ? "." : theme(li, x, y, rand(li * 101 + y * 17 + x * 7 + seed * 31));
    });
    rows.push(row);
  });
  return rows;
}

function ShuffleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 3h5v5" />
      <path d="M4 20 21 3" />
      <path d="M21 16v5h-5" />
      <path d="m15 15 6 6" />
      <path d="M4 4l5 5" />
    </svg>
  );
}

export function PixelWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const [seed, setSeed] = useState(1);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
          // Only if the visitor has already allowed sound by clicking somewhere.
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches) buildSound(WORD.length, land, false);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`pixel-word${shown ? " in" : ""}`} ref={ref}>
      <div className="pixel-letters" role="img" aria-label="Buildathon">
        {WORD.map((ch, i) => {
          const g = GLYPHS[ch];
          return (
            <Voxel
              key={`${i}-${seed}`}
              sprite={letterSprite(g, i, seed)}
              className={`pixel-letter${seed > 1 ? " pop" : ""}`}
              style={{ "--n": i, "--w": g[0].length } as React.CSSProperties}
            />
          );
        })}
      </div>
      <button
        type="button"
        className="pixel-shuffle"
        data-silent
        onClick={() => {
          setSeed((s) => s + 1);
          // Start the clicks on the frame the new colours paint, so sound and bricks land together.
          requestAnimationFrame(() => requestAnimationFrame(() => buildSound(WORD.length, hop)));
        }}
        aria-label="Shuffle colours"
      >
        <ShuffleIcon />
        <span>Shuffle</span>
      </button>
    </div>
  );
}

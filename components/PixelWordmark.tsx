"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { buildSound } from "@/lib/sound";

import { Voxel } from "./Voxel";
import { BLOCK_LETTERS, BLOCK_LETTERS_SM } from "@/lib/blockWordmark";

// The word is laid left to right, one column of blocks at a time: BUILD seconds for the whole word on
// arrival, SHUFFLE seconds when rebuilding. A letter is finished when the sweep passes its last column.
const BUILD = 1.5;
const SHUFFLE = BUILD; // a shuffle replays the full build: same brick-by-brick lay, same clicks
const startCol = (letters: string[][]) => letters.map((_l, i) => letters.slice(0, i).reduce((n, l) => n + l[0].length, 0));
const LG_START = startCol(BLOCK_LETTERS);
const LG_TOTAL = BLOCK_LETTERS.reduce((n, l) => n + l[0].length, 0);
const SM_START = startCol(BLOCK_LETTERS_SM);
const SM_TOTAL = BLOCK_LETTERS_SM.reduce((n, l) => n + l[0].length, 0);
// Each click sounds as the sweep reaches a letter (its first blocks appear), so the sound runs with
// the writing instead of trailing it; the closing clack lands as the last column goes down.
const startsAt = (i: number, total: number) => (LG_START[i] / LG_TOTAL) * total;
const land = (i: number) => startsAt(i, BUILD);
const hop = (i: number) => startsAt(i, SHUFFLE);

/**
 * "Buildathon" as building-block art, in the same style as the hero's pixel sprites:
 * the real wordmark sampled to blocks, every block outlined, highlighted or shaded like
 * the coin, then drawn by Voxel. When the footer scrolls into view the word is laid left to
 * right, a column of blocks at a time; Shuffle relays it in a new, freshly generated colour scheme.
 */
const WORD = ["B", "u", "i", "l", "d", "a", "t", "h", "o", "n"];

/** A colour family: fill, outline, highlight, shade. */
type Family = [string, string, string, string];

// The first view: one colour per letter, rainbow order.
const RAINBOW: Family[] = [
  ["#e8322b", "#a3201a", "#ff7a6e", "#cf2b23"], // red
  ["#ff8a1f", "#b8560c", "#ffb768", "#f26a1b"], // orange
  ["#ffc72c", "#c07a00", "#fff1a6", "#ffb000"], // yellow
  ["#2fbf4a", "#1a7a2e", "#86e05a", "#26a640"], // green
  ["#79c3ff", "#2a6fbf", "#c9e8ff", "#5eb0f5"], // sky
  ["#2f8cff", "#163f99", "#86c2ff", "#1f6fe0"], // blue
  ["#5b4bdb", "#2f2590", "#958af2", "#4b3cc6"], // violet
  ["#ff6fa8", "#c22f6c", "#ffaed0", "#f0518f"], // pink
];

function hsl(h: number, s: number, l: number) {
  const k = (n: number) => (n + h / 30) % 12;
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number) => Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))));
  return `#${((f(0) << 16) | (f(8) << 8) | f(4)).toString(16).padStart(6, "0")}`;
}
/** A family from a hue: bright fill, deep outline, light highlight, slightly darker shade. */
function family(hue: number): Family {
  const h = ((hue % 360) + 360) % 360;
  return [hsl(h, 82, 58), hsl(h, 72, 32), hsl(h, 95, 78), hsl(h, 78, 49)];
}

function rand(n: number) {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Shuffle themes. Each picks a hue for a block (li letter, x and y the block in the word,
 * r1 a random number for the letter, r2 one for the block); base is a new random hue on
 * every Shuffle, so the colours never repeat. Hues are kept to a few steps so each
 * scheme stays tidy.
 */
type Theme = (base: number, li: number, x: number, y: number, r1: number, r2: number) => number;
const THEMES: Theme[] = [
  (b, l) => b + l * 36, // rainbow, one colour per letter
  (b, _l, _x, _y, r1) => b + Math.floor(r1 * 4) * 18, // analogous
  (b, l) => b + (l % 2) * 180, // two-tone, complementary
  (b, _l, _x, y) => b + Math.floor(y / 7) * 28, // horizontal bands
  (b, _l, x, y) => b + (Math.floor((x - y + 200) / 16) % 10) * 24, // diagonal sweep
  (b, _l, _x, _y, r1) => b + Math.floor(r1 * 6) * 60, // a different colour per letter
  (b) => b, // single colour
  (b, _l, _x, _y, _r1, r2) => b + Math.floor(r2 * 5) * 72, // patchwork
];

// Sprite characters, one per family and role (at most 15 families per scheme).
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const ROLES = "fohs";

/** Sprites for every letter, and the palette Voxel draws them with, for one shuffle. */
function scheme(letters: string[][], seed: number) {
  const fams: Family[] = [];
  const index = new Map<string, number>();
  const famIndex = (key: string, make: () => Family) => {
    if (!index.has(key)) {
      if (fams.length >= 15) return index.get([...index.keys()][fams.length % 15])!;
      index.set(key, fams.length);
      fams.push(make());
    }
    return index.get(key)!;
  };
  const theme = THEMES[(seed - 2) % THEMES.length];
  const base = Math.floor(rand(seed * 7.13) * 360);
  const rows = letters[0].length;
  let ox = 0;
  const sprites = letters.map((letter, li) => {
    const r1 = rand(li * 101 + seed * 31);
    const sprite = letter.map((line, y) =>
      [...line]
        .map((role, x) => {
          if (role === ".") return ".";
          let fi: number;
          if (seed === 1) fi = famIndex(`r${li % RAINBOW.length}`, () => RAINBOW[li % RAINBOW.length]);
          else {
            // Themes see the word at 42 rows on every screen size, so both sizes match.
            const k = 42 / rows;
            const hue = Math.round(theme(base, li, Math.round((ox + x) * k), Math.round(y * k), r1, rand((ox + x) * 17 + y * 7 + seed * 3)));
            fi = famIndex(`h${((hue % 360) + 360) % 360}`, () => family(hue));
          }
          return CHARS[fi * 4 + ROLES.indexOf(role)];
        })
        .join(""),
    );
    ox += letter[0].length;
    return sprite;
  });
  const palette: Record<string, string> = Object.fromEntries(fams.flatMap((f, fi) => f.map((c, ri) => [CHARS[fi * 4 + ri], c])));
  return { sprites, palette };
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
  const lg = useMemo(() => scheme(BLOCK_LETTERS, seed), [seed]);
  const sm = useMemo(() => scheme(BLOCK_LETTERS_SM, seed), [seed]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
          // Only if the visitor has already allowed sound by clicking somewhere.
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches) buildSound(WORD.length, land, BUILD, false);
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`pixel-word${shown ? " in" : ""}`} ref={ref}>
      {/* Two sizes of the same word: fine blocks on wide screens, chunkier ones on phones. */}
      {[
        { letters: BLOCK_LETTERS, cls: "pixel-letters pixel-letters-lg", s: lg, start: LG_START, total: LG_TOTAL },
        { letters: BLOCK_LETTERS_SM, cls: "pixel-letters pixel-letters-sm", s: sm, start: SM_START, total: SM_TOTAL },
      ].map(({ letters, cls, s, start, total }, gi) => (
        <div
          key={gi}
          className={cls}
          role={gi ? undefined : "img"}
          aria-label={gi ? undefined : "Buildathon"}
          aria-hidden={gi ? true : undefined}
          style={{ "--total": total, "--build": `${BUILD}s`, "--shuffle": `${SHUFFLE}s` } as React.CSSProperties}
        >
          {WORD.map((_ch, i) => (
            <Voxel
              key={`${i}-${seed}`}
              sprite={s.sprites[i]}
              palette={s.palette}
              className={`pixel-letter${seed > 1 ? " pop" : ""}`}
              style={{ "--n": i, "--w": letters[i][0].length, "--x0": start[i] } as React.CSSProperties}
            />
          ))}
        </div>
      ))}
      <button
        type="button"
        className="pixel-shuffle"
        data-silent
        onClick={() => {
          setSeed((s) => s + 1);
          // Start the clicks on the frame the new colours paint, so sound and bricks land together.
          requestAnimationFrame(() => requestAnimationFrame(() => buildSound(WORD.length, hop, SHUFFLE)));
        }}
        aria-label="Shuffle colours"
      >
        <ShuffleIcon />
        <span>Shuffle</span>
      </button>
    </div>
  );
}

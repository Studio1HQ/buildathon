/* eslint-disable @next/next/no-img-element */
import { CoreTeamId } from "./CoreTeamId";
import { NyhPostcard } from "../newyearhack/Postcard";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fragment } from "react";
import { Archivo, Galada } from "next/font/google";
import { Wordmark } from "@/components/Logo";
import { Icon } from "@/components/ui/compose-icons";
import { SITE_QR } from "@/lib/qr-site";
import { CENSUS_QR } from "@/lib/qr-census";
import { SUBMIT_QR } from "@/lib/qr-submit";
import { LUMA_QR } from "@/lib/qr-luma";
import { JUDGES_QR } from "@/lib/qr-judges";
import { leaderboard } from "@/lib/leaderboard";
import { ResultsCover, ResultsTeams, ResultsQr } from "./results/ResultsSet";
import { ResultsNotice, ResultsTop30 } from "./results/ResultsTop30";
import { RollupBanner } from "./banner/Banner";
import { CertParticipantBadge, CertParticipantContour, CertParticipantContourSharp, CertTop25, CertWinner, CertParticipantMosaic, CertParticipantBand } from "./certificate/Certificates";
import { Voxel, sprites, type Sprite } from "@/components/Voxel";
import { judges, site, sponsors, timeline } from "@/lib/content";

// Bengali calligraphy for the Swiss poster's handwritten "Kolkata".
const galada = Galada({ weight: "400", subsets: ["bengali", "latin"], display: "block" });
const archivoWide = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "block" });

/**
 * Social posters, 1080 x 1350 (4:5, Instagram and LinkedIn feed size).
 * Each renders at its exact pixel size and is exported to PNG in /assets/social
 * with a headless browser (see assets/README.md).
 *   /social?asset=register   Main Buildathon poster: register now
 *   /social?asset=sponsors   Call for sponsors
 *   /social?asset=partners   Call for community partners
 *   /social?asset=swiss      Swiss poster: memorial cut-out, fact columns, prize pool, register
 *   /social?asset=swiss-story  The same poster as a 9:16 story
 *   /social?asset=collage    Collage poster: patterned tiles, halftone memorial, facts (collage-story for 9:16)
 *   /social?asset=results-cover | results-teams | results-qr   Results carousel (app/social/results)
 *   /social?asset=cert-participant-badge | -contour | -contour-sharp | -mosaic | cert-top25 | cert-winner-1..3 | -band   Certificates, A4 landscape (app/social/certificate)
 *   /social?asset=results    Results are out: grainy blue contours, headline, link, leaderboard on a phone
 *   /social?asset=c1 … c6    Carousel: cover, about, why, perks, timeline, register
 */
export const metadata: Metadata = {
  title: "Social posters",
  robots: { index: false, follow: false },
};

type S = keyof typeof sprites;
const KEYS = "ROYGBPVbg";

function rnd(n: number) {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}

/** A cluster of toy bricks, densest in one corner. Fixed pattern per seed. */
function cluster(
  cols: number,
  rows: number,
  seed: number,
  corner: "tl" | "tr" | "bl" | "br",
  keys = KEYS,
) {
  const out: string[] = [];
  for (let y = 0; y < rows; y++) {
    let row = "";
    for (let x = 0; x < cols; x++) {
      const fx = corner === "tl" || corner === "bl" ? x / cols : 1 - x / cols;
      const fy = corner === "tl" || corner === "tr" ? y / rows : 1 - y / rows;
      const near = 1 - Math.min(1, Math.hypot(fx, fy) / 1.05);
      const r = rnd(seed * 97 + y * 31 + x * 7 + 1);
      row +=
        r < near * 0.95
          ? keys[Math.floor(rnd(seed + x * 13 + y * 5) * keys.length)]
          : ".";
    }
    out.push(row);
  }
  return out;
}

/** A full-width strip of toy bricks with a stepped skyline. Fixed pattern per seed. */
function strip(cols: number, rows: number, seed: number, keys = KEYS) {
  const heights = Array.from({ length: cols }, (_, x) => {
    const wave = Math.sin((x / cols) * Math.PI * 3 + seed) * 0.5 + 0.5;
    return Math.max(
      1,
      Math.round(1 + wave * (rows - 2) + rnd(seed * 7 + x) * 1.4),
    );
  });
  const out: string[] = [];
  for (let y = 0; y < rows; y++) {
    let row = "";
    for (let x = 0; x < cols; x++)
      row +=
        rows - y <= heights[x]
          ? keys[Math.floor(rnd(seed + x * 13 + y * 29) * keys.length)]
          : ".";
    out.push(row);
  }
  return out;
}

/** Block digits for the giant "2026". */
const DIGITS: Record<string, string[]> = {
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "0": [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  "6": ["..##.", ".#...", "#....", "####.", "#...#", "#...#", ".###."],
};
function blockWord(text: string, seed: number, keys = KEYS) {
  const rows: string[] = Array(7).fill("");
  [...text].forEach((ch, i) => {
    DIGITS[ch].forEach((line, y) => {
      rows[y] += [...line]
        .map((c, x) =>
          c === "#"
            ? keys[
                Math.floor(rnd(seed + i * 53 + y * 11 + x * 3) * keys.length)
              ]
            : ".",
        )
        .join("");
      if (i < text.length - 1) rows[y] += ".";
    });
  });
  return rows;
}

const Bricks = ({
  sprite,
  className,
}: {
  sprite: string[];
  className: string;
}) => (
  <div className={`so-bricks ${className}`} aria-hidden>
    <Voxel sprite={sprite} />
  </div>
);

/** Footer: Studio1 logo and a link chip. */
const Foot = ({
  link = site.url.replace(/^www\./, ""),
  right,
}: {
  link?: string;
  right?: ReactNode;
}) => (
  <div className="so-foot">
    <img src="/studio1-logo.svg" alt="Studio1" className="so-foot-logo" />
    <span className="so-chip">{link}</span>
    {right}
  </div>
);

const Tag = ({ children }: { children: ReactNode }) => (
  <span className="so-tag">{children}</span>
);

const Page = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div className={`so ${className}`}>
    <div className="so-grid" aria-hidden />
    {children}
  </div>
);

/** Carousel page number, top right. */
const Count = ({ n }: { n: number }) => (
  <span className="so-count">{String(n).padStart(2, "0")} / 06</span>
);

/* ---------- Single posters: pixel people, stickers and a QR slot ---------- */

/** Empty slot for a QR code, with corner marks. Paste the QR over it. */
const QrSlot = ({ label }: { label: string }) => (
  <div className="sp-qr">
    <div className="sp-qr-box" aria-label="QR code goes here">
      <i />
      <i />
      <i />
      <i />
    </div>
    <span>{label}</span>
  </div>
);

/* ---------- Call posters: black-and-white pixel portraits in a call grid ---------- */

type Hair = "short" | "long" | "bun" | "curly" | "bald" | "cap";
/** A 16 x 16 line-art pixel portrait: K = ink, W = white. */
function portrait(hair: Hair, darkShirt: boolean, shades = false) {
  const g: string[][] = Array.from({ length: 16 }, () => Array(16).fill("."));
  const inHead = (x: number, y: number) =>
    x >= 4 &&
    x <= 11 &&
    y >= 3 &&
    y <= 11 &&
    !((x === 4 || x === 11) && (y === 3 || y === 11));
  for (let y = 0; y < 16; y++)
    for (let x = 0; x < 16; x++) {
      if (!inHead(x, y)) continue;
      const edge =
        !inHead(x - 1, y) ||
        !inHead(x + 1, y) ||
        !inHead(x, y - 1) ||
        !inHead(x, y + 1);
      g[y][x] = edge ? "K" : "W";
    }
  const set = (x: number, y: number, c = "K") => (g[y][x] = c);
  // face
  if (shades) for (let x = 5; x <= 10; x++) set(x, 7);
  else (set(6, 7), set(9, 7));
  (set(7, 9), set(8, 9), set(6, 8, g[8][6]), set(9, 8, g[8][9]));
  // hair
  const fillRow = (y: number, a: number, b: number) => {
    for (let x = a; x <= b; x++) set(x, y);
  };
  if (hair === "short")
    (fillRow(2, 5, 10),
      fillRow(3, 4, 11),
      fillRow(4, 4, 11),
      set(4, 5),
      set(11, 5));
  if (hair === "long") {
    fillRow(2, 5, 10);
    fillRow(3, 4, 11);
    fillRow(4, 4, 11);
    for (let y = 4; y <= 12; y++)
      (set(3, y), set(12, y), set(4, y), set(11, y));
  }
  if (hair === "bun")
    (fillRow(0, 7, 8),
      fillRow(1, 6, 9),
      fillRow(2, 5, 10),
      fillRow(3, 4, 11),
      set(4, 4),
      set(11, 4));
  if (hair === "curly")
    (fillRow(1, 4, 11),
      fillRow(2, 3, 12),
      fillRow(3, 3, 12),
      fillRow(4, 3, 12),
      set(3, 5),
      set(12, 5),
      set(3, 6),
      set(12, 6),
      set(5, 0),
      set(8, 0),
      set(10, 0));
  if (hair === "cap") (fillRow(2, 5, 10), fillRow(3, 4, 13), fillRow(4, 4, 13));
  // neck and shoulders
  (set(7, 12), set(8, 12));
  for (let y = 13; y < 16; y++)
    for (let x = 2; x <= 13; x++) {
      const w = y === 13 ? x >= 4 && x <= 11 : true;
      if (!w) continue;
      const edge =
        y === 13 || x === 2 || x === 13 || (y === 14 && (x === 3 || x === 12));
      g[y][x] = darkShirt || edge ? "K" : "W";
    }
  return g.map((r) => r.join(""));
}

/** Flat pixel art (no 3D), crisp edges. */
const Pix = ({ rows }: { rows: string[] }) => (
  <svg
    viewBox={`0 0 ${rows[0].length} ${rows.length}`}
    shapeRendering="crispEdges"
    aria-hidden
  >
    {rows.flatMap((r, y) =>
      [...r].map((c, x) =>
        c === "." ? null : (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={1.02}
            height={1.02}
            fill={c === "K" ? "#0f0f0f" : "#fff"}
          />
        ),
      ),
    )}
  </svg>
);

const CROWD = [
  portrait("short", false, true),
  portrait("bun", false),
  portrait("short", true),
  portrait("long", false),
  portrait("curly", true),
  portrait("long", false),
  portrait("bald", false, true),
  portrait("cap", true),
  portrait("long", true),
  portrait("short", false),
  portrait("bun", true),
  portrait("curly", false),
];

const TILE = 190;

/** The call-poster template: grid, big word with two stickers, then centred details and a QR slot. */
function CallPoster({
  tiles,
  word,
  tone,
  s1,
  s2,
  title,
  sub,
  meta,
  qr,
}: {
  tiles: ReactNode[];
  word: string;
  tone: "blue" | "orange";
  s1: string;
  s2: string;
  title: string;
  sub: string;
  meta: [string, string];
  qr: string;
}) {
  // Size the word to fit the poster, and centre it on the line between the first two rows.
  const size = Math.min(176, Math.floor(900 / (word.length * 0.7)));
  const wordStyle = { fontSize: size, top: TILE + 3 - size * 0.52 } as const;
  return (
    <div className={`so cp cp-${tone}`}>
      <div className="cp-glow" aria-hidden />
      <div className="cp-call">
        <div className="cp-grid">
          {tiles.map((t, i) => (
            <div key={i} className="cp-tile">
              {t}
            </div>
          ))}
        </div>
        <span
          className="cp-sticker cp-s1"
          style={{ top: TILE + 3 - size * 0.52 - 58 }}
        >
          {s1}
        </span>
        <span className="cp-word cp-word-back" style={wordStyle} aria-hidden>
          {word}
        </span>
        <span className="cp-word" style={wordStyle}>
          {word}
        </span>
        <span
          className="cp-sticker cp-s2"
          style={{ top: TILE + 3 + size * 0.48 + 4 }}
        >
          {s2}
        </span>
      </div>
      <p className="cp-title">{title}</p>
      <p className="cp-sub">- {sub} -</p>
      <img src="/studio1-logo.svg" alt="Studio1" className="cp-logo" />
      <p className="cp-meta">
        <b>{meta[0]}</b>
        <i aria-hidden />
        <b>{meta[1]}</b>
      </p>
      <QrSlot label={qr} />
    </div>
  );
}

/** Luma event cover, 1080 x 1080: the Buildathon wordmark and the illustration, centred. */
function LumaCover() {
  return (
    <div className="so lu">
      <Wordmark size="hero" />
      <img src="/social/luma-art.png" alt="" className="lu-art" />
    </div>
  );
}

/** Second Luma cover, 1080 x 1080: "Partner with Studio1", a Buildathon pill, the group illustration. */
function LumaPeople({ title }: { title?: ReactNode }) {
  return (
    <div className="so lp">
      <img src="/social/luma-people.png" alt="" className="lp-art" />
      <h1 className="lp-title">
        {title ?? (
          <>
            Partner wit<span className="px-letter">h</span> Studio1
          </>
        )}
      </h1>
      <span className="lp-pill">
        <Wordmark size="small" />
      </span>
    </div>
  );
}

/** The site QR code as pixel tiles: ink modules with a small bevel, blue finder corners, transparent background. */
function BlockQr({
  rows,
  accent = "#1f5fd6",
  light = "#4f8fff",
}: {
  rows: string[];
  accent?: string;
  light?: string;
}) {
  const n = rows.length;
  const finder = (x: number, y: number) =>
    (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  const corners: [number, number][] = [
    [0, 0],
    [n - 7, 0],
    [0, n - 7],
  ];
  return (
    <svg
      viewBox={`0 0 ${n} ${n}`}
      className="so-qr"
      shapeRendering="crispEdges"
      aria-label="QR code for the Buildathon website"
    >
      {rows.flatMap((r, y) =>
        [...r].map((c, x) =>
          c === "1" && !finder(x, y) ? (
            <g key={`${x}-${y}`}>
              <rect x={x} y={y} width={1.02} height={1.02} fill="#18181c" />
              <rect x={x} y={y} width={1.02} height={0.16} fill="#3d3d45" />
              <rect x={x} y={y + 0.84} width={1.02} height={0.18} fill="#000" />
            </g>
          ) : null,
        ),
      )}
      {corners.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <rect x={cx} y={cy} width={7} height={7} fill={accent} />
          <rect x={cx} y={cy} width={7} height={0.3} fill={light} />
          <rect x={cx + 1} y={cy + 1} width={5} height={5} fill="#fafafa" />
          <rect x={cx + 2} y={cy + 2} width={3} height={3} fill="#18181c" />
          <rect x={cx + 2} y={cy + 2} width={3} height={0.3} fill="#3d3d45" />
        </g>
      ))}
    </svg>
  );
}

/** One website icon as a corner accent. */
const Accent = ({
  sprite,
  className,
}: {
  sprite: string[];
  className: string;
}) => (
  <div className={`so-accent ${className}`} aria-hidden>
    <Voxel sprite={sprite} />
  </div>
);

/** A QR drawn as a soft pixel mosaic: each module a slightly different shade, frame and data in two colour families. */
const MOSAIC = {
  green: ["#3f9a2a", "#4caf2f", "#56a83a", "#5aa13c", "#6f8f34", "#44932c"],
  pink: ["#c24f74", "#c95e80", "#cf6a8a", "#b9476b", "#c65a7e", "#d0708f"],
  blue: ["#1f5fd6", "#2a6fe0", "#3478e6", "#1d56c2", "#2f68d8", "#4a62d0"],
  orange: ["#d9581a", "#e0601a", "#e76d24", "#cf4f15", "#e2652a", "#d86a2e"],
  light: ["#efece3", "#ece8de", "#f1eee6", "#e9e5da", "#eeebe2"],
};
function MosaicQr({
  rows,
  frame,
  data,
}: {
  rows: string[];
  frame: keyof typeof MOSAIC;
  data: keyof typeof MOSAIC;
}) {
  const n = rows.length;
  const finderZone = (x: number, y: number) =>
    (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  const pick = (list: string[], x: number, y: number) =>
    list[Math.floor(rnd(x * 41 + y * 23 + 7) * list.length)];
  return (
    <svg
      viewBox={`-1 -1 ${n + 2} ${n + 2}`}
      className="mq"
      shapeRendering="crispEdges"
      aria-label="QR code to apply"
    >
      {rows.flatMap((r, y) =>
        [...r].map((c, x) => {
          const dark = c === "1";
          const zone =
            finderZone(x, y) ||
            x === 0 ||
            y === 0 ||
            x === n - 1 ||
            y === n - 1;
          const fill = dark
            ? pick(MOSAIC[zone ? frame : data], x, y)
            : pick(MOSAIC.light, x, y);
          return (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1.02}
              height={1.02}
              fill={fill}
            />
          );
        }),
      )}
    </svg>
  );
}

/** Large blurred pixel blocks in a corner, like light through coloured glass. */
const GLOW_BLUE = ["#1f5fd6", "#2f8cff", "#79c3ff", "#5b4bdb"];
const GLOW_WARM = ["#f26a1b", "#ff8a1f", "#ffc72c", "#ff6fa8"];
function PixelGlow({
  corner,
  colours,
}: {
  corner: "tl" | "tr";
  colours: string[];
}) {
  const cells: ReactNode[] = [];
  for (let y = 0; y < 5; y++)
    for (let x = 0; x < 5; x++) {
      const fx = corner === "tl" ? x : 4 - x;
      if (
        fx + y > 5 ||
        rnd(x * 7 + y * 13 + (corner === "tl" ? 1 : 9)) < 0.18 + (fx + y) * 0.08
      )
        continue;
      cells.push(
        <i
          key={`${x}-${y}`}
          style={{
            left: x * 96,
            top: y * 96,
            background:
              colours[Math.floor(rnd(x * 3 + y * 5 + 2) * colours.length)],
          }}
        />,
      );
    }
  return (
    <div className={`so-glow so-glow-${corner}`} aria-hidden>
      {cells}
    </div>
  );
}

/** 5 x 7 block capitals for the giant poster words, built from 3D bricks. */
const CAPS: Record<string, string[]> = {
  C: [".####", "#....", "#....", "#....", "#....", "#....", ".####"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
  U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  N: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"],
  I: ["###", ".#.", ".#.", ".#.", ".#.", ".#.", "###"],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
  P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
};
/** One line of block capitals as a voxel sprite; letters alternate between two palette keys. */
function blockLine(text: string, k1: string, k2: string, offset: number) {
  const rows = Array(7).fill("");
  [...text].forEach((ch, i) => {
    const key = (i + offset) % 2 === 0 ? k1 : k2;
    // Thicken vertical strokes: a cell is filled if it or its left neighbour is.
    CAPS[ch].forEach((r, y) => {
      const bold = [...(r + ".")]
        .map((c, x) => (c === "#" || r[x - 1] === "#" ? key : "."))
        .join("");
      rows[y] += bold + (i < text.length - 1 ? "." : "");
    });
  });
  return rows;
}

/** Instagram call poster in the "Call for volunteers" style: top bar, call block, copy, tilted tags, giant 3D word, QR card. */
function IgCall({
  word,
  giant,
  lines,
  tags,
  c1,
  c2,
  k1,
  k2,
  apply,
  fit,
}: {
  word: string;
  giant: [string, string];
  lines: ReactNode[];
  tags: [string, string];
  c1: string;
  c2: string;
  k1: string;
  k2: string;
  apply: string;
  /** Per-line font size and baseline, measured so each line spans the poster without stretching. */
  fit: [{ size: number; y: number }, { size: number; y: number }];
}) {
  const letters = (text: string, offset: number) =>
    [...text].map((ch, i) => (
      <span key={i} style={{ color: (i + offset) % 2 === 0 ? c1 : c2 }}>
        {ch}
      </span>
    ));
  return (
    <div
      className={`so ig3 ig3-${giant[0] === "Spon" ? "sponsors" : "partners"}`}
      style={{ ["--c1" as string]: c1, ["--c2" as string]: c2 }}
    >
      <span className="lp-pill ig3-pill">
        <Wordmark size="small" />
      </span>
      <div className="ig3-head">
        <p className="ig3-call">Call for</p>
        <p className="ig3-word">{word}</p>
        {lines.map((l, i) => (
          <p key={i} className="ig3-copy">
            {l}
          </p>
        ))}
        <p className="ig3-apply-line">
          Apply at <b>{apply}</b>
        </p>
      </div>
      <span className="ig3-tag ig3-tag-1">{tags[0]}</span>
      <span className="ig3-tag ig3-tag-2">{tags[1]}</span>
      <svg className="ig3-giant" viewBox="0 0 1080 780" aria-hidden>
        <defs>
          {[c1, c2].map((c, i) => (
            <pattern
              key={c}
              id={`px-${i}-${word.length}`}
              width="26"
              height="26"
              patternUnits="userSpaceOnUse"
            >
              <rect width="26" height="26" fill={c} />
              <rect
                x="1.5"
                y="1.5"
                width="23"
                height="23"
                fill={c}
                stroke="#fff"
                strokeOpacity="0.28"
                strokeWidth="1.5"
              />
              <rect
                x="1.5"
                y="18"
                width="23"
                height="6.5"
                fill="#000"
                opacity="0.14"
              />
              <rect
                x="4"
                y="4"
                width="9"
                height="3"
                fill="#fff"
                opacity="0.32"
              />
            </pattern>
          ))}
        </defs>
        {[giant[0], giant[1]].map((line, li) => {
          const { size, y } = fit[li];
          const text = (fill: (i: number) => string, dx: number) => (
            <text
              x={20 + dx}
              y={y + dx}
              style={{ fontSize: size }}
              className="ig3-gtext"
            >
              {[...line].map((ch, i) => (
                <tspan key={i} fill={fill(i)}>
                  {ch}
                </tspan>
              ))}
            </text>
          );
          return (
            <g key={li}>
              {[30, 24, 18, 12, 6].map((d) => (
                <g key={d}>{text(() => "#1c1c1f", d)}</g>
              ))}
              {text((i) => `url(#px-${(i + li) % 2}-${word.length})`, 0)}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** A plain black-and-white QR code with a quiet zone. */
/** Styled QR: rounded finder eyes and softly rounded modules, one colour, no tile. Stays scannable (error correction M). */
function StyledQr({ rows, className, color = "#1f4fd8", label = "QR code" }: { rows: string[]; className?: string; color?: string; label?: string }) {
  const n = rows.length;
  const inEye = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  const eyes = [[0, 0], [n - 7, 0], [0, n - 7]];
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className={className} aria-label={label}>
      {rows.flatMap((r, y) =>
        [...r].map((c, x) =>
          c === "1" && !inEye(x, y) ? <rect key={`${x}-${y}`} x={x + 0.06} y={y + 0.06} width={0.88} height={0.88} rx={0.3} fill={color} /> : null,
        ),
      )}
      {eyes.map(([ex, ey]) => (
        <g key={`${ex}-${ey}`}>
          <rect x={ex + 0.5} y={ey + 0.5} width={6} height={6} rx={1.1} fill="none" stroke={color} strokeWidth={1} />
          <rect x={ex + 2} y={ey + 2} width={3} height={3} rx={0.75} fill={color} />
        </g>
      ))}
    </svg>
  );
}

function PlainQr({
  rows,
  className,
  light = false,
  bare = false,
  color,
}: {
  rows: string[];
  className?: string;
  light?: boolean;
  bare?: boolean;
  color?: string;
}) {
  const n = rows.length;
  return (
    <svg
      viewBox={`-2 -2 ${n + 4} ${n + 4}`}
      className={className}
      shapeRendering="crispEdges"
      aria-label="QR code to register"
    >
      {!light && !bare && (
        <rect x={-2} y={-2} width={n + 4} height={n + 4} fill="#fff" />
      )}
      {rows.flatMap((r, y) =>
        [...r].map((c, x) =>
          c === "1" ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1.02}
              height={1.02}
              fill={color ?? (light ? "#fff" : "#000")}
            />
          ) : null,
        ),
      )}
    </svg>
  );
}

/** Kolkata announcement, black and white: glassy Buildathon pill, Bengali greeting, one line, register link, the memorial. */
function IgKolkata({ blue = false }: { blue?: boolean }) {
  return (
    <div className={`so igbw${blue ? " igbw-blue" : ""}`}>
      <div className="so-grid" aria-hidden />
      <img
        src="/social/kolkata-memorial-bw.png"
        alt="Victoria Memorial, Kolkata"
        className="igbw-photo"
      />
      <span className={blue ? "lh-pill igbw-bpill" : "igbw-pill"}>
        <Wordmark size="small" />
      </span>
      <span className="igbw-credit">
        <b className="igbw-year">2026</b>
        <em className="igbw-ed">EDITION</em>
      </span>
      <div className="igbw-head">
        <p className="igbw-bn" lang="bn">
          নমস্কার,
          <br />
          কলকাতা
        </p>
        <p className="igbw-line">Buildathon is coming home.</p>
        <p className="igbw-link">
          Register at <b>buildathon.studio1hq.com</b>
        </p>
      </div>
    </div>
  );
}

/** Problem statements are live: the Meet-our layout (contour lines on blue) with the Victoria Memorial photo. */
const PS_BOXES: [number, number, number, number][] = [
  [60, 50, 560, 120], [850, 50, 180, 120], [60, 235, 960, 300], [60, 560, 960, 250], [0, 820, 1080, 530],
];
function IgProblemsLive() {
  return (
    <div className="so ms igps">
      <svg className="ms-contour" viewBox="0 0 1080 1350" aria-hidden>
        <defs>
          <filter id="ps-soft">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <mask id="ps-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1350">
            <rect width="1080" height="1350" fill="#fff" />
            <g fill="#4a4a4a" filter="url(#ps-soft)">
              {PS_BOXES.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={18} />)}
            </g>
          </mask>
        </defs>
        <g mask="url(#ps-gaps)">
          <image href="/social/topo.svg" x="0" y="0" width="1080" height="1350" />
        </g>
      </svg>
      <span className="lh-pill ms-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <p className="ms-meet">
        Now live <i aria-hidden />
      </p>
      <h1 className="ms-tier" style={{ fontSize: 100, whiteSpace: "nowrap" }}>
        Problem Statements
      </h1>
      <img src="/social/victoria-building.png" alt="Victoria Memorial, Kolkata" className="igps-building" />
      <p className="ms-line igps-sub">
        Real-world challenges rooted in <b>Kolkata and Bengal</b>.
      </p>
      <div className="ms-foot">
        <span>
          Explore the <b>problem statements</b>
          <br />
          buildathon.studio1hq.com/problem-statements
        </span>
        <div className="ms-qr">
          <span>Scan to register</span>
          <PlainQr rows={SITE_QR} className="ms-qr-code" light />
        </div>
      </div>
    </div>
  );
}

/** Flat Victoria Memorial (wide front view: four corner towers, central dome, arched pavilion, colonnade). Drawn in photo coordinates. */
function FlatMemorial() {
  const L = "#d6e4ff", M = "#aac4ff", D = "#7399ef", X = "#2c4dbb";
  const cols = (x0: number, x1: number, y: number, h: number, n: number, w: number, c = D) =>
    Array.from({ length: n }, (_, i) => <rect key={`c${x0}-${y}-${i}`} x={x0 + ((x1 - x0 - w) * i) / (n - 1)} y={y} width={w} height={h} fill={c} />);
  const wins = (x0: number, x1: number, y: number, n: number, w = 5, h = 9) =>
    Array.from({ length: n }, (_, i) => <rect key={`w${x0}-${y}-${i}`} x={x0 + ((x1 - x0 - w) * i) / (n - 1)} y={y} width={w} height={h} rx={w / 2} fill={D} />);
  const dome = (x0: number, x1: number, base: number, h: number, c = L) => {
    const cx = (x0 + x1) / 2;
    return <path d={`M${x0} ${base} Q${x0} ${base - h} ${cx} ${base - h - 2} Q${x1} ${base - h} ${x1} ${base} Z`} fill={c} />;
  };
  const finial = (cx: number, top: number, h = 10) => (
    <g>
      <rect x={cx - 1.2} y={top} width={2.4} height={h} fill={M} />
      <circle cx={cx} cy={top} r={2} fill={L} />
    </g>
  );
  /** A corner tower: body, two stages, cupola dome. */
  const tower = (x0: number, x1: number, base: number, top: number, tall = false) => {
    const w = x1 - x0, s1 = top + (base - top) * (tall ? 0.42 : 0.5), s2 = top + (base - top) * (tall ? 0.2 : 0.22);
    return (
      <g key={`t${x0}`}>
        <rect x={x0} y={s1} width={w} height={base - s1} fill={L} />
        <rect x={x0 - 2} y={s1 - 3} width={w + 4} height={4} fill={M} />
        {wins(x0 + w * 0.3, x1 - w * 0.3, s1 + 18, 2, 6, 12)}
        <rect x={x0 + w * 0.12} y={s2} width={w * 0.76} height={s1 - s2} fill={M} />
        {cols(x0 + w * 0.16, x1 - w * 0.16 - 0.1, s2 + 4, s1 - s2 - 6, 4, w * 0.08, D)}
        <rect x={x0 + w * 0.22} y={top + 8} width={w * 0.56} height={s2 - top - 6} fill={L} />
        {cols(x0 + w * 0.27, x1 - w * 0.27, top + 12, s2 - top - 14, 3, w * 0.07, M)}
        {dome(x0 + w * 0.2, x1 - w * 0.2, top + 9, (x1 - x0) * 0.32)}
        {finial((x0 + x1) / 2, top + 9 - (x1 - x0) * 0.32 - 10)}
      </g>
    );
  };
  return (
    <svg viewBox="30 360 685 320" className="igfl-mem" aria-hidden preserveAspectRatio="xMidYMax meet">
      {/* main facade */}
      <rect x="95" y="556" width="560" height="110" fill={M} />
      <rect x="92" y="551" width="566" height="7" fill={L} />
      {wins(120, 160, 590, 3)}{wins(262, 290, 590, 2)}{wins(380, 465, 590, 5)}{wins(575, 635, 600, 1)}
      {wins(262, 290, 625, 2)}{wins(380, 465, 625, 5)}
      {/* central block, drum, dome, lantern, angel */}
      <rect x="292" y="528" width="178" height="138" fill={L} />
      <rect x="288" y="523" width="186" height="7" fill={M} />
      {wins(310, 450, 560, 6, 6, 12)}{wins(310, 450, 610, 6, 6, 12)}
      <rect x="306" y="466" width="118" height="58" fill={M} />
      {cols(310, 420, 472, 48, 9, 5, D)}
      <rect x="302" y="461" width="126" height="7" fill={L} />
      {dome(310, 420, 463, 44)}
      {[448, 436].map((y) => <path key={y} d={`M${318 + (448 - y) * 0.6} ${y} Q365 ${y - 6} ${412 - (448 - y) * 0.6} ${y}`} stroke={M} strokeWidth="2" fill="none" />)}
      <rect x="357" y="398" width="16" height="20" fill={M} />
      {dome(355, 375, 399, 8)}
      <path d="M365 389 l-1 -10 l-6 -6 l5 2 l2 -4 l2 4 l5 -2 l-6 6 z" fill={X} />
      {/* left pavilion with the great arch */}
      <rect x="165" y="530" width="88" height="136" fill={L} />
      <rect x="161" y="524" width="96" height="7" fill={M} />
      <path d="M163 524 L209 506 L255 524 Z" fill={L} />
      <path d="M187 666 V580 A22 22 0 0 1 231 580 V666 Z" fill={X} />
      <path d="M187 580 A22 22 0 0 1 231 580" stroke={M} strokeWidth="4" fill="none" />
      {finial(209, 496)}
      {/* small domes on the roofline */}
      {[[262, 282], [440, 460], [180, 192], [226, 238]].map(([a, b]) => <g key={a}>{dome(a, b, 528, (b - a) * 0.6)}{finial((a + b) / 2, 528 - (b - a) * 0.6 - 9, 8)}</g>)}
      {/* colonnade on the right */}
      <rect x="568" y="592" width="74" height="74" fill={L} />
      <rect x="566" y="586" width="78" height="7" fill={M} />
      {cols(572, 638, 598, 64, 7, 4, D)}
      {/* towers: far left, front right (tallest), far right */}
      {tower(40, 110, 666, 482)}
      {tower(470, 570, 666, 386, true)}
      {tower(638, 708, 666, 478)}
      {/* hedge line */}
      <rect x="30" y="664" width="685" height="16" fill={X} />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${70 + i * 25} 664 q4 -14 8 0 z`} fill={X} />)}
    </svg>
  );
}

/** Problem statements are live, flat poster: logo, centred headline, wavy pattern, flat memorial. */
function IgProblemsFlat() {
  return (
    <div className="so igfl">
      <svg className="igfl-waves" aria-hidden>
        <defs>
          <pattern id="igfl-w" width="60" height="22" patternUnits="userSpaceOnUse">
            <path d="M0 11 Q15 2 30 11 T60 11" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#igfl-w)" />
      </svg>
      <img src="/brand-kit/buildathon-icon.svg" alt="" className="igfl-icon" />
      <div className="igfl-head">
        <p className="igfl-kicker">Buildathon 2026 · Kolkata</p>
        <h1 className="igfl-title">
          Problem statements
          <br />
          are live
        </h1>
        <p className="igfl-link">buildathon.studio1hq.com/problem-statements</p>
      </div>
      <FlatMemorial />
    </div>
  );
}

/** Call poster (grid design): logo, black call line, apply link, headline, body, three perk cards, Studio1 footer. */
function SpCall({
  call,
  apply,
  title,
  body,
  cards,
  flip = false,
}: {
  call: string;
  apply: string;
  title: ReactNode;
  body: string;
  cards: { icon: S; title: string; text: string }[];
  flip?: boolean;
}) {
  return (
    <Page className="sp2">
      <Bricks
        sprite={cluster(12, 9, flip ? 81 : 82, "tl")}
        className={`so-tl${flip ? " so-blur" : ""}`}
      />
      <Bricks
        sprite={cluster(10, 8, flip ? 83 : 84, "tr")}
        className={`so-tr${flip ? "" : " so-blur"}`}
      />
      <Bricks sprite={cluster(10, 7, 85, "br")} className="so-br-sm" />
      <div className="sp2-top">
        <Wordmark size="small" />
      </div>
      <p className="sp2-call">{call}</p>
      <p className="sp2-apply">
        Apply at <b>{apply}</b>
      </p>
      <h1 className="sp2-title">{title}</h1>
      <p className="sp2-body">{body}</p>
      <ul className="sp2-cards">
        {cards.map((c) => (
          <li key={c.title}>
            <Voxel sprite={sprites[c.icon]} className="sp2-ico" />
            <b>{c.title}</b>
            <span>{c.text}</span>
          </li>
        ))}
      </ul>
      <Foot link="studio1hq.com" />
    </Page>
  );
}

/** Luma cover, 1080 x 1080: the hand illustration at the bottom, its grainy blue extended up for the title. */
function LumaJudges() {
  return (
    <div className="so lh">
      <img src="/social/judges-hand.png" alt="" className="lh-art" />
      <div className="lh-grain" aria-hidden />
      <h1 className="lh-title">
        Call for Ju<span className="px-letter">d</span>ges
      </h1>
      <span className="lh-pill">
        <Wordmark size="small" />
      </span>
    </div>
  );
}

/** Google Form header, 1600 x 400: the judges cover laid out wide. */
function FormJudges() {
  return (
    <div className="so lh lhf">
      <img src="/social/judges-hand.png" alt="" className="lhf-art" />
      <h1 className="lh-title lhf-title">
        Call for Ju<span className="px-letter">d</span>ges
      </h1>
      <span className="lh-pill lhf-pill">
        <Wordmark size="small" />
      </span>
    </div>
  );
}

/** Card banner for the Studio1 hackathons page, 1280 x 800: grainy blue, white lockup, the memorial. */
function WebCard() {
  return (
    <div className="so wc">
      <img
        src="/social/kolkata-memorial-bw-center.png"
        alt=""
        className="wc-photo"
      />
      <div className="wc-copy">
        <span className="wc-edition">
          <b>2026</b>
          <em>EDITION</em>
        </span>
        <Wordmark size="hero" />
      </div>
    </div>
  );
}

/** Sponsor announcements, 1080 x 1350, on the grainy blue: tier, logo card, welcome line. */
const MEET: Record<
  string,
  { tier: string; name: string; logo?: string; size: number; line: string }
> = {
  geniffy: {
    tier: "Elite Sponsor",
    name: "Geniffy",
    logo: "/sponsors/geniffy.webp",
    size: 120,
    line: "our Elite Sponsor. Every Buildathon project runs on Geniffy memory.",
  },
  taku: {
    tier: "Partner",
    name: "Taku",
    logo: "/sponsors/taku.svg",
    size: 120,
    line: "as a partner of Buildathon 2026.",
  },
  "react-kolkata": {
    tier: "Community Partner",
    name: "React Kolkata",
    logo: "/sponsors/reactkolkata.webp",
    size: 170,
    line: "as our community partner.",
  },
  caltech: {
    tier: "Community Partner",
    name: "CalTech Circle",
    logo: "/sponsors/caltech-circle-logo.webp",
    size: 250,
    line: "as our community partner.",
  },
  "gdg-fiem": {
    tier: "Community Partner",
    name: "GDG On Campus FIEM",
    logo: "/sponsors/gdg-on-campus-fiem.webp",
    size: 250,
    line: "as our community partner.",
  },
  nexbuildon: {
    tier: "Community Partner",
    name: "NexBuildOn Community",
    logo: "/sponsors/nexbuildon-community.webp",
    size: 250,
    line: "as our community partner.",
  },
  "fiem-acm": {
    tier: "Community Partner",
    name: "FIEM ACM Student Chapter",
    logo: "/sponsors/fiem-acm-student-chapter.webp",
    size: 230,
    line: "as our community partner.",
  },
  "gdg-gcelt": {
    tier: "Community Partner",
    name: "GDG On Campus GCELT",
    logo: "/sponsors/gdg-on-campus-gcelt.webp",
    size: 200,
    line: "as our community partner.",
  },
  "gdg-rcciit": {
    tier: "Community Partner",
    name: "GDG On Campus RCCIIT",
    logo: "/sponsors/gdg-on-campus-rcciit.webp",
    size: 110,
    line: "as our community partner.",
  },
  titanium: {
    tier: "Community Partner",
    name: "Titanium Robotics Community",
    logo: "/sponsors/titanium-robotics-community.webp",
    size: 230,
    line: "as our community partner.",
  },
  c0de: {
    tier: "Community Partner",
    name: "C0DE",
    logo: "/sponsors/c0de.webp",
    size: 120,
    line: "as our community partner.",
  },
  "coding-club-jisce": {
    tier: "Community Partner",
    name: "Coding Club JISCE",
    logo: "/sponsors/coding-club-jisce.webp",
    size: 270,
    line: "as our community partner.",
  },
  iei: {
    tier: "Community Partner",
    name: "IEI Students' Chapter CSE",
    logo: "/sponsors/iei-students-chapter-cse.webp",
    size: 220,
    line: "as our community partner.",
  },
  "hackerrank-aec": {
    tier: "Community Partner",
    name: "HackerRank Campus Crew AEC",
    logo: "/sponsors/hackerrank-campus-crew-aec.webp",
    size: 250,
    line: "as our community partner.",
  },
  "gdg-msit": {
    tier: "Community Partner",
    name: "GDG on Campus MSIT",
    logo: "/sponsors/gdg-on-campus-msit.webp",
    size: 110,
    line: "as our community partner.",
  },
  "gdg-tiu": {
    tier: "Community Partner",
    name: "GDG on Campus TIU",
    logo: "/sponsors/gdg-on-campus-tiu.webp",
    size: 220,
    line: "as our community partner.",
  },
  "code-bird": {
    tier: "Community Partner",
    name: "The Code Bird",
    logo: "/sponsors/the-code-bird.webp",
    size: 260,
    line: "as our community partner.",
  },
  "iei-ece": {
    tier: "Community Partner",
    name: "IEI Students' Chapter ECE",
    logo: "/sponsors/iei-students-chapter-ece.webp",
    size: 250,
    line: "as our community partner.",
  },
  rcctechz: {
    tier: "Community Partner",
    name: "RCCTechZ RCCIIT",
    logo: "/sponsors/rcctechz-rcciit.webp",
    size: 250,
    line: "as our community partner.",
  },
  bytemonk: {
    tier: "Community Partner",
    name: "ByteMonk GCECT",
    logo: "/sponsors/bytemonk-gcect.webp",
    size: 270,
    line: "as our community partner.",
  },
  hacktropica: {
    tier: "Community Partner",
    name: "HackTropica",
    logo: "/sponsors/hacktropica.webp",
    size: 130,
    line: "as our community partner.",
  },
  "ieee-aot": {
    tier: "Community Partner",
    name: "IEEE SB AOT",
    logo: "/sponsors/ieee-sb-aot.webp",
    size: 170,
    line: "as our community partner.",
  },
  "gdg-kgec": {
    tier: "Community Partner",
    name: "GDG on Campus KGEC",
    logo: "/sponsors/gdg-on-campus-kgec.webp",
    size: 110,
    line: "as our community partner.",
  },
  innovatex: {
    tier: "Community Partner",
    name: "InnovateX Engineers Community",
    logo: "/sponsors/innovatex-engineers-community.webp",
    size: 200,
    line: "as our community partner.",
  },
  "gdg-iem": {
    tier: "Community Partner",
    name: "GDG on Campus IEM",
    logo: "/sponsors/gdg-on-campus-iem.webp",
    size: 130,
    line: "as our community partner.",
  },
  commitx: {
    tier: "Community Partner",
    name: "CommitX",
    logo: "/sponsors/commitx.webp",
    size: 220,
    line: "as our community partner.",
  },
};

/** Where each post's content sits (measured from the rendered post), so the texture stops just short of it. */
const MEET_BOXES: Record<string, number[][]> = {
  geniffy: [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 281, 717, 178],
    [68, 857, 458, 70],
    [502, 857, 151, 70],
    [502, 857, 151, 70],
    [629, 857, 33, 70],
    [638, 857, 356, 70],
    [68, 906, 844, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  taku: [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 281, 415, 178],
    [68, 857, 458, 70],
    [502, 857, 103, 70],
    [502, 857, 103, 70],
    [581, 857, 33, 70],
    [590, 857, 259, 70],
    [68, 906, 302, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "react-kolkata": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 256, 70],
    [502, 857, 256, 70],
    [734, 857, 33, 70],
    [742, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  caltech: [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 266, 70],
    [502, 857, 266, 70],
    [744, 857, 33, 70],
    [752, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "gdg-fiem": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 402, 70],
    [502, 857, 402, 70],
    [880, 857, 33, 70],
    [889, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  nexbuildon: [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 432, 70],
    [502, 857, 432, 70],
    [911, 857, 33, 70],
    [919, 857, 60, 70],
    [68, 906, 411, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "fiem-acm": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 489, 70],
    [502, 857, 489, 70],
    [68, 906, 455, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "gdg-gcelt": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 432, 70],
    [502, 857, 432, 70],
    [910, 857, 33, 70],
    [918, 857, 60, 70],
    [68, 906, 411, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "gdg-rcciit": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 437, 70],
    [502, 857, 437, 70],
    [916, 857, 33, 70],
    [924, 857, 60, 70],
    [68, 906, 411, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  titanium: [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 329, 70],
    [68, 906, 223, 70],
    [502, 857, 329, 70],
    [68, 906, 223, 70],
    [267, 906, 33, 70],
    [276, 906, 455, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  c0de: [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 122, 70],
    [502, 857, 122, 70],
    [600, 857, 33, 70],
    [609, 857, 319, 70],
    [68, 906, 152, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "coding-club-jisce": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 342, 70],
    [502, 857, 342, 70],
    [820, 857, 33, 70],
    [829, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  iei: [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 460, 70],
    [502, 857, 460, 70],
    [938, 857, 33, 70],
    [946, 857, 60, 70],
    [68, 906, 411, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "hackerrank-aec": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 474, 70],
    [68, 906, 99, 70],
    [502, 857, 474, 70],
    [68, 906, 99, 70],
    [143, 906, 33, 70],
    [151, 906, 455, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "gdg-msit": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 396, 70],
    [502, 857, 396, 70],
    [874, 857, 33, 70],
    [883, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "gdg-tiu": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 368, 70],
    [502, 857, 368, 70],
    [846, 857, 33, 70],
    [855, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "code-bird": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 261, 70],
    [502, 857, 261, 70],
    [739, 857, 33, 70],
    [747, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "iei-ece": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 459, 70],
    [502, 857, 459, 70],
    [937, 857, 33, 70],
    [946, 857, 60, 70],
    [68, 906, 411, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "rcctechz": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 332, 70],
    [502, 857, 332, 70],
    [810, 857, 33, 70],
    [819, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "bytemonk": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 328, 70],
    [502, 857, 328, 70],
    [806, 857, 33, 70],
    [815, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "hacktropica": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 237, 70],
    [502, 857, 237, 70],
    [715, 857, 33, 70],
    [723, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "ieee-aot": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 236, 70],
    [502, 857, 236, 70],
    [714, 857, 33, 70],
    [722, 857, 123, 70],
    [68, 906, 348, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
  "gdg-kgec": [
    [64, 48, 547, 123],
    [877, 54, 139, 118],
    [64, 484, 952, 352],
    [816, 1058, 200, 244],
    [68, 242, 193, 63],
    [263, 261, 324, 26],
    [62, 284, 813, 139],
    [68, 857, 458, 70],
    [502, 857, 411, 70],
    [502, 857, 411, 70],
    [889, 857, 33, 70],
    [897, 857, 60, 70],
    [68, 906, 411, 70],
    [68, 992, 285, 72],
    [114, 997, 239, 61],
    [375, 992, 169, 72],
    [421, 997, 123, 61],
    [68, 1206, 116, 53],
    [160, 1206, 111, 53],
    [160, 1206, 111, 53],
    [247, 1206, 58, 53],
    [281, 1206, 106, 53],
    [281, 1206, 106, 53],
    [363, 1206, 119, 53],
    [68, 1241, 407, 53],
  ],
};

/** Instagram post, 1080 x 1350: every community partner in one grid, rows of 3 and 4. */
function MeetAllCommunity() {
  const list = sponsors.filter((s) => s.tier === "community");
  const rows: (typeof list)[] = [];
  for (let i = 0, n = 3; i < list.length; i += n, n = n === 3 ? 4 : 3) rows.push(list.slice(i, i + n));
  return (
    <div className="so ms msa">
      <svg className="ms-contour" viewBox="0 0 1080 1350" aria-hidden>
        <defs>
          <filter id="msa-soft">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <mask id="msa-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1350">
            <rect width="1080" height="1350" fill="#fff" />
            <g fill="#4a4a4a" filter="url(#msa-soft)">
              {[[64, 48, 547, 123], [877, 54, 139, 118], [68, 236, 640, 66], [62, 292, 960, 124], [70, 446, 940, 610], [64, 1070, 300, 230], [560, 1180, 460, 110]].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx={18} />
              ))}
            </g>
          </mask>
        </defs>
        <g mask="url(#msa-gaps)">
          <image href="/social/topo.svg" x="0" y="0" width="1080" height="1350" />
        </g>
      </svg>
      <span className="lh-pill ms-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <p className="ms-meet">
        Thank you to our <i aria-hidden />
      </p>
      <h1 className="ms-tier" style={{ fontSize: 96 }}>
        Community Partners
      </h1>
      <div className="msa-grid">
        {rows.map((r, i) => (
          <div key={i} className="msa-row">
            {r.map((s) => (
              <span key={s.name} className="msa-tile">
                <img src={s.logo} alt={s.name} />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="ms-foot">
        <span>
          Want to <b>sponsor</b> or <b>partner</b> with us?
          <br />
          buildathon.studio1hq.com/sponsors
        </span>
        <div className="ms-qr">
          <span>Scan to register</span>
          <PlainQr rows={SITE_QR} className="ms-qr-code" light />
        </div>
      </div>
    </div>
  );
}

/** Instagram post, 1080 x 1350: 200+ registrations on day one. Same system as the Meet posts. */
function IgRegistrations({ green = false }: { green?: boolean }) {
  return (
    <div className={green ? "so ms igr igr-g" : "so ms igr"}>
      <svg className="ms-contour" viewBox="0 0 1080 1350" aria-hidden>
        <defs>
          <filter id="igr-soft">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <mask id="igr-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1350">
            <rect width="1080" height="1350" fill="#fff" />
            <g fill="#4a4a4a" filter="url(#igr-soft)">
              {[[64, 48, 547, 123], [877, 54, 139, 118], [68, 236, 560, 66], [56, 300, 700, 330], [62, 620, 900, 120], [68, 790, 900, 150], [68, 960, 560, 80], [64, 1070, 300, 230], [560, 1180, 460, 110]].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx={18} />
              ))}
            </g>
          </mask>
        </defs>
        <g mask="url(#igr-gaps)">
          <image href="/social/topo.svg" x="0" y="0" width="1080" height="1350" />
        </g>
      </svg>
      <span className="lh-pill ms-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <p className="ms-meet">
        In the first day <i aria-hidden />
      </p>
      {green ? (
        <h1 className="igr-num igr-slot">
          {["2", "0", "0"].map((d, i) => (
            <span key={i} className="igr-win">
              <span className="igr-reel" data-d={d} style={{ transform: `translateY(-${d}em)` }}>
                {Array.from({ length: 70 }, (_, n) => (
                  <b key={n}>{n % 10}</b>
                ))}
              </span>
            </span>
          ))}
          <span className="igr-plus">+</span>
        </h1>
      ) : (
        <h1 className="igr-num">
          200<span>+</span>
        </h1>
      )}
      {green && (
        <>
          <Voxel sprite={sprites.rocket} className="igr-vox igr-v1" />
          <Voxel sprite={sprites.star} className="igr-vox igr-v2" />
          <Voxel sprite={sprites.heart} className="igr-vox igr-v3" />
          <Voxel sprite={sprites.trophy} className="igr-vox igr-v4" />
        </>
      )}
      <p className="igr-word">registrations</p>
      <p className="ms-line igr-line">
        Thank you, <b>builders</b>.
        <br />
        Registrations stay open till <b style={{ whiteSpace: "nowrap" }}>{site.registrationDeadline}</b>.
      </p>
      <div className="ms-when">
        <span>
          <Icon name="calendar" size={30} strokeWidth={1.6} className="ms-ico" />
          12–26 Dec 2026
        </span>
        <i aria-hidden />
        <span>
          <svg viewBox="0 0 24 24" className="ms-ico" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Kolkata
        </span>
      </div>
      <div className="ms-foot">
        <span>
          <b>Register your team</b>
          <br />
          buildathon.studio1hq.com
        </span>
        <div className="ms-qr">
          <span>Scan to register</span>
          <PlainQr rows={SITE_QR} className="ms-qr-code" light />
        </div>
      </div>
    </div>
  );
}

function MeetSponsor({
  id,
  contour = false,
}: {
  id: string;
  contour?: boolean;
}) {
  const m = MEET[id];
  return (
    <div className="so ms">
      {contour && (
        <svg className="ms-contour" viewBox="0 0 1080 1350" aria-hidden>
          <defs>
            <filter id="ms-soft">
              <feGaussianBlur stdDeviation="16" />
            </filter>
            {/* Rings show only in the empty blue: every block of content is cut out of them. */}
            <mask
              id="ms-gaps"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="1080"
              height="1350"
            >
              <rect width="1080" height="1350" fill="#fff" />
              <g fill="#4a4a4a" filter="url(#ms-soft)">
                {(MEET_BOXES[id] ?? []).map(([x, y, w, h], i) => (
                  <rect key={i} x={x} y={y} width={w} height={h} rx={18} />
                ))}
              </g>
            </mask>
          </defs>
          <g mask="url(#ms-gaps)">
            <image
              href="/social/topo.svg"
              x="0"
              y="0"
              width="1080"
              height="1350"
            />
          </g>
        </svg>
      )}
      <span className="lh-pill ms-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <p className="ms-meet">
        Meet our <i aria-hidden />
      </p>
      <h1
        className="ms-tier"
        style={{ fontSize: m.tier.length > 13 ? 96 : 128 }}
      >
        {m.tier}
      </h1>
      <div className="ms-card">
        {m.logo ? (
          <img src={m.logo} alt={m.name} style={{ maxHeight: m.size }} />
        ) : (
          <span className="ms-card-name">{m.name}</span>
        )}
      </div>
      <p className="ms-line">
        We&apos;re excited to welcome <b>{m.name}</b>{" "}
        {m.line.startsWith("our") ? `as ${m.line}` : m.line}
      </p>
      <div className="ms-when">
        <span>
          <Icon
            name="calendar"
            size={30}
            strokeWidth={1.6}
            className="ms-ico"
          />
          12–26 Dec 2026
        </span>
        <i aria-hidden />
        <span>
          <svg
            viewBox="0 0 24 24"
            className="ms-ico"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Kolkata
        </span>
      </div>
      <div className="ms-foot">
        <span>
          Want to <b>sponsor</b> or <b>partner</b> with us?
          <br />
          buildathon.studio1hq.com/sponsors
        </span>
        <div className="ms-qr">
          <span>Scan to register</span>
          <PlainQr rows={SITE_QR} className="ms-qr-code" light />
        </div>
      </div>
    </div>
  );
}

/** Instagram story, 1080 x 1920: the sign to register. The card in the middle is filled with the cat GIF by ffmpeg. */
function StoryCat() {
  return (
    <div className="so st">
      <span className="lp-pill st-pill">
        <Wordmark size="small" />
      </span>
      <h1 className="st-title">
        This is your <span className="px-letter">s</span>ign to register for
        Buildathon.
      </h1>
      <div className="st-shadow" aria-hidden />
      <div className="st-cta">
        <div className="st-cta-text">
          <b>Register now</b>
          <span>buildathon.studio1hq.com</span>
        </div>
        <PlainQr rows={SITE_QR} className="st-qr" bare />
      </div>
    </div>
  );
}

/** Luma cover, 1080 x 1080: big Buildathon lockup, 2026 edition, the memorial, a soft contour texture. White or blue. */
function LumaKolkata({ blue = false }: { blue?: boolean }) {
  return (
    <div className={`so lk${blue ? " lk-blue" : ""}`}>
      <img src="/social/topo-large.svg" alt="" className="lk-topo" />
      <img
        src="/social/kolkata-memorial-bw.png"
        alt="Victoria Memorial, Kolkata"
        className="lk-photo"
      />
      <div className="lk-lockup">
        <Wordmark size="hero" />
      </div>
      <span className="lk-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
    </div>
  );
}

/** Google Forms header, 1600 x 400 (4:1): the blue Kolkata look, lockup left, the memorial's dome on the right. */
function GformHeader() {
  return (
    <div className="so lk lk-blue gfh">
      <img src="/social/topo-large.svg" alt="" className="lk-topo gfh-topo" />
      <img src="/social/kolkata-memorial-bw.png" alt="Victoria Memorial, Kolkata" className="gfh-photo" />
      <div className="lk-lockup gfh-lockup">
        <Wordmark size="hero" />
      </div>
      <span className="lk-edition gfh-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
    </div>
  );
}

/** Original barcode bars for the ticket stub (x, width). */
const BARS: number[][] = [
  [0, 4],
  [8, 3],
  [14, 2],
  [18, 2],
  [23, 6],
  [32, 6],
  [40, 3],
  [47, 6],
  [57, 2],
  [63, 4],
  [69, 4],
  [77, 4],
  [83, 2],
  [87, 2],
  [91, 2],
  [97, 6],
  [105, 4],
  [113, 2],
  [118, 2],
  [124, 2],
  [130, 4],
  [136, 3],
  [141, 4],
  [148, 3],
  [153, 2],
  [159, 2],
  [164, 2],
  [169, 4],
  [175, 2],
  [179, 4],
  [187, 2],
  [193, 2],
  [197, 6],
];

function Ticket({ className }: { className: string }) {
  return (
    <div className={`tk ${className}`}>
      <div className="tk-main">
        <span className="tk-admit">Admit one</span>
        <span className="tk-title">
          Winners&apos;
          <br />
          movie night
        </span>
        <span className="tk-sub">Buildathon 2026 · by Studio1</span>
      </div>
      <div className="tk-stub">
        <svg
          viewBox="0 0 200 60"
          className="tk-bars"
          preserveAspectRatio="none"
          aria-hidden
        >
          {BARS.map(([x, w]) => (
            <rect key={x} x={x} y={0} width={w} height={60} fill="#111" />
          ))}
        </svg>
        <span className="tk-no">BLD 2026 1226 0001</span>
      </div>
    </div>
  );
}

/** Prize poster, 1080 x 1350: free movie tickets for the winners. */
function PrizeTickets() {
  return (
    <div className="so pt">
      <span className="lh-pill ms-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <h1 className="pt-title">
        Goodies <span className="px-letter">r</span>eveal
      </h1>
      <p className="pt-sub">for the winners</p>
      <img src="/social/ticket-1.png" alt="" className="tk-img tk-back" />
      <img
        src="/social/ticket-2.png"
        alt="Avengers: Doomsday movie ticket"
        className="tk-img tk-front"
      />
      <svg className="pt-arrow" viewBox="0 0 140 160" fill="none" aria-hidden>
        <defs>
          <marker
            id="pt-head"
            viewBox="0 0 12 12"
            refX="7"
            refY="6"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path
              d="M1 1 L11 6 L1 11"
              fill="none"
              stroke="#fff"
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>
        <path
          d="M34 150 C 8 108, 14 52, 118 24"
          stroke="#fff"
          strokeWidth={3.4}
          strokeLinecap="round"
          markerEnd="url(#pt-head)"
        />
      </svg>
      <p className="pt-callout">
        free <b>Avengers: Doomsday</b> movie tickets
        <span>{"{for winners}"}</span>
      </p>
      <img src="/social/doom-gift.png" alt="" className="pt-doom" />
      <svg className="pt-more" viewBox="0 0 320 120" aria-hidden>
        <path id="pt-arc" d="M20 105 Q160 10 300 95" fill="none" />
        <text>
          <textPath href="#pt-arc" startOffset="50%" textAnchor="middle">
            more gifts!!
          </textPath>
        </text>
      </svg>
      <p className="pt-date">
        <Icon name="calendar" size={40} strokeWidth={1.6} className="pt-cal" />
        12 – 26 Dec 2026
      </p>
    </div>
  );
}

/* ---------- Event ID cards, 1000 x 1400: organiser, judge, participant ---------- */

const ROLES = {
  organiser: { label: "Organiser", color: "#f26a1b", ink: "#b8460c" },
  judge: { label: "Judge", color: "#2f7cf6", ink: "#1a55c4" },
  participant: { label: "Hacker", color: "#5b4bdb", ink: "#4433b8" },
} as const;
type Role = keyof typeof ROLES;

const PEOPLE_IDC: Record<
  string,
  { name: string; photo: string; frame?: { x: number; y: number; w: number } }
> = {
  arindam: { name: "Arindam", photo: "/social/team/arindam-majumder.webp" },
  souradeep: {
    name: "Souradeep",
    photo: "/social/team/souradeep-pradhan.webp",
    frame: { x: 100, y: 340, w: 800 },
  },
  indrajit: { name: "Indrajit", photo: "/social/team/indrajit-ari.webp" },
  amitesh: { name: "Amitesh", photo: "/social/team/amitesh-anand.webp" },
};

/** Pixel shards behind the card: diagonal bands of tinted blocks with stepped edges. */
function shardBlocks(seed: number) {
  const B = 40;
  const out: { x: number; y: number; o: number }[] = [];
  const bands = [
    { x0: -260, slope: 0.62, w: 5 },
    { x0: 520, slope: 0.62, w: 4 },
    { x0: 980, slope: -0.55, w: 4 },
  ];
  for (const [bi, b] of bands.entries()) {
    for (let y = 200; y < 1400; y += B) {
      const cx = b.x0 + (y - 200) * b.slope;
      const w = b.w + Math.round(rnd(seed + bi * 31 + y) * 3) - 1;
      for (let k = 0; k < w; k++) {
        const x = Math.round((cx + k * B) / B) * B;
        if (x < -B || x > 1000) continue;
        if ((k === 0 || k === w - 1) && rnd(seed + x * 7 + y * 3) < 0.35)
          continue;
        out.push({ x, y, o: rnd(seed + x + y * 5) < 0.3 ? 0.55 : 0.32 });
      }
    }
  }
  for (let i = 0; i < 26; i++)
    out.push({
      x: Math.floor(rnd(seed + i * 17) * 25) * B,
      y: 200 + Math.floor(rnd(seed + i * 29) * 30) * B,
      o: 0.22,
    });
  return out;
}

/** Torn, brush-like slivers of colour, like the reference. Back layer sits under the photo, front layer over its edges. */
const SLIVERS_BACK: number[][][] = [
  [
    [0, 330],
    [250, 270],
    [120, 640],
    [0, 700],
  ],
  [
    [790, 170],
    [1000, 150],
    [1000, 560],
    [900, 600],
    [860, 380],
  ],
  [
    [0, 900],
    [330, 790],
    [210, 1060],
    [0, 1140],
  ],
  [
    [700, 760],
    [1000, 660],
    [1000, 1010],
    [820, 960],
  ],
  [
    [440, 1040],
    [690, 1120],
    [620, 1400],
    [400, 1400],
  ],
];
const SLIVERS_FRONT: number[][][] = [
  [
    [160, 560],
    [300, 430],
    [250, 700],
  ],
  [
    [760, 300],
    [860, 250],
    [820, 520],
  ],
  [
    [300, 780],
    [470, 700],
    [420, 860],
  ],
];
const poly = (pts: number[][]) => pts.map((q) => q.join(",")).join(" ");

function IdCardEvent({ role, person }: { role: Role; person?: string }) {
  const r = ROLES[role];
  const p = person ? PEOPLE_IDC[person] : undefined;
  const nameSize = p
    ? Math.min(140, Math.floor(840 / (p.name.length * 0.62 * 1.3)))
    : 0;
  return (
    <div
      className="so idc3"
      style={{ ["--rc" as string]: r.color, ["--ri" as string]: r.ink }}
    >
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id="idc-torn" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045"
            numOctaves="3"
            seed="7"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="26"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <svg className="idc3-back" viewBox="0 0 1000 1400" aria-hidden>
        <g filter="url(#idc-torn)">
          {SLIVERS_BACK.map((pts, i) => (
            <polygon
              key={i}
              points={poly(pts)}
              fill={r.color}
              opacity={i % 2 ? 0.32 : 0.48}
            />
          ))}
        </g>
      </svg>
      <header className="idc3-head">
        <div className="idc3-brand">
          <Wordmark size="small" />
          <i aria-hidden />
          <b>
            {r.label}
            <br />
            Pass
          </b>
        </div>
      </header>
      {p ? (
        <div className="idc3-photo">
          <img src={p.photo} alt={p.name} />
        </div>
      ) : (
        <>
          <div className="idc3-write" />
        </>
      )}
      <svg className="idc3-front" viewBox="0 0 1000 1400" aria-hidden>
        <g filter="url(#idc-torn)">
          {SLIVERS_FRONT.map((pts, i) => (
            <polygon key={i} points={poly(pts)} fill={r.color} opacity={0.5} />
          ))}
        </g>
      </svg>
      {p ? (
        <h1 className="idc3-name" style={{ fontSize: nameSize }}>
          {p.name}
        </h1>
      ) : (
        <h1 className="idc3-hacker">Hacker</h1>
      )}
      <div className="idc3-fields">
        <div>
          <span>Role</span>
          <b>{r.label}</b>
        </div>
        <div>
          <span>Edition</span>
          <b>2026</b>
        </div>
      </div>
      <p className="idc3-fine">
        This card admits the holder to Buildathon 2026 by Studio1.
        <br />
        12–26 Dec 2026 · buildathon.studio1hq.com
      </p>
      <img src="/studio1-logo.svg" alt="Studio1" className="idc3-studio" />
    </div>
  );
}

/** All the cards hanging on lanyard clips on a dark backdrop, like the reference photo. */
function LanyardClip() {
  return (
    <svg className="idm-clip" viewBox="0 0 120 230" aria-hidden>
      <defs>
        <linearGradient id="idm-metal" x1="0" x2="1">
          <stop offset="0" stopColor="#6d6d70" />
          <stop offset="0.45" stopColor="#e8e8ea" />
          <stop offset="1" stopColor="#5a5a5e" />
        </linearGradient>
        <linearGradient id="idm-strap" x1="0" x2="1">
          <stop offset="0" stopColor="#cfcfd2" />
          <stop offset="0.5" stopColor="#f4f4f5" />
          <stop offset="1" stopColor="#bdbdc1" />
        </linearGradient>
      </defs>
      <rect x="38" y="0" width="44" height="92" rx="4" fill="url(#idm-strap)" />
      <rect
        x="30"
        y="86"
        width="60"
        height="22"
        rx="6"
        fill="url(#idm-metal)"
      />
      <path d="M60 108 L60 128" stroke="url(#idm-metal)" strokeWidth="8" />
      <path
        d="M44 130 Q60 118 76 130 L82 196 Q60 214 38 196 Z"
        fill="none"
        stroke="url(#idm-metal)"
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <path
        d="M72 150 L66 196"
        stroke="#4a4a4e"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IdMockup() {
  const cards: [Role, string | undefined, string][] = [
    ["organiser", "souradeep", "m1"],
    ["judge", "arindam", "m2"],
    ["organiser", "indrajit", "m3"],
    ["participant", undefined, "m4"],
  ];
  return (
    <div className="so idm">
      {cards.map(([role, person, pos]) => (
        <div key={pos} className={`idm-card idm-${pos}`}>
          <LanyardClip />
          <div className="idm-scale">
            <IdCardEvent role={role} person={person} />
          </div>
          <div className="idm-paper" aria-hidden />
        </div>
      ))}
    </div>
  );
}

/** ID card version 2, 1000 x 1340: thick rounded frame with tabs, the person breaking out of it. */
function IdCardV2({ role, person }: { role: Role; person?: string }) {
  const r = ROLES[role];
  const p = person ? PEOPLE_IDC[person] : undefined;
  const id = `v2-${role}-${person ?? "x"}`;
  return (
    <div
      className={`so idv idv-${role}`}
      style={{ ["--rc" as string]: r.color }}
    >
      <svg className="idv-art" viewBox="0 0 1000 1340" aria-hidden>
        <defs>
          <mask id={`${id}-win`}>
            <rect width="1000" height="1340" fill="#fff" />
            <rect
              x="104"
              y="114"
              width="792"
              height="1092"
              rx="38"
              fill="#000"
            />
          </mask>
          <clipPath id={`${id}-in`}>
            <rect x="104" y="114" width="792" height="1092" rx="38" />
          </clipPath>
          <clipPath id={`${id}-out`}>
            <path d="M880 620 H1000 V1340 H860 V1230 H880 Z" />
          </clipPath>
        </defs>
        <rect
          x="104"
          y="114"
          width="792"
          height="1092"
          rx="38"
          fill="#e6e9ec"
        />
        {p ? (
          <image
            href={p.photo}
            x={p.frame?.x ?? 120}
            y={p.frame?.y ?? 366}
            width={p.frame?.w ?? 780}
            height={(p.frame?.w ?? 780) * 1.1}
            preserveAspectRatio="xMidYMax slice"
            clipPath={`url(#${id}-in)`}
            style={{ filter: "grayscale(1) contrast(1.08)" }}
          />
        ) : (
          <rect
            x="104"
            y="114"
            width="792"
            height="1092"
            rx="38"
            fill={r.color}
            opacity="0.08"
          />
        )}
        <rect
          x="56"
          y="16"
          width="888"
          height="1238"
          rx="64"
          fill={r.color}
          mask={`url(#${id}-win)`}
        />
        <rect x="430" y="96" width="480" height="214" rx="40" fill={r.color} />
        {/* The date tab is on the people's cards only; the blank participant card leaves it off. */}
        {p && (
          <rect x="700" y="270" width="210" height="190" rx="40" fill={r.color} />
        )}
        {p && (
          <rect
            x="90"
            y="1040"
            width="760"
            height="190"
            rx="40"
            fill={r.color}
          />
        )}
      </svg>
      <div className="idv-event">
        <Wordmark size="small" />
      </div>
      {p && (
        <div className="idv-date">
          <span>Dec</span>
          <b>12–26</b>
        </div>
      )}
      {p ? (
        <>
          <p className="idv-name">{p.name.toLowerCase()}</p>
          <p className="idv-role">{r.label.toLowerCase()}</p>
          <PlainQr rows={JUDGES_QR} className="idv-qr" light />
        </>
      ) : (
        <>
          <p className="idv-hacker">
            hacker
            <span>identity</span>
          </p>
          <div className="idv-field">
            <span>Name</span>
          </div>
          <div className="idv-field idv-field-team">
            <span>Team name</span>
          </div>
        </>
      )}
    </div>
  );
}

/** Participant ID card, version 2 (888 x 1238), in the v1 card's language: purple frame and light
 *  panel, Buildathon by Studio1 in the top tab, the memorial dome, a purple name panel with a QR to the site. */
function IdCardHm() {
  const c = ROLES.participant.color;
  return (
    <div className="so idh">
      <svg className="idh-art" viewBox="0 0 888 1238" aria-hidden>
        <defs>
          <mask id="idh-win">
            <rect width="888" height="1238" fill="#fff" />
            <rect x="48" y="98" width="792" height="1092" rx="38" fill="#000" />
          </mask>
        </defs>
        <rect x="48" y="98" width="792" height="1092" rx="38" fill="#e6e9ec" />
        <rect x="48" y="98" width="792" height="1092" rx="38" fill={c} opacity="0.08" />
        <rect width="888" height="1238" rx="64" fill={c} mask="url(#idh-win)" />
        <rect x="30" y="80" width="520" height="220" rx="40" fill={c} />
      </svg>
      <div className="idh-event">
        <Wordmark size="small" />
      </div>
      <p className="idh-edition">
        2026
        <span>Edition</span>
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="idh-dome" src="/social/memorial-dome-bw.png" alt="" />
      <div className="idh-panel">
        <p className="idh-role">Participant</p>
        <p className="idh-event-name">Buildathon 2026 · Kolkata</p>
        <p className="idh-url">buildathon.studio1hq.com</p>
      </div>
      <div className="idh-qr">
        <PlainQr rows={SITE_QR} bare />
      </div>
    </div>
  );
}

/** Judge announcement, 1080 x 1350, on white: Buildathon by Studio1 and 2026 EDITION at the top, then the
 *  judge card from the website at poster size (pixel-stepped corners, brand colour, soft pixel blocks). */
const JP_COLOR: Record<string, string> = {
  "supratim-dhara": "#2f8cff",
  "sagnik-pramanik": "#f26a1b",
  "srishti-majumder": "#5b4bdb",
};
const JP_BLOCKS: [number, number, number, number][] = [
  [0, 0, 110, 110], [110, 110, 62, 62], [0, 220, 62, 62], [598, 330, 62, 62], [536, 470, 62, 62], [440, 0, 62, 62],
];

const JB_BLOCKS: [number, number, number, number][] = [
  [496, 0, 90, 90], [586, 90, 90, 90], [430, 90, 66, 66], [586, 250, 90, 90], [0, 330, 66, 66], [520, 420, 66, 66],
];

function JudgePost({ slug }: { slug: string }) {
  const p = judges.find((j) => j.photo?.includes(slug));
  if (!p) return null;
  const fs = Math.round(604 / (p.name.length * 0.5));
  return (
    <div className="sl jb">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');`}</style>
      <img src="/social/topo.svg" alt="" className="jb-topo" />
      <span className="lh-pill ms-pill sl-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition sl-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <div className="jb-frame">
        {JB_BLOCKS.map(([x, y, w, h], i) => (
          <span key={i} className="jb-px" style={{ left: x, top: y, width: w, height: h, opacity: i % 2 ? 0.1 : 0.18 }} />
        ))}
        <img src={`/social/judges/${slug}-frame.webp`} alt={p.name} />
      </div>
      <span className="jb-tag">#JUDGE</span>
      <div className="jb-namecard">
        <svg className="jb-name" viewBox={`0 0 604 ${Math.round(fs * 0.92)}`} width={604} aria-label={p.name}>
          <text x="0" y="100%" textLength="604" lengthAdjust="spacingAndGlyphs" style={{ fontSize: fs }}>
            {p.name.toUpperCase()}
          </text>
        </svg>
        <p className="jb-role">
          {p.role}
          <br />@ {p.org}
        </p>
      </div>
      <span className="lh-pill ms-pill jb-link">buildathon.studio1hq.com</span>
    </div>
  );
}

/** Judge post, version 2, 1080 x 1350: one deep background for every judge, "Meet the judge" running down the
 *  left edge, the glass Buildathon by Studio1 pill at the top right, the judge large in black and white, and a
 *  striped band rising from the bottom-left corner with #JUDGE, the name and role @ org. */
/** Submissions closed post, 1080 x 1350: a note clipped over the Victoria Memorial. "Submissions" circled,
 *  CLOSED, results date, two short paragraphs and the leaderboard link at the foot. */
function ClosedPost() {
  return (
    <div className="sl cp">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@900&family=Poppins:wght@400;600;700&display=swap');`}</style>
      <img className="cp-photo" src="/social/victoria-photo.png" alt="Victoria Memorial, Kolkata" />
      <span className="cp-shade" aria-hidden />
      <img className="cp-topo" src="/social/topo.svg" alt="" />
      <span className="lh-pill ms-pill cp-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition cp-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <div className="cp-note">
        <span className="cp-curl" aria-hidden />
        <p className="cp-were">
          Submissions
          <svg viewBox="0 0 300 90" aria-hidden preserveAspectRatio="none">
            <path d="M60 20C130 6 262 8 288 40c22 30-90 46-158 46C60 86 8 72 10 46 12 22 70 12 150 10c40-1 80 2 110 8" fill="none" stroke="#2f8cff" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </p>
        <p className="cp-big">CLOSED</p>
        <p className="cp-date">RESULTS ON<br />23/12/2026</p>
        <p className="cp-body">
          Thank you to every team that built with us. Our judges are now <b className="cp-hl">reviewing</b>,{" "}
          <b className="cp-hl">scoring</b> and <b className="cp-hl">ranking</b> every project.
        </p>
        <p className="cp-body">
          The <b>final leaderboard</b> goes live on <b>23 December</b>, along with the <b>top teams</b> who make it to the
          live round.
        </p>
      </div>
      <svg className="cp-clip" viewBox="0 0 64 200" aria-hidden>
        <defs>
          <linearGradient id="cpWire" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7c848e" />
            <stop offset="0.35" stopColor="#f5f7f9" />
            <stop offset="0.55" stopColor="#b9c0c8" />
            <stop offset="0.8" stopColor="#eef1f4" />
            <stop offset="1" stopColor="#6f7782" />
          </linearGradient>
        </defs>
        <path d="M24 150V44a10 10 0 0 1 20 0v118a18 18 0 0 1-36 0V32a24 24 0 0 1 48 0v112" fill="none" stroke="rgba(0,0,0,0.28)" strokeWidth="5.5" strokeLinecap="round" transform="translate(2.5 4)" />
        <path d="M24 150V44a10 10 0 0 1 20 0v118a18 18 0 0 1-36 0V32a24 24 0 0 1 48 0v112" fill="none" stroke="url(#cpWire)" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M24 150V44a10 10 0 0 1 20 0v118a18 18 0 0 1-36 0V32a24 24 0 0 1 48 0v112" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" transform="translate(-1 -0.5)" />
      </svg>
      <p className="cp-link">buildathon.studio1hq.com/leaderboard</p>
    </div>
  );
}

/** Per-judge nudge so every face sits in the same spot. */

/** Photo height per judge (Srishti's source is a close-up, so hers is smaller to match head sizes). */
// Kumaresh's source is a passport photo: his torso is lengthened in the cut-out, and the photo sits smaller to match head sizes.
const J2_H: Record<string, number> = { "srishti-majumder": 1060, "ankush-agarwala": 1080, "kumaresh-halder": 1100 };
/** Horizontal centre per judge (Srishti's face is right of centre in her photo). */
const J2_X: Record<string, number> = { "srishti-majumder": 640, "sulagna-ghosh": 680 };

/** Judge post v2: the "Meet the team" layout on the house blue. Title down the left, Buildathon pill top right,
 *  a large black-and-white photo to the bottom edge, the name in a prize-pool style badge, an arrow bottom right. */
function JudgePostV2({ slug }: { slug: string }) {
  const p = judges.find((j) => j.photo?.includes(slug));
  if (!p) return null;
  return (
    <div className="sl j2">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');`}</style>
      <img src="/social/topo.svg" alt="" className="j2-topo" />
      <span className="j2-paper" aria-hidden />
      <p className="j2-vert">Meet the judge</p>
      <span className="lh-pill ms-pill j2-pill">
        <Wordmark size="small" />
      </span>
      <img className="j2-photo" style={{ height: J2_H[slug] ?? 1180, left: J2_X[slug] ?? 610 }} src={`/social/judges/${slug}-v2hd.webp`} alt={p.name} />
      <div className="j2-bar">
        <span className="j2-tab">#JUDGE</span>
        <span className="j2-name">{p.name}</span>
        <span className="j2-role">
          {p.role}
          <br />@ {p.org}
        </span>
      </div>
    </div>
  );
}

/** v9 card photo fits where a judge's hands reach the sides of their photo, so the whole gesture stays in the card. */
const J9_FIT: Record<string, React.CSSProperties> = {
  // Ankush's photo is chest up: same size as the other judges, centred in the card.
  "ankush-agarwala": { height: 1010, left: 480 },
  "sulagna-ghosh": { height: 1038, left: 505 },
  // Passport photo, torso lengthened: zoomed in and lowered so his head matches the others and clears the pill.
  "kumaresh-halder": { height: 1260, left: 500, bottom: -200 },
};

/** Judge ID card v9, 888 x 1238: the judge post v2 as a badge. House blue with contour lines, "Judge" down
 *  the left, the Buildathon pill, the HD black-and-white photo grounded at the foot, and the white name bar. */
function JudgeIdV9({ slug }: { slug: string }) {
  const p = judges.find((j) => j.photo?.includes(slug));
  if (!p) return null;
  return (
    <div className="so j9">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap'); html, body, main, body > * { background: transparent !important; }`}</style>
      <img src="/social/topo.svg" alt="" className="j9-topo" />
      <p className="j9-vert">Judge</p>
      <span className="lh-pill ms-pill j9-pill">
        <Wordmark size="small" />
      </span>
      <img
        className="j9-photo"
        style={J9_FIT[slug] ?? { height: Math.round((J2_H[slug] ?? 1180) * 0.88), left: Math.round((J2_X[slug] ?? 610) * 0.84) }}
        src={`/social/judges/${slug}-v2hd.webp`}
        alt={p.name}
      />
      <div className="j9-bar">
        <span className="j9-name">{p.name}</span>
        <span className="j9-role">
          {p.role}
          <br />@ {p.org}
        </span>
      </div>
    </div>
  );
}

/** Organiser ID card v9: the judge v9 badge in the organiser orange, "Organiser" down the left. */
const ORG_V9: Record<string, { name: string; photo: string; role?: string; h?: number; b?: number; x?: number; pixels?: boolean }> = {
  arindam: { name: "Arindam Majumder", photo: "/social/team/arindam-majumder-orig-bw.webp", role: "Co-founder", h: 1060, x: 13 },
  souradeep: { name: "Souradeep Pradhan", photo: "/social/team/souradeep-pradhan-orig-bw.webp", role: "Designer", h: 1000 },
  indrajit: { name: "Indrajit Ari", photo: "/social/team/indrajit-ari-orig-bw.webp", role: "Community Lead", h: 1350, b: -440, x: 80 },
  amitesh: { name: "Amitesh Anand", photo: "/social/team/amitesh-anand-orig-bw.webp", h: 1000, x: 16 },
};

/** Black lanyard strap, 25 mm x 900 mm (10800 x 300 at about 300 dpi): the Studio1 icon repeating
 *  between two stacked type blocks, with the edition in orange. */
function LanyardStrip() {
  const icon = <img className="lny-icon" src="/social/studio1-icon-orange-white.svg" alt="" />;
  const unit = (k: number) => (
    <Fragment key={k}>
      <div className="lny-cell lny-cell-icon">{icon}</div>
      <div className="lny-cell lny-cell-text"><p className="lny-stack">Buildathon<br />2026 Edition<br />By Studio1</p></div>
      <div className="lny-cell lny-cell-icon">{icon}</div>
      <div className="lny-cell lny-cell-text">
        <div className="lny-event">
          <span className="lny-mark"><Wordmark size="small" /></span>
          <span className="lny-ed"><b>2026</b> Edition</span>
        </div>
      </div>
    </Fragment>
  );
  return (
    <div className="lny">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,800;125,900&display=swap'); html, body, main { background: #000 !important; }`}</style>
      <div className="lny-row">{[0, 1, 2, 3, 4].map(unit)}</div>
    </div>
  );
}

/** Participant ID card v3: the organiser card's layout on light green, the hero's pixel objects in place of
 *  a photo, and two blank white bars (name, team) to write on. */
const PART_V9: Record<string, { name: string; team: string; photo: string; h: number; b?: number; x?: number; fade?: boolean }> = {
  souradeep: { name: "Souradeep Pradhan", team: "Fantastic 4", photo: "/social/team/souradeep-pradhan-orig-bw.webp", h: 1000 },
  sampurna: { name: "Sampurna Chandra", team: "Fantastic 4", photo: "/social/team/sampurna-chandra-bw.webp", h: 1000, x: -12 },
};

function ParticipantIdV9({ slug }: { slug: string }) {
  const p = PART_V9[slug];
  if (!p) return null;
  return (
    <div className="so j9 j9-org j9-part">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap'); html, body, main, body > * { background: transparent !important; }`}</style>
      <img src="/social/topo.svg" alt="" className="j9-topo" />
      <p className="j9-vert">Participant</p>
      <span className="lh-pill ms-pill j9-pill">
        <Wordmark size="small" />
      </span>
      <img className={`j9-photo j9-photo-org${p.fade ? " j9p-fade" : ""}`} style={{ height: p.h, bottom: p.b ?? 0, left: `calc(50% + ${p.x ?? 0}px)` }} src={p.photo} alt={p.name} />
      <div className="j9-bar j9p-bar j9p-bar-1"><span className="j9p-label">Name</span><span className="j9p-val">{p.name}</span></div>
      <div className="j9-bar j9p-bar j9p-bar-2"><span className="j9p-label">Team</span><span className="j9p-val">{p.team}</span></div>
    </div>
  );
}

function OrgIdV9({ slug }: { slug: string }) {
  const p = ORG_V9[slug];
  if (!p) return null;
  return (
    <div className={`so j9 j9-org j9-org-${slug}`}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap'); html, body, main, body > * { background: transparent !important; }`}</style>
      <img src="/social/topo.svg" alt="" className="j9-topo" />
      {p.pixels && (
        <>
          <span className="j9-vox j9-vox-rainbow"><Voxel sprite={sprites.rainbow} /></span>
          <span className="j9-vox j9-vox-heart"><Voxel sprite={sprites.heart} /></span>
          <span className="j9-vox j9-vox-smiley"><Voxel sprite={sprites.smiley} /></span>
          <span className="j9-vox j9-vox-gear"><Voxel sprite={sprites.gear} /></span>
        </>
      )}
      <p className="j9-vert">Organiser</p>
      <span className="lh-pill ms-pill j9-pill">
        <Wordmark size="small" />
      </span>
      <img className="j9-photo j9-photo-org" style={{ height: p.h, bottom: p.b ?? 0, left: `calc(50% + ${p.x ?? 0}px)` }} src={p.photo} alt={p.name} />
      <div className="j9-bar">
        <span className="j9-name">{p.name}</span>
        <span className="j9-role j9-role-org">{p.role ? `${p.role} ` : ""}@ <img src="/studio1-logo.svg" alt="Studio1" /></span>
      </div>
    </div>
  );
}

/** Per-judge photo framing on the v7 card (Sulagna's photo is a wider stage shot, so hers is larger and higher). */
const JV_PHOTO: Record<string, React.CSSProperties> = { "sulagna-ghosh": { left: -150, top: 150, width: 1120, height: 1400 } };

/** Judge ID card v7, 888 x 1238: the event card's blue frame (thinner, so the photo is bigger), a large
 *  Buildathon by Studio1 tab, and a name bar with #JUDGE, the name, role @ org and the QR. */
function JudgeIdV7({ slug }: { slug: string }) {
  const p = judges.find((j) => j.photo?.includes(slug));
  if (!p || !p.photo) return null;
  return (
    <div className="so jv">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap'); html, body, main, body > * { background: transparent !important; }`}</style>
      <div className="jv-win">
        <img className="jv-topo" src="/social/topo.svg" alt="" />
        <img className="jv-photo" style={JV_PHOTO[slug]} src={p.photo.replace(".webp", "-cut.webp")} alt={p.name} />
      </div>
      <div className="jv-tab">
        <Wordmark size="small" />
      </div>
      <div className="jv-bar">
        <span className="jv-tag">#JUDGE</span>
        <svg className="jv-name" viewBox="0 0 530 74" aria-label={p.name}>
          <text x="0" y="70" textLength="530" lengthAdjust="spacingAndGlyphs">{p.name.toUpperCase()}</text>
        </svg>
        <p className="jv-role">
          {p.role}
          <br />@ {p.org}
        </p>
        <PlainQr rows={JUDGES_QR} className="jv-qr" light />
      </div>
    </div>
  );
}

/** Judge ID card, 888 x 1238 (the badge size), in the judge-post design: lanyard slot, Buildathon by Studio1
 *  and 2026 EDITION, the pixel photo card with #JUDGE, the name across the card width, then role and @ org. */
const JID_BLOCKS: [number, number, number, number][] = [
  [0, 0, 100, 100], [100, 100, 56, 56], [0, 200, 56, 56], [544, 300, 56, 56], [488, 428, 56, 56], [400, 0, 56, 56],
];

function JudgeId({ slug }: { slug: string }) {
  const p = judges.find((j) => j.photo?.includes(slug));
  if (!p) return null;
  const fs = Math.round(600 / (p.name.length * 0.5));
  return (
    <div className="so jid">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap'); html, body, main, body > * { background: transparent !important; }`}</style>
      <img src="/social/topo.svg" alt="" className="jid-topo" />
      <div className="jid-top">
        <Wordmark size="small" />
        <span className="jp-ed jid-ed">
          <b>2026</b>
          <em>Edition</em>
        </span>
      </div>
      <div className="jp-photo jid-photo" style={{ background: JP_COLOR[slug] }}>
        {JID_BLOCKS.map(([x, y, w, h], i) => (
          <span key={i} className="jp-px" style={{ left: x, top: y, width: w, height: h, opacity: i % 2 ? 0.12 : 0.2 }} />
        ))}
        <img src={`/judges/${slug}-cut.webp`} alt={p.name} />
      </div>
      <span className="jp-tag jid-tag">#JUDGE</span>
      <div className="jid-text">
        <svg className="jp-name jid-name" viewBox={`0 0 600 ${Math.round(fs * 0.92)}`} width={600} aria-label={p.name}>
          <text x="0" y="100%" textLength="600" lengthAdjust="spacingAndGlyphs" style={{ fontSize: fs }}>
            {p.name.toUpperCase()}
          </text>
        </svg>
        <p className="jp-role jid-role">
          {p.role}
          <br />@ {p.org}
        </p>
      </div>
    </div>
  );
}

/** ID card version 3, 1000 x 1340: badge in a clear sleeve, colour photo panel, 3D shapes, white footer. */
const V3_ART: Record<Role, S[]> = {
  organiser: ["gear", "trophy"],
  judge: ["star", "medal"],
  participant: ["rocket", "laptop"],
};
const V3_SUB: Record<Role, string> = {
  organiser: "Buildathon 2026 · Studio1",
  judge: "Buildathon 2026 · Jury",
  participant: "Buildathon 2026 · Builder",
};

function IdCardV3({ role, person }: { role: Role; person?: string }) {
  const r = ROLES[role];
  const p = person ? PEOPLE_IDC[person] : undefined;
  const [a1, a2] = V3_ART[role];
  return (
    <div className="so idt" style={{ ["--rc" as string]: r.color }}>
      <div className="idt-sleeve">
        <div className="idt-card">
          <div className="idt-panel">
            <Voxel sprite={sprites[a1]} className="idt-a1" />
            <Voxel sprite={sprites[a2]} className="idt-a2" />
            {p ? (
              <img src={p.photo} alt={p.name} className="idt-photo" />
            ) : (
              <p className="idt-hacker">hacker</p>
            )}
            {p && <span className="idt-name">{p.name}</span>}
          </div>
          <div className="idt-foot">
            <div className="idt-dots" aria-hidden>
              <i style={{ background: ROLES.organiser.color }} />
              <i style={{ background: ROLES.judge.color }} />
              <i style={{ background: ROLES.participant.color }} />
            </div>
            <div className="idt-mark">
              <Wordmark size="small" />
            </div>
            <div className="idt-role">
              <b>{r.label}.</b>
              <span>{V3_SUB[role]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** ID card version 4, 1000 x 1400: dark holder, role-colour panel, duotone halftone portrait. */
const V4_COLOR: Record<Role, string> = {
  organiser: "#ff9a4d",
  judge: "#7fb2ff",
  participant: "#86e96a",
};
const V4_TITLE: Record<Role, string> = {
  organiser: "Organiser",
  judge: "Judge",
  participant: "Hacker",
};

function IdCardV4({ role, person }: { role: Role; person?: string }) {
  const p = person ? PEOPLE_IDC[person] : undefined;
  const fid = `v4-${role}-${person ?? "x"}`;
  return (
    <div className="so idf" style={{ ["--vc" as string]: V4_COLOR[role] }}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id={fid} colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="identity" />
          </feComponentTransfer>
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.1 0 0 0 1.05"
            result="ink"
          />
          <feFlood floodColor="#0f1d1c" />
          <feComposite in2="ink" operator="in" />
        </filter>
      </svg>
      <div className="idf-holder">
        <div className="idf-panel">
          <div className="idf-text">
            <b>{p ? p.name : V4_TITLE[role]}</b>
            {p && <span>{V4_TITLE[role]}</span>}
          </div>
          {p ? (
            <div className="idf-photo">
              <img src={p.photo.replace(".webp", "-ink.png")} alt={p.name} />
              <div className="idf-dots" aria-hidden />
            </div>
          ) : (
            <div className="idf-write" />
          )}
          <div className="idf-mark">
            <Wordmark size="small" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Single v2 card hanging on a lanyard over a dark backdrop. */
/** The v2 card as presented on its light backdrop (same as the card render). */
function V2Mockup({ role, person }: { role: Role; person?: string }) {
  return <IdCardV2 role={role} person={person} />;
}


/* ===== Studio1 Discord milestone: 1,200+ members, retro broadcast look ===== */
const DISCORD_PATH =
  "M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z";

/** Wireframe sphere tipped towards the viewer (orthographic), only the front half drawn. */
function spherePaths(R: number, cx: number, cy: number, tilt: number) {
  const ca = Math.cos(tilt), sa = Math.sin(tilt), out: string[] = [];
  const proj = (lat: number, lon: number) => {
    const x = R * Math.cos(lat) * Math.sin(lon), y = R * Math.sin(lat), z = R * Math.cos(lat) * Math.cos(lon);
    return { X: cx + x, Y: cy - (y * ca - z * sa), Z: y * sa + z * ca };
  };
  const trace = (pts: { X: number; Y: number; Z: number }[]) => {
    let d = "";
    pts.forEach((p, i) => {
      if (p.Z < -0.5) return;
      const prev = pts[i - 1];
      d += `${!prev || prev.Z < -0.5 ? "M" : "L"}${p.X.toFixed(1)} ${p.Y.toFixed(1)}`;
    });
    if (d) out.push(d);
  };
  const N = 120, rad = Math.PI / 180;
  for (const lat of [-60, -30, 0, 30, 60]) trace(Array.from({ length: N + 1 }, (_, i) => proj(lat * rad, (i / N) * 2 * Math.PI)));
  for (let lon = 0; lon < 360; lon += 22.5) trace(Array.from({ length: N + 1 }, (_, i) => proj((-90 + (i / N) * 180) * rad, lon * rad)));
  return out;
}

function DiscordGlobe() {
  const R = 250, cx = 270, cy = 270;
  const paths = spherePaths(R, cx, cy, 24 * (Math.PI / 180));
  return (
    <svg className="dc-globe" viewBox="0 0 540 540" aria-hidden>
      <defs>
        <filter id="dc-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <g fill="none" stroke="#e6e9ea" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" filter="url(#dc-glow)" opacity="0.88">
        <circle cx={cx} cy={cy} r={R} strokeWidth="6" />
        {paths.map((d, i) => <path key={i} d={d} />)}
      </g>
    </svg>
  );
}

/** Fixed starfield: tiny specks plus a few four-point sparkles (seeded, so every render matches). */
const DC_STARS = (() => {
  let seed = 11;
  const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: 110 }, () => ({ x: r() * 1080, y: r() * 1350, s: r() < 0.85 ? 1 + r() * 1.6 : 2.4 + r() * 1.4, o: 0.25 + r() * 0.6 }));
})();
const DC_SPARKS = [
  { x: 150, y: 210, s: 18 }, { x: 930, y: 300, s: 14 }, { x: 110, y: 760, s: 12 }, { x: 1000, y: 780, s: 18 }, { x: 860, y: 120, s: 10 }, { x: 120, y: 930, s: 11 }, { x: 960, y: 1130, s: 13 },
];
/** Shooting stars: head position, trail length, thickness and angle (degrees, pointing down-right). */
const DC_SHOOTING = [
  { x: 330, y: 150, l: 240, w: 3, a: 28 },
  { x: 1000, y: 470, l: 170, w: 2.4, a: 32 },
  { x: 250, y: 1185, l: 150, w: 2.2, a: 26 },
];
function DiscordStars() {
  return (
    <svg className="dc3-stars" viewBox="0 0 1080 1350" aria-hidden>
      <defs>
        <linearGradient id="dc-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9eef0" stopOpacity="0" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      {DC_SHOOTING.map((m, i) => (
        <g key={`m${i}`} transform={`translate(${m.x} ${m.y}) rotate(${m.a})`}>
          <rect x={-m.l} y={-m.w / 2} width={m.l} height={m.w} rx={m.w / 2} fill="url(#dc-trail)" />
          <circle cx="0" cy="0" r={m.w * 1.1} fill="#fff" />
        </g>
      ))}
      {DC_STARS.map((t, i) => <circle key={i} cx={t.x} cy={t.y} r={t.s / 2} fill="#e9eef0" opacity={t.o} />)}
      {DC_SPARKS.map((t, i) => (
        <path key={`k${i}`} d={`M${t.x} ${t.y - t.s}L${t.x + t.s * 0.16} ${t.y - t.s * 0.16}L${t.x + t.s} ${t.y}L${t.x + t.s * 0.16} ${t.y + t.s * 0.16}L${t.x} ${t.y + t.s}L${t.x - t.s * 0.16} ${t.y + t.s * 0.16}L${t.x - t.s} ${t.y}L${t.x - t.s * 0.16} ${t.y - t.s * 0.16}Z`} fill="#f2f6f7" opacity="0.85" />
      ))}
    </svg>
  );
}

function DiscordMilestone() {
  return (
    <div className="dc dc3">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap');`}</style>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id="dc-rough">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.55" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
        <filter id="dc-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="3" /><feColorMatrix type="saturate" values="0" /></filter>
      </svg>

      <DiscordStars />

      <div className="dc3-lockup">
        <div className="dc3-mark">
          <div className="dc3-globe-clip"><DiscordGlobe /></div>
          <svg className="dc3-clyde" viewBox="0 0 24 24" aria-hidden><path d={DISCORD_PATH} /></svg>
        </div>
        <h1 className="dc3-word">DISCORD<sup>®</sup></h1>
        <p className="dc3-tag">Community milestone</p>
      </div>

      <div className="dc3-milestone">
        <p className="dc3-num">1,200+</p>
        <p className="dc3-lead">builders on the Studio1 Discord</p>
        <p className="dc3-note">in less than a month. Thank you for being part of it.</p>
      </div>

      <footer className="dc3-foot">
        <img src="/studio1-logo-on-dark.svg" alt="Studio1" />
        <span>studio1hq.com</span>
      </footer>

      <div className="dc-scan" aria-hidden />
      <svg className="dc-noise" aria-hidden><rect width="100%" height="100%" filter="url(#dc-grain)" /></svg>
      <div className="dc-vig" aria-hidden />
    </div>
  );
}

/** Venue drop: the Buildathon day venue, in the design-tool "drop" style with contour lines. */
function VenueDrop() {
  return (
    <div className="vd">
      <img src="/social/topo.svg" alt="" className="vd-topo" />
      <header className="vd-top">
        <img src="/studio1-logo.svg" alt="Studio1" className="vd-logo" />
        <span className="vd-handle">@STUDIO1HQ</span>
      </header>

      <div className="vd-title">
        <h1>Venue <em>Drop</em></h1>
        <i className="vd-h tl" /><i className="vd-h tr" /><i className="vd-h bl" /><i className="vd-h br" />
        <span className="vd-tag vd-tag-title">title-venue-drop</span>
      </div>

      <span className="vd-side vd-side-l">BUILDATHON<br />2026</span>
      <span className="vd-side vd-side-r">FINAL DAY<br />VENUE</span>
      <i className="vd-chip" />

      <div className="vd-dots" />
      <div className="vd-photo-wrap">
        <div className="vd-shadow" />
        <img src="/social/venue-rerf.webp" alt="RERF campus, Barrackpore" className="vd-photo" />
        <div className="vd-sel">
          <i className="vd-h tl" /><i className="vd-h tr" /><i className="vd-h bl" /><i className="vd-h br" />
          <span className="vd-tag vd-tag-photo">rerf-campus</span>
        </div>
      </div>
      <svg className="vd-cursor" viewBox="0 0 24 24" aria-hidden><path d="M3 2l17 9-7.5 1.8L9.8 20z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
      <span className="vd-angle">-6°</span>

      <h2 className="vd-big">RERF<em>.</em></h2>
      <p className="vd-name">Regent Education and Research Foundation</p>
      <p className="vd-loc">
        <svg viewBox="0 0 24 24" aria-hidden><path d="M12 22s7-6.6 7-12.2A7 7 0 0 0 5 9.8C5 15.4 12 22 12 22z" fill="#ff6a13" /><circle cx="12" cy="9.8" r="2.6" fill="#f4f0e8" /></svg>
        Barrackpore, Kolkata<i>·</i><u>regent.ac.in</u>
      </p>

      <div className="vd-pill">
        <span>Final day · 26 Dec · Meet us here</span>
        <b aria-hidden><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></b>
      </div>

      <footer className="vd-foot">
        <span className="vd-url">buildathon.studio1hq.com</span>
        <span className="vd-motto">BUILD. DEMO.<br />SEE YOU THERE.</span>
      </footer>
    </div>
  );
}

/** Venue reveal: the final-day venue, in the meet-post layout, maroon edition. */
function VenueReveal() {
  return (
    <div className="so ms vr">
      <svg className="ms-contour" viewBox="0 0 1080 1350" aria-hidden>
        <defs>
          <filter id="vr-soft">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <mask id="vr-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1350">
            <rect width="1080" height="1350" fill="#fff" />
            <g fill="#4a4a4a" filter="url(#vr-soft)">
              {[[64, 48, 547, 123], [877, 54, 139, 118], [68, 236, 560, 66], [60, 320, 960, 420], [68, 770, 940, 260], [68, 1060, 700, 80], [64, 1150, 300, 160], [560, 1150, 460, 160]].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx={18} />
              ))}
            </g>
          </mask>
        </defs>
        <g mask="url(#vr-gaps)">
          <image href="/social/topo.svg" x="0" y="0" width="1080" height="1350" />
        </g>
      </svg>
      <span className="lh-pill ms-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <p className="ms-meet">
        Venue reveal <i aria-hidden />
      </p>
      <figure className="vr-photo">
        <img src="/social/venue-rerf.webp" alt="RERF campus, Barrackpore" />
      </figure>
      <h1 className="vr-name">RERF</h1>
      <p className="vr-full">Regent Education and Research Foundation</p>
      <p className="ms-line vr-line">
        The <b>final day</b> happens here. Meet us on campus.
      </p>
      <div className="ms-when vr-when">
        <span>
          <Icon name="calendar" size={30} strokeWidth={1.6} className="ms-ico" />
          26 Dec 2026
        </span>
        <i aria-hidden />
        <span>
          <svg viewBox="0 0 24 24" className="ms-ico" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          RERF, Barrackpore, Kolkata
        </span>
      </div>
      <div className="ms-foot vr-foot">
        <span className="vr-site">
          <b>Register your team</b>
          <br />
          buildathon.studio1hq.com
        </span>
        <div className="ms-qr">
          <span>Scan to register</span>
          <PlainQr rows={SITE_QR} className="ms-qr-code" light />
        </div>
      </div>
    </div>
  );
}

/** Swag drop: Studio1 tee giveaway, in the meet-post layout, violet edition. */
/** Light paper backdrop shared by the tee carousel: cream grain, contour lines that clear the text. */
function SwagBase({ gaps, children }: { gaps: number[][]; children: React.ReactNode }) {
  return (
    <div className="so ms sd sd-light">
      <svg className="ms-contour sc-contour" viewBox="0 0 1080 1350" aria-hidden>
        <defs>
          <filter id="sc-soft">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <mask id="sc-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1350">
            <rect width="1080" height="1350" fill="#fff" />
            <g fill="#000" filter="url(#sc-soft)">
              {[[64, 48, 547, 123], [877, 54, 139, 118], [68, 236, 600, 66], ...gaps].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx={22} />
              ))}
            </g>
          </mask>
        </defs>
        <g mask="url(#sc-gaps)">
          <image href="/social/topo.svg" x="0" y="0" width="1080" height="1350" />
        </g>
      </svg>
      <span className="lh-pill ms-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      {children}
    </div>
  );
}

/** Studio1 + Geniffy Developer Census badge: a stacked folder-tab card, drawn in code. */
function CensusBadge({ className }: { className?: string }) {
  const card = "M40 0 H640 C662 0 676 8 686 22 L734 98 C744 112 758 120 776 120 H950 C978 120 1000 142 1000 170 V485 C1000 507 982 525 960 525 H40 C18 525 0 507 0 485 V40 C0 18 18 0 40 0 Z";
  return (
    <div className={`cb ${className ?? ""}`}>
      <svg viewBox="-4 -4 1140 580" className="cb-shape" aria-hidden>
        <path d={card} transform="translate(120 34)" fill="#ffc21a" />
        <path d={card} transform="translate(80 23)" fill="#2f6bff" />
        <path d={card} transform="translate(40 12)" fill="#f2620f" />
        <path d={card} fill="#10225a" />
      </svg>
      <div className="cb-top">
        <img src="/studio1-logo-on-dark.svg" alt="Studio1" />
        <i>+</i>
        <span className="cb-geniffy-lock"><img src="/social/geniffy-mark-white.png" alt="" className="cb-geniffy-mark" /><img src="/social/geniffy-wordmark-white.png" alt="Geniffy" className="cb-geniffy" /></span>
      </div>
      <p className="cb-word cb-w1">DEVELOPER</p>
      <p className="cb-word cb-w2">CENSUS</p>
    </div>
  );
}

function SwagDrop() {
  return (
    <SwagBase gaps={[[60, 230, 960, 620], [60, 840, 960, 300], [64, 1150, 960, 160]]}>
      <img src="/social/studio1-tee.png" alt="Studio1 tee, front" className="sd-front cz-front" />
      <img src="/social/studio1-tee-back.png" alt="Studio1 tee, back" className="sd-back cz-back" />
      <CensusBadge className="cz-badge" />
      <h1 className="sd-big cz-big">Giveaway<span>.</span></h1>
      <p className="ms-line cz-line">
        Fill the <b>Studio1 + Geniffy Developer Census</b>. The best response wins <b>Studio1 tees and goodies</b>.
      </p>
      <div className="ms-foot cz-foot">
        <span className="cz-reg">
          <b>Register your team</b>
          <br />
          buildathon.studio1hq.com
        </span>
        <div className="ms-qr cz-qr">
          <span>Scan to fill the census</span>
          <StyledQr rows={CENSUS_QR} className="ms-qr-code" color="#1f4fd8" label="QR code to fill the Developer Census" />
        </div>
      </div>
    </SwagBase>
  );
}


/** Swiss poster, 1080 x 1350 (story 1080 x 1920): cream paper, colour swatches, small fact columns, the Buildathon
    lockup, the black-and-white memorial cut out over a flat sky / sun / lawn block, handwritten Bengali "Kolkata". */
function SwissPoster({ story = false }: { story?: boolean }) {
  const cols = [
    { k: "Format", v: ["Hybrid hackathon", "Teams of two", "Free to enter"] },
    { k: "Online round", v: ["12 – 19 Dec 2026", "Build anywhere"] },
    { k: "Final day", v: ["26 Dec 2026", "RERF, Barrackpore", "Kolkata"] },
    { k: "Prizes", v: ["Cash, credits", "Swag, goodies", "Careers"] },
  ];
  return (
    <div className={story ? "sw sw-story" : "sw"}>
      <div className="sw-swatches" aria-hidden>
        <i style={{ background: "#45b649" }} />
        <i style={{ background: "#7ab1d3" }} />
        <i style={{ background: "#dfa548" }} />
        <i style={{ background: "#c4c1b9" }} />
        <i style={{ background: "#6a6a6a" }} />
      </div>
      <span className="sw-badge" lang="bn">২০২৬</span>
      <div className="sw-cols">
        {cols.map((c) => (
          <div key={c.k}>
            <p className="sw-k">{c.k}</p>
            {c.v.map((v) => <p key={v}>{v}</p>)}
          </div>
        ))}
      </div>
      <div className="sw-title">
        <Wordmark size="hero" />
      </div>
      <div className="sw-frame">
        <div className="sw-sky" />
        <div className="sw-sun" />
        <div className="sw-lawn" />
        <img src="/social/memorial-dome-bw.png" alt="Victoria Memorial, Kolkata" className="sw-pic" />
      </div>
      <p className={`sw-sign ${galada.className}`} lang="bn">কলকাতা</p>
      <footer className="sw-foot">
        <p className="sw-blurb">
          Buildathon by Studio1 is a free, hybrid hackathon for teams of two. Build online for a week, then the top
          teams build it live in Kolkata. <b>Register now</b> at <b>buildathon.studio1hq.com</b>, open until 19 December.
        </p>
        <div className="sw-prize">
          <p className="sw-k">Prize pool</p>
          <p className="sw-amt">/₹20,000+</p>
        </div>
      </footer>
    </div>
  );
}

/** Collage poster, 1080 x 1350 (story 1080 x 1920): a rounded frame of bright patterned tiles, the memorial as a
    halftone cut-out in the middle, the Buildathon lockup and the key facts underneath, on grainy paper. */
const COLLAGE_TILES: [number, number, number, number, string][] = [
  // left, top, right, bottom (percent of the frame), pattern. Laid out after the reference's patchwork.
  [0, 0, 14.2, 45.8, "cl-green"],
  [14.2, 0, 37.7, 3.5, "cl-blue"],
  [14.2, 3.5, 37.7, 10.4, "cl-hstripe"],
  [14.2, 10.4, 37.7, 45.8, "cl-blue cl-wavy"],
  [37.7, 0, 54.3, 42, "cl-tiger"],
  [37.7, 42, 69, 60, "cl-coral"],
  [54.3, 0, 77, 56, "cl-vstripe"],
  [77, 0, 86, 16, "cl-pink cl-netted"],
  [86, 0, 100, 15, "cl-navy"],
  [90.8, 15, 100, 56, "cl-chevron"],
  [64.7, 16, 100, 30.6, "cl-blue cl-wavy"],
  [77, 30.6, 90.8, 56, "cl-pink cl-netted"],
  [64.7, 56, 100, 58.3, "cl-blue"],
  [0, 45.8, 23.6, 57.6, "cl-dots"],
  [23.6, 45.8, 37.7, 57.6, "cl-mint"],
  [0, 57.6, 12, 100, "cl-sun"],
  [12, 57.6, 37.7, 100, "cl-pink cl-netted"],
  [37.7, 60, 69, 100, "cl-blue cl-wavy"],
  [69, 58.3, 74.9, 74.3, "cl-mint"],
  [74.9, 58.3, 100, 74.3, "cl-tiger"],
  [69, 74.3, 90.8, 100, "cl-blue cl-wavy"],
  [90.8, 74.3, 100, 100, "cl-ystripe"],
];

function CollagePoster({ story = false }: { story?: boolean }) {
  return (
    <div className={story ? "cl cl-story" : "cl"}>
      <div className="cl-frame">
        {COLLAGE_TILES.map(([l, t, r, b, k], i) => (
          <i key={i} className={`cl-tile ${k}`} style={{ left: `${l}%`, top: `${t}%`, width: `${r - l}%`, height: `${b - t}%` }} />
        ))}
        <img src="/social/cl-curves.svg" alt="" className="cl-lines" />
        <i className="cl-orb cl-orb1" />
        <i className="cl-orb cl-orb2" />
        <i className="cl-orb cl-orb3" />
        <i className="cl-orb cl-orb4" />
        <span className="cl-ed">
          <b>2026</b>
          <em>Edition</em>
        </span>
        <img src="/social/memorial-halftone.png" alt="Victoria Memorial, Kolkata" className="cl-pic" />
      </div>
      <footer className="cl-foot">
        <div className="cl-title">
          <Wordmark size="hero" />
        </div>
        <dl className="cl-facts">
          <div className="cl-facts-top">
            <p><dt>Date:</dt> <dd>12 – 26 December 2026</dd></p>
            <p><dt>Venue:</dt> <dd>RERF, Barrackpore</dd></p>
            <p><dt>Prize pool:</dt> <dd>₹20,000+</dd></p>
          </div>
          <p><dt>Register at:</dt> <dd>buildathon.studio1hq.com</dd></p>
        </dl>
      </footer>
      <i className="cl-grain" aria-hidden />
    </div>
  );
}

/** Voxel builders for the podium, in the site's pixel style (palette letters from components/Voxel). */
const RS_AVATARS: Record<1 | 2 | 3, Sprite> = {
  // first: green cap, orange shades, blue hoodie
  1: [
    "...GGGGGG...",
    "..GGGGGGGG..",
    "..GGGGGGGGGG",
    "..tttttttt..",
    "..OOOttOOO..",
    ".tOOOttOOOt.",
    "..tttttttt..",
    "..tttkkttt..",
    "...tttttt...",
    "....tttt....",
    "..BBBBBBBB..",
    ".BBBBWWBBBB.",
    "BBBBBBBBBBBB",
  ],
  // second: long hair, pink top
  2: [
    "...kkkkkk...",
    "..kkkkkkkk..",
    ".kkkkkkkkkk.",
    ".kksssssskk.",
    ".kssKssKssk.",
    ".kssssssssk.",
    ".ksssRRsssk.",
    ".kksssssskk.",
    ".kk.ssss.kk.",
    ".kk.ssss.kk.",
    "..PPPPPPPP..",
    ".PPPPPPPPPP.",
    "PPPPPPPPPPPP",
  ],
  // third: short hair, beard, violet top
  3: [
    "............",
    "...KKKKKK...",
    "..KKKKKKKK..",
    "..uuuuuuuu..",
    "..uuKuuKuu..",
    ".uuuuuuuuuu.",
    "..uuuuuuuu..",
    "..KuuWWuuK..",
    "..KKKKKKKK..",
    "...KKKKKK...",
    "..VVVVVVVV..",
    ".VVVVVVVVVV.",
    "VVVVVVVVVVVV",
  ],
};

/**
 * One line of poster type set at its natural width and stretched taller, like the extended display type in the reference.
 * `em` is the line's natural width in ems for this font (measured), so the letters keep their shapes.
 */
function FillLine({ text, em, h, w = 1000, className }: { text: string; em: number; h: number; w?: number; className?: string }) {
  const vw = em * 100;
  return (
    <svg viewBox={`0 0 ${vw} 72`} preserveAspectRatio="none" className={`rs-line ${className ?? ""}`} style={{ width: w, height: h }} aria-label={text} role="img">
      <text x="0" y="72" fontSize="100" textLength={vw} lengthAdjust="spacingAndGlyphs">
        {text}
      </text>
    </svg>
  );
}

const RS_PLACES = ["1ST", "2ND", "3RD"] as const;

/** "Results are out": tall extended type on a purple satin sheet, the top 3 builders, the leaderboard link. */
function ResultsPoster() {
  return (
    <div className={`rs ${archivoWide.className}`}>
      <FillLine text="RESULTS" em={6.059} h={292} />
      <FillLine text="ARE OUT" em={5.921} h={292} />
      <div className="rs-top3" aria-label="Top 3">
        {([1, 2, 3] as const).map((r) => (
          <figure key={r} className="rs-place">
            <span className="rs-ava"><Voxel sprite={RS_AVATARS[r]} unit={9} depth={0.45} /></span>
            <figcaption>{RS_PLACES[r - 1]}</figcaption>
          </figure>
        ))}
      </div>
      <div className="rs-mid">
        <FillLine text="BUILDATHON" em={8.708} h={104} w={634} />
        <span className="rs-star" aria-hidden>★</span>
        <FillLine text="2026" em={3.244} h={104} w={236} />
      </div>
      <FillLine text="BUILDATHON.STUDIO1HQ.COM/LEADERBOARD" em={30.778} h={54} />
      <i className="rs-satin" aria-hidden />
    </div>
  );
}

/** All-in-one event poster: brand blue, Victoria Memorial, one white fact sheet with the register QR. Feed (4:5) or story (9:16). */
function EventPoster({ story = false }: { story?: boolean }) {
  const tracks = ["Healthcare", "Retail", "Education", "Agriculture", "Developer tools", "Open innovation"];
  const facts = [
    { k: "Round 1", v: "Online build", d: "12 – 19 Dec" },
    { k: "Round 2", v: "Buildathon day", d: "26 Dec · RERF, Barrackpore" },
    { k: "Team", v: "Two builders", d: "Free to enter" },
  ];
  return (
    <div className={story ? "ev ev-story" : "ev"}>
      <img src="/social/topo.svg" alt="" className="ev-topo" />
      <header className="ev-top">
        <Wordmark size="small" />
        <span className="ev-ed">2026</span>
      </header>
      <h1 className="ev-head">One week online.<br />One day to build it live.</h1>
      <img src="/social/victoria-building.png" alt="Victoria Memorial, Kolkata" className="ev-pic" />
      <section className="ev-sheet">
        <div className="ev-prize">
          <div>
            <p className="ev-k">Prize pool</p>
            <p className="ev-amt">₹20,000<span>+</span></p>
          </div>
          <p className="ev-prize-note">Credits, goodies, swag, prizes and careers</p>
        </div>
        <div className="ev-facts">
          {facts.map((f) => (
            <div key={f.k}>
              <p className="ev-k">{f.k}</p>
              <p className="ev-v">{f.v}</p>
              <p className="ev-d">{f.d}</p>
            </div>
          ))}
        </div>
        <div className="ev-end">
          <div className="ev-tracks">
            <p className="ev-k">Six tracks</p>
            <ul>{tracks.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className="ev-reg">
            <PlainQr rows={SITE_QR} className="ev-qr" bare color="#1b2f9e" />
            <p><b>Register by 19 Dec</b><br />buildathon.studio1hq.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Submissions live: Victoria Memorial at dusk, one headline, a glass panel with the deadline and QR. Feed (4:5) or story (9:16).
 *  extended: the same post for the deadline extension, on a deep pink dotted, contoured sky. */
function SubmissionsLive({ story = false, extended = false }: { story?: boolean; extended?: boolean }) {
  return (
    <div className={["sl", story && "sl-story", extended && "sl-ext"].filter(Boolean).join(" ")}>
      {extended && <div className="sl-dots" />}
      <div className="sl-sun" />
      <img src="/social/topo.svg" alt="" className="sl-topo" />
      <img src="/social/victoria-cutout.png" alt="Victoria Memorial, Kolkata" className="sl-pic" />
      <div className="sl-shade" />
      <span className="lh-pill ms-pill sl-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition sl-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <p className="sl-kick">{extended ? "Round 1 · Deadline extended" : "Round 1 · Online build"}</p>
      <h1 className="sl-head">{extended ? <>Deadline<br />extended.</> : <>Submissions<br />are live.</>}</h1>
      <section className="sl-panel">
        <div>
          <p className="sl-k">{extended ? "Submissions and registrations close" : "Submit your project by"}</p>
          <p className="sl-date"><Icon name="calendar" size={64} strokeWidth={1.6} className="sl-cal" />{extended ? "20 December" : "19 December"}</p>
          <p className="sl-url">{extended ? <>Portals close at <b>11:59 PM IST</b> · buildathon.studio1hq.com</> : "buildathon.studio1hq.com"}</p>
        </div>
        <div className="sl-qrbox">
          <PlainQr rows={SUBMIT_QR} className="sl-qr" bare color="#ffffff" />
          <span>Scan to submit</span>
        </div>
      </section>
    </div>
  );
}


/** Pink "competition" poster: magenta striped panel on the left, pink duotone Victoria Memorial on the right. */
function PinkPoster({ theme = "green" }: { theme?: "green" | "red" }) {
  const tx = theme === "red" ? "pkr" : "pkg";
  return (
    <div className={`so pk pk-${theme}`}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&family=Saira+Condensed:wght@600;700;800;900&family=Archivo:wght@400;500;600;700&display=swap');`}</style>
      <div className="pk-photo pkg-photo" aria-hidden>
        <img src={`/social/${tx}-photo.webp`} alt="" />
      </div>
      <div className="pk-panel pkg-panel" aria-hidden>
        <div className="pk-glow" />
      </div>
      <img src={`/social/${tx}-pixels.png`} alt="" className="pkg-pixels" aria-hidden />
      <span className="pk-edge" aria-hidden />

      <h1 className="pk-title pkg-logo">
        <img src="/social/buildathon-word.png" alt="Buildathon" />
        <span className="pkx-by">
          by <img src="/studio1-logo.svg" alt="Studio1" />
        </span>
      </h1>
      <div className="pkx-sponsor">
        <span>Powered by</span>
        <span className="pkx-gen">
          <img src="/social/geniffy-mark-white.png" alt="" />
          <img src="/social/geniffy-wordmark-white.png" alt="Geniffy" />
        </span>
      </div>
      <p className="pk-edition">
        <b>2026</b> edition<i /> hybrid hackathon
      </p>

      <div className="pk-ribbon">
        <span>Build it in one week. Ship it live in one day.</span>
      </div>

      <div className="pk-box">
        <i className="pk-tick pk-tl" />
        <i className="pk-tick pk-br" />
        <p>
          Teams of two pick a real problem statement, put Geniffy at the core and ship a working product. One week online, then the top teams build live in Kolkata.
        </p>
        <span className="pk-box-bar" aria-hidden>
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="pk-register">
        <span>
          Register now at : <b>buildathon.studio1hq.com</b>
        </span>
        <i aria-hidden />
        <i aria-hidden />
      </div>

      <div className="pkr-dates">
        <div className="pkr-chip">
          <span className="pkr-chip-in">
            <b>12 – 19 Dec</b>
            <span>Round 1</span>
            <em>Online build</em>
          </span>
        </div>
        <div className="pkr-chip">
          <span className="pkr-chip-in">
            <b>19 Dec</b>
            <span>Submissions</span>
            <em>Final project deadline</em>
          </span>
        </div>
        <div className="pkr-chip pkr-hot">
          <span className="pkr-chip-in">
            <b>26 Dec</b>
            <span>Round 2</span>
            <em>Buildathon day · RERF</em>
          </span>
        </div>
      </div>
      <div className="pkr-flare" aria-hidden />

      <div className="pk-qr">
        <PlainQr rows={SITE_QR} className="pk-qr-code" bare color="#ffffff" />
        <span>
          Scan to
          <br />
          register
        </span>
      </div>

      <div className="pk-prize">
        <span className="pk-prize-k">Prize pool</span>
        <span className="pk-prize-v">₹20,000+</span>
        <span className="pkx-incl">
          <span className="pkx-it">
            <svg viewBox="0 0 24 24" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3 6.2c-.5-.9-1.6-1.4-3-1.4-1.7 0-3 .8-3 2.1 0 2.9 6 1.5 6 4.3 0 1.3-1.3 2.1-3 2.1-1.5 0-2.6-.6-3.1-1.6M12 6.2v1.6m0 8.6v1.6" /></svg>
            Credits
          </span>
          <span className="pkx-it">
            <svg viewBox="0 0 24 24" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M4 11h16v10H4zM3 7h18v4H3zm9 0v14M12 7c-1.5-3-5-3.5-5.5-1.5S9 7 12 7zm0 0c1.5-3 5-3.5 5.5-1.5S15 7 12 7z" /></svg>
            Goodies
          </span>
          <span className="pkx-it">
            <svg viewBox="0 0 24 24" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M8.5 3 4 5.5 2.5 10l3 1.2V21h13v-9.8l3-1.2L20 5.5 15.5 3c-.6 1.6-1.9 2.5-3.5 2.5S9.1 4.6 8.5 3z" /></svg>
            Swag
          </span>
          <span className="pkx-it">
            <svg viewBox="0 0 24 24" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v3m-4 4h8m-6.5 0 .8-4h3.4l.8 4" /></svg>
            Prizes
          </span>
        </span>
        <span className="pkx-opp">
          <svg viewBox="0 0 24 24" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M3 8h18v12H3zM8 8V5h8v3M3 13h18M10 13v2h4v-2" /></svg>
          Career opportunities at Studio1
        </span>
      </div>

      <div className="pkx-foot">
        <span>
          <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.3l4.4 5.9zm-1.1 18h1.7L6.3 3.9H4.5z" /></svg>
          @Studio1HQ
        </span>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.4h-4v-4.8c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4z" /></svg>
          /studio1hq
        </span>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-9.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" /></svg>
          @studio1_hq
        </span>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-9 9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></svg>
          studio1hq.com
        </span>
      </div>

      <span className="pk-bin" aria-hidden>
        01 0110 1001
        <br />
        11 0010 0111
        <br />
        10 1101 0010
      </span>
    </div>
  );
}


/** Buildathon day schedule, rundown style, 1080 x 1350: dark paper card, "by Studio1" at the top, a coloured time
 *  block beside each cream row (hack time in yellow), the judges' faces on the judging rows, and the Buildathon
 *  wordmark at the foot. */
const RUNDOWN: { time: string; title: string; color: string; judges?: boolean; hl?: boolean }[] = [
  { time: "10:00", title: "Registration & check-in", color: "#f26a1b" },
  { time: "10:30", title: "Inauguration", color: "#2f8cff" },
  { time: "11:00", title: "Hack time begins", color: "#2fbf4a", hl: true },
  { time: "12:00", title: "First judging & feedback", color: "#5b4bdb", judges: true },
  { time: "01:00", title: "Lunch break", color: "#ff6fa8" },
  { time: "04:00", title: "Submissions close", color: "#f26a1b" },
  { time: "04:00", title: "Final judging", color: "#2f8cff", judges: true },
  { time: "05:00", title: "Closing ceremony & prizes", color: "#2fbf4a" },
];
const RD_FACES = ["#2f8cff", "#f26a1b", "#5b4bdb", "#2fbf4a", "#ffc72c"];

/** Top community partners by registrations brought in, 1080 x 1350, in the agenda poster's style.
 *  Ranks only: the sign-up counts are left off on purpose. */
const TOP_COMMUNITIES: { name: string; logo: string; color: string; width: number }[] = [
  { name: "IEI Students' Chapter ECE", logo: "/sponsors/iei-students-chapter-ece.webp", color: "#ffc72c", width: 990 },
  { name: "ACM Student Chapter FIEM", logo: "/sponsors/fiem-acm-student-chapter.webp", color: "#f4ecdc", width: 940 },
  { name: "Titanium Robotics Community", logo: "/sponsors/titanium-robotics-community.webp", color: "#9ff0dc", width: 890 },
];
/** Instagram post, 1080 x 1350: the top community partners, in the same system as the 200+ post
 *  (wordmark pill, edition, pixel kicker, big headline, contour lines), on a petrol ground. Ranks only. */
function TopCommunities() {
  return (
    <div className="so ms tcm">
      <svg className="ms-contour" viewBox="0 0 1080 1350" aria-hidden>
        <defs>
          <filter id="tcm-soft">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <mask id="tcm-gaps" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1350">
            <rect width="1080" height="1350" fill="#fff" />
            <g fill="#4a4a4a" filter="url(#tcm-soft)">
              {[[64, 48, 547, 123], [877, 54, 139, 118], [68, 236, 740, 70], [56, 300, 540, 250], [64, 560, 520, 110], [0, 690, 1010, 480], [64, 1200, 960, 110]].map(([x, y, w, h], i) => (
                <rect key={i} x={x} y={y} width={w} height={h} rx={18} />
              ))}
            </g>
          </mask>
        </defs>
        <g mask="url(#tcm-gaps)">
          <image href="/social/topo.svg" x="0" y="0" width="1080" height="1350" />
        </g>
      </svg>
      <span className="lh-pill ms-pill">
        <Wordmark size="small" />
      </span>
      <span className="ms-edition">
        <b>2026</b>
        <em>EDITION</em>
      </span>
      <p className="ms-meet">
        Community partners <i aria-hidden />
      </p>
      <h1 className="tcm-head">
        Top <span>3</span>
      </h1>
      <p className="tcm-word">communities</p>
      <ol className="tcm-list">
        {TOP_COMMUNITIES.map((c, i) => (
          <li key={c.name} className="tcm-row" style={{ width: c.width, background: c.color }}>
            <span className="tcm-logo">
              <img src={c.logo} alt="" />
            </span>
            <span className="tcm-name">{c.name}</span>
            <span className="tcm-rank" style={{ boxShadow: `0 0 0 9px ${c.color}` }}>
              {i + 1}
            </span>
          </li>
        ))}
      </ol>
      <div className="ms-foot tcm-foot">
        <span>
          <b>Thank you for bringing your builders.</b>
        </span>
        <span className="tcm-site">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
          </svg>
          buildathon.studio1hq.com
        </span>
      </div>
    </div>
  );
}

/** Printable A4 sticker sheet on a grey-black ground: die-cut stickers of the site's own artwork, none overlapping. */
type Stk = { x: number; y: number; w?: number; r?: number } & ({ kind: "vox"; sprite: keyof typeof sprites } | { kind: "img"; src: string } | { kind: "pill" });
const STICKERS: Stk[] = [
  { kind: "img", src: "/social/buildathon-voxel-word.png", w: 620, x: 87, y: 120, r: -3 },
  { kind: "img", src: "/studio1-logo.svg", w: 320, x: 96, y: 396, r: -4 },
  { kind: "vox", sprite: "trophy", w: 190, x: 500, y: 330, r: 6 },
  { kind: "pill", x: 100, y: 548, r: -3 },
  { kind: "vox", sprite: "rainbow", w: 250, x: 96, y: 846, r: 5 },
  { kind: "vox", sprite: "smiley", w: 184, x: 506, y: 820, r: -7 },
];

/** Die-cut: grow the artwork's silhouette, round it off and fill it white, under the artwork itself. */
function DieCut({ id, r, bridge = 0 }: { id: string; r: number; bridge?: number }) {
  return (
    <filter id={id} x="-25%" y="-40%" width="150%" height="180%" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={r + bridge} result="wide" />
      {/* grow past small gaps, then shrink back: one even border that closes gaps without getting wider */}
      <feMorphology in="wide" operator="erode" radius={bridge} result="grow" />
      {/* soften, then threshold: the white edge traces each shape's own curves */}
      <feGaussianBlur in="grow" stdDeviation={r / 2.5} result="soft" />
      <feComponentTransfer in="soft" result="cut">
        <feFuncA type="discrete" tableValues="0 1" />
      </feComponentTransfer>
      {/* a hairline grey edge round the white, like a printed kiss-cut */}
      <feMorphology in="cut" operator="dilate" radius="1.2" result="edgeShape" />
      <feFlood floodColor="#cfcfd6" />
      <feComposite in2="edgeShape" operator="in" result="edge" />
      <feFlood floodColor="#ffffff" />
      <feComposite in2="cut" operator="in" result="paper" />
      <feMerge>
        <feMergeNode in="edge" />
        <feMergeNode in="paper" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  );
}

/** "Buildathon by Studio1" as a die-cut sticker: the white edge is carved round the letters and the
 *  Studio1 logo (true colours), one connected piece. Rendered on transparency for a PNG export. */
function LockupSticker({ scale = 1 }: { scale?: number }) {
  const id = `lk-cut-${String(scale).replace(".", "-")}`;
  return (
    <span className="lks" style={{ fontSize: 100 * scale }}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <defs>
          <DieCut id={id} r={14 * scale} bridge={10 * scale} />
        </defs>
      </svg>
      <span className="lks-in" style={{ filter: `url(#${id})` }}>
        <span className="lks-word" aria-label="Buildathon">
          Bui<span className="px-letter">l</span>dat<span className="px-letter">h</span>on
        </span>
        <span className="lks-by">
          by <img src="/studio1-logo.svg" alt="Studio1" />
        </span>
      </span>
    </span>
  );
}

function StickerSheet() {
  return (
    <div className="stk-sheet">
      <style>{`@page { size: 210mm 297mm; margin: 0 } html, body { margin: 0 !important; background: #1d1d20 !important; }`}</style>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <defs>
          <DieCut id="stk-cut" r={10} bridge={8} />
          <DieCut id="stk-cut-s1" r={11} bridge={6} />
        </defs>
      </svg>
      {STICKERS.map((s, i) => {
        const style = { left: s.x, top: s.y, width: s.w, transform: `rotate(${s.r ?? 0}deg)` };
        if (s.kind === "pill")
          return (
            <span key={i} className="stk stk-lift" style={style}>
              <LockupSticker scale={0.8} />
            </span>
          );
        const s1 = s.kind === "img" && s.src.includes("studio1");
        return (
          <span key={i} className="stk stk-lift" style={style}>
            <span className="stk-in" style={{ filter: `url(#${s1 ? "stk-cut-s1" : "stk-cut"})` }}>
              {s.kind === "vox" ? <Voxel sprite={sprites[s.sprite] as Sprite} /> : <img src={s.src} alt="" />}
            </span>
          </span>
        );
      })}
    </div>
  );
}

function RundownSchedule() {
  const faces = judges.filter((j) => j.photo);
  return (
    <div className="sl rd">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');`}</style>
      <img src="/social/topo.svg" alt="" className="rd-topo" />
      <span className="rd-paper" aria-hidden />
      <div className="rd-top">
        <span className="rd-brand">
          <span className="rd-word" role="img" aria-label="Buildathon" />
          <span className="rd-by">
            by <img className="rd-s1" src="/studio1-logo-on-dark.svg" alt="Studio1" />
          </span>
        </span>
        <span className="rd-ed">
          <b>2026</b>
          <em>Edition</em>
        </span>
      </div>
      <h1 className="rd-title">
        <span className="rd-head">
          <span className="rd-brace" aria-hidden>{"{"}</span>
          Agenda
          <span className="rd-brace" aria-hidden>{"}"}</span>
        </span>
      </h1>
      <ul className="rd-list">
        {RUNDOWN.map((r) => (
          <li key={r.title} className="rd-row">
            <span className="rd-time" style={{ background: r.color }}>{r.time}</span>
            <span className={r.hl ? "rd-label rd-hl" : "rd-label"}>
              {r.title}
              {r.judges && (
                <span className="rd-faces" aria-hidden>
                  {faces.map((j, i) => (
                    <img key={j.name} src={j.photo!.replace(".webp", "-cut.webp")} alt="" style={{ background: RD_FACES[i % RD_FACES.length] }} />
                  ))}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
      <div className="rd-foot">
        <span className="rd-loc">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 21.5s-7-6.1-7-11.8a7 7 0 0 1 14 0c0 5.7-7 11.8-7 11.8Z" />
            <circle cx="12" cy="9.7" r="2.6" />
          </svg>
          RERF, Barrackpore, Kolkata
        </span>
        <span className="rd-loc">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
            <path d="M3.5 10h17M8 3v4M16 3v4" />
          </svg>
          26 December 2026
        </span>
        <span className="rd-loc rd-site">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9Z" />
          </svg>
          buildathon.studio1hq.com
        </span>
      </div>
    </div>
  );
}

/** Buildathon day schedule in the pink poster style: wordmark + "Schedule", dotted itinerary, socials, silver Studio1 mark. */
const PINK_SCHEDULE: [string, string][] = [
  ["Registration and check-in", "10:00 – 10:30 AM"],
  ["Inauguration", "10:30 – 11:00 AM"],
  ["Hack time", "11:00 AM – 4:00 PM"],
  ["First judging and feedback", "12:00 PM"],
  ["Lunch break", "1:00 – 1:45 PM"],
  ["Submissions close", "4:00 PM"],
  ["Final judging", "4:00 – 5:00 PM"],
  ["Closing ceremony", "5:00 PM onwards"],
];
function PinkSchedule() {
  return (
    <div className="so pk pks">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&family=Saira+Condensed:wght@600;700;800;900&family=Archivo:wght@400;500;600;700&display=swap');`}</style>
      <div className="pks-bg" aria-hidden>
        <div className="pk-stripes" />
        <div className="pks-glow" />
      </div>
      <span className="pks-frame" aria-hidden />
      <span className="pks-frame-l" aria-hidden />

      <div className="pks-head">
        <Wordmark size="giant" />
        <span className="pks-sub">Schedule</span>
      </div>
      <p className="pks-meta">
        <b>26 December 2026</b>
        <i />
        RERF, Barrackpore, Kolkata
      </p>

      <div className="pks-panel">
        <ul>
          {PINK_SCHEDULE.map(([t, time]) => (
            <li key={t} className={t === "Lunch break" ? "pks-meal" : undefined}>
              <span className="pks-t">{t}</span>
              <span className="pks-dots" aria-hidden />
              <span className="pks-time">{time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pks-social">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
          </svg>
          STUDIO1HQ
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9Z" />
          </svg>
          BUILDATHON.STUDIO1HQ.COM
        </span>
      </div>
      <div className="pks-mark" role="img" aria-label="Studio1">
        <span className="pks-silver" />
      </div>
    </div>
  );
}

/** Buildathon day schedule: navy itinerary style (grainy royal-blue card, dotted leaders, dashed frame). */
function NavySchedule() {
  return (
    <div className="nvs">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Saira+Condensed:wght@900&display=swap');`}</style>
      <span className="nvs-frame" aria-hidden />
      <div className="nvs-head">
        <span className="nvs-logo" role="img" aria-label="Buildathon" />
        <span className="nvs-by">
          by <span className="nvs-s1" role="img" aria-label="Studio1" />
        </span>
        <span className="nvs-sub">Schedule</span>
      </div>
      <p className="nvs-ed">
        <b>2026</b>
        <em>
          {"EDITION".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </em>
      </p>
      <div className="nvs-card">
        <ul>
          {PINK_SCHEDULE.map(([t, time]) => (
            <li key={t}>
              <span className="nvs-t">{t}</span>
              <span className="nvs-dots" aria-hidden />
              <span className="nvs-time">{time}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="nvs-social">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4.2" />
            <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
          </svg>
          STUDIO1_HQ
        </span>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.3l4.4 5.9zm-1.1 18h1.7L6.3 3.9H4.5z" />
          </svg>
          STUDIO1HQ
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9Z" />
          </svg>
          BUILDATHON.STUDIO1HQ.COM
        </span>
      </div>
      <span className="nvs-mark" role="img" aria-label="Studio1" />
    </div>
  );
}

/** "Find your duo" reel: eight still scenes (1080x1920), animated and cut together with ffmpeg. */
function ReelScene({ n }: { n: number }) {
  const cap = (t: string) => <p className="rl-cap">{t}</p>;
  if (n === 8)
    return (
      <div className="rl rl-end">
        <span className="rl-word" role="img" aria-label="Buildathon" />
        <span className="rl-by">
          by <span className="rl-s1" role="img" aria-label="Studio1" />
        </span>
        <p className="rl-kick">This December, find your duo.</p>
        <PlainQr rows={SITE_QR} className="rl-qr" bare color="#0b0b0b" />
        <p className="rl-reg">Register now</p>
        <p className="rl-url">buildathon.studio1hq.com</p>
        <p className="rl-dates">Teams of two · 12 – 26 December · Kolkata</p>
      </div>
    );
  return (
    <div className={`rl rl-${n}`}>
      <div className="rl-grain" aria-hidden />
      {n === 1 && (
        <>
          <img src="/social/victoria-cutout.png" alt="" className="rl-vm" />
          <Voxel sprite={sprites.star} unit={7} className="rl-v rl-a" />
          <Voxel sprite={sprites.star} unit={5} className="rl-v rl-b" />
          {cap("This December…")}
        </>
      )}
      {n === 2 && (
        <>
          <Voxel sprite={sprites.smiley} unit={30} className="rl-v rl-mid" />
          {cap("Every Peter")}
        </>
      )}
      {n === 3 && (
        <>
          <Voxel sprite={sprites.smiley} unit={20} className="rl-v rl-p1" />
          <Voxel sprite={sprites.heart} unit={13} className="rl-v rl-p2" />
          <Voxel sprite={sprites.smiley} unit={20} className="rl-v rl-p3" />
          {cap("needs a Ned.")}
        </>
      )}
      {n === 4 && (
        <>
          <Voxel sprite={sprites.team} unit={46} className="rl-v rl-mid" />
          {cap("Find your duo.")}
        </>
      )}
      {n === 5 && (
        <>
          <p className="rl-two">2</p>
          {cap("Teams of two.")}
        </>
      )}
      {n === 6 && (
        <>
          <Voxel sprite={sprites.tv} unit={24} className="rl-v rl-mid" />
          {cap("One week online.")}
        </>
      )}
      {n === 7 && (
        <>
          <img src="/venue/rerf-campus.webp" alt="" className="rl-photo" />
          {cap("One day live.")}
        </>
      )}
    </div>
  );
}

export default async function Social({
  searchParams,
}: {
  searchParams: Promise<{ asset?: string }>;
}) {
  const { asset = "register" } = await searchParams;

  if (asset === "ig-partners")
    return (
      <IgCall
        word="Community partners"
        giant={["Comm", "unity"]}
        lines={[
          <>
            Bring your community to <b>the build.</b>
          </>,
        ]}
        tags={["Reach", "Access"]}
        c1="#1f6fe0"
        c2="#f5b81c"
        k1="B"
        k2="Y"
        apply="buildathon.studio1hq.com/community-partners"
        fit={[
          { size: 352, y: 290 },
          { size: 452, y: 625 },
        ]}
      />
    );
  if (asset === "ig-sponsors")
    return (
      <IgCall
        word="Sponsors"
        giant={["Spon", "sors"]}
        lines={[
          <>
            Back the people <b>who build.</b>
          </>,
        ]}
        tags={["Reach", "Talent"]}
        c1="#f26a1b"
        c2="#1f6fe0"
        k1="o"
        k2="B"
        apply="buildathon.studio1hq.com/sponsors"
        fit={[
          { size: 476, y: 420 },
          { size: 595, y: 747 },
        ]}
      />
    );
  if (asset === "ig-kolkata") return <IgKolkata />;
  if (asset === "ig-kolkata-blue") return <IgKolkata blue />;
  if (asset === "ig-problems-live") return <IgProblemsLive />;
  if (asset === "ig-problems-flat") return <IgProblemsFlat />;
  if (asset === "web-card") return <WebCard />;
  if (asset === "story-cat") return <StoryCat />;
  if (asset === "prize-tickets") return <PrizeTickets />;
  if (asset === "idv5-participant") return <IdCardHm />;
  if (asset.startsWith("idv6-judge-")) return <JudgeId slug={asset.slice("idv6-judge-".length)} />;
  if (asset.startsWith("idv7-judge-")) return <JudgeIdV7 slug={asset.slice("idv7-judge-".length)} />;
  if (asset.startsWith("idv9-judge-")) return <JudgeIdV9 slug={asset.slice("idv9-judge-".length)} />;
  if (asset === "idv9-participant") return <ParticipantIdV9 slug="souradeep" />;
  if (asset.startsWith("idv9-participant-")) return <ParticipantIdV9 slug={asset.slice(17)} />;
  if (asset === "lanyard-strip") return <LanyardStrip />;
  if (asset.startsWith("idv9-core-")) return <CoreTeamId slug={asset.slice("idv9-core-".length)} />;
  if (asset.startsWith("idv9-org-")) return <OrgIdV9 slug={asset.slice("idv9-org-".length)} />;
  if (asset === "submissions-closed") return <ClosedPost />;
  if (asset.startsWith("judge-v2-")) return <JudgePostV2 slug={asset.slice("judge-v2-".length)} />;
  if (asset.startsWith("judge-post-")) return <JudgePost slug={asset.slice("judge-post-".length)} />;
  if (asset.startsWith("idv4-")) {
    const [, role, person] = asset.split("-");
    if (role in ROLES) return <IdCardV4 role={role as Role} person={person} />;
  }
  if (asset.startsWith("idv3-")) {
    const [, role, person] = asset.split("-");
    if (role in ROLES) return <IdCardV3 role={role as Role} person={person} />;
  }
  if (asset.startsWith("mockv2-")) {
    const [, role, person] = asset.split("-");
    if (role in ROLES) return <V2Mockup role={role as Role} person={person} />;
  }
  if (asset.startsWith("idv2-")) {
    const [, role, person] = asset.split("-");
    if (role in ROLES) return <IdCardV2 role={role as Role} person={person} />;
  }
  if (asset.startsWith("idc-")) {
    const [, role, person] = asset.split("-");
    if (role === "mockup") return <IdMockup />;
    if (role in ROLES)
      return <IdCardEvent role={role as Role} person={person} />;
  }
  if (asset === "luma-kolkata-white") return <LumaKolkata />;
  if (asset === "luma-kolkata-blue") return <LumaKolkata blue />;
  if (asset === "gform-header") return <GformHeader />;
  if (asset === "ig-registrations") return <IgRegistrations />;
  if (asset === "ig-registrations-green") return <IgRegistrations green />;
  if (asset === "meet-all-community") return <MeetAllCommunity />;
  if (asset === "discord-1200") return <DiscordMilestone />;
  if (asset === "venue-drop") return <VenueDrop />;
  if (asset === "venue-reveal") return <VenueReveal />;
  if (asset === "swag-drop") return <SwagDrop />;
  if (asset === "collage") return <CollagePoster />;
  if (asset === "collage-story") return <CollagePoster story />;
  if (asset === "results") return <ResultsPoster />;
  if (asset === "cert-participant-badge") return <CertParticipantBadge />;
  if (asset === "cert-participant-contour") return <CertParticipantContour />;
  if (asset === "cert-participant-contour-sharp") return <CertParticipantContourSharp />;
  if (asset === "banner-rollup") return <RollupBanner />;
  if (asset === "banner-rollup-a3") return <RollupBanner clean a3 />;
  if (asset === "banner-rollup-v2") return <RollupBanner clean />;
  if (asset === "cert-top25") return <CertTop25 />;
  if (asset === "cert-winner-1") return <CertWinner place={1} />;
  if (asset === "cert-winner-2") return <CertWinner place={2} />;
  if (asset === "cert-winner-3") return <CertWinner place={3} />;
  if (asset === "cert-participant-mosaic") return <CertParticipantMosaic />;
  if (asset === "cert-participant-band") return <CertParticipantBand />;
  if (asset === "results-cover") return <ResultsCover />;
  if (asset === "results-notice") return <ResultsNotice />;
  if (asset === "results-top30") return <ResultsTop30 />;
  if (asset === "results-teams") return <ResultsTeams />;
  if (asset === "results-qr") return <ResultsQr />;
  if (asset === "swiss") return <SwissPoster />;
  if (asset === "swiss-story") return <SwissPoster story />;
  if (asset === "event-feed") return <EventPoster />;
  if (asset.startsWith("reel-")) return <ReelScene n={Number(asset.slice(5))} />;
  if (asset === "pink-feed" || asset === "event-green") return <PinkPoster theme="green" />;
  if (asset === "pink-schedule" || asset === "day-schedule") return <NavySchedule />;
  if (asset === "rundown" || asset === "schedule-rundown") return <RundownSchedule />;
  if (asset === "top-communities") return <TopCommunities />;
  if (asset === "nyh-postcard") return <NyhPostcard />;
  // the website's card: blank for the share picture, addressed for the link preview
  if (asset === "nyh-card" || asset === "nyh-card-og") return <div style={{ "--u": "1px" } as React.CSSProperties}><NyhPostcard visit="buildathon.studio1hq.com" to={asset === "nyh-card" ? "" : "Everyone who builds"} /></div>;
  if (asset === "stickers") return <StickerSheet />;
  if (asset === "sticker-lockup") return <div className="lks-page"><LockupSticker scale={2} /></div>;
  if (asset === "submissions-feed") return <SubmissionsLive />;
  if (asset === "submissions-story") return <SubmissionsLive story />;
  if (asset === "submissions-extended-feed") return <SubmissionsLive extended />;
  if (asset === "submissions-extended-story") return <SubmissionsLive story extended />;
  if (asset === "event-story") return <EventPoster story />;
  if (asset.startsWith("meet-")) {
    const contour = asset.endsWith("-contour");
    const id = asset.slice(5).replace(/-contour$/, "");
    if (MEET[id]) return <MeetSponsor id={id} contour={contour} />;
  }
  if (asset === "sp-partners")
    return (
      <SpCall
        call="Call for community partners"
        apply="buildathon.studio1hq.com/community-partners"
        title={
          <>
            Bring your community to the <span className="px-letter">b</span>
            uild.
          </>
        }
        body="Run a tech club, a college chapter or a developer community? Partner with Buildathon 2026 by Studio1."
        cards={[
          {
            icon: "heart",
            title: "Reach",
            text: "Your community featured on the site and socials",
          },
          {
            icon: "star",
            title: "Access",
            text: "Seats for your members at the final day",
          },
          {
            icon: "trophy",
            title: "Credit",
            text: "Logo and shout-outs at the closing ceremony",
          },
        ]}
      />
    );
  if (asset === "sp-sponsors")
    return (
      <SpCall
        flip
        call="Call for sponsors"
        apply="buildathon.studio1hq.com/sponsors"
        title={
          <>
            Back the people who <span className="px-letter">b</span>uild.
          </>
        }
        body="Buildathon 2026 by Studio1 brings developers, designers and students together to ship open-source projects. Put your brand in front of them."
        cards={[
          {
            icon: "heart",
            title: "Reach",
            text: "Logo on the site, socials and stage",
          },
          { icon: "team", title: "Talent", text: "Meet builders who ship" },
          {
            icon: "gift",
            title: "Product",
            text: "Get your tools into real projects",
          },
        ]}
      />
    );
  if (asset === "luma-judges") return <LumaJudges />;
  if (asset === "form-judges") return <FormJudges />;
  if (asset === "luma") return <LumaCover />;
  if (asset === "luma-people") return <LumaPeople />;

  if (asset === "partners") {
    return (
      <CallPoster
        tiles={CROWD.map((rows, i) => (
          <Pix key={i} rows={rows} />
        ))}
        word="COMMUNITY"
        tone="blue"
        s1="CALL FOR"
        s2="PARTNERS"
        title="Buildathon 2026"
        sub="Bring your community to the build"
        meta={["12 – 26 Dec 2026", "Hybrid"]}
        qr="Scan to apply"
      />
    );
  }

  if (asset === "sponsors") {
    const logo = (src: string, alt: string) => (
      <img src={src} alt={alt} className="cp-brand" />
    );
    const empty = <span className="cp-empty">YOUR LOGO</span>;
    return (
      <CallPoster
        tiles={[
          logo("/sponsors/geniffy.webp", "Geniffy"),
          empty,
          logo("/sponsors/taku.svg", "Taku"),
          empty,
          empty,
          empty,
          empty,
          empty,
          empty,
          empty,
          empty,
          empty,
        ]}
        word="SPONSORS"
        tone="orange"
        s1="CALL FOR"
        s2="2026"
        title="Back the people who build"
        sub="Reach developers shipping open source"
        meta={["Buildathon 2026", "12 – 26 Dec"]}
        qr="Scan to sponsor"
      />
    );
  }

  // ---------- Carousel: six slides, everything centred ----------

  if (asset === "c1") {
    return (
      <Page className="so-cover2">
        <PixelGlow corner="tl" colours={GLOW_BLUE} />
        <PixelGlow corner="tr" colours={GLOW_WARM} />
        <div className="so-cover-head">
          <p className="so-kicker">
            Hack online. Build live. Ship open source.
          </p>
          <Wordmark />
          <Tag>{site.dateLine}</Tag>
          <p className="so-lede">
            A free, hybrid hackathon for teams of two. Hack online, ship an
            open-source project, then build and demo live on the final day.
          </p>
        </div>
        <div className="so-art" aria-hidden>
          <Voxel sprite={sprites.gear} className="a-gear" />
          <Voxel sprite={sprites.heart} className="a-heart" />
          <Voxel sprite={sprites.smiley} className="a-smiley" />
          <Voxel sprite={sprites.trophy} className="a-trophy" />
          <Voxel sprite={sprites.rocket} className="a-rocket" />
          <Voxel sprite={sprites.coins} className="a-coins" />
        </div>
      </Page>
    );
  }

  if (asset === "c2") {
    return (
      <Page className="so-left">
        <Accent sprite={sprites.rocket} className="ac-tr" />
        <div className="so-prose">
          <p className="so-q">
            So, what is <mark>Buildathon</mark>?
          </p>
          <p className="so-lead">
            <b>Buildathon 2026</b> is a <em>free, hybrid hackathon</em> by
            Studio1 that runs from <em>12 to 26 December 2026</em>.
          </p>
          <div>
            <p className="so-lead">Teams of two</p>
            <ul className="so-dash">
              <li>hack online for one week,</li>
              <li>ship an open-source project, and</li>
              <li>build and demo live if shortlisted.</li>
            </ul>
          </div>
          <p className="so-fine">
            Open to students, professionals and hobbyists. Everything you build
            is <b>released as open source</b>.
          </p>
        </div>
        <Foot />
      </Page>
    );
  }

  if (asset === "c3") {
    return (
      <Page className="so-c">
        <Accent sprite={sprites.star} className="ac-tr" />
        <div className="so-stack">
          <h2 className="so-h2">Why Buildathon</h2>
          <ul className="so-why so-why-v2">
            <li>
              <Voxel sprite={sprites.rocket} className="so-ico" />
              <b>Ship something real</b>
              <span>Go from idea to working project in one week</span>
            </li>
            <li>
              <Voxel sprite={sprites.heart} className="so-ico" />
              <b>Build in the open</b>
              <span>An open-source project for your portfolio</span>
            </li>
            <li>
              <Voxel sprite={sprites.star} className="so-ico" />
              <b>Get noticed</b>
              <span>Demo to judges, mentors and the Studio1 team</span>
            </li>
            <li>
              <Voxel sprite={sprites.team} className="so-ico" />
              <b>Meet builders</b>
              <span>Team up and grow with the community</span>
            </li>
          </ul>
        </div>
        <Foot />
      </Page>
    );
  }

  if (asset === "c4") {
    return (
      <Page className="so-c">
        <Accent sprite={sprites.trophy} className="ac-tr" />
        <div className="so-stack">
          <h2 className="so-h2">Perks</h2>
          <div className="so-pool so-pool-row">
            <Voxel sprite={sprites.coins} className="so-ico-lg" />
            <div>
              <b>₹20,000+</b>
              <span>Prize pool for the top three teams</span>
            </div>
          </div>
          <ul className="so-perks so-perks-row">
            <li>
              <Voxel sprite={sprites.team} className="so-ico" />
              <div>
                <b>Career opportunities</b>
                <span>Studio1 is hiring</span>
              </div>
            </li>
            <li>
              <Voxel sprite={sprites.shirt} className="so-ico" />
              <div>
                <b>Goodies & swag</b>
                <span>For every finalist</span>
              </div>
            </li>
            <li>
              <Voxel sprite={sprites.medal} className="so-ico" />
              <div>
                <b>Certificates</b>
                <span>For every participant</span>
              </div>
            </li>
            <li>
              <Voxel sprite={sprites.pizza} className="so-ico" />
              <div>
                <b>Meals</b>
                <span>All through the final day</span>
              </div>
            </li>
          </ul>
        </div>
        <Foot />
      </Page>
    );
  }

  if (asset === "c5") {
    return (
      <Page className="so-c">
        <Accent sprite={sprites.calendar} className="ac-tr" />
        <div className="so-stack">
          <h2 className="so-h2">Timeline</h2>
          <ol className="so-rail">
            {timeline.map((t, i) => (
              <li
                key={t.title}
                className={i === timeline.length - 1 ? "is-final" : undefined}
              >
                <span className="so-rail-date">{t.date}</span>
                <i aria-hidden />
                <b>{t.title}</b>
              </li>
            ))}
          </ol>
          <p className="so-note">{site.provisional}</p>
        </div>
        <Foot />
      </Page>
    );
  }

  if (asset === "c6") {
    return (
      <Page className="so-c">
        <div className="so-stack so-reg">
          <h2 className="so-h2">Register now</h2>
          <div className="so-qr-wrap">
            <BlockQr rows={SITE_QR} />
            <Voxel sprite={sprites.heart} className="qa qa-1" />
            <Voxel sprite={sprites.rocket} className="qa qa-2" />
            <Voxel sprite={sprites.star} className="qa qa-3" />
            <Voxel sprite={sprites.smiley} className="qa qa-4" />
          </div>
          <p className="so-qr-url">
            Scan or visit {site.url.replace(/^www\./, "")}
          </p>
          <span className="so-reg-btn">
            Register free · Deadline {site.registrationDeadline}
          </span>
        </div>
        <Foot />
      </Page>
    );
  }

  // Main poster: registrations open.
  return (
    <CallPoster
      tiles={[...CROWD.slice(4), ...CROWD.slice(0, 4)].map((rows, i) => (
        <Pix key={i} rows={rows} />
      ))}
      word="BUILDATHON"
      tone="blue"
      s1="REGISTRATIONS"
      s2="OPEN"
      title="Hack online. Build live."
      sub="Teams of two · Free · ₹20K+ in prizes"
      meta={["12 – 26 Dec 2026", `Register by ${site.registrationDeadline}`]}
      qr="Scan to register"
    />
  );
}

import type { CSSProperties } from "react";

/* ------------------------------------------------------------------
   Voxel renderer: turns a pixel sprite into 3D "toy brick" art.
   Each filled pixel becomes a block: a lit front face plus shaded
   right and bottom sides where no neighbour covers them.
   ------------------------------------------------------------------ */

export const PALETTE: Record<string, string> = {
  R: "#e8322b", // red
  O: "#ff8a1f", // orange
  o: "#f26a1b", // deep orange
  Y: "#ffc72c", // yellow
  y: "#ffb000", // amber
  G: "#2fbf4a", // green
  g: "#7dde3a", // lime
  B: "#2f8cff", // blue
  b: "#79c3ff", // sky
  D: "#1f5fd6", // deep blue
  V: "#5b4bdb", // violet
  K: "#2a2a2a", // ink
  k: "#5a3b22", // brown
  W: "#ffffff", // white
  w: "#e9edf2", // cloud
  L: "#d3d8df", // light grey (calendar date tiles)
  P: "#ff6fa8", // pink
  s: "#f7cfa6", // skin, light (pixel people)
  t: "#e0a872", // skin, tan
  u: "#b07443", // skin, brown
  e: "#7a4a2a", // skin, deep
};

export function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt)));
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

export type Sprite = string[];

/**
 * Oblique projection: each block shows its front face, its top face (lit)
 * and its right face (shaded), like toy bricks photographed from slightly
 * above and to the right.
 */
export function Voxel({
  sprite,
  unit = 12,
  depth = 0.5,
  className,
  style,
  title,
}: {
  sprite: Sprite;
  unit?: number;
  depth?: number;
  className?: string;
  style?: CSSProperties;
  title?: string;
}) {
  const h = sprite.length;
  const w = Math.max(...sprite.map((r) => r.length));
  const d = unit * depth;
  const at = (x: number, y: number) => {
    const c = sprite[y]?.[x];
    return c && c !== "." ? c : null;
  };

  const sides: React.ReactNode[] = [];
  const fronts: React.ReactNode[] = [];

  // Sides: paint from the far (top-right) blocks to the near (bottom-left) ones.
  for (let y = 0; y < h; y++) {
    for (let x = w - 1; x >= 0; x--) {
      const c = at(x, y);
      if (!c) continue;
      const col = PALETTE[c] ?? "#999";
      const X = x * unit;
      const Y = y * unit + d;
      if (!at(x, y - 1)) {
        sides.push(
          <polygon
            key={`t${x}-${y}`}
            points={`${X},${Y} ${X + unit},${Y} ${X + unit + d},${Y - d} ${X + d},${Y - d}`}
            fill={shade(col, 0.28)}
            stroke={shade(col, 0.1)}
            strokeWidth={0.6}
          />,
        );
      }
      if (!at(x + 1, y)) {
        sides.push(
          <polygon
            key={`r${x}-${y}`}
            points={`${X + unit},${Y} ${X + unit + d},${Y - d} ${X + unit + d},${Y + unit - d} ${X + unit},${Y + unit}`}
            fill={shade(col, -0.3)}
            stroke={shade(col, -0.38)}
            strokeWidth={0.6}
          />,
        );
      }
    }
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = at(x, y);
      if (!c) continue;
      const col = PALETTE[c] ?? "#999";
      const X = x * unit;
      const Y = y * unit + d;
      fronts.push(
        <g key={`f${x}-${y}`}>
          <rect x={X} y={Y} width={unit} height={unit} fill={col} stroke={shade(col, -0.14)} strokeWidth={0.8} />
          <rect x={X + 0.8} y={Y + 0.8} width={unit - 1.6} height={unit * 0.45} fill="#fff" opacity={0.14} />
        </g>,
      );
    }
  }

  return (
    <svg
      viewBox={`0 0 ${w * unit + d} ${h * unit + d}`}
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {sides}
      {fronts}
    </svg>
  );
}

/* ------------------------------------------------------------------
   Sprites
   ------------------------------------------------------------------ */

function fromFn(w: number, h: number, fn: (x: number, y: number) => string): Sprite {
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => fn(x, y)).join(""));
}

const rainbow = fromFn(17, 9, (x, y) => {
  const r = Math.hypot(x - 8, y - 8.6);
  const bands = ["R", "O", "Y", "G", "B", "V"];
  const i = Math.floor(8.6 - r);
  return i >= 0 && i < bands.length ? bands[i] : ".";
});

const gear = fromFn(15, 15, (x, y) => {
  const dx = x - 7, dy = y - 7;
  const r = Math.hypot(dx, dy);
  const a = Math.atan2(dy, dx);
  const tooth = Math.cos(a * 8) > 0.35;
  if (r < 2.3) return ".";
  if (r <= 5.2) return r < 3.6 ? "D" : "B";
  if (r <= 7.2 && tooth) return "b";
  return ".";
});

const smiley: Sprite = [
  "....YYYYY....",
  "..YYYYYYYYY..",
  ".YYYYYYYYYYY.",
  ".YYYYYYYYYYY.",
  "YYYkkYYYkkYYY",
  "YYkYYkYkYYkYY",
  "YYYYYYYYYYYYY",
  "yYkWWWWWWWkYy",
  "yykWWWWWWWkyy",
  "OyykRRRRRkyyO",
  ".OOykkkkkyOO.",
  ".OOOOyyyOOOO.",
  "....OOOOO....",
];

const cursor: Sprite = [
  "D.......",
  "DD......",
  "DbD.....",
  "DbbD....",
  "DbbbD...",
  "DbbbbD..",
  "DbbbbbD.",
  "DbbbbbbD",
  "DbbDDDDD",
  "DbD.Db..",
  "DD..DbD.",
  "D....DbD",
  ".....DD.",
];

const tv: Sprite = [
  "...K......K...",
  "....K....K....",
  ".....K..K.....",
  "KKKKKKKKKKKKKK",
  "KRROOYYGGBBVVK",
  "KRROOYYGGBBVVK",
  "KRROOYYGGBBVVK",
  "KRROOYYGGBBVVK",
  "KRROOYYGGBBVVK",
  "KKKKKKKKKKKgKK",
  "..KK......KK..",
];

const trophy: Sprite = [
  "YYYYYYYYYYY",
  "Y.YYYYyYY.Y",
  "Y.YYYyYYY.Y",
  ".YYYYYYYYy.",
  "..YYYYYYy..",
  "...YYYYy...",
  "....yyy....",
  ".....y.....",
  ".....y.....",
  "...ooooo...",
  "..KKKKKKK..",
  "..KKKKKKK..",
];

// Prize pool: a stack of gold coins beside one standing coin.
const coins: Sprite = [
  "yYYYYYy........",
  "ooooooo........",
  "yYYYYYy..yyyy..",
  "ooooooo.yYYYYy.",
  "yYYYYYyyYYooYYy",
  "oooooooyYYooYYy",
  "yYYYYYyyYYooYYy",
  "oooooooyYYooYYy",
  "yYYYYYy.yYYYYy.",
  "ooooooo..yyyy..",
];

/** A single coin, face on: amber rim, inner ring, orange centre mark. */
const coin: Sprite = [
  "...yyyyy...",
  ".yyYYYYYyy.",
  ".yYWWYYYYy.",
  "yYWYyyyYYYy",
  "yYYyYYYyYYy",
  "yYYyYYYyYYy",
  "yYYyYYYyYYy",
  "yYYYyyyYYYy",
  ".yYYYYYYYy.",
  ".yyYYYYYyy.",
  "...yyyyy...",
];

const picture: Sprite = [
  "bbbbbbbbbbbbb",
  "bwwwwwwwwwwwb",
  "bwwWWwwwwwOwb",
  "bwWWWWwwwOOOb",
  "bwwwwwwwwwOwb",
  "bwwwwwgwwwwwb",
  "bwwwwggGwwwwb",
  "bwwgggGGGwggb",
  "bwgggGGGGGGgb",
  "bgggGGGGGGGGb",
  "bbbbbbbbbbbbb",
];

const heart: Sprite = [
  ".PP...PP.",
  "PPPP.PPPP",
  "PPPPPPPPP",
  "PPPPPPPPP",
  ".PPPPPPP.",
  "..PPPPP..",
  "...PPP...",
  "....P....",
];

const bolt: Sprite = [
  "...YY",
  "..YY.",
  ".YY..",
  "YYYYY",
  "..YY.",
  ".YY..",
  "YY...",
];

// Small icons, same 3D style
const bricks = {
  chip: [".G.G.G.G.", "GGGGGGGGG", ".GKKKKKG.", "GGKgggKGG", ".GKgggKG.", "GGKgggKGG", ".GKKKKKG.", "GGGGGGGGG", ".G.G.G.G."],
  book: [
    "DBBBBBBBBB.",
    "DBBBBBBBBBw",
    "DBWWWWWWBBw",
    "DBWKKKKWBBw",
    "DBWWWWWWBBw",
    "DBWLLLWWBBw",
    "DBWWWWWWBBw",
    "DBBBBBBBBBw",
    "DBBBBBBBBBw",
    "DBBBBBBBBBw",
    ".wwwwwRRwww",
    "......RR...",
    "......RR...",
  ],
  bulb: ["..YYY..", ".YYYYY.", "YYYWYYY", "YYYWYYY", "YYYYYYY", ".YYYYY.", "..YYY..", "..www..", "..KKK..", "...K..."],
  calendar: [
    "...K.....K...",
    "...K.....K...",
    "RRRKRRRRRKRRR",
    "RRRRRRRRRRRRR",
    "WWWWWWWWWWWWW",
    "WLLWLLWLLWLLW",
    "WLLWLLWLLWLLW",
    "WWWWWWWWWWWWW",
    "WLLWLLWOOWLLW",
    "WLLWLLWOOWLLW",
    "WWWWWWWWWWWWW",
  ],
  rocket: ["...w...", "..www..", "..wBw..", "..www..", ".wwwww.", "RwwwwwR", "R.OYO.R", "...O..."],
  question: [".DDDD.", "DD..DD", "....DD", "...DD.", "..DD..", "..DD..", "......", "..DD.."],
  pin: [".RRRR.", "RRRRRR", "RRWWRR", "RRWWRR", "RRRRRR", ".RRRR.", "..RR..", "..RR.."],
  team: ["..OO.....BB..", ".OOOO...BBBB.", "..OO.....BB..", ".OOOO...BBBB.", "OOOOOO.BBBBBB", "OOOOOO.BBBBBB"],
  laptop: [".KKKKKKKKKK.", ".KbbbbbbbbK.", ".KbBBbbbbbK.", ".KbbbbbbbbK.", ".KbbbbbbbbK.", ".KKKKKKKKKK.", "KKKKKKKKKKKK"],
  check: [".........G", "........GG", ".......GG.", "G.....GG..", "GG...GG...", ".GG.GG....", "..GGG.....", "...G......"],
  upload: ["....B....", "...BBB...", "..BBBBB..", ".BBBBBBB.", "...BBB...", "...BBB...", "...BBB...", "K.......K", "KKKKKKKKK"],
  star: ["...Y...", "...Y...", "..YYY..", "YYYYYYY", ".YYYYY.", "..YYY..", ".YY.YY.", "YY...YY"],
  gift: ["..R...R..", "...R.R...", "....R....", "PPPPRPPPP", "PPPPRPPPP", ".PPPRPPP.", ".PPPRPPP.", ".PPPRPPP.", ".PPPRPPP.", ".PPPRPPP."],
  shirt: ["BB.....BB", "BBB.b.BBB", "BBBBBBBBB", ".BBBBBBB.", "..BBWBB..", "..BWWWB..", "..BBWBB..", "..BBBBB..", "..BBBBB.."],
  medal: ["R.....B", ".R...B.", "..R.B..", "...R...", "..YYY..", ".YYyYY.", ".YyYYY.", ".YYYYY.", "..YYY.."],
  pizza: ["yyyyyyyyy", "YYRYYYRYY", ".YYYYYYY.", ".YRYYGYY.", "..YYYYY..", "..YYRYY..", "...YYY...", "...YYY...", "....Y...."],
};

export const sprites = { rainbow, gear, smiley, cursor, tv, trophy, coins, coin, picture, heart, bolt, ...bricks };

/** The same voxel drawing as <Voxel>, as plain SVG markup (for CSS background patterns). */
export function voxelMarkup(sprite: Sprite, unit = 12, depth = 0.5) {
  const h = sprite.length;
  const w = Math.max(...sprite.map((r) => r.length));
  const d = unit * depth;
  const at = (x: number, y: number) => {
    const c = sprite[y]?.[x];
    return c && c !== "." ? c : null;
  };
  let sides = "";
  let fronts = "";
  for (let y = 0; y < h; y++) {
    for (let x = w - 1; x >= 0; x--) {
      const c = at(x, y);
      if (!c) continue;
      const col = PALETTE[c] ?? "#999";
      const X = x * unit;
      const Y = y * unit + d;
      if (!at(x, y - 1))
        sides += `<polygon points="${X},${Y} ${X + unit},${Y} ${X + unit + d},${Y - d} ${X + d},${Y - d}" fill="${shade(col, 0.28)}"/>`;
      if (!at(x + 1, y))
        sides += `<polygon points="${X + unit},${Y} ${X + unit + d},${Y - d} ${X + unit + d},${Y + unit - d} ${X + unit},${Y + unit}" fill="${shade(col, -0.3)}"/>`;
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = at(x, y);
      if (!c) continue;
      const col = PALETTE[c] ?? "#999";
      fronts += `<rect x="${x * unit}" y="${y * unit + d}" width="${unit}" height="${unit}" fill="${col}" stroke="${shade(col, -0.14)}" stroke-width="0.8"/>`;
    }
  }
  return { width: w * unit + d, height: h * unit + d, body: sides + fronts };
}

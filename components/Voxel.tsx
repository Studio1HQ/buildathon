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
  N: "#163f99", // navy (outlines)
  m: "#f6e2b3", // page cream
  a: "#6fd3ee", // cyan (book cover)
  A: "#a8ecfa", // light cyan (cover highlight)
  M: "#d9a866", // page shade
  V: "#5b4bdb", // violet
  K: "#2a2a2a", // ink
  k: "#5a3b22", // brown
  W: "#ffffff", // white
  w: "#e9edf2", // cloud
  L: "#d3d8df", // light grey (calendar date tiles)
  r: "#b3221c", // dark red (outlines)
  n: "#9aa3ad", // slate (outlines)
  c: "#b8560c", // coin edge, dark
  h: "#e88a12", // coin edge, mid
  P: "#ff6fa8", // pink
  p: "#d23c78", // deep pink (outlines)
  q: "#ff9cc4", // light pink (highlight)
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
  palette = PALETTE,
}: {
  sprite: Sprite;
  unit?: number;
  depth?: number;
  className?: string;
  style?: CSSProperties;
  title?: string;
  /** Colours for the sprite's characters; defaults to the shared PALETTE. */
  palette?: Record<string, string>;
}) {
  const h = sprite.length;
  const w = Math.max(...sprite.map((r) => r.length));
  const d = unit * depth;
  const at = (x: number, y: number) => {
    const c = sprite[y]?.[x];
    return c && c !== "." ? c : null;
  };

  // Few SVG elements, many shapes: each colour is one <path> of sub-shapes instead of one element per pixel.
  // Keeps the page light (the home page has thousands of voxel pixels).
  const n = (v: number) => Math.round(v * 100) / 100;

  // Sides: paint from the far (top-right) blocks to the near (bottom-left) ones; consecutive faces
  // that share a colour are merged, so the paint order stays the same.
  const sideRuns: { fill: string; stroke: string; d: string }[] = [];
  const addSide = (fill: string, stroke: string, pts: number[]) => {
    const seg = `M${n(pts[0])} ${n(pts[1])}L${n(pts[2])} ${n(pts[3])}L${n(pts[4])} ${n(pts[5])}L${n(pts[6])} ${n(pts[7])}Z`;
    const last = sideRuns[sideRuns.length - 1];
    if (last && last.fill === fill && last.stroke === stroke) last.d += seg;
    else sideRuns.push({ fill, stroke, d: seg });
  };
  for (let y = 0; y < h; y++) {
    for (let x = w - 1; x >= 0; x--) {
      const c = at(x, y);
      if (!c) continue;
      const col = palette[c] ?? "#999";
      const X = x * unit;
      const Y = y * unit + d;
      if (!at(x, y - 1)) addSide(shade(col, 0.28), shade(col, 0.1), [X, Y, X + unit, Y, X + unit + d, Y - d, X + d, Y - d]);
      if (!at(x + 1, y)) addSide(shade(col, -0.3), shade(col, -0.38), [X + unit, Y, X + unit + d, Y - d, X + unit + d, Y + unit - d, X + unit, Y + unit]);
    }
  }

  // Fronts: one path per colour, then one shared highlight path on top.
  const fronts = new Map<string, string>();
  let shine = "";
  const hw = n(unit - 1.6);
  const hh = n(unit * 0.45);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const c = at(x, y);
      if (!c) continue;
      const col = palette[c] ?? "#999";
      const X = x * unit;
      const Y = y * unit + d;
      fronts.set(col, (fronts.get(col) ?? "") + `M${n(X)} ${n(Y)}h${unit}v${unit}h-${unit}Z`);
      shine += `M${n(X + 0.8)} ${n(Y + 0.8)}h${hw}v${hh}h-${hw}Z`;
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
      {sideRuns.map((r, i) => (
        <path key={`s${i}`} d={r.d} fill={r.fill} stroke={r.fill} strokeWidth={0.5} />
      ))}
      {[...fronts].map(([col, dd]) => (
        <path key={col} d={dd} fill={col} stroke={shade(col, -0.1)} strokeWidth={0.45} strokeLinejoin="miter" />
      ))}
      {shine && <path d={shine} fill="#fff" opacity={0.14} />}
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

const gear: Sprite = [
  ".......NNN.......",
  "......NbbbN......",
  "...NN.NbbbN.NN...",
  "..NbbNNbbBNNBBN..",
  "..NbbbbbBBBBBBN..",
  "...NbbbBBBBBBN...",
  ".NNNbbBNNNBBBNNN.",
  "NbbbbBN...NBBBBDN",
  "NbbbBBN...NBBBDDN",
  "NbbBBBN...NBBDDDN",
  ".NNNBBBNNNBBDNNN.",
  "...NBBBBBBBDDN...",
  "..NBBBBBBBDDDDN..",
  "..NBBNNBBDNNDDN..",
  "...NN.NBDDN.NN...",
  "......NDDDN......",
  ".......NNN.......",
];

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
  "...ooooooooo...",
  "oooyWYYYYYYyooo",
  "oyoyWYYYYYYyoyo",
  "oyoyYYYYYYYyoyo",
  ".oooyYYYYYyooo.",
  "....oyYYYyo....",
  ".....oyYyo.....",
  "......oyo......",
  "......oYo......",
  ".....oyYyo.....",
  "....kkkkkkk....",
  "....kOOOOOk....",
  "...kkkkkkkkk...",
];

/** Prize pool: one gold coin, same as the banner coin. */
const coins: Sprite = [
  "......ooooo......",
  "...oooyyyyyooo...",
  "..oyWWyYYYyyyyo..",
  ".oyWWYYYYYYYYyyo.",
  "oyYYYyyyyyyyYYYyo",
  "oyYYyyYYYYYyyYYyo",
  "oyYYyyYYYYYyyYYyo",
  "oyYYYyyyyyyyYYYyo",
  "chyyYYYYYYYYYyyhc",
  "chchyyyyyyyyyhchc",
  "chchchchchchchchc",
  ".cchchchchchchcc.",
  "..ccchchchchccc..",
  "....ccccccccc....",
];

/** A gold coin seen at a slight angle: oval face over a ribbed edge, so it reads as a cylinder. */
const coin: Sprite = [
  "......ooooo......",
  "...oooyyyyyooo...",
  "..oyWWyYYYyyyyo..",
  ".oyWWYYYYYYYYyyo.",
  "oyYYYyyyyyyyYYYyo",
  "oyYYyyYYYYYyyYYyo",
  "oyYYyyYYYYYyyYYyo",
  "oyYYYyyyyyyyYYYyo",
  "chyyYYYYYYYYYyyhc",
  "chchyyyyyyyyyhchc",
  "chchchchchchchchc",
  ".cchchchchchchcc.",
  "..ccchchchchccc..",
  "....ccccccccc....",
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
  "..ppp...ppp..",
  ".pPPPp.pPPPp.",
  "pPqqPPpPPPPPp",
  "pPqPPPPPPPPPp",
  "pPPPPPPPPPPPp",
  "pPPPPPPPPPPPp",
  ".pPPPPPPPPPp.",
  "..pPPPPPPPp..",
  "...pPPPPPp...",
  "....pPPPp....",
  ".....pPp.....",
  "......p......",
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
    "....................b...",
    "....................W...",
    ".NNNNNNNNNNNNNNNNbbWWWbb",
    ".NDBAAAAAAAAAAAAAAANW...",
    ".NDBAaaaaaaNaaaaaaaNb...",
    ".NDBAaaaaaNYNaaaaaaNb...",
    ".NDBAaaaaaNYNaaaaaaN....",
    ".NDBAaaaaNYWYNaaaaaN....",
    ".NDBAaNNNNYWYNNNNaaN....",
    ".NDBAaNYYYYWYYYyNaaN....",
    ".NDBAaaNYYYYYYyNaaaN....",
    ".NDBAaaaNYYYYyNaaaaN....",
    ".NDBAaaaNYYNYyNaaaaN....",
    ".NDBAaaNYyNaNyyNaaaN....",
    ".NDBAaaNyNaaaNyNaaaN....",
    ".NDBAaaNNaaaaaNNaaaN....",
    ".NDBAaaaaaaaaaaaaaaN....",
    ".NDBkkkkkkkkkkkkkkkN....",
    ".NDBmmmmmmmmmmmmmmMN....",
    ".NDBMMMMMMMMmmmmmmMN....",
    ".NDBmmmmmmmmmmmmmmMN....",
    ".NBBBBBBBBBBBBBBBBBN....",
    ".NDDDDDDDDDDDDDDDDDN....",
    ".NNNNNNNNNNNNNNNNNNN....",
  ],
  bulb: [
    "...ooooo...",
    "..oyYYYyo..",
    ".oyWWYYYyo.",
    "oyWWYYYYYyo",
    "oyWYYYYYYyo",
    "oyYYYoYYYyo",
    "oyYYoYoYYyo",
    ".oyYYoYYyo.",
    ".oyYYoYYyo.",
    "..oyYoYyo..",
    "...nwwwn...",
    "...nnnnn...",
    "...nwwwn...",
    "....KKK....",
  ],
  calendar: [
    "....K.....K....",
    "...rKr...rKr...",
    "rRRRKRRRRRKRRRr",
    "rRWWRRRRRRRRRRr",
    "rRRRRRRRRRRRRRr",
    "nWWWWWWWWWWWWWn",
    "nWLLWLLWLLWLLWn",
    "nWLLWLLWLLWLLWn",
    "nWWWWWWWWWWWWWn",
    "nWLLWLLWOOWLLWn",
    "nWLLWLLWOOWLLWn",
    "nWWWWWWWWWWWWWn",
    ".nnnnnnnnnnnnn.",
  ],  rocket: ["...w...", "..www..", "..wBw..", "..www..", ".wwwww.", "RwwwwwR", "R.OYO.R", "...O..."],
  question: ["..DDDDD..", ".DBbbBBD.", "DBbBBBBBD", "DBBDDDBBD", "DDD..DBBD", "....DBBD.", "...DBBD..", "...DBBD..", "...DDDD..", ".........", "...DDDD..", "...DBBD..", "...DDDD.."],
  pin: ["...rrrrr...", ".rrRRRRRrr.", ".rRWRRRRRr.", "rRWRRWWRRRr", "rRRRWWWWRRr", "rRRRWWWWRRr", "rRRRRWWRRRr", ".rRRRRRRRr.", ".rrRRRRRrr.", "..rRRRRRr..", "...rRRRr...", "....rRr....", ".....r....."],
  team: ["..OO.....BB..", ".OOOO...BBBB.", "..OO.....BB..", ".OOOO...BBBB.", "OOOOOO.BBBBBB", "OOOOOO.BBBBBB"],
  laptop: ["..KKKKKKKKKKK..", "..KDDDDDDDDDK..", "..KDbbbbDDDDK..", "..KDDgggggDDK..", "..KDDDbbbDDDK..", "..KDgggDDDDDK..", "..KDDDDDDDDDK..", "..KKKKKKKKKKK..", ".nwwwwwwwwwwwn.", "nwwwwwLLLwwwwwn", ".nnnnnnnnnnnnn."],
  check: [".........G", "........GG", ".......GG.", "G.....GG..", "GG...GG...", ".GG.GG....", "..GGG.....", "...G......"],
  upload: [".....D.....", "....DbD....", "...DbbbD...", "..DbWbbbD..", ".DDDbbbDDD.", "...DbbbD...", "...DbbbD...", "...DbbbD...", "...DDDDD...", "n.........n", "nw.......wn", "nwwwwwwwwwn", "nnnnnnnnnnn"],
  star: ["......o......", ".....oYo.....", ".....oYo.....", "....oYWYo....", "ooooYWYYYoooo", "oYYYWYYYYYyyo", ".oyYYYYYYYyo.", "..oyYYYYYyo..", "...oYYYYYo...", "..oYYyoyYYo..", "..oYyo.oyYo..", ".oYyo...oyYo.", ".ooo.....ooo."],
  gift: ["..R...R..", "...R.R...", "....R....", "PPPPRPPPP", "PPPPRPPPP", ".PPPRPPP.", ".PPPRPPP.", ".PPPRPPP.", ".PPPRPPP.", ".PPPRPPP."],
  shirt: ["BB.....BB", "BBB.b.BBB", "BBBBBBBBB", ".BBBBBBB.", "..BBWBB..", "..BWWWB..", "..BBWBB..", "..BBBBB..", "..BBBBB.."],
  medal: ["rRRr...DBBD", ".rRRr.DBBD.", "..rRRDBBD..", "...rRBBD...", "...ooooo...", "..oyYYYyo..", ".oyWYYYYyo.", ".oyYYoYYyo.", ".oyYoooYyo.", ".oyYYoYYyo.", ".oyYYYYYyo.", "..oyYYYyo..", "...ooooo..."],
  pizza: ["kkkkkkkkkkk", "kOOOOOOOOOk", "kYYYYYYYYYk", ".kYRRYYWYk.", ".kYRRYYYYk.", "..kYYYRRk..", "..kYGYRRk..", "...kYYYk...", "...kYYYk...", "....kYk....", ".....k....."],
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

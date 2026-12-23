import { MARK } from "./Postcard";

/** Badge lettering, drawn for this banner: square letters 100 high, one heavy stroke, big outer corners. Each letter is its
 *  width and its outlines; an outline is a list of corners [x, y, radius]. */
type Outline = [number, number, number][];
const box = (x: number, y: number, X: number, Y: number, r = 1): Outline => [[x, y, r], [X, y, r], [X, Y, r], [x, Y, r]];
const LETTERS: Record<string, [number, ...Outline[]]> = {
  S: [76, [[74, 0, 2], [74, 23, 3], [23.5, 23, 3], [23.5, 39.5, 3], [76, 39.5, 17], [76, 100, 17], [0, 100, 2], [0, 76, 2], [54, 76, 3], [54, 60, 3], [0, 60, 17], [0, 0, 17]]],
  E: [77, [[0, 0, 2], [77, 0, 2], [77, 24, 2], [25, 24, 2], [25, 39.5, 1], [69, 39.5, 3], [69, 60, 3], [25, 60, 1], [25, 76, 2], [77, 76, 2], [77, 100, 2], [0, 100, 2]]],
  A: [85, [[0, 0, 17], [85, 0, 17], [85, 100, 3], [59, 100, 3], [59, 69, 2], [26, 69, 2], [26, 100, 3], [0, 100, 3]], box(26, 22, 59, 47)],
  O: [84, box(0, 0, 84, 100, 17), box(25, 24, 59, 75)],
  N: [85, [[0, 0, 2], [27, 0, 4], [59, 59, 0], [59, 0, 2], [85, 0, 2], [85, 100, 2], [58, 100, 5], [26, 40, 0], [26, 100, 2], [0, 100, 2]]],
  D: [83, [[0, 0, 2], [83, 0, 20], [83, 100, 20], [0, 100, 2]], box(25, 24, 58, 76)],
  I: [25, box(0, 0, 25, 100, 2)],
  T: [75, [[0, 0, 2], [75, 0, 2], [75, 24, 2], [50, 24, 1], [50, 100, 2], [25, 100, 2], [25, 24, 1], [0, 24, 2]]],
  H: [85, [[0, 0, 2], [26, 0, 2], [26, 38, 1], [59, 38, 1], [59, 0, 2], [85, 0, 2], [85, 100, 2], [59, 100, 2], [59, 62, 1], [26, 62, 1], [26, 100, 2], [0, 100, 2]]],
  C: [77, [[0, 0, 17], [77, 0, 2], [77, 24, 2], [25, 24, 1], [25, 76, 1], [77, 76, 2], [77, 100, 2], [0, 100, 17]]],
  K: [86, [[0, 0, 2], [26, 0, 2], [26, 37, 0], [52, 0, 3], [83, 0, 3], [50, 48, 0], [86, 100, 3], [55, 100, 3], [26, 59, 0], [26, 100, 2], [0, 100, 2]]],
  U: [84, [[0, 0, 2], [25, 0, 2], [25, 76, 2], [59, 76, 2], [59, 0, 2], [84, 0, 2], [84, 100, 17], [0, 100, 17]]],
  1: [38, [[0, 0, 3], [38, 0, 3], [38, 100, 3], [13, 100, 3], [13, 24, 1], [0, 24, 3]]],
  2: [76, [[3, 0, 3], [76, 0, 17], [76, 61, 3], [23, 61, 3], [23, 77, 3], [76, 77, 3], [76, 100, 3], [0, 100, 3], [0, 40, 17], [53, 40, 3], [53, 24, 3], [3, 24, 3]]],
  0: [76, box(0, 0, 76, 100, 17), box(24.5, 24.5, 51.5, 76)],
  7: [76, [[0, 0, 3], [76, 0, 3], [76, 24, 5], [36, 100, 3], [8, 100, 3], [47, 24, 0], [0, 24, 3]]],
};

const n = (v: number) => +v.toFixed(2);
const outline = (o: Outline) =>
  o.map(([x, y, r], i) => {
    const toward = ([a, b]: [number, number, number]) => {
      const d = Math.hypot(a - x, b - y);
      return `${n(x + ((a - x) * r) / d)} ${n(y + ((b - y) * r) / d)}`;
    };
    return `${i ? "L" : "M"}${toward(o[(i + o.length - 1) % o.length])}Q${x} ${y} ${toward(o[(i + 1) % o.length])}`;
  }).join("") + "Z";

/** A word `size` high centred on `x` with its top at `y`; with `bend`, set along a circle of that radius, sagging. */
function Word({ text, size, x: middle = 100, y, gap, bend }: { text: string; size: number; x?: number; y: number; gap: number; bend?: number }) {
  const k = size / 100;
  const total = [...text].reduce((w, c) => w + LETTERS[c][0] + gap, -gap) * k;
  let x = -total / 2;
  return [...text].map((c, i) => {
    const [w, ...shapes] = LETTERS[c];
    const mid = x + (w * k) / 2;
    x += (w + gap) * k;
    const turn = bend ? mid / bend : 0;
    const place = bend
      ? `translate(${middle} ${n(y - bend)}) rotate(${n((-turn * 180) / Math.PI)}) translate(${n((-w * k) / 2)} ${bend})`
      : `translate(${n(middle + mid - (w * k) / 2)} ${y})`;
    return <path key={i} transform={`${place} scale(${n(k * 1000) / 1000})`} d={shapes.map(outline).join("")} fillRule="evenodd" />;
  });
}

/** The Studio1 season banner: a black ribbon hanging still from the top right, a curved cream band across it. Small screens get
 *  a shorter ribbon with the mark and the year, since the wording would be too small to read. */
export function SeasonBanner() {
  return (
    <svg className="nyh-banner" viewBox="0 0 200 318" role="img" aria-label="Studio1 Hackathon 2027 Edition">
      <defs>
        {/* engraved: the upper edge throws a shadow into the letters, the lower edge outside them catches the light */}
        <filter id="nyh-b-cut" x="-5%" y="-15%" width="110%" height="130%" colorInterpolationFilters="sRGB">
          <feOffset in="SourceAlpha" dx="0.2" dy="0.9" result="low" />
          <feGaussianBlur in="low" stdDeviation="0.35" result="soft" />
          <feComposite in="SourceAlpha" in2="soft" operator="out" result="edge" />
          <feFlood floodColor="#0d0a0b" floodOpacity="0.62" />
          <feComposite in2="edge" operator="in" result="shadow" />
          <feOffset in="SourceAlpha" dx="0" dy="0.9" result="under" />
          <feComposite in="under" in2="SourceAlpha" operator="out" result="rim" />
          <feFlood floodColor="#fff" floodOpacity="0.34" />
          <feComposite in2="rim" operator="in" result="light" />
          <feMerge><feMergeNode in="light" /><feMergeNode in="SourceGraphic" /><feMergeNode in="shadow" /></feMerge>
        </filter>
      </defs>
      <g fill="#0d0a0b">
        <path className="nyh-banner-long" d="M14 0H186V316L100 290L14 316Z" />
        <path className="nyh-banner-short" d="M14 0H186V240L100 212L14 240Z" />
        <path d="M14 82L2 89V158L14 168H186L198 158V89L186 82Z" />
      </g>
      <path d="M8 95Q100 121 192 95V143Q100 169 8 143Z" fill="#f3e9dc" />
      <g className="nyh-banner-long">
        <g fill="#f3e9dc">
          <g filter="url(#nyh-b-cut)" fill="#f3e9dc">
            <path d={MARK} transform="translate(32 37) scale(0.175)" fillRule="evenodd" />
            <Word text="STUDIO1" size={17.1} x={118} y={42.4} gap={20} />
          </g>
          <Word text="2027" size={39.3} y={190} gap={14} />
          <Word text="EDITION" size={23.5} y={242} gap={21} />
        </g>
        <g fill="#0d0a0b"><Word text="HACKATHON" size={18.6} y={122.7} gap={15} bend={325} /></g>
      </g>
      <g className="nyh-banner-short">
        <path d={MARK} transform="translate(66 12) scale(0.425)" fill="#f3e9dc" fillRule="evenodd" />
        <g fill="#0d0a0b"><Word text="2027" size={33} y={115.5} gap={16} bend={325} /></g>
      </g>
    </svg>
  );
}

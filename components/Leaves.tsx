/** One pixel laurel branch; the right-hand one is mirrored. */
const LEAVES = [
  "......XX.",
  ".XX..XX..",
  ".XXX.X...",
  "..XXX.XX.",
  "XX..XXX..",
  "XXX.X....",
  ".XXXX.XX.",
  "XX..XXX..",
  "XXX.XX...",
  ".XXXX.XXX",
  "...XXXXX.",
  "..XXXXX..",
  ".....XXXX",
];
export function Leaves({ flip }: { flip?: boolean }) {
  return (
    <svg className={`leaves${flip ? " is-right" : ""}`} viewBox={`0 0 ${LEAVES[0].length} ${LEAVES.length}`} shapeRendering="crispEdges" fill="currentColor" aria-hidden>
      {LEAVES.flatMap((row, y) => [...row].map((c, x) => c === "X" && <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />))}
    </svg>
  );
}

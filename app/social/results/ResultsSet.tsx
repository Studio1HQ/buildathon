// Results carousel for Instagram (1080 x 1350 each), rendered by /social, in the same series look as the other posters
// (contour lines, glass wordmark pill, 2026 edition) on soft indigo paper:
//   ?asset=results-cover   01  Results are out, with the Victoria Memorial
//   ?asset=results-teams   02  The top 25 teams (reads lib/leaderboard.ts)
//   ?asset=results-qr      03  A knit-pattern QR code to the live leaderboard
// Exports live in /assets/social/results.

import { Wordmark } from "@/components/Logo";
import { leaderboard } from "@/lib/leaderboard";
import { LEADERBOARD_QR } from "@/lib/qr-leaderboard";
import "./results.css";

export const LINK = "buildathon.studio1hq.com/leaderboard";

/** The header every slide shares: contour lines, glass wordmark pill, 2026 edition. */
export function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`so ms rxv ${className ?? ""}`}>
      <img src="/social/topo.svg" alt="" className="ms-contour" />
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

/** Plain white QR for the cover's corner, like the other posters. */
function SmallQr({ className }: { className?: string }) {
  const n = LEADERBOARD_QR.length;
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} className={className} shapeRendering="crispEdges" aria-label="QR code to the leaderboard">
      {LEADERBOARD_QR.flatMap((r, y) =>
        [...r].map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill="#fff" /> : null)),
      )}
    </svg>
  );
}

/** 01: results are out. */
export function ResultsCover() {
  return (
    <Frame className="igps">
      <p className="ms-meet">
        Final results <i aria-hidden />
      </p>
      <h1 className="ms-tier" style={{ fontSize: 112, whiteSpace: "nowrap" }}>
        Results are out
      </h1>
      <p className="ms-line igps-sub">
        Congratulations to the <b>top 30 teams</b>.
      </p>
      <div className="ms-foot">
        <span>
          See the <b>full leaderboard</b>
          <br />
          {LINK}
        </span>
        <div className="ms-qr">
          <span>Scan for scores</span>
          <SmallQr className="ms-qr-code" />
        </div>
      </div>
      <img src="/social/victoria-building.png" alt="Victoria Memorial, Kolkata" className="igps-building" />
    </Frame>
  );
}

/** 02: the top 25 in two columns. */
export function ResultsTeams() {
  const teams = leaderboard.teams.slice(0, 25);
  const cols = [teams.slice(0, 13), teams.slice(13)];
  return (
    <Frame className="rxv-teams">
      <p className="ms-meet">
        Results <i aria-hidden />
      </p>
      <h1 className="ms-tier">Top 25 teams</h1>
      <section className="rxv-panel">
        {cols.map((col, c) => (
          <ol key={c} className="rxv-col" start={c * 13 + 1}>
            {col.map((t, i) => {
              const rank = c * 13 + i + 1;
              return (
                <li key={i} className={rank <= 3 ? "is-top" : undefined}>
                  <span className="rxv-rank">{String(rank).padStart(2, "0")}</span>
                  <span className="rxv-team">{t.team}</span>
                </li>
              );
            })}
          </ol>
        ))}
      </section>
      <p className="rxv-foot">
        Full scores at <b>{LINK}</b>
      </p>
    </Frame>
  );
}

/* ---------- 03: knit-pattern QR ---------- */

const KNIT = ["#2f2858", "#e39a78", "#f3d9c4"];

/** A 4-fold symmetric 9 x 9 knit motif, seeded so every tile differs but the set is stable. */
function knitMotif(seed: number) {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const q: number[][] = Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => (rnd() < 0.5 ? 0 : rnd() < 0.55 ? 1 : 2)));
  for (let i = 0; i < 5; i++) for (let j = 0; j < i; j++) q[i][j] = q[j][i];
  return Array.from({ length: 9 }, (_, y) => Array.from({ length: 9 }, (_, x) => q[y < 5 ? y : 8 - y][x < 5 ? x : 8 - x]));
}

function KnitTile({ seed, size, dark }: { seed: number; size: number; dark: boolean }) {
  const m = knitMotif(seed);
  const u = size / 9;
  return (
    <g>
      <rect width={size} height={size} fill={dark ? KNIT[0] : "#ffffff"} />
      {m.flatMap((row, y) =>
        row.map((v, x) =>
          v ? <rect key={`${x}-${y}`} x={x * u} y={y * u} width={u + 0.2} height={u + 0.2} fill={dark ? (v === 1 ? KNIT[2] : KNIT[1]) : KNIT[v - 1]} /> : null,
        ),
      )}
    </g>
  );
}

/** Stitched QR modules on white inside a band of knit tiles. Dark violet on white keeps it scannable. */
function KnitQr() {
  const n = LEADERBOARD_QR.length;
  const M = 13;
  const quiet = 3 * M;
  const card = n * M + quiet * 2;
  const T = 66;
  const tiles = Math.ceil(card / T) + 2;
  const full = tiles * T;
  const off = (full - card) / 2;
  const band: { x: number; y: number; i: number }[] = [];
  let k = 0;
  for (let i = 0; i < tiles; i++)
    for (let j = 0; j < tiles; j++) if (i === 0 || j === 0 || i === tiles - 1 || j === tiles - 1) band.push({ x: i * T, y: j * T, i: k++ });
  return (
    <svg viewBox={`0 0 ${full} ${full}`} className="rxv-qr" shapeRendering="crispEdges" role="img" aria-label="QR code to the Buildathon leaderboard">
      {band.map((b) => (
        <g key={b.i} transform={`translate(${b.x} ${b.y})`}>
          <KnitTile seed={b.i + 3} size={T} dark={(b.x / T + b.y / T) % 2 === 0} />
        </g>
      ))}
      <rect x={off} y={off} width={card} height={card} fill="#ffffff" />
      <g transform={`translate(${off + quiet} ${off + quiet})`}>
        {LEADERBOARD_QR.flatMap((row, y) =>
          [...row].map((c, x) =>
            c === "1" ? (
              <g key={`${x}-${y}`}>
                <rect x={x * M} y={y * M} width={M + 0.3} height={M + 0.3} fill={KNIT[0]} />
                {(x + y) % 2 === 0 && <rect x={x * M + M / 3} y={y * M + M / 3} width={M / 3} height={M / 3} fill="#4a4180" />}
              </g>
            ) : null,
          ),
        )}
      </g>
    </svg>
  );
}

/** 03: scan for the live leaderboard. */
export function ResultsQr() {
  return (
    <Frame className="rxv-qrs">
      <p className="ms-meet">
        Live leaderboard <i aria-hidden />
      </p>
      <h1 className="ms-tier">Scan for scores</h1>
      <KnitQr />
      <p className="rxv-foot">
        Or visit <b>{LINK}</b>
      </p>
    </Frame>
  );
}

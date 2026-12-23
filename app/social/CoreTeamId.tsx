/* eslint-disable @next/next/no-img-element */
import { Wordmark } from "@/components/Logo";
import { site } from "@/lib/content";
import "./core-team.css";

/** Core team, from the ID card form. s: photo scale; x, y: the photo pixel at the crown of the head, placed at
 *  (500, top) on the card, so every head sits at the same height. */
const CORE: Record<string, { name: string; role?: string; s: number; x: number; y: number; top?: number; fade?: "foot" | "side" }> = {
  "rai-sarkar": { name: "Rai Sarkar", s: 0.5, x: 788, y: 0, top: 196, fade: "side" },
  "snigdha-saha": { name: "Snigdha Saha", s: 0.41, x: 720, y: 0, top: 214, fade: "foot" },
  soumyajit: { name: "Soumyajit", role: "Media", s: 1.02, x: 780, y: 520 },
  "shovan-mondal": { name: "Shovan Mondal", s: 0.985, x: 798, y: 63 },
  "alokesh-maitra": { name: "Alokesh Maitra", s: 1.08, x: 964, y: 933 },
  "moupiya-sarkar": { name: "Moupiya Sarkar", s: 0.6, x: 944, y: 110 },
  "shrabasti-roy": { name: "Shrabasti Roy", s: 0.6, x: 1122, y: 336 },
};

/** Core team ID card v3: the organiser card on white, "Core Team" down the left in black. */
export function CoreTeamId({ slug }: { slug: string }) {
  const p = CORE[slug];
  if (!p) return null;
  return (
    <div className="so j9 j9-org j9-core">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap'); html, body, main, body > * { background: transparent !important; }`}</style>
      <img src="/social/topo.svg" alt="" className="j9-topo" />
      <p className="j9-vert">Core Team</p>
      <span className="lh-pill ms-pill j9-pill">
        <Wordmark size="small" />
      </span>
      <img
        className={`j9-core-photo${p.fade ? ` j9-core-${p.fade}` : ""}`}
        style={{ left: 500 - p.x * p.s, top: (p.top ?? 236) - p.y * p.s, transform: `scale(${p.s})` }}
        src={`/social/core/${slug}-bw.webp`}
        alt={p.name}
      />
      <div className="j9-bar">
        <span className="j9-name">{p.name}</span>
        <span className="j9-role">
          {p.role ? `Core Team, ${p.role}` : "Core Team"}
          <br />@ {site.venue.name}
        </span>
      </div>
    </div>
  );
}

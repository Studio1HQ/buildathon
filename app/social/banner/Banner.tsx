/* eslint-disable @next/next/no-img-element */
import "./banner.css";
import { Wordmark } from "@/components/Logo";
import { STUDIO1_QR } from "@/lib/qr-studio1";

/* Buildathon 2026 roll-up standee, 3 ft x 6 ft, in the collage poster's style: a tall rounded
   frame of bright patterned tiles with the halftone Victoria Memorial, then the lockup, the key
   facts, the Studio1 QR and socials, and the sponsor and venue on grainy paper. The canvas is 1080 x 2160 CSS px (1:2)
   and is exported at 5x: 5400 x 10800 px, 150 dpi at full size. Tile patterns come from the
   collage poster's classes in globals.css (.cl-green, .cl-tiger, ...). */

// left, top, right, bottom (percent of the frame), pattern. The poster's patchwork, stretched tall.
const TILES: [number, number, number, number, string][] = [
  [0, 0, 14.2, 40, "cl-green"],
  [14.2, 0, 37.7, 3, "cl-blue"],
  [14.2, 3, 37.7, 9, "cl-hstripe"],
  [14.2, 9, 37.7, 40, "cl-blue cl-wavy"],
  [37.7, 0, 54.3, 37, "cl-tiger"],
  [37.7, 37, 69, 55, "cl-coral"],
  [54.3, 0, 77, 50, "cl-vstripe"],
  [77, 0, 86, 13, "cl-pink cl-netted"],
  [86, 0, 100, 12, "cl-navy"],
  [90.8, 12, 100, 50, "cl-chevron"],
  [64.7, 13, 100, 26, "cl-blue cl-wavy"],
  [77, 26, 90.8, 50, "cl-pink cl-netted"],
  [64.7, 50, 100, 52.5, "cl-blue"],
  [0, 40, 23.6, 52, "cl-dots"],
  [23.6, 40, 37.7, 52, "cl-mint"],
  [0, 52, 12, 100, "cl-sun"],
  [12, 52, 37.7, 100, "cl-pink cl-netted"],
  [37.7, 55, 69, 100, "cl-blue cl-wavy"],
  [69, 52.5, 74.9, 70, "cl-mint"],
  [74.9, 52.5, 100, 70, "cl-tiger"],
  [69, 70, 90.8, 100, "cl-blue cl-wavy"],
  [90.8, 70, 100, 100, "cl-ystripe"],
];

/** QR to the Studio1 website, straight on the paper. */
function Studio1Qr() {
  const n = STUDIO1_QR.length;
  const d = STUDIO1_QR.flatMap((row, y) => [...row].map((c, x) => (c === "1" ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return (
    <svg className="stx-qr" viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges" aria-label="QR code: studio1hq.com">
      <path d={d} fill="#151515" />
    </svg>
  );
}

/* Studio1's handles, as linked from studio1hq.com. */
const SOCIALS = [
  { k: "X", v: "@Studio1HQ", d: "M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.3l4.4 5.9zm-1.1 18h1.7L6.3 3.9H4.5z" },
  { k: "LinkedIn", v: "studio1hq", d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4v11H3zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.4h-4v-4.8c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4z" },
  { k: "YouTube", v: "@studio1hq", d: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z" },
  { k: "GitHub", v: "Studio1HQ", d: "M12 1.5a10.5 10.5 0 0 0-3.3 20.5c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7 0-.6 0-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.5 1.1 3.1.9.1-.7.4-1.1.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.1.4-2.1 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.8 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A10.5 10.5 0 0 0 12 1.5z" },
  { k: "DEV", v: "studio1hq", d: "M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm3.2 4.6H4.6v6.8h1.6c1.6 0 2.4-.9 2.4-2.4v-2c0-1.5-.8-2.4-2.4-2.4zm.1 1.3c.6 0 .9.4.9 1v2.2c0 .6-.3 1-.9 1h-.3V9.9zm6.6-1.3H9.9v6.8h3v-1.3h-1.6v-1.4h1.4v-1.3h-1.4V9.9h1.6zm1.4 0 1.7 6.8h1.4l1.7-6.8h-1.4l-1 4.3-1-4.3z" },
  { k: "Instagram", v: "@studio1_hq", d: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.1-9.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" },
];

const PERKS = [
  { k: "Credits", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3 6.2c-.5-.9-1.6-1.4-3-1.4-1.7 0-3 .8-3 2.1 0 2.9 6 1.5 6 4.3 0 1.3-1.3 2.1-3 2.1-1.5 0-2.6-.6-3.1-1.6M12 6.2v1.6m0 8.6v1.6" },
  { k: "Goodies", d: "M4 11h16v10H4zM3 7h18v4H3zm9 0v14M12 7c-1.5-3-5-3.5-5.5-1.5S9 7 12 7zm0 0c1.5-3 5-3.5 5.5-1.5S15 7 12 7z" },
  { k: "Swag", d: "M8.5 3 4 5.5 2.5 10l3 1.2V21h13v-9.8l3-1.2L20 5.5 15.5 3c-.6 1.6-1.9 2.5-3.5 2.5S9.1 4.6 8.5 3z" },
  { k: "Prizes", d: "M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v3m-4 4h8m-6.5 0 .8-4h3.4l.8 4" },
];

/** clean: the v2 standee. Same top as the poster; below the lockup, just the prize and the QR. */
export function RollupBanner({ clean = false, a3 = false }: { clean?: boolean; a3?: boolean }) {
  const tiles = TILES;
  return (
    <div className={["stx", clean && "stx-clean", a3 && "stx-a3"].filter(Boolean).join(" ")}>
      <div className="stx-frame">
        {tiles.map(([l, t, r, b, k], i) => (
          <i key={i} className={`cl-tile ${k}`} style={{ left: `${l}%`, top: `${t}%`, width: `${r - l}%`, height: `${b - t}%` }} />
        ))}
        <img src="/social/cl-curves.svg" alt="" className="stx-lines" />
        <i className="stx-orb stx-orb2" />
        <i className="stx-orb stx-orb4" />
        <span className="stx-ed">
          <b>2026</b>
          <em>Edition</em>
        </span>
        <img src="/social/memorial-halftone.png" alt="Victoria Memorial, Kolkata" className="stx-pic" />
      </div>

      {/* Sponsor and venue in a notch cut into the frame's top-left corner; the frame curves around it. */}
      <i className="stx-fillet stx-fillet-r" aria-hidden />
      <i className="stx-fillet stx-fillet-b" aria-hidden />
      <div className="stx-hang">
        <div>
          <p className="stx-k">Elite sponsor</p>
          <img src="/sponsors/geniffy.webp" alt="Geniffy" className="stx-geniffy" />
        </div>
        <i aria-hidden />
        <div>
          <p className="stx-k">Venue partner</p>
          <img src="/sponsors/rerf.png" alt="Regent Education and Research Foundation" className="stx-rerf" />
        </div>
      </div>

      <section className="stx-paper">
        <div className="stx-head">
          <div className="stx-title">
            <Wordmark size="hero" />
          </div>
          <p className="stx-date">December 12–26, 2026</p>
        </div>

        {clean ? (
          /* v2: QR on the left, the prize alone on the right, bleeding off the edge. */
          <div className="stx2-row">
            <style>{`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');`}</style>
            <div className="stx2-scan">
              <Studio1Qr />
              <div>
                <p className="stx2-scan-t">Discover more<br />at Studio1</p>
              </div>
            </div>
            <div className="stx2-prize">
              <span className="stx2-prize-tab">Prize pool</span>
              <p className="stx2-prize-v">₹20,000+</p>
            </div>
          </div>
        ) : (
        <>
        {/* Prize card, after the event poster: tab, amount, what it covers, careers. */}
        <div className="stx-prize">
          <span className="stx-prize-tab">Prize pool</span>
          <p className="stx-prize-v">₹20,000+</p>
          <div className="stx-prize-band">
          <div className="stx-prize-incl">
            {PERKS.map((p) => (
              <span key={p.k}>
                <svg viewBox="0 0 24 24" aria-hidden><path d={p.d} /></svg>
                {p.k}
              </span>
            ))}
          </div>
          <p className="stx-prize-opp">
            <svg viewBox="0 0 24 24" aria-hidden><path d="M3 8h18v12H3zM8 8V5h8v3M3 13h18M10 13v2h4v-2" /></svg>
            Career opportunities at Studio1
          </p>
          </div>
        </div>

        {/* Scan row. */}
        <div className="stx-scan">
          <Studio1Qr />
          <div>
            <p className="stx-k">Scan to explore</p>
            <p className="stx-scan-t">Discover more at Studio1</p>
            <p className="stx-scan-url">studio1hq.com</p>
          </div>
          <span className="stx-cta">
            Join the community
            <svg viewBox="0 0 24 24" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </div>
        </>
        )}
      </section>

      {/* Footer band: every Studio1 profile linked from studio1hq.com. */}
      <footer className="stx-foot">
        <ul className="stx-social">
          {SOCIALS.map((s) => (
            <li key={s.k}>
              <svg viewBox="0 0 24 24" aria-label={s.k}><path d={s.d} /></svg>
              {s.v}
            </li>
          ))}
        </ul>
      </footer>

      <i className="stx-grain" aria-hidden />
    </div>
  );
}

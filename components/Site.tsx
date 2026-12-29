import Link from "next/link";
import { Px } from "./Logo";
import { Voxel, sprites } from "./Voxel";
import { PixelWordmark } from "./PixelWordmark";
import { site, sponsorCta } from "@/lib/content";
import { finalsOut } from "@/lib/finalResults";

export type SpriteName = keyof typeof sprites;

/** Renders "Key d[a]tes": letters in [ ] use the pixel face, like the wordmark. */
export function PixelTitle({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) => (p.startsWith("[") ? <Px key={i}>{p.slice(1, -1)}</Px> : p))}
    </>
  );
}

export function SectionHead({ tag, title, icon }: { tag: string; title: string; icon?: SpriteName }) {
  return (
    <header className="head">
      {icon && <Voxel sprite={sprites[icon]} className="head-vox" />}
      <span className="tag">{tag}</span>
      <h2>
        <PixelTitle text={title} />
      </h2>
    </header>
  );
}

/** A floating 3D object pinned to the side of a section. */
export function SideVox({ name, side, top, size, tilt = 0 }: { name: SpriteName; side: "left" | "right"; top: string; size: number; tilt?: number }) {
  return (
    <div
      className="side-vox"
      data-parallax="-0.18"
      aria-hidden
      style={{ [side]: `calc(50% - 480px - ${size + 28}px)`, top, width: size, transform: `rotate(${tilt}deg)` }}
    >
      <Voxel sprite={sprites[name]} />
    </div>
  );
}

/** A single coloured brick, used as a marker. */
export function Brick({ color = "O" }: { color?: string }) {
  return <Voxel sprite={[color + color, color + color]} className="brick" unit={10} />;
}

export function ExternalLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Footer() {
  const links = [
    { label: "New Year's Hack", href: "/" },
    { label: "Hacker guide", href: "/buildathon-2026/guide" },
    { label: "Rule book", href: site.rulebookUrl },
    { label: "Problem statements", href: "/buildathon-2026/problem-statements" },
    { label: "Partners", href: "/buildathon-2026/community-partners" },
    { label: "Sponsors", href: sponsorCta.href },
    { label: "Discord", href: site.discordUrl, ext: true },
    { label: "Brand kit", href: "/buildathon-2026/brand-kit" },
    { label: "Contact", href: `mailto:${site.contact}` },
  ];
  return (
    <footer className="footer">
      <div className="footer-art">
        <PixelWordmark />
      </div>
      <div className="footer-bar">
        <nav className="footer-nav" aria-label="Footer">
          {links.map((l) =>
            l.ext ? (
              <ExternalLink key={l.label} href={l.href}>
                {l.label}
              </ExternalLink>
            ) : (
              l.href.startsWith("/buildathon-2026") ? ( // New Year's Hack is loaded afresh, with its own icon
                <Link key={l.label} href={l.href}>
                  {l.label}
                </Link>
              ) : (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              )
            ),
          )}
        </nav>
        <p className="footer-legal">
          <span>© {site.edition} Studio One</span>
          <span className="footer-dot" aria-hidden />
          <a className="footer-made" href={site.studioUrl} target="_blank" rel="noopener noreferrer">
            built brick by brick by
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} />
          </a>
        </p>
      </div>
    </footer>
  );
}

/** Toy bricks stacked at the ends of the top bar, denser at the outer edge (same 3D bricks as the icons). */
function brickStrip(mirror: boolean) {
  const keys = ["R", "O", "Y", "G", "B", "P", "V", "b"];
  const cols = 30;
  const rows = 3;
  const sprite: string[] = [];
  for (let y = 0; y < rows; y++) {
    let row = "";
    for (let x = 0; x < cols; x++) {
      // fixed pseudo-random pattern, so server and browser render the same thing
      const n = Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233) * 43758.5453;
      const r = n - Math.floor(n);
      row += r > (1 - x / cols) * 0.95 ? "." : keys[Math.floor(r * 997) % keys.length];
    }
    sprite.push(mirror ? row.split("").reverse().join("") : row);
  }
  return sprite;
}
const BRICKS_LEFT = brickStrip(false);
const BRICKS_RIGHT = brickStrip(true);

/** Thin line across the very top: registration status and deadline, pixels at both ends. */
/* Pixel bricks in the Buildathon colours */
const STRIP_BRICKS: [number, number, string][] = [
  [0, 1, "#2f8cff"], [1, 0, "#ffc72c"], [1, 1, "#f26a1b"], [2, 1, "#2fbf4a"], [3, 0, "#ff6fa8"], [3, 1, "#5b4bdb"],
];
function StripBricks({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 4 2" className="tb-bricks" style={flip ? { transform: "scaleX(-1)" } : undefined} shapeRendering="crispEdges" aria-hidden>
      {STRIP_BRICKS.map(([x, y, fill]) => <rect key={`${x}-${y}`} x={x} y={y} width={0.92} height={0.92} fill={fill} />)}
    </svg>
  );
}

export function TopBar() {
  const inner = (live: boolean) => (
    <>
      {/* the Victoria Memorial, blended faintly into both ends */}
      <span className="tb-mem tb-mem-l" aria-hidden />
      <span className="tb-mem tb-mem-r" aria-hidden />
      <StripBricks />
      <span className="tb-text">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/topbar/buildathon-wordmark-white.png" alt="Buildathon" />
        <span className="tb-sep" aria-hidden>/</span>
        {live ? (
          <span className="tb-detail tb-closed when-closed" style={{ overflow: "visible" }}>{!finalsOut && <span className="tb-live" aria-hidden />}{finalsOut ? "Final results are out" : "Top 30 announced"}</span>
        ) : (
          <span className="tb-detail tb-closed when-closed"><span className="tb-long">Submissions closed · </span>Results on {site.resultsDate}</span>
        )}
        <span className="tb-detail when-open"><span className="tb-long">Submission d</span><span className="tb-short">D</span>eadline extended to {site.registrationDeadline}<span className="tb-more"> · Portals close 11:59 PM IST</span></span>
      </span>
      {live && (
        <span className="tb-cta">
          View results
          <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden><path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      )}
      <StripBricks flip />
    </>
  );
  // Until site.resultsAt the bar is plain text; from then on it links to the leaderboard (layout.tsx adds html.results-live).
  return (
    <>
      <div className="topbar tb when-pre-results">{inner(false)}</div>
      <a href="/buildathon-2026/leaderboard" className="topbar tb when-results" aria-label={finalsOut ? "Final results are out. View results" : "Top 30 announced. View results"}>
        {inner(true)}
      </a>
    </>
  );
}

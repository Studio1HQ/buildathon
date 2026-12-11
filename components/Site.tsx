import Link from "next/link";
import { Px } from "./Logo";
import { Voxel, sprites } from "./Voxel";
import { PixelWordmark } from "./PixelWordmark";
import { site, sponsorCta } from "@/lib/content";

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

export function SectionHead({ tag, title, icon }: { tag: string; title: string; icon: SpriteName }) {
  return (
    <header className="head">
      <Voxel sprite={sprites[icon]} className="head-vox" />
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
    { label: "Rule book", href: site.rulebookUrl },
    { label: "Problem statements", href: "/problem-statements" },
    { label: "Partners", href: "/community-partners" },
    { label: "Sponsor", href: sponsorCta.href },
    { label: "Discord", href: site.discordUrl, ext: true },
    { label: "Brand kit", href: "/brand-kit" },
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
              l.href.startsWith("/") ? (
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
export function TopBar() {
  return (
    <div className="topbar">
      <Voxel sprite={BRICKS_LEFT} className="topbar-px topbar-px-left" />
      <a href="/problem-statements" className="topbar-text">
        <span className="topbar-live" aria-hidden />
        <span>
          <b>Buildathon is live</b>
        </span>
        <span className="topbar-sep" aria-hidden>/</span>
        <span>Problem statements out</span>
        <span className="topbar-sep topbar-wide" aria-hidden>/</span>
        <span className="topbar-wide">Registrations open till {site.registrationDeadline}</span>
        <span className="topbar-arrow" aria-hidden>→</span>
      </a>
      <Voxel sprite={BRICKS_RIGHT} className="topbar-px topbar-px-right" />
    </div>
  );
}

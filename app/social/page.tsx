/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Wordmark, Px } from "@/components/Logo";
import { Voxel, sprites } from "@/components/Voxel";
import { site, timeline, partnerPerks } from "@/lib/content";

/**
 * Social posters, 1080 x 1350 (4:5, Instagram and LinkedIn feed size).
 * Each renders at its exact pixel size and is exported to PNG in /assets/social
 * with a headless browser (see assets/README.md).
 *   /social?asset=register   Main Buildathon poster: register now
 *   /social?asset=sponsors   Call for sponsors
 *   /social?asset=partners   Call for community partners
 *   /social?asset=c1 … c6    Carousel: cover, about, timeline, tracks, opportunities, links
 */
export const metadata: Metadata = { title: "Social posters", robots: { index: false, follow: false } };

type S = keyof typeof sprites;
const KEYS = "ROYGBPVbg";

function rnd(n: number) {
  const s = Math.sin(n * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}

/** A cluster of toy bricks, densest in one corner. Fixed pattern per seed. */
function cluster(cols: number, rows: number, seed: number, corner: "tl" | "tr" | "bl" | "br", keys = KEYS) {
  const out: string[] = [];
  for (let y = 0; y < rows; y++) {
    let row = "";
    for (let x = 0; x < cols; x++) {
      const fx = corner === "tl" || corner === "bl" ? x / cols : 1 - x / cols;
      const fy = corner === "tl" || corner === "tr" ? y / rows : 1 - y / rows;
      const near = 1 - Math.min(1, Math.hypot(fx, fy) / 1.05);
      const r = rnd(seed * 97 + y * 31 + x * 7 + 1);
      row += r < near * 0.95 ? keys[Math.floor(rnd(seed + x * 13 + y * 5) * keys.length)] : ".";
    }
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
      rows[y] += [...line].map((c, x) => (c === "#" ? keys[Math.floor(rnd(seed + i * 53 + y * 11 + x * 3) * keys.length)] : ".")).join("");
      if (i < text.length - 1) rows[y] += ".";
    });
  });
  return rows;
}

const Bricks = ({ sprite, className }: { sprite: string[]; className: string }) => (
  <div className={`so-bricks ${className}`} aria-hidden>
    <Voxel sprite={sprite} />
  </div>
);

/** Footer: Studio1 logo and a link chip. */
const Foot = ({ link = "studio1hq.com", right }: { link?: string; right?: ReactNode }) => (
  <div className="so-foot">
    <img src="/studio1-logo.svg" alt="Studio1" className="so-foot-logo" />
    <span className="so-chip">{link}</span>
    {right}
  </div>
);

const Tag = ({ children }: { children: ReactNode }) => <span className="so-tag">{children}</span>;

const Page = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`so ${className}`}>
    <div className="so-grid" aria-hidden />
    {children}
  </div>
);

/** Carousel page number, top right. */
const Count = ({ n }: { n: number }) => <span className="so-count">{String(n).padStart(2, "0")} / 06</span>;


export default async function Social({ searchParams }: { searchParams: Promise<{ asset?: string }> }) {
  const { asset = "register" } = await searchParams;

  if (asset === "sponsors") {
    return (
      <Page className="so-call">
        <Bricks sprite={cluster(12, 9, 3, "tl")} className="so-tl so-blur" />
        <Bricks sprite={cluster(9, 7, 8, "tr")} className="so-tr" />
        <div className="so-body">
          <Tag>Call for sponsors</Tag>
          <h1 className="so-title">
            Back the people who <Px>b</Px>uild.
          </h1>
          <p className="so-lead">
            Buildathon 2026 by Studio1 brings developers, designers and students together to ship open-source projects. Put your brand in front of them.
          </p>
          <ul className="so-cards">
            <li>
              <Voxel sprite={sprites.heart} className="so-ico" />
              <b>Reach</b>
              <span>Logo on the site, socials and stage</span>
            </li>
            <li>
              <Voxel sprite={sprites.team} className="so-ico" />
              <b>Talent</b>
              <span>Meet builders who ship</span>
            </li>
            <li>
              <Voxel sprite={sprites.gift} className="so-ico" />
              <b>Product</b>
              <span>Get your tools into real projects</span>
            </li>
          </ul>
          <span className="so-btn">Become a sponsor</span>
        </div>
        <Bricks sprite={cluster(14, 7, 5, "br")} className="so-br" />
        <Foot />
      </Page>
    );
  }

  if (asset === "partners") {
    return (
      <Page className="so-call">
        <Bricks sprite={cluster(10, 8, 12, "tr")} className="so-tr so-blur" />
        <Bricks sprite={cluster(8, 6, 4, "tl")} className="so-tl" />
        <div className="so-body">
          <Tag>Call for community partners</Tag>
          <h1 className="so-title">
            Bring your community to the <Px>b</Px>uild.
          </h1>
          <p className="so-lead">Run a tech club, a college chapter or a developer community? Partner with Buildathon 2026 by Studio1.</p>
          <ul className="so-cards">
            {partnerPerks.map((p) => (
              <li key={p.title}>
                <Voxel sprite={sprites[p.icon as S]} className="so-ico" />
                <b>{p.title}</b>
                <span>{p.body.replace(/\.$/, "")}</span>
              </li>
            ))}
          </ul>
          <span className="so-btn">Become a partner</span>
        </div>
        <Bricks sprite={cluster(14, 7, 9, "br")} className="so-br" />
        <Foot />
      </Page>
    );
  }

  // ---------- Carousel: six slides, everything centred ----------

  if (asset === "c1") {
    return (
      <Page className="so-cover so-c">
        <Bricks sprite={cluster(12, 10, 21, "tl")} className="so-tl so-blur" />
        <Bricks sprite={cluster(10, 8, 22, "tr")} className="so-tr so-blur" />
        <div className="so-head so-c-cover">
          <p className="so-kicker">Everything you need to know about</p>
          <Wordmark />
          <Tag>{site.dateLine}</Tag>
        </div>
        <Bricks sprite={blockWord("2026", 7)} className="so-year" />
      </Page>
    );
  }

  if (asset === "c2") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(9, 7, 31, "tr")} className="so-tr" />
        <div className="so-stack">
          <p className="so-q">
            So, what is <mark>Buildathon</mark>?
          </p>
          <p className="so-big">
            A <em>free, hybrid hackathon</em> by <b>Studio1</b>, running <em>12 to 26 December 2026</em>.
          </p>
          <ol className="so-steps">
            <li>
              <span>01</span>Hack online for one week
            </li>
            <li>
              <span>02</span>Submit an open-source project
            </li>
            <li>
              <span>03</span>Shortlisted teams build and demo live
            </li>
          </ol>
          <p className="so-small">Teams of two. Students, professionals and hobbyists welcome.</p>
        </div>
        <Foot right={<Count n={2} />} />
      </Page>
    );
  }

  if (asset === "c3") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(10, 8, 41, "tl")} className="so-tl so-blur" />
        <div className="so-stack">
          <h2 className="so-h2">Why take part</h2>
          <ul className="so-why">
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
        <Foot right={<Count n={3} />} />
      </Page>
    );
  }

  if (asset === "c4") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(12, 8, 51, "tr")} className="so-tr" />
        <div className="so-stack">
          <h2 className="so-h2">Perks</h2>
          <div className="so-pool">
            <Voxel sprite={sprites.coins} className="so-ico-lg" />
            <b>₹20,000+</b>
            <span>Prize pool for the winner, 1st and 2nd runner-up</span>
          </div>
          <ul className="so-perks">
            <li>
              <Voxel sprite={sprites.team} className="so-ico" />
              <b>Career opportunities</b>
              <span>Studio1 is hiring</span>
            </li>
            <li>
              <Voxel sprite={sprites.shirt} className="so-ico" />
              <b>Goodies & swag</b>
              <span>For every finalist</span>
            </li>
            <li>
              <Voxel sprite={sprites.medal} className="so-ico" />
              <b>Mementos</b>
              <span>For the top three teams</span>
            </li>
            <li>
              <Voxel sprite={sprites.pizza} className="so-ico" />
              <b>Meals</b>
              <span>All through the final day</span>
            </li>
          </ul>
        </div>
        <Foot right={<Count n={4} />} />
      </Page>
    );
  }

  if (asset === "c5") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(10, 7, 61, "tl")} className="so-tl so-blur" />
        <div className="so-stack">
          <h2 className="so-h2">Timeline</h2>
          <ol className="so-time">
            {timeline.map((t) => (
              <li key={t.title}>
                <Voxel sprite={sprites[t.icon as S]} className="so-ico-sm" />
                <span className="so-date">{t.date}</span>
                <b>{t.title}</b>
              </li>
            ))}
          </ol>
          <p className="so-note">{site.provisional}</p>
        </div>
        <Foot right={<Count n={5} />} />
      </Page>
    );
  }

  if (asset === "c6") {
    return (
      <Page className="so-c">
        <Bricks sprite={cluster(12, 9, 71, "tr")} className="so-tr" />
        <div className="so-stack">
          <h2 className="so-h2">Register now</h2>
          <ul className="so-links">
            <li>
              <span className="so-lk">Register</span>
              <b>{site.registerUrl.replace("https://", "")}</b>
            </li>
            <li>
              <span className="so-lk">Discord</span>
              <b>{site.discordUrl.replace("https://", "")}</b>
            </li>
            <li>
              <span className="so-lk">Studio1</span>
              <b>{site.studioUrl.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</b>
            </li>
          </ul>
          <span className="so-btn">Register free · Deadline {site.registrationDeadline}</span>
        </div>
        <Foot right={<Count n={6} />} />
      </Page>
    );
  }

  // Main poster: register now.
  return (
    <Page className="so-cover">
      <Bricks sprite={cluster(12, 10, 1, "tl")} className="so-tl so-blur" />
      <Bricks sprite={cluster(10, 8, 2, "tr")} className="so-tr so-blur" />
      <div className="so-head">
        <p className="so-kicker">Studio1&apos;s hybrid hackathon is here</p>
        <Wordmark />
        <Tag>{site.dateLine}</Tag>
        <p className="so-lead so-center">
          One week of online hacking, then one day to build it live. Free to join, in teams of two, for students, professionals and hobbyists.
        </p>
        <span className="so-btn">Register free · by {site.registrationDeadline}</span>
      </div>
      <Bricks sprite={blockWord("2026", 3)} className="so-year" />
    </Page>
  );
}

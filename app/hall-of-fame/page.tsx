import type { Metadata } from "next";
import "./hall-of-fame.css";
import { Nav, Reveal } from "@/components/Interactive";
import { Footer } from "@/components/Site";
import { nav, site } from "@/lib/content";
import { famePosts } from "@/lib/hallOfFame";
import { PostMenu } from "./PostMenu";
import { PostWall } from "./PostWall";

export const metadata: Metadata = {
  title: "Hall of fame",
  description: "Posts from the teams building at Buildathon 2026 by Studio1.",
  alternates: { canonical: "/hall-of-fame" },
  openGraph: { url: "/hall-of-fame", title: "Hall of fame | Buildathon 2026 by Studio1" },
};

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
function Leaves({ flip }: { flip?: boolean }) {
  return (
    <svg className={`hf-leaves${flip ? " is-right" : ""}`} viewBox={`0 0 ${LEAVES[0].length} ${LEAVES.length}`} shapeRendering="crispEdges" fill="currentColor" aria-hidden>
      {LEAVES.flatMap((row, y) => [...row].map((c, x) => c === "X" && <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />))}
    </svg>
  );
}

export default function HallOfFame() {
  return (
    <>
      <link rel="preconnect" href="https://platform.twitter.com" />
      <link rel="preconnect" href="https://www.linkedin.com" />
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />
      <main className="hf-page">
        <header className="hf-header">
          <h1 className="page-title hf-title">
            <Leaves />
            <span>
              Hall of <span className="px-letter">f</span>ame
            </span>
            <Leaves flip />
          </h1>
          <p className="hf-intro">See what the teams are building, in their own posts. To join them, post about your build with the hashtag and tag @Studio1HQ.</p>
          <p className="hf-tag">#Buildathon2026</p>
          <PostMenu />
        </header>
        <PostWall posts={famePosts} />
      </main>
      <Footer />
    </>
  );
}

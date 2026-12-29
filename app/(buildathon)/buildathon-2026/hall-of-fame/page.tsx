import type { Metadata } from "next";
import { share } from "@/lib/seo";
import "./hall-of-fame.css";
import { Nav, Reveal } from "@/components/Interactive";
import { Footer } from "@/components/Site";
import { Leaves } from "@/components/Leaves";
import { nav, site } from "@/lib/content";
import { famePosts } from "@/lib/hallOfFame";
import { PostMenu } from "./PostMenu";
import { PostWall } from "./PostWall";

export const metadata: Metadata = {
  title: "Hall of fame",
  description: "Posts from the teams building at Buildathon 2026 by Studio1.",
  alternates: { canonical: "/buildathon-2026/hall-of-fame" },
  openGraph: share("/buildathon-2026/hall-of-fame", "Hall of fame"),
};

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

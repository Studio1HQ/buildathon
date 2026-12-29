import Link from "next/link";
import type { Metadata } from "next";
import { share } from "@/lib/seo";
import { IdCardMaker } from "@/components/IdCard";
import { Nav } from "@/components/Interactive";
import { Footer, PixelTitle } from "@/components/Site";
import { Voxel, sprites } from "@/components/Voxel";
import { nav, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get your badge",
  description: "Shortlisted in the Top 30 at Buildathon 2026 by Studio1? Upload your photo, generate your Top 30 badge and share it on LinkedIn, X, Facebook and Instagram.",
  alternates: { canonical: "/buildathon-2026/badge" },
  openGraph: share("/buildathon-2026/badge", "Get your badge"),
};

export default function BadgePage() {
  return (
    <>
      <Nav links={nav} cta={site.primaryCta} />
      <main>
        <section className="hero hero-sub badge-hero" id="badge-top">
          <div className="floater f-gear" aria-hidden>
            <Voxel sprite={sprites.gear} />
          </div>
          <div className="floater f-heart" aria-hidden>
            <Voxel sprite={sprites.heart} />
          </div>
          <div className="hero-center">
            <h1 className="page-title badge-title">
              Top 30, <span className="badge-title-em"><PixelTitle text="make it off[i]cial." /></span>
            </h1>
            <p className="hero-intro">
              Shortlisted for the live round? Upload your photo and generate your Top 30 badge. Tell your network you made the cut.
            </p>
          </div>
        </section>

        <section className="section badge-section">
          <IdCardMaker />
          <p className="badge-foot">
            Official site{" "}
            <a href={site.studioUrl} target="_blank" rel="noopener noreferrer">
              studio1hq.com
            </a>{" "}
            · <Link href="/buildathon-2026/brand-kit">Brand kit and slide template</Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

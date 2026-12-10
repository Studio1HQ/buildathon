import Link from "next/link";
import type { Metadata } from "next";
import { IdCardMaker } from "@/components/IdCard";
import { Nav } from "@/components/Interactive";
import { Footer, PixelTitle } from "@/components/Site";
import { Voxel, sprites } from "@/components/Voxel";
import { nav, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get your badge",
  description: "Approved for Buildathon 2026 by Studio1? Upload your photo, generate your badge and share it on LinkedIn, X, Facebook and Instagram.",
  alternates: { canonical: "/badge" },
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
              You&apos;re approved, <span className="badge-title-em"><PixelTitle text="make it off[i]cial." /></span>
            </h1>
            <p className="hero-intro">
              Upload your photo and generate your Buildathon 2026 badge. Tell your network you&apos;re building, {site.dateDisplay}.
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
            · <Link href="/brand-kit">Brand kit and slide template</Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

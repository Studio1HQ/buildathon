import Link from "next/link";
import type { Metadata } from "next";
import Script from "next/script";
import { Nav } from "@/components/Interactive";
import { Footer } from "@/components/Site";
import { Voxel, sprites } from "@/components/Voxel";
import { nav, site } from "@/lib/content";
import { eventState } from "@/lib/eventState";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Script id="event-state">{eventState}</Script>
      <Nav links={nav} cta={site.primaryCta} />
      <main>
        <section className="hero hero-sub nf">
          <div className="floater f-gear" aria-hidden>
            <Voxel sprite={sprites.gear} />
          </div>
          <div className="floater f-heart" aria-hidden>
            <Voxel sprite={sprites.heart} />
          </div>
          <div className="floater f-cursor" aria-hidden>
            <Voxel sprite={sprites.cursor} />
          </div>

          <div className="hero-center">
            <span className="status">
              <span className="dot dot-off" aria-hidden />
              Error 404
            </span>
            <div className="nf-code" aria-hidden>
              <span>4</span>
              <Voxel sprite={sprites.question} className="nf-vox" />
              <span>4</span>
            </div>
            <h1 className="nf-title">
              Page not fo<span className="px-letter">u</span>nd
            </h1>
            <p className="hero-intro">This page doesn&apos;t exist, or it has moved.</p>
            <div className="ctas">
              <Link href="/buildathon-2026" className="btn btn-dark">
                Back to Buildathon
              </Link>
              <Link href="/buildathon-2026/community-partners" className="btn btn-soft">
                Community partners
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

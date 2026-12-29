import Link from "next/link";
import type { Metadata } from "next";
import { share } from "@/lib/seo";
import { Nav, Reveal } from "@/components/Interactive";
import { Footer, SectionHead, SideVox } from "@/components/Site";
import { Voxel, sprites } from "@/components/Voxel";
import { nav, site, sponsorPerks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "The sponsors backing Buildathon 2026 by Studio1. Sponsor applications are now closed.",
  alternates: { canonical: "/buildathon-2026/sponsors" },
  openGraph: share("/buildathon-2026/sponsors", "Sponsors"),
};

export default function Sponsors() {
  return (
    <>
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />

      <main>
        <section className="hero hero-sub">
          <div className="floater f-heart" aria-hidden>
            <Voxel sprite={sprites.heart} />
          </div>
          <div className="floater f-smiley" aria-hidden>
            <Voxel sprite={sprites.smiley} />
          </div>
          <div className="floater f-gear" aria-hidden>
            <Voxel sprite={sprites.gear} />
          </div>

          <div className="hero-center">
            <span className="status">
              <span className="dot dot-off" aria-hidden />
              Applications closed
            </span>
            <h1 className="page-title">Spo<span className="px-letter">n</span>sors</h1>
            <p className="hero-intro">Back the people who build.</p>
            <div className="ctas">
              <Link href="/buildathon-2026#sponsors" className="btn btn-blue">
                Meet our sponsors
              </Link>
              <Link href="/buildathon-2026" className="btn btn-soft">
                Back to Buildathon
              </Link>
            </div>
          </div>
        </section>

        <section className="section reveal">
          <SideVox name="rainbow" side="left" top="90px" size={130} tilt={-12} />
          <SectionHead tag="Why sponsor" title="W[h]at you get" icon="star" />
          <div className="agenda">
            {sponsorPerks.map((p) => (
              <article key={p.title} className="day">
                <Voxel sprite={sprites[p.icon as keyof typeof sprites]} className="day-vox" />
                <h3>{p.title}</h3>
                <p className="day-date">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="apply" className="section reveal">
          <SideVox name="cursor" side="right" top="130px" size={80} tilt={-14} />
          <SectionHead tag="Applications" title="Applications closed" icon="heart" />
          <div className="banner">
            <Voxel sprite={sprites.star} className="banner-vox" />
            <div className="banner-text">
              <h3>Sponsor applications are closed</h3>
              <p>Thank you for the interest. We&apos;re no longer taking new sponsors for Buildathon 2026.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

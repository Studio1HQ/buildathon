import Link from "next/link";
import type { Metadata } from "next";
import { Nav, Reveal } from "@/components/Interactive";
import { ExternalLink, Footer, SectionHead, SideVox } from "@/components/Site";
import { Voxel, sprites } from "@/components/Voxel";
import { nav, site, sponsorPerks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Sponsor Buildathon 2026 by Studio1. Put your brand in front of developers shipping open source, meet the builders and see teams build on your tools. Apply in one short form.",
  alternates: { canonical: "/sponsors" },
  openGraph: { url: "/sponsors", title: "Become a sponsor | Buildathon 2026 by Studio1" },
};

// A Google Form can be embedded by adding ?embedded=true to its full docs.google.com URL.
const embeddable = site.sponsorFormUrl.includes("docs.google.com/forms");
const embedUrl = embeddable
  ? `${site.sponsorFormUrl}${site.sponsorFormUrl.includes("?") ? "&" : "?"}embedded=true`
  : null;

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
              <span className="dot" aria-hidden />
              Applications open
            </span>
            <h1 className="page-title">Spo<span className="px-letter">n</span>sors</h1>
            <p className="hero-intro">Back the people who build.</p>
            <div className="ctas">
              <ExternalLink href={site.sponsorFormUrl} className="btn btn-blue">
                Apply now
              </ExternalLink>
              <Link href="/" className="btn btn-soft">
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
          <SectionHead tag="Apply" title="Sponsor t[h]e Buildathon" icon="heart" />
          {embedUrl ? (
            <iframe className="form-embed" src={embedUrl} title="Sponsor application" loading="lazy" />
          ) : (
            <div className="banner">
              <Voxel sprite={sprites.star} className="banner-vox" />
              <div className="banner-text">
                <h3>One short form</h3>
                <p>Tell us about your company and goals. We reply within a few days.</p>
              </div>
              <ExternalLink href={site.sponsorFormUrl} className="btn btn-blue">
                Open the form
              </ExternalLink>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}

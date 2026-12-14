import Link from "next/link";
import type { Metadata } from "next";
import { Nav, Reveal } from "@/components/Interactive";
import { ExternalLink, Footer, SectionHead, SideVox } from "@/components/Site";
import { Voxel, sprites } from "@/components/Voxel";
import { nav, partnerPerks, site, sponsors } from "@/lib/content";

export const metadata: Metadata = {
  title: "Community partners",
  description:
    "Partner your tech community with Buildathon 2026 by Studio1. Get featured on the site and socials, seats at the final day and credit at the closing ceremony. Apply in one short form.",
  alternates: { canonical: "/community-partners" },
  openGraph: { url: "/community-partners", title: "Become a community partner | Buildathon 2026 by Studio1" },
};

// A Google Form can be embedded by adding ?embedded=true to its full docs.google.com URL.
const embeddable = site.partnerFormUrl.includes("docs.google.com/forms");
const embedUrl = embeddable
  ? `${site.partnerFormUrl}${site.partnerFormUrl.includes("?") ? "&" : "?"}embedded=true`
  : null;

export default function CommunityPartners() {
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
            <h1 className="page-title">Communit<span className="px-letter">y</span> partners</h1>
            <p className="hero-intro">Bring your community to the Buildathon.</p>
            <div className="ctas">
              <ExternalLink href={site.partnerFormUrl} className="btn btn-blue">
                Apply now
              </ExternalLink>
              <Link href="/" className="btn btn-soft">
                Back to Buildathon
              </Link>
            </div>
          </div>
        </section>

        <section id="apply" className="section reveal">
          <SideVox name="cursor" side="right" top="130px" size={80} tilt={-14} />
          <SectionHead tag="Apply" title="Partner wit[h] us" icon="heart" />
          {embedUrl ? (
            <iframe className="form-embed" src={embedUrl} title="Community partner application" loading="lazy" />
          ) : (
            <div className="banner">
              <Voxel sprite={sprites.star} className="banner-vox" />
              <div className="banner-text">
                <h3>Apply on Luma</h3>
                <p>Tell us about your community. We reply within a few days.</p>
              </div>
              <ExternalLink href={site.partnerFormUrl} className="btn btn-blue">
                Apply on Luma
              </ExternalLink>
            </div>
          )}
        </section>

        <section className="section reveal">
          <SideVox name="rainbow" side="left" top="90px" size={130} tilt={-12} />
          <SectionHead tag="Why partner" title="W[h]at you get" icon="star" />
          <div className="agenda">
            {partnerPerks.map((p) => (
              <article key={p.title} className="day">
                <Voxel sprite={sprites[p.icon as keyof typeof sprites]} className="day-vox" />
                <h3>{p.title}</h3>
                <p className="day-date">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="partners" className="section reveal">
          <SectionHead tag="Community partners" title="Our communit[y]" icon="rainbow" />
          <div className="tier cp-all">
            <div className="tier-logos">
              {sponsors
                .filter((sp) => sp.tier === "community")
                .map((sp) => {
                  // eslint-disable-next-line @next/next/no-img-element
                  const mark = sp.logo ? <img src={sp.logo} alt={sp.name} className="tier-logo" data-name={sp.name.toLowerCase()} draggable={false} /> : <span className="sponsor-name">{sp.name}</span>;
                  const url = sp.link ?? sp.href;
                  return url ? (
                    <ExternalLink key={sp.name} href={url} className="tier-tile" aria-label={sp.name}>
                      {mark}
                    </ExternalLink>
                  ) : (
                    <div key={sp.name} className="tier-tile">
                      {mark}
                    </div>
                  );
                })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

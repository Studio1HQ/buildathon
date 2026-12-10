import type { Metadata } from "next";
import { Nav, Reveal } from "@/components/Interactive";
import { Footer, PixelTitle } from "@/components/Site";
import { Voxel, sprites } from "@/components/Voxel";
import { brandKit, deck, nav, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Brand kit",
  description: "Download the Buildathon 2026 by Studio1 logo, icon, Studio1 logo and the 7-slide presentation template (PPTX and PDF).",
  alternates: { canonical: "/brand-kit" },
};

export default function BrandKit() {
  return (
    <>
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />
      <main>
        <section className="hero hero-sub kit-hero">
          <div className="floater f-gear" aria-hidden>
            <Voxel sprite={sprites.gear} />
          </div>
          <div className="floater f-heart" aria-hidden>
            <Voxel sprite={sprites.heart} />
          </div>
          <div className="hero-center">
            <h1 className="page-title">
              <PixelTitle text="Bra[n]d kit" />
            </h1>
            <p className="hero-intro">Logos and artwork for posts, slides and community shout-outs.</p>
          </div>
        </section>

        <section className="section">
          <div className="kit-grid stagger">
            {brandKit.map((b) => (
              <a key={b.file} href={b.file} download className="kit-item">
                <span className={`kit-thumb${b.file.includes("icon") ? " kit-thumb-icon" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.file} alt={b.name} loading="lazy" />
                </span>
                <span className="kit-row">
                  <span className="kit-text">
                    <span className="kit-name">{b.name}</span>
                    <span className="kit-meta">{b.meta}</span>
                  </span>
                  <span className="kit-dl">
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 4v11" />
                      <path d="m7 10 5 5 5-5" />
                      <path d="M5 20h14" />
                    </svg>
                    Download
                  </span>
                </span>
              </a>
            ))}
          </div>
          <p className="provisional">Please keep the logos unaltered and on plain backgrounds.</p>
        </section>

        <section className="section deck-section" id="deck">
          <div className="deck-card">
            <a href={deck.pdf} target="_blank" rel="noopener noreferrer" className="deck-thumb" aria-label="Preview the presentation template (PDF)">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={deck.preview} alt="Cover slide of the Buildathon 2026 presentation template" loading="lazy" />
            </a>
            <div className="deck-body">
              <p className="deck-kicker">{deck.meta}</p>
              <h2 className="deck-title">
                <PixelTitle text="Presentation te[m]plate" />
              </h2>
              <div className="deck-actions">
                <a href={deck.pptx} download className="btn btn-blue btn-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v11" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M5 20h14" />
                  </svg>
                  Download PPTX
                </a>
                <a href={deck.pdf} download className="btn btn-soft btn-icon">
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 4v11" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M5 20h14" />
                  </svg>
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

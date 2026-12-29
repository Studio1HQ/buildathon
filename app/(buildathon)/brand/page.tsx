import type { Metadata } from "next";
import { Wordmark } from "@/components/Logo";
import { Voxel, sprites } from "@/components/Voxel";
import { site } from "@/lib/content";
import { IdFormBanner } from "./IdFormBanner";

/**
 * Brand asset sheet. Each asset renders at its exact pixel size and is
 * exported to PNG with a headless browser into /assets (see assets/README.md).
 *   /brand?asset=form   Google Forms header, 1600 x 400
 *   /brand?asset=idform Participant ID card photo form header, 1600 x 400
 *   /brand?asset=og     Social preview, 1200 x 630
 *   /brand?asset=notion Notion page cover, 1500 x 600 (key content in the middle band)
 *   /brand?asset=logo   Logo lockup, 1200 x 600, transparent
 *   /brand?asset=apple  Apple touch icon, 180 x 180
 *   /brand?asset=icon   Favicon source, 512 x 512, transparent
 *   /brand?asset=vox&name=heart  One voxel object, 600 x 600, transparent
 */
export const metadata: Metadata = { title: "Brand assets", robots: { index: false, follow: false } };

type S = keyof typeof sprites;

const Fl = ({ s, c }: { s: S; c: string }) => (
  <div className={`b-vox ${c}`} aria-hidden>
    <Voxel sprite={sprites[s]} />
  </div>
);

export default async function Brand({ searchParams }: { searchParams: Promise<{ asset?: string; name?: string }> }) {
  const { asset = "form", name = "heart" } = await searchParams;

  // A single voxel object on a transparent background, for slides and print.
  if (asset === "vox" && name in sprites) {
    return (
      <div className="brand brand-vox">
        <Voxel sprite={sprites[name as S]} />
      </div>
    );
  }

  if (asset === "icon" || asset === "apple") {
    return (
      <div className={`brand brand-${asset}`}>
        <img src="/brand-kit/buildathon-icon.svg" alt="" className="brand-icon-svg" />
      </div>
    );
  }

  if (asset === "idform") return <IdFormBanner />;

  if (asset === "logo") {
    // Logo only: "Buildathon by Studio1", transparent background
    return (
      <div className="brand brand-logo">
        <Wordmark />
      </div>
    );
  }

  if (asset === "og") {
    return (
      <div className="brand brand-og">
        <Fl s="rainbow" c="o-rainbow" />
        <Fl s="gear" c="o-gear" />
        <Fl s="heart" c="o-heart" />
        <Fl s="smiley" c="o-smiley" />
        <Fl s="trophy" c="o-trophy" />
        <Fl s="tv" c="o-tv" />
        <Fl s="picture" c="o-picture" />
        <div className="b-center">
          <p className="b-kicker">Hybrid hackathon · Teams of two · Free</p>
          <Wordmark date={site.dateDisplay} />
        </div>
      </div>
    );
  }

  if (asset === "notion") {
    // Notion crops covers to a wide strip, so everything that matters sits in the middle third.
    return (
      <div className="brand brand-notion">
        <Fl s="rainbow" c="n-rainbow" />
        <Fl s="gear" c="n-gear" />
        <Fl s="heart" c="n-heart" />
        <Fl s="smiley" c="n-smiley" />
        <Fl s="trophy" c="n-trophy" />
        <Fl s="picture" c="n-picture" />
        <div className="b-center">
          <Wordmark date={site.dateDisplay} />
        </div>
      </div>
    );
  }

  // Google Forms header: the form title shows below it, so it stays visual and centred.
  return (
    <div className="brand brand-form">
      <Fl s="gear" c="g-gear" />
      <Fl s="rainbow" c="g-rainbow" />
      <Fl s="tv" c="g-tv" />
      <Fl s="heart" c="g-heart" />
      <Fl s="smiley" c="g-smiley" />
      <Fl s="trophy" c="g-trophy" />
      <Fl s="picture" c="g-picture" />
      <div className="b-center">
        <Wordmark date={site.dateDisplay} />
      </div>
    </div>
  );
}

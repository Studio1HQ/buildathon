import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "../leaderboard.css";
import { Nav } from "@/components/Interactive";
import { Footer } from "@/components/Site";
import { nav, site } from "@/lib/content";
import { awards } from "@/lib/finalResults";
import { leaderboard } from "@/lib/leaderboard";

// One page per winner, so a shared link shows that winner's image on LinkedIn, X and WhatsApp.
export const generateStaticParams = () => awards.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return awards.find((a) => a.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await find(params);
  if (!a) return { title: "Page not found", robots: { index: false } };
  const title = `${a.who}: ${a.place}`;
  const images = [{ url: `/winners/share/${a.slug}.png`, width: 1200, height: 630, alt: a.text }];
  return {
    title,
    description: a.text,
    alternates: { canonical: `/buildathon-2026/leaderboard/${a.slug}` },
    openGraph: { url: `/buildathon-2026/leaderboard/${a.slug}`, title: `${title} | Buildathon 2026 by Studio1`, description: a.text, images },
    twitter: { card: "summary_large_image", title: `${title} | Buildathon 2026 by Studio1`, description: a.text, images },
    robots: leaderboard.published ? undefined : { index: false, follow: true },
  };
}

export default async function WinnerPage({ params }: Props) {
  const a = await find(params);
  if (!a) notFound();
  return (
    <>
      <Nav links={nav} cta={site.primaryCta} />
      <main className="lb-page fr-one">
        <h1>{a.who}</h1>
        <p>{a.text}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/winners/share/${a.slug}.png`} alt="" width={1200} height={630} />
        <Link href="/buildathon-2026/leaderboard" className="btn btn-dark">See all the results</Link>
      </main>
      <Footer />
    </>
  );
}

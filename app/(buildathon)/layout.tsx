import type { Metadata } from "next";
import { TopBar } from "@/components/Site";
import { site } from "@/lib/content";
import { abs } from "@/lib/seo";

const name = `${site.name} ${site.edition} by Studio1`, title = `${name} | Hackathon in Kolkata, 12 to 26 December`;

/** The frame of the Buildathon 2026, now an archive. Its pages are under /buildathon-2026; its certificates stay at /certificate, the address printed on them.
 *  It has its own top bar, icon, 404 and words for search engines, so nothing of it shows up under New Year's Hack (../layout.tsx) and the other way round. */
export const metadata: Metadata = {
  title: { absolute: title, template: `%s | ${name}` },
  description: site.description,
  keywords: site.keywords,
  applicationName: `${site.name} by Studio1`,
  manifest: "/buildathon-2026/manifest.webmanifest",
  openGraph: {
    type: "website",
    url: "/buildathon-2026",
    siteName: `${site.name} by Studio1`,
    title,
    description: site.description,
    locale: "en_IN",
    images: [{ url: abs("/og.png"), width: 1200, height: 630, alt: name }],
  },
  // Local search: the final day was held in Kolkata, West Bengal
  other: { "geo.region": "IN-WB", "geo.placename": "Kolkata", "geo.position": "22.5726;88.3639", ICBM: "22.5726, 88.3639" },
};

export default function BuildathonLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      {children}
    </>
  );
}

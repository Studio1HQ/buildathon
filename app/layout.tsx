import type { Metadata, Viewport } from "next";
import { GeistPixelSquare } from "geist/font/pixel";
import { Figtree } from "next/font/google";
import "./globals.css";
import "./hero-phone.css";
import { site } from "@/lib/content";
import { abs, jsonLd } from "@/lib/seo";
import { TopBar } from "@/components/Site";
import { ClickSound } from "@/components/ClickSound";

// Same faces as the Studio One Discord site: Figtree + Geist Pixel Square.
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

const title = `${site.name} ${site.edition} by Studio1 | Hybrid hackathon, 12 to 26 December`;

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: title, template: `%s | ${site.name} ${site.edition} by Studio1` },
  description: site.description,
  keywords: site.keywords,
  applicationName: `${site.name} by Studio1`,
  authors: [{ name: "Studio One", url: abs() }],
  creator: "Studio One",
  publisher: "Studio One",
  category: "technology",
  alternates: { canonical: abs("/") },
  openGraph: {
    type: "website",
    url: abs("/"),
    siteName: `${site.name} by Studio1`,
    title,
    description: site.description,
    locale: "en_IN",
    images: [{ url: abs("/og.png"), width: 1200, height: 630, alt: `${site.name} ${site.edition} by Studio1` }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [abs("/og.png")],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Favicon: app/favicon.ico, app/icon.svg and app/apple-icon.png (linked automatically by Next.js)
  formatDetection: { email: false, telephone: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${GeistPixelSquare.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
        />
        <TopBar />
        {children}
        <ClickSound />
      </body>
    </html>
  );
}

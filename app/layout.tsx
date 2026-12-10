import type { Metadata, Viewport } from "next";
import Script from "next/script";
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

// Google Analytics: the same GA4 property as www.studio1hq.com (G-2VTPYVBGWQ), so someone who
// moves between the two sites counts once; filter reports by hostname to see the Buildathon alone.
// Production deployments only (previews send nothing). No cookie banner, so visitors in the EEA,
// the UK and Switzerland stay at "denied" (cookieless pings only); ads are denied everywhere.
// Dashboard users (studio1_team cookie) count as internal traffic. A click on any Register link
// (site.registerUrl, the Google Form) sends register_click.
const GA_ID = "G-2VTPYVBGWQ";
const CONSENT_REGIONS = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
const gaInit = `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
var ads={ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
gtag("consent","default",Object.assign({analytics_storage:"denied",region:${JSON.stringify(CONSENT_REGIONS)}},ads));
gtag("consent","default",Object.assign({analytics_storage:"granted"},ads));
if(/(?:^|; )studio1_team=1(?:;|$)/.test(document.cookie))gtag("set",{traffic_type:"internal"});
gtag("js",new Date());
gtag("config",${JSON.stringify(GA_ID)});
function onClick(e){if(e.type==="auxclick"&&e.button!==1)return;var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(a&&a.href===${JSON.stringify(site.registerUrl)})gtag("event","register_click",{link_url:a.href});}
document.addEventListener("click",onClick,true);document.addEventListener("auxclick",onClick,true);
function load(){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(${JSON.stringify(GA_ID)});document.head.appendChild(s);}
if(window.matchMedia&&matchMedia("(max-width: 767px)").matches){var later=function(){if(window.requestIdleCallback)requestIdleCallback(load,{timeout:3000});else setTimeout(load,1);};if(document.readyState==="complete")later();else addEventListener("load",later,{once:true});}else load();`;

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
        {process.env.VERCEL_ENV === "production" && (
          <Script id="ga-init" strategy="afterInteractive">
            {gaInit}
          </Script>
        )}
      </body>
    </html>
  );
}

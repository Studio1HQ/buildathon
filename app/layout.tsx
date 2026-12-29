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

const title = `${site.name} ${site.edition} by Studio1 | Hackathon in Kolkata, 12 to 26 December`;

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
  alternates: { canonical: abs("/2026") },
  openGraph: {
    type: "website",
    url: abs("/2026"),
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
  // Local search: the final day is held in Kolkata, West Bengal
  other: { "geo.region": "IN-WB", "geo.placename": "Kolkata", "geo.position": "22.5726;88.3639", ICBM: "22.5726, 88.3639" },
};

// Partner links: www.buildathon.studio1hq.com/?ref=<code>, e.g. ?ref=reactkolkata. The code is kept in this
// browser for 30 days, and every Register link then opens the Google Form with its optional "Referral code"
// question (last page) already filled in, so the responses sheet's Partners tab counts sign-ups per partner.
// For Google Analytics, ?ref= is turned into utm_source=<code>&utm_medium=partner before gtag.js reads the
// URL, so each partner shows up as its own traffic source. Runs on every deployment, previews included.
const REGISTER_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSf2MoUdSsyxu0v5KucXp1qYjerrDTb4P_a51bDv_vThRaollg/viewform";
const REFERRAL_ENTRY = "entry.1549098717"; // the form's "Referral code" question
const partnerInit = `(function(){
var KEY="buildathon-partner",DAYS=30,REG=${JSON.stringify(site.registerUrl)},FORM=${JSON.stringify(REGISTER_FORM)},ENTRY=${JSON.stringify(REFERRAL_ENTRY)};
function clean(v){v=String(v||"").trim().toLowerCase();return /^[a-z0-9-]{2,40}$/.test(v)?v:"";}
var u=new URL(location.href),q=u.searchParams,code=clean(q.get("ref"))||(q.get("utm_medium")==="partner"?clean(q.get("utm_source")):"");
if(code){try{localStorage.setItem(KEY,JSON.stringify({code:code,at:Date.now()}));}catch(e){}
if(q.has("ref")){q.delete("ref");if(!q.has("utm_source")){q.set("utm_source",code);q.set("utm_medium","partner");q.set("utm_campaign","buildathon-2026");}var qs=q.toString();history.replaceState(history.state,"",u.pathname+(qs?"?"+qs:"")+u.hash);}}
function partner(){if(code)return code;try{var s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&Date.now()-s.at<DAYS*864e5)return clean(s.code);}catch(e){}return "";}
window.buildathonPartner=partner;
function prefill(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;if(a.href!==REG&&a.getAttribute("data-register")!=="1")return;var p=partner();if(!p)return;a.setAttribute("data-register","1");a.href=FORM+"?usp=pp_url&"+ENTRY+"="+encodeURIComponent(p);}
["pointerdown","focusin","click","auxclick","contextmenu"].forEach(function(t){document.addEventListener(t,prefill,true);});
})();
`;

// Google Analytics: the same GA4 property as www.studio1hq.com (G-2VTPYVBGWQ), so someone who
// moves between the two sites counts once; filter reports by hostname to see the Buildathon alone.
// Production deployments only (previews send nothing). No cookie banner, so visitors in the EEA,
// the UK and Switzerland stay at "denied" (cookieless pings only); ads are denied everywhere.
// Dashboard users (studio1_team cookie) count as internal traffic. A click on any Register link
// (site.registerUrl, the Google Form) sends register_click with the partner code, or "none".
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
function onClick(e){if(e.type==="auxclick"&&e.button!==1)return;var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(a&&(a.href===${JSON.stringify(site.registerUrl)}||a.getAttribute("data-register")==="1"))gtag("event","register_click",{partner:(window.buildathonPartner&&window.buildathonPartner())||"none"});}
document.addEventListener("click",onClick,true);document.addEventListener("auxclick",onClick,true);
function load(){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(${JSON.stringify(GA_ID)});document.head.appendChild(s);}
if(window.matchMedia&&matchMedia("(max-width: 767px)").matches){var later=function(){if(window.requestIdleCallback)requestIdleCallback(load,{timeout:3000});else setTimeout(load,1);};if(document.readyState==="complete")later();else addEventListener("load",later,{once:true});}else load();`;

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${GeistPixelSquare.variable}`} suppressHydrationWarning>
      <body>
        {/* After the deadline, mark the page closed before it paints: register and submit buttons swap to their closed state. */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `(function(){var c=Date.parse(${JSON.stringify(site.closesAt)}),d=c-Date.now();function s(){document.documentElement.classList.add("reg-closed")}if(d<=0)s();else if(d<864e5)setTimeout(s,d)})();(function(){var r=Date.parse(${JSON.stringify(site.resultsAt)})-Date.now();function l(){document.documentElement.classList.add("results-live")}if(r<=0)l();else if(r<864e5)setTimeout(l,r)})();(function(){var f=Date.parse(${JSON.stringify(site.finaleSubmitAt)})-Date.now();function o(){document.documentElement.classList.add("finale-live")}if(f<=0)o();else if(f<864e5)setTimeout(o,f)})();`,
          }}
        />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c") }}
        />
        <TopBar />
        {children}
        <ClickSound />
        <Script id="site-init" strategy="afterInteractive">
          {process.env.VERCEL_ENV === "production" ? partnerInit + gaInit : partnerInit}
        </Script>
      </body>
    </html>
  );
}

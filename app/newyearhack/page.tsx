import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LumaLabel } from "./Postcard";
import { Invitation } from "./Invitation";
import "./nyh.css";

/* eslint-disable @next/next/no-img-element */
// New Year's Hack by Studio1: one blue screen with a printed mountain. "Get invitation" asks for a name and opens the envelope; RSVP is on Luma.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--ny-sans" });
const LUMA_URL = "https://luma.com/9xqa1ewd";
const PREVIEW = { url: "/newyearhack/og-mountain.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1, a hackathon to start the year building" };

export const metadata: Metadata = {
  title: { absolute: "New Year's Hack 2027 by Studio1" },
  description: "New Year's Hack 2027 by Studio1: a free, online, two-week buildathon from 16 to 31 January 2027. RSVP on Luma for updates.",
  alternates: { canonical: "/newyearhack" },
  openGraph: { title: "New Year's Hack 2027 by Studio1", description: "A hackathon to start the year building. Register for updates.", url: "/newyearhack", images: [PREVIEW] },
  twitter: { card: "summary_large_image", title: "New Year's Hack 2027 by Studio1", description: "A hackathon to start the year building. Register for updates.", images: [PREVIEW] },
};

const Rsvp = () => (
  <a className="nyh-btn nyh-rsvp" href={LUMA_URL} target="_blank" rel="noopener noreferrer" aria-label="RSVP on Luma">
    <LumaLabel words="RSVP on" w={400} />
  </a>
);

/** One laurel branch; the second one in a row is mirrored in CSS. */
const Laurel = () => (
  <svg viewBox="3.8 -0.9 38.1 66.7" aria-hidden>
    <path fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" d="M40.93 61.96A33 32.34 0 0 1 23.92 5.97" />
    <path fill="currentColor" d="M33.11 59.77C29.55 56.43 22.86 57.25 18.21 63.08C24.89 66.39 31.30 64.30 33.11 59.77ZM30.00 58.29C32.27 54.90 30.65 49.71 25.16 46.98C23.35 52.84 25.99 57.59 30.00 58.29ZM23.49 53.65C21.44 49.58 15.29 48.16 9.34 51.79C14.15 56.84 20.46 57.05 23.49 53.65ZM21.09 51.22C24.17 48.97 24.41 43.89 20.46 39.72C16.99 44.30 17.79 49.33 21.09 51.22ZM16.60 44.68C16.09 40.47 11.17 37.26 4.80 38.55C7.41 44.50 12.86 46.69 16.60 44.68ZM15.19 41.59C18.60 40.60 20.42 36.23 18.29 31.33C13.80 34.23 12.90 38.88 15.19 41.59ZM13.25 33.94C14.14 30.11 10.87 25.77 4.93 24.87C5.31 30.87 9.35 34.50 13.25 33.94ZM13.01 30.56C16.28 30.79 19.26 27.56 18.95 22.62C14.13 23.72 11.87 27.48 13.01 30.56ZM13.85 22.73C15.83 19.70 14.36 14.91 9.51 12.26C7.95 17.57 10.30 21.99 13.85 22.73ZM14.80 19.47C17.56 20.69 21.15 18.84 22.44 14.47C17.93 13.90 14.79 16.45 14.80 19.47ZM18.32 12.39C20.97 10.41 21.21 5.84 17.87 2.05C14.87 6.12 15.51 10.65 18.32 12.39ZM20.35 9.65C22.35 11.56 26.00 11.09 28.48 7.74C24.78 5.85 21.29 7.05 20.35 9.65ZM23.92 5.97C26.91 7.00 30.71 4.74 31.98 0.05C27.13 -0.14 23.83 2.80 23.92 5.97Z" />
  </svg>
);

export default function NewYearsHack() {
  return (
    <main className={`nyh ${inter.variable}`}>
      <section className="ny-hero">
        <img className="ny-mountain" src="/newyearhack/mountain-print.webp" alt="" width={2160} height={1330} fetchPriority="high" />
        <div className="ny-by">
          <span><Laurel />in partnership with<Laurel /></span>
          <a href="https://getbusbar.com" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/busbar-white.svg" alt="Busbar" width={86} height={27} /></a>
          <a href="https://www.cybedefend.com" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/cybedefend.svg" alt="CybeDefend" width={117} height={20} /></a>
        </div>
        <div className="ny-head">
          <h1><span>new year’s</span> <span>hack 2027</span></h1>
          <p className="ny-host">by <a href="https://www.studio1hq.com" target="_blank" rel="noreferrer"><img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} /></a></p>
          <p className="ny-line">what will you finally ship this year?</p>
          <div className="nyh-actions"><Invitation register={LUMA_URL} /><Rsvp /></div>
        </div>
      </section>
    </main>
  );
}

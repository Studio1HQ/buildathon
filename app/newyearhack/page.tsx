import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LumaLabel } from "./Postcard";
import { Invitation } from "./Invitation";
import { Sky } from "./Sky";
import "./nyh.css";

/* eslint-disable @next/next/no-img-element */
// New Year's Hack by Studio1: one screen, a moving sky. "Get invitation" asks for a name and opens the envelope; RSVP is on Luma.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--ny-sans" });
const LUMA_URL = "https://luma.com/9xqa1ewd";
const PREVIEW = { url: "/newyearhack/og.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1, a hackathon to start the year building" };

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

export default function NewYearsHack() {
  return (
    <main className={`nyh ${inter.variable}`}>
      <section className="ny-hero">
        <Sky />
        <div className="ny-by">
          <span>in partnership with</span>
          <a href="https://getbusbar.com" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/busbar-white.svg" alt="Busbar" width={86} height={27} /></a>
          <a href="https://www.cybedefend.com" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/cybedefend.svg" alt="CybeDefend" width={117} height={20} /></a>
        </div>
        <div className="ny-head">
          <h1><span>new year’s</span> <b>hack 2027</b><em className="ny-tag">by <i aria-hidden />studio1</em></h1>
          <p className="ny-line">what will you finally ship this year?</p>
          <p className="ny-when">free · online · 16 to 31 january 2027</p>
          <div className="nyh-actions"><Invitation register={LUMA_URL} /><Rsvp /></div>
        </div>
      </section>
    </main>
  );
}

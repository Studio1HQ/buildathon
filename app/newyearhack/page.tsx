import type { Metadata } from "next";
import { Amatic_SC, Inter } from "next/font/google";
import { LumaLabel } from "./Postcard";
import { Invitation } from "./Invitation";
import { Resolution } from "./Resolution";
import "./nyh.css";

/* eslint-disable @next/next/no-img-element */
// New Year's Hack by Studio1: bright sky and chalk-grid sections with pixel art. "Get invitation" asks for a name and opens the envelope; RSVP is on Luma.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--ny-sans" });
const hand = Amatic_SC({ subsets: ["latin"], weight: "700", variable: "--ny-hand" });
const LUMA_URL = "https://luma.com/9xqa1ewd";
const PREVIEW = { url: "/newyearhack/og.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1, a hackathon to start the year building" };

export const metadata: Metadata = {
  title: { absolute: "New Year's Hack 2027 by Studio1" },
  description: "New Year's Hack 2027 by Studio1: a hackathon to start the year building. Register on Luma to get updates when registrations open.",
  alternates: { canonical: "/newyearhack" },
  openGraph: { title: "New Year's Hack 2027 by Studio1", description: "A hackathon to start the year building. Register for updates.", url: "/newyearhack", images: [PREVIEW] },
  twitter: { card: "summary_large_image", title: "New Year's Hack 2027 by Studio1", description: "A hackathon to start the year building. Register for updates.", images: [PREVIEW] },
};

/** A pixel picture from public/newyearhack/px, placed by its CSS class; decoration only. */
const P = ({ n, c }: { n: string; c?: string }) => <img className={`ny-px ${c ?? ""}`} src={`/newyearhack/px/${n}.svg`} alt="" />;

const Rsvp = () => (
  <a className="nyh-btn nyh-rsvp" href={LUMA_URL} target="_blank" rel="noopener noreferrer" aria-label="RSVP on Luma">
    <LumaLabel words="RSVP on" w={400} />
  </a>
);

const STOPS = [
  ["code", "today", "rsvp on luma"],
  ["cal", "soon", "get updates on luma"],
  ["bulb", "next", "bring an idea"],
  ["chat", "then", "find a team"],
  ["flag", "hack day", "build something that works"],
];
/** The winding road, wide and upright; the stops are placed on it in nyh.css. */
const ROADS = [
  ["ny-wide", "0 0 1200 760", "M30 60H1050A110 110 0 0 1 1050 280H150A110 110 0 0 0 150 500H590"],
  ["ny-tall", "0 0 720 800", "M36 60H588A115 115 0 0 1 588 290H132A115 115 0 0 0 132 520H350"],
];

export default function NewYearsHack() {
  return (
    <main className={`nyh ${inter.variable} ${hand.variable}`}>
      <section className="ny-hero">
        <P n="cloud" c="ny-cl ny-cl-1" /><P n="cloud" c="ny-cl ny-cl-2" /><P n="cloud" c="ny-cl ny-cl-3" /><P n="cloud" c="ny-cl ny-cl-4" /><P n="cloud" c="ny-cl ny-cl-5" />
        <P n="sun" c="ny-sun" />
        <div className="ny-head">
          <h1><span>new year’s</span> <b>hack 2027</b><em className="ny-tag">by <i aria-hidden />studio1</em></h1>
          <p className="ny-line">start the year by building something real.</p>
          <div className="nyh-actions"><Invitation register={LUMA_URL} /><Rsvp /></div>
        </div>
        <div className="ny-scene" aria-hidden>
          <svg viewBox="-600 -200 1200 400"><path d="M-130 -40L-620 -130M-130 10L-620 40M-110 50L-520 190M130 -40L620 -130M130 10L620 40M110 50L520 190" /></svg>
          <P n="laptop" c="s0" /><P n="t_code" c="s1" /><P n="mug" c="s2" /><P n="t_s1" c="s3" /><P n="cal" c="s4" /><P n="heart" c="s5" /><P n="bug" c="s6" /><P n="t_bolt" c="s7" /><P n="t_heart" c="s8" /><P n="rocket" c="s9" />
        </div>
      </section>

      <section className="ny-sec ny-ab">
        <h2>A or B: whose year goes better?</h2>
        <div className="ny-two">
          <div className="ny-win">
            <div className="ny-bar"><i /><i /># new-year-chat</div>
            <span className="ny-stamp ny-red">quit by feb</span>
            <div className="ny-chat">
              <strong className="ny-red">A</strong><P n="a" />
              <p>this year i’ll learn to build</p><p>starting monday. probably.</p>
            </div>
          </div>
          <div className="ny-win">
            <div className="ny-bar"><i /><i /># new-year-chat</div>
            <span className="ny-stamp ny-green">shipped!</span>
            <div className="ny-chat ny-b">
              <strong className="ny-green">B</strong><P n="bb" />
              <p>i’m joining new year’s hack</p><p className="ny-re">need a teammate?</p><p>yes! let’s build it together</p>
            </div>
          </div>
        </div>
        <p className="ny-hand">don’t just write a resolution. <b>build one.</b></p>
      </section>

      <section className="ny-sec ny-blue ny-road">
        <h2>your road <br />to hack day</h2>
        <div className="ny-orb ny-orb-1" aria-hidden><P n="cal" /><P n="t_s1" /><P n="code" /><P n="t_bolt" /></div>
        <div className="ny-map">
          <div>
            <svg width="0" height="0" aria-hidden><filter id="ny-rough" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="3" /><feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" /></filter></svg>
            {ROADS.map(([c, box, d]) => <svg key={c} className={`ny-way ${c}`} viewBox={box} aria-hidden><path d={d} filter="url(#ny-rough)" /><path d={d} /></svg>)}
            <ol>{STOPS.map(([icon, when, what]) => <li key={when}><P n={icon} /><b className="ny-tag">{when}</b><span>{what}</span></li>)}</ol>
            <div className="ny-orb ny-orb-2" aria-hidden><P n="laptop" /><P n="t_heart" /><P n="t_code" /><P n="mug" /></div>
            <svg className="ny-burst" viewBox="-50 -50 100 100" aria-hidden>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} transform={`rotate(${i * 45 + (i % 3) * 5})`} d={`M-4 -6L-7 ${-38 - (i % 2) * 9}L1 ${-42 - (i % 3) * 3}L7 ${-37 - (i % 2) * 8}L5 -5Z`} />)}<circle r="9" /></svg>
          </div>
        </div>
      </section>

      <section className="ny-sec ny-steal">
        <div>
          <h2>steal this resolution</h2>
          <p className="ny-hand">fill the yellow blanks. <b>make it yours.</b></p>
          <div className="ny-orbit" aria-hidden><P n="doc" /><P n="bulb" /><P n="t_star" /><P n="t_plus" /></div>
        </div>
        <Resolution />
      </section>

      <section className="ny-sec ny-blue ny-end">
        <h2>want to build with us?</h2>
        <p className="ny-hand">save your spot</p>
        <div className="ny-ring">
          <a href={LUMA_URL} target="_blank" rel="noopener noreferrer" aria-label="RSVP on Luma">RSVP</a>
          <P n="cal" /><P n="t_code" /><P n="heart" /><P n="t_s1" /><P n="laptop" /><P n="doc" /><P n="rocket" /><P n="t_bolt" />
        </div>
        <p className="ny-foot"><span>New Year’s Hack 2027 by Studio1</span><a href="https://www.instagram.com/studio1_hq" target="_blank" rel="noopener noreferrer">@studio1_hq</a></p>
      </section>
      <div className="ny-net" aria-hidden />
    </main>
  );
}

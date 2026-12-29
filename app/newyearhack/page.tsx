import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { LumaLabel } from "./Postcard";
import { Invitation } from "./Invitation";
import { Folder } from "./Folder";
import { inter, mono } from "./fonts";
import "./nyh.css";
import "./test-page.css";

/* eslint-disable @next/next/no-img-element */
// New Year's Hack by Studio1: a folder of white pages, one screen each, opened from the tabs along the top. The first page is the printed mountain.
// "Get invitation" asks for a name and opens the envelope; RSVP is on Luma.
const LUMA_URL = "https://luma.com/9xqa1ewd";
const PREVIEW = { url: "/newyearhack/og-mountain.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1, a hackathon to start the year building" };

export const metadata: Metadata = {
  title: { absolute: "New Year's Hack 2027 by Studio1" },
  description: "New Year's Hack 2027 by Studio1: a free, online, two-week buildathon. Pick a resolution and build it with Busbar or CybeDefend, from 16 to 31 January. RSVP on Luma for updates.",
  alternates: { canonical: "/" },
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

/** X and LinkedIn as two overlapping badges, beside "five best videos". */
const Socials = () => (
  <span className="ny-soc" role="img" aria-label="on X and LinkedIn">
    <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
    <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
  </span>
);

/** A prize that is not public yet: a blurred dummy. The real value must never be written in this repo or the page until it is announced. */
const Hush = () => <span className="ny-hush" role="img" aria-label="to be revealed" title="To be revealed"><span aria-hidden>₹XX,XXX</span></span>;

const Out = ({ href, className, children }: { href: string; className?: string; children: ReactNode }) => <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
const BUSBAR = "https://studio1.s.gy/busbar", CYBEDEFEND = "https://studio1.s.gy/cybedefend";

const RESOLUTIONS = [
  ["finally finish it", "tick", "Bring back a project you abandoned, like an old college project."],
  ["build it for someone", "heart", "Solve one real person’s problem, like running your parents’ shop."],
  ["never do it by hand again", "gears", "Give your most boring task to AI, like sorting bills."],
];
const TRACKS = [
  { name: "Busbar track", art: "plug", what: "Build an app that keeps working when its AI model fails. Pull the plug on the main model, and Busbar switches to a backup.", by: "Busbar", href: BUSBAR, brief: "/newyearhack/pull-the-plug" },
  { name: "CybeDefend track", art: "lock", what: "Build an app that is safe to use. Try to break in with CybeDefend, fix what it finds, then check it again.", by: "CybeDefend", href: CYBEDEFEND, brief: "/newyearhack/break-in" },
];
const PRIZES = [
  { who: "overall winner", why: "The best project of all, from any track.", go: "RSVP on Luma", href: LUMA_URL },
  { who: "best use of", by: "Busbar", why: "The app that best keeps working when its AI model fails.", go: "Visit Busbar", href: BUSBAR },
  { who: "best use of", by: "CybeDefend", why: "The app that best finds and fixes its own security holes.", go: "Visit CybeDefend", href: CYBEDEFEND },
  { who: "five best videos", why: "One each, for videos on X or LinkedIn that show a project complete its track.", go: "See what you hand in", href: "#details" },
];
/** Only dates that are already public on Luma. Workshops and demo day wait until theirs are announced: the repo is public. */
const STEPS = [
  ["sign up", "Join solo, or with a team of up to four."],
  ["workshops", "See how both tracks work, live."],
  ["kickoff", "16 January. Building starts."],
  ["build and test", "Make your project and complete your track."],
  ["submit", "By 31 January, 11:59 PM IST."],
  ["demo day", "Finalists show their work live."],
];
const SCORES = ["It solves a real problem for a real user.", "It completes a track, and does better still if it completes both.", "It uses Busbar or CybeDefend well.", "Its demo and write‑up are clear."];
const HAND_IN = [
  "Your project’s name, a one‑line pitch and your track",
  "A public repo, with a README that helps a stranger run your project",
  "A demo video, three minutes or less, that shows your track working",
  "Proof of your track: Busbar’s settings file and its stats from before and after, or your first and last CybeDefend reports and the CybeDefend badge in your README",
  "A live link, if you have one",
];
const RULES = [
  "One entry per person or team. The team is final once you submit.",
  "Old projects are welcome if you tell us what existed before the event. Only work done from 16 to 31 January is scored.",
  "Attack only code you own or have written permission to test. Practice apps such as Juice Shop can’t win.",
  "If you find a flaw in someone else’s project, tell its maintainers privately.",
  "A flaw you planted yourself scores zero.",
  "Keep keys, personal data and unfixed flaws out of your repo, logs and video. Use test payments and made‑up data.",
];

/** The silver and blue objects, drawn to go with the trophy. */
/** A decorative picture that takes whatever room its page has left; a background, so its own size never pushes the page taller. */
const Art = ({ of }: { of: string }) => <span className="ny-art" style={{ backgroundImage: `url(/newyearhack/${of}.webp)` }} />;
const Logo = ({ of }: { of: string }) => <i className={`ny-logo ny-${of.toLowerCase()}`} role="img" aria-label={of} />;
const Head = ({ title, children }: { title: string; children: ReactNode }) => (
  <header className="ny-top"><h2>{title}</h2><p>{children}</p></header>
);

const Sheet = ({ title, art, of }: { title: string; art: string; of: string[] }) => <li><Art of={`art/${art}`} /><h3>{title}</h3><ul>{of.map((t) => <li key={t}>{t}</li>)}</ul></li>;

const hack = (
  <section className="ny-hero">
    <img className="ny-mountain" src="/newyearhack/mountain-lines.webp" alt="" width={2160} height={1330} fetchPriority="high" />
    <div className="ny-by">
      <div>
        <span><Laurel />in partnership with<Laurel /></span>
        <a href="https://studio1.s.gy/busbar" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/busbar-white.svg" alt="Busbar" width={86} height={27} /></a>
        <a href="https://studio1.s.gy/cybedefend" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/cybedefend.svg" alt="CybeDefend" width={117} height={20} /></a>
      </div>
      <div>
        <span><Laurel />supported by<Laurel /></span>
        <a href="https://studio1.s.gy/anchor" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/anchor-white.svg" alt="Anchor Browser" width={114} height={20} /></a>
      </div>
    </div>
    <div className="ny-head">
      <p className="ny-pool"><a href="#prizes"><img src="/newyearhack/trophy.webp" alt="" width={630} height={751} />win exciting prizes</a></p>
      <h1><span>new year’s</span> <span>hack 2027</span></h1>
      <p className="ny-host">by <a href="https://www.studio1hq.com" target="_blank" rel="noreferrer"><img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} /></a></p>
      <p className="ny-line">what will you finally ship this year?</p>
      <div className="nyh-actions"><Invitation register={LUMA_URL} /><Rsvp /></div>
    </div>
  </section>
);

const overview = (
  <section className="ny-sheet">
    <Head title="pick your resolution">The idea is simple: build the thing you keep putting off. <mark>Everyone can join solo.</mark> Teams of up to four and old projects are welcome too.</Head>
    <ul className="ny-cards ny-three">{RESOLUTIONS.map(([t, art, d]) => <li key={t}><Art of={`art/${art}`} /><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
  </section>
);

const tracks = (
  <section className="ny-sheet">
    <Head title="choose your track">Build any project you like, and use Busbar or CybeDefend in it. <mark>One is enough to enter. Use both for extra points.</mark></Head>
    <ul className="ny-cards ny-pair">{TRACKS.map((t) => (
      <li key={t.name}><Art of={`art/${t.art}`} /><div><Out href={t.href}><Logo of={t.by} /></Out><h3>{t.name}</h3><p>{t.what}</p><Link className="nb-more" href={t.brief}>Open the {t.name}</Link></div></li>
    ))}</ul>
  </section>
);

const prizes = (
  <section className="ny-sheet ny-win">
    <div className="ny-cup"><h2>prizes</h2><p>Four ways to win. <mark>Any project counts.</mark></p><div className="ny-pile"><div>{["art/shirt", "art/star", "trophy", "art/cheque", "art/medal"].map((a) => <Art key={a} of={a} />)}</div></div></div>
    <ul className="ny-prizes">{PRIZES.map((z, i) => (
      <li key={z.go}><h3>{i === 0 ? <span className="ny-first"><Laurel />{z.who}<Laurel /></span> : z.who}{z.by ? <Logo of={z.by} /> : i > 0 && <Socials />}</h3><p className="ny-what"><Hush /></p><p>{z.why}</p>{z.href[0] === "#" ? <a className="ny-go" href={z.href}>{z.go}</a> : <Out className="ny-go" href={z.href}>{z.go}</Out>}</li>
    ))}</ul>
  </section>
);

const schedule = (
  <section className="ny-sheet ny-when">
    <Head title="how it goes">Six steps, all online, <mark>from 16 to 31 January 2027.</mark> <Out href={LUMA_URL}>RSVP on Luma</Out> for updates.</Head>
    <div className="ny-clock"><Art of="art/watch" /><ol>{STEPS.map(([what, more], i) => <li key={what}><b>{`0${i + 1}`}</b><h3>{what}</h3><p>{more}</p></li>)}</ol></div>
  </section>
);

const details = (
  <section className="ny-sheet">
    <Head title="good to know">How projects are judged, what you hand in, and <mark>the rules in short.</mark></Head>
    <ul className="ny-cards ny-three ny-notes"><Sheet title="how it’s judged" art="gavel" of={SCORES} /><Sheet title="what you hand in" art="envelope" of={HAND_IN} /><Sheet title="the rules" art="shield" of={RULES} /></ul>
  </section>
);

export default function NewYearsHack() {
  return (
    <main className={`nyh ${inter.variable} ${mono.variable}`}>
      <Folder pages={[
        ["hack", hack], ["overview", overview], ["tracks", tracks], ["prizes", prizes], ["schedule", schedule], ["details", details],
      ]} />
    </main>
  );
}

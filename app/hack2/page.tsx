import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { LumaLabel } from "../newyearhack/Postcard";
import { Invitation } from "../newyearhack/Invitation";
import { inter, mono } from "../newyearhack/fonts";
import { AwardIcon } from "../leaderboard/AwardIcon";
import { Blur, Slides } from "./Last";
import { Share } from "./Share";
import { Sponsor } from "./Sponsor";
import { Tabs } from "./Tabs";
import { Year } from "./Year";
import { abs } from "@/lib/seo";
import "../newyearhack/nyh.css";
import "./hack2.css";

/* eslint-disable @next/next/no-img-element */
// /newyearhack as one scrolling page in another look: the same sections, words, type and layout (nyh.css), in near-black with hairlines, pills and silver objects
// (hack2.css). The objects come from scripts/hack2-silver.py, the mountain from scripts/hack2-mountain.py. Kept out of search while /newyearhack is the event's page. Dates and prizes are not public yet.
const LUMA_URL = "https://luma.com/9xqa1ewd";
const PATH = "/hack2";
const PREVIEW = { url: "/hack2/og.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1. What will you finally ship this year?" };
const TITLE = "New Year's Hack 2027: a free online buildathon by Studio1";
const ABOUT = "A free, two-week online hackathon by Studio1, open to anyone. Finish an old project or start a new one, alone or in a team of up to four.";

/** The page's facts for search engines and AI assistants (schema.org). Studio1 itself is described once for the whole site in lib/seo.ts. An Event entry needs a start date, so it waits until the dates are public. */
const facts = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": abs(PATH), url: abs(PATH), name: TITLE, description: ABOUT, inLanguage: "en", isAccessibleForFree: true, publisher: { "@id": abs("#org") }, primaryImageOfPage: { "@type": "ImageObject", url: abs(PREVIEW.url), width: 1200, height: 630 }, mainEntity: { "@id": abs(`${PATH}#tracks-list`) }, potentialAction: { "@type": "RegisterAction", name: "RSVP on Luma", target: LUMA_URL } },
    { "@type": "ItemList", "@id": abs(`${PATH}#tracks-list`), name: "New Year's Hack 2027 tracks", numberOfItems: TRACKS.length, itemListElement: TRACKS.map(([name, , description], i) => ({ "@type": "ListItem", position: i + 1, name, description })) },
  ],
});

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: ABOUT,
  alternates: { canonical: "/newyearhack" },
  robots: { index: false, follow: true },
  openGraph: { type: "website", siteName: "Studio1", title: TITLE, description: ABOUT, url: PATH, images: [PREVIEW] },
  twitter: { card: "summary_large_image", title: TITLE, description: ABOUT, images: [PREVIEW] },
};
export const viewport: Viewport = { themeColor: "#111111" };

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
const BUSBAR = "https://studio1.s.gy/busbar", CYBEDEFEND = "https://studio1.s.gy/cybedefend", ANCHOR = "https://studio1.s.gy/anchor";

const TRACKS = [
  ["finally finish it", "tick", "Bring back the project you abandoned: an old college project, a half‑built app, last year’s hackathon idea."],
  ["build it for someone", "heart", "Pick one real person and solve their problem: your parents’ shop, your friend’s exams, your local clinic."],
  ["never do it by hand again", "gears", "Give your most boring task to AI: sorting bills, meeting notes, chasing payments."],
];
const TESTS = [
  { name: "pull the plug", art: "plug", what: "Switch off your main AI model. Your app should keep working on a backup.", fits: "For apps that use AI.", by: "Busbar", href: BUSBAR },
  { name: "break in", art: "lock", what: "Find a security hole in your own app, fix it, and show before and after.", fits: "For any app, with or without AI.", by: "CybeDefend", href: CYBEDEFEND },
];
const PRIZES = [
  { who: "overall winner", why: "The best project, from any resolution.", go: "RSVP on Luma", href: LUMA_URL },
  { who: "best use of Busbar", by: "Busbar", why: "The app that keeps going when its AI model is switched off.", go: "Visit Busbar", href: BUSBAR },
  { who: "best use of CybeDefend", by: "CybeDefend", why: "The app that finds its own security hole and fixes it.", go: "Visit CybeDefend", href: CYBEDEFEND },
  { who: "five best videos", why: "One each, for videos on X or LinkedIn that show a project pass its test.", go: "See what you hand in", href: "#details" },
  { who: "credits for every builder", by: "Anchor", gives: "$100", why: "You don’t have to win. Everyone who builds gets Anchor Browser credits.", go: "Visit Anchor Browser", href: ANCHOR },
];
/** Dates stay out of this file until they are announced: the repo is public. */
const STEPS = [
  ["sign up", "Alone or with your team."],
  ["workshops", "See both tests done live."],
  ["kickoff", "Building starts."],
  ["first test", "Try it early, then fix what breaks."],
  ["submit", "Send in your project."],
  ["demo day", "Finalists show their work live."],
];
const SCORES = ["It solves a real problem for a real user.", "It passes a test, and does better still if it passes both.", "It uses Busbar or CybeDefend well.", "Its demo and write‑up are clear."];
const HAND_IN = [
  "Your project’s name, a one‑line pitch and your track",
  "A public repo with a README that a stranger can run",
  "A demo video, three minutes or less, that shows the test",
  "Proof of your test: Busbar’s config and log, or your first and last CybeDefend reports",
  "A live link, if you have one",
];
const RULES = [
  "One entry per team. The team is final once you submit.",
  "Old projects are welcome if you tell us what existed before the event. Only work done during it is scored.",
  "Attack only code you own or have written permission to test.",
  "If you find a flaw in someone else’s project, tell its maintainers privately.",
  "A flaw you planted yourself scores zero.",
  "Keep keys, personal data and unfixed flaws out of your repo, logs and video.",
];

/** A silver object (scripts/hack2-silver.py) that takes whatever room its place has left. */
const Art = ({ of }: { of: string }) => <span className="ny-art" style={{ backgroundImage: `url(/hack2/silver/${of}.webp)` }} />;
const Arrow = () => <svg viewBox="0 0 16 16" aria-hidden><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
const Logo = ({ of }: { of: string }) => <i className={`ny-logo ny-${of.toLowerCase()}`} role="img" aria-label={of} />;
/** Title, one sentence under it and, where there is something to do, one button at the right. */
const Head = ({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) => (
  <header className="ny-top"><div><h2>{title}</h2><p>{children}</p></div>{action}</header>
);

const Sheet = ({ title, art, of }: { title: string; art: string; of: string[] }) => <li><Art of={art} /><h3>{title}</h3><ul>{of.map((t) => <li key={t}>{t}</li>)}</ul></li>;

const hack = (
  <section className="ny-hero">
    <i className="ny-mountain" aria-hidden />
    <div className="ny-by">
      <div>
        <span><Laurel />in partnership with<Laurel /></span>
        <a href="https://studio1.s.gy/busbar" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/busbar-white.svg" alt="Busbar" width={86} height={27} /></a>
        <a href="https://studio1.s.gy/cybedefend" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/cybedefend.svg" alt="CybeDefend" width={117} height={20} /></a>
      </div>
      <div>
        <span><Laurel />supported by<Laurel /></span>
        <a href={ANCHOR} target="_blank" rel="noreferrer"><img src="/newyearhack/partners/anchor-white.svg" alt="Anchor Browser" width={114} height={20} /></a>
      </div>
    </div>
    <div className="ny-head">
      <p className="ny-pool"><a href="#prizes"><AwardIcon />win exciting prizes</a></p>
      <h1><span>new year’s</span> <span>hack<Year /></span></h1>
      <p className="ny-host">by <a href="https://www.studio1hq.com" target="_blank" rel="noreferrer"><img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} /></a></p>
      <p className="ny-line">what will you finally ship this year?</p>
      <div className="nyh-actions"><Invitation register={LUMA_URL} /><Rsvp /></div>
    </div>
  </section>
);

/** Who is behind it, straight after the first screen: a label on each box, and every logo links to its company. */
const TIERS = [
  { label: "in partnership with", of: [["Busbar", "https://studio1.s.gy/busbar", "/newyearhack/partners/busbar-white", 86, 27], ["CybeDefend", "https://studio1.s.gy/cybedefend", "/newyearhack/partners/cybedefend", 117, 20]] },
  { label: "supported by", of: [["Anchor Browser", ANCHOR, "/newyearhack/partners/anchor-white", 114, 20]] },
  { label: "in kind", of: [["One Forms", "https://forms.studio1hq.com", "/hack2/one-forms-white", 346, 124]] },
] as const;
const sponsors = (
  <section className="ny-sheet h2-sponsors">
    <header><h2>sponsors</h2><Sponsor /></header>
    {TIERS.map(({ label, of }) => (
      <div key={label}>
        <h3>{label}</h3>
        <ul>{of.map(([name, href, file, w, h]) => <li key={name}><a href={href} target="_blank" rel="noreferrer"><img className={`is-${file.split("/").pop()}`} src={`${file}.svg`} alt={name} width={w} height={h} /></a></li>)}</ul>
      </div>
    ))}
  </section>
);

/** The last event, in the mountain's blue and black (scripts/hack2-last.py). Each frame holds three photos and moves between them. */
const FRAMES: [name: string, alt: string][][] = [
  [["thinking", "A participant in glasses thinking a problem through"], ["focus", "A participant reading their screen"], ["laptop", "A participant with a badge working on a laptop"]],
  [["demo", "A participant showing their project on a laptop"], ["pair", "Two teammates looking at one laptop together"], ["team", "A team typing on their laptops side by side"]],
  [["room", "Rows of participants in the hall"], ["building", "A participant building on a laptop, another behind them"], ["typing", "A participant typing on a laptop"]],
];
const last = (
  <section className="ny-sheet h2-last">
    <header className="ny-top"><div><h2><Blur>build with the builders of India</Blur></h2><p>Last time, they met in Kolkata. <mark>This time it’s online, so you can join from anywhere.</mark></p></div></header>
    <Slides frames={FRAMES} />
    <footer><p><img src="/topbar/buildathon-wordmark-white.png" alt="Buildathon" width={561} height={96} /> <a className="h2-by" href="https://studio1hq.com" target="_blank" rel="noreferrer" aria-label="by Studio1">by<i /></a></p><p>Now it’s your turn to build.</p></footer>
  </section>
);

const tracks = (
  <section className="ny-sheet">
    <Head title="pick your resolution">A free online buildathon for the project you keep putting off. Build it in two weeks, alone or in a team of up to four. <mark>Old projects are welcome.</mark></Head>
    <ul className="ny-cards ny-three">{TRACKS.map(([t, art, d]) => <li key={t}><Art of={art} /><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
  </section>
);

const tests = (
  <section className="ny-sheet">
    <Head title="prove it won’t quit">Pass one sponsored test to enter, or both for extra points. <mark>If you fail, fix it and try again.</mark></Head>
    <ul className="ny-cards ny-pair">{TESTS.map((t) => (
      <li key={t.name}><Art of={t.art} /><div><Out href={t.href}><Logo of={t.by} /></Out><h3>{t.name}</h3><p>{t.what} {t.fits}</p></div></li>
    ))}</ul>
  </section>
);

/** Outlined cards: whose prize it is on top, then its name, what it is for and one button. The trophy fills the last place. */
const prizes = (
  <section className="ny-sheet">
    <Head title="prizes">Four ways to win, and <mark>$100 in Anchor Browser credits for every builder.</mark></Head>
    <ul className="h2-prizes">
      {PRIZES.map((z, i) => (
        <li key={z.who}>
          <div>{z.by ? <Logo of={z.by} /> : i === 0 ? <i className="h2-s1" role="img" aria-label="Studio1" /> : <Socials />}{z.gives ? <strong>{z.gives}</strong> : <Hush />}</div>
          <h3>{z.who}</h3>
          <p>{z.why}</p>
          {z.href[0] === "#" ? <a className="h2-join" href={z.href}>{z.go}</a> : <Out className="h2-join" href={z.href}>{z.go}<Arrow /></Out>}
        </li>
      ))}
      <li aria-hidden><Art of="trophy" /></li>
    </ul>
  </section>
);

const schedule = (
  <section className="ny-sheet h2-when">
    <Head title="how it goes" action={<Out className="h2-join" href={LUMA_URL}>RSVP on Luma</Out>}>Six steps, all online. <mark>Dates will be revealed soon.</mark> RSVP on Luma to hear about them.</Head>
    <ol className="h2-steps">{STEPS.map(([what, more]) => (
      <li key={what}><Art of={what.replace(" ", "")} /><h3>{what}</h3><p>{more}</p></li>
    ))}</ol>
  </section>
);

const details = (
  <section className="ny-sheet">
    <Head title="good to know">How projects are judged, what you hand in, and <mark>the rules in short.</mark></Head>
    <ul className="ny-cards ny-three ny-notes"><Sheet title="how it’s judged" art="gavel" of={SCORES} /><Sheet title="what you hand in" art="envelope" of={HAND_IN} /><Sheet title="the rules" art="shield" of={RULES} /></ul>
  </section>
);

/** The way in, last on the page. Sign-ups are kept by Luma, so the panel has a button and no form of its own. */
const FACTS = [["cost", "free"], ["where", "online"], ["how long", "two weeks"], ["team", "alone, or up to four"]];
const register = (
  <section className="ny-sheet h2-reg">
    <div className="h2-say">
      <h2>rsvp now</h2>
      <p className="h2-lead">For the project you keep putting off.</p>
      <ul>
        <li>Pick one of three resolutions, or bring back an old project.</li>
        <li>Pass a sponsored test, or both for extra points.</li>
        <li>Dates will be revealed soon. RSVP on Luma to hear about them.</li>
      </ul>
    </div>
    <div className="h2-with">
      <div>
        <p>in partnership with</p>
        <Out href={BUSBAR}><img src="/newyearhack/partners/busbar-white.svg" alt="Busbar" width={86} height={27} /></Out>
        <Out href={CYBEDEFEND}><img src="/newyearhack/partners/cybedefend.svg" alt="CybeDefend" width={117} height={20} /></Out>
      </div>
      <div>
        <p>supported by</p>
        <Out href={ANCHOR}><img src="/newyearhack/partners/anchor-white.svg" alt="Anchor Browser" width={114} height={20} /></Out>
      </div>
    </div>
    <div className="h2-panel">
      <h3>new year’s hack<Year /></h3>
      <dl>{FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div className="h2-acts"><Share url={abs(PATH)} image={PREVIEW.url} /><Out href={LUMA_URL} className="h2-join">RSVP<Arrow /></Out></div>
    </div>
  </section>
);

export default function Hack2() {
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts()).replace(/</g, "\\u003c") }} />
      <Tabs pages={{
        hack, sponsors: <>{sponsors}{last}</>, tracks, tests, prizes, schedule, details, register,
      }} />
    </main>
  );
}

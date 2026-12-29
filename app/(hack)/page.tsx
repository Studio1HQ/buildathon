import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { LumaLabel } from "../newyearhack/Postcard";
import { Invitation } from "../newyearhack/Invitation";
import { inter, mono } from "../newyearhack/fonts";
import { Cup } from "../hack2/Cup";
import { Blur, Slides } from "../hack2/Last";
import { Motion } from "../hack2/Motion";
import { Share } from "../hack2/Share";
import { Sponsor } from "../hack2/Sponsor";
import { Tabs } from "../hack2/Tabs";
import { Year } from "../hack2/Year";
import { abs } from "@/lib/seo";
import "../newyearhack/nyh.css";
import "../hack2/hack2.css";
import "../newyearhack/test-page.css";

/* eslint-disable @next/next/no-img-element */
// /newyearhack as one scrolling page in another look: the same sections, words, type and layout (nyh.css), in white with hairlines, pills and silver objects
// (../hack2/hack2.css). The objects come from scripts/hack2-silver.py, the mountain from scripts/hack2-mountain.py. This is the site's main page; the Buildathon of 2026 is at /2026. Prizes are not public yet.
const LUMA_URL = "https://luma.com/9xqa1ewd";
const PATH = "/";
const PREVIEW = { url: "/hack2/og.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1. What will you finally ship this year?" };
const TITLE = "New Year's Hack 2027: a free online buildathon by Studio1";
const ABOUT = "A free, two-week online hackathon by Studio1, open to anyone. Finish an old project or start a new one, alone or in a team of up to four.";

/** The page's facts for search engines and AI assistants (schema.org). Studio1 itself is described once for the whole site in lib/seo.ts. */
const facts = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": abs(PATH), url: abs(PATH), name: TITLE, description: ABOUT, inLanguage: "en", isAccessibleForFree: true, publisher: { "@id": abs("#org") }, primaryImageOfPage: { "@type": "ImageObject", url: abs(PREVIEW.url), width: 1200, height: 630 }, mainEntity: { "@id": abs(`${PATH}#tracks-list`) }, potentialAction: { "@type": "RegisterAction", name: "RSVP on Luma", target: LUMA_URL } },
    {
      "@type": "Event", "@id": abs(`${PATH}#hack-event`), name: "New Year's Hack 2027", description: ABOUT, url: abs(PATH), image: [abs(PREVIEW.url)], startDate: "2027-01-16T00:00:00+05:30", endDate: "2027-01-31T23:59:00+05:30",
      eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode", location: { "@type": "VirtualLocation", url: abs(PATH) }, organizer: { "@id": abs("#org") }, isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR", availability: "https://schema.org/InStock", url: LUMA_URL },
    },
    { "@type": "ItemList", "@id": abs(`${PATH}#tracks-list`), name: "New Year's Hack 2027 tracks", numberOfItems: TRACKS.length, itemListElement: TRACKS.map(([name, , description], i) => ({ "@type": "ListItem", position: i + 1, name, description })) },
  ],
});

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: ABOUT,
  alternates: { canonical: PATH },
  openGraph: { type: "website", siteName: "Studio1", title: TITLE, description: ABOUT, url: PATH, images: [PREVIEW] },
  twitter: { card: "summary_large_image", title: TITLE, description: ABOUT, images: [PREVIEW] },
};
export const viewport: Viewport = { themeColor: "#f6f6f4" };

const Rsvp = () => (
  <a className="nyh-btn nyh-rsvp" href={LUMA_URL} target="_blank" rel="noopener noreferrer" aria-label="RSVP on Luma">
    <LumaLabel words="RSVP on" w={400} />
  </a>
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

const Out = ({ href, className, label, children }: { href: string; className?: string; label?: string; children: ReactNode }) => <a href={href} className={className} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">{children}</a>;
const BUSBAR = "https://studio1.s.gy/busbar", CYBEDEFEND = "https://studio1.s.gy/cybedefend", ANCHOR = "https://studio1.s.gy/anchor";

const TRACKS = [
  ["finally finish it", "tick", "Bring back a project you abandoned, like an old college project."],
  ["build it for someone", "heart", "Solve one real person’s problem, like running your parents’ shop."],
  ["never do it by hand again", "gears", "Give your most boring task to AI, like sorting bills."],
];
const TESTS = [
  { name: "pull the plug", art: "plug", what: "Switch off your main AI model. Your app should keep working on a backup.", fits: "For apps that use AI.", by: "Busbar", href: BUSBAR, brief: "/hack2/pull-the-plug" },
  { name: "break in", art: "lock", what: "Find a security hole in your own app with /cybedefend, fix it, and run it again until it says SHIP.", fits: "For any app, with or without AI.", by: "CybeDefend", href: CYBEDEFEND, brief: "/hack2/break-in" },
];
const PRIZES = [
  { who: "overall winner", why: "The best project, from any resolution.", go: "RSVP on Luma", href: LUMA_URL },
  { who: "best use of Busbar", by: "Busbar", why: "The app that keeps going when its AI model is switched off.", go: "Visit Busbar", href: BUSBAR },
  { who: "best use of CybeDefend", by: "CybeDefend", why: "The app that finds its own security hole and fixes it.", go: "Visit CybeDefend", href: CYBEDEFEND },
  { who: "five best videos", why: "One each, for videos on X or LinkedIn that show a project pass its test.", go: "See what you hand in", href: "#details" },
  { who: "credits for every builder", by: "Anchor", gives: "$100", why: "You don’t have to win. Everyone who builds gets Anchor Browser credits.", go: "Visit Anchor Browser", href: ANCHOR },
];
/** Only dates that are already public on Luma, plus the first-test date. Workshops and demo day wait until theirs are announced: the repo is public. */
const STEPS = [
  ["sign up", "Join solo, or with a team of up to four."],
  ["workshops", "See both tests done live."],
  ["kickoff", "16 January. Building starts."],
  ["first test", "Try it by 20 January, then fix what breaks."],
  ["submit", "By 31 January, 11:59 PM IST."],
  ["demo day", "Finalists show their work live."],
];
const SCORES = ["It solves a real problem for a real user.", "It passes a test, and does better still if it passes both.", "It uses Busbar or CybeDefend well.", "Its demo and write‑up are clear."];
const HAND_IN = [
  "Your project’s name, a one‑line pitch and your track",
  "A public repo with a README that a stranger can run",
  "A demo video, three minutes or less, that shows the test",
  "Proof of your test: Busbar’s config and its /stats before and after, or your first and last CybeDefend reports and the SHIP badge in your README",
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

/** A silver object (scripts/hack2-silver.py) that takes whatever room its place has left. */
const Art = ({ of }: { of: string }) => <span className="ny-art" style={{ backgroundImage: `url(/hack2/silver/${of}.webp)` }} />;
const Arrow = () => <svg viewBox="0 0 16 16" aria-hidden><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
const Logo = ({ of }: { of: string }) => <i className={`ny-logo ny-${of.toLowerCase()}`} role="img" aria-label={of} />;
/** Title, one sentence under it and, where there is something to do, one button at the right. */
const Head = ({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) => (
  <header className="ny-top"><div><h2><Blur>{title}</Blur></h2><p>{children}</p></div>{action}</header>
);

const Sheet = ({ title, art, of }: { title: string; art: string; of: string[] }) => <li><Art of={art} /><h3>{title}</h3><ul>{of.map((t) => <li key={t}>{t}</li>)}</ul></li>;

const hack = (
  <section className="ny-hero">
    <i className="ny-mountain" aria-hidden />
    <div className="ny-by">
      <div>
        <span>in partnership with</span>
        <a href="https://studio1.s.gy/busbar" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/busbar-white.svg" alt="Busbar" width={86} height={27} /></a>
        <a href="https://studio1.s.gy/cybedefend" target="_blank" rel="noreferrer"><img src="/newyearhack/partners/cybedefend.svg" alt="CybeDefend" width={117} height={20} /></a>
      </div>
      <div>
        <span>supported by</span>
        <a href={ANCHOR} target="_blank" rel="noreferrer"><img src="/newyearhack/partners/anchor-white.svg" alt="Anchor Browser" width={114} height={20} /></a>
      </div>
    </div>
    <div className="ny-head">
      <p className="ny-pool"><a href="#prizes"><Cup />win exciting prizes</a></p>
      <h1><span>new year’s</span> <span>hack<Year /></span></h1>
      <p className="ny-host">by <a href="https://www.studio1hq.com" target="_blank" rel="noreferrer"><img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} /></a></p>
      <div className="h2-ask">
        <p className="ny-line">what will you finally ship this year?</p>
        <div className="nyh-actions"><Invitation register={LUMA_URL} /><Rsvp /></div>
      </div>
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
    <header><h2><Blur>sponsors</Blur></h2><Sponsor /></header>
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
    <Head title="pick your resolution">Three simple tracks, two weeks, free and online. <mark>Everyone can join solo.</mark> Teams of up to four and old projects are welcome too.</Head>
    <ul className="ny-cards ny-three">{TRACKS.map(([t, art, d]) => <li key={t}><Art of={art} /><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
  </section>
);

const tests = (
  <section className="ny-sheet">
    <Head title="prove it won’t quit">Pass one sponsored test to enter, or both for extra points. <mark>If you fail, fix it and try again.</mark></Head>
    <ul className="ny-cards ny-pair">{TESTS.map((t) => (
      <li key={t.name}><Art of={t.art} /><div><Out href={t.href}><Logo of={t.by} /></Out><h3>{t.name}</h3><p>{t.what} {t.fits}</p><Link className="h2-join" href={t.brief}>What to build and how to pass</Link></div></li>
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
    <Head title="how it goes" action={<Out className="h2-join" href={LUMA_URL}>RSVP on Luma</Out>}>Six steps, all online, <mark>from 16 to 31 January 2027.</mark> RSVP on Luma for updates.</Head>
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

/** Studio1's own accounts and icons, as in the footer of www.studio1hq.com. */
const SOCIAL: [name: string, href: string, icon: string][] = [
  ["LinkedIn", "https://www.linkedin.com/company/studio1hq/", "M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 1 0-4 0M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4l0-10"],
  ["X", "https://x.com/Studio1HQ", "M4 4l11.733 16h4.267l-11.733-16l-4.267 0M4 20l6.768-6.768m2.46-2.46l6.772-6.772"],
  ["GitHub", "https://github.com/Studio1HQ", "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2c2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2a4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0c-2.4-1.6-3.5-1.3-3.5-1.3a4.2 4.2 0 0 0-.1 3.2a4.6 4.6 0 0 0-1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6-.6 1.2-.5 2v3.5"],
  ["Instagram", "https://www.instagram.com/studio1_hq/", "M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4l0-8M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0M16.5 7.5v.01"],
  ["YouTube", "https://www.youtube.com/@studio1hq/", "M2 8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-12a4 4 0 0 1-4-4v-8M10 9l5 3l-5 3l0-6"],
  ["DEV", "https://dev.to/studio1hq", "M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.64v1.3zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.66-2.52.74-.04c.4-.02.73 0 .73.04 0 .14-1.67 6.38-1.8 6.68z"],
];

/** The way in, last on the page, with the site's footer under it. Sign-ups are kept by Luma, so the panel has a button and no form of its own. */
const FACTS = [["cost", "free"], ["where", "online"], ["when", "16 to 31 Jan 2027"], ["team", "solo, or up to four"]];
const register = (
  <section className="ny-sheet h2-reg">
    <div className="h2-say">
      <h2><Blur>rsvp now</Blur></h2>
      <p className="h2-lead">For the project you keep putting off.</p>
      <ul>
        <li>Join solo or as a team, and pick one of three tracks.</li>
        <li>Pass a sponsored test, or both for extra points.</li>
        <li>Build from 16 to 31 January 2027. RSVP on Luma for updates.</li>
      </ul>
    </div>
    <footer className="h2-foot">
      <Link className="h2-arch" href="/2026"><span>2026 archive</span><img src="/topbar/buildathon-wordmark-white.png" alt="Buildathon" width={561} height={96} /><Arrow /></Link>
      <ul aria-label="Studio1 on social media">{SOCIAL.map(([name, href, icon]) => (
        <li key={name}><Out href={href} label={name}><svg viewBox="0 0 24 24" className={name === "DEV" ? "is-solid" : undefined} aria-hidden><path d={icon} /></svg></Out></li>
      ))}</ul>
    </footer>
    <div className="h2-panel">
      <h3>new year’s hack<Year /></h3>
      <dl>{FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div className="h2-acts"><Share url={abs(PATH)} image={PREVIEW.url} /><Out href={LUMA_URL} className="h2-join">RSVP<Arrow /></Out></div>
    </div>
  </section>
);

export default function Home() {
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts()).replace(/</g, "\\u003c") }} />
      <Tabs pages={{
        hack, sponsors: <>{sponsors}{last}</>, tracks, tests, prizes, schedule, details, register,
      }} />
      <Motion />
    </main>
  );
}

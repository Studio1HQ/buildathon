import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { LumaLabel } from "../newyearhack/Postcard";
import { Invitation } from "../newyearhack/Invitation";
import { inter, mono } from "../newyearhack/fonts";
import { Bar } from "../hack2/Bar";
import { Cup } from "../hack2/Cup";
import { End } from "../hack2/End";
import { Film } from "../hack2/Film";
import { Foot } from "../hack2/Foot";
import { Blur, Slides } from "../hack2/Last";
import { ANCHOR, BUSBAR, CYBEDEFEND, LUMA_URL } from "../hack2/links";
import { Motion } from "../hack2/Motion";
import { Notes, type Note } from "../hack2/Notes";
import { Editor, Route } from "../hack2/Screens";
import { Share } from "../hack2/Share";
import { Sponsor } from "../hack2/Sponsor";
import { Year } from "../hack2/Year";
import { abs } from "@/lib/seo";
import "../newyearhack/nyh.css";
import "../hack2/hack2.css";

/* eslint-disable @next/next/no-img-element */
// The site's main page: New Year's Hack on one scrolling page. First a full screen with the sky and the mountain, then calm sections with centred titles and outlined cards.
// The look is in ../hack2/hack2.css, on top of the shared parts of ../newyearhack/nyh.css. The silver objects come from scripts/hack2-cup.mjs, the drawn screens from ../hack2/Screens.tsx, the mountain from scripts/hack2-mountain.py.
// The Buildathon of 2026 is at /2026. Prizes are not public yet.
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

/** A prize that is not public yet: a sharp rupee sign and a blurred dummy. The real value must never be written in this repo or the page until it is announced. */
const Hush = () => <span className="ny-hush" role="img" aria-label="to be revealed" title="To be revealed">₹<span aria-hidden>XX,XXX</span></span>;

const Out = ({ href, className, label, children }: { href: string; className?: string; label?: string; children: ReactNode }) => <a href={href} className={className} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">{children}</a>;

const TRACKS = [
  ["finally finish it", "tick", "Bring back a project you abandoned, like an old college project."],
  ["build it for someone", "heart", "Solve one real person’s problem, like running your parents’ shop."],
  ["never do it by hand again", "gears", "Give your most boring task to AI, like sorting bills."],
];
const TESTS = [
  { name: "pull the plug", Screen: Route, what: "Switch off your main AI model. Your\u00a0app\u00a0should keep working on a backup.", by: "Busbar", href: BUSBAR, brief: "/hack2/pull-the-plug" },
  { name: "break in", Screen: Editor, what: "Find a security hole in your own app with /cybedefend, fix it, and run it again until it says SHIP.", by: "CybeDefend", href: CYBEDEFEND, brief: "/hack2/break-in" },
];
const PRIZES = [
  { who: "overall winner", why: "The best project, from any resolution.", go: "RSVP on Luma", href: LUMA_URL },
  { who: "best use of Busbar", by: "Busbar", why: "The app that keeps going when its AI model is switched off.", go: "Visit Busbar", href: BUSBAR },
  { who: "best use of CybeDefend", by: "CybeDefend", why: "The app that finds its own security hole and fixes it.", go: "Visit CybeDefend", href: CYBEDEFEND },
  { who: "five best videos", why: "One each, for videos on X or LinkedIn that show a project pass its test.", go: "See what you hand in", href: "#hand-in" },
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
const SCORES = ["It solves a real problem for a real user.", "It passes a test, and does better still if it passes both.", "It uses Busbar or CybeDefend well.", "Its demo is clear.", "Its write‑up is clear."];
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
  "If you find a flaw in someone else’s project, tell its maintainers privately. A flaw you planted yourself scores zero.",
  "Keep keys, personal data and unfixed flaws out of your repo, logs and video. Use test payments and made‑up data.",
];

/** A silver object (scripts/hack2-cup.py) that takes whatever room its place has left. */
const Art = ({ of }: { of: string }) => <span className="ny-art" style={{ "--art": `url(/hack2/silver/${of}.webp)` } as CSSProperties} />;
const Arrow = () => <svg viewBox="0 0 16 16" aria-hidden><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
const Logo = ({ of }: { of: string }) => <i className={`ny-logo ny-${of.toLowerCase()}`} role="img" aria-label={of} />;

/** One section: its title, a sentence and maybe a button in the middle, then what it shows. */
const Part = ({ id, title, lead, action, children }: { id: string; title: string; lead: ReactNode; action?: ReactNode; children: ReactNode }) => (
  <section className="h2-part" id={id}><header><h2><Blur>{title}</Blur></h2><p>{lead}</p>{action}</header>{children}</section>
);

const hack = (
  <section className="h2-hero" id="hack">
    <i className="h2-view" aria-hidden />
    <header>
      <h1>new year’s hack<Year /></h1>
      <p>what will you finally ship this year?</p>
      <ul>
        <li><Cup of="calendar" />16 to 31 January 2027</li>
        <li><Cup of="pin" wait={500} />hybrid</li>
        <li><a href="#prizes"><Cup wait={1000} />prize pool <Hush /></a></li>
        <li><Cup of="form" wait={1500} />registrations open soon</li>
      </ul>
    </header>
    <div className="h2-ask"><Invitation register={LUMA_URL} /><Rsvp /></div>
  </section>
);

const intro = (
  <section className="h2-intro">
    <p>New Year’s Hack is a free, two‑week hackathon by Studio1, open to anyone. Finish an old project or start a new one, alone or in a team of up to four.</p>
    <p>Pick one of three tracks, build from 16 to 31 January 2027 and pass a sponsored test. If your app fails it, fix the app and try again.</p>
  </section>
);

/** Who is behind it: a small label for each kind of support and a thin-lined card for every logo, which links to its company. */
const TIERS = [
  { label: "in partnership with", of: [["Busbar", BUSBAR, "/newyearhack/partners/busbar-white", 86, 27], ["CybeDefend", CYBEDEFEND, "/newyearhack/partners/cybedefend", 117, 20]] },
  { label: "supported by", of: [["Anchor Browser", ANCHOR, "/newyearhack/partners/anchor-white", 114, 20]] },
  { label: "in kind", of: [["One Forms", "https://forms.studio1hq.com", "/hack2/one-forms-white", 346, 124]] },
] as const;
const sponsors = (
  <Part id="sponsors" title="sponsors" lead="The companies behind the hack." action={<Sponsor />}>
    <div className="h2-sponsors">{TIERS.map(({ label, of }) => (
      <div key={label}>
        <h3>{label}</h3>
        <ul>{of.map(([name, href, file, w, h]) => <li key={name}><a href={href} target="_blank" rel="noreferrer"><img className={`is-${file.split("/").pop()}`} src={`${file}.svg`} alt={name} width={w} height={h} /></a></li>)}</ul>
      </div>
    ))}</div>
  </Part>
);

/** The last event, printed in the blue of the mountain (scripts/hack2-last.py). Each frame holds three photos and moves between them. */
const FRAMES: [name: string, alt: string][][] = [
  [["thinking", "A participant in glasses thinking a problem through"], ["focus", "A participant reading their screen"], ["laptop", "A participant with a badge working on a laptop"]],
  [["demo", "A participant showing their project on a laptop"], ["pair", "Two teammates looking at one laptop together"], ["team", "A team typing on their laptops side by side"]],
  [["room", "Rows of participants in the hall"], ["building", "A participant building on a laptop, another behind them"], ["typing", "A participant typing on a laptop"]],
];
const last = (
  <Part id="last" title="build with the builders of India" lead="Last time, they met in Kolkata. This time it’s online, so you can join from anywhere.">
    <div className="h2-last">
      <Slides frames={FRAMES} />
      <p><img src="/topbar/buildathon-wordmark-white.png" alt="Buildathon" width={561} height={96} /> <a className="h2-by" href="https://studio1hq.com" target="_blank" rel="noreferrer" aria-label="by Studio1">by<i /></a></p>
    </div>
  </Part>
);

const tracks = (
  <Part id="tracks" title="pick your resolution" lead="Three simple tracks, two weeks, free and online. Everyone can join solo. Teams of up to four and old projects are welcome too.">
    <ul className="h2-cards h2-show is-three">{TRACKS.map(([t, art, d]) => <li key={t}><Art of={art} /><h3>{t}</h3><p>{d}</p></li>)}</ul>
  </Part>
);

/** The two tests side by side, a card each: a picture that shows it, its name, what to do, then its partner and the way to its brief. */
const tests = (
  <Part id="tests" title="prove it won’t quit" lead="Pass one sponsored test to enter, or both for extra points. If you fail, fix it and try again.">
    <div className="h2-tests">{TESTS.map(({ name, Screen, what, by, href, brief }) => (
      <article key={name}>
        <Screen />
        <h3>{name}</h3>
        <p>{what}</p>
        <footer><Out href={href}><Logo of={by} /></Out><Link className="h2-pill is-pale" href={brief}>What to build and how to pass</Link></footer>
      </article>
    ))}</div>
  </Part>
);

/** The overall winner in one large panel with the trophy, the other four beside it: whose prize it is, what it is worth, then what it is for. */
const prizes = (
  <Part id="prizes" title="win exciting prizes" lead="Four ways to win, and $100 in Anchor Browser credits for every builder.">
    <ul className="h2-prizes">
      {PRIZES.map((z, i) => (
        <li key={z.who}>
          <div>{z.by ? <Logo of={z.by} /> : i === 0 ? <i className="h2-s1" role="img" aria-label="Studio1" /> : <Socials />}</div>
          {i === 0 && <img src="/hack2/silver/trophy.webp" alt="" width={1000} height={1000} loading="lazy" />}
          <strong>{z.gives ?? <Hush />}</strong>
          <h3>{z.who}</h3>
          <p>{z.why}</p>
          {z.href[0] === "#" ? <a className="h2-link" href={z.href}>{z.go}</a> : <Out className="h2-link" href={z.href}>{z.go}<Arrow /></Out>}
        </li>
      ))}
    </ul>
  </Part>
);

/** The six steps as a climb: a white stamp with a turning silver object for each, a little higher every time, with its name on one side and its words on the other. */
const schedule = (
  <Part id="schedule" title="how it goes" lead="Six steps, all online, from 16 to 31 January 2027. RSVP on Luma for updates.">
    <ol className="h2-climb">{STEPS.map(([what, more]) => <li key={what}><h3>{what}</h3><Film of={what.replace(" ", "")} /><p>{more}</p></li>)}</ol>
  </Part>
);

const NOTES: Note[] = [
  { id: "judging", title: "how it’s judged", art: "gavel", of: SCORES },
  { id: "hand-in", title: "what you hand in", art: "envelope", of: HAND_IN },
  { id: "rules", title: "the rules", art: "shield", of: RULES },
];
const details = <Part id="details" title="good to know" lead="How projects are judged, what you hand in, and the rules in short."><Notes of={NOTES} /></Part>;

const register = <End><Share url={abs(PATH)} image={PREVIEW.url} /><Out href={LUMA_URL} className="h2-join">RSVP on Luma<Arrow /></Out></End>;

export default function Home() {
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facts()).replace(/</g, "\\u003c") }} />
      <Bar home />
      {hack}{intro}{sponsors}{last}{tracks}{tests}{prizes}{schedule}{details}{register}
      <Foot />
      <Motion />
    </main>
  );
}

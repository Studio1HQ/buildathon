import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Invitation } from "../newyearhack/Invitation";
import { inter, mono } from "../newyearhack/fonts";
import { Bar } from "../hack2/Bar";
import { Cup } from "../hack2/Cup";
import { End } from "../hack2/End";
import { ABOUT, ANSWERS, BONUS, ENTER, EXTRAS, FAQ, HAND_IN, JUDGE, KEYWORDS, plain, RESOLUTIONS, RULES, SANDBOX, SCORES, SIDE_QUEST, STEPS, TITLE, TRACKS, UPDATED, WHICH } from "../hack2/facts";
import { Film } from "../hack2/Film";
import { Foot } from "../hack2/Foot";
import { Form } from "../hack2/Form";
import { Blur, Slides } from "../hack2/Last";
import { Ld } from "../hack2/Ld";
import { ANCHOR, BUSBAR, CYBEDEFEND, LUMA_URL, QUEST_FORM, REGISTER_URL, SANDBOX_FORM, SANDCOVERY } from "../hack2/links";
import { Repo } from "../hack2/Repo";
import { Register } from "../hack2/Register";
import { Motion } from "../hack2/Motion";
import { Notes, type Note } from "../hack2/Notes";
import { Editor, Route, Web } from "../hack2/Screens";
import { Share } from "../hack2/Share";
import { Year } from "../hack2/Year";
import { abs } from "@/lib/seo";
import "../newyearhack/nyh.css";
import "../hack2/hack2.css";

/* eslint-disable @next/next/no-img-element */
// The site's main page: New Year's Hack on one scrolling page. First a full screen with the sky and the mountain, then calm sections with centred titles and outlined cards.
// The look is in ../hack2/hack2.css, on top of the shared parts of ../newyearhack/nyh.css. The silver objects come from scripts/hack2-cup.mjs, the drawn screens from ../hack2/Screens.tsx, the mountain from scripts/hack2-mountain.py.
// The Buildathon of 2026 is at /buildathon-2026. Prizes are not public yet.
const PATH = "/", EVENT = abs("/#hack-event");
const PREVIEW = { url: "/hack2/og.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1. What will you finally ship this year?" };

/** The page's facts for search engines and AI assistants (schema.org): the event, its tracks and the questions people ask. Studio1 itself is described once for the whole site in lib/seo.ts. */
const facts = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": abs(PATH), url: abs(PATH), name: TITLE, description: ABOUT, inLanguage: "en", isAccessibleForFree: true, dateModified: UPDATED, isPartOf: { "@id": abs("#website") }, publisher: { "@id": abs("#org") }, primaryImageOfPage: { "@type": "ImageObject", url: abs(PREVIEW.url), width: 1200, height: 630 }, mainEntity: { "@id": EVENT }, potentialAction: { "@type": "RegisterAction", name: "Register", target: REGISTER_URL } },
    {
      "@type": "Event", additionalType: "https://en.wikipedia.org/wiki/Hackathon", "@id": EVENT, name: "New Year's Hack 2027", alternateName: ["New Year's Hack 27", "New Year's Hack by Studio1"], description: ABOUT, url: abs(PATH), image: [abs(PREVIEW.url)], startDate: "2027-01-16T00:00:00+05:30", endDate: "2027-01-31T23:59:00+05:30",
      eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode", location: { "@type": "VirtualLocation", url: LUMA_URL }, inLanguage: "en", isAccessibleForFree: true,
      organizer: { "@type": "Organization", "@id": abs("#org"), name: "Studio1", url: "https://www.studio1hq.com/" }, sponsor: TIERS.flatMap(({ of }) => of.map(([name]) => ({ "@type": "Organization", name }))),
      keywords: KEYWORDS.join(", "),
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR", availability: "https://schema.org/InStock", url: REGISTER_URL },
    },
    { "@type": "ItemList", "@id": abs(`${PATH}#tracks-list`), name: "New Year's Hack 2027 tracks", numberOfItems: TRACKS.length, itemListElement: TRACKS.map(({ name, what, brief }, i) => ({ "@type": "ListItem", position: i + 1, name, description: plain(what), url: abs(brief) })) },
    { "@type": "FAQPage", "@id": abs(`${PATH}#questions`), inLanguage: "en", mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
});

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: ABOUT,
  alternates: { canonical: PATH },
  openGraph: { type: "website", siteName: "Studio1", title: TITLE, description: ABOUT, url: PATH, images: [PREVIEW] },
};
export const viewport: Viewport = { themeColor: "#f6f6f4" };

/** X and LinkedIn as two overlapping badges, beside "five best videos". */
const Socials = () => (
  <span className="ny-soc" role="img" aria-label="on X and LinkedIn">
    <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
    <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
  </span>
);

/** The label of a prize that is not public yet. The real value must never be written in this repo or the page until it is announced. */
const HUSH = "To be revealed";

const Out = ({ href, className, label, children }: { href: string; className?: string; label?: string; children: ReactNode }) => <a href={href} className={className} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">{children}</a>;

const PRIZES = [
  { who: "overall winner", why: "The best project of all, from any track.", go: "Register now", href: REGISTER_URL },
  { who: "best use of Busbar", by: "Busbar", why: "The app that best keeps working when its AI model fails.", go: "Visit Busbar", href: BUSBAR },
  { who: "best use of CybeDefend", by: "CybeDefend", why: "The app that best finds and fixes its own security holes.", go: "Visit CybeDefend", href: CYBEDEFEND },
  { who: "best use of Anchor Browser", by: "Anchor", why: "For the project that uses the web best.", go: "See the bonus track", href: "#bonus-track" },
  { who: "five best videos", why: "One each, for videos on X or LinkedIn that show a project complete its track.", go: "See what you hand in", href: "#hand-in" },
  { who: "$100 in credits", by: "Anchor", gives: "For everyone", why: "You don’t have to win. Claim your Anchor Browser credits when you register.", go: "Visit Anchor Browser", href: ANCHOR },
  { who: "free sandbox hours", by: "Sandcovery", gives: "For up to 100", why: SANDBOX, go: "Apply for sandbox hours", href: SANDCOVERY, form: SANDBOX_FORM },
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
      <Form id={JUDGE.form} name={JUDGE.go} early className="h2-judge"><Cup of="badge" />{JUDGE.go}<svg viewBox="0 0 16 16" aria-hidden><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></Form>
      <h1>new year’s hack<Year /></h1>
      <p>what will you finally ship this year?</p>
      <ul>
        <li><Cup of="calendar" />16 to 31 January 2027</li>
        <li><Cup of="pin" wait={500} />online, solo</li>
        <li><a href="#prizes"><Cup wait={1000} />prizes to be revealed</a></li>
        <li><Cup of="form" wait={1500} />registration is live</li>
      </ul>
    </header>
    <div className="h2-ask"><Invitation register={REGISTER_URL} /><Register /></div>
  </section>
);

const intro = (
  <section className="h2-intro">
    <p>New Year’s Hack is a free, two‑week online hackathon by Studio1, open to all: students, professionals and builders. Finish an old project or start a new one, on your own.</p>
    <p>Build whatever you like, then pick the track that fits: Pull the plug, Break in or both. Building runs from 16 to 31 January 2027.</p>
  </section>
);

/** Who is behind it: a small label for each kind of support and a thin-lined card for every logo, which links to its company. */
const TIERS = [
  { label: "in partnership with", of: [["Busbar", BUSBAR, "/newyearhack/partners/busbar-white", 86, 27], ["CybeDefend", CYBEDEFEND, "/newyearhack/partners/cybedefend", 117, 20]] },
  { label: "supported by", of: [["Anchor Browser", ANCHOR, "/newyearhack/partners/anchor-white", 114, 20], ["Sandcovery", SANDCOVERY, "/newyearhack/partners/sandcovery-black", 988, 200]] },
  { label: "in kind", of: [["One Forms", "https://forms.studio1hq.com", "/hack2/one-forms-white", 346, 124]] },
] as const;
const sponsors = (
  <Part id="sponsors" title="sponsors" lead="The companies behind the hack." action={<Form id="FqFENfNW1Og" name="Apply to sponsor" early className="h2-pill">Apply to sponsor</Form>}>
    <div className="h2-sponsors">{TIERS.map(({ label, of }) => (
      <div key={of[0][0]}>
        <h3>{label}</h3>
        <ul>{of.map(([name, href, file, w, h]) => <li key={name}><a href={href} target="_blank" rel="noreferrer"><img className={`is-${file.split("/").pop()}`} src={`${file}.svg`} alt={name} width={w} height={h} /></a></li>)}</ul>
      </div>
    ))}
    </div>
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

/** The idea of the hack: three themes that help to choose what to build. */
const overview = (
  <Part id="overview" title="pick your resolution" lead={<>Pick a theme. It helps you decide what to build. <mark>It’s a solo hackathon: one person, one project.</mark> New and old projects are both welcome.</>}>
    <ul className="h2-cards h2-show is-three">{RESOLUTIONS.map(([t, art, d]) => <li key={t}><Art of={art} /><h3>{t}</h3><p>{d}</p></li>)}</ul>
  </Part>
);

/** The two tracks side by side, a card each: a picture that shows it, its name, what to build, then its partner and the way to its own page. Under them the bonus track with Anchor Browser, which goes with both. */
const tracks = (
  <Part id="tracks" title="choose your track" lead={<>{ENTER} <mark>{WHICH}</mark></>}>
    <div className="h2-tests" id="tests">{TRACKS.map(({ name, what, by, href, brief }) => (
      <article key={name}>
        {by === "CybeDefend" ? <Editor /> : <Route />}
        <h3>{name}</h3>
        <p>{what} Made with {by}.</p>
        <footer><Out href={href}><Logo of={by} /></Out><Link className="h2-pill is-pale" href={brief}>Open the {by} track</Link></footer>
      </article>
    ))}</div>
    <article className="h2-wide" id="bonus-track">
      <Web />
      <h3><small>Bonus track, optional</small>{BONUS.name}</h3>
      <p>{BONUS.what} <mark>{BONUS.credits}</mark> {BONUS.prize}</p>
      <Out href={ANCHOR}><Logo of="Anchor" /></Out>
    </article>
  </Part>
);

/** The overall winner in one large panel with the trophy, the others beside it: whose prize it is, what it is worth, then what it is for. Under them, from edge to edge, the side quest. */
const prizes = (
  <Part id="prizes" title="win exciting prizes" lead="Prizes for the best projects, swag for the side quest, and $100 in Anchor Browser credits for everyone.">
    <ul className="h2-prizes">
      {PRIZES.map((z, i) => (
        <li key={z.who}>
          <div>{z.by ? <Logo of={z.by} /> : i === 0 ? <i className="h2-s1" role="img" aria-label="Studio1" /> : <Socials />}<small>{z.gives ?? HUSH}</small></div>
          {i === 0 && <img src="/hack2/silver/trophy.webp" alt="" width={1000} height={1000} loading="lazy" />}
          <h3>{z.who}</h3>
          <p>{z.why}</p>
          {z.form ? <Form id={z.form} name="Apply for free sandbox hours" className="h2-link">{z.go}<Arrow /></Form> : z.href[0] === "#" ? <a className="h2-link" href={z.href}>{z.go}</a> : z.href === REGISTER_URL ? <Register className="h2-link"><Arrow /></Register> : <Out className="h2-link" href={z.href}>{z.go}<Arrow /></Out>}
        </li>
      ))}
    </ul>
    <aside className="h2-band" id="side-quest">
      <Cup of="gift" />
      <div><Out href={CYBEDEFEND}><Logo of="CybeDefend" /></Out><h3>side quest</h3><p>{SIDE_QUEST}</p></div>
      <footer><Link className="h2-join" href="/side-quest">See the side quest</Link><Form id={QUEST_FORM} name="Send your side quest report" className="h2-pill is-pale">Send your report</Form><Repo /></footer>
    </aside>
  </Part>
);

/** The six steps as a climb: a white stamp with a turning silver object for each, a little higher every time, with its name on one side and its words on the other. */
const schedule = (
  <Part id="schedule" title="how it goes" lead={<>Six steps, all online, <mark>from 16 to 31 January 2027.</mark> {EXTRAS}</>}>
    <ol className="h2-climb">{STEPS.map(([what, film, more]) => <li key={what}><h3>{what}</h3><Film of={film} /><p>{more}</p></li>)}</ol>
  </Part>
);

const NOTES: Note[] = [
  { id: "judging", title: "how it’s judged", art: "gavel", of: SCORES },
  { id: "hand-in", title: "what you hand in", art: "envelope", of: HAND_IN },
  { id: "rules", title: "the rules", art: "shield", of: RULES },
  { id: "answers", title: "quick answers", art: "workshops", of: ANSWERS },
];
const details = <Part id="details" title="good to know" lead="How projects are judged, what you hand in, the rules, and answers to common questions."><Notes of={NOTES} /></Part>;

const register = <End><Share url={abs(PATH)} image={PREVIEW.url} /><Register /></End>;

export default function Home() {
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <Ld of={facts()} />
      <Bar home />
      {hack}{intro}{sponsors}{last}{overview}{tracks}{prizes}{schedule}{details}{register}
      <Foot />
      <Motion />
    </main>
  );
}

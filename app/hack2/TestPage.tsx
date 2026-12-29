import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { BREAK_IN, PULL_THE_PLUG, type Brief } from "../newyearhack/briefs";
import { inter, mono } from "../newyearhack/fonts";
import { Bar } from "./Bar";
import { End } from "./End";
import { UPDATED } from "./facts";
import { Foot } from "./Foot";
import { Blur } from "./Last";
import { Ld } from "./Ld";
import { LUMA_URL } from "./links";
import { Motion } from "./Motion";
import { abs } from "@/lib/seo";
import "../newyearhack/nyh.css";
import "../newyearhack/test-page.css";
import "./hack2.css";

const Art = ({ of }: { of: string }) => <span className="ny-art" style={{ "--art": `url(/hack2/silver/${of}.webp)` } as CSSProperties} />;
const Sheet = ({ title, art, of }: { title: string; art: string; of: ReactNode[] }) => <li><Art of={art} /><h3>{title}</h3><ul>{of.map((t, i) => <li key={i}><div>{t}</div></li>)}</ul></li>;

/** The page's facts for search engines and AI assistants: what it is about and where it stands on the site. */
const facts = ({ slug, page, title, about }: Brief) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": abs(`/${slug}`), url: abs(`/${slug}`), name: page, description: about, inLanguage: "en", isAccessibleForFree: true, dateModified: UPDATED, isPartOf: { "@id": abs("#website") }, publisher: { "@id": abs("#org") }, about: { "@type": "Event", "@id": abs("/#hack-event"), name: "New Year's Hack 2027", url: abs("/"), startDate: "2027-01-16T00:00:00+05:30", endDate: "2027-01-31T23:59:00+05:30", eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode", location: { "@type": "VirtualLocation", url: LUMA_URL } } },
    { "@type": "BreadcrumbList", itemListElement: [["New Year's Hack 2027", "/"], [title, `/${slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })) },
  ],
});

/** Everything somebody needs for one sponsor's test, made of the main page's parts: a first screen with the sky, then cards. The words are in ../newyearhack/briefs.tsx. */
export function TestPage({ brief: b }: { brief: Brief }) {
  const other = b === BREAK_IN ? PULL_THE_PLUG : BREAK_IN;
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <Ld of={facts(b)} />
      <Bar />
      <section className="h2-test">
        <Art of={b.art} />
        <header>
          <a href={b.href} target="_blank" rel="noopener noreferrer"><i className={`ny-logo ny-${b.by.toLowerCase()}`} role="img" aria-label={b.by} /></a>
          <h1>{b.title}</h1>
          <p>{b.intro}</p>
        </header>
      </section>
      <ul className="h2-cards is-four">{b.ideas.map(([name, what]) => <li key={name}><h3>{name}</h3><p>{what}</p></li>)}</ul>
      <section className="h2-part">
        <header><h2><Blur>pass the test</Blur></h2><p>{b.how}</p></header>
        <ul className="h2-cards h2-show h2-notes is-three"><Sheet title="before you start" art="gears" of={b.start} /><Sheet title="the steps" art="tick" of={b.pass} /><Sheet title="what you hand in" art="envelope" of={b.handIn} /></ul>
        <ul className="h2-cards h2-show h2-notes is-two"><Sheet title={b.early} art="kickoff" of={b.quest} /><Sheet title="play fair" art="shield" of={b.fair} /></ul>
      </section>
      <End>
        <Link className="h2-join h2-tell" href={`/${other.slug}`}>The other test: {other.title}</Link>
        <a className="h2-join" href={LUMA_URL} target="_blank" rel="noopener noreferrer">RSVP on Luma<svg viewBox="0 0 16 16" aria-hidden><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
      </End>
      <Foot />
      <Motion />
    </main>
  );
}

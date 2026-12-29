import type { ReactNode } from "react";
import Link from "next/link";
import { BREAK_IN, PULL_THE_PLUG, type Brief } from "../newyearhack/briefs";
import { Command } from "../newyearhack/Command";
import { inter, mono } from "../newyearhack/fonts";
import { Bar } from "./Bar";
import { CopyGuide } from "./CopyGuide";
import { Cup } from "./Cup";
import { End } from "./End";
import { UPDATED } from "./facts";
import { Foot } from "./Foot";
import { guide } from "./guides";
import { Blur } from "./Last";
import { Ld } from "./Ld";
import { LUMA_URL } from "./links";
import { Motion } from "./Motion";
import { abs } from "@/lib/seo";
import "../newyearhack/nyh.css";
import "../newyearhack/test-page.css";
import "./hack2.css";

const Points = ({ of }: { of: ReactNode[] }) => <ul>{of.map((t, i) => <li key={i}>{t}</li>)}</ul>;
const Words = ({ title, of }: { title: string; of: ReactNode[] }) => <section className="h2-part h2-words"><header><h2><Blur>{title}</Blur></h2></header><Points of={of} /></section>;

/** The page's facts for search engines and AI assistants: what it is about and where it stands on the site. */
const facts = ({ slug, page, title, about }: Brief) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": abs(`/${slug}`), url: abs(`/${slug}`), name: page, description: about, inLanguage: "en", isAccessibleForFree: true, dateModified: UPDATED, isPartOf: { "@id": abs("#website") }, publisher: { "@id": abs("#org") }, about: { "@type": "Event", "@id": abs("/#hack-event"), name: "New Year's Hack 2027", url: abs("/"), startDate: "2027-01-16T00:00:00+05:30", endDate: "2027-01-31T23:59:00+05:30", eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode", location: { "@type": "VirtualLocation", url: LUMA_URL } } },
    { "@type": "BreadcrumbList", itemListElement: [["New Year's Hack 2027", "/"], [title, `/${slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })) },
  ],
});

/** Everything somebody needs for one sponsor's test: the main page's first screen with the test's own turning object before its name, four ideas, a card each for what you need, what you do and what you hand in, then the rest as plain text. The whole test can also be copied as Markdown, for a coding agent. The words are in ../newyearhack/briefs.tsx. */
export function TestPage({ brief: b }: { brief: Brief }) {
  const other = b === BREAK_IN ? PULL_THE_PLUG : BREAK_IN;
  return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <Ld of={facts(b)} />
      <Bar />
      <section className="h2-hero h2-test">
        <i className="h2-view" aria-hidden />
        <header>
          <a href={b.href} target="_blank" rel="noopener noreferrer"><i className={`ny-logo ny-${b.by.toLowerCase()}`} role="img" aria-label={b.by} /></a>
          <h1><Cup of={b.art} />{b.title}</h1>
          <p>{b.intro}</p>
        </header>
      </section>
      <ul className="h2-cards is-four">{b.ideas.map(([name, what]) => <li key={name}><h3>{name}</h3><p>{what}</p></li>)}</ul>
      <section className="h2-part">
        <header><h2><Blur>pass the test</Blur></h2><p>{b.how}</p><div className="h2-take"><Command>{b.command}</Command><CopyGuide name={b.slug}>{guide(b.slug)}</CopyGuide></div><small>Can’t do it by hand? Copy the guide and paste it into your coding agent.</small></header>
        <ul className="h2-lists">{([["start", "before you start", b.start], ["steps", "the steps", b.pass], ["hand", "what you hand in", b.handIn]] as const).map(([part, title, of]) => <li key={part}><h3><img src={`/hack2/plastic/${part}.svg`} width={56} height={56} alt="" />{title}</h3><Points of={of} /></li>)}</ul>
      </section>
      <Words title={b.early} of={b.quest} />
      <Words title="play fair" of={b.fair} />
      <End>
        <Link className="h2-join h2-tell" href={`/${other.slug}`}>The other test: {other.title}</Link>
        <a className="h2-join" href={LUMA_URL} target="_blank" rel="noopener noreferrer">RSVP on Luma<svg viewBox="0 0 16 16" aria-hidden><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
      </End>
      <Foot />
      <Motion />
    </main>
  );
}

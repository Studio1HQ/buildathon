import type { ReactNode } from "react";
import Link from "next/link";
import { BREAK_IN, PULL_THE_PLUG, QUEST, type Brief, type Head } from "../newyearhack/briefs";
import { Command } from "../newyearhack/Command";
import { inter, mono } from "../newyearhack/fonts";
import { Bar } from "./Bar";
import { CopyGuide } from "./CopyGuide";
import { Cup } from "./Cup";
import { End } from "./End";
import { UPDATED } from "./facts";
import { Foot } from "./Foot";
import { Form } from "./Form";
import { guide } from "./guides";
import { Blur } from "./Last";
import { Ld } from "./Ld";
import { LUMA_URL, QUEST_FORM } from "./links";
import { Repo } from "./Repo";
import { Register } from "./Register";
import { Motion } from "./Motion";
import { abs } from "@/lib/seo";
import "../newyearhack/nyh.css";
import "../newyearhack/test-page.css";
import "./hack2.css";

const Points = ({ of }: { of: ReactNode[] }) => <ul>{of.map((t, i) => <li key={i}>{t}</li>)}</ul>;
const Words = ({ id, title, of }: { id?: string; title: string; of: ReactNode[] }) => <section className="h2-part h2-words" id={id}><header><h2><Blur>{title}</Blur></h2></header><Points of={of} /></section>;
const Lists = ({ of }: { of: [icon: string, title: string, points: ReactNode[]][] }) => <ul className="h2-lists">{of.map(([icon, title, points]) => <li key={icon}><h3><img src={`/hack2/plastic/${icon}.svg`} width={56} height={56} alt="" />{title}</h3><Points of={points} /></li>)}</ul>;

/** The page's facts for search engines and AI assistants: what it is about and where it stands on the site. */
export const facts = ({ slug, page, title, about }: Pick<Head, "slug" | "page" | "title" | "about">) => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": abs(`/${slug}`), url: abs(`/${slug}`), name: page, description: about, inLanguage: "en", isAccessibleForFree: true, dateModified: UPDATED, isPartOf: { "@id": abs("#website") }, publisher: { "@id": abs("#org") }, about: { "@type": "Event", "@id": abs("/#hack-event"), name: "New Year's Hack 2027", url: abs("/"), startDate: "2027-01-16T00:00:00+05:30", endDate: "2027-01-31T23:59:00+05:30", eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode", location: { "@type": "VirtualLocation", url: LUMA_URL } } },
    { "@type": "BreadcrumbList", itemListElement: [["New Year's Hack 2027", "/"], [title, `/${slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })) },
  ],
});

/** What every such page has: the main page's first screen with the page's own turning object before its name, then its parts, the way in and the footer. */
const Page = ({ of: b, next, children }: { of: Head; next: ReactNode; children: ReactNode }) => (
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
    {children}
    <End>{next}<Register /></End>
    <Foot />
    <Motion />
  </main>
);

/** Everything somebody needs for one track: four ideas, a card each for what you need, what you do and what you hand in, then the rest as plain text. All of it can also be copied as Markdown, for a coding agent. The words are in ../newyearhack/briefs.tsx. */
export function TestPage({ brief: b }: { brief: Brief }) {
  const other = b === BREAK_IN ? PULL_THE_PLUG : BREAK_IN;
  return (
    <Page of={b} next={<Link className="h2-join h2-tell" href={`/${other.slug}`}>The other track: {other.by}</Link>}>
      <ul className="h2-cards is-four">{b.ideas.map(([name, what]) => <li key={name}><h3>{name}</h3><p>{what}</p></li>)}</ul>
      <section className="h2-part">
        <header><h2><Blur>complete the track</Blur></h2><p>{b.how}</p><div className="h2-take"><Command>{b.command}</Command>{b === BREAK_IN && <Repo />}<CopyGuide name={b.slug}>{guide(b.slug)}</CopyGuide></div><small>The full guide has every command. Copy it and paste it into your coding agent.</small></header>
        <Lists of={[["start", "get ready before 16 January", b.start], ["steps", "your three steps", b.pass], ["hand", "what you hand in", b.handIn]]} />
        {b === BREAK_IN && <p className="h2-hint" id={QUEST.slug}>New to CybeDefend? <Link href={`/${QUEST.slug}`}>Try the side quest first</Link></p>}
      </section>
      {b.early && <Words id="start-early" title="start early" of={b.early} />}
      <Words title="play fair" of={b.fair} />
    </Page>
  );
}

/** The side quest: one check of any repo, on a page of its own so that nobody takes its rules for the track's. */
export const QuestPage = () => (
  <Page of={QUEST} next={<Link className="h2-join h2-tell" href={`/${BREAK_IN.slug}`}>See the Break in track</Link>}>
    <section className="h2-part">
      <header><h2><Blur>how to do it</Blur></h2><p>{QUEST.how}</p><div className="h2-take"><Command>{QUEST.command}</Command><Repo /></div></header>
      <Lists of={[["start", "what you need", QUEST.start], ["steps", "your three steps", QUEST.pass], ["hand", "good to know", QUEST.know]]} />
    </section>
    <section className="h2-part" id="send-report">
      <header><h2><Blur>send your report</Blur></h2><p>{QUEST.send}</p><Form id={QUEST_FORM} name="Send your side quest report" early className="h2-pill">Send your report</Form><small>Use the email you registered with. You choose if CybeDefend may see the report.</small></header>
    </section>
  </Page>
);

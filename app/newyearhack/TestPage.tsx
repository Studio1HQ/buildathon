import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Blur } from "../hack2/Last";
import { Motion } from "../hack2/Motion";
import { Year } from "../hack2/Year";
import { BREAK_IN, PULL_THE_PLUG, type Brief } from "./briefs";
import { inter, mono } from "./fonts";
import "./nyh.css";
import "./test-page.css";

/* eslint-disable @next/next/no-img-element */
type Home = "/newyearhack" | "/hack2";
const LUMA_URL = "https://luma.com/9xqa1ewd";

/** Everything somebody needs for one sponsor's test, on one page. The words are in briefs.tsx; `home` picks the look and where the links lead back to. */
export function TestPage({ brief: b, home }: { brief: Brief; home: Home }) {
  const h2 = home === "/hack2", hub = h2 ? "/" : home; // the page with all the tests: the site's main page, or the white version of it
  const other = b === BREAK_IN ? PULL_THE_PLUG : BREAK_IN;
  const art = (of: string, also = "") => <span className={`ny-art${also}`} style={{ backgroundImage: `url(${h2 ? "/hack2/silver" : "/newyearhack/art"}/${of}.webp)` }} />;
  const head = (level: 1 | 2, title: string, words: ReactNode) => {
    const all = <><h2 aria-level={level}>{h2 ? <Blur>{title}</Blur> : title}</h2><p>{words}</p></>; // the page's own name counts as its main heading
    return <header className="ny-top">{h2 ? <div>{all}</div> : all}</header>;
  };
  const sheet = (title: string, picture: string, of: ReactNode[]) => <li>{art(picture)}<h3>{title}</h3><ul>{of.map((t, i) => <li key={i}><span>{t}</span></li>)}</ul></li>;
  const ideas = (
    <section className="ny-sheet nb-ideas">
      {h2 && art(b.art, " nb-art")}
      <a className="nb-by" href={b.href} target="_blank" rel="noopener noreferrer"><i className={`ny-logo ny-${b.by.toLowerCase()}`} role="img" aria-label={b.by} /></a>
      {head(1, b.title, b.intro)}
      <ul className="ny-cards nb-four">{b.ideas.map(([name, what]) => <li key={name}><h3>{name}</h3><p>{what}</p></li>)}</ul>
    </section>
  );
  const how = (
    <section className="ny-sheet nb-how">
      {head(2, "pass the test", b.how)}
      <ul className="ny-cards ny-three ny-notes">{sheet("before you start", "gears", b.start)}{sheet("the steps", "tick", b.pass)}{sheet("what you hand in", "envelope", b.handIn)}</ul>
      <ul className="ny-cards ny-notes nb-two">{sheet(b.early, h2 ? "kickoff" : "watch", b.quest)}{sheet("play fair", "shield", b.fair)}</ul>
    </section>
  );
  const arrow = (d: string) => <svg viewBox="0 0 16 16" aria-hidden><path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
  if (h2) return (
    <main className={`nyh h2 ${inter.variable} ${mono.variable}`}>
      <nav className="h2-bar" aria-label="New Year's Hack">
        <Link className="h2-name" href={hub}>new year’s<br />hack<Year /></Link>
        <a className="h2-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <i role="img" aria-label="Studio1" /></a>
        <Link className="h2-do" href={`${hub}#tests`}>All tests</Link>
      </nav>
      <div className="ny-page">{ideas}</div>
      <div className="ny-page">{how}</div>
      <div className="ny-page">
        <nav className="nb-end" aria-label="Next">
          <Link href={`${home}/${other.slug}`}><span>the other test</span><strong>{other.title}</strong>{arrow("M3 8h10M9 4l4 4-4 4")}</Link>
          <a href={LUMA_URL} target="_blank" rel="noopener noreferrer"><span>free and online</span><strong>rsvp on Luma</strong>{arrow("M4.5 11.5l7-7M5.5 4.5h6v6")}</a>
        </nav>
      </div>
      <Motion />
    </main>
  );
  return (
    <main className={`nyh ${inter.variable} ${mono.variable}`}>
      <nav className="ny-tabs" aria-label="New Year's Hack">
        <Link className="ny-name" href={home}>new year’s<br />hack 2027</Link>
        <a className="ny-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} /></a>
        <ul>{[["all tests", `${home}#tests`], [b.title, ""]].map(([name, href]) => (
          <li key={name} style={{ zIndex: href ? 1 : 2 }}>
            <Link href={href || `${home}/${b.slug}`} aria-current={href ? undefined : "page"}>
              <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden><path d="M0 60C10 60 12 52 16 38L20 24C24 8 32 0 48 0H152C168 0 176 8 180 24L184 38C188 52 190 60 200 60Z" /></svg>
              <span>{name}</span>
            </Link>
          </li>
        ))}</ul>
      </nav>
      {ideas}
      {how}
    </main>
  );
}

/** Search engines get the version that the main page links to, the one under /hack2. */
export function testMeta(b: Brief, home: Home): Metadata {
  const url = `/hack2/${b.slug}`, h2 = home === "/hack2";
  const images = [{ url: h2 ? "/hack2/og.jpg" : "/newyearhack/og-mountain.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1, a hackathon to start the year building" }];
  return {
    title: { absolute: b.page }, description: b.about, alternates: { canonical: url },
    openGraph: { title: b.page, description: b.about, url: `${home}/${b.slug}`, images },
    twitter: { card: "summary_large_image", title: b.page, description: b.about, images },
  };
}

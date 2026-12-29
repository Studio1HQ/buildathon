import type { ReactNode } from "react";
import Link from "next/link";
import type { Brief } from "./briefs";
import { Command } from "./Command";
import { inter, mono } from "./fonts";
import "./nyh.css";
import "./test-page.css";

/* eslint-disable @next/next/no-img-element */
const HOME = "/newyearhack";

/** Everything somebody needs for one sponsor's test, on one page, in the white look of /newyearhack. The words are in briefs.tsx; the main site has its own page for them (../hack2/TestPage.tsx). */
export function TestPage({ brief: b }: { brief: Brief }) {
  const art = (of: string) => <span className="ny-art" style={{ backgroundImage: `url(/newyearhack/art/${of}.webp)` }} />;
  const head = (level: 1 | 2, title: string, words: ReactNode) => <header className="ny-top"><h2 aria-level={level}>{title}</h2><p>{words}</p></header>; // the page's own name counts as its main heading
  const sheet = (title: string, picture: string, of: ReactNode[]) => <li>{art(picture)}<h3>{title}</h3><ul>{of.map((t, i) => <li key={i}><span>{t}</span></li>)}</ul></li>;
  const ideas = (
    <section className="ny-sheet nb-ideas">
      <a className="nb-by" href={b.href} target="_blank" rel="noopener noreferrer"><i className={`ny-logo ny-${b.by.toLowerCase()}`} role="img" aria-label={b.by} /></a>
      {head(1, b.title, b.intro)}
      <ul className="ny-cards nb-four">{b.ideas.map(([name, what]) => <li key={name}><h3>{name}</h3><p>{what}</p></li>)}</ul>
    </section>
  );
  const how = (
    <section className="ny-sheet nb-how">
      {head(2, "pass the test", b.how)}
      <ul className="ny-cards ny-three ny-notes">{sheet("before you start", "gears", [...b.start, <>Install it with<Command>{b.command}</Command></>])}{sheet("the steps", "tick", b.pass)}{sheet("what you hand in", "envelope", b.handIn)}</ul>
      <ul className="ny-cards ny-notes nb-two">{sheet(b.early, "watch", b.quest)}{sheet("play fair", "shield", b.fair)}</ul>
    </section>
  );
  return (
    <main className={`nyh ${inter.variable} ${mono.variable}`}>
      <nav className="ny-tabs" aria-label="New Year's Hack">
        <Link className="ny-name" href={HOME}>new year’s<br />hack 2027</Link>
        <a className="ny-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} /></a>
        <ul>{[["all tests", `${HOME}#tests`], [b.title, ""]].map(([name, href]) => (
          <li key={name} style={{ zIndex: href ? 1 : 2 }}>
            <Link href={href || `${HOME}/${b.slug}`} aria-current={href ? undefined : "page"}>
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

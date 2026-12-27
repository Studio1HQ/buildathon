"use client";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Year } from "./Year";

/* eslint-disable @next/next/no-img-element */
/** The bar, then one long page: the sections follow each other, the bar stays on top and its links jump to a section.
 *  The name leads back to the first section and "RSVP" to the last. On small screens the links are behind a menu button. */
export function Tabs({ pages: all }: { pages: Record<string, ReactNode> }) {
  const pages = Object.entries(all);
  const [on, setOn] = useState(pages[0][0]);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    // a section counts as "on screen" while it crosses a line just above the middle
    const seen = new IntersectionObserver((all) => all.forEach((e) => { if (e.isIntersecting) setOn(e.target.id); }), { rootMargin: "-45% 0px -55% 0px" });
    document.querySelectorAll(".h2 > .ny-page").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);
  useEffect(() => {
    if (!menu) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const press = (e: PointerEvent) => { if (!(e.target as Element).closest(".h2-bar")) setMenu(false); };
    addEventListener("keydown", key);
    addEventListener("pointerdown", press);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", press); };
  }, [menu]);
  const shut = () => setMenu(false);
  return (
    <>
      <nav className="h2-bar" aria-label="Sections" data-open={menu || undefined}>
        <a className="h2-name" href={`#${pages[0][0]}`} onClick={shut}>new year’s<br />hack<Year /></a>
        <a className="h2-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <i role="img" aria-label="Studio1" /></a>
        <ul id="h2-links">
          {pages.slice(1, -1).map(([id]) => (
            <li key={id}><a href={`#${id}`} onClick={shut} aria-current={on === id ? "location" : undefined}>{id}</a></li>
          ))}
        </ul>
        <a className="h2-do" href="#register" onClick={shut}>RSVP</a>
        <Link className="h2-id" href="/hack2/card" aria-label="Make your participant card" title="Make your participant card"><img src="/hack2/silver/idcard.webp" alt="" width={460} height={640} /></Link>
        <button type="button" className="h2-menu" aria-label="Menu" aria-expanded={menu} aria-controls="h2-links" onClick={() => setMenu(!menu)}><i /><i /></button>
      </nav>
      {pages.map(([id, page]) => <div className="ny-page" id={id} key={id}>{page}</div>)}
    </>
  );
}

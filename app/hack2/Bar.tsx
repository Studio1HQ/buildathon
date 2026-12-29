"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LUMA_URL } from "./links";
import { News } from "./News";
import { Year } from "./Year";

const PARTS = ["sponsors", "overview", "tracks", "prizes", "schedule", "details"];

/** The top of every page of the hack: the strip with the latest update (News.tsx), which scrolls away, then the bar, which stays: the name, the sections of the main page, then the card and the RSVP, which opens Luma, as two pills.
 *  It is clear while the page is at its top and gets the page's own colour once something scrolls under it. On small screens the links fill the screen behind a menu button. */
export function Bar({ home = false }: { home?: boolean }) {
  const [menu, setMenu] = useState(false);
  const [moved, setMoved] = useState(false);
  const [on, setOn] = useState("");
  const to = (id: string) => `${home ? "" : "/"}#${id}`;

  useEffect(() => {
    const look = () => setMoved(scrollY > 12);
    look();
    addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, []);
  useEffect(() => {
    if (!home) return;
    // a section counts as "on screen" while it crosses a line just above the middle
    const seen = new IntersectionObserver((all) => all.forEach((e) => setOn((now) => (e.isIntersecting ? e.target.id : now === e.target.id ? "" : now))), { rootMargin: "-45% 0px -55% 0px" });
    PARTS.forEach((id) => { const part = document.getElementById(id); if (part) seen.observe(part); });
    return () => seen.disconnect();
  }, [home]);
  useEffect(() => {
    if (!menu) return;
    const wide = matchMedia("(min-width: 1001px)");
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const shut = () => setMenu(false);
    document.documentElement.style.overflow = "hidden"; // the page stays still behind the open menu
    addEventListener("keydown", key);
    wide.addEventListener("change", shut);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", key); wide.removeEventListener("change", shut); };
  }, [menu]);

  const shut = () => setMenu(false);
  return (<>
    <News />
    <nav className="h2-bar" aria-label="New Year's Hack" data-moved={moved || undefined} data-open={menu || undefined}>
      <div>
        <Link className="h2-name" href={home ? "#hack" : "/"} onClick={shut}>new year’s hack<Year /></Link>
        <a className="h2-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <i role="img" aria-label="Studio1" /></a>
        <ul id="h2-links">{PARTS.map((id) => <li key={id}><Link href={to(id)} onClick={shut} aria-current={on === id ? "location" : undefined}>{id}</Link></li>)}</ul>
        <Link className="h2-do is-pale" href="/card" onClick={shut}>Get your card</Link>
        <a className="h2-do" href={LUMA_URL} target="_blank" rel="noopener noreferrer" aria-label="RSVP on Luma" onClick={shut}>RSVP<svg viewBox="0 0 16 16" aria-hidden><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
        <button type="button" className="h2-menu" aria-label="Menu" aria-expanded={menu} aria-controls="h2-links" onClick={() => setMenu(!menu)}><i /><i /></button>
      </div>
    </nav>
  </>);
}

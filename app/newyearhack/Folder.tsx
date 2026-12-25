"use client";
import { useEffect, useState, type ReactNode } from "react";

/** A folder of pages. Every page sits in the HTML; the address (#prizes) says which one is open, so Back and shared links work. */
export function Folder({ pages }: { pages: [id: string, page: ReactNode][] }) {
  const [open, setOpen] = useState(pages[0][0]);
  useEffect(() => {
    const read = () => {
      const id = location.hash.slice(1);
      setOpen(pages.some(([p]) => p === id) ? id : pages[0][0]);
      scrollTo({ top: 0, behavior: "instant" });
    };
    read();
    addEventListener("hashchange", read);
    return () => removeEventListener("hashchange", read);
    // the list of pages never changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <>
      <nav className="ny-tabs" aria-label="Pages">
        <a className="ny-name" href={`#${pages[0][0]}`}>new year’s<br />hack 2027</a>
        <a className="ny-studio" href="https://www.studio1hq.com" target="_blank" rel="noreferrer">by <img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} /></a>
        <ul>
          {pages.map(([id], i) => (
            <li key={id} style={{ zIndex: open === id ? 9 : pages.length - i }}>
              <a href={`#${id}`} aria-current={open === id ? "page" : undefined}>
                <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden><path d="M0 60C10 60 12 52 16 38L20 24C24 8 32 0 48 0H152C168 0 176 8 180 24L184 38C188 52 190 60 200 60Z" /></svg>
                <span><i>{`0${i + 1} `}</i>{id}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {pages.map(([id, page]) => <div className="ny-page" id={id} key={id} hidden={open !== id}>{page}</div>)}
      <noscript><style>{".ny-page[hidden]{display:block!important}"}</style></noscript>
    </>
  );
}

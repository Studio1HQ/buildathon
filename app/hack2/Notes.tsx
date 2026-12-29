"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export type Note = { id: string; title: string; art: string; of: (string | [question: string, answer: string])[] };

/** "Good to know" as one panel: a switch on top, the silver object of the open part at the left and its points at the right.
 *  All parts are always in the page and take the same room, so nothing jumps, and a link such as #hand-in opens its own part. */
export function Notes({ of: notes }: { of: Note[] }) {
  const [on, setOn] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const look = () => { const i = notes.findIndex((n) => `#${n.id}` === location.hash); if (i >= 0) setOn(i); };
    look();
    addEventListener("hashchange", look);
    return () => removeEventListener("hashchange", look);
  }, [notes]);
  const key = (e: KeyboardEvent) => {
    const to = { ArrowRight: on + 1, ArrowLeft: on - 1, Home: 0, End: notes.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const i = (to + notes.length) % notes.length;
    setOn(i);
    tabs.current?.querySelectorAll<HTMLElement>("button")[i].focus();
  };
  return (
    <div className="h2-notes-box">
      <div ref={tabs} className="h2-switch" role="tablist" aria-label="Good to know" onKeyDown={key}>
        {notes.map((n, i) => <button key={n.id} type="button" role="tab" id={`${n.id}-tab`} aria-controls={n.id} aria-selected={on === i} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}>{n.title}</button>)}
      </div>
      <div className="h2-sheet">
        <div className="h2-scene" aria-hidden>{notes.map((n, i) => <i key={n.id} data-on={on === i || undefined} style={{ backgroundImage: `url(/hack2/silver/${n.art}.webp)` }} />)}</div>
        <div>{notes.map((n, i) => <ul key={n.id} id={n.id} role="tabpanel" aria-labelledby={`${n.id}-tab`} data-on={on === i || undefined}>{n.of.map((t) => typeof t === "string" ? <li key={t}>{t}</li> : <li key={t[0]}><div><b>{t[0]}</b> {t[1]}</div></li>)}</ul>)}</div>
      </div>
    </div>
  );
}

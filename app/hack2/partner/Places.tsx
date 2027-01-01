"use client";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { SITES, type Site } from "./words";

const ALL = Object.keys(SITES) as Site[];
const One = ({ id }: { id: Site }) => <><img src={`/hack2/brands/${id}.svg`} width={20} height={20} alt="" />{SITES[id].name}</>;

/** The list of places to post, each with its own logo. Works with the arrow keys too. */
export function Places({ site, onPick }: { site: Site; onPick: (site: Site) => void }) {
  const [open, setOpen] = useState(false), box = useRef<HTMLDivElement>(null), list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (!open) return;
    (list.current!.children[ALL.indexOf(site)] as HTMLElement).focus({ preventScroll: true });
    const away = (e: PointerEvent) => { if (!box.current!.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away); return () => document.removeEventListener("pointerdown", away);
  }, [open, site]);
  const shut = () => { setOpen(false); box.current!.querySelector("button")!.focus({ preventScroll: true }); }, take = (id: Site) => { shut(); onPick(id); };
  const keys = (e: KeyboardEvent<HTMLUListElement>) => {
    const at = [...list.current!.children].indexOf(document.activeElement!), to = ({ ArrowDown: at + 2, ArrowUp: at - 2, ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: ALL.length - 1 } as Record<string, number>)[e.key];
    if (to !== undefined) { e.preventDefault(); (list.current!.children[to] as HTMLElement | undefined)?.focus(); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); take(ALL[at]); }
    else if (e.key === "Escape") { e.preventDefault(); shut(); }
    else if (e.key === "Tab") setOpen(false);
  };
  return (
    <div ref={box} className="h2-places">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={`Caption for ${SITES[site].name}. Choose another place`} onClick={() => setOpen(!open)}><One id={site} /><svg viewBox="0 0 16 16" aria-hidden><path d="m3.5 6 4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>
      <ul ref={list} hidden={!open} role="listbox" aria-label="Where to post" onKeyDown={keys}>{ALL.map((id) => <li key={id} role="option" aria-selected={site === id} tabIndex={-1} onClick={() => take(id)}><One id={id} /></li>)}</ul>
    </div>
  );
}

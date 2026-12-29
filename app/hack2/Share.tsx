"use client";
import { useEffect, useRef, useState } from "react";

/* eslint-disable @next/next/no-img-element */
const TEXT = "I'm building at New Year's Hack 2027, a free online buildathon by Studio1. Want to join too?";
const ICONS = {
  WhatsApp: "M12.04 2a9.9 9.9 0 0 0-8.5 15L2 22l5.13-1.5A9.93 9.93 0 1 0 12.04 2Zm0 1.67a8.25 8.25 0 1 1-4.2 15.35l-.3-.18-3.04.9.9-2.96-.2-.31A8.25 8.25 0 0 1 12.05 3.67ZM8.5 7.33c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.6c.13.17 1.75 2.8 4.32 3.82 2.14.84 2.58.67 3.04.63.47-.04 1.5-.61 1.72-1.2.21-.6.21-1.1.15-1.21-.07-.1-.24-.17-.49-.3-.25-.12-1.5-.74-1.73-.82-.24-.09-.4-.13-.57.12-.17.25-.65.82-.8 1-.15.16-.3.18-.55.06-.25-.13-1.07-.4-2.03-1.26a7.63 7.63 0 0 1-1.4-1.75c-.15-.25-.02-.39.1-.51.12-.12.26-.3.39-.45.12-.15.16-.25.25-.42.08-.17.04-.32-.02-.44-.07-.13-.56-1.37-.78-1.87-.2-.49-.41-.42-.57-.43l-.5-.01Z",
  LinkedIn: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z",
  X: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
};

/** "Tell a friend": a small window with the page's preview, its link to copy, and WhatsApp, LinkedIn and X with the words already written. */
export function Share({ url, image }: { url: string; image: string }) {
  const box = useRef<HTMLDialogElement>(null);
  const [note, setNote] = useState("");
  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(""), 2200);
    return () => clearTimeout(t);
  }, [note]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setNote("Copied"); } catch { setNote("Select the link to copy it"); }
  };
  const said = encodeURIComponent(TEXT), link = encodeURIComponent(url);
  const to = {
    WhatsApp: `https://wa.me/?text=${said}%0A${link}`,
    LinkedIn: `https://www.linkedin.com/feed/?shareActive=true&text=${said}%0A%0A${link}`,
    X: `https://x.com/intent/post?text=${said}&url=${link}`,
  };
  return (
    <>
      <button type="button" className="h2-join h2-tell" aria-haspopup="dialog" onClick={() => box.current?.showModal()}>Tell a friend<svg viewBox="0 0 16 16" aria-hidden><path d="M8 10V2.5M5 5.2l3-3 3 3M3 8.5v4.6h10V8.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>
      <dialog ref={box} className="h2-share" aria-labelledby="h2-share-name" onClose={() => setNote("")} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div>
          <header><strong id="h2-share-name">tell a friend</strong><button type="button" aria-label="Close" onClick={() => box.current?.close()}><svg viewBox="0 0 16 16" aria-hidden><path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></button></header>
          <p>It’s a solo hackathon, so everyone builds their own project. Send this to someone who’d like to join too.</p>
          <img src={image} alt="New Year’s Hack 2027 by Studio1" width={1200} height={630} loading="lazy" />
          <div className="h2-copy"><input readOnly value={url.replace("https://", "")} aria-label="Link to this page" onFocus={(e) => e.currentTarget.select()} /><button type="button" onClick={copy}>{note === "Copied" ? note : "Copy link"}</button></div>
          <ul>{(Object.keys(ICONS) as (keyof typeof ICONS)[]).map((n) => <li key={n}><a href={to[n]} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d={ICONS[n]} /></svg>{n}</a></li>)}</ul>
          <span className="h2-said" role="status">{note}</span>
        </div>
      </dialog>
    </>
  );
}

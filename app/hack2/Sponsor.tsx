"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const HOME = "https://forms.studio1hq.com", FORM = "FqFENfNW1Og";

/** The way in for sponsors: a window of our own around the form, which One Forms keeps. The form is fetched as soon as the button comes near the screen, so it is there the moment the window opens.
 *  It tells its height, and when Escape was pressed in it, by message. Without scripts the link opens the form's own page. */
export function Sponsor() {
  const link = useRef<HTMLAnchorElement>(null), box = useRef<HTMLDialogElement>(null), frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState("");
  const [tall, setTall] = useState(0);
  const [ready, setReady] = useState(false);
  // the form counts where its visitors come from, as it does for its own link
  const load = () => {
    const here = new URLSearchParams(location.search), pass = new URLSearchParams();
    for (const tag of ["ref", "utm_source", "utm_medium", "utm_campaign"]) if (here.get(tag)) pass.set(tag, here.get(tag)!);
    setSrc((now) => now || `${HOME}/embed/${FORM}${pass.size ? `?${pass}` : ""}`);
  };
  useEffect(() => {
    const near = new IntersectionObserver((all) => { if (all.some((e) => e.isIntersecting)) { near.disconnect(); load(); } }, { rootMargin: "0px 0px 300px 0px" });
    near.observe(link.current!);
    const hear = (e: MessageEvent) => {
      if (e.origin !== HOME || e.source !== frame.current?.contentWindow || e.data?.source !== "one-forms") return;
      if (e.data.type === "height" && e.data.height > 0) { setTall(Math.ceil(e.data.height)); setReady(true); }
      if (e.data.type === "close") box.current?.close();
    };
    addEventListener("message", hear);
    return () => { near.disconnect(); removeEventListener("message", hear); };
  }, []);
  const open = () => { load(); box.current?.showModal(); document.documentElement.style.overflow = "hidden"; };
  return (
    <>
      <a ref={link} className="h2-pill" href={`${HOME}/f/${FORM}`} target="_blank" rel="noreferrer" aria-haspopup="dialog" onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(); }}>Apply to sponsor</a>
      <dialog ref={box} className="h2-form" aria-label="Apply to sponsor" data-ready={ready || undefined} style={tall ? { "--tall": `${tall}px` } as CSSProperties : undefined} onClose={() => { document.documentElement.style.overflow = ""; }} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <button type="button" aria-label="Close" onClick={() => box.current?.close()}><svg viewBox="0 0 16 16" aria-hidden><path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></button>
        <div>
          <p role="status">{ready ? "" : "Opening the form"}</p>
          {src && <iframe ref={frame} src={src} title="Sponsor New Year’s Hack" scrolling="no" onLoad={() => setTimeout(() => setReady(true), 400)} />}
        </div>
      </dialog>
    </>
  );
}

"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const HOME = "https://forms.studio1hq.com";

/** A link that opens a form of One Forms on the same page, in a window of our own. The form is fetched when somebody points at the link or, with `early`, as soon as the link comes near the screen and the page itself is done, so it is there the moment the window opens.
 *  It tells its height, and when Escape was pressed in it, by message. Without scripts the link opens the form's own page. */
export function Form({ id, name, early = false, className, children }: { id: string; name: string; early?: boolean; className: string; children: ReactNode }) {
  const link = useRef<HTMLAnchorElement>(null), box = useRef<HTMLDialogElement>(null), frame = useRef<HTMLIFrameElement>(null);
  const [src, setSrc] = useState("");
  const [tall, setTall] = useState(0);
  const [ready, setReady] = useState(false);
  // the form counts where its visitors come from, as it does for its own link
  const load = () => {
    const here = new URLSearchParams(location.search), pass = new URLSearchParams();
    for (const tag of ["ref", "utm_source", "utm_medium", "utm_campaign"]) if (here.get(tag)) pass.set(tag, here.get(tag)!);
    setSrc((now) => now || `${HOME}/embed/${id}${pass.size ? `?${pass}` : ""}`);
  };
  useEffect(() => {
    const near = new IntersectionObserver((all) => { if (all.some((e) => e.isIntersecting)) { near.disconnect(); if (document.readyState === "complete") load(); else addEventListener("load", () => setTimeout(load, 800), { once: true }); } }, { rootMargin: "0px 0px 300px 0px" });
    if (early) near.observe(link.current!);
    const hear = (e: MessageEvent) => {
      if (e.origin !== HOME || e.source !== frame.current?.contentWindow || e.data?.source !== "one-forms") return;
      if (e.data.type === "height" && e.data.height > 0) { setTall(Math.ceil(e.data.height)); setReady(true); }
      if (e.data.type === "close") box.current?.close();
    };
    addEventListener("message", hear);
    return () => { near.disconnect(); removeEventListener("message", hear); };
  }, [early]); // eslint-disable-line react-hooks/exhaustive-deps -- load only reads the address, and a form never changes
  const open = () => { load(); box.current?.showModal(); document.documentElement.style.overflow = "hidden"; };
  return (
    <>
      <a ref={link} className={className} href={`${HOME}/f/${id}`} target="_blank" rel="noreferrer" aria-haspopup="dialog" onPointerEnter={load} onFocus={load} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); open(); }}>{children}</a>
      <dialog ref={box} className="h2-form" aria-label={name} data-ready={ready || undefined} style={tall ? { "--tall": `${tall}px` } as CSSProperties : undefined} onClose={() => { document.documentElement.style.overflow = ""; }} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <button type="button" aria-label="Close" onClick={() => box.current?.close()}><svg viewBox="0 0 16 16" aria-hidden><path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></button>
        <div>
          <p role="status">{ready ? "" : "Opening the form"}</p>
          {src && <iframe ref={frame} src={src} title={name} scrolling="no" onLoad={() => setTimeout(() => setReady(true), 400)} />}
        </div>
      </dialog>
    </>
  );
}

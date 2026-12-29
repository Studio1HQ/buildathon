"use client";
import { useEffect, useRef } from "react";

/* eslint-disable @next/next/no-img-element */
/** A pale blue panel with a silver object turning in it (scripts/hack2-steps.py). The still picture is there first, and stays with reduced motion, without scripts and where the film can't play.
 *  The film lies on top of it. It is fetched when the panel comes near the screen, and runs only while the panel can be seen. */
export function Film({ of }: { of: string }) {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = film.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true; // React leaves the attribute out of the page, and a film with sound may not start on its own
    const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { rootMargin: "160px" });
    eye.observe(v);
    return () => eye.disconnect();
  }, []);
  return <span className="h2-film"><img src={`/hack2/steps/${of}.webp`} alt="" width={576} height={768} loading="lazy" /><video ref={film} src={`/hack2/steps/${of}.mp4`} width={576} height={768} muted loop playsInline preload="none" aria-hidden tabIndex={-1} /></span>;
}

"use client";

import { useEffect, useRef, useState } from "react";

/** Words that come into focus one after another, the first time they are on screen. Plain text without scripts or with reduced motion. */
export const Blur = ({ children }: { children: string }) => {
  const at = useRef<HTMLSpanElement>(null);
  const [wait, setWait] = useState(false);
  useEffect(() => {
    const el = at.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight) return;
    setWait(true);
    const eye = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setWait(false); eye.disconnect(); } }, { rootMargin: "99999px 0px -12% 0px" });
    eye.observe(el);
    return () => eye.disconnect();
  }, []);
  return <span ref={at} className="h2-blur" data-wait={wait || undefined}>{children.split(" ").map((w, i, all) => <span key={i} style={{ transitionDelay: wait ? "0s" : `${i * 90}ms` }}>{i < all.length - 1 ? `${w} ` : w}</span>)}</span>;
};

type Photo = [name: string, alt: string];

/** Frames of photos side by side. Every few seconds each frame fades to its next photo, left to right.
 *  A turn waits until its photos are ready, and until nobody is pointing at them. Nothing moves off screen or with reduced motion. */
export const Slides = ({ frames }: { frames: Photo[][] }) => {
  const at = useRef<HTMLUListElement>(null);
  const [[on, was], setTurn] = useState([0, -1]);
  const count = frames[0].length;
  useEffect(() => {
    const el = at.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false, gone = false;
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.15 });
    eye.observe(el);
    const next = (on + 1) % count;
    const step = async () => {
      if (gone) return;
      if (seen && !document.hidden && !el.matches(":hover")) {
        const photos = [...el.querySelectorAll<HTMLImageElement>(`img:nth-child(${next + 1})`)];
        const ready = await Promise.all(photos.map((i) => { i.loading = "eager"; return i.decode().then(() => true, () => false); }));
        if (gone) return;
        if (ready.every(Boolean)) return setTurn([next, on]);
      }
      timer = setTimeout(step, 400);
    };
    let timer = setTimeout(step, 5000);
    return () => { gone = true; clearTimeout(timer); eye.disconnect(); };
  }, [on, count]);
  return (
    <ul ref={at}>
      {frames.map((photos, i) => (
        <li key={i}>{photos.map(([name, alt], n) => <img key={name} className={n === on ? "is-on" : n === was ? "is-was" : undefined} aria-hidden={n !== on || undefined} src={`/hack2/last/${name}.webp`} alt={alt} width={1000} height={1250} loading="lazy" decoding="async" />)}</li>
      ))}
    </ul>
  );
};

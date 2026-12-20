"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Link = { label: string; href: string };

export function Nav({ links, cta }: { links: Link[]; cta: Link }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`} aria-label="Sections">
      <div className="nav-pill">
        {links.map((l) => (
          <Link key={l.label} href={l.href}>
            {l.label}
          </Link>
        ))}
        <a
          href={cta.href}
          className="nav-cta when-open"
          {...(cta.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {cta.label}
        </a>
        <span className="nav-cta nav-cta-closed when-closed" aria-disabled="true">
          Closed
        </span>
      </div>
      <Link href="/badge" className="nav-id" aria-label="Get your Buildathon badge" data-tip="Get your badge">
        {/* Lucide "id-card" (ISC licence) */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M13 19a4 4 0 0 0-8 0" />
          <path d="M16 10h2" />
          <path d="M16 14h2" />
          <circle cx="9" cy="12" r="3" />
          <rect x="2" y="5" width="20" height="14" rx="2" />
        </svg>
      </Link>
    </nav>
  );
}

type Day = { day: string; date: string; title: string; sessions: { time: string; title: string; where: string }[] };

export function Agenda({ days }: { days: Day[] }) {
  const [active, setActive] = useState(0);
  const d = days[active];
  return (
    <div className="agenda">
      <div className="seg" role="tablist">
        {days.map((x, i) => (
          <button
            key={x.day}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={i === active ? "active" : ""}
            onClick={() => setActive(i)}
          >
            {x.title}
          </button>
        ))}
      </div>
      <p className="agenda-date">{d.date}</p>
      <ul className="agenda-list" key={active}>
        {d.sessions.map((s) => (
          <li key={s.time + s.title}>
            <span className="agenda-time">{s.time}</span>
            <span className="agenda-title">{s.title}</span>
            <span className="agenda-where">{s.where}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((f, i) => (
        <div key={f.q} className={`faq-item${open === i ? " open" : ""}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span>
            <span className="faq-plus" aria-hidden />
          </button>
          <div className="faq-a">
            <p>{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Scroll effects:
 *  - .reveal sections fade and rise in as they enter the viewport
 *  - children of .stagger rise in one after another
 *  - [data-parallax] objects drift at their own speed while scrolling
 */
export function Reveal() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll<HTMLElement>(".stagger").forEach((g) =>
      Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i))),
    );

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll(".reveal, .stagger").forEach((el) => io.observe(el));

    // Phones and touch screens: no scroll-linked movement. Art stays where the
    // layout puts it, so it can never drift over text while scrolling.
    const still = window.matchMedia("(max-width: 820px), (hover: none)").matches;
    if (reduce || still) return () => io.disconnect();

    // Parallax: each object starts at its CSS position (offset 0) and only
    // drifts once its section is scrolled into view, so nothing shifts on
    // load (no objects pushed under the nav or cropped at the hero edge).
    let items: { el: HTMLElement; speed: number; from: number }[] = [];
    const measure = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      items = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")).map((el) => {
        const section = (el.closest("section") ?? el.parentElement) as HTMLElement;
        const top = section.getBoundingClientRect().top + y;
        return { el, speed: Math.abs(parseFloat(el.dataset.parallax || "0")), from: Math.max(0, top - vh) };
      });
    };
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      for (const { el, speed, from } of items) {
        const offset = Math.max(-60, -Math.max(0, y - from) * speed);
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      }
    };
    measure();
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onResize = () => {
      measure();
      onScroll();
    };
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

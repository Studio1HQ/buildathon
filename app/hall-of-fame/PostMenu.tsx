"use client";
import { useEffect, useRef, useState } from "react";

const draft = (studio: string) => `Here's what I'm building at Buildathon 2026 by ${studio}:\n\n\n\n#Buildathon2026`;

const PLACES = [
  {
    name: "X",
    href: `https://x.com/intent/post?text=${encodeURIComponent(draft("@Studio1HQ"))}`,
    icon: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z",
    color: "#0f1419",
  },
  {
    name: "LinkedIn",
    href: `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(draft("Studio1"))}`,
    icon: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
    color: "#0a66c2",
  },
];

/** "Post your build": a button that drops down to X and LinkedIn, each opening a ready-written draft. */
export function PostMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div ref={box} className="hf-share">
      <button ref={button} type="button" className="btn btn-violet btn-icon" aria-expanded={open} aria-controls="hf-places" onClick={() => setOpen((o) => !o)}>
        Post your build
        <svg className="hf-chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul id="hf-places" className="hf-places" hidden={!open}>
        {PLACES.map((p) => (
          <li key={p.name}>
            <a href={p.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill={p.color} aria-hidden>
                <path d={p.icon} />
              </svg>
              Post on {p.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

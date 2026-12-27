"use client";

import { useEffect, useState } from "react";
import { snap, tap, unlockAudio } from "@/lib/sound";

/**
 * Site-wide interaction layer:
 *  - every click on a link or button plays a short "brick snap" sound
 *    (synthesised with Web Audio, no audio files)
 *  - links whose real URL has not been set yet (placeholders in lib/content.ts)
 *    show a small "goes live soon" note instead of opening a dead page
 */
const PLACEHOLDER = /\/your-/;

export function ClickSound() {
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a, button");
      if (!el) return;
      // Elements with their own sound (the footer Shuffle) skip the click snap.
      // The New Year's Hack page (/hack2) has a crisper click of its own.
      if (!el.closest("[data-silent]")) (document.querySelector(".nyh.h2") ? tap : snap)();
      if (el instanceof HTMLAnchorElement && PLACEHOLDER.test(el.href)) {
        e.preventDefault();
        const what = el.href.includes("discord")
          ? "The Discord server"
          : el.href.includes("notion")
            ? "The rule book"
            : el.href.includes("partner")
              ? "The partner form"
              : "The registration form";
        setNote(`${what} goes live soon. Check back shortly.`);
        clearTimeout(timer);
        timer = window.setTimeout(() => setNote(null), 3200);
      }
    };
    // iOS only lets a page start audio inside a real gesture: unlock on the first one.
    const unlock = () => {
      unlockAudio();
      ["touchend", "pointerup", "keydown"].forEach((t) => document.removeEventListener(t, unlock, true));
    };
    ["touchend", "pointerup", "keydown"].forEach((t) => document.addEventListener(t, unlock, true));
    document.addEventListener("click", onClick, true);
    return () => {
      ["touchend", "pointerup", "keydown"].forEach((t) => document.removeEventListener(t, unlock, true));
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`soon${note ? " show" : ""}`} role="status" aria-live="polite">
      <span className="soon-brick" aria-hidden />
      {note}
    </div>
  );
}

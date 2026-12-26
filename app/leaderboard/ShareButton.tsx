"use client";
import { useRef, useState } from "react";

/** Icon-only share: the phone's own share sheet where there is one, otherwise the link is copied. */
export function ShareButton({ hash = "", what = "the final results", text }: { hash?: string; what?: string; text?: string }) {
  const [state, setState] = useState<"" | "copied" | "failed">("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const say = (s: "copied" | "failed") => {
    setState(s);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState(""), 2200);
  };

  const share = async () => {
    const url = `${location.origin}/leaderboard${hash && `#${hash}`}`;
    if (typeof navigator.share === "function" && matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: "Final results | Buildathon 2026 by Studio1", text, url });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return; // closed without sharing
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      say("copied");
    } catch {
      say("failed");
    }
  };

  return (
    <span className={`fr-share${hash ? " is-card" : ""}`}>
      <button type="button" onClick={share} aria-label={`Share ${what}`} title="Share">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {state === "copied" ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12.5v6A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-6" />}
        </svg>
      </button>
      <span role="status" className="fr-share-note">{state === "copied" ? "Link copied" : state === "failed" ? "Couldn’t copy the link" : ""}</span>
    </span>
  );
}

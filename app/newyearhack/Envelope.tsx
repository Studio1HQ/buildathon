"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Length of the opening in nyh.css; the sound (Kenney.nl recordings, CC0) is mixed to the same timeline. */
const OPENING_MS = 3500;

/** The sealed envelope. A click breaks the seal, the flap swings open, the card slides out as the envelope drops away,
 *  and the card settles full size. */
export function Envelope({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");
  const card = useRef<HTMLDivElement>(null);
  const sound = useRef<HTMLAudioElement>(null);

  const open = () => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && sound.current) {
      sound.current.volume = 0.7;
      sound.current.play().catch(() => {});
    }
    setPhase("opening");
  };

  useEffect(() => {
    if (phase !== "opening") return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setPhase("open"), calm ? 0 : OPENING_MS);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase === "open") card.current?.focus({ preventScroll: true });
  }, [phase]);

  return (
    <div className={`env env-${phase}`}>
      {/* without scripts the envelope cannot open, so show the card */}
      <noscript>
        <style>{`.env .env-shell, .env .env-hint { display: none !important; } .env .env-card { transform: none !important; clip-path: none !important; }`}</style>
      </noscript>
      <audio ref={sound} src="/newyearhack/open.mp3" preload="auto" />
      {phase !== "open" && (
        <button type="button" className="env-shell" onClick={open} disabled={phase === "opening"} aria-label="Open your invitation to New Year's Hack 2027">
          <span className="env-back" />
          <span className="env-front">
            <span className="env-fold env-l" />
            <span className="env-fold env-r" />
            <span className="env-fold env-b" />
          </span>
          <span className="env-flap">
            <span className="env-flap-in" />
            <span className="env-flap-out" />
            <img className="env-seal" src="/newyearhack/seal.webp" alt="" width={600} height={600} />
          </span>
        </button>
      )}
      <div className="env-card" ref={card} tabIndex={-1} inert={phase !== "open"}>
        {children}
      </div>
      {phase !== "open" && <p className="env-hint" aria-hidden>Open your invitation</p>}
    </div>
  );
}

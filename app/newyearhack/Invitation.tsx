"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** The envelope lands, then opens. OPENING_MS is the length of the opening in nyh.css; the sound (Kenney.nl recordings, CC0)
 *  is mixed to the same timeline. */
const ARRIVING_MS = 1000;
const OPENING_MS = 3500;
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** "Get invitation": the sealed envelope arrives over the mountain, its flap swings open, the card slides out and settles
 *  full size. Escape, the close button or a click beside the card puts it away. */
export function Invitation({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"away" | "closed" | "opening" | "open">("away");
  const button = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const sound = useRef<HTMLAudioElement>(null);
  const shown = phase !== "away";

  // the envelope is only drawn after the click, so have its pictures ready
  useEffect(() => {
    for (const f of ["paper", "seal", "stamp", "mountain"]) new Image().src = `/newyearhack/${f}.webp`;
  }, []);

  useEffect(() => {
    if (phase === "closed") {
      const t = setTimeout(() => {
        if (!calm() && sound.current) {
          sound.current.currentTime = 0;
          sound.current.volume = 0.7;
          sound.current.play().catch(() => {});
        }
        setPhase("opening");
      }, ARRIVING_MS);
      return () => clearTimeout(t);
    }
    if (phase === "opening") {
      const t = setTimeout(() => setPhase("open"), OPENING_MS);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const putAway = useCallback(() => {
    sound.current?.pause();
    setPhase("away");
    button.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!shown) return;
    close.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === "Escape" && putAway();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [shown, putAway]);

  return (
    <>
      <button ref={button} type="button" className="nyh-btn nyh-get" onClick={() => setPhase(calm() ? "open" : "closed")}>
        Get invitation
      </button>
      <audio ref={sound} src="/newyearhack/open.mp3" preload="auto" />
      {shown && (
        <div className="inv" role="dialog" aria-modal="true" aria-label="Your invitation to New Year's Hack 2027">
          <div className={`env env-${phase}`} onClick={(e) => e.target === e.currentTarget && putAway()}>
            {phase !== "open" && (
              <div className="env-shell" aria-hidden>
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
              </div>
            )}
            <div className="env-card" inert={phase !== "open"}>{children}</div>
          </div>
          <button ref={close} type="button" className="inv-close" onClick={putAway} aria-label="Close invitation">
            <svg viewBox="0 0 20 20" aria-hidden><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.8" /></svg>
          </button>
        </div>
      )}
    </>
  );
}

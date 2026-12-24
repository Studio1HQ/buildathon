"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { NyhPostcard } from "./Postcard";
import { ShareCard, nameSize } from "./ShareCard";

/** The envelope lands, then opens. OPENING_MS is the length of the opening in nyh.css; the sound (Kenney.nl recordings, CC0)
 *  is mixed to the same timeline. */
const ARRIVING_MS = 1000;
const OPENING_MS = 3500;
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** "Get invitation": the page goes dark and blurred, the guest writes their name, then the sealed envelope arrives, its flap
 *  swings open, and the card, made out to them, slides out and settles with the share panel beside it. The name stays in
 *  the browser. Escape, the close button or a click beside the card puts it away. */
export function Invitation({ register }: { register: string }) {
  const [phase, setPhase] = useState<"away" | "name" | "closed" | "opening" | "open">("away");
  const [name, setName] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const sound = useRef<HTMLAudioElement>(null);
  const shown = phase !== "away";

  // the envelope is only drawn after the click, so have its pictures ready
  useEffect(() => {
    for (const f of ["paper.webp", "seal.webp", "stamp.webp", "art.webp"]) new Image().src = `/newyearhack/${f}`;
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

  const send = (e: FormEvent) => {
    e.preventDefault();
    const n = name.trim().replace(/\s+/g, " ");
    setName(n);
    if (n) setPhase(calm() ? "open" : "closed");
    else field.current?.focus();
  };

  const asking = phase === "name";
  useEffect(() => {
    if (shown) (asking ? field : dialog).current?.focus({ preventScroll: true });
  }, [shown, asking]);

  useEffect(() => {
    if (!shown) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && putAway();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [shown, putAway]);

  return (
    <>
      <button ref={button} type="button" className="nyh-btn nyh-get" onClick={() => setPhase("name")}>
        <svg viewBox="0 0 24 24" aria-hidden><path fill="#e5484d" d="M2.5 5h19A1.5 1.5 0 0 1 23 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-19A1.5 1.5 0 0 1 1 17.5v-11A1.5 1.5 0 0 1 2.5 5Z" /><path fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m4.5 8.5 7.5 5.5 7.5-5.5" /></svg>
        Get invitation
      </button>
      <audio ref={sound} src="/newyearhack/open.mp3" preload="auto" />
      {shown && (
        <div ref={dialog} tabIndex={-1} className="inv" role="dialog" aria-modal="true" aria-label="Your invitation to New Year's Hack 2027">
          {asking ? (
            <div className="ask" onClick={(e) => e.target === e.currentTarget && putAway()}>
              <form onSubmit={send}>
                <span className="ask-logo" role="img" aria-label="Studio1" />
                <h2>Who is this invitation for?</h2>
                <label htmlFor="ask-name">Your name</label>
                <input ref={field} id="ask-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={36} required autoComplete="name" enterKeyHint="go" placeholder="Write your name" />
                <button type="submit">Open invitation</button>
              </form>
            </div>
          ) : (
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
            <div className="env-card" inert={phase !== "open"}><NyhPostcard register={register} to={name} toSize={nameSize(name)} /></div>
          </div>
          )}
          {phase === "open" && <ShareCard name={name} />}
          <button type="button" className="inv-close" onClick={putAway} aria-label="Close invitation">
            <svg viewBox="0 0 20 20" aria-hidden><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.8" /></svg>
          </button>
        </div>
      )}
    </>
  );
}

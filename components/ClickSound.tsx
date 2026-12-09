"use client";

import { useEffect, useState } from "react";

/**
 * Site-wide interaction layer:
 *  - every click on a link or button plays a short "brick snap" sound
 *    (synthesised with Web Audio, no audio files)
 *  - links whose real URL has not been set yet (placeholders in lib/content.ts)
 *    show a small "goes live soon" note instead of opening a dead page
 */
let audio: AudioContext | null = null;

function snap() {
  try {
    audio ??= new AudioContext();
    const ctx = audio;
    const t = ctx.currentTime;
    const out = ctx.createGain();
    out.gain.value = 0.22;
    out.connect(ctx.destination);

    // two quick plastic "clicks", like a brick pressed onto studs
    [0, 0.045].forEach((dt, i) => {
      const len = Math.floor(ctx.sampleRate * 0.03);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let n = 0; n < len; n++) data[n] = (Math.random() * 2 - 1) * Math.pow(1 - n / len, 6);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = i ? 2600 : 1800;
      bp.Q.value = 4;
      const g = ctx.createGain();
      g.gain.value = i ? 0.6 : 1;
      src.connect(bp).connect(g).connect(out);
      src.start(t + dt);
    });

    // a short low knock for body
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(90, t + 0.07);
    og.gain.setValueAtTime(0.5, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(og).connect(out);
    osc.start(t);
    osc.stop(t + 0.09);
  } catch {
    /* sound is optional */
  }
}

const PLACEHOLDER = /\/your-/;

export function ClickSound() {
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a, button");
      if (!el) return;
      snap();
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
    document.addEventListener("click", onClick, true);
    return () => {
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

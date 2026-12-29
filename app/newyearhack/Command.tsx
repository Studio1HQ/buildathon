"use client";
import { useRef, useState } from "react";

/** A command on a line of its own, with a button that copies it. Where a browser doesn't allow that, the button selects the command instead. */
export function Command({ children: line }: { children: string }) {
  const text = useRef<HTMLElement>(null);
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(line);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      if (text.current) getSelection()?.selectAllChildren(text.current);
    }
  };
  return (
    <span className="nb-run">
      <code ref={text}>{line}</code>
      <button type="button" onClick={copy} aria-label={done ? "Copied" : "Copy this command"} title={done ? "Copied" : "Copy"}>
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {done ? <path d="M4.5 10.5l3.6 3.6 7.4-8" /> : <><rect x="7" y="7" width="9" height="9" rx="2" /><path d="M13 7V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1" /></>}
        </svg>
      </button>
    </span>
  );
}

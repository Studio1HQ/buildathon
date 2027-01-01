"use client";
import { useState } from "react";

/** Copies the whole track as Markdown, or the message of the brand kit. Where a browser doesn't allow that, the text is saved as a file instead. */
export function CopyGuide({ name, message = false, children: text }: { name: string; message?: boolean; children: string }) {
  const [done, setDone] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone("Copied");
    } catch {
      const file = document.createElement("a");
      file.href = URL.createObjectURL(new Blob([text], { type: message ? "text/plain" : "text/markdown" }));
      file.download = `${name}.${message ? "txt" : "md"}`;
      file.click();
      setTimeout(() => URL.revokeObjectURL(file.href), 1000);
      setDone("Saved");
    }
    setTimeout(() => setDone(""), 1800);
  };
  return (
    <button type="button" className="h2-pill" onClick={copy} title={message ? "Copy the message" : "Copy the full guide as Markdown"}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {done ? <path d="M4.5 10.5l3.6 3.6 7.4-8" /> : message ? <><rect x="7" y="7" width="9" height="9" rx="2" /><path d="M13 7V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h1" /></> : <path d="M3.5 4.5h13a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM5 12.4V7.6l2.3 2.6 2.3-2.6v4.8M14 7.6v4.6M12.2 10.6l1.8 1.8 1.8-1.8" />}
      </svg>
      <span aria-live="polite">{done || (message ? "Copy the message" : "Copy as MD")}</span>
    </button>
  );
}

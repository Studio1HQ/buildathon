"use client";
import { useState } from "react";

/** Copies the whole track as Markdown. Where a browser doesn't allow that, the text is saved as a file instead. */
export function CopyGuide({ name, children: text }: { name: string; children: string }) {
  const [done, setDone] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone("Copied");
    } catch {
      const file = document.createElement("a");
      file.href = URL.createObjectURL(new Blob([text], { type: "text/markdown" }));
      file.download = `${name}.md`;
      file.click();
      setTimeout(() => URL.revokeObjectURL(file.href), 1000);
      setDone("Saved");
    }
    setTimeout(() => setDone(""), 1800);
  };
  return (
    <button type="button" className="h2-pill" onClick={copy} title="Copy the full guide as Markdown">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {done ? <path d="M4.5 10.5l3.6 3.6 7.4-8" /> : <path d="M3.5 4.5h13a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM5 12.4V7.6l2.3 2.6 2.3-2.6v4.8M14 7.6v4.6M12.2 10.6l1.8 1.8 1.8-1.8" />}
      </svg>
      <span aria-live="polite">{done || "Copy as MD"}</span>
    </button>
  );
}

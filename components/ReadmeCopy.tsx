"use client";

import { useState } from "react";
import { README_MD } from "@/lib/readmeTemplate";

/** Copy or download the Buildathon README template. */
export function ReadmeCopy({ className = "ps-kit-btn", label = "Copy README.md", download }: { className?: string; label?: string; download?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(README_MD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  const save = () => {
    const url = URL.createObjectURL(new Blob([README_MD], { type: "text/markdown" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <>
      <button type="button" className={className} onClick={copy} data-copied={copied || undefined}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {copied ? (
            <path d="M20 6 9 17l-5-5" />
          ) : (
            <>
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </>
          )}
        </svg>
        {copied ? "Copied" : label}
      </button>
      {download && (
        <button type="button" className={download} onClick={save}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 4v11" />
            <path d="m7 10 5 5 5-5" />
            <path d="M5 20h14" />
          </svg>
          Download README.md
        </button>
      )}
    </>
  );
}

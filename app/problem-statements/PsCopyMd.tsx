"use client";

import { useState } from "react";
import { problemStatementsMd, statementMd } from "@/lib/problemStatements";

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

function useCopy(text: () => string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text());
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  return { copied, copy };
}

/** Hero split button, right half: every problem statement plus the full Geniffy guide. */
export function PsCopyMd() {
  const { copied, copy } = useCopy(problemStatementsMd);
  return (
    <button type="button" className="ps-split-copy" onClick={copy} aria-label="Copy all problem statements and the Geniffy guide as Markdown" data-copied={copied || undefined}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span>{copied ? "Copied" : "Copy MD"}</span>
    </button>
  );
}

/** A card's button: one problem statement, ready to paste into a coding agent. */
export function PsCopyOne({ n, code, inline }: { n: number; code: string; inline?: boolean }) {
  const { copied, copy } = useCopy(() => statementMd(n));
  return (
    <button type="button" className={inline ? "ps-copy ps-copy-inline" : "ps-copy"} onClick={copy} aria-label={`Copy ${code} as Markdown`} data-copied={copied || undefined}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span>{copied ? "Copied" : "Copy as MD"}</span>
    </button>
  );
}

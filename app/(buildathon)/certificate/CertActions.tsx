"use client";

import { useState } from "react";
import { KIND_LABEL, type CertKind } from "@/lib/certificates";

/** Download as PDF (the browser's print to PDF, sized to A4 landscape), copy the link, add to LinkedIn. */
export function CertActions({ id, kind, url }: { id: string; kind: CertKind; url: string }) {
  const [copied, setCopied] = useState(false);
  const linkedin =
    "https://www.linkedin.com/profile/add?" +
    new URLSearchParams({
      startTask: "CERTIFICATION_NAME",
      name: `Buildathon 2026: ${KIND_LABEL[kind]}`,
      organizationName: "Studio1",
      issueYear: "2026",
      issueMonth: "12",
      certUrl: url,
      certId: id,
    }).toString();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the link is still on screen in the address bar */
    }
  };

  return (
    <div className="cv-actions">
      <button type="button" className="btn btn-dark btn-icon" onClick={() => window.print()}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
        </svg>
        Download PDF
      </button>
      <a className="btn btn-blue btn-icon" href={linkedin} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
        </svg>
        Add to LinkedIn
      </a>
      <button type="button" className="btn btn-icon cv-copy" onClick={copy}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1" />
          <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" />
        </svg>
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}

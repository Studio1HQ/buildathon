"use client";

import { useState } from "react";
import { SETUP_MD } from "@/lib/setupMd";

export function SetupPrompt() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SETUP_MD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([SETUP_MD], { type: "text/markdown" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "SETUP.md";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="rb-setup">
      <div className="rb-setup-text">
        <b>Setup prompt</b>
        <span>Paste it into your coding agent and it sets up Geniffy for the buildathon.</span>
      </div>
      <div className="rb-setup-actions">
        <button type="button" className="btn btn-blue" onClick={copy}>
          {copied ? "Copied" : "Copy setup.md"}
        </button>
        <button type="button" className="btn btn-soft" onClick={download}>
          Download
        </button>
      </div>
    </div>
  );
}

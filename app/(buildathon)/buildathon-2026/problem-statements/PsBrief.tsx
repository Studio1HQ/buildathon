"use client";

import { useRef, type ReactNode } from "react";
import { PsCopyOne } from "./PsCopyMd";

/** "View full brief": opens the brief in a dialog with a pinned bar (code, Copy as MD, close). */
export function PsBrief({ n, code, label, tone, dark, meta, children }: { n: number; code: string; label: string; tone?: string; dark?: boolean; meta: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className="ps-more" onClick={() => ref.current?.showModal()}>
        View full brief
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
      <dialog
        ref={ref}
        className={dark ? "ps-dialog ps-card-open" : "ps-dialog"}
        data-tone={tone}
        aria-label={label}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="ps-dialog-bar">
          {meta}
          <div className="ps-dialog-actions">
            <PsCopyOne n={n} code={code} inline />
            <button type="button" className="ps-dialog-close" onClick={() => ref.current?.close()} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
        <div className="ps-dialog-scroll">{children}</div>
      </dialog>
    </>
  );
}

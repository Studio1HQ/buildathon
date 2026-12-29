"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * "Submit your project": opens a short checklist first, then sends the team to the submission form.
 * Native <dialog>: centred, Esc and backdrop click close it, focus stays inside while open.
 */
export function SubmitDialog({
  submitUrl,
  registerUrl,
  deadline,
  className,
  children,
}: {
  submitUrl: string;
  registerUrl: string;
  deadline: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // Page behind the dialog does not scroll while it is open.
  useEffect(() => {
    const root = document.documentElement;
    if (open) root.classList.add("sd-lock");
    else root.classList.remove("sd-lock");
    return () => root.classList.remove("sd-lock");
  }, [open]);

  const show = () => {
    ref.current?.showModal();
    setOpen(true);
  };
  const close = () => ref.current?.close();

  return (
    <>
      <button type="button" className={className} onClick={show}>
        {children}
      </button>
      <dialog
        ref={ref}
        className="sd"
        aria-labelledby="sd-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        <div className="sd-inner">
          <button type="button" className="sd-close" onClick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          <p className="sd-kicker">Submission guidelines</p>
          <h2 id="sd-title" className="sd-title">Before you submit</h2>
          <p className="sd-lead">Confirm these four points so your project can be evaluated.</p>

          <ol className="sd-list">
            <li>
              <span className="sd-num" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              </span>
              <span className="sd-text">
                <b>Your team is registered</b>
                <span>
                  Not registered yet?{" "}
                  <a href={registerUrl} target="_blank" rel="noopener noreferrer">
                    Register here
                  </a>
                </span>
              </span>
            </li>
            <li>
              <span className="sd-num" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              </span>
              <span className="sd-text">
                <b>Built for a problem statement</b>
                <span>
                  <a href="/buildathon-2026/problem-statements">View problem statements</a>
                </span>
              </span>
            </li>
            <li>
              <span className="sd-num" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              </span>
              <span className="sd-text">
                <b>Geniffy is used in your project</b>
                <span>As part of how the product works</span>
              </span>
            </li>
            <li>
              <span className="sd-num" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              </span>
              <span className="sd-text">
                <b>Submitted by {deadline}</b>
                <span>Late entries are not accepted</span>
              </span>
            </li>
          </ol>

          <div className="sd-caution" role="note">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 3 2 20h20L12 3Z" />
              <path d="M12 10v4M12 17h.01" />
            </svg>
            <p>
              Unregistered teams <b>will not be evaluated</b> or be <b>eligible for prizes and giveaways</b>.
            </p>
          </div>

          <div className="sd-actions">
            <button type="button" className="btn btn-soft" onClick={close}>
              Cancel
            </button>
            <a href={submitUrl} target="_blank" rel="noopener noreferrer" className="btn btn-green sd-go" onClick={close}>
              <span>
                Proceed<span className="sd-go-long"> to submission</span>
              </span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

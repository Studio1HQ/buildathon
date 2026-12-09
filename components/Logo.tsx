/* eslint-disable @next/next/no-img-element */
import { site } from "@/lib/content";

const studioUrl = site.studioUrl;
import type { CSSProperties } from "react";

/** A letter in the pixel face, exactly as the "Weekly" wordmark on the Discord site. */
export function Px({ children }: { children: string }) {
  return <span className="px-letter">{children}</span>;
}

// "Buildathon": the l and h are set in the pixel face.
const LETTERS: [string, boolean][] = [
  ["B", false], ["u", false], ["i", false], ["l", true], ["d", false],
  ["a", false], ["t", false], ["h", true], ["o", false], ["n", false],
];

/**
 * "Buildathon" with pixel letters, and "by Studio1" beneath, centred.
 * The hero version animates in on load: letters rise one after another,
 * the pixel letters flicker in like pixels settling, then "by Studio1" follows.
 */
export function Wordmark({ size = "hero", date }: { size?: "hero" | "small" | "giant" | "footer"; date?: string }) {
  return (
    <span className={`wordmark wordmark-${size}`}>
      <span className="wm-word" aria-label="Buildathon">
        {LETTERS.map(([ch, px], i) => (
          <span
            key={i}
            aria-hidden
            className={`wm-ch${px ? " px-letter" : ""}`}
            style={{ "--n": i } as CSSProperties}
          >
            {ch}
          </span>
        ))}
      </span>
      {size !== "giant" && (
        <span className="wm-meta">
          <a className="wm-by" href={studioUrl} target="_blank" rel="noopener noreferrer" aria-label="Studio1 website">
            <span className="wm-by-label">by</span>
            <img src="/studio1-logo.svg" alt="Studio1" width={669} height={160} />
          </a>
          {date && (
            <>
              <span className="wm-rule" aria-hidden />
              <span className="wm-date">
                {/* Lucide "calendar-days" (ISC licence), unmodified */}
                <svg className="wm-cal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M8 2v3" />
                  <path d="M16 2v3" />
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18" />
                  <path d="M8 13h.01" />
                  <path d="M12 13h.01" />
                  <path d="M16 13h.01" />
                  <path d="M8 17h.01" />
                  <path d="M12 17h.01" />
                  <path d="M16 17h.01" />
                </svg>
                {date}
              </span>
            </>
          )}
        </span>
      )}
    </span>
  );
}

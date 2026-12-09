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
                <svg className="wm-cal" viewBox="0 0 24 24" aria-hidden>
                  <rect x="2.5" y="4" width="19" height="17.5" rx="4" fill="#fff" stroke="#0f0f0f" strokeOpacity=".18" strokeWidth="1.2" />
                  <path d="M2.5 8a4 4 0 0 1 4-4h11a4 4 0 0 1 4 4v1.6h-19Z" fill="#f97316" />
                  <rect x="6.6" y="2" width="2.3" height="4.6" rx="1.15" fill="#0f0f0f" />
                  <rect x="15.1" y="2" width="2.3" height="4.6" rx="1.15" fill="#0f0f0f" />
                  <rect x="6.5" y="12.4" width="3.4" height="3.4" rx=".9" fill="#f97316" />
                  <rect x="10.8" y="12.4" width="3.4" height="3.4" rx=".9" fill="#0f0f0f" fillOpacity=".14" />
                  <rect x="15.1" y="12.4" width="3.4" height="3.4" rx=".9" fill="#0f0f0f" fillOpacity=".14" />
                  <rect x="6.5" y="16.6" width="3.4" height="3.4" rx=".9" fill="#0f0f0f" fillOpacity=".14" />
                  <rect x="10.8" y="16.6" width="3.4" height="3.4" rx=".9" fill="#0f0f0f" fillOpacity=".14" />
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

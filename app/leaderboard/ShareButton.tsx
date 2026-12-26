"use client";
import { useEffect, useRef, useState } from "react";

const X_ICON = "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z";
const IN_ICON = "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z";

/** Opens LinkedIn's or X's own post box in a small window; if the browser blocks it, the link opens in a tab as usual. */
const popup = (e: React.MouseEvent<HTMLAnchorElement>) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  const w = window.open(e.currentTarget.href, "buildathon-share", "popup,width=640,height=720");
  if (!w) return;
  w.opener = null;
  e.preventDefault();
};

/**
 * Icon-only share button on a winner's card. It opens a small dialog with that winner's image and ready-written
 * LinkedIn and X posts. The link in the post is the winner's own page, whose preview is the same image.
 */
export function ShareButton({ slug, what, text, url }: { slug: string; what: string; text: string; url: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const image = `/winners/share/${slug}.png`;

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(""), 2200);
    return () => clearTimeout(t);
  }, [note]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setNote("Link copied");
    } catch {
      setNote("Couldn’t copy the link");
    }
  };

  const linkedin = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(`${text}\n\n${url}\n\n#Buildathon2026`)}`;
  const x = `https://x.com/intent/post?text=${encodeURIComponent(`${text.replace("by Studio1", "by @Studio1HQ")}\n\n#Buildathon2026\n`)}&url=${encodeURIComponent(url)}`;

  return (
    <span className="fr-share is-card">
      <button type="button" onClick={() => setOpen(true)} aria-label={`Share ${what}`} aria-haspopup="dialog" title="Share">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12.5v6A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-6" />
        </svg>
      </button>
      {open && (
        <dialog ref={dialog} className="fr-dialog" aria-label={`Share ${what}`} onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
          <div className="fr-dialog-in">
            <div className="fr-dialog-top">
              <h2>Share this win</h2>
              <button type="button" className="fr-dialog-x" onClick={() => dialog.current?.close()} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="fr-dialog-img" src={image} alt={text} width={1200} height={630} />
            <div className="fr-dialog-go">
              <a href={linkedin} target="_blank" rel="noreferrer" onClick={popup} className="is-in">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={IN_ICON} /></svg>
                Post on LinkedIn
              </a>
              <a href={x} target="_blank" rel="noreferrer" onClick={popup} className="is-x">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={X_ICON} /></svg>
                Post on X
              </a>
            </div>
            <div className="fr-dialog-more">
              <a href={image} download={`buildathon-2026-${slug}.png`}>Save image</a>
              <button type="button" onClick={copy}>Copy link</button>
              <span role="status">{note}</span>
            </div>
          </div>
        </dialog>
      )}
    </span>
  );
}

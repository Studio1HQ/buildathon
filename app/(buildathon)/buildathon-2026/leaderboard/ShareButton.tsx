"use client";
import { useEffect, useRef, useState } from "react";

const X_ICON = "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z";
const IN_ICON = "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z";

type Net = "linkedin" | "x";

/** Puts the picture on the clipboard, so it can be pasted into the post as a real image. */
const copyImage = async (src: string) => {
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": fetch(src).then((r) => r.blob()) })]);
    return true;
  } catch {
    return false;
  }
};

/**
 * Glass share button on a winner's photo. It opens a small dialog with that winner's image and the post buttons.
 * LinkedIn and X can't be handed a picture through a link, so posting copies the winner's image for pasting, and
 * phones get the system share sheet with the image attached. The link in the post previews the same image.
 */
export function ShareButton({ slug, what, text, url }: { slug: string; what: string; text: string; url: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const image = `/winners/share/${slug}.png`;

  // Phones: get the picture ready for the share sheet as soon as the dialog opens.
  useEffect(() => {
    if (!open || !window.matchMedia("(pointer: coarse)").matches || !navigator.canShare) return;
    let on = true;
    fetch(image)
      .then((r) => r.blob())
      .then((b) => {
        const f = new File([b], `buildathon-2026-${slug}.png`, { type: "image/png" });
        if (on && navigator.canShare({ files: [f] })) setFile(f);
      })
      .catch(() => {});
    return () => {
      on = false;
    };
  }, [open, image, slug]);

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

  const links: Record<Net, string> = {
    linkedin: `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(`${text}\n\n${url}\n\n#Buildathon2026`)}`,
    x: `https://x.com/intent/post?text=${encodeURIComponent(`${text.replace("by Studio1", "by @Studio1HQ")}\n\n#Buildathon2026\n`)}&url=${encodeURIComponent(url)}`,
  };

  /** Copies the picture, then opens LinkedIn's or X's own post box in a small window. */
  const post = async (net: Net) => {
    setCopied(await copyImage(image));
    const w = window.open(links[net], "buildathon-share", "popup,width=640,height=720");
    if (w) w.opener = null;
    else setNote("Allow pop-ups to open the post");
  };

  const shareFile = () => file && navigator.share({ files: [file], text: `${text}\n\n${url}\n\n#Buildathon2026` }).catch(() => {});

  return (
    <span className="fr-share is-card">
      <button type="button" onClick={() => setOpen(true)} aria-label={`Share ${what}`} aria-haspopup="dialog" title="Share">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M5 12.5v6A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-6" />
        </svg>
      </button>
      {open && (
        <dialog ref={dialog} className="fr-dialog" aria-label={`Share ${what}`} onClose={() => { setOpen(false); setCopied(false); setFile(null); }} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
          <div className="fr-dialog-in">
            <div className="fr-dialog-top">
              <h2>Share this win</h2>
              <button type="button" className="fr-dialog-x" onClick={() => dialog.current?.close()} aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="fr-dialog-img" src={image} alt={text} width={1200} height={630} />
            <p className={`fr-dialog-tip${copied ? " is-done" : ""}`} role="status">
              {copied ? "Image copied. Paste it into your post (Ctrl+V, or ⌘V on a Mac)." : file ? "Share the image straight to LinkedIn, X or WhatsApp." : "We copy this image for you, so you can paste it into your post."}
            </p>
            {file && (
              <button type="button" className="fr-dialog-file" onClick={shareFile}>Share with image</button>
            )}
            <div className="fr-dialog-go">
              <button type="button" onClick={() => post("linkedin")} className="is-in">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={IN_ICON} /></svg>
                Post on LinkedIn
              </button>
              <button type="button" onClick={() => post("x")} className="is-x">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={X_ICON} /></svg>
                Post on X
              </button>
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

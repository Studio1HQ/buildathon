"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/lib/content";

/** What goes with the picture. */
const TEXT = `Visit: ${site.siteUrl}`;
const FILE = "new-years-hack-2027-invitation";

const ICONS: Record<string, ReactNode> = {
  share: <path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M5 12v8h14v-8" fill="none" stroke="currentColor" strokeWidth="1.8" />,
  whatsapp: (
    <>
      <path d="M3.2 20.8l1.25-4.55A8.9 8.9 0 1 1 7.8 19.55z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path fill="currentColor" d="M9.2 7.3c-.2-.45-.4-.46-.6-.47h-.5c-.2 0-.48.07-.73.34-.25.28-.95.93-.95 2.27s.98 2.63 1.11 2.81c.14.18 1.89 3.02 4.66 4.12 2.3.9 2.77.72 3.27.68.5-.05 1.61-.66 1.84-1.3.23-.63.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32-.28-.13-1.61-.79-1.86-.88-.25-.1-.43-.14-.61.13-.19.28-.71.89-.87 1.07-.16.18-.32.2-.6.07-.27-.14-1.15-.43-2.19-1.35-.8-.72-1.35-1.61-1.51-1.88-.16-.28-.02-.42.12-.56.12-.12.27-.32.41-.48.13-.16.18-.27.27-.45.1-.19.05-.35-.02-.48z" />
    </>
  ),
  linkedin: <path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />,
  x: <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  save: <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20.5h16" fill="none" stroke="currentColor" strokeWidth="1.8" />,
};
const Icon = ({ name }: { name: string }) => <svg viewBox="0 0 24 24" aria-hidden>{ICONS[name]}</svg>;

/** The guest's name written on the blank card (public/newyearhack/card-mountain.jpg, 1800 x 1138), in the same place as on screen. */
async function drawCard(name: string, font: string): Promise<{ jpg: File; png: Blob }> {
  const pic = new Image();
  pic.src = "/newyearhack/card-mountain.jpg";
  await Promise.all([pic.decode(), document.fonts.load(`400 72px ${font}`, name)]);
  const canvas = document.createElement("canvas");
  canvas.width = 1800;
  canvas.height = 1138;
  const c = canvas.getContext("2d")!;
  c.drawImage(pic, 0, 0, 1800, 1138);
  c.globalCompositeOperation = "multiply";
  c.fillStyle = "#1f4da6";
  c.font = `400 ${nameSize(name)}px ${font}`;
  c.letterSpacing = `${-0.03 * nameSize(name)}px`;
  c.fillText(name, 980, 601 - 0.21 * nameSize(name), 736);
  const as = (type: string) =>
    new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error("The card could not be drawn"))), type, 0.93));
  const [jpg, png] = await Promise.all([as("image/jpeg"), as("image/png")]);
  return { jpg: new File([jpg], `${FILE}.jpg`, { type: "image/jpeg" }), png };
}

/** Long names are set smaller so that they stay on their line. */
export const nameSize = (name: string) => Math.round(72 * Math.min(1, 19 / Math.max(1, name.length)));

const POSTS: [string, string, string][] = [
  ["whatsapp", "WhatsApp", `https://wa.me/?text=${encodeURIComponent(TEXT)}`],
  ["linkedin", "LinkedIn", `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(TEXT)}`],
  ["x", "X", `https://x.com/intent/post?text=${encodeURIComponent(TEXT)}`],
];

/** Beside the open card (a bar under it on small screens). What is shared is the card picture itself. Phones hand it to their
 *  own share menu. These sites take no picture from a link, so elsewhere it is copied first, ready to paste into the post. */
export function ShareCard({ name }: { name: string }) {
  const [card, setCard] = useState<{ jpg: File; png: Blob } | null>(null);
  const [menu, setMenu] = useState<"none" | "extra" | "only">("none");
  const [note, setNote] = useState("");
  const panel = useRef<HTMLElement>(null);

  // drawn ahead of time: browsers only share or copy straight from the tap
  useEffect(() => {
    let live = true;
    if (navigator.canShare?.({ files: [new File(["."], "a.jpg", { type: "image/jpeg" })] }))
      setMenu(window.matchMedia("(pointer: coarse)").matches ? "only" : "extra");
    drawCard(name, getComputedStyle(panel.current!).fontFamily)
      .then((c) => live && setCard(c))
      .catch(() => live && setNote("The card picture could not be made. Close the card and open it again."));
    return () => { live = false; };
  }, [name]);

  const save = () => {
    if (!card) return;
    const url = URL.createObjectURL(card.jpg);
    const a = document.createElement("a");
    a.href = url;
    a.download = card.jpg.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setNote("Card saved.");
  };
  const share = () => card && navigator.share({ files: [card.jpg], text: TEXT }).catch(() => {});
  const post = async (site: string, href: string) => {
    if (!card) return;
    let copied = true;
    try {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": card.png })]);
    } catch {
      copied = false;
      save();
    }
    setNote(copied ? `Card copied. Paste it into ${site}.` : `Card saved. Attach it in ${site}.`);
    const tab = window.open(href, "_blank");
    if (tab) tab.opener = null;
  };

  return (
    <aside ref={panel} className={`shr shr-${menu}`} aria-label="Share your invitation">
      <h2>Share your invitation</h2>
      <div className="shr-row">
        {menu !== "none" && <button type="button" className="shr-main" onClick={share} disabled={!card}><Icon name="share" />Share</button>}
        {menu !== "only" && POSTS.map(([id, label, href]) => (
          <button key={id} type="button" onClick={() => post(label, href)} disabled={!card}><Icon name={id} />{label}</button>
        ))}
        <button type="button" onClick={save} disabled={!card}><Icon name="save" /><span>Save<i> card</i></span></button>
      </div>
      <p role="status">{note || (menu === "only" ? "" : "Your card is copied when you pick a site. Paste it into your post.")}</p>
    </aside>
  );
}

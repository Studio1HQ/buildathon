"use client";
import { useCallback, useEffect, useRef, useState, type DragEvent, type PointerEvent } from "react";
import { air, fit, H, hang, kit, PHOTO, print, scale, TRACKS, W, type Kit, type Person } from "./draw";
import { gif } from "./gif";
import { toLink } from "./link";
import { sky, type Sky } from "./sky";

/* eslint-disable @next/next/no-img-element */
const GIF = { w: 720, h: 900, frames: 64, delay: 12 }, FINE = 3840, START_AT = 12;
const clamp = (v: number) => Math.min(1, Math.max(-1, v));
/** Where a card can be posted. Neither site lets a web page put a file into a post, but both show the picture of a link that is in it: here one with the person's name (link.ts). */
const SITES = {
  x: { name: "X", by: "@Studio1HQ", open: (text: string, url: string) => `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  linkedin: { name: "LinkedIn", by: "Studio1", open: (text: string, url: string) => `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(`${text}\n${url}`)}`, icon: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" },
};
type Site = keyof typeof SITES;
const Icon = ({ of }: { of: Site }) => <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d={SITES[of].icon} /></svg>;
const START: Person = { name: "", handle: "", track: 0, photo: null, zoom: 1, at: { x: 0, y: -0.3 } };

/** The form on the left and the card on the right. Everything is drawn in the visitor's browser; the photo is never uploaded anywhere. */
export function Maker({ home }: { home: string }) {
  const [who, setWho] = useState<Person>(START);
  const [tools, setTools] = useState<Kit | null>(null);
  const [busy, setBusy] = useState("");
  const [menu, setMenu] = useState<"" | "save" | "post">("");
  const [note, setNote] = useState("");
  const [over, setOver] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [post, setPost] = useState<{ site: Site; link: string; there: boolean; file?: File; hands?: boolean } | null>(null);
  const sheet = useRef<HTMLDialogElement>(null), made = useRef<{ of: Person; gif: Blob } | null>(null);
  const view = useRef<HTMLCanvasElement>(null), behind = useRef<HTMLCanvasElement>(null), live = useRef<Sky | null>(null), file = useRef<HTMLInputElement>(null), nameBox = useRef<HTMLInputElement>(null), grip = useRef<{ x: number; y: number } | null>(null);
  const set = (part: Partial<Person>) => { setWho((w) => ({ ...w, ...part })); setNote(""); };

  useEffect(() => { kit(view.current!).then(setTools, () => setNote("The card couldn’t load. Refresh the page to try again.")); }, []);

  // the card and its strap: a quick drawing while something changes, then one with twice the pixels of the screen. Zooming in draws it again, up to 3840 pixels tall
  useEffect(() => {
    const c = view.current;
    if (!c || !tools) return;
    let later: ReturnType<typeof setTimeout>;
    const draw = () => {
      const w = c.clientWidth, h = c.clientHeight, long = Math.max(w, h), quick = Math.min(2, devicePixelRatio || 1);
      if (!w || !h) return;
      const at = (d: number) => hang(c, Math.round(w * d), Math.round(h * d), tools, who);
      at(quick); setDrawn(true); clearTimeout(later); later = setTimeout(() => at(Math.min(FINE / long, 2 * (devicePixelRatio || 1) * (visualViewport?.scale ?? 1))), 200);
    };
    const watch = new ResizeObserver(draw); // it also runs once at the start
    watch.observe(c); visualViewport?.addEventListener("resize", draw);
    return () => { watch.disconnect(); visualViewport?.removeEventListener("resize", draw); clearTimeout(later); };
  }, [tools, who]);

  // the sky behind it drifts slowly, and stands still for people who prefer less motion. Until it is ready, its first moment is there as a picture (card.css)
  useEffect(() => {
    const c = behind.current, x = c?.getContext("2d");
    if (!c || !x) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0, gone = false, from = 0;
    const paint = (now: number) => { if (live.current && c.width && c.height) air(x, live.current, null, START_AT + (calm ? 0 : Math.max(0, now - from) / 1000)); };
    const watch = new ResizeObserver(() => { const w = c.clientWidth, h = c.clientHeight, d = Math.min(devicePixelRatio || 1, 1350 / Math.max(w, h, 1)); c.width = Math.round(w * d); c.height = Math.round(h * d); paint(performance.now()); });
    const tick = (now: number) => { paint(now); id = requestAnimationFrame(tick); };
    sky().then((s) => { if (gone || !s) return; live.current = s; from = performance.now(); watch.observe(c); if (!calm) id = requestAnimationFrame(tick); });
    return () => { gone = true; watch.disconnect(); cancelAnimationFrame(id); };
  }, []);

  const pick = useCallback(async (f?: File | null) => {
    if (!f) return;
    try {
      const img = await createImageBitmap(f, { imageOrientation: "from-image" });
      const photo = print(img);
      img.close();
      setWho((w) => ({ ...w, photo, zoom: 1, at: START.at })); setNote("");
    } catch { setNote("That file couldn’t be opened. Try a JPG or PNG photo."); }
  }, []);
  const drop = (e: DragEvent) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files[0]); };

  // dragging the card's photo moves it inside its window
  const move = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!grip.current || !who.photo) return;
    const k = 1 / scale(e.currentTarget.clientWidth, e.currentTarget.clientHeight), dx = (e.clientX - grip.current.x) * k, dy = (e.clientY - grip.current.y) * k, f = fit(who);
    grip.current = { x: e.clientX, y: e.clientY };
    const sx = (f.w - PHOTO.w) / 2, sy = (f.h - PHOTO.h) / 2;
    set({ at: { x: sx > 1 ? clamp(who.at.x - dx / sx) : 0, y: sy > 1 ? clamp(who.at.y - dy / sy) : 0 } });
  };

  const named = () => { if (who.name.trim()) return true; setNote("Write your name first."); nameBox.current?.focus(); return false; };
  const ready = () => {
    if (!who.photo) { setNote("Add your photo first."); file.current?.focus(); return false; }
    return named() && !!tools;
  };
  const picture = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const shot = (tall: number) => new Promise<Blob>((ok, no) => {
    const c = picture((tall * W) / H, tall), x = c.getContext("2d")!, over = picture(1, 1);
    hang(over, c.width, c.height, tools!, who); air(x, live.current, tools!.still, START_AT, 0, true); x.drawImage(over, 0, 0);
    c.toBlob((b) => (b ? ok(b) : no(new Error("png"))), "image/png");
  });
  // 2880 by 3600 is more than 4K; X takes pictures up to 5 MB, so a very detailed photo gets a smaller one
  const still = async () => { let b!: Blob; for (const tall of [3600, 2700, 2025, 1350]) { b = await shot(tall); if (b.size < 4.9e6) break; } return b; };
  const moving = async () => {
    const round = await sky(true), x = picture(GIF.w, GIF.h).getContext("2d", { willReadFrequently: true })!, over = picture(1, 1), loop = (GIF.frames * GIF.delay) / 100;
    hang(over, GIF.w, GIF.h, tools!, who);
    return gif(GIF.w, GIF.h, GIF.frames, GIF.delay, (i) => { air(x, round, tools!.still, (i / GIF.frames) * loop, loop); x.drawImage(over, 0, 0); return x.getImageData(0, 0, GIF.w, GIF.h).data; }, (part) => setBusy(`${Math.round(part * 100)}%`));
  };
  const save = (b: Blob, kind: string) => {
    const a = document.createElement("a"), href = URL.createObjectURL(b);
    a.href = href; a.download = `new-years-hack-27-${who.name.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-") || "card"}.${kind}`; a.click();
    setTimeout(() => URL.revokeObjectURL(href), 10_000);
  };
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menu) return;
    list.current?.querySelector("ul")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const key = (e: KeyboardEvent) => { if (e.key !== "Escape") return; list.current?.querySelector<HTMLElement>("[aria-expanded=true]")?.focus(); setMenu(""); };
    const press = (e: globalThis.PointerEvent) => { if (!list.current?.contains(e.target as Node)) setMenu(""); };
    addEventListener("keydown", key); addEventListener("pointerdown", press);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", press); };
  }, [menu]);
  const words = (site: Site) => `I'm building at the New Year's Hack by ${SITES[site].by} (16 to 31 January)!\n\nMy resolution: ${TRACKS[who.track][0]}.\n\nTwo weeks to build, free and online. Join in:`;
  /** The site's own post box, with the words and the link in it, in a small window beside this one. */
  const visit = (site: Site, link: string) => !!window.open(SITES[site].open(words(site), link), "_blank", `popup,width=${Math.min(720, screen.availWidth)},height=${Math.min(820, screen.availHeight)},left=0,top=0`);
  const download = async (what: "gif" | "png") => {
    setMenu("");
    if (busy || !ready()) return;
    setNote(""); setBusy(what === "png" ? "…" : "0%");
    try { if (what === "png") save(await still(), "png"); else save(await film(), "gif"); setNote(`${what.toUpperCase()} downloaded.`); }
    catch { setNote("Something went wrong. Please try again."); } finally { setBusy(""); }
  };
  // the same card is only drawn once, however often it is saved or posted
  const film = async () => { if (made.current?.of !== who) made.current = { of: who, gif: await moving() }; return made.current.gif; };
  /** Opens the post at once, while the click still counts. The link brings its picture along, so there is nothing to attach. */
  const publish = (site: Site) => {
    setMenu("");
    if (busy || !named()) return;
    const link = (location.protocol === "https:" ? location.origin : home) + toLink(who); // the sites can only fetch the picture from a public address
    setNote(""); setPost({ site, link, there: visit(site, link) });
  };
  useEffect(() => { if (post && !sheet.current?.open) sheet.current?.showModal(); }, [post]);
  const again = () => { if (post && visit(post.site, post.link)) setPost({ ...post, there: true }); };
  /** The moving card with the photo, for people who want to add it themselves. Phones hand it to the app that is picked; browsers only allow that right after a tap, so there it waits for a second one. */
  const animate = async () => {
    if (!post || busy) return;
    if (!who.photo) { sheet.current?.close(); setNote("Add your photo first, then post the moving card."); file.current?.focus(); return; }
    setBusy("0%");
    try {
      const b = await film(), f = new File([b], "new-years-hack-27.gif", { type: "image/gif" }), hands = matchMedia("(pointer: coarse)").matches && !!navigator.canShare?.({ files: [f] });
      if (!hands) save(b, "gif");
      setPost((p) => p && { ...p, file: f, hands });
    } catch { sheet.current?.close(); setNote("Something went wrong. Please try again."); } finally { setBusy(""); }
  };
  const hand = async () => {
    if (!post?.file) return;
    try { await navigator.share({ files: [post.file], text: `${words(post.site)} ${home}` }); sheet.current?.close(); }
    catch (e) { if ((e as Error).name !== "AbortError") { save(post.file, "gif"); setPost({ ...post, hands: false }); } }
  };

  return (
    <div className="hc-page">
      <div className="hc-form">
        <h1>your hack card</h1>
        <p className="hc-lead">Make your participant card, then share it with the people who’ll keep you to your resolution.</p>
        <form onSubmit={(e) => { e.preventDefault(); setMenu("save"); }}>
          <label className={`hc-photo${over ? " is-over" : ""}`} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={drop}>
            <input ref={file} type="file" accept="image/*" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
            <svg viewBox="0 0 24 24" aria-hidden><path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9M4.5 15v4.5h15V15" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            <span><b>{who.photo ? "Change photo" : "Upload your photo"}</b><small>{who.photo ? "Drag the photo on the card to move it." : "It stays on your device."}</small></span>
          </label>
          {who.photo && <label className="hc-zoom"><span>Zoom</span><input type="range" min={1} max={3} step={0.01} value={who.zoom} onChange={(e) => set({ zoom: +e.target.value })} /></label>}
          <div className="hc-two">
            <label className="hc-field"><span>Name</span><input ref={nameBox} value={who.name} maxLength={40} autoComplete="name" placeholder="Your name" onChange={(e) => set({ name: e.target.value })} /></label>
            <label className="hc-field"><span>X handle</span><input value={who.handle} maxLength={30} autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="yourhandle" onChange={(e) => set({ handle: e.target.value.replace(/^.*\//, "").replace(/[@\s]/g, "") })} /></label>
          </div>
          <fieldset><legend>My resolution</legend>{TRACKS.map(([t, a], i) => (
            <label key={t}><input type="radio" name="track" checked={who.track === i} onChange={() => set({ track: i })} /><img src={`/hack2/silver/${a}.webp`} alt="" /><span>{t}</span></label>
          ))}</fieldset>
          <div className="hc-go" ref={list}>
            {([
              ["save", "Download", [["gif", "GIF", "moving"], ["png", "PNG", "still picture"]]],
              ["post", "Post", [["x", "X", "with picture"], ["linkedin", "LinkedIn", "with picture"]]],
            ] as const).map(([id, label, items]) => (
              <div key={id}>
                <button type="button" aria-expanded={menu === id} aria-controls={`hc-${id}`} disabled={!tools || !!busy} onClick={() => setMenu(menu === id ? "" : id)}>
                  {busy && !post && id === "save" ? (busy === "…" ? "Making PNG" : `Making GIF ${busy}`) : <>{label}<svg viewBox="0 0 16 16" aria-hidden><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></>}
                </button>
                {menu === id && <ul id={`hc-${id}`}>{items.map(([what, name, more]) => <li key={what}><button type="button" onClick={() => (what === "gif" || what === "png" ? download(what) : publish(what))}>{what in SITES && <Icon of={what as Site} />}{name}{more && <small>{more}</small>}</button></li>)}</ul>}
              </div>
            ))}
          </div>
          <p className="hc-note" role="status">{note}</p>
        </form>
        <dialog ref={sheet} className="h2-share hc-post" aria-label="Post your card" onClose={() => setPost(null)} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
          {post && (
            <div>
              <header><strong>{post.there ? "your post is open" : "your post is ready"}</strong><button type="button" aria-label="Close" onClick={() => sheet.current?.close()}><svg viewBox="0 0 20 20" aria-hidden><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button></header>
              <img src={toLink(who).replace("/in?", "/in/picture?")} alt="The picture in your post: your name on a hack card" width={1200} height={630} />
              <p>{post.file && !post.hands ? `The GIF is in your downloads. Drag it into the post on ${SITES[post.site].name}, and it takes the picture’s place.` : post.file ? `Tap “Share the GIF” and pick ${SITES[post.site].name}.` : `${SITES[post.site].name} adds this picture by itself. Just press post.`}</p>
              <div>
                <button type="button" className="h2-join" onClick={again}><Icon of={post.site} />{`Open ${SITES[post.site].name}${post.there ? " again" : ""}`}</button>
                <button type="button" className="h2-join is-line" disabled={!!busy} onClick={post.hands ? hand : animate}>{busy ? `Making GIF ${busy}` : post.hands ? "Share the GIF" : post.file ? "Download again" : "Use my moving card"}</button>
              </div>
            </div>
          )}
        </dialog>
      </div>
      <div className="hc-view">
        <canvas ref={behind} className="hc-sky" aria-hidden />
        {!drawn && <img className="hc-wait" src="/hack2/card/wait.webp" alt="" width={1080} height={1950} fetchPriority="high" />}
        <canvas ref={view} width={W} height={H} role="img" aria-label={`Participant card for ${who.name || "you"}: ${TRACKS[who.track][0]}`} className={who.photo ? "is-movable" : undefined}
          onPointerDown={(e) => { if (!who.photo) return; grip.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={() => { grip.current = null; }} onPointerCancel={() => { grip.current = null; }} />
      </div>
    </div>
  );
}

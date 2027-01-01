"use client";
import { useEffect, useMemo, useRef, useState, type DragEvent, type PointerEvent } from "react";
import { GLASS, draw, H, place, W, type Look } from "./draw";
import { clean, open, type Mode, type Plate, type Source } from "./logo";
import { Places } from "./Places";
import { caption, count, KINDS, SITES, type Site } from "./words";
import "../card/card.css";
import "./partner.css";

/* eslint-disable @next/next/no-img-element */
const BASE = "/hack2/kit/poster-community-partner", START = { mode: "all" as Mode, size: 1, at: { x: 0, y: 0 }, under: null as boolean | null, plate: null as Plate | "none" | null, glass: null as number | null };
const MODES: [Mode, string][] = [["all", "Remove it"], ["around", "Only around it"], ["keep", "Keep it"]];
const PLATES: [Plate | "none", string][] = [["white", "White"], ["black", "Black"], ["none", "None"]];
const picture = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

/** The partner's own poster: they add a logo and a name, see both on the poster, and take it with a caption that is written for them. Everything happens in their browser; the logo is never uploaded. */
export function Studio() {
  const [name, setName] = useState(""), [handle, setHandle] = useState("");
  const [logo, setLogo] = useState<Source | null>(null), [own, setOwn] = useState(START);
  const [site, setSite] = useState<Site>("instagram"), [kind, setKind] = useState(0), [typed, setTyped] = useState<Partial<Record<Site, string>>>({});
  const [note, setNote] = useState(""), [busy, setBusy] = useState(false), [over, setOver] = useState(false), [copied, setCopied] = useState(false), [hands, setHands] = useState(false);
  const view = useRef<HTMLCanvasElement>(null), file = useRef<HTMLInputElement>(null), nameBox = useRef<HTMLInputElement>(null), grip = useRef<{ x: number; y: number; at: { x: number; y: number } } | null>(null);
  const base = useRef<Promise<HTMLImageElement> | null>(null), made = useRef<{ of: Look; file: Promise<File> } | null>(null);
  const change = (part: Partial<typeof START>) => { setOwn((o) => ({ ...o, ...part })); setNote(""); };

  const mark = useMemo(() => logo && clean(logo, own.mode), [logo, own.mode]), art = mark?.art ?? null;
  const plate = own.plate ?? (!mark || mark.solid ? "none" : mark.on); // a dark logo gets a white button and a light one a black button, until somebody picks another
  const glass = own.glass ?? GLASS[plate === "none" ? "white" : plate];
  const under = own.under ?? (!!art && art.width < art.height * 1.7); // a round or square logo is often only a symbol, so the name stands under it
  const look = useMemo<Look>(() => ({ art, plate: plate === "none" ? null : plate, glass, name: name.trim(), under, size: own.size, at: own.at }), [art, plate, glass, name, under, own.size, own.at]);
  const text = typed[site] ?? caption(site, kind, name, handle), spot = art && place(look), box = spot && (spot.button ?? spot.logo), { max } = SITES[site];

  useEffect(() => { try { setHands(matchMedia("(pointer: coarse)").matches && !!navigator.canShare?.({ files: [new File([""], "a.png", { type: "image/png" })] })); } catch { /* stays a download */ } }, []);

  const sans = () => getComputedStyle(view.current!).getPropertyValue("--ny-sans") || "sans-serif";
  useEffect(() => {
    const c = view.current!; let gone = false;
    const paint = () => { const k = Math.min(3, devicePixelRatio || 1) * c.clientWidth / W; if (!k || gone) return; c.width = Math.round(W * k); c.height = Math.round(H * k); const x = c.getContext("2d")!; x.scale(k, k); draw(x, look, sans()); };
    const watch = new ResizeObserver(paint); watch.observe(c); // it also runs once at the start
    document.fonts.load(`500 60px ${sans()}`, look.name || "a").then(paint, () => {});
    return () => { gone = true; watch.disconnect(); };
  }, [look]);

  /** The finished poster at 2160 by 2700. It is made a moment after the last change, so that it is there when somebody presses a button: phones only share a file right after a tap. */
  const finish = (of: Look) => {
    if (made.current?.of !== of) {
      const make = async () => {
        base.current ??= picture(`${BASE}.png`).catch((e) => { base.current = null; throw e; });
        const ground = await base.current, c = document.createElement("canvas"), x = c.getContext("2d")!; c.width = 2 * W; c.height = 2 * H;
        x.drawImage(ground, 0, 0, c.width, c.height); x.scale(2, 2); await document.fonts.load(`500 60px ${sans()}`, of.name || "a"); draw(x, of, sans());
        const b = await new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("png"))), "image/png"));
        return new File([b], `new-years-hack-2027-${of.name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "community-partner"}.png`, { type: "image/png" });
      };
      const job = { of, file: make() }; made.current = job; job.file.catch(() => { if (made.current === job) made.current = null; });
    }
    return made.current!.file;
  };
  useEffect(() => { if (!look.art && !look.name) return; const t = setTimeout(() => { finish(look).catch(() => {}); }, 700); return () => clearTimeout(t); }, [look]);

  const pick = async (f?: File | null) => {
    if (!f) return;
    try {
      const s = await open(f); setLogo(s); setOwn(START);
      setNote(s.clear || s.back ? "" : "This background has more than one colour, so it stays. A PNG with a clear background looks best.");
    } catch { setNote("That file couldn’t be opened. Try a PNG, JPG or SVG."); }
  };
  const drop = (e: DragEvent) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files[0]); };
  const onto = { onDragOver: (e: DragEvent) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: drop };
  const move = (e: PointerEvent) => {
    if (!grip.current) return;
    const { x, y, at } = grip.current, k = W / view.current!.clientWidth, stay = (v: number, most: number) => Math.min(most, Math.max(-most, v)); // from where it was taken, so no step is lost when they come faster than the page is drawn
    change({ at: { x: stay(at.x + (e.clientX - x) * k, 400), y: stay(at.y + (e.clientY - y) * k, 150) } });
  };

  const ready = () => { if (look.art || look.name) return true; setNote("Add your logo or your community’s name first."); nameBox.current?.focus(); return false; };
  const save = (f: File) => { const a = document.createElement("a"), href = URL.createObjectURL(f); a.href = href; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(href), 10_000); };
  const copy = async () => { try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setNote("Select the caption to copy it."); } };
  const act = async (post: boolean) => {
    if (busy || !ready()) return;
    setNote(""); setBusy(true);
    const { name: where, open: address, tip } = SITES[site], mail = site === "email";
    try {
      const said = post ? navigator.clipboard?.writeText(text).then(() => true, () => false) : undefined, share = post && hands;
      if (post && !hands && mail) location.href = address(text); else if (post && !hands) window.open(address(text), "_blank", `popup,width=${Math.min(760, screen.availWidth)},height=${Math.min(820, screen.availHeight)},left=0,top=0`);
      const f = await finish(look);
      if (share) try { await navigator.share({ files: [f], text }); setNote("If the caption is missing in your post, paste it: it’s copied."); return; } catch (e) { if ((e as Error).name === "AbortError") return; }
      save(f); setNote(!post ? "Your poster is downloaded." : `Your poster is downloaded${(await said) ? " and the caption is copied" : ""}. ${mail ? "Attach the poster to your email." : `Add both to your post on ${where}.`}${tip ? ` ${tip}` : ""}`);
    } catch { setNote("Something went wrong. Please try again."); } finally { setBusy(false); }
  };

  return (
    <div className="hc h2-make">
      <form onSubmit={(e) => e.preventDefault()}>
        <label className={`hc-photo${over ? " is-over" : ""}`} {...onto}>
          <input ref={file} type="file" accept="image/*,.svg" onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }} />
          <svg viewBox="0 0 24 24" aria-hidden><path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9M4.5 15v4.5h15V15" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          <span><b>{logo ? "Change your logo" : "Add your logo"}</b><small>{logo ? "Drag it on the poster to move it." : "PNG, JPG or SVG. It stays on your device."}</small></span>
        </label>
        <div className="hc-two">
          <label className="hc-field"><span>Community name</span><input ref={nameBox} value={name} maxLength={60} autoComplete="organization" placeholder="Your community" onChange={(e) => { setName(e.target.value); setNote(""); }} /></label>
          <label className="hc-field"><span>Instagram</span><input value={handle} maxLength={60} autoCapitalize="none" autoCorrect="off" spellCheck={false} placeholder="yourhandle" onChange={(e) => setHandle(e.target.value.replace(/[?#].*$/, "").replace(/\/+$/, "").replace(/^.*\//, "").replace(/[^\w.]/g, "").slice(0, 30))} /></label>
        </div>
        {logo && <>
          {logo.back && <fieldset><legend>Background</legend>{MODES.map(([id, label]) => <label key={id}><input type="radio" name="background" checked={own.mode === id} onChange={() => change({ mode: id })} /><span>{label}</span></label>)}</fieldset>}
          <fieldset><legend>Button behind the logo</legend>{PLATES.map(([id, label]) => <label key={id}><input type="radio" name="plate" checked={plate === id} onChange={() => change({ plate: id, glass: null })} /><span>{label}</span></label>)}</fieldset>
          <div className="h2-fit">
            <label className="hc-zoom"><span>Size</span><input type="range" min={0.4} max={1.5} step={0.01} value={own.size} onChange={(e) => change({ size: +e.target.value })} /></label>
            {plate !== "none" && <label className="hc-zoom"><span>Opacity</span><input type="range" min={0} max={1} step={0.01} value={glass} onChange={(e) => change({ glass: +e.target.value })} /></label>}
            <button type="button" className="h2-pill" onClick={() => change({ at: START.at, size: 1 })}>Centre</button>
            <label className="h2-tick"><input type="checkbox" checked={under} onChange={(e) => change({ under: e.target.checked })} />Name under it</label>
          </div>
        </>}
        <div className="h2-said-as">
          <Places site={site} onPick={(id) => { setSite(id); setNote(SITES[id].tip ?? ""); }} />
          <textarea value={text} rows={14} aria-label={`Caption for ${SITES[site].name}`} onChange={(e) => setTyped({ ...typed, [site]: e.target.value })} />
          <footer>
            <button type="button" className="h2-pill" onClick={() => { setKind((kind + 1) % KINDS); setTyped({}); }}>Another caption</button>
            <button type="button" className="h2-pill" onClick={copy}><span aria-live="polite">{copied ? "Copied" : "Copy caption"}</span></button>
            {max && <small className={count(site, text) > max ? "is-over" : undefined}>{count(site, text)} / {max}</small>}
          </footer>
        </div>
        <div className="h2-out">
          <button type="button" className="h2-join" disabled={busy} onClick={() => act(false)}>Download poster</button>
          <button type="button" className="h2-join h2-tell" disabled={busy} onClick={() => act(true)}>{hands ? "Share poster" : SITES[site].post ?? `Post on ${SITES[site].name}`}</button>
        </div>
        <p className="hc-note" role="status">{note}</p>
      </form>
      <figure className={over ? "is-over" : undefined} {...onto}>
        <img src={`${BASE}-large.webp`} width={1440} height={1800} alt="The community partner poster of New Year’s Hack 2027" loading="lazy" />
        <canvas ref={view} width={W} height={H} role="img" aria-label={look.art || look.name ? `With ${look.name ? `the name ${look.name}` : "your logo"} on it` : "With an empty space for your logo"} />
        {!look.art && !look.name && <button type="button" className="h2-here" onClick={() => file.current?.click()}>Your logo here</button>}
        {box && <i className="h2-grip" style={{ left: `${(box.x / W) * 100}%`, top: `${(box.y / H) * 100}%`, width: `${(box.w / W) * 100}%`, height: `${(box.h / H) * 100}%` }} onPointerDown={(e) => { grip.current = { x: e.clientX, y: e.clientY, at: own.at }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={() => { grip.current = null; }} onPointerCancel={() => { grip.current = null; }} />}
      </figure>
    </div>
  );
}

"use client";
import { useEffect, useRef } from "react";

/* eslint-disable @next/next/no-img-element */
/** The frames of <name>-turn.avif, and of the larger <name>-turn-large.avif for zoomed pages (scripts/hack2-cup.py), each H pixels high. The cup has half a turn, and looks the same from behind, so two rounds of it are one full turn. */
const CUP = [{ row: 15, rows: 8, frames: 120, H: 144 }, { row: 15, rows: 8, frames: 120, H: 288 }], FLAT = [{ row: 8, rows: 4, frames: 31, H: 168 }, { row: 8, rows: 8, frames: 61, H: 336 }];
const HALF_TURN = 4600, START = 1400, SWING = 6400; // ms
const FACE = 0.2; // the flat objects sway from -9 to 36 degrees, where the light falls on them, and start a fifth of the way, looking straight ahead

/** A silver object: the cup of the prizes, turning at one even speed, or a calendar, a map pin, a form, a plug, a lock, a gift or the badge of a judge. Those sway and always show their face, as some are flat and nothing but an edge from the side. Every refresh of the screen draws the exact position, blended from the two frames around it.
 *  The still picture is there first, and stays with reduced motion, without scripts and in browsers that can't read the frames. */
export function Cup({ of = "cup", wait = 0 }: { of?: "cup" | "calendar" | "pin" | "form" | "plug" | "lock" | "gift" | "badge"; wait?: number }) {
  const place = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = place.current, pen = canvas?.getContext("2d");
    if (!canvas || !pen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sizes = of === "cup" ? CUP : FLAT, files: Promise<Blob>[] = [];
    let { row, rows, frames } = sizes[0];
    let sheet: ImageBitmap | undefined, frame = 0, before = 0, at = 0, went = 0, speed = 0, still = wait, seen = true, gone = false;
    const draw = (now: number) => {
      frame = 0;
      if (!sheet || !seen) return;
      const passed = Math.min(now - before, 50); // after a pause it goes on from where it was
      before = now;
      still -= passed; // a row of objects sets off one after the other
      if (still < 0) speed = Math.min(1, speed + passed / START);
      went += passed * speed * speed * (3 - 2 * speed);
      at = of === "cup" ? ((went / HALF_TURN) % 1) * frames : (0.5 + 0.5 * Math.sin((went * 2 * Math.PI) / SWING - Math.asin(1 - 2 * FACE))) * (frames - 1);
      const { width: w, height: h } = canvas, sw = sheet.width / row, sh = sheet.height / rows, i = Math.floor(at);
      for (const [n, share] of [[i, 1 - (at - i)], [(i + 1) % frames, at - i]]) {
        pen.globalCompositeOperation = n === i ? "copy" : "lighter";
        pen.globalAlpha = share;
        pen.drawImage(sheet, (n % row) * sw, Math.floor(n / row) * sh, sw, sh, 0, 0, w, h);
      }
      canvas.parentElement?.setAttribute("data-turning", "");
      go();
    };
    const go = () => { frame ||= requestAnimationFrame(draw); };
    const load = (large: number) => (files[large] ??= fetch(`/hack2/${of}-turn${large ? "-large" : ""}.avif`).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))));
    /** Its size in screen pixels, with the zoom of the browser and of two fingers, and never more than the frames have. */
    const need = () => {
      const k = Math.min(devicePixelRatio * (visualViewport?.scale ?? 1), sizes[1].H / (canvas.clientHeight || 1));
      return [Math.round(canvas.clientWidth * k), Math.round(canvas.clientHeight * k)];
    };
    /** Brings all frames to exactly that size once, so drawing one is a plain copy and stays sharp. */
    const fit = async () => {
      const [w, h] = need();
      if (gone || !w || (sheet && canvas.width === w && canvas.height === h)) return;
      const large = +(h > sizes[0].H), s = sizes[large];
      const next = await createImageBitmap(await load(large), { resizeWidth: w * s.row, resizeHeight: h * s.rows, resizeQuality: "high" });
      if (gone || w !== need()[0]) return next.close(); // zoomed again meanwhile
      sheet?.close();
      sheet = next;
      ({ row, rows, frames } = s);
      canvas.width = w;
      canvas.height = h;
      before = performance.now();
      go();
    };
    let later = 0;
    const refit = () => { clearTimeout(later); later = window.setTimeout(() => { fit().catch(() => {}); }, sheet ? 120 : 0); }; // once, after the zooming stops
    const size = new ResizeObserver(refit);
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; before = performance.now(); if (seen) go(); });
    size.observe(canvas);
    eye.observe(canvas);
    addEventListener("resize", refit);
    visualViewport?.addEventListener("resize", refit);
    return () => { gone = true; clearTimeout(later); cancelAnimationFrame(frame); size.disconnect(); eye.disconnect(); removeEventListener("resize", refit); visualViewport?.removeEventListener("resize", refit); sheet?.close(); };
  }, [of, wait]);
  return <span className="h2-cup"><img src={`/hack2/${of}.webp`} alt="" width={{ cup: 256, plug: 432 }[of as string] ?? 288} height={of === "cup" ? 288 : 336} /><canvas ref={place} width={0} height={0} aria-hidden /></span>;
}

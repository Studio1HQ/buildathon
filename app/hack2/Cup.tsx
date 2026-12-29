"use client";
import { useEffect, useRef } from "react";

/* eslint-disable @next/next/no-img-element */
/** cup-turn.avif holds half a turn, ROWS rows of ROW frames (scripts/hack2-cup.py). The cup looks the same from behind, so two rounds of it are one full turn. */
const ROW = 15, ROWS = 8, FRAMES = ROW * ROWS, HALF_TURN = 4600, START = 1400; // ms

/** The silver cup of "win exciting prizes", turning at one even speed: every refresh of the screen draws the exact position, blended from the two frames around it.
 *  The still picture is there first, and stays with reduced motion, without scripts and in browsers that can't read the frames. */
export function Cup() {
  const place = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = place.current, pen = canvas?.getContext("2d");
    if (!canvas || !pen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let file: Blob | undefined, sheet: ImageBitmap | undefined, frame = 0, before = 0, at = 0, speed = 0, seen = true, gone = false;
    const draw = (now: number) => {
      frame = 0;
      if (!sheet || !seen) return;
      const passed = Math.min(now - before, 50); // after a pause it goes on from where it was
      before = now;
      speed = Math.min(1, speed + passed / START);
      at = (at + (passed * speed * speed * (3 - 2 * speed) * FRAMES) / HALF_TURN) % FRAMES;
      const { width: w, height: h } = canvas, sw = sheet.width / ROW, sh = sheet.height / ROWS, i = Math.floor(at);
      for (const [n, share] of [[i, 1 - (at - i)], [(i + 1) % FRAMES, at - i]]) {
        pen.globalCompositeOperation = n === i ? "copy" : "lighter";
        pen.globalAlpha = share;
        pen.drawImage(sheet, (n % ROW) * sw, Math.floor(n / ROW) * sh, sw, sh, 0, 0, w, h);
      }
      canvas.parentElement?.setAttribute("data-turning", "");
      go();
    };
    const go = () => { frame ||= requestAnimationFrame(draw); };
    /** Brings all frames to the exact size in screen pixels once, so drawing one is a plain copy and stays sharp. */
    const fit = async () => {
      const w = Math.round(canvas.clientWidth * devicePixelRatio), h = Math.round(canvas.clientHeight * devicePixelRatio);
      if (!file || !w || (sheet && canvas.width === w && canvas.height === h)) return;
      const next = await createImageBitmap(file, { resizeWidth: w * ROW, resizeHeight: h * ROWS, resizeQuality: "high" });
      if (gone || w !== Math.round(canvas.clientWidth * devicePixelRatio)) return next.close(); // resized again meanwhile
      sheet?.close();
      sheet = next;
      canvas.width = w;
      canvas.height = h;
      before = performance.now();
      go();
    };
    const size = new ResizeObserver(() => { fit().catch(() => {}); });
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; before = performance.now(); if (seen) go(); });
    fetch("/hack2/cup-turn.avif").then((r) => (r.ok ? r.blob() : undefined)).then(async (b) => {
      if (!b || gone) return;
      file = b;
      size.observe(canvas);
      eye.observe(canvas);
    }).catch(() => {});
    return () => { gone = true; cancelAnimationFrame(frame); size.disconnect(); eye.disconnect(); sheet?.close(); };
  }, []);
  return <span className="h2-cup"><img src="/hack2/cup.webp" alt="" width={256} height={288} /><canvas ref={place} width={0} height={0} aria-hidden /></span>;
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Counts from 0 to `to` once the element scrolls into view.
 * The final value is laid out invisibly underneath, so the counting number never shifts the layout.
 * Shows the final value straight away for reduced motion and before hydration.
 */
export function CountUp({ to, prefix = "", suffix, duration = 900 }: { to: number; prefix?: string; suffix?: ReactNode; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setValue(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setValue(Math.round((to * eased) / 10) * 10);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);

  const fmt = (n: number) => prefix + n.toLocaleString("en-IN");
  return (
    <span ref={ref} className="count-up">
      <span className="count-up-sizer" aria-hidden>
        {fmt(to)}
        {suffix}
      </span>
      <span className="count-up-live" aria-hidden>
        {fmt(value)}
        {suffix}
      </span>
    </span>
  );
}

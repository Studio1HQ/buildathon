"use client";

import { useEffect, useState } from "react";

export type RbGroup = { title: string; items: [string, string][] };

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

/* Desktop rule book navigation: grouped sections on the left, reading progress on the right */
export function RbSideNav({ groups, label = "Rule book sections" }: { groups: RbGroup[]; label?: string }) {
  const [active, setActive] = useState(groups[0].items[0][0]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const ids = groups.flatMap((g) => g.items.map(([id]) => id));
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) current = id;
      }
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [groups]);

  return (
    <>
      <nav className="rb-side" aria-label={label}>
        <ol>
          {groups.map((g, gi) => {
            const open = g.items.some(([id]) => id === active);
            return (
              <li key={g.title} className="rb-side-group" data-open={open || undefined}>
                <a href={`#${g.items[0][0]}`} className="rb-side-head">
                  <span>({ROMAN[gi]})</span>
                  {g.title}
                </a>
                {open && (
                  <ol>
                    {g.items.map(([id, label]) => (
                      <li key={id}>
                        <a href={`#${id}`} className="rb-side-item" data-active={id === active || undefined}>
                          <i aria-hidden />
                          {label}
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="rb-rail" aria-hidden>
        <span style={{ height: `${progress * 100}%` }} />
      </div>
    </>
  );
}

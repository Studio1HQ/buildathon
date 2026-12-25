"use client";
import { useEffect, useState } from "react";

const KEY = "buildathon-guide-bag";

/** The packing list. Ticks stay in this browser only. */
export function Checklist({ must, nice }: { must: [string, string?][]; nice: [string, string?][] }) {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setDone(saved.filter((x): x is string => typeof x === "string"));
    } catch {}
  }, []);
  const toggle = (item: string) => {
    const next = done.includes(item) ? done.filter((d) => d !== item) : [...done, item];
    setDone(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };
  const list = (items: [string, string?][]) => (
    <ul className="rb-check gd-check">
      {items.map(([item, more]) => (
        <li key={item}>
          <label>
            <input type="checkbox" checked={done.includes(item)} onChange={() => toggle(item)} />
            <span>
              <b>{item}</b>
              {more && <> {more}</>}
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
  return (
    <>
      <h3>Must bring</h3>
      {list(must)}
      <h3>Good to have</h3>
      {list(nice)}
    </>
  );
}

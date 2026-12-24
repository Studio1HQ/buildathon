"use client";
import { useState } from "react";

const LINES: [string, string, string, string][] = [
  ["app", "in 2027, i’ll build", "this app", ""],
  ["who", "it helps", "these people", ""],
  ["mate", "my teammate is", "that friend", ""],
  ["part", "the must-have part is", "one feature", ""],
  ["skip", "i’ll skip", "the fancy extras", "for now"],
];
const END = "and i’ll start at new year’s hack.";

/** "Steal this resolution": fill in the yellow blanks and copy the result. Nothing leaves the browser. */
export function Resolution() {
  const [v, setV] = useState<Record<string, string>>({});
  const [note, setNote] = useState("");
  const copy = async () => {
    const text = [...LINES.map(([k, a, blank, z]) => `${a} ${v[k]?.trim() || blank}${z && ` ${z}`}.`), END].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setNote("copied. now tell someone.");
    } catch {
      setNote("could not copy. take a screenshot instead.");
    }
  };
  return (
    <div className="ny-win ny-res">
      <div className="ny-bar"><i /><i />my-2027.md</div>
      <div className="ny-lines">
        {LINES.map(([k, a, blank, z]) => (
          <label key={k}>
            {a}{" "}
            <span className="ny-blank" data-v={v[k] || blank}>
              <input value={v[k] ?? ""} placeholder={blank} maxLength={28} size={1} autoComplete="off" onChange={(e) => { setV({ ...v, [k]: e.target.value }); setNote(""); }} />
            </span>
            {z && ` ${z}`}.
          </label>
        ))}
        <p>{END}</p>
        <div className="ny-copy">
          <button type="button" className="nyh-btn nyh-get" onClick={copy}>Copy my resolution</button>
          <span role="status">{note}</span>
        </div>
      </div>
    </div>
  );
}

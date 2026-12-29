import { TRACKS } from "./draw";

/** The link that goes with somebody's post. X and LinkedIn show its picture by themselves: their name on a hack card (app/(hack)/in). The photo is never part of it. */
export type Who = { name: string; handle: string; track: number };

// anyone can write such a link by hand, so it only takes what a name and a handle are made of: no numbers, addresses or symbols in a name
export const cleanName = (s: string) => s.normalize("NFC").replace(/[^\p{L}\p{M} .'’-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 40);
export const cleanHandle = (s: string) => (/^\w{1,15}$/.test(s) ? s : "");

export function toLink({ name, handle, track }: Who) {
  const q = new URLSearchParams({ name: cleanName(name) });
  if (cleanHandle(handle)) q.set("x", handle);
  q.set("for", TRACKS[track][1]);
  return `/in?${q}`;
}
export function fromLink(q: Record<string, string | string[] | undefined>): Who {
  const one = (k: string) => { const v = q[k]; return (Array.isArray(v) ? v[0] : v) ?? ""; };
  return { name: cleanName(one("name")), handle: cleanHandle(one("x")), track: Math.max(0, TRACKS.findIndex(([, art]) => art === one("for"))) };
}

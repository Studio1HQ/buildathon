import { REGISTER_URL } from "../links";

/** The captions: three for each place, in its own length and with Studio1's name as it is there. Facts as in ../facts.ts; no prize is named before the reveal. */
export const SITES = {
  instagram: { name: "Instagram", by: "@studio1_hq", open: () => "https://www.instagram.com/" },
  linkedin: { name: "LinkedIn", by: "Studio1", open: (t: string) => `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(t)}` },
  x: { name: "X", by: "@Studio1HQ", open: (t: string) => `https://x.com/intent/post?text=${encodeURIComponent(t)}` },
  whatsapp: { name: "WhatsApp", by: "Studio1", open: (t: string) => `https://wa.me/?text=${encodeURIComponent(t)}` },
} as const;
export type Site = keyof typeof SITES;
export const KINDS = 3;

export function caption(site: Site, kind: number, name: string, handle: string) {
  const { by } = SITES[site], who = name.trim() ? `${name.trim()}${site === "instagram" && handle ? ` (@${handle})` : ""} is` : "We're", short = site === "x";
  const text = [
    [`${who} a community partner of New Year's Hack 2027 by ${by}.`, short ? "Two weeks to finish an old project or start a new one. Free and online, 16 to 31 January." : "Two weeks to finish an old project or start a new one. It's free, online and open to anyone.\n\nBuild on your own from 16 to 31 January 2027."],
    [`Count us in! ${who} joining New Year's Hack 2027 by ${by} as a community partner.`, short ? "Build solo from 16 to 31 January. Free and online." : "From 16 to 31 January 2027, finish an old project or start a new one, on your own. It's a free online hackathon, and anyone can join."],
    [`That project you never finished? Now is the time.`, short ? `${who} a community partner of New Year's Hack 2027 by ${by}. Free and online, 16 to 31 January.` : `${who} a community partner of New Year's Hack 2027, a free online hackathon by ${by}. You get two weeks, 16 to 31 January, and old projects are welcome.`],
  ][kind % KINDS].join("\n\n");
  // a link in an Instagram caption can't be tapped, so it gets the short address that people can type
  return `${text}\n\n${site === "instagram" ? "Register at buildathon.studio1hq.com" : `Register: ${REGISTER_URL}`}${site === "instagram" || site === "linkedin" ? "\n\n#NewYearsHack #Studio1 #hackathon" : ""}`;
}
/** As X counts: every link is 23 long, and wide letters and emoji count twice. The limit is 280. */
export const LIMIT = 280;
export const count = (t: string) => [...t.replace(/https?:\/\/\S+/g, "x".repeat(23))].reduce((n, c) => { const k = c.codePointAt(0)!; return n + (k <= 4351 || (k >= 8192 && k <= 8205) || (k >= 8208 && k <= 8223) || (k >= 8242 && k <= 8247) ? 1 : 2); }, 0);

import Link from "next/link";
import { DISCORD, LUMA_URL, NEWSLETTER, REGISTER_URL } from "./links";
import { Register } from "./Register";
import { Year } from "./Year";

/** Studio1's own accounts and icons, as in the footer of www.studio1hq.com. */
const SOCIAL: [name: string, href: string, icon: string][] = [
  ["LinkedIn", "https://www.linkedin.com/company/studio1hq/", "M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 1 0-4 0M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4l0-10"],
  ["X", "https://x.com/Studio1HQ", "M4 4l11.733 16h4.267l-11.733-16l-4.267 0M4 20l6.768-6.768m2.46-2.46l6.772-6.772"],
  ["GitHub", "https://github.com/Studio1HQ", "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2c2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2a4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0c-2.4-1.6-3.5-1.3-3.5-1.3a4.2 4.2 0 0 0-.1 3.2a4.6 4.6 0 0 0-1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6-.6 1.2-.5 2v3.5"],
  ["Instagram", "https://www.instagram.com/studio1_hq/", "M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4l0-8M9 12a3 3 0 1 0 6 0a3 3 0 0 0-6 0M16.5 7.5v.01"],
  ["Discord", DISCORD, "M8 12a1 1 0 1 0 2 0a1 1 0 0 0-2 0M14 12a1 1 0 1 0 2 0a1 1 0 0 0-2 0M15.5 17c0 1 1.5 3 2 3c1.5 0 2.833-1.667 3.5-3c.667-1.667.5-5.833-1.5-11.5c-1.457-1.015-3-1.34-4.5-1.5l-.972 1.923a11.913 11.913 0 0 0-4.053 0l-.975-1.923c-1.5.16-3.043.485-4.5 1.5c-2 5.667-2.167 9.833-1.5 11.5c.667 1.333 2 3 3.5 3c.5 0 2-2 2-3M7 16.5c3.5 1 6.5 1 10 0"],
  ["YouTube", "https://www.youtube.com/@studio1hq/", "M2 8a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-12a4 4 0 0 1-4-4v-8M10 9l5 3l-5 3l0-6"],
  ["DEV", "https://dev.to/studio1hq", "M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.64v1.3zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.66-2.52.74-.04c.4-.02.73 0 .73.04 0 .14-1.67 6.38-1.8 6.68z"],
];

const PARTS = ["sponsors", "overview", "tracks", "prizes", "schedule", "details"];
const COLUMNS: [title: string, links: [name: string, href: string][]][] = [
  ["the hack", PARTS.map((id) => [id, `/#${id}`])],
  ["take part", [["Register now", REGISTER_URL], ["Get your card", "/card"], ["Busbar track", "/pull-the-plug"], ["CybeDefend track", "/break-in"], ["Side quest", "/side-quest"], ["Updates on Luma", LUMA_URL], ["Discord community", DISCORD], ["Brand kit", "/kit"]]],
  ["archive", [["Buildathon 2026", "/buildathon-2026"]]], // past events, newest first; plain links, so each loads afresh with its own icon and styles
];

/** The newsletter as one link, like Discord: Substack's sign, what you get, its name. */
const News = () => (
  <a className="h2-news" href={NEWSLETTER} target="_blank" rel="noopener noreferrer">
    <i><svg viewBox="0 0 24 24" aria-hidden><path d="M22.54 8.24H1.46V5.41h21.08v2.83zM1.46 10.81V24L12 18.11 22.54 24V10.81H1.46zM22.54 0H1.46v2.84h21.08V0z" /></svg></i>
    <span><b>Read AI tutorials and stories</b><small>Daily AI Insights, on Substack</small></span>
    <svg viewBox="0 0 24 24" aria-hidden><path d="M7 17L17 7M8 7h9v9" /></svg>
  </a>
);

/** The footer of every page of the hack: its name and the newsletter on the left, one list of links under each heading on the right, then Studio1 and its accounts. */
export const Foot = () => (
  <footer className="h2-foot">
    <div>
      <header><p><Link href="/">new year’s hack<Year /></Link></p><News /></header>
      {COLUMNS.map(([title, links]) => (
        <nav key={title} aria-label={title}><h2>{title}</h2><ul>{links.map(([name, href]) => (
          <li key={name}>{title === "archive" ? <a href={href}>{name}</a> : href[0] === "/" ? <Link href={href}>{name}</Link> : href === REGISTER_URL ? <Register className="" /> : <a href={href} target="_blank" rel="noopener noreferrer">{name}</a>}</li>
        ))}</ul></nav>
      ))}
    </div>
    <section>
      <p>by <a href="https://www.studio1hq.com" aria-label="Studio1" target="_blank" rel="noopener noreferrer"><i /></a> © 2026</p>
      <ul aria-label="Studio1 on social media">{SOCIAL.map(([name, href, icon]) => (
        <li key={name}><a href={href} aria-label={name} title={name} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" className={name === "DEV" ? "is-solid" : undefined} aria-hidden><path d={icon} /></svg></a></li>
      ))}</ul>
    </section>
  </footer>
);

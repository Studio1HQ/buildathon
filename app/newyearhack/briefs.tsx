import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Command } from "./Command";

/** The words of the two test pages, linked from the cards under "prove it won't quit". Each is shown in both looks: its own page on the site (off-white and black) and one under /newyearhack (white and blue).
 *  Dates here are the ones already public on Luma, plus the first-test date. */
export type Brief = {
  slug: string; title: string; art: "lock" | "plug"; by: "CybeDefend" | "Busbar"; href: string; page: string; about: string;
  intro: ReactNode; ideas: [name: string, what: string][];
  how: ReactNode; start: ReactNode[]; pass: ReactNode[]; handIn: ReactNode[];
  early: string; quest: ReactNode[]; fair: ReactNode[];
};

/** CybeDefend: what the tool needs and says comes from its README and skill (github.com/CybeDefend/cybedefend). */
export const BREAK_IN: Brief = {
  slug: "break-in", title: "break in", art: "lock", by: "CybeDefend", href: "https://studio1.s.gy/cybedefend",
  page: "Break in: the CybeDefend test | New Year's Hack 2027",
  about: "Find a security hole in your own app, fix it and prove it with /cybedefend. What to build, what you need, how to pass and what to hand in.",
  intro: <>Find a real security hole in your own app, fix it and prove it. <mark>Works with any track, solo or as a team.</mark> Need a start? Here are four ideas.</>,
  ideas: [
    ["an app with logins and payments", "Keep every user’s data private."],
    ["your old project", "Make it safe enough to put online."],
    ["a pull request bot", "Check every change and send back the fix."],
    ["a college project wall", "Show every project that reached SHIP."],
  ],
  how: <>One command does the audit. <mark>You pass when NOT YET turns into SHIP.</mark></>,
  start: [
    "A coding agent that reads skills, such as Claude Code, Codex or Cursor",
    "Docker running, with Docker Compose 2.24.4 or later",
    "Git, Node.js and about 4 GB of memory",
    "Good Wi‑Fi: the first run downloads about 6 GB, so do it before kickoff",
    <>Install it with<Command>npx skills add CybeDefend/cybedefend -g</Command></>,
  ],
  pass: [
    <>Open your agent in your repo and type <code>/cybedefend</code>. It answers SHIP or NOT YET.</>,
    "NOT YET? Save a copy of that first report before you change anything.",
    "Fix what blocks and run it again. You pass when it says SHIP, even with smaller things left to fix.",
    "SHIP on the first run passes too: show what you tried and what stopped you. The CybeDefend prize needs a real flaw, found and fixed.",
  ],
  handIn: [
    <>Your first and last reports, sent privately with your entry. Each one is saved as <code>.cybedefend/out/audit-report.html</code></>,
    "The SHIP badge in your README. The last report gives you the line to paste.",
    "The flaw and the fix in your own words, even if your agent wrote the code",
    "Before and after in your demo video, once the flaw is fixed",
  ],
  early: "side quest: a head start",
  quest: [
    <>Run <code>/cybedefend</code> on one of your repos. It opens before kickoff, so your setup is done when building starts.</>,
    "Have your first report by 20 January.",
    "Save your fixes for the event: only work done from 16 to 31 January is scored.",
  ],
  fair: [
    "Attack only code you own or have written permission to test.",
    "Practice apps such as Juice Shop and VAmPI are for learning. They can’t win.",
    "Test payments and made‑up data only, never real people’s.",
    "Keep a flaw private until it’s fixed, in bot comments too.",
    "A flaw you planted yourself scores zero.",
  ],
};

/** Busbar: the steps come from its docs for version 1.5.5 (github.com/GetBusbar/busbar). */
export const PULL_THE_PLUG: Brief = {
  slug: "pull-the-plug", title: "pull the plug", art: "plug", by: "Busbar", href: "https://studio1.s.gy/busbar",
  page: "Pull the plug: the Busbar test | New Year's Hack 2027",
  about: "Switch off your app's main AI model and show it still works. What to build, what you need, how to pass and what to hand in.",
  intro: <>Switch off your app’s main AI model and show it still works. <mark>Works with any track, solo or as a team, if your app uses AI.</mark> Need a start? Here are four ideas.</>,
  ideas: [
    ["an app that stays up", "Keep answering when a model fails."],
    ["an agent with a budget", "Stop it before it overspends."],
    ["a voice or caption app", "Keep every delay short."],
    ["a big batch job", "Finish it even if a provider drops out."],
  ],
  how: <>One config file does the switching. <mark>You pass when the backup answers and your user sees no error.</mark></>,
  start: [
    <>Busbar. Mac and Linux:<Command>curl -fsSL https://getbusbar.com/install.sh | sh</Command>Windows: download it from GitHub or use Docker.</>,
    "Keys for two different AI providers. Gemini, Groq, OpenRouter and Mistral are all on Busbar’s list.",
    <>A <code>config.yaml</code> with both models in one pool. The builder at <a href="https://getbusbar.com/build" target="_blank" rel="noopener noreferrer">getbusbar.com/build</a> writes it for you.</>,
    "Your app pointed at Busbar: change its base URL and key.",
  ],
  pass: [
    <>Send a request, check your main model answers, and save a copy of Busbar’s <code>/stats</code>.</>,
    <>Switch the main model off: in <code>config.yaml</code>, set that provider’s <code>base_url</code> to <code>http://127.0.0.1:9</code> and restart Busbar.</>,
    "Send a few more requests. You pass when the backup answers them all with no error.",
    "Don’t use a wrong API key as the off switch: your user would see that error. Don’t cut a model off halfway through an answer: Busbar can only switch before the answer starts.",
  ],
  handIn: [
    <>Your <code>config.yaml</code>, with no keys in it</>,
    <><code>/stats</code> before and after: the main model failing, the backup answering</>,
    "Your demo video: main model on, main model off, app still working",
    "What you changed in your app, in your own words",
  ],
  early: "a head start",
  quest: [
    "Set up Busbar and your two keys before kickoff.",
    "Try the test by 20 January.",
    "Only work done from 16 to 31 January is scored.",
  ],
  fair: [
    "The switch has to be real. No answers written in advance.",
    "Switch off your own setup. Never flood a provider to make it fail.",
    "Keep keys out of your repo, config and video.",
  ],
};

/** Search engines get the version that the main page links to, at /pull-the-plug and /break-in. */
export function testMeta(b: Brief, home: "/newyearhack" | "/"): Metadata {
  const url = `/${b.slug}`, main = home === "/";
  const images = [{ url: main ? "/hack2/og.jpg" : "/newyearhack/og-mountain.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1, a hackathon to start the year building" }];
  return {
    title: { absolute: b.page }, description: b.about, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Studio1", title: b.page, description: b.about, url: main ? url : `${home}${url}`, images },
    twitter: { card: "summary_large_image", title: b.page, description: b.about, images },
  };
}

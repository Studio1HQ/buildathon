import type { Metadata } from "next";
import type { ReactNode } from "react";

/** The words of the two test pages, linked from the cards under "prove it won't quit". Each is shown in both looks: its own page on the site (off-white and black) and one under /newyearhack (white and blue).
 *  Dates here are the ones already public on Luma, plus the first-test date. */
export type Brief = {
  slug: string; title: string; art: "lock" | "plug"; by: "CybeDefend" | "Busbar"; href: string; page: string; about: string;
  intro: ReactNode; ideas: [name: string, what: string][];
  how: ReactNode; command: string; start: ReactNode[]; pass: ReactNode[]; handIn: ReactNode[];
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
    ["a college project wall", "Show every project that passed the test."],
  ],
  how: <>One command does the audit. <mark>You pass when no blockers are left.</mark></>,
  command: "npx skills add CybeDefend/cybedefend -g",
  start: [
    <><b>CybeDefend.</b> One command adds it to your coding agent.</>,
    <><b>A coding agent that reads skills,</b> such as Claude Code, Codex or Cursor</>,
    <><b>Docker running,</b> with Docker Compose 2.24.4 or later</>,
    <><b>Git, Node.js</b> and about 4 GB of memory</>,
    <><b>Good Wi‑Fi:</b> the first run downloads about 6 GB, so do it before kickoff</>,
  ],
  pass: [
    <><b>Open your agent in your repo</b> and type <code>/cybedefend</code>. It lists what blocks you, with a fix for each.</>,
    <><b>Save a copy of that first report</b> before you change anything.</>,
    <><b>Fix the blockers and run it again.</b> You pass when none are left, even with smaller things still to fix.</>,
    <><b>Passing on the first run counts too:</b> show what you tried and what stopped you. The CybeDefend prize needs a real flaw, found and fixed.</>,
  ],
  handIn: [
    <><b>Your first and last reports,</b> sent privately with your entry. Each one is saved as <code>.cybedefend/out/audit-report.html</code></>,
    <><b>The CybeDefend badge</b> in your README. The last report gives you the line to paste.</>,
    <><b>The flaw and the fix</b> in your own words, even if your agent wrote the code</>,
    <><b>Before and after</b> in your demo video, once the flaw is fixed</>,
  ],
  early: "side quest: a head start",
  quest: [
    <><b>Run <code>/cybedefend</code> on one of your repos.</b> It opens before kickoff, so your setup is done when building starts.</>,
    <><b>Have your first report</b> by 20 January.</>,
    <><b>Save your fixes for the event:</b> only work done from 16 to 31 January is scored.</>,
  ],
  fair: [
    <><b>Attack only code you own</b> or have written permission to test.</>,
    <><b>Practice apps such as Juice Shop and VAmPI</b> are for learning. They can’t win.</>,
    <><b>Test payments and made‑up data only,</b> never real people’s.</>,
    <><b>Keep a flaw private until it’s fixed,</b> in bot comments too.</>,
    <><b>A flaw you planted yourself</b> scores zero.</>,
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
  command: "curl -fsSL https://getbusbar.com/install.sh | sh",
  start: [
    <><b>Busbar.</b> One command installs it on Mac and Linux. On Windows, download it from GitHub or use Docker.</>,
    <><b>Keys for two different AI providers.</b> Gemini, Groq, OpenRouter and Mistral are all on Busbar’s list.</>,
    <><b>A <code>config.yaml</code></b> with both models in one pool. The builder at <a href="https://getbusbar.com/build" target="_blank" rel="noopener noreferrer">getbusbar.com/build</a> writes it for you.</>,
    <><b>Your app pointed at Busbar:</b> change its base URL and key.</>,
  ],
  pass: [
    <><b>Send a request,</b> check your main model answers, and save a copy of Busbar’s <code>/stats</code>.</>,
    <><b>Switch the main model off:</b> in <code>config.yaml</code>, set that provider’s <code>base_url</code> to <code>http://127.0.0.1:9</code> and restart Busbar.</>,
    <><b>Send a few more requests.</b> You pass when the backup answers them all with no error.</>,
    <><b>Don’t use a wrong API key</b> as the off switch: your user would see that error.</>,
    <><b>Don’t cut a model off halfway</b> through an answer: Busbar can only switch before the answer starts.</>,
  ],
  handIn: [
    <><b>Your <code>config.yaml</code>,</b> with no keys in it</>,
    <><b><code>/stats</code> before and after:</b> the main model failing, the backup answering</>,
    <><b>Your demo video:</b> main model on, main model off, app still working</>,
    <><b>What you changed in your app,</b> in your own words</>,
  ],
  early: "a head start",
  quest: [
    <><b>Set up Busbar and your two keys</b> before kickoff.</>,
    <><b>Try the test</b> by 20 January.</>,
    <><b>Only work done from 16 to 31 January</b> is scored.</>,
  ],
  fair: [
    <><b>The switch has to be real.</b> No answers written in advance.</>,
    <><b>Switch off your own setup.</b> Never flood a provider to make it fail.</>,
    <><b>Keep keys out</b> of your repo, config and video.</>,
  ],
};

/** Search engines get the version that the main page links to, at /pull-the-plug and /break-in. */
export function testMeta(b: Brief, home: "/newyearhack" | "/"): Metadata {
  const url = `/${b.slug}`, main = home === "/";
  const images = [{ url: main ? "/hack2/og.jpg" : "/newyearhack/og-mountain.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1, a hackathon to start the year building" }];
  return {
    title: { absolute: b.page }, description: b.about, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Studio1", title: b.page, description: b.about, url: main ? url : `${home}${url}`, images },
  };
}

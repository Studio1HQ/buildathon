import type { Metadata } from "next";
import type { ReactNode } from "react";

/** The words of the two test pages, linked from the cards under "prove it won't quit". They are plain instructions: exact settings and commands stand in the Markdown guides (../hack2/guides). Each is shown in both looks: its own page on the site (off-white and black) and one under /newyearhack (white and blue).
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
    <><b>Docker,</b> up to date and running</>,
    <><b>Git, Node.js</b> and about 4 GB of memory</>,
    <><b>Good Wi‑Fi.</b> The first run downloads about 6 GB, so do it before kickoff.</>,
  ],
  pass: [
    <><b>Start the check.</b> Open your agent in your project and type <code>/cybedefend</code>.</>,
    <><b>Save the first report</b> before you change anything. It lists what blocks you, with a fix for each.</>,
    <><b>Fix the blockers</b> by hand, or type <code>/cybedefend fix</code>.</>,
    <><b>Run the check again.</b> You pass when no blockers are left, even with smaller things still to fix.</>,
    <><b>Passed on the first run?</b> That counts too: show what you tried and what stopped you. The CybeDefend prize needs a real flaw, found and fixed.</>,
  ],
  handIn: [
    <><b>Your first and last reports,</b> sent privately with your entry</>,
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
  how: <>One settings file does the switching. <mark>You pass when the backup answers and your user sees no error.</mark></>,
  command: "curl -fsSL https://getbusbar.com/install.sh | sh",
  start: [
    <><b>Busbar.</b> One command installs it on Mac and Linux. On Windows, download it from GitHub or use Docker.</>,
    <><b>Keys for two different AI providers.</b> Gemini, Groq, OpenRouter and Mistral are all on Busbar’s list.</>,
    <><b>One settings file</b> that names your main model and your backup. <a href="https://getbusbar.com/build" target="_blank" rel="noopener noreferrer">Busbar’s builder</a> writes it for you.</>,
    <><b>Your app connected to Busbar,</b> so that every AI request goes through it</>,
  ],
  pass: [
    <><b>Use your app</b> and check that the main model answers. Save Busbar’s stats as your “before”.</>,
    <><b>Switch the main model off.</b> In the settings file, give it an address that doesn’t answer, then restart Busbar.</>,
    <><b>Use your app again,</b> a few times. You pass when the backup answers every request and no error shows.</>,
    <><b>Save the stats once more</b> as your “after”.</>,
    <><b>Don’t use a wrong key or cut an answer off halfway.</b> Your user would notice both.</>,
  ],
  handIn: [
    <><b>Your settings file,</b> with no keys in it</>,
    <><b>Busbar’s stats, before and after:</b> the main model failing, the backup answering</>,
    <><b>Your demo video:</b> main model on, main model off, app still working</>,
    <><b>What you changed in your app,</b> in your own words</>,
  ],
  early: "a head start",
  quest: [
    <><b>Set up Busbar and your two keys</b> before kickoff.</>,
    <><b>Try the test</b> by 20 January, then fix what breaks.</>,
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

import type { Metadata } from "next";
import type { ReactNode } from "react";

/** The words of the two track pages, linked from the cards under "choose your track". They are for everybody, so they are short and every technical word is explained. They are plain instructions: exact settings and commands stand in the Markdown guides (../hack2/guides). Each is shown in both looks: its own page on the site (off-white and black) and one under /newyearhack (white and blue).
 *  Dates here are the ones already public on Luma. */
export type Brief = {
  slug: string; title: string; art: "lock" | "plug"; by: "CybeDefend" | "Busbar"; href: string; page: string; about: string;
  intro: ReactNode; ideas: [name: string, what: string][];
  how: ReactNode; command: string; start: ReactNode[]; pass: ReactNode[]; handIn: ReactNode[];
  early: string; quest: ReactNode[]; fair: ReactNode[];
};

/** CybeDefend: what the tool needs and says comes from its README and skill (github.com/CybeDefend/cybedefend). */
export const BREAK_IN: Brief = {
  slug: "break-in", title: "break in", art: "lock", by: "CybeDefend", href: "https://studio1.s.gy/cybedefend",
  page: "Break in: the CybeDefend track | New Year's Hack 2027",
  about: "The CybeDefend track of New Year's Hack 2027: find the security holes in your own app and fix them. What to build, what you need, the steps and what to hand in.",
  intro: <>This is the CybeDefend track. Build any app, find its security holes with CybeDefend, and fix them. <mark>Works with any project, solo or as a team.</mark> Need a start? Here are four ideas.</>,
  ideas: [
    ["an app with logins and payments", "Keep every user’s data private."],
    ["your old project", "Make it safe enough to put online."],
    ["a pull request bot", "Check every change and send back the fix."],
    ["a college project wall", "Show every project that passed the check."],
  ],
  how: <>CybeDefend checks your code and lists the problems you must fix, called blockers. <mark>You’re done when no blockers are left.</mark></>,
  command: "npx skills add CybeDefend/cybedefend -g",
  start: [
    <><b>CybeDefend.</b> One command adds it to your coding agent.</>,
    <><b>A coding agent that can use skills,</b> such as Claude Code, Codex or Cursor</>,
    <><b>Docker,</b> up to date and running</>,
    <><b>Git, Node.js</b> and about 4 GB of memory</>,
    <><b>Good Wi‑Fi.</b> The first run downloads about 6 GB, so do it before kickoff.</>,
  ],
  pass: [
    <><b>Start the check.</b> Open your agent in your project and type <code>/cybedefend</code>.</>,
    <><b>Save the first report</b> before you change anything. It shows every blocker and how to fix it.</>,
    <><b>Fix the blockers</b> yourself, or type <code>/cybedefend fix</code> and let CybeDefend do it.</>,
    <><b>Run the check again</b> until no blockers are left. Smaller problems can stay.</>,
    <><b>No blockers on the first run?</b> That counts too: show what you tried and what stopped you. The CybeDefend prize needs a real flaw, found and fixed.</>,
  ],
  handIn: [
    <><b>Your first and last reports,</b> sent privately with your entry</>,
    <><b>The CybeDefend badge</b> in your README. The last report gives you the line to paste.</>,
    <><b>The flaw and the fix</b> in your own words, even if your agent wrote the code</>,
    <><b>Before and after</b> in your demo video, once the flaw is fixed</>,
  ],
  early: "side quest",
  quest: [
    <><b>Make cybersecurity part of your project.</b> Check your code with CybeDefend, fix what it finds, and you get a special extra prize. We’ll announce the prize soon.</>,
    <><b>Get ready early.</b> Try <code>/cybedefend</code> on one of your repos before kickoff, so everything is set up when building starts.</>,
    <><b>Save your fixes for the event.</b> Only work done from 16 to 31 January is scored.</>,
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
  page: "Pull the plug: the Busbar track | New Year's Hack 2027",
  about: "The Busbar track of New Year's Hack 2027: build an app that keeps working when its main AI model is switched off. What to build, what you need, the steps and what to hand in.",
  intro: <>This is the Busbar track. Build an app that keeps working when its main AI model is switched off. <mark>Works with any project that uses AI, solo or as a team.</mark> Need a start? Here are four ideas.</>,
  ideas: [
    ["an app that stays up", "Keep answering when a model fails."],
    ["an agent with a budget", "Stop it before it overspends."],
    ["a voice or caption app", "Keep every delay short."],
    ["a big batch job", "Finish it even if a provider drops out."],
  ],
  how: <>Busbar sits between your app and your AI models. If the main model fails, it switches to your backup. <mark>You’re done when the backup answers and your user sees no error.</mark></>,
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
    <><b>Use your app again,</b> a few times. You’re done when the backup answers every request and no error shows.</>,
    <><b>Save the stats once more</b> as your “after”.</>,
    <><b>Don’t use a wrong key or cut an answer off halfway.</b> Your user would notice both.</>,
  ],
  handIn: [
    <><b>Your settings file,</b> with no keys in it</>,
    <><b>Busbar’s stats, before and after:</b> the main model failing, the backup answering</>,
    <><b>Your demo video:</b> main model on, main model off, app still working</>,
    <><b>What you changed in your app,</b> in your own words</>,
  ],
  early: "start early",
  quest: [
    <><b>Set up Busbar and your two keys</b> before kickoff.</>,
    <><b>Build from 16 to 31 January.</b> Only work done on these days is scored.</>,
    <><b>Submit by 31 January,</b> 11:59 PM IST.</>,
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

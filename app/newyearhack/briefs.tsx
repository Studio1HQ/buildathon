import type { Metadata } from "next";
import type { ReactNode } from "react";

/** The words of the two track pages, linked from the cards under "choose your track". They are for everybody, so they are short and every technical word is explained. They are plain instructions: exact settings and commands stand in the Markdown guides (../hack2/guides). Each is shown in both looks: its own page on the site (off-white and black) and one under /newyearhack (white and blue).
 *  Dates here are the ones already public on Luma. */
export type Brief = {
  slug: string; title: string; art: "lock" | "plug" | "gift"; by: "CybeDefend" | "Busbar"; href: string; page: string; about: string;
  intro: ReactNode; ideas: [name: string, what: string][];
  how: ReactNode; command: string; start: ReactNode[]; pass: ReactNode[]; handIn: ReactNode[];
  early?: ReactNode[]; fair: ReactNode[];
};
/** What the side quest shares with the tracks. */
export type Head = Pick<Brief, "slug" | "title" | "art" | "by" | "href" | "page" | "about" | "intro">;

/** CybeDefend: what the tool needs and says comes from its README and skill (github.com/CybeDefend/cybedefend). */
export const BREAK_IN: Brief = {
  slug: "break-in", title: "break in", art: "lock", by: "CybeDefend", href: "https://studio1.s.gy/cybedefend",
  page: "Break in: the CybeDefend track | New Year's Hack 2027",
  about: "Break in, the CybeDefend track of New Year's Hack 2027: build an app, find its security holes before anyone else does, and fix them. Free, online and solo.",
  intro: <>Build an app, find its security holes before anyone else does, and fix them. <mark>Made with CybeDefend. Works with any project.</mark> Need a start? Here are four ideas.</>,
  ideas: [
    ["a shared bills app", "Flatmates see only their own payments."],
    ["your old project", "Make it safe enough to put online."],
    ["a pull request bot", "It checks every change."],
    ["a college project wall", "It shows the projects that passed the check."],
  ],
  how: <>Three steps show that your track works. <mark>You’re done when CybeDefend says that nothing blocks you any more.</mark></>,
  command: "npx skills add CybeDefend/cybedefend -g",
  start: [
    <><b>CybeDefend.</b> One command adds it to your coding agent.</>,
    <><b>A coding agent that can use skills,</b> such as Claude Code, Codex or Cursor</>,
    <><b>Docker,</b> up to date and running</>,
    <><b>Git, Node.js</b> and about 4 GB of memory</>,
    <><b>Good Wi‑Fi.</b> The first run downloads about 6 GB, so do it before kickoff.</>,
  ],
  pass: [
    <><b>Check your app.</b> Type <code>/cybedefend</code> in your coding agent. It lists your app’s security holes.</>,
    <><b>Save that first report,</b> then fix what blocks you. CybeDefend can do it for you: type <code>/cybedefend fix</code>.</>,
    <><b>Run it again,</b> and save the last report.</>,
  ],
  handIn: [
    <><b>Your first and last reports,</b> sent privately</>,
    <><b>The CybeDefend badge</b> in your README. The last report gives you the line to paste.</>,
    <><b>The flaw and the fix,</b> in your own words</>,
    <><b>Your track working</b> in your video of three minutes or less</>,
  ],
  fair: [
    <><b>Attack only code you own</b> or have written permission to test.</>,
    <><b>Practice apps such as Juice Shop and VAmPI</b> are for learning. They can’t win.</>,
    <><b>Test payments and made‑up data only,</b> never real people’s.</>,
    <><b>Keep a flaw private until it’s fixed,</b> in bot comments too. Your repo can stay private while you build, and goes public the day you submit.</>,
    <><b>A flaw you planted yourself</b> scores zero.</>,
  ],
};

/** The side quest has a page of its own, because its rules are not the track's: the same tool on any repo, a report instead of a fix, and an earlier last day. */
export const QUEST: Head & Pick<Brief, "how" | "command" | "start" | "pass"> & { know: ReactNode[]; send: ReactNode } = {
  slug: "side-quest", title: "side quest", art: "gift", by: "CybeDefend", href: BREAK_IN.href,
  page: "Side quest: check your repo with CybeDefend | New Year's Hack 2027",
  about: "The optional side quest of New Year's Hack 2027: run CybeDefend on any repo you own and send the report by 20 January. Nothing to fix, and it has its own swag.",
  intro: <>Run CybeDefend once on any repo you own, and send us the report <mark>by 20 January.</mark> You don’t have to fix anything. It’s optional, and the reward is swag.</>,
  how: <>CybeDefend works inside your coding agent and looks for security holes in your code. Try it before kickoff, so you’re set up when building starts. <mark>You’re done when you’ve sent us the report.</mark></>,
  command: BREAK_IN.command,
  start: [
    <><b>A repo you own.</b> An old project is fine.</>,
    <><b>A coding agent that can use skills,</b> such as Claude Code, Codex or Cursor</>,
    <><b>Docker,</b> up to date and running</>,
    <><b>Git, Node.js</b> and about 4 GB of memory</>,
    <><b>Good Wi‑Fi.</b> The first run downloads about 6 GB.</>,
  ],
  pass: [
    <><b>Install CybeDefend</b> with the command above.</>,
    <><b>Check your repo.</b> Open it in your coding agent and type <code>/cybedefend</code>. You get a report of what it found.</>,
    <><b>Send us that first report by 20 January.</b> It goes through <a href="#send-report">the form on this page.</a></>,
  ],
  send: <>Open <code>.cybedefend/out/audit-report.html</code> in your browser, press Print and save it as a PDF of up to 4 MB. Then send it with our form <mark>by 20 January, 11:59 PM IST.</mark></>,
  know: [
    <><b>You don’t have to fix anything here.</b> Only the Break in track asks for fixes, in your hackathon project.</>,
    <><b>Don’t post the report in public.</b> It can list holes that are still open.</>,
    <><b>Save your fixes for the hack.</b> Only work done from 16 January is scored.</>,
    <><b>Check only code you own</b> or have written permission to test.</>,
    <><b>The reward:</b> its own swag</>,
  ],
};

/** Busbar: the steps come from its docs for version 1.5.5 (github.com/GetBusbar/busbar). */
export const PULL_THE_PLUG: Brief = {
  slug: "pull-the-plug", title: "pull the plug", art: "plug", by: "Busbar", href: "https://studio1.s.gy/busbar",
  page: "Pull the plug: the Busbar track | New Year's Hack 2027",
  about: "Pull the plug, the Busbar track of New Year's Hack 2027: build an AI app that keeps working when its main AI model goes down. Free, online and solo.",
  intro: <>Build an AI app that keeps working when its main AI model goes down. <mark>Made with Busbar. Works with any project that uses AI.</mark> Need a start? Here are four ideas.</>,
  ideas: [
    ["an exam helper", "It still answers the night before."],
    ["live captions for class", "They don’t stop halfway."],
    ["a bill sorter", "It gets through the whole pile."],
    ["a shopping agent", "It stops before it overspends."],
  ],
  how: <>Busbar sits between your app and your AI models, and switches to a backup when the main one fails. <mark>You’re done when the backup answers every time and your user sees no error.</mark></>,
  command: "curl -fsSL https://getbusbar.com/install.sh | sh",
  start: [
    <><b>Busbar.</b> One command installs it on Mac and Linux. On Windows, download it from GitHub or use Docker.</>,
    <><b>Keys for two different AI providers.</b> Gemini, Groq, OpenRouter and Mistral are all on Busbar’s list.</>,
    <><b>One settings file</b> that names your main model and your backup. <a href="https://getbusbar.com/build" target="_blank" rel="noopener noreferrer">Busbar’s builder</a> writes it for you.</>,
    <><b>Your app connected to Busbar,</b> so that every AI request goes through it</>,
  ],
  pass: [
    <><b>Connect your app to Busbar</b> with two AI models, a main one and a backup.</>,
    <><b>Save Busbar’s stats,</b> then switch the main model off.</>,
    <><b>Use your app again,</b> and save the stats once more.</>,
  ],
  handIn: [
    <><b>Your settings file,</b> with no keys in it</>,
    <><b>Busbar’s stats</b> from before and after</>,
    <><b>What you changed,</b> in your own words</>,
    <><b>Your track working</b> in your video of three minutes or less</>,
  ],
  early: [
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
export function testMeta(b: Head, home: "/newyearhack" | "/"): Metadata {
  const url = `/${b.slug}`, main = home === "/";
  const images = [{ url: main ? "/hack2/og.jpg" : "/newyearhack/og-mountain.jpg", width: 1200, height: 630, alt: "New Year's Hack 2027 by Studio1, a hackathon to start the year building" }];
  return {
    title: { absolute: b.page }, description: b.about, alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Studio1", title: b.page, description: b.about, url: main ? url : `${home}${url}`, images },
  };
}

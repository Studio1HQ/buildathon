import { ABOUT, ENTER, FAQ, plain, RESOLUTIONS, RULES, SIDE_QUEST, STEPS, TRACKS, UPDATED } from "../hack2/facts";
import { LUMA_URL } from "../hack2/links";
import { site } from "@/lib/content";
import { abs } from "@/lib/seo";

// llms.txt: a plain summary for AI assistants and answer engines (llmstxt.org).
// Made from app/hack2/facts.ts, so it always matches the page. The Buildathon 2026 has its own at /buildathon-2026/llms.txt.
export const dynamic = "force-static";

const list = (of: string[]) => of.map((x) => `- ${x}`).join("\n");

export function GET() {
  const body = `# New Year's Hack 2027 by Studio1

> ${ABOUT}

This is the site of Studio1's hackathons, and New Year's Hack 2027 is the next one. Last updated: ${UPDATED}.

## Key facts

- Name: New Year's Hack 2027 (also written New Year's Hack 27)
- Organiser: Studio1 (also written Studio One), ${site.studioUrl}
- Dates: 16 to 31 January 2027. Projects are due by 31 January, 11:59 PM IST
- Where: online, so anyone can join from anywhere
- Cost: free
- Who can join: anyone, solo or in a team of up to four
- Sign up: RSVP on Luma, ${LUMA_URL}
- In partnership with: Busbar and CybeDefend. Supported by: Anchor Browser. In kind: One Forms
- Contact: ${site.contact}

## The idea: pick your resolution

Build any project you like. These three ideas help you choose:

${list(RESOLUTIONS.map(([name, , what]) => `${name}: ${what}`))}

## Tracks

There are two tracks, and every project uses at least one of them. ${ENTER}

${TRACKS.map((t) => `- [${t.name}](${abs(t.brief)}), by ${t.by}: ${t.what}`).join("\n")}

## Side quest

${SIDE_QUEST} More: ${abs("/break-in#side-quest")}

## Anchor Browser

Anchor Browser lets AI use the web in your project: write a task in plain English, and it opens a real browser in the cloud and does it, such as ordering supplies, filling in forms or collecting prices. Everyone who builds gets $100 in credits, and projects built with it can win exciting prizes.

## How it goes

${STEPS.map(([name, , what], i) => `${i + 1}. ${name}: ${what}`).join("\n")}

## Questions and answers

${FAQ.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Rules

${list(RULES)}

## Pages

- [New Year's Hack 2027](${abs("/")}): the idea, tracks, prizes, side quest, schedule, judging and rules
- [Pull the plug](${abs("/pull-the-plug")}): the Busbar track, with what to build, what you need, the steps and what to hand in
- [Break in](${abs("/break-in")}): the CybeDefend track, with what to build, what you need, the steps and what to hand in
- [Make your hack card](${abs("/card")}): a participant card with your photo and resolution, as a GIF or PNG

## Past event

- [${site.name} ${site.edition}](${abs("/buildathon-2026")}): Studio1's hybrid hackathon in Kolkata, 12 to 26 December 2026. It is over; its facts and final results are in ${abs("/buildathon-2026/llms.txt")}
`;
  return new Response(plain(body), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

import { ABOUT, FAQ, plain, RULES, STEPS, TESTS, TRACKS, UPDATED } from "../hack2/facts";
import { LUMA_URL } from "../hack2/links";
import { site, sponsors, tierLabel } from "@/lib/content";
import { abs } from "@/lib/seo";

// llms.txt: a plain summary for AI assistants and answer engines (llmstxt.org).
// New Year's Hack comes from app/hack2/facts.ts and the Buildathon 2026 from lib/content.ts, so it always matches the site.
export const dynamic = "force-static";

const list = (of: string[]) => of.map((x) => `- ${x}`).join("\n");

export function GET() {
  const body = `# New Year's Hack 2027 by Studio1

> ${ABOUT}

This is the site of Studio1's hackathons. New Year's Hack 2027 is the next one. The last one, ${site.name} ${site.edition}, is over and its final results are out. Last updated: ${UPDATED}.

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

## Tracks

${list(TRACKS.map(([name, , what]) => `${name}: ${what}`))}

## Sponsored tests

Pass one to enter, or both for extra points. If you fail, fix it and try again.

${TESTS.map((t) => `- [${t.name}](${abs(t.brief)}), by ${t.by}: ${t.what}`).join("\n")}

## How it goes

${STEPS.map(([name, what], i) => `${i + 1}. ${name}: ${what}`).join("\n")}

## Questions and answers

${FAQ.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Rules

${list(RULES)}

## Pages

- [New Year's Hack 2027](${abs("/")}): the tracks, tests, prizes, schedule, judging and rules
- [Pull the plug](${abs("/pull-the-plug")}): the Busbar test, with what to build, what you need, how to pass and what to hand in
- [Break in](${abs("/break-in")}): the CybeDefend test, with what to build, what you need, how to pass and what to hand in
- [Make your hack card](${abs("/card")}): a participant card with your photo and resolution, as a GIF or PNG

## Past event: ${site.name} ${site.edition}

- What: a free hybrid hackathon in Kolkata, India, for teams of two
- When: 12 to 26 December 2026. It is over, and registration and submissions are closed
- Final day: 26 December 2026 at ${site.venue.name}, ${site.venue.area}
${sponsors.map((s) => `- ${tierLabel[s.tier]}: ${s.name}${s.href ? ` (${s.href})` : ""}`).join("\n")}

- [Final results](${abs("/leaderboard")}): the winning teams, best tracks, best feedback and the top 30 of the online round
- [About ${site.name} ${site.edition}](${abs("/2026")}): format, dates, judges and mentors, sponsors and FAQ
- [Problem statements](${abs("/problem-statements")}): the six tracks and their full briefs
- [Rule book](${abs("/rulebook")}): the challenge, quickstart, what to submit and judging
- [Hacker guide](${abs("/guide")}): the final day in Barrackpore
- [Hall of fame](${abs("/hall-of-fame")}): posts from the teams
- [Sponsors](${abs("/sponsors")}) and [community partners](${abs("/community-partners")})
`;
  return new Response(plain(body), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

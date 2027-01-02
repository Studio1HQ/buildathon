import { ABOUT, BONUS, ENTER, EXTRAS, FAQ, FIVE, HAND_IN, plain, RESOLUTIONS, RULES, SIDE_QUEST, STEPS, THEMES, TRACKS, UPDATED, WHICH } from "../hack2/facts";
import { LUMA_URL, NEWSLETTER, QUEST_FORM, REGISTER_URL, SANDBOX_FORM } from "../hack2/links";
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
- Who can join: anyone. It is solo only, with no teams
- Register: registration is live. Fill in the form, ${REGISTER_URL}
- Updates: on Luma, ${LUMA_URL}. Joining there does not register you
- In partnership with: Busbar and CybeDefend. Supported by: Anchor Browser and Sandcovery. In kind: One Forms
- Newsletter, AI tutorials and stories: ${NEWSLETTER}
- Free sandbox hours from Sandcovery for up to 100 selected participants: https://forms.studio1hq.com/f/${SANDBOX_FORM}
- Brand kit for community partners (logos, posters and a message to copy): ${abs("/kit")}
- Contact: ${site.contact}

## Five steps to take part

${FIVE.map(([name, what], i) => `${i + 1}. ${name}: ${what}`).join("\n")}

${EXTRAS}

## Themes: pick your resolution

${THEMES}

${list(RESOLUTIONS.map(([name, , what]) => `${name}: ${what}`))}

## Main tracks

${ENTER} ${WHICH}

${TRACKS.map((t) => `- [${t.name}](${abs(t.brief)}), made with ${t.by}: ${t.what}`).join("\n")}

## Side quest (optional)

${SIDE_QUEST} Send the report here: https://forms.studio1hq.com/f/${QUEST_FORM}. More: ${abs("/side-quest")}

## Bonus track (optional): ${BONUS.name}

Made with Anchor Browser, a real browser in the cloud for AI agents. ${BONUS.what} ${BONUS.credits} ${BONUS.prize} It does not replace a main track.

## How it goes

${STEPS.map(([name, , what], i) => `${i + 1}. ${name}: ${what}`).join("\n")}

## Questions and answers

${FAQ.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## What to submit

${list(HAND_IN)}

## Rules

${list(RULES)}

## Pages

- [New Year's Hack 2027](${abs("/")}): the idea, tracks, prizes, side quest, schedule, judging and rules
- [Pull the plug](${abs("/pull-the-plug")}): the Busbar track, with what to build, what you need, the steps and what to hand in
- [Break in](${abs("/break-in")}): the CybeDefend track, with what to build, what you need, the steps and what to hand in
- [Side quest](${abs("/side-quest")}): one CybeDefend check of any repo you own, with what you need and the steps. Reports are due by 20 January
- [Make your hack card](${abs("/card")}): a participant card with your photo and resolution, as a GIF or PNG

## Past event

- [${site.name} ${site.edition}](${abs("/buildathon-2026")}): Studio1's hybrid hackathon in Kolkata, 12 to 26 December 2026. It is over; its facts and final results are in ${abs("/buildathon-2026/llms.txt")}
`;
  return new Response(plain(body), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

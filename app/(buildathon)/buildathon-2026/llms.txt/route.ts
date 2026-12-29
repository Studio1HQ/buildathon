import { faq, site, sponsors, tierLabel, timeline } from "@/lib/content";
import { awards, finalsOut } from "@/lib/finalResults";
import { abs } from "@/lib/seo";

// A plain summary of the Buildathon 2026 for AI assistants and answer engines (llmstxt.org). New Year's Hack has its own at /llms.txt.
// Built from lib/content.ts and lib/finalResults.ts, so it always matches the pages.
export const dynamic = "force-static";

const page = (path = "") => abs(`/buildathon-2026${path}`);

export function GET() {
  const body = `# ${site.name} ${site.edition} by Studio1

> ${site.description}

The event is over: registration and submissions are closed${finalsOut ? ", and the final results are out" : ""}. Studio1's next hackathon is New Year's Hack 2027: ${abs("/")}

## Key facts

- Name: ${site.name} ${site.edition} by Studio1
- Organiser: Studio1 (also written Studio One), ${site.studioUrl}
- Dates: ${site.dateLine}
- Format: hybrid. Round one was online; the final build and demo day was in person
- Final day: 26 December 2026 at ${site.venue.name} (RERF), ${site.venue.area}
- Team size: 2 members per team
- Cost: free
- Who could join: students, professionals and hobbyists
${sponsors.map((s) => `- ${tierLabel[s.tier]}: ${s.name}${s.href ? ` (${s.href})` : ""}`).join("\n")}
- Contact: ${site.contact}
${finalsOut ? `\n## Final results\n\n${awards.map((a) => `- ${a.place}: ${a.who}`).join("\n")}\n` : ""}
## Dates (${site.edition})

${timeline.map((t) => `- ${t.date}: ${t.title}`).join("\n")}

## Questions and answers

${faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Pages

- [About ${site.name} ${site.edition}](${page()}): format, dates, judges and mentors, sponsors and FAQ
- [Final results](${page("/leaderboard")}): the winning teams, best tracks, best feedback and the top 30 of the online round
- [Problem statements](${page("/problem-statements")}): the six tracks and their full briefs
- [Rule book](${page("/rulebook")}): the challenge, quickstart, what to submit and judging
- [Hacker guide](${page("/guide")}): the final day in Barrackpore
- [Hall of fame](${page("/hall-of-fame")}): posts from the teams
- [Sponsors](${page("/sponsors")}) and [community partners](${page("/community-partners")})
- [Certificates](${abs("/certificate")}): find and verify a certificate
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

import { faq, facts, site, sponsors, tierLabel, timeline } from "@/lib/content";
import { abs } from "@/lib/seo";

// llms.txt: a plain summary for AI assistants and answer engines (llmstxt.org).
// Built from lib/content.ts, so it always matches the site.
export const dynamic = "force-static";

export function GET() {
  const fact = (k: string) => facts.find((f) => f.k.toLowerCase().includes(k))?.v ?? "To be announced";
  const body = `# ${site.name} ${site.edition} by Studio1

> ${site.description}

## Key facts

- Name: ${site.name} ${site.edition} by Studio1
- Organiser: Studio One (also written Studio1)
- Dates: ${site.dateLine}
- Format: hybrid. Round one is online; the final build and demo day is in person.
- Team size: 2 members per team
- Cost: free to register
- Who can join: students, professionals and hobbyists
- Registration deadline: ${site.registrationDeadline} 2026
- Offline final day venue: ${site.venue.name} (RERF), ${site.venue.area}. Map: ${site.venue.mapsUrl}
- Final day: 26 December 2026, 10 AM to 5 PM IST, closing ceremony at 5 PM
- Problem statements: live (${abs("/problem-statements")})
- Project submissions: live, open till ${site.registrationDeadline} 2026 (${site.submitUrl})
- Note: ${site.provisional}
- Prize pool: ${fact("prize")} in prizes and swag, plus career opportunities (Studio1 is hiring)
${sponsors.map((s) => `- ${tierLabel[s.tier]}: ${s.name}${s.href ? ` (${s.href})` : ""}`).join("\n")}
- Contact: ${site.contact}

## Dates (${site.edition})

${timeline.map((t) => `- ${t.date}: ${t.title}`).join("\n")}

## FAQ

${faq.map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Links

- [New Year's Hack 2027](${abs("/")}): Studio1's next event, a free online buildathon from 16 to 31 January 2027
- [Buildathon ${site.edition}](${abs("/2026")}): about, format, key dates, judges and mentors, sponsors, FAQ
- [Community partners](${abs("/community-partners")}): our community partners (applications closed)
- [Sponsors](${abs("/sponsors")}): our sponsors (applications closed)
- [Register](${site.registerUrl}): registration form (Google Form)
- [Submit your project](${site.submitUrl}): project submission form (Google Form)
- [Problem statements](${abs("/problem-statements")}): the six tracks and their full briefs
- [Grand Finale hacker guide](${abs("/guide")}): how to reach the venue on 26 December, agenda, what to bring, rules, judging and contacts
- [Rule book](${abs("/rulebook")}): the challenge and its two paths (Geniffy inside a product, or Geniffy across coding agents), quickstart, agent prompts, what to demonstrate and submit, judging and troubleshooting
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

import { BUSBAR, CYBEDEFEND, LUMA_URL } from "./links";

/** The words of New Year's Hack in one place. The main page shows them, and its facts for search engines (schema.org) and llms.txt are made of them, so the three never say different things.
 *  Only dates that are already public on Luma, plus the first-test date. Workshops and demo day wait until theirs are announced, and prizes until they are revealed: the repo is public. */
export const TITLE = "New Year's Hack 2027: a free online hackathon by Studio1";
export const ABOUT = "A free two-week online hackathon by Studio1, 16 to 31 January 2027. Open to anyone: finish an old project or start a new one, alone or in a team of up to four.";
export const KEYWORDS = ["New Year's Hack", "New Year's Hack 2027", "Studio1", "online hackathon", "free hackathon", "hackathon January 2027", "hackathon India", "AI hackathon", "solo hackathon"];
/** The day these words last changed, for search engines. */
export const UPDATED = "2026-12-30";

export const TRACKS = [
  ["finally finish it", "tick", "Bring back a project you abandoned, like an old college project."],
  ["build it for someone", "heart", "Solve one real person’s problem, like running your parents’ shop."],
  ["never do it by hand again", "gears", "Give your most boring task to AI, like sorting bills."],
];
export const TESTS = [
  { name: "pull the plug", what: "Switch off your main AI model. Your\u00a0app\u00a0should keep working on a backup.", by: "Busbar", href: BUSBAR, brief: "/pull-the-plug" },
  { name: "break in", what: "Find a security hole in your own app with /cybedefend, fix it, and run it again until it passes.", by: "CybeDefend", href: CYBEDEFEND, brief: "/break-in" },
];
export const STEPS = [
  ["sign up", "Join solo, or with a team of up to four."],
  ["workshops", "See both tests done live."],
  ["kickoff", "16 January. Building starts."],
  ["first test", "Try it by 20 January, then fix what breaks."],
  ["submit", "By 31 January, 11:59 PM IST."],
  ["demo day", "Finalists show their work live."],
];
export const SCORES = ["It solves a real problem for a real user.", "It passes a test, and does better still if it passes both.", "It uses Busbar or CybeDefend well.", "Its demo is clear.", "Its write‑up is clear."];
export const HAND_IN = [
  "Your project’s name, a one‑line pitch and your track",
  "A public repo with a README that a stranger can run",
  "A demo video, three minutes or less, that shows the test",
  "Proof of your test: Busbar’s config and its /stats before and after, or your first and last CybeDefend reports and the CybeDefend badge in your README",
  "A live link, if you have one",
];
export const RULES = [
  "One entry per person or team. The team is final once you submit.",
  "Old projects are welcome if you tell us what existed before the event. Only work done from 16 to 31 January is scored.",
  "Attack only code you own or have written permission to test. Practice apps such as Juice Shop can’t win.",
  "If you find a flaw in someone else’s project, tell its maintainers privately. A flaw you planted yourself scores zero.",
  "Keep keys, personal data and unfixed flaws out of your repo, logs and video. Use test payments and made‑up data.",
];

/** Text for machines: plain apostrophes, spaces and hyphens. */
export const plain = (s: string) => s.replace(/[\u2018\u2019]/g, "'").replace(/\u00a0/g, " ").replace(/\u2011/g, "-");
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** What people ask search engines and AI assistants about the hack. Every answer stands on the main page. */
export const FAQ = ([
  ["What is New Year's Hack 2027?", "New Year's Hack is a free, two-week hackathon by Studio1, open to anyone. You finish an old project or start a new one, alone or in a team of up to four."],
  ["When is New Year's Hack 2027?", "From 16 to 31 January 2027. Building starts on 16 January, and projects are due by 31 January, 11:59 PM IST."],
  ["What does it cost, and who can join?", "It is free and open to anyone. You can join solo or with a team of up to four."],
  ["How do I sign up?", `RSVP on Luma: ${LUMA_URL}`],
  ["What can I build?", `Pick one of three tracks. ${TRACKS.map(([name, , what]) => `${cap(name)}: ${what}`).join(" ")}`],
  ["Can I bring an old project?", RULES[1]],
  ["What are the sponsored tests?", `Pass one sponsored test to enter, or both for extra points. ${TESTS.map((t) => `${cap(t.name)}, by ${t.by}: ${t.what}`).join(" ")} If you fail, fix it and try again.`],
  ["How are projects judged?", SCORES.join(" ")],
  ["What do I hand in?", `${HAND_IN.join("; ")}.`],
  ["What can I win?", "There are four ways to win: overall winner, best use of Busbar, best use of CybeDefend and five best videos. The amounts are to be revealed. Everyone who builds gets $100 in Anchor Browser credits."],
] as [question: string, answer: string][]).map(([q, a]) => ({ q, a: plain(a) }));

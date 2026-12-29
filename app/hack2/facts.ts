import { BUSBAR, CYBEDEFEND, LUMA_URL } from "./links";

/** The words of New Year's Hack in one place. The main page shows them, and its facts for search engines (schema.org) and llms.txt are made of them, so the three never say different things.
 *  Only dates that are already public on Luma. Workshops and demo day wait until theirs are announced, and prizes until they are revealed: the repo is public. */
export const TITLE = "New Year's Hack 2027: a free online hackathon by Studio1";
export const ABOUT = "A free two-week online hackathon by Studio1, 16 to 31 January 2027. Open to anyone: finish an old project or start a new one, alone or in a team of up to four.";
export const KEYWORDS = ["New Year's Hack", "New Year's Hack 2027", "Studio1", "online hackathon", "free hackathon", "hackathon January 2027", "hackathon India", "AI hackathon", "solo hackathon"];
/** The day these words last changed, for search engines. */
export const UPDATED = "2026-12-30";

/** The idea of the hack: three ways to pick a project. Not the tracks, which are the two partners' below. */
export const RESOLUTIONS = [
  ["finally finish it", "tick", "Bring back a project you abandoned, like an old college project."],
  ["build it for someone", "heart", "Solve one real person’s problem, like running your parents’ shop."],
  ["never do it by hand again", "gears", "Give your most boring task to AI, like sorting bills."],
];
/** The two tracks, in plain words: what each is for. */
export const TRACKS = [
  { name: "Busbar track", what: "For apps that keep working when an AI model fails. If the main model goes down, Busbar switches to a backup.", by: "Busbar", href: BUSBAR, brief: "/pull-the-plug" },
  { name: "CybeDefend track", what: "For apps that are safe to use. CybeDefend finds the security holes in your code and shows you how to fix them.", by: "CybeDefend", href: CYBEDEFEND, brief: "/break-in" },
];
export const ENTER = "One is enough to enter. Both earn extra points.";
export const SIDE_QUEST = "A bonus for projects that take cybersecurity seriously. Check your code with CybeDefend, fix what it finds and get a special prize.";
/** Each step with its film (public/hack2/steps). */
export const STEPS = [
  ["sign up", "signup", "Join solo, or with a team of up to four."],
  ["workshops", "workshops", "See how both tracks work, live."],
  ["kickoff", "kickoff", "16 January. Building starts."],
  ["build and test", "firsttest", "Make your project and complete your track."],
  ["submit", "submit", "By 31 January, 11:59 PM IST."],
  ["demo day", "demoday", "Finalists show their work live."],
];
export const SCORES = ["It solves a real problem for a real user.", "It completes a track, and does better still if it completes both.", "It uses Busbar or CybeDefend well.", "Its demo is clear.", "Its write‑up is clear."];
export const HAND_IN = [
  "Your project’s name, a one‑line pitch and your track",
  "A public repo, with a README that helps a stranger run your project",
  "A demo video, three minutes or less, that shows your track working",
  "Proof of your track: Busbar’s settings file and its stats from before and after, or your first and last CybeDefend reports and the CybeDefend badge in your README",
  "A live link, if you have one",
];
export const RULES = [
  "One entry per person or team. The team is final once you submit.",
  "Old projects are welcome if you tell us what existed before the event. Only work done from 16 to 31 January is scored.",
  "Attack only code you own or have written permission to test. Practice apps such as Juice Shop can’t win.",
  "If you find a flaw in someone else’s project, tell its maintainers privately. A flaw you planted yourself scores zero.",
  "Keep keys, personal data and unfixed flaws out of your repo, logs and video. Use test payments and made‑up data.",
];

/** The update on top of every page of the hack (News.tsx): what it is, the way in, and the form that it opens. The sentence about it is for search engines and AI assistants. */
export const NEWS = { title: "Call for Judges", text: "Help choose the winners of New Year’s Hack 2027. Judging is online and starts after 31 January.", go: "Apply now", form: "FaOcC95PfJ8" };

/** Text for machines: plain apostrophes, spaces and hyphens. */
export const plain = (s: string) => s.replace(/[\u2018\u2019]/g, "'").replace(/\u00a0/g, " ").replace(/\u2011/g, "-");
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** What people ask search engines and AI assistants about the hack. Every answer stands on the main page. */
export const FAQ = ([
  ["What is New Year's Hack 2027?", "New Year's Hack is a free, two-week hackathon by Studio1, open to anyone. You finish an old project or start a new one, alone or in a team of up to four."],
  ["When is New Year's Hack 2027?", "From 16 to 31 January 2027. Building starts on 16 January, and projects are due by 31 January, 11:59 PM IST."],
  ["What does it cost, and who can join?", "It is free and open to anyone. You can join solo or with a team of up to four."],
  ["How do I sign up?", `RSVP on Luma: ${LUMA_URL}`],
  ["What can I build?", `Anything you like. Then pick the track that fits: Busbar, CybeDefend or both. Three ideas help you choose. ${RESOLUTIONS.map(([name, , what]) => `${cap(name)}: ${what}`).join(" ")}`],
  ["Can I bring an old project?", RULES[1]],
  ["What are the tracks?", `There are two tracks: Busbar and CybeDefend. ${ENTER} ${TRACKS.map((t) => `${t.name}: ${t.what}`).join(" ")}`],
  ["What is the side quest?", SIDE_QUEST],
  ["What do I get from Anchor Browser?", "Everyone who builds gets $100 in Anchor Browser credits, and projects built with it can win exciting prizes. Anchor Browser is a real browser in the cloud for AI agents. Give one a task in plain English, and it opens the website, clicks and fills in forms."],
  ["How are projects judged?", SCORES.join(" ")],
  ["How can I become a judge?", `${NEWS.text} Apply with this form: https://forms.studio1hq.com/f/${NEWS.form}`],
  ["What do I hand in?", `${HAND_IN.join("; ")}.`],
  ["What can I win?", "There are prizes for the overall winner, the best use of Busbar, the best use of CybeDefend and the five best videos. The amounts are to be revealed. There is also a side quest with CybeDefend, and everyone who builds gets $100 in Anchor Browser credits."],
] as [question: string, answer: string][]).map(([q, a]) => ({ q, a: plain(a) }));

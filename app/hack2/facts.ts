import { BUSBAR, CYBEDEFEND, LUMA_URL, REGISTER_URL, SANDBOX_FORM } from "./links";

/** The words of New Year's Hack in one place. The main page shows them, and its facts for search engines (schema.org) and llms.txt are made of them, so the three never say different things.
 *  Only dates that are already public on Luma. Workshops and demo day wait until theirs are announced, and prizes until they are revealed: the repo is public. */
export const TITLE = "New Year's Hack 2027: a free online hackathon by Studio1";
export const ABOUT = "A free two-week online solo hackathon by Studio1, 16 to 31 January 2027. Open to all, students, professionals and builders: finish an old project or start a new one, on your own.";
export const KEYWORDS = ["New Year's Hack", "New Year's Hack 2027", "Studio1", "online hackathon", "free hackathon", "hackathon January 2027", "hackathon India", "AI hackathon", "solo hackathon"];
/** The day these words last changed, for search engines. */
export const UPDATED = "2027-01-02";

/** How to take part in short, for the questions, search engines and AI assistants. On the page these words are part of STEPS. */
export const FIVE = [
  ["Register", "Fill in the registration form. It takes about two minutes."],
  ["Pick a theme", "Finish an old project, build for someone, or hand a boring task to AI."],
  ["Choose a main track", "Pull the plug or Break in. One is enough. Do both for extra points."],
  ["Build it", "From 16 to 31 January 2027. Follow your track’s three steps to show that it works."],
  ["Submit", "Send your repo, a short video and your proof by 31 January, 11:59 PM IST."],
];
export const EXTRAS = "Optional extras: a side quest with its own swag, and a bonus track with its own prize.";
/** The three themes help to decide what to build. They are never called tracks: those are the two below. */
export const RESOLUTIONS = [
  ["finally finish it", "tick", "Bring back a project you abandoned, like an old college project."],
  ["build it for someone", "heart", "Solve one real person’s problem, like running your parents’ shop."],
  ["never do it by hand again", "gears", "Give your most boring task to AI, like sorting bills."],
];
export const THEMES = "Pick a theme. It helps you decide what to build. New and old projects are both welcome.";
/** The two main tracks, in plain words. */
export const TRACKS = [
  { name: "Pull the plug", what: "Build an AI app that keeps working when its main AI model goes down.", by: "Busbar", href: BUSBAR, brief: "/pull-the-plug" },
  { name: "Break in", what: "Build an app, find its security holes before anyone else does, and fix them.", by: "CybeDefend", href: CYBEDEFEND, brief: "/break-in" },
];
export const ENTER = "Pick one, or do both for extra points.", WHICH = "Does your app use AI? Take either one. No AI? Take Break in.";
/** The two extras. Nobody needs them to enter or to win. */
export const BONUS = {
  name: "Let it browse", what: "Let your app use the web like a person does. Write a task in plain English, and Anchor Browser does it in a real browser in the cloud.",
  credits: "Claim your $100 in credits when you register.", prize: "There’s a special prize for the best use of Anchor Browser.",
};
export const SIDE_QUEST = "Check your repo early, so you’re set up when building starts. Run CybeDefend once on any repo you own, and send us the report with our form by 20 January. You don’t have to fix anything, and it has its own swag.";
/** Sandcovery's offer, shown with the prizes. It has a form of its own. */
export const SANDBOX = "Cloud sandboxes from Sandcovery for your project. We pick up to 100 participants, 18 or older.";
/** Each step with its film (public/hack2/steps). */
export const STEPS = [
  ["register", "signup", "Fill in the registration form. It takes about two minutes."],
  ["workshops", "workshops", "See both tracks live, and pick a theme for your project."],
  ["kickoff", "kickoff", "16 January. Choose your track and start building. One is enough."],
  ["build and test", "firsttest", "Follow your track’s three steps to show that it works."],
  ["submit", "submit", "Send your repo, a short video and your proof by 31 January, 11:59 PM IST."],
  ["demo day", "demoday", "Finalists show their work live."],
];
export const SCORES = ["It solves a real problem for a real user.", "It completes a track, and does better still if it completes both.", "It uses Busbar or CybeDefend well.", "Its demo is clear.", "Its write‑up is clear."];
export const HAND_IN = [
  "Your project’s name, one line about it, your theme and your track",
  "Your repo, with a README that helps a stranger run it (it can stay private while you build, and goes public the day you submit)",
  "A video of three minutes or less that shows your track working, and Anchor Browser if you used it",
  "Pull the plug: your settings file with no keys in it, the stats from before and after, and what you changed in your own words",
  "Break in: your first and last reports, sent privately, the CybeDefend badge in your README, and the flaw and fix in your own words",
  "A live link, if you have one",
];
export const RULES = [
  "Solo only: one person, one project, one entry.",
  "Only work done from 16 to 31 January is scored.",
  "Attack only code you own or have written permission to test. Practice apps such as Juice Shop can’t win.",
  "Found a flaw in someone else’s project? Tell its maintainers privately.",
  "A flaw you planted yourself scores zero.",
  "Keep keys, personal data and unfixed flaws out of your repo, logs and video. Use test payments and made‑up data.",
];
export const ANSWERS: [question: string, answer: string][] = [
  ["Is joining on Luma enough?", "No. Luma is for updates. To take part, fill in the registration form."],
  ["Can I join as a team?", "No. This hackathon is solo only."],
  ["Can I bring an old project?", "Yes. Tell us what existed before 16 January."],
  ["Can I enter with only Anchor Browser?", "No. Add it to a project that does Pull the plug or Break in."],
  ["What if CybeDefend finds nothing the first time?", "It counts. Show what you tried and what stopped you. The CybeDefend prize needs a real flaw, found and fixed."],
  ["Who gets free sandbox hours from Sandcovery?", "Up to 100 selected participants, 18 or older. Apply with the Sandcovery form under the prizes."],
  ["Where do I send my side quest report?", "On the side quest page. Save the report as a PDF, and send it with the form there by 20 January, 11:59 PM IST."],
  ["What if I don’t win?", "You still get $100 in Anchor Browser credits. Claim them when you register."],
];

/** The judges form: the words of its link on the first screen, and the sentence about it for the questions, search engines and AI assistants. */
export const JUDGE = { text: "Help choose the winners of New Year’s Hack 2027. Judging is online and starts after 31 January.", go: "Apply as a hackathon judge", form: "FaOcC95PfJ8" };

/** Text for machines: plain apostrophes, spaces and hyphens. */
export const plain = (s: string) => s.replace(/[\u2018\u2019]/g, "'").replace(/\u00a0/g, " ").replace(/\u2011/g, "-");
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** What people ask search engines and AI assistants about the hack. Every answer stands on the main page. */
export const FAQ = ([
  ["What is New Year's Hack 2027?", "New Year's Hack is a free, two-week online solo hackathon by Studio1, open to all: students, professionals and builders. You finish an old project or start a new one, on your own."],
  ["When is New Year's Hack 2027?", "From 16 to 31 January 2027. Building starts on 16 January, and projects are due by 31 January, 11:59 PM IST."],
  ["What does it cost, and who can join?", "It is free, online and open to all: students, professionals and builders. It is a solo hackathon, so everyone joins on their own and there are no teams."],
  ["How do I register?", `Fill in the registration form (${REGISTER_URL}). It takes about two minutes. Luma (${LUMA_URL}) is for updates, so joining there is not enough on its own.`],
  ["How do I take part?", FIVE.map(([name, what], i) => `${i + 1}. ${name}: ${what}`).join(" ")],
  ["What can I build?", `Anything you like. ${THEMES} ${RESOLUTIONS.map(([name, , what]) => `${cap(name)}: ${what}`).join(" ")}`],
  ["What are the tracks?", `There are two main tracks. ${TRACKS.map((t) => `${t.name}, made with ${t.by}: ${t.what}`).join(" ")} ${ENTER} ${WHICH}`],
  ["What is the bonus track?", `${BONUS.name}, made with Anchor Browser. It is optional and does not replace a main track. ${BONUS.what} ${BONUS.credits} ${BONUS.prize}`],
  ["What is the side quest?", `It is optional. ${SIDE_QUEST}`],
  ...ANSWERS.slice(2),
  ["How are projects judged?", SCORES.join(" ")],
  ["How can I become a judge?", `${JUDGE.text} Apply with this form: https://forms.studio1hq.com/f/${JUDGE.form}`],
  ["What do I hand in?", `${HAND_IN.join("; ")}.`],
  ["What can I win?", `There are prizes for the overall winner, the best use of Busbar, the best use of CybeDefend, the best use of Anchor Browser and the five best videos. They are to be revealed. The side quest has its own swag, and everyone gets $100 in Anchor Browser credits, claimed at registration. Up to 100 selected participants also get free sandbox hours from Sandcovery. Apply with this form: https://forms.studio1hq.com/f/${SANDBOX_FORM}`],
] as [question: string, answer: string][]).map(([q, a]) => ({ q, a: plain(a) }));

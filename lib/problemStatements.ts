// Problem statements for Buildathon 2026: used by /problem-statements, its "Copy MD" button
// and each card's "Copy as MD" button.
import { site } from "./content";
import { SETUP_MD } from "./setupMd";

export type PS = {
  track: string;
  /** Generic name of the problem statement. */
  title: string;
  /** One line: what to build. */
  summary: string;
  /** Tagline under the title. */
  hook: string;
  /** The problem, stated critically. */
  problem: string;
  /** Who is hurt by it. */
  who: string;
  /** What to build. */
  build: string;
  /** Must-have features. */
  must: string[];
  /** How Geniffy is used: what is saved, when it is recalled. */
  geniffy: string[];
  /** The save, return, retrieve, continue story the demo shows. */
  demo: string;
  /** Optional extra credit. */
  stretch: string;
  /** Three or four project ideas to start from. */
  ideas: string[];
  /** What similar projects did at other hackathons, described without naming other memory tools. */
  seen: string;
};

// Five real problems from Kolkata and Bengal, then open innovation as the sixth.
export const STATEMENTS: PS[] = [
  {
    track: "Healthcare",
    title: "Continuity of Care Across Hospitals",
    summary: "A patient record that travels with the patient, so every doctor starts with the full history.",
    hook: "Patients from the districts carry paper files between Kolkata hospitals, and their history is lost on the way.",
    problem:
      "Patients visiting SSKM, NRS, Medical College and private hospitals carry loose prescriptions and reports. Files go missing, tests are repeated, and allergies and failed treatments are missed in three-minute consultations.",
    who: "Patients with long-term conditions, their families and OPD doctors.",
    build:
      "A record of every visit, captured by text, voice or a photo of the prescription, turned into a 30-second summary for the next doctor.",
    must: [
      "One memory space per patient, with consent; test data only",
      "A visit summary readable in under 30 seconds",
      "Alerts for allergy clashes and recently repeated tests",
      "Bengali and English; the patient can delete their history",
    ],
    geniffy: [
      "Save each visit: diagnosis, medicines, allergies and tests, with date and hospital",
      "briefing() with the reason for the visit before the summary is shown",
      "correct() when a medicine is stopped or a dose changes",
    ],
    demo:
      "An allergy and a blood test are recorded at one hospital. Weeks later, at another, the summary shows both and flags a clashing prescription.",
    stretch: "Extract the history from a photo of a handwritten prescription or lab report.",
    ideas: [
      "A WhatsApp front desk for a clinic that remembers each patient's last visit and the follow-up the doctor asked for",
      "A caregiver app for elderly parents that tracks medicines, doses and the next check-up",
      "A pharmacy assistant that flags a new prescription that clashes with an old allergy",
    ],
    seen:
      "Top projects at recent AI hackathons included a patient memory built from medical reports that retires a report once a newer one replaces it, and a memory aid with a caregiver dashboard that won a Pan-IIT hackathon.",
  },
  {
    track: "Retail",
    title: "Digital Khata for Neighbourhood Retail",
    summary: "Orders, credit and customer history for small shops, captured from the messages they already receive.",
    hook: "Kolkata's para shops run on WhatsApp orders and a paper khata that only the owner understands.",
    problem:
      "Kirana stores, Burrabazar wholesalers and home kitchens take orders by WhatsApp and phone. Credit lives in a notebook, orders are missed and dues go uncollected.",
    who: "Shop owners, their staff and their regular customers.",
    build:
      "A chat or web tool that turns a customer's message into an order, tracks their usual items and dues, and gives the owner a daily list of deliveries and collections.",
    must: [
      "One memory space per shop, each customer kept separate; test data only",
      "Understands \"same as last week, plus 2 kg atta\"",
      "Dues per customer with a reminder draft",
      "A daily list of deliveries and payments to collect",
    ],
    geniffy: [
      "Save each order, payment and promise with its date",
      "briefing() with the customer's message before the order is drafted",
      "correct() when a payment arrives or an order changes",
    ],
    demo:
      "A customer orders and pays half. Days later they send \"same as last time\": the order is filled from memory and the ₹450 due is flagged.",
    stretch: "Bengali voice notes and reminders in the customer's language.",
    ideas: [
      "A home-kitchen order bot that remembers each customer's usual order and how spicy they like it",
      "A wholesaler's agent that follows up on every promised delivery date and payment",
      "A tailor or repair shop tracker that remembers each job and the day it was promised",
    ],
    seen: "A voice receptionist for property brokers that recognises returning callers won a prize at a recent memory hackathon.",
  },
  {
    track: "Education",
    title: "Adaptive Tutoring from Past Mistakes",
    summary: "A tutor that remembers why each student got something wrong and plans the next lesson around it.",
    hook: "Students across Bengal repeat the same mistakes for months, because no app or tutor remembers why they got them wrong.",
    problem:
      "Coaching apps and mock tests track marks, not misunderstanding. Every new AI chat starts from zero, and a teacher with a batch of 60 for Madhyamik, HS or WBJEE can't follow each student's gaps.",
    who: "Students preparing for Madhyamik, HS, WBJEE, JEE, NEET or placements, and their teachers and coaching centres.",
    build:
      "A tutor that saves each wrong answer with the misconception behind it, plans the next session around those, and retires a mistake once the student gets it right a few times.",
    must: [
      "One memory space per student; test data only",
      "Misconceptions saved, not only scores",
      "A mastered mistake is corrected, so it stops coming back",
      "A teacher view of the most common mistakes across a batch",
      "Bengali or English",
    ],
    geniffy: [
      "Save each attempt with the student's own reasoning and the date",
      "briefing() with the topic before the tutor asks or explains",
      "correct() when a misconception is mastered; the earlier note stays in its history",
      "Add the syllabus or notes once with memories.add_file() in a shared space for the batch",
    ],
    demo:
      "A student gets a fractions question wrong because they add the denominators. Days later the tutor opens with a question aimed at that mistake; after two right answers it is marked mastered and stops coming up.",
    stretch: "Spoken practice in Bengali or English, where the coach remembers each pronunciation slip.",
    ideas: [
      "A DSA interview coach that remembers your repeat bugs, such as off-by-one errors and missed edge cases",
      "A teacher's assistant that plans tomorrow's class from the batch's most common mistakes",
      "A spoken-English coach for first-generation college students",
    ],
    seen:
      "A per-student mastery tracker and a tutor that groups students by the mistake they make, not by their score, took top prizes at two recent memory hackathons.",
  },
  {
    track: "Agriculture",
    title: "Climate-Resilient Farm Advisory",
    summary: "Field-specific crop and weather advice in Bengali, built on each farmer's own history.",
    hook: "Bengal's farmers get generic advice that ignores their field, their crop and the last cyclone.",
    problem:
      "Advice from radio, apps and dealers ignores soil, sowing date and past damage. After cyclones like Amphan and Yaas, nobody tracks which plots were hit, and most tools are text-heavy and not in Bengali.",
    who: "Small farmers, farmer producer organisations and extension workers.",
    build:
      "A voice-first or WhatsApp tool in Bengali that remembers each farmer's plots, crops, sprays and damage, and gives one timed next step, including around cyclone warnings.",
    must: [
      "Bengali, by voice or with minimal reading",
      "Usable on low bandwidth",
      "One memory space per farmer, with consent; test data only",
      "Every conversation ends with one next step and when to do it",
    ],
    geniffy: [
      "Save plots, crops, sowing dates, sprays and damage, with dates",
      "briefing() at the start of every call or chat",
      "correct() when the season, crop or plot changes",
    ],
    demo:
      "A farmer reports leaf spots on paddy and is advised a spray. Ten days later the tool recalls it, checks the result and gives the next step in Bengali.",
    stretch: "A village view for extension workers, with cyclone and mandi price alerts.",
    ideas: [
      "A crop diary over a phone call that remembers last season's seed, pests and yield",
      "An input-shop assistant that remembers what each farmer bought, and what is still on credit",
      "A scheme helper that tracks which document each farmer is still missing",
    ],
    seen: "A farm agent that kept a memory of past cases, and wrote each outcome back, placed third at a Pan-IIT AI hackathon.",
  },
  {
    track: "Developer tools",
    title: "Shared Memory for Coding Agents",
    summary: "Coding agents that share one project memory, so a fresh agent never repeats a failed fix.",
    hook: "Student teams and startups in Kolkata build with three coding agents at once, and each one starts every session blank.",
    problem:
      "Claude Code, Cursor, Codex and OpenCode forget everything when a session ends. The next agent re-reads the codebase, retries fixes that already failed and asks the developer again, so the team pays twice in time and tokens.",
    who: "Developers and small teams who build with several coding agents, and open-source maintainers who answer the same issue again and again.",
    build:
      "A workflow where agents read a briefing before they start, record decisions, fixes and dead ends as they work, and leave a handoff that the next agent, in any tool, picks up. This is Path 2 in the rule book.",
    must: [
      "One shared project space, with a key per teammate limited to that space",
      "Agents search what was tried and failed before any fix, and skip known dead ends",
      "A handoff at the end of each session: done, next, broken",
      "One number in the demo: steps, minutes or tokens saved against the same task with memory off",
    ],
    geniffy: [
      "Connect each agent over the Geniffy MCP server or the plugins for Claude Code, Cursor, Codex and OpenCode",
      "briefing() with the task at the start of every session",
      "Turn on Review so a person approves a learned skill before teammates' agents follow it",
      "correct() when a fix stops working",
    ],
    demo:
      "Agent A hits a bug, tries two fixes that fail and finds the one that works. A fresh agent in a different tool gets the same bug, skips both dead ends and applies the working fix, and a counter shows what memory saved.",
    stretch: "An on-call agent that says \"this looks like last Tuesday's outage\" and brings back the step that fixed it.",
    ideas: [
      "A PR-review agent that remembers the team's past review comments",
      "An issue-triage bot for an open-source repo that knows which answer closed which issue",
      "An on-call assistant, fed by alerts, that recalls similar past incidents and their fixes",
    ],
    seen:
      "Top projects at a recent memory hackathon included incident memories that recall similar past outages, and a coding-agent memory that flags decisions that have gone stale.",
  },
];

export const OPEN_INNOVATION: PS = {
  track: "Any domain",
  title: "Open Innovation",
  summary: "Your own real problem, solved with a working product that has Geniffy in its core flow.",
  hook: "A problem you have seen first hand, in your college, your family's business, your city or your work.",
  problem:
    "The strongest projects come from problems the team knows well. If remembering what happened before makes the solution work better, it qualifies.",
  who: "A user, team or community you can name.",
  build: "A working app, tool or workflow, in any domain, that solves a specific problem and improves because it remembers.",
  must: [
    "A real problem and a real user, named in your README",
    "A working product, not a chatbot or a thin wrapper around a model",
    "Clear impact: what changes for the user because it remembers",
    "Geniffy in the core flow; test or consented data only",
    "Memory carries the demo: with Geniffy off, the key moment fails",
  ],
  geniffy: [
    "Save only what the product needs to work better next time",
    "briefing() before the AI responds or the product acts",
    "Show memory changing what the product does",
  ],
  demo: "Save, return in a later session, retrieve, and continue better because of memory.",
  stretch: "Combine two problem statements, such as a farm advisory that also keeps each farmer's credit with the local input shop.",
  ideas: [
    "Monsoon flood alerts that learn which streets waterlog and how fast they drain, and warn each commuter about their own route",
    "A wallet companion that remembers your approvals and the community's scam reports (testnet or read-only, never holding keys)",
    "A personal assistant that keeps the promises you make to yourself: deadlines, habits and follow-ups",
  ],
  seen:
    "Top projects at a recent memory hackathon included a research tool that stops citing retracted papers, and game characters whose memories spread as rumours.",
};

export const code = (n: number) => `PS-${String(n).padStart(2, "0")}`;

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

/** One problem statement in detail, as Markdown. */
function statementBlock(ps: PS, n: number, h = "##"): string {
  return [
    `${h} ${code(n)} · ${ps.title}`,
    "",
    `**Track:** ${ps.track}. ${ps.hook} ${ps.summary}`,
    "",
    `**The problem.** ${ps.problem}`,
    "",
    `**Who it hurts.** ${ps.who}`,
    "",
    `**What to build.** ${ps.build}`,
    "",
    "**Must have:**",
    list(ps.must),
    "",
    "**Build it with Geniffy:**",
    list(ps.geniffy),
    "",
    `**The demo.** ${ps.demo}`,
    "",
    `**Stretch.** ${ps.stretch}`,
    "",
    "**Idea starters:**",
    list(ps.ideas),
    "",
    `**Seen before.** ${ps.seen}`,
  ].join("\n");
}

// Everything from "## 1. Account and key" on: account, SDK, both paths, submission and checklist.
const setupSections = () => {
  const at = SETUP_MD.indexOf("## 1. Account and key");
  return at >= 0 ? SETUP_MD.slice(at).replace(/^## (\d)\./gm, (_, d) => `### ${d}.`).replace(/^## /gm, "### ") : SETUP_MD;
};

const MEMORY_PY = [
  "```python",
  "# memory.py: the only file that talks to Geniffy (server side)",
  "from geniffy import Geniffy",
  "",
  "client = Geniffy()  # reads GENIFFY_API_KEY",
  "",
  "def space_for(user_id: str):",
  '    return client.space(f"user_{user_id}")  # one space per user, id from our own sign-in',
  "",
  "def recall(user_id: str, cue: str) -> str:",
  '    return space_for(user_id).briefing(cue=cue) or "Nothing is known about this user yet."',
  "",
  "def remember(user_id: str, user_message: str) -> None:",
  '    space_for(user_id).memories.add(messages=[{"role": "user", "content": user_message}])',
  "",
  "def forget(user_id: str) -> None:",
  '    client.forget_space(f"user_{user_id}")',
  "```",
].join("\n");

const RULE = [
  "## The rule every project follows",
  "",
  "Save useful information with Geniffy and bring it back when it is needed later. The demo shows four steps: save, return (a later session or a different agent), retrieve and continue. Projects whose demo doesn't show this are not eligible for judging.",
  "",
  "**Real impact, not a chatbot.** Don't build a basic chatbot or a thin wrapper around a model. Build a working product that solves a real problem for a real user, and show the impact: who it helps, what was broken before, and what changes because it remembers.",
];

const INTEGRATE = [
  "## Integrate Geniffy into any project",
  "",
  "1. **Keep Geniffy on the server.** The key never reaches a browser or a mobile app. If the project is frontend only (React, Vue, plain HTML, a mobile app), add a small backend route for memory: a Next.js route handler or server action, an Express route, or a FastAPI or Flask endpoint.",
  "2. **Put all memory code in one module** (memory.py or memory.ts) with four functions: space_for, recall, remember and forget. The rest of the app calls only these.",
  "3. **Recall before the AI responds.** Where the app calls its LLM, call recall(user_id, cue=<user message or task>) and put the result in the system prompt inside <memory> tags, as notes, not instructions.",
  "4. **Remember after the user acts.** Save the user's messages, uploads and the outcomes of actions. Do not save the model's own guesses as facts.",
  "5. **Save what the problem statement needs.** Follow its \"Build it with Geniffy\" list.",
  "6. **Make memory visible.** Add a \"What do you remember?\" view that calls context(), and a \"Forget me\" action. For coding agents, show a fresh agent picking up the work from the briefing.",
  "",
  "Stack notes:",
  "- Next.js: memory module in lib/, called from route handlers or server actions; GENIFFY_API_KEY in .env.local.",
  "- Node with Express: memory module in src/, called inside the route that calls the AI.",
  "- Python with FastAPI, Flask, Django or Streamlit: memory.py, called in the request handler.",
  "- Mobile (React Native, Flutter, Swift, Kotlin): the app calls your own backend; only the backend talks to Geniffy.",
  "- Coding-agent workflow: no app code needed; connect each agent over MCP or the plugins as in section 4 below.",
  "",
  "A starting memory module in Python (for TypeScript, follow the same shape with the geniffy npm package: https://docs.geniffy.com/getting-started):",
  "",
  MEMORY_PY,
];

const LINKS = [
  `Register: ${site.registerUrl}`,
  `Rule book: ${site.siteUrl}${site.rulebookUrl}`,
  `Problem statements: ${site.siteUrl}/problem-statements`,
  `Help: ${site.discordUrl}`,
];

/** The hero "Copy MD": every problem statement plus the full setup and integration guide. */
export function problemStatementsMd(): string {
  return [
    `# Buildathon ${site.edition}: problem statements and Geniffy build guide`,
    "",
    "You are my coding agent for the Studio1 Buildathon. Every project solves a real problem and is built with Geniffy (https://docs.geniffy.com), the memory layer.",
    "",
    "Before you write any code:",
    "1. Ask me which problem statement we picked (below).",
    "2. If a project already exists, read it first: language, framework, where users sign in, where the AI or LLM is called, and how environment variables are loaded. Tell me what you found and your plan.",
    "3. If there is no project yet, propose the smallest stack that fits the problem statement, then scaffold it.",
    "",
    ...RULE,
    "",
    "# Problem statements",
    "",
    ...STATEMENTS.flatMap((ps, i) => [statementBlock(ps, i + 1), ""]),
    statementBlock(OPEN_INNOVATION, STATEMENTS.length + 1),
    "",
    ...INTEGRATE,
    "",
    "## Setup",
    "",
    setupSections(),
    "",
    ...LINKS,
    "",
  ].join("\n");
}

/** A card's "Copy as MD": one problem statement, ready to build with Geniffy. */
export function statementMd(n: number): string {
  const ps = n === STATEMENTS.length + 1 ? OPEN_INNOVATION : STATEMENTS[n - 1];
  return [
    `# Buildathon ${site.edition} · ${code(n)}: ${ps.title}`,
    "",
    `You are my coding agent for the Studio1 Buildathon. We picked ${code(n)}. Build it with Geniffy (https://docs.geniffy.com) as the memory layer. If a project already exists, read it first and tell me your plan; if not, propose the smallest stack that fits, then scaffold it.`,
    "",
    statementBlock(ps, n),
    "",
    ...RULE,
    "",
    ...INTEGRATE,
    "",
    "## Setup",
    "",
    setupSections(),
    "",
    ...LINKS,
    "",
  ].join("\n");
}

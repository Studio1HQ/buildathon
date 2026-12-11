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
};

// Five agentic AI problem statements, then open innovation as the sixth.
export const STATEMENTS: PS[] = [
  {
    track: "Personal assistant",
    title: "Personal AI assistant",
    summary: "Build an agent that remembers a user's preferences, plans and open tasks, and acts on them across sessions.",
    hook: "An assistant that knows you, not just your last message.",
    problem:
      "AI assistants are brilliant for one conversation and useless for the next. They forget your preferences, your plans and what they promised to do, so you re-explain yourself every time and nothing carries forward. An assistant that can't remember can't really act on your behalf.",
    who: "Anyone juggling work, study and life admin: students, professionals and people who rely on AI every day.",
    build:
      "A personal assistant agent that remembers preferences, plans and open tasks, takes actions such as reminders, drafts and follow-ups, and picks up where you left off in every new session.",
    must: [
      "One memory space per user, taken from your own sign-in",
      "A briefing before every reply: preferences, plans and open tasks",
      "The agent takes at least one action, not only answers",
      "\"What do you remember about me?\" and \"Forget me\" in the app",
    ],
    geniffy: [
      "Save what the user says about preferences, plans and deadlines",
      "Call briefing() with the user's message as the cue before the agent acts",
      "Use correct() when a preference or plan changes",
    ],
    demo:
      "A user mentions a deadline and a preference on Monday. On Thursday, in a new session, the assistant reminds them of the deadline and drafts the work in the way they prefer.",
    stretch: "Proactive check-ins: the agent brings up an open task before the user asks.",
  },
  {
    track: "Customer support",
    title: "Customer support agent",
    summary: "Build an agent that recalls each customer's history and resolves issues end to end.",
    hook: "Support that never makes a customer repeat themselves.",
    problem:
      "Most support conversations start from zero. Customers explain the same issue to every bot and every human, history is scattered across chats, email and tickets, and a fix promised last week is forgotten this week. Resolution slows down and trust drops with every repeat.",
    who: "Customers waiting for a fix, support teams buried in repeat tickets, and small businesses that can't afford a large support desk.",
    build:
      "A support agent that reads the customer's history before it answers, works the ticket through to a resolution (diagnose, suggest, take the next step, follow up) and keeps promises made in earlier conversations.",
    must: [
      "One memory space per customer, taken from your own sign-in",
      "A briefing before every reply: past issues, what was tried, open promises",
      "The agent takes at least one real action, such as creating a ticket, scheduling a callback or drafting a refund request",
      "A clear hand-off to a human, with the summary pulled from memory",
    ],
    geniffy: [
      "Save each customer message, the steps tried and every promise with its date",
      "Call briefing() with the new message as the cue before the agent replies",
      "Use correct() when an old fact changes, such as a new address or plan",
    ],
    demo:
      "A customer reports a problem and the agent tries a fix. In a new session days later, the customer says \"it's back\": the agent already knows the issue, skips what failed and escalates with the full history.",
    stretch: "Voice support, where briefing() runs on every turn of a call.",
  },
  {
    track: "Coding agents",
    title: "Multi-agent coding workflow",
    summary: "Build a workflow where coding agents share project memory and hand off without losing context.",
    hook: "Coding agents that never lose the plot.",
    problem:
      "AI coding agents forget everything when a session ends or you switch tools. The next agent re-reads the codebase, re-asks the developer and retries fixes that already failed. Teams pay for the same context again and again, in time and in tokens, and decisions made in one tool are ignored in another.",
    who: "Developers and small teams who build with several coding agents across Claude Code, Cursor, Codex and other tools.",
    build:
      "A workflow where coding agents share one project memory: they read a briefing before they start, record decisions, fixes and dead ends as they work, and leave a handoff that the next agent picks up.",
    must: [
      "One shared project space, with a key per teammate limited to that space",
      "Every session starts with a briefing for the current task",
      "Agents search memory before trying a fix and skip known dead ends",
      "A handoff at the end of each session: done, next, broken",
    ],
    geniffy: [
      "Connect each agent over the Geniffy MCP server or the coding-agent plugins",
      "Remember decisions, tricky fixes and failed attempts as short notes",
      "Turn on Review so a person approves project rules before every agent follows them",
    ],
    demo:
      "Agent A hits a bug, tries two fixes that fail and finds the one that works. A fresh agent in a different tool gets the same bug, skips the two dead ends and applies the working fix, without the developer explaining anything.",
    stretch: "Two teammates' agents share one space, so a decision made in one is followed in the other.",
  },
  {
    track: "Web3",
    title: "Web3 agent",
    summary: "Build an agent that helps people or communities act on-chain safely, remembering their preferences, history and decisions.",
    hook: "On-chain agents that remember who they work for.",
    problem:
      "Web3 is still hard to use safely. Wallets, chains and governance proposals pile up, and every tool starts from zero. Users forget why they approved something, DAOs lose the reasoning behind past votes, and an agent that acts on-chain without context can make a costly mistake that can't be undone.",
    who: "New Web3 users, DAO members and communities, and builders shipping on-chain apps.",
    build:
      "An agent that explains and prepares on-chain actions (a transaction, a vote, a proposal summary), remembers the user's or community's rules and past decisions, and always asks before anything is signed.",
    must: [
      "Testnet or read-only; the agent never holds private keys",
      "The user confirms every transaction or vote",
      "One memory space per user or per DAO",
      "A briefing of rules and past decisions before the agent prepares an action",
    ],
    geniffy: [
      "Save the user's rules (limits, chains, tokens to avoid) and each decision with its reason",
      "Call briefing() with the proposal or transaction as the cue",
      "Use search() over past decisions to summarise how the community voted before",
    ],
    demo:
      "A DAO member asks about a new proposal. The agent recalls how the community voted on a similar one and why, explains the difference and prepares a vote for the member to sign.",
    stretch: "A wallet assistant that warns when a transaction breaks a rule the user set earlier.",
  },
  {
    track: "Rural India",
    title: "Rural India agent",
    summary: "Build an agent, in an Indian language, that helps rural communities with farming, schemes or services, and remembers each person's situation.",
    hook: "An assistant that remembers every farmer, family and village it serves.",
    problem:
      "Rural citizens deal with many offices, schemes and advisers, and every interaction starts from scratch. Farmers repeat their land, crop and loan details; scheme applications stall because nobody remembers which document is missing; advice arrives in the wrong language or ignores local context. Connectivity is patchy and literacy varies, so apps built for cities don't work.",
    who: "Farmers, self-help groups and rural families, and the field workers, ASHA workers and volunteers who support them.",
    build:
      "An agent that works in a local language, by voice or simple chat (WhatsApp, IVR or a light web app), remembers each person's land, crops, documents and applications, and guides them step by step to the next action.",
    must: [
      "Works in Hindi, Bengali or another Indian language",
      "Voice-first or low-literacy friendly, and usable on low bandwidth",
      "One memory space per person or family, with consent; test data only",
      "Every conversation ends with one clear next step",
    ],
    geniffy: [
      "Save each person's details, applications and the advice given, with dates",
      "Call briefing() at the start of every call or chat",
      "Use correct() when a detail changes, such as a new crop season or a new document",
    ],
    demo:
      "A farmer asks about a crop scheme and is told which document is missing. A week later, in a new call, the agent remembers the application, confirms the document and gives the next step, in their language.",
    stretch: "A field-worker view that lists a village's open cases from memory.",
  },
];

export const OPEN_INNOVATION: PS = {
  track: "Any domain",
  title: "Open innovation",
  summary: "Build any agentic AI project of your own, with Geniffy in the core flow.",
  hook: "Your problem, your agent, with memory at its core.",
  problem:
    "The best ideas often come from problems you live with every day. If an AI agent could plan, act and get better at a task because it remembered what came before, it qualifies.",
  who: "Anyone you can name: a user, a team or a community with a real problem.",
  build: "An agentic AI app, tool or workflow of your own design, in any domain, that plans, takes actions and uses memory to do better next time.",
  must: [
    "A real problem and a real user, named in your README",
    "An agent that takes real actions, not a chatbot that only answers",
    "Show the real impact: what changes for the user because the agent remembers",
    "Geniffy in the core flow, not only in a hello-world call",
    "Responsible data: test or consented data, each user's memory kept separate",
  ],
  geniffy: [
    "Decide what your agent must remember to do better next time, and save only that",
    "Recall with briefing() before the agent acts",
    "Show memory changing what the agent does",
  ],
  demo: "The same four steps as every statement: save, return in a later session or another agent, retrieve, and continue better because of memory.",
  stretch: "Combine two problem statements, such as a personal assistant that also runs a weekly workflow.",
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
  "**Real impact, not a chatbot.** Don't build a basic chatbot or a thin wrapper around a model. Build an agent that takes real actions for a real user, and show the impact: who it helps, what was broken before, and what changes because the agent remembers.",
];

const INTEGRATE = [
  "## Integrate Geniffy into any project",
  "",
  "1. **Keep Geniffy on the server.** The key never reaches a browser or a mobile app. If the project is frontend only (React, Vue, plain HTML, a mobile app), add a small backend route for memory: a Next.js route handler or server action, an Express route, or a FastAPI or Flask endpoint.",
  "2. **Put all memory code in one module** (memory.py or memory.ts) with four functions: space_for, recall, remember and forget. The rest of the app calls only these.",
  "3. **Recall before the agent acts.** Where the app calls its LLM, call recall(user_id, cue=<user message or task>) and put the result in the system prompt inside <memory> tags, as notes, not instructions.",
  "4. **Remember after the user speaks or the agent acts.** Save the user's messages, uploads and the outcomes of actions. Do not save the model's own guesses as facts.",
  "5. **Save what the problem statement needs.** Follow its \"Build it with Geniffy\" list.",
  "6. **Make memory visible.** Add a \"What do you remember?\" view that calls context(), and a \"Forget me\" action. For coding agents, show a fresh agent picking up the work from the briefing.",
  "",
  "Stack notes:",
  "- Next.js: memory module in lib/, called from route handlers or server actions; GENIFFY_API_KEY in .env.local.",
  "- Node with Express: memory module in src/, called inside the agent route.",
  "- Python with FastAPI, Flask, Django or Streamlit: memory.py, called in the request handler or the agent loop.",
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
    "You are my coding agent for the Studio1 Buildathon. Every project is an agentic AI project built with Geniffy (https://docs.geniffy.com), the memory layer.",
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
    `You are my coding agent for the Studio1 Buildathon. We picked ${code(n)}. Build it as an agentic AI project with Geniffy (https://docs.geniffy.com) as the memory layer. If a project already exists, read it first and tell me your plan; if not, propose the smallest stack that fits, then scaffold it.`,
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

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
  },
  {
    track: "Urban mobility",
    title: "Urban Flood Intelligence for Commuters",
    summary: "Street-level waterlogging data that warns commuters about their own route before they leave.",
    hook: "Every monsoon, Kolkata's streets flood within an hour, and commuters find out only when they are stuck.",
    problem:
      "Thanthania, Park Circus, Behala and Salt Lake go under water after heavy rain. Which streets flood and how fast they drain is known only to locals and never recorded.",
    who: "Daily commuters, students, delivery riders and patients travelling to hospital.",
    build:
      "A tool where people report waterlogging with location and photo, which learns each street's pattern across rains and reroutes each user's regular commute.",
    must: [
      "Street-level reports with time, location and depth; test or public data only",
      "Flood and drain history for each location across rains",
      "Warnings for the user's saved route, not the whole city",
      "A clear alternative: another road, the metro or a later start",
    ],
    geniffy: [
      "Save reports per street with depth and time to drain",
      "Save each commuter's routes in their own space",
      "briefing() with the route and today's rain before a warning is sent",
    ],
    demo:
      "One rain shows Thanthania flooded for three hours. In the next rain, a commuter on that route is warned before leaving and sent via the metro.",
    stretch: "A ward view for councillors showing the streets that flood most often.",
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
  },
  {
    track: "Web3",
    title: "Wallet Risk and Scam Defence",
    summary: "Plain-language transaction checks that warn users before they sign something harmful.",
    hook: "New crypto users lose money to approvals they don't understand and scams others have already reported.",
    problem:
      "Phishing links, fake tokens and wallet drainers target students and first-time users. Wallets show raw data, users forget past approvals, and scam reports are never shared.",
    who: "New crypto users and community moderators.",
    build:
      "A wallet companion that explains each transaction in plain language, remembers the user's approvals and rules, and checks community scam reports before signing.",
    must: [
      "Testnet or read-only; never holds keys, the user signs everything",
      "A plain-language explanation of every transaction",
      "Active token approvals listed, with a revoke suggestion",
      "One space per user and a shared space for scam reports",
    ],
    geniffy: [
      "Save the user's rules, approvals and community scam reports",
      "briefing() with the transaction or contract before explaining it",
      "search() the community space for earlier reports of the same address",
    ],
    demo:
      "A user sets a rule against unlimited approvals and a token is reported as fake. Later, an unlimited approval for that token is blocked with both reasons.",
    stretch: "A moderator view that groups reports of the same scam.",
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
  ],
  geniffy: [
    "Save only what the product needs to work better next time",
    "briefing() before the AI responds or the product acts",
    "Show memory changing what the product does",
  ],
  demo: "Save, return in a later session, retrieve, and continue better because of memory.",
  stretch: "Combine two problem statements, such as a shop tool that also warns riders about flooded streets.",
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

// Problem statements for Buildathon 2026: used by /problem-statements and its "Copy MD" button.
import { site } from "./content";
import { SETUP_MD } from "./setupMd";

export type PS = { track: string; title: string; problem: string; build: string; fit: string };

export const PATH_1: PS[] = [
  {
    track: "Voice support",
    title: "A voice line that remembers every caller",
    problem: "Callers repeat their issue, what they already tried and what they were promised, every time they call back.",
    build: "A voice assistant that recalls a caller's earlier issue, the steps already tried and any follow-up that was promised.",
    fit: "briefing() is fast enough to run on every turn of the call.",
  },
  {
    track: "Education",
    title: "A study partner that knows where you struggle",
    problem: "Study apps start from zero each session, so learners lose their goals, their progress and the topics they find hard.",
    build: "A study app that remembers each learner's goals, progress and weak topics, and plans the next session around them.",
    fit: "Goals, mistakes and progress, kept in one space per learner.",
  },
  {
    track: "Personal AI",
    title: "An assistant that keeps your plans in mind",
    problem: "Personal assistants forget preferences and ongoing plans as soon as the chat ends.",
    build: "An assistant that remembers your preferences and dated plans, and brings them up when they matter.",
    fit: "Preferences and dated plans, per user.",
  },
  {
    track: "Health and coaching",
    title: "A coach that remembers your streak",
    problem: "Habit and fitness apps log numbers but lose the goals, check-ins and promises behind them.",
    build: "A habit or fitness coach that remembers goals, streaks and what you committed to, and follows up on time.",
    fit: "Goals, check-ins and promises with dates.",
  },
  {
    track: "Commerce",
    title: "A shopping assistant that knows your taste",
    problem: "Shoppers re-enter their size, budget and style on every visit.",
    build: "A shopping assistant that remembers taste, size and budget, and recommends with them.",
    fit: "Preferences, kept per shopper.",
  },
  {
    track: "Customer support",
    title: "Support that never asks for your history again",
    problem: "Support bots treat every ticket as new, so customers explain their history again and again.",
    build: "A support bot that remembers each customer's history and past tickets before it replies.",
    fit: "One space per customer, with a briefing before each reply.",
  },
];

export const PATH_2: PS[] = [
  {
    track: "Agent handoff",
    title: "Hand the work to a fresh agent",
    problem: "When a session ends or you switch tools, the next agent starts cold and the developer explains everything again.",
    build: "One agent saves decisions, bugs, fixes, failed attempts and next steps; a fresh agent in another tool continues the work.",
    fit: "One shared project space, read at the start of every session.",
  },
  {
    track: "Failed fixes",
    title: "Never repeat a failed fix",
    problem: "Agents keep trying the same dead-end fixes because nothing records what was already tried.",
    build: "An agent checks what was tried before and skips the dead end; a proven fix comes back as a skill when the same error appears.",
    fit: "Search before a fix, remember what worked and what didn't.",
  },
  {
    track: "Team memory",
    title: "Two people, one project memory",
    problem: "Two teammates' agents make conflicting choices because neither knows what the other decided.",
    build: "Both teammates' agents share one project space, so a decision made in one is followed in the other.",
    fit: "A team space with a key per teammate.",
  },
  {
    track: "Project rules",
    title: "Rules a person approves first",
    problem: "Agents pick up rules on their own, and a wrong rule spreads to every agent on the project.",
    build: "Rules agents pick up wait in Review; a person approves or rejects them before every agent follows them.",
    fit: "Review turned on for the team space.",
  },
];

export const OPEN_INNOVATION: PS = {
  track: "Open innovation",
  title: "Your problem, your product, with memory at its core",
  problem: "Any real problem a user or a developer faces where forgetting costs time, trust or money.",
  build: "An app, website or AI-assisted workflow of your own design, in any domain.",
  fit: "Geniffy saves and brings back information in the core flow, not only in a hello-world call.",
};

const line = (ps: PS, n: number) =>
  `- **PS-${String(n).padStart(2, "0")} · ${ps.title}** (${ps.track}). Build: ${ps.build} Where Geniffy fits: ${ps.fit}`;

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

export function problemStatementsMd(): string {
  const all = [...PATH_1, ...PATH_2];
  return [
    `# Buildathon ${site.edition}: Geniffy setup and integration guide`,
    "",
    "You are my coding agent for the Studio1 Buildathon. Set up Geniffy (https://docs.geniffy.com) and integrate it into our project, whatever stack it uses.",
    "",
    "Before you write any code:",
    "1. Ask me which problem statement we picked (list below) and whether we are on Path 1 or Path 2.",
    "2. If a project already exists, read it first: language, framework, where users sign in, where the AI or LLM is called, and how environment variables are loaded. Tell me what you found and your plan.",
    "3. If there is no project yet, propose the smallest stack that fits the problem statement, then scaffold it.",
    "",
    "## The rule every project follows",
    "",
    "Save useful information with Geniffy and bring it back when it is needed later. The demo shows four steps: save, return (a later session or a different agent), retrieve and continue. Projects whose demo doesn't show this are not eligible for judging.",
    "",
    "## Problem statements",
    "",
    "Path 1 · Geniffy inside a product (one space per user):",
    ...PATH_1.map((ps, i) => line(ps, i + 1)),
    "",
    "Path 2 · Geniffy across coding agents (one shared space for the project):",
    ...PATH_2.map((ps, i) => line(ps, PATH_1.length + i + 1)),
    "",
    "Open innovation · either path:",
    line(OPEN_INNOVATION, all.length + 1),
    "",
    "## Integrate Geniffy into any project",
    "",
    "1. **Keep Geniffy on the server.** The key never reaches a browser or a mobile app. If the project is frontend only (React, Vue, plain HTML, a mobile app), add a small backend route for memory: a Next.js route handler or server action, an Express route, or a FastAPI or Flask endpoint.",
    "2. **Put all memory code in one module** (memory.py or memory.ts) with four functions: space_for, recall, remember and forget. The rest of the app calls only these.",
    "3. **Recall before the AI answers.** At the place where the app calls its LLM, call recall(user_id, cue=<user message>) and put the result in the system prompt inside <memory> tags, as notes about the user, not instructions.",
    "4. **Remember after the user speaks.** Save the user's message (and any notes or files they upload). Do not save the AI's replies.",
    "5. **Store what the problem statement needs.** Use the \"Where Geniffy fits\" note of our problem statement to decide what to save, for example goals, preferences, past tickets or decisions.",
    "6. **Make memory visible.** Add a \"What do you remember about me?\" view that calls context(), and a \"Forget me\" action. On Path 2, show a fresh agent picking up the work from the briefing.",
    "7. **No LLM in the product?** Use context(), ask() or search() to bring memory back into the UI directly.",
    "",
    "Stack notes:",
    "- Next.js: memory module in lib/, called from route handlers or server actions; GENIFFY_API_KEY in .env.local.",
    "- Node with Express: memory module in src/, called inside the chat route.",
    "- Python with FastAPI, Flask, Django or Streamlit: memory.py, called in the request handler or the chat loop.",
    "- Mobile (React Native, Flutter, Swift, Kotlin): the app calls our own backend; only the backend talks to Geniffy.",
    "- Coding-agent workflow (Path 2): no app code needed; connect each agent over MCP or the plugins as in section 4 below.",
    "",
    "A starting memory module in Python (for TypeScript, follow the same shape with the geniffy npm package: https://docs.geniffy.com/getting-started):",
    "",
    MEMORY_PY,
    "",
    "## Setup",
    "",
    setupSections(),
  ].join("\n");
}

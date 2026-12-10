import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./rulebook.css";
import { Nav, Reveal } from "@/components/Interactive";
import { ExternalLink, Footer } from "@/components/Site";
import { CodeBlock } from "@/components/CodeBlock";
import { SetupPrompt } from "@/components/SetupPrompt";
import { Voxel, sprites } from "@/components/Voxel";
import { nav, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Rule book",
  description:
    "Buildathon 2026 rule book: every project must be built with and use Geniffy memory. Quickstart, copy-paste agent prompts, the core pattern, project ideas, submission checklist and troubleshooting.",
  alternates: { canonical: "/rulebook" },
  openGraph: { url: "/rulebook", title: "Rule book | Buildathon 2026 by Studio1" },
};

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <ExternalLink href={href} className="rb-link">
    {children}
  </ExternalLink>
);

const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="rb-table">
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j} data-label={head[j]}>
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const TOC = [
  ["what", "What is Geniffy"],
  ["quickstart", "Quickstart"],
  ["prompts", "Agent prompts"],
  ["pattern", "Core pattern"],
  ["ideas", "Project ideas"],
  ["checklist", "Submission checklist"],
  ["troubleshooting", "Troubleshooting"],
  ["resources", "Resources"],
];

const code = {
  env: `export GENIFFY_API_KEY="gnf_live_..."`,
  dotenv: `GENIFFY_API_KEY=gnf_live_...`,
  setup: `npx geniffy-cli setup`,
  plugin: `claude plugin marketplace add Geniffy/geniffy-claude-code
claude plugin install geniffy@geniffy`,
  mcp: `claude mcp add --transport http geniffy https://api.geniffy.com/mcp`,
  url: `https://api.geniffy.com/mcp`,
  install: `# Python
pip install geniffy

# TypeScript / JavaScript
npm install geniffy`,
  py: `from geniffy import Geniffy

client = Geniffy()                    # reads GENIFFY_API_KEY
mem = client.space("user_42")         # one space per end user

# 1. Remember
source = mem.memories.add("Asha is vegetarian and has a demo on Friday.")
mem.sources.wait(source.id)           # learning takes a few seconds

# 2. Recall into a prompt
context = mem.context("What should I cook for Asha?")
prompt = f"{context}\\n\\nUser: What should I cook for Asha?"
print(prompt)`,
  ts: `import { Geniffy } from "geniffy";

const client = new Geniffy();              // reads GENIFFY_API_KEY
const mem = client.space("user_42");       // one space per end user

const source = await mem.memories.add("Asha is vegetarian and has a demo on Friday.");
await mem.sources.wait(source.id);

const context = await mem.context("What should I cook for Asha?");
console.log(\`\${context}\\n\\nUser: What should I cook for Asha?\`);`,
  curl: `# Remember
curl https://api.geniffy.com/v1/memories \\
  -H "Authorization: Bearer $GENIFFY_API_KEY" \\
  -H "X-Geniffy-Space: user_42" \\
  -H "Content-Type: application/json" \\
  -d '{"text": "Asha is vegetarian and has a demo on Friday."}'

# Recall
curl https://api.geniffy.com/v1/context \\
  -H "Authorization: Bearer $GENIFFY_API_KEY" \\
  -H "X-Geniffy-Space: user_42" \\
  -H "Content-Type: application/json" \\
  -d '{"question": "What should I cook for Asha?"}'`,
  p1: `Add long-term memory to this project using Geniffy (https://docs.geniffy.com/getting-started).

1. Install the Geniffy SDK for this project's language (pip install geniffy or npm install geniffy).
2. Read the API key ONLY from the GENIFFY_API_KEY environment variable. Never hard-code it. Add .env to .gitignore.
3. Create one shared Geniffy client per process.
4. Give every end user their own memory space: client.space(f"user_{user_id}"). Never mix users.
5. After each user message and AI reply, save the turn to that user's space with memories.add.
6. Before the AI answers, fetch a briefing (or context) for the user's message and put it above the user's message in the prompt. If nothing is known, tell the model to say so instead of guessing.
7. When a user is deleted, delete their memory space.
8. Handle errors (bad key, network) and log the request ID.
9. Add one small test: write a note, check recall finds it, then erase the test space.
Show me the diff and explain how to run it.`,
  p2: `Create a new [Next.js / FastAPI / Streamlit] app called <APP_NAME> that <ONE-LINE IDEA>.
Use Geniffy (https://docs.geniffy.com) as the memory layer:
- Each user gets their own Geniffy space.
- Save every chat turn and any uploaded notes or files to the user's space.
- Open every AI turn with mem.briefing(cue=<user message>) and put it in the system prompt.
- Add a "What do you remember about me?" button that calls context() and shows the result.
- Add a "Forget me" button that deletes the user's space.
Read GENIFFY_API_KEY from env. Include a README with setup steps and a .env.example.`,
  p3: `You are connected to Geniffy over MCP. For this buildathon:
- At the start of every session, search Geniffy for this project's decisions, open tasks, and things we tried that failed.
- When we make an architecture decision, fix a tricky bug, or find something that does not work, remember it in Geniffy as a short, clear note.
- Before trying a fix, check Geniffy for whether we already tried it.
- At the end of the session, remember a short handoff: what is done, what is next, what is broken.`,
  p4: `My Geniffy integration isn't working. Check that GENIFFY_API_KEY is set and loaded, the client is created once, every call uses the correct user space, I wait for sources to finish learning before recalling, and errors are logged with request IDs. Run a minimal add + context round trip and tell me exactly what fails.`,
  core: `from geniffy import Geniffy

client = Geniffy()

def handle_message(user_id: str, user_message: str) -> str:
    mem = client.space(f"user_{user_id}")

    # 1. Recall: fast briefing at the start of each turn
    briefing = mem.briefing(cue=user_message)
    system = f"{briefing}\\n\\nYou are a helpful assistant. Use the memory above. If it's not there, say you don't know."

    # 2. Respond: call your LLM of choice
    reply = call_llm(system=system, user=user_message)

    # 3. Remember: save the turn so the next one knows more
    mem.memories.add(f"User: {user_message}\\nAssistant: {reply}")
    return reply`,
};

const C = ({ children }: { children: ReactNode }) => <code className="rb-inline">{children}</code>;

const Step = ({ n, title, children }: { n: number; title: string; children: ReactNode }) => (
  <div className="rb-step">
    <h3>
      <span>Step {n}</span>
      {title}
    </h3>
    {children}
  </div>
);

const CHECKLIST = [
  "Product uses the Geniffy SDK, API or MCP in its core flow, not only a hello-world call",
  "Each end user has their own space",
  "App recalls memory before the AI responds",
  "App saves new memories from user interactions",
  "Demo shows memory working across sessions: close the app, reopen it, and it remembers",
  "Team built with Geniffy connected to your coding agent over MCP",
  "GENIFFY_API_KEY is not committed; a .env.example is included",
  "README explains where and how Geniffy is used, with links to the files",
  "Bonus: a “Forget me” or correct-memory feature",
];

export default function Rulebook() {
  return (
    <>
      <Reveal />
      <Nav links={nav} cta={site.primaryCta} />

      <main className="rb">
        <header className="rb-hero">
          <p className="rb-eyebrow">Submission deadline · 19 Dec 2026</p>
          <h1 className="page-title">
            Rule <span className="px-letter">b</span>ook
          </h1>
          <p className="hero-intro">Everything you need to build with Geniffy, in one page.</p>
        </header>

        <SetupPrompt />

        <div className="rb-rule">
          <span className="rb-rule-tag">The one rule</span>
          <p>
            Every product must be <b>built with Geniffy</b> and must <b>use Geniffy</b>. Your app needs working memory powered by Geniffy (SDK, API or MCP), and your team should build with Geniffy connected to your coding agent.
          </p>
          <p className="rb-rule-warn">Projects without a working Geniffy integration are not eligible for judging.</p>
        </div>

        <nav className="rb-toc" aria-label="On this page">
          <span className="rb-toc-title">On this page</span>
          <ol>
            {TOC.map(([id, label], i) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <section id="what" className="rb-sec">
          <h2>What is Geniffy</h2>
          <p>
            Geniffy is memory infrastructure for AI. It gives AI apps and AI coding agents long-term memory: facts, decisions, fixes and what worked, so the next session (or a different tool) picks up where the last one stopped.
          </p>
          <p>You will use it in two ways at the buildathon:</p>
          <div className="rb-ways">
            <div>
              <span className="rb-way-tag">Build with it</span>
              <p>Your coding agent (Claude Code, Cursor, Codex, VS Code, Windsurf, Gemini CLI, OpenCode) remembers your project across sessions and teammates.</p>
              <p className="rb-way-how">Connect Geniffy over MCP</p>
            </div>
            <div>
              <span className="rb-way-tag">Build on it</span>
              <p>Your product gives each of its users a personal memory.</p>
              <p className="rb-way-how">Python or TypeScript SDK, or the REST API</p>
            </div>
          </div>
          <h3>Five terms to know</h3>
          <ul className="rb-list">
            <li>
              <b>Space</b>: one isolated memory per end user, for example <C>user_42</C>. It is created on the first write. Never mix users in one space.
            </li>
            <li>
              <b>Memories and sources</b>: anything you add, such as notes, conversations, files and web pages.
            </li>
            <li>
              <C>briefing()</C>: a fast recap of where things stand, read from memory with no model call. Use it at the start of every turn.
            </li>
            <li>
              <C>context()</C>: a model picks what is relevant to a question. It takes a couple of seconds, so use it for checked answers.
            </li>
            <li>
              <C>ask()</C> and <C>search()</C>: answer only from memory, or return ranked matching memories.
            </li>
          </ul>
          <p className="rb-note">If nothing relevant is stored, Geniffy returns a sentence saying so instead of an empty string, which keeps the model from inventing an answer.</p>
        </section>

        <section id="quickstart" className="rb-sec">
          <h2>Quickstart: zero to memory in 10 minutes</h2>

          <Step n={1} title="Create your account">
            <ol className="rb-list">
              <li>
                Go to <A href="https://geniffy.com/app?signup=1">geniffy.com/app?signup=1</A> and choose <b>Start free</b>. The Pro trial needs no card.
              </li>
              <li>Every teammate can sign up so their own coding agent gets memory.</li>
            </ol>
          </Step>

          <Step n={2} title="Get an API key">
            <ol className="rb-list">
              <li>
                Open <A href="https://geniffy.com/app/keys">geniffy.com/app/keys</A> and create a key under <b>API keys</b>.
              </li>
              <li>The key is shown only once. Save it right away.</li>
              <li>Put it in an environment variable. Never commit it to git.</li>
            </ol>
            <CodeBlock lang="bash" code={code.env} />
            <p>
              Or use a <C>.env</C> file and add <C>.env</C> to <C>.gitignore</C>:
            </p>
            <CodeBlock lang="bash" code={code.dotenv} />
          </Step>

          <Step n={3} title="Connect Geniffy to your coding agent">
            <h4>One command for every agent on your machine</h4>
            <CodeBlock lang="bash" code={code.setup} />
            <p>It finds Claude Code, Cursor, VS Code, Codex, OpenCode, Windsurf and Gemini CLI, shows the changes, asks you to confirm, and leaves your existing MCP servers alone. Then sign in once in each app.</p>

            <h4>Claude Code plugin (recommended: opens each session with a briefing and saves the session)</h4>
            <CodeBlock lang="bash" code={code.plugin} />
            <p>
              Then run <C>/geniffy:login</C> inside Claude Code.
            </p>

            <h4>Claude Code bare MCP server (memory tools only)</h4>
            <CodeBlock lang="bash" code={code.mcp} />
            <p>
              Then run <C>/mcp</C>, choose <b>geniffy</b> and select <b>Authenticate</b>.
            </p>

            <h4>Any other MCP tool</h4>
            <p>Add this server URL and sign in when prompted.</p>
            <CodeBlock lang="url" code={code.url} />
            <p>
              Per-tool guides for Cursor, VS Code, Codex and OpenCode: <A href="https://docs.geniffy.com/mcp">docs.geniffy.com/mcp</A>
            </p>

            <h4>MCP tools your agent gets</h4>
            <Table
              head={["Tool", "What it does", "Changes memory"]}
              rows={[
                [<C key="1">search</C>, "Finds matching facts, with where and when each was said", "No"],
                [<C key="2">fetch</C>, "Opens one memory with its source", "No"],
                [<C key="3">ask</C>, "Answers only from memory, or says nothing supports an answer", "No"],
                [<C key="4">profile</C>, "Shows what is lastingly true and what is current", "No"],
                [<C key="5">list_memories</C>, "Lists memories, newest first", "No"],
                [<C key="6">remember</C>, "Saves something", "Yes"],
                [<C key="7">correct</C>, "Marks a memory wrong and saves the fix", "Yes"],
                [<C key="8">forget</C>, "Deletes a memory or source", "Yes"],
              ]}
            />
          </Step>

          <Step n={4} title="Install the SDK">
            <p>You need Python 3.9+ or Node.js 18+.</p>
            <CodeBlock lang="bash" code={code.install} />
          </Step>

          <Step n={5} title="Your first memory">
            <h4>Python</h4>
            <CodeBlock lang="python" code={code.py} />
            <h4>TypeScript</h4>
            <CodeBlock lang="typescript" code={code.ts} />
            <h4>
              curl (REST API): base URL <C>https://api.geniffy.com/v1</C>
            </h4>
            <CodeBlock lang="bash" code={code.curl} />
            <p className="rb-note">If your memory comes back with a date next to it, setup is done.</p>
          </Step>
        </section>

        <section id="prompts" className="rb-sec">
          <h2>Copy-paste prompts: let your agent do the setup</h2>
          <p className="rb-note">
            Paste these into Claude Code, Cursor, Codex or any coding agent from inside your project folder. Set <C>GENIFFY_API_KEY</C> in your terminal or <C>.env</C> first.
          </p>
          <h3>Prompt 1: Add Geniffy to my project</h3>
          <CodeBlock lang="prompt" code={code.p1} />
          <h3>Prompt 2: Start a new Buildathon app on Geniffy</h3>
          <CodeBlock lang="prompt" code={code.p2} />
          <h3>Prompt 3: Use Geniffy as your team&apos;s shared memory while building</h3>
          <CodeBlock lang="prompt" code={code.p3} />
          <h3>Prompt 4: Debug my Geniffy integration</h3>
          <CodeBlock lang="prompt" code={code.p4} />
          <p>
            The official, longer agent prompt: <A href="https://docs.geniffy.com/agent-prompt">docs.geniffy.com/agent-prompt</A>
          </p>
        </section>

        <section id="pattern" className="rb-sec">
          <h2>The core pattern every project should use</h2>
          <CodeBlock lang="python" code={code.core} />
          <p>
            <b>Recall, respond, remember.</b> If your demo shows the app remembering something from an earlier session, you are using Geniffy the right way.
          </p>
          <h3>Which recall method to use</h3>
          <Table
            head={["Method", "Speed", "Use it for"]}
            rows={[
              [<C key="1">briefing(cue=...)</C>, "Instant, no model call", "Every chat, voice or agent turn"],
              [<C key="2">context(question)</C>, "A couple of seconds", "Accurate answers to one specific question"],
              [<C key="3">ask(...)</C>, "Model call", "A direct answer drawn only from memory"],
              [<C key="4">search(...)</C>, "Fast", "A ranked list of memories for UI or debugging"],
            ]}
          />
          <p>
            Add <C>project=&quot;...&quot;</C> to <C>briefing()</C> to scope it to one project or thread. Without a <C>cue</C>, the briefing contains no memories.
          </p>
        </section>

        <section id="ideas" className="rb-sec">
          <h2>Project ideas</h2>
          <p>Every idea below runs on Geniffy.</p>
          <Table
            head={["Track", "Idea", "Where Geniffy fits"]}
            rows={[
              ["Customer support", "Support bot that remembers each customer's history and past tickets", "One space per customer, briefing before each reply"],
              ["Education", "Tutor that remembers what each student struggled with", "Mistakes and progress per student"],
              ["Health and coaching", "Habit or fitness coach that remembers goals and streaks", "Goals, check-ins and promises with dates"],
              ["Voice agents", "Voice assistant that opens with context from the last call", <span key="v"><C>briefing()</C> is fast enough for every turn</span>],
              ["Commerce", "Shopping assistant that remembers taste, size and budget", "Preferences per shopper"],
              ["Sales", "Copilot that remembers every lead, call note and follow-up", "Memories from calls and emails"],
              ["Dev tools", "Agent that never repeats a failed fix, or a team handoff bot", "MCP, lessons and “tried before”"],
              ["Personal AI", "Second brain built from your notes, files and web pages", "Add files and pages, ask across them"],
            ]}
          />
        </section>

        <section id="checklist" className="rb-sec">
          <h2>Submission checklist</h2>
          <ul className="rb-check">
            {CHECKLIST.map((c) => (
              <li key={c}>
                <span className="rb-box" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <section id="troubleshooting" className="rb-sec">
          <h2>Troubleshooting</h2>
          <Table
            head={["Problem", "Fix"]}
            rows={[
              [<span key="1"><C>401</C> or auth error</span>, <span key="1f">Check <C>GENIFFY_API_KEY</C> is set in the same terminal or deployment environment. Keys start with <C>gnf_live_</C>. Lost it? Create a new one.</span>],
              ["Recall says nothing is stored", <span key="2f">Call <C>mem.sources.wait(source.id)</C> after adding; learning takes a few seconds. Check you use the same space name.</span>],
              ["Users see each other's data", <span key="3f">You are sharing one space. Use <C>{'client.space(f"user_{user_id}")'}</C> per user.</span>],
              [<span key="4"><C>briefing()</C> has no memories</span>, <span key="4f">Pass a <C>cue</C> (the user message or task).</span>],
              ["Geniffy not showing in your agent", <span key="5f">Run <C>npx geniffy-cli setup</C> again, then sign in inside the app. In Claude Code: <C>/mcp</C>, choose geniffy, Authenticate.</span>],
              ["Need to report a bug", <span key="6f">Every response has an <C>X-Request-ID</C> header. Log it and share it with a mentor, or post it on Discord.</span>],
            ]}
          />
        </section>

        <section id="resources" className="rb-sec">
          <h2>Resources</h2>
          <ul className="rb-res">
            {[
              ["Website", "https://geniffy.com", "geniffy.com"],
              ["Sign up", "https://geniffy.com/app?signup=1", "geniffy.com/app?signup=1"],
              ["API keys", "https://geniffy.com/app/keys", "geniffy.com/app/keys"],
              ["Docs", "https://docs.geniffy.com", "docs.geniffy.com"],
              ["Developer quickstart", "https://docs.geniffy.com/getting-started", "docs.geniffy.com/getting-started"],
              ["MCP and plugins", "https://docs.geniffy.com/mcp", "docs.geniffy.com/mcp"],
              ["Claude Code plugin", "https://docs.geniffy.com/mcp/claude-code", "docs.geniffy.com/mcp/claude-code"],
              ["Agent prompt", "https://docs.geniffy.com/agent-prompt", "docs.geniffy.com/agent-prompt"],
              ["briefing()", "https://docs.geniffy.com/recall/briefing", "docs.geniffy.com/recall/briefing"],
              ["Keys and spaces", "https://docs.geniffy.com/keys-and-spaces", "docs.geniffy.com/keys-and-spaces"],
              ["API reference", "https://docs.geniffy.com/api", "docs.geniffy.com/api"],
              ["OpenAPI spec", "https://api.geniffy.com/v1/openapi.json", "api.geniffy.com/v1/openapi.json"],
              ["GitHub", "https://github.com/Geniffy", "github.com/Geniffy"],
              ["Status", "https://geniffy.com/status", "geniffy.com/status"],
            ].map(([k, href, label]) => (
              <li key={k}>
                <span>{k}</span>
                <A href={href}>{label}</A>
              </li>
            ))}
          </ul>
          <p className="rb-note">SDKs: Python and TypeScript.</p>
        </section>

        <aside className="rb-help">
          <Voxel sprite={sprites.question} className="rb-help-vox" />
          <div>
            <b>Stuck? Message us on Discord.</b>
            <p>If anything isn&apos;t working, post in the Studio1 Discord and a mentor will help. Recall, respond, remember.</p>
          </div>
          <ExternalLink href={site.discordUrl} className="btn btn-blue">
            Open Discord
          </ExternalLink>
        </aside>
      </main>

      <Footer />
    </>
  );
}

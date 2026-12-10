"use client";

import { useState } from "react";

/** The setup guide as Markdown: paste it into a coding agent, or save it as SETUP.md. */
export const SETUP_MD = `# Buildathon 2026 setup: Geniffy memory

You are my coding agent for the Studio1 Buildathon. Set this project up with Geniffy (https://docs.geniffy.com).

## The one rule
Every product must be built with Geniffy and must use Geniffy. The app needs working memory powered by Geniffy (SDK, API or MCP). Projects without a working Geniffy integration are not eligible for judging.

## 1. Account and key
- I sign up at https://geniffy.com/app?signup=1 and create a key at https://geniffy.com/app/keys.
- Read the key ONLY from the GENIFFY_API_KEY environment variable. Never hard-code it.
- Add .env to .gitignore and include a .env.example with GENIFFY_API_KEY=.

## 2. Connect Geniffy to this coding agent (MCP)
- Any agent: run \`npx geniffy-cli setup\`, then sign in inside the app.
- Claude Code plugin: \`claude plugin marketplace add Geniffy/geniffy-claude-code\` then \`claude plugin install geniffy@geniffy\`, then run /geniffy:login.
- Any other MCP tool: add https://api.geniffy.com/mcp and sign in.

## 3. Install the SDK
- Python 3.9+: \`pip install geniffy\`
- Node.js 18+: \`npm install geniffy\`

## 4. Add memory to the app: recall, respond, remember
1. Create one shared Geniffy client per process.
2. Give every end user their own space: client.space(f"user_{user_id}"). Never mix users.
3. Before the AI answers, call mem.briefing(cue=<user message>) and put it above the user's message in the prompt. If nothing is known, the model must say so instead of guessing.
4. After each turn, save it with mem.memories.add(...).
5. When a user is deleted, delete their space.
6. Handle errors (bad key, network) and log the X-Request-ID.
7. Add one test: write a note, check recall finds it, then erase the test space.

## 5. Use Geniffy as our team's memory while building
- At the start of every session, search Geniffy for this project's decisions, open tasks and things we tried that failed.
- Remember architecture decisions, tricky fixes and dead ends as short notes.
- Before trying a fix, check whether we already tried it.
- At the end of the session, remember a handoff: what is done, what is next, what is broken.

## Submission checklist
- [ ] Geniffy SDK, API or MCP is in the core flow, not only a hello-world call
- [ ] Each end user has their own space
- [ ] The app recalls memory before the AI responds
- [ ] The app saves new memories from user interactions
- [ ] The demo shows memory working across sessions
- [ ] The team built with Geniffy connected to the coding agent over MCP
- [ ] GENIFFY_API_KEY is not committed; .env.example is included
- [ ] The README explains where and how Geniffy is used, with links to the files
- [ ] Bonus: a "Forget me" or correct-memory feature

Show me the diff and explain how to run it.

Stuck? Message the Studio1 team on Discord.
`;

export function SetupPrompt() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SETUP_MD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked */
    }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([SETUP_MD], { type: "text/markdown" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "SETUP.md";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="rb-setup">
      <div className="rb-setup-text">
        <b>Setup prompt</b>
        <span>Paste it into your coding agent and it sets up Geniffy for the buildathon.</span>
      </div>
      <div className="rb-setup-actions">
        <button type="button" className="btn btn-blue" onClick={copy}>
          {copied ? "Copied" : "Copy setup.md"}
        </button>
        <button type="button" className="btn btn-soft" onClick={download}>
          Download
        </button>
      </div>
    </div>
  );
}

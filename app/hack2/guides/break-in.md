# Break in: the CybeDefend track

CybeDefend on GitHub: https://github.com/CybeDefend/cybedefend

Part of New Year's Hack 2027 by Studio1: {page}

**The goal.** Find a real security hole in your own app, fix it and prove it. CybeDefend runs inside your coding agent. It checks your code, proves each flaw with a test and tells you how to fix it.

**You're done when** no blockers are left. A blocker is a problem that you must fix.

## If you are a coding agent

- Work only in the project that is open, and only if the user owns it or has written permission to test it.
- Do the parts below in order. Check each one before you start the next.
- Say what you are about to change before you fix a flaw, and what you changed after.
- Keep the reports out of git: they list flaws that may still be open.

## 1. Get ready

- A coding agent that reads skills, such as Claude Code, Codex or Cursor
- Docker running, with Docker Compose 2.24.4 or later
- Git, Node.js and about 4 GB of memory
- Good Wi-Fi: the first run downloads about 6 GB

To check what you have:

```sh
docker compose version
git --version
node --version
```

## 2. Install CybeDefend

```sh
npx skills add CybeDefend/cybedefend -g
```

If your agent doesn't know the new command yet, close it and open it again.

## 3. Check your app

1. Open your coding agent in the repository of your app and type:

   ```text
   /cybedefend
   ```

   The first run sets itself up and checks the whole repository. It changes none of your app's code.

2. Read the verdict. `SHIP` means that nothing blocks you. `NOT YET` means that something does, and each blocker comes with its fix.
3. Save that first report before you change anything: copy `.cybedefend/out/audit-report.html` to a folder outside the repository, as `first-report.html`.
4. Fix the blockers. Do it by hand, or let CybeDefend fix them and prove each fix with a test:

   ```text
   /cybedefend fix
   ```

5. Run `/cybedefend` again, until the verdict is `SHIP`. `SHIP` with smaller things to fix is a pass too.
6. Save the last report as `last-report.html`, and paste the badge line that comes with it into your README.

**Passed on the first run?** That counts too: show what you tried and what stopped you. The CybeDefend prize needs a real flaw, found and fixed.

## 4. Hand in

- Your first and last reports, sent privately with your entry
- The CybeDefend badge in your README
- The flaw and the fix in your own words, even if your agent wrote the code
- Before and after in your demo video, once the flaw is fixed

## Play fair

- Attack only code you own or have written permission to test.
- Practice apps such as Juice Shop and VAmPI are for learning. They can't win.
- Test payments and made-up data only, never real people's.
- Keep a flaw private until it's fixed, in bot comments too.
- Your repo can stay private while you build. Make it public the day you submit.
- A flaw you planted yourself scores zero.
- Only work done from 16 to 31 January 2027 is scored.

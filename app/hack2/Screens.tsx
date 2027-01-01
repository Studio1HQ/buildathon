import { Fragment, type CSSProperties, type ReactNode } from "react";

/** The pictures of the two tracks and of Anchor Browser, on soft folds of light (scripts/hack2-light.py). They are made of boxes, lines and text, so they stay sharp at every size; hack2.css moves them, once, when they are reached.
 *  Each is one picture to a screen reader, told by its label. */
const Scene = ({ says, light, children }: { says: string; light: string; children: ReactNode }) => <div className="h2-light" role="img" aria-label={says} data-screen="" style={{ "--light": `url(/hack2/light-${light}.webp)` } as CSSProperties}>{children}</div>;

/** Places on a drawing 640 wide and 480 high: the middle of a tile, and how wide it is. */
const at = (x: number, y: number, wide: number) => ({ "--x": x, "--y": y, "--w": wide }) as CSSProperties;
/** The first is the main model, the second the backup. Busbar reaches all of them. */
const MODELS = ["openai", "claude", "gemini", "mistral"].map((name, i) => ({ name, y: 78 + 108 * i }));
const way = (y: number) => `M356 240C404 240 388 ${y} 436 ${y}`;

/** Pull the plug: your app talks to Busbar, and Busbar to the models. The plug of the main one is pulled, and the backup answers. */
export const Route = () => (
  <Scene light="plug" says="Your app is connected to Busbar, and Busbar to four AI models: OpenAI, Claude, Gemini and Mistral. The plug of the first one is pulled, and the second one answers instead.">
    <div className="h2-route" aria-hidden>
      <svg viewBox="0 0 640 480" fill="none">
        <path className="is-live" d="M136 240H192" /><path className="is-run is-first" d="M136 240H192" pathLength={100} />
        {MODELS.map(({ name, y }, i) => (
          <g key={name} className={["is-main", "is-backup"][i]}>
            <path d={`${way(y)}H458`} />
            <g><path d={`M456 ${y}H486`} /><path className="is-pins" d={`M500 ${y - 4.5}h9M500 ${y + 4.5}h9`} /><rect x={484} y={y - 9} width={17} height={18} rx={4.5} /></g>
            <rect x={502} y={y - 11} width={14} height={22} rx={4} />
            {i < 2 && <path className="is-run" d={`${way(y)}H484`} pathLength={100} />}
          </g>
        ))}
      </svg>
      <i className="is-app" style={at(94, 240, 84)}><svg viewBox="0 0 24 24"><path d="M20 11.4c0 4-3.6 7.1-8 7.1-1 0-2-.2-2.9-.5L4.6 19.4l1.2-3.6C4.7 14.6 4 13.1 4 11.4c0-4 3.6-7.1 8-7.1s8 3.2 8 7.1Z" /><path d="M8.7 11.5h.01M12 11.5h.01M15.3 11.5h.01" /></svg></i>
      <i className="is-hub" style={at(274, 240, 164)}><img src="/newyearhack/partners/busbar-white.svg" alt="" /></i>
      {MODELS.map(({ name, y }, i) => <i key={name} className={["is-main", "is-backup"][i]} style={at(552, y, 72)}><img src={`/hack2/models/${name}.svg`} alt="" /></i>)}
    </div>
  </Scene>
);

/** One file with a real mistake: it returns any order by its number, whoever asks. "-" is the line with the hole, "+" the one that closes it. */
const FILE = `import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  const user = await auth(req);
  if (!user) {
    return new Response("Sign in first", { status: 401 });
  }

  const id = new URL(req.url).searchParams.get("id");
  const order = await db.order.findFirst({
-   where: { id },
+   where: { id, userId: user.id },
  });

  if (!order) {
    return new Response("Not found", { status: 404 });
  }

  return Response.json(order);
}`.split("\n");
const KINDS = /("[^"]*")|\b(import|from|export|async|function|const|await|if|return|new)\b|\b(GET|auth|findFirst|get|json)(?=\()|\b(Request|Response|URL)\b|\b(\d+)\b/g;
/** A line in the colours of a code editor: strings, words of the language, functions, types, numbers. */
function colours(line: string) {
  const out: ReactNode[] = [];
  let from = 0;
  for (const m of line.matchAll(KINDS)) {
    out.push(line.slice(from, m.index), <span key={m.index} className={`is-${"skftn"[m.slice(1).findIndex(Boolean)]}`}>{m[0]}</span>);
    from = m.index + m[0].length;
  }
  return [...out, line.slice(from)];
}
const ICONS = ["M9.5 3.5H5.5v12.5h9V8.5zM9.5 3.5v5h5M12 18.5H3V7", "M8.7 14a5.3 5.3 0 1 0 0-10.6 5.3 5.3 0 0 0 0 10.6ZM12.6 12.6l4.4 4.4", "M6 7.5v5M6 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 16.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM14 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM14 9.5c0 2.5-3 2.5-6 3.7", "M6.5 4v12l9.5-6z", "M3.5 10.5h6v6h-6zM10.5 10.5h6v6h-6zM3.5 3.5h6v6h-6zM12 3.3h5v5h-5z"];

/** CybeDefend's comment in the file, right under the lines it is about. */
const COMMENT = <li className="h2-says"><div><div><i className="ny-logo ny-cybedefend" /><b><span className="is-open">Open</span><span><svg viewBox="0 0 16 16"><path d="m3.5 8.5 3 3 6-7" /></svg>Fixed</span></b><p>Anyone can open any order</p></div></div></li>;

/** Break in: CybeDefend marks the line with the hole and says what is wrong, the line that closes it is typed, and its comment says so. */
export const Editor = () => (
  <Scene light="break" says="A code editor with the file orders.ts. The line that lets anyone open any order is marked in red, the line that only finds your own orders in green. Under them CybeDefend’s comment says: anyone can open any order. Fixed.">
    <div className="h2-editor" aria-hidden>
      <header><i /><i /><i /><svg viewBox="0 0 48 16"><path d="M14 8H3M7 3.5 2.5 8 7 12.5M32 8h11M39 3.5 43.5 8 39 12.5" /></svg><span>Search</span></header>
      <nav>{ICONS.map((d) => <svg key={d} viewBox="0 0 20 20"><path d={d} /></svg>)}</nav>
      <p><b>TS</b>orders.ts<svg viewBox="0 0 16 16"><path d="m4 4 8 8M12 4l-8 8" /></svg></p>
      <ol>{FILE.map((line, i) => { const sign = /^[-+]/.exec(line)?.[0]; return <Fragment key={i}><li data-sign={sign}><span>{sign === "-" ? <>{"    "}<u>{colours(line.slice(1).trim())}</u></> : colours(sign ? ` ${line.slice(1)}` : line)}</span></li>{sign === "+" && COMMENT}</Fragment>; })}</ol>
    </div>
  </Scene>
);

/** Anchor Browser's own playground (docs.anchorbrowser.io), with the order form of its docs: the task in code, the live browser that an AI agent works in, and the agent's log under it. */
const TASK: [no: number | "", line: ReactNode][] = [
  [1, <><u>import</u> {"{ chromium }"} <u>from</u> <q>&quot;playwright&quot;</q>;</>],
  [2, ""],
  [3, <><b>const</b> result = <u>await</u> ai.evaluate(</>],
  [4, "  JSON.stringify({"],
  [5, <>{"    "}prompt: <q>&quot;Fill in the order</q></>],
  ["", <>{"      "}<q>form for my shop</q></>],
  ["", <>{"      "}<q>and submit it.&quot;</q>,</>],
  [6, "  }));"],
  [7, "console.info(result);"],
];
const FIELDS = [["Full Name", "Ada Lovelace"], ["Phone Number", "555-0100"], ["Email", "ada@example.com"]];
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 16 16"><path d={d} /></svg>;
export const Web = () => (
  <Scene light="plug" says="The playground of Anchor Browser. On the left a task in code: fill in the order form for my shop and submit it. On the right a live browser, where an AI agent has filled in the name, phone number and email. The log says: task completed successfully.">
    <div className="h2-web" aria-hidden>
      <div className="is-code">
        <header><span>example: <b>AI Form Filling</b><Icon d="M4.5 6.5L8 10l3.5-3.5" /></span></header>
        {TASK.map(([no, line], i) => <p key={i}><i>{no}</i>{line}</p>)}
        <small>Powered with ❤️ by Anchor Browser</small>
      </div>
      <div className="is-live">
        <header><span className="is-icon"><Icon d="M3 6V3h3M10 3h3v3M13 10v3h-3M6 13H3v-3" /></span><span className="is-icon"><Icon d="M6 6h7v7H6zM10 6V3H3v7h3" /></span><span><Icon d="M12.5 8a4.5 4.5 0 1 1-1.4-3.2M12.6 2.6v2.6H10" />Restart</span><span className="is-stop"><i />Stop</span></header>
        <div>
          <nav><span>Order Form<Icon d="M5 5l6 6M11 5l-6 6" /></span><Icon d="M8 4v8M4 8h8" /></nav>
          <nav><Icon d="M12.5 8h-9M7 4.5L3.5 8 7 11.5" /><Icon d="M3.5 8h9M9 4.5L12.5 8 9 11.5" /><Icon d="M12.5 8a4.5 4.5 0 1 1-1.4-3.2M12.6 2.6v2.6H10" /><span>store.example/order</span></nav>
          <section>{FIELDS.map(([name, value]) => <label key={name}>{name}<span><em>{value}</em></span></label>)}<strong>Submit</strong><svg className="is-hand" viewBox="0 0 16 16"><path d="M3 1.6l10 5.2-4.4 1.3-1.9 4.3z" /></svg></section>
        </div>
        <footer>
          <p>▶️ [4/4] click: index: 4</p>
          <p>✅ Task completed successfully</p>
        </footer>
      </div>
    </div>
  </Scene>
);

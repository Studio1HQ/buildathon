import type { CSSProperties, ReactNode } from "react";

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

/** Break in: the hole in the file and the line that closes it, checked by CybeDefend. */
export const Editor = () => (
  <Scene light="break" says="A code editor with the file orders.ts. The line that lets anyone open any order is marked in red, the line that only finds your own orders in green.">
    <div className="h2-editor" aria-hidden>
      <header><i /><i /><i /><svg viewBox="0 0 48 16"><path d="M14 8H3M7 3.5 2.5 8 7 12.5M32 8h11M39 3.5 43.5 8 39 12.5" /></svg><span>Search</span></header>
      <nav>{ICONS.map((d) => <svg key={d} viewBox="0 0 20 20"><path d={d} /></svg>)}</nav>
      <p><b>TS</b>orders.ts<svg viewBox="0 0 16 16"><path d="m4 4 8 8M12 4l-8 8" /></svg></p>
      <ol>{FILE.map((line, i) => { const sign = /^[-+]/.exec(line)?.[0]; return <li key={i} data-sign={sign}><span>{colours(sign ? ` ${line.slice(1)}` : line)}</span></li>; })}</ol>
    </div>
    <div className="h2-says" aria-hidden><i className="ny-logo ny-cybedefend" /></div>
  </Scene>
);

/** Anchor Browser at the first example of its own docs, "shop a store, stop before payment": somebody wrote a task, and an AI agent does it in a live browser. Two things are in the cart, and it is about to add the third. */
export const Web = () => (
  <Scene light="plug" says="Anchor Browser with an online store open. The task is: order supplies, stop before payment. An AI agent has put paper bags and tape in the cart and is about to add price labels.">
    <div className="h2-web" aria-hidden>
      <header><i /><i /><i /><span><svg viewBox="0 0 16 16"><path d="M4 7.5h8v5.5H4zM5.5 7.5V5.4a2.5 2.5 0 0 1 5 0v2.1" /></svg>online store</span><img src="/newyearhack/partners/anchor-white.svg" alt="" /></header>
      <div>
        <b>Shop supplies<small>Live</small></b>
        <ul>{["Paper bags", "Packing tape", "Price labels", "Receipt rolls", "Gift wrap"].map((name, i) => <li key={name}><svg viewBox="0 0 16 16"><path d="M2.5 5.2L8 2.5l5.5 2.7v5.6L8 13.5l-5.5-2.7zM2.5 5.2L8 8l5.5-2.8M8 8v5.5" /></svg>{name}<em>Add to cart{i < 2 && <span><svg viewBox="0 0 16 16"><path d="M3.5 8.4l3 3 6-6.6" /></svg>In cart</span>}</em></li>)}</ul>
        <p><svg viewBox="0 0 24 24"><path d="M5 3l14.5 6.6-6 2.3-2.6 6z" /></svg><span>AI agent</span></p>
      </div>
      <strong><small>Task</small>Order supplies, stop before payment</strong>
    </div>
  </Scene>
);

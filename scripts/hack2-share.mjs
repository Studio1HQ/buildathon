// The pictures that go with links to the New Year's Hack: og.jpg for the page itself, one ground for each track, on which app/(hack)/in/picture writes the person's name, and the empty card that /hack2/card shows until the real one is drawn.
// They are photographed from the running site: node scripts/hack2-share.mjs http://localhost:3000 <folder>, then python scripts/hack2-share.py <folder>
import { spawn } from "node:child_process"; import { mkdirSync, writeFileSync } from "node:fs"; import { resolve } from "node:path";
const [site = "http://localhost:3000", out = ".scratch/share"] = process.argv.slice(2), port = 9800 + Math.floor(Math.random() * 90), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(out, { recursive: true });
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", "--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist", "--hide-scrollbars", `--remote-debugging-port=${port}`, `--user-data-dir=${resolve(out, "chrome")}`, "about:blank"]);
setTimeout(() => { console.log("too slow"); chrome.kill(); process.exit(1); }, 90000);
let tab; while (!tab) { await sleep(200); try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch {} }
const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener("open", r)); let id = 0; const open = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); open.get(m.id)?.(m.result ?? m); });
const send = (method, params = {}) => new Promise((r) => { open.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;
const snap = async (name) => writeFileSync(resolve(out, `${name}.png`), Buffer.from((await send("Page.captureScreenshot", { format: "png" })).data, "base64"));
await send("Page.enable"); await send("DOM.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 2, mobile: false });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const style = (css) => run(`document.head.append(Object.assign(document.createElement("style"), { textContent: ${JSON.stringify(css + " nextjs-portal { display: none; }")} }))`);

// the page's own link: its first screen, with a larger title and without the bar, the facts and the buttons
await send("Page.navigate", { url: site }); await sleep(3500);
await style(`.h2-bar, .h2-ask, .h2 .h2-hero > header ul { display: none !important; } .h2 .h2-hero { height: 630px; min-height: 0; margin: 0; padding: 0; }
  .h2-hero > .h2-view::before { background-position: -356px 104px !important; background-size: 1330px auto !important; -webkit-mask: linear-gradient(90deg, #000 56%, transparent 80%); } .h2 .h2-hero > header { position: absolute; left: 632px; top: 78px; width: 520px; margin: 0; } .h2 .h2-hero h1 { font-size: 122px; line-height: 0.88; } .h2 .h2-hero > header > p { margin-top: 30px; font-size: 32px; white-space: nowrap; }
  .sh { display: flex; align-items: center; gap: 22px; margin-top: 40px; font-size: 23px; font-weight: 500; letter-spacing: -0.03em; } .sh span { display: flex; align-items: center; gap: 8px; } .sh i { width: 125px; height: 30px; background: var(--studio) left / contain no-repeat; }`);
await run(`document.querySelector(".h2-hero > header").insertAdjacentHTML("beforeend", '<div class="sh">16 to 31 January 2027<span>by <i></i></span></div>')`); await sleep(1200); await snap("og");

// the empty card, as large as a tall phone shows it, with nothing behind it
await send("Page.navigate", { url: `${site}/hack2/card` }); await sleep(3500);
await style(".hc-view { position: fixed !important; inset: 0 auto auto 0 !important; width: 1080px !important; height: 1950px !important; max-height: none !important; z-index: 90; border-radius: 0 !important; }"); await sleep(1500);
writeFileSync(resolve(out, "wait.png"), Buffer.from(await run(`document.querySelector(".hc-view canvas[role=img]").toDataURL("image/png").split(",")[1]`), "base64"));
await send("Page.reload"); await sleep(3500);

// a photo for the card's window: the page's own mountain in front of its light sky
const photo = await run(`(async () => { const i = new Image(); i.src = "/hack2/mountain-light.png"; await i.decode(); const c = document.createElement("canvas"); c.width = 1160; c.height = 1112; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 1112); g.addColorStop(0, "#5f8fdc"); g.addColorStop(1, "#cfe0fb"); x.fillStyle = g; x.fillRect(0, 0, 1160, 1112); const h = 800, w = h * i.width / i.height; x.drawImage(i, 580 - w * 0.5, 1112 - h, w, h); return c.toDataURL("image/png").split(",")[1]; })()`);
writeFileSync(resolve(out, "photo.png"), Buffer.from(photo, "base64"));
const { root } = await send("DOM.getDocument"), { nodeId } = await send("DOM.querySelector", { nodeId: root.nodeId, selector: ".hc-photo input" });
await send("DOM.setFileInputFiles", { nodeId, files: [resolve(out, "photo.png")] }); await sleep(900);

// the words on the left, in the page's own type; the card's panel moves to the right
await style(`.hc-view { position: fixed !important; inset: 0 0 0 auto !important; width: 504px !important; height: 630px !important; max-height: none !important; z-index: 90; border-radius: 0 !important; }
  .sh { position: fixed; inset: 0 504px 0 0; z-index: 91; background: linear-gradient(#cfdff9, #e4ecfb 46%, #f6f6f4); } .sh > * { position: absolute; left: 62px; margin: 0; }
  .h2 .sh h1 { top: 204px; font-size: 118px; line-height: 0.88; white-space: nowrap; animation: none; }
  .sh .by { top: 56px; display: flex; align-items: center; gap: 9px; color: #444; font-size: 25px; line-height: 1; letter-spacing: -0.02em; } .sh .by img { height: 29px; width: auto; }
  .sh ul { top: 456px; display: flex; gap: 10px; } .sh li { display: flex; align-items: center; height: 46px; padding: 0 19px; border-radius: 99px; background: #fff; font-size: 21px; font-weight: 500; line-height: 1; letter-spacing: -0.03em; white-space: nowrap; } .sh li:first-child { background: #0f0f10; color: #fff; }`);
await run(`(() => { const s = document.createElement("div"); s.className = "sh";
  s.innerHTML = '<p class="by">by <img src="/studio1-logo.svg"></p><h1>new year’s<br>hack<i class="h2-year"></i></h1><ul><li>16 to 31 January</li><li>two weeks</li><li>free</li></ul>';
  document.querySelector(".nyh").append(s); dispatchEvent(new Event("resize")); })()`);
await sleep(1500);
for (const track of [0, 1, 2]) { await run(`document.querySelectorAll(".hc-form fieldset input")[${track}].click()`); await sleep(900); await snap(`track-${track}`); }
ws.close(); chrome.kill(); process.exit(0);

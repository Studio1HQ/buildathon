// The pictures that go with links to the New Year's Hack: og.jpg for the page itself and one ground for each track, on which app/(hack)/in/picture writes the person's name.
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
await send("Page.navigate", { url: `${site}/hack2/card` }); await sleep(3500);

// a photo for the card's window: the page's own mountain in front of its blue sky
const photo = await run(`(async () => { const i = new Image(); i.src = "/hack2/mountain-blue.png"; await i.decode(); const c = document.createElement("canvas"); c.width = 1160; c.height = 1112; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 1112); g.addColorStop(0, "#143f8a"); g.addColorStop(1, "#1f57ae"); x.fillStyle = g; x.fillRect(0, 0, 1160, 1112); const h = 800, w = h * i.width / i.height; x.drawImage(i, 580 - w * 0.5, 1112 - h, w, h); return c.toDataURL("image/png").split(",")[1]; })()`);
writeFileSync(resolve(out, "photo.png"), Buffer.from(photo, "base64"));
const { root } = await send("DOM.getDocument"), { nodeId } = await send("DOM.querySelector", { nodeId: root.nodeId, selector: ".hc-photo input" });
await send("DOM.setFileInputFiles", { nodeId, files: [resolve(out, "photo.png")] }); await sleep(900);

// the words on the left, in the page's own type; the card's panel moves to the right
await run(`(() => {
  const css = document.createElement("style"); css.textContent = \`
    .hc-view { position: fixed !important; inset: 0 0 0 auto !important; width: 504px !important; height: 630px !important; min-height: 0 !important; margin: 0 !important; z-index: 90; border: 0 !important; }
    .sh { position: fixed; inset: 0 504px 0 0; z-index: 91; background: #f6f6f4; border-right: 1px solid #d4d4d2; color: #111; }
    .sh > * { position: absolute; left: 62px; margin: 0; }
    .h2 .sh h1 { top: 206px; font: 600 112px/0.86 var(--ny-sans); letter-spacing: -0.062em; color: #111; white-space: nowrap; }
    .h2 .sh .line { top: 152px; font: 500 34px/1 var(--ny-sans); letter-spacing: -0.04em; color: #666; }
    .sh .by { top: 56px; display: flex; align-items: center; gap: 9px; font: 400 25px/1 var(--ny-sans); letter-spacing: -0.02em; color: #666; } .sh .by img { height: 29px; width: auto; }
    .sh ul { top: 446px; display: flex; gap: 10px; padding: 0; list-style: none; } .h2 .sh li { margin: 0; padding: 0 19px; height: 46px; display: flex; align-items: center; border: 1.5px solid #bdbdbb; border-radius: 99px; font: 500 21px/1 var(--ny-sans); letter-spacing: -0.03em; color: #111; white-space: nowrap; } .h2 .sh li:first-child { border-color: #1f57ae; background: #1f57ae; color: #fff; }
    .sh .hill { inset: 0 -505px 0 auto; left: auto; width: 504px; background: url("/hack2/mountain-blue.png") 48% 100% / auto 62% no-repeat, linear-gradient(#143f8a, #1b4b9d 28%, #1f57ae 64%); }
    nextjs-portal { display: none; }\`;
  document.head.append(css);
  const s = document.createElement("div"); s.className = "sh";
  s.innerHTML = '<p class="by">by <img src="/studio1-logo.svg"></p><p class="line"></p><h1>new year’s<br>hack<i class="h2-year"></i></h1><ul><li>16 to 31 January</li><li>two weeks</li><li>online</li><li>free</li></ul><i class="hill"></i>';
  document.querySelector(".nyh").append(s); dispatchEvent(new Event("resize")); })()`);
await sleep(1500);
await run(`document.querySelector(".sh .line").textContent = "what will you finally ship this year?"`); await sleep(300); await snap("og");
await run(`document.querySelector(".sh .line").textContent = ""; document.querySelector(".sh .hill").remove()`);
for (const track of [0, 1, 2]) { await run(`document.querySelectorAll(".hc-form fieldset input")[${track}].click()`); await sleep(900); await snap(`track-${track}`); }
ws.close(); chrome.kill(); process.exit(0);

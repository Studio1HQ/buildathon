"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, DragEvent, PointerEvent as RPointerEvent } from "react";
import { site } from "@/lib/content";
import { PALETTE, sprites, voxelMarkup, type Sprite } from "./Voxel";

/* The card is drawn on a canvas, so the preview is exactly the image people download.
   4:5 portrait suits Instagram, LinkedIn and X feeds. */
const W = 1080;
const H = 1350;
const SCALE = 2; // exported at 2160 x 2700

// Background brick colours. "multi" matches the bricks in the site's top bar.
const ACCENTS = [
  { name: "Colour", c: "multi", ring: "#2f8cff", sw: "conic-gradient(#e8322b, #ffc72c, #2fbf4a, #2f8cff, #5b4bdb, #ff6fa8, #e8322b)", keys: "ROYGBPVb" },
  { name: "Orange", c: "#f97316", ring: "#f97316", sw: "#f97316", keys: "OoyY" },
  { name: "Blue", c: "#2f8cff", ring: "#2f8cff", sw: "#2f8cff", keys: "BbDV" },
  { name: "Green", c: "#22a447", ring: "#22a447", sw: "#22a447", keys: "Gg" },
  { name: "Mono", c: "#0f0f0f", ring: "#0f0f0f", sw: "#0f0f0f", keys: "KL" },
];

// The photo frame on the card, in card units.
const PHOTO = { x: 204, y: 446, w: 672, h: 594, r: 6 };

type Assets = {
  sans: string;
  pixel: string;
  studio: HTMLImageElement;
  mark: HTMLImageElement;
  markLight: HTMLImageElement;
  smiley: HTMLImageElement;
};

type Card = {
  name: string;
  handle: string;
  accent: string;
  photo: HTMLImageElement | null;
  zoom: number;
  pos: { x: number; y: number };
};

/* ---------- loading ---------- */

function loadImg(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// SVGs need explicit width and height to draw reliably on a canvas in every browser.
async function loadSvg(url: string, w: number, h: number) {
  const text = await (await fetch(url)).text();
  const sized = text.replace(/<svg\b([^>]*)>/, (_m, attrs: string) => `<svg${attrs.replace(/\s(width|height)="[^"]*"/g, "")} width="${w}" height="${h}">`);
  return loadImg(URL.createObjectURL(new Blob([sized], { type: "image/svg+xml" })));
}

// Just the Studio1 symbol from the logo file, in one flat colour.
async function loadMark(fill: string) {
  const text = await (await fetch("/studio1-logo.svg")).text();
  const path = text.match(/<path[^>]*fill="url\(#studio1-gradient\)"[^>]*\/>/)?.[0] ?? "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160">${path.replace(/fill="url\(#studio1-gradient\)"/, `fill="${fill}"`)}</svg>`;
  return loadImg(URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })));
}

function voxImg(sprite: Sprite, unit = 12) {
  const v = voxelMarkup(sprite, unit);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${v.width}" height="${v.height}" viewBox="0 0 ${v.width} ${v.height}">${v.body}</svg>`;
  return loadImg(URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })));
}

/* Glass bricks across the whole background: a fixed grid of translucent
   toy bricks (each with a stud), thickest at the outer edges and fading out
   toward the card, kept clear of the logo, edition and footer. */
const GRID = 44;
const CARD = { x: 172, y: 192, w: W - 344, h: 1000 };
const CLEAR = [
  { x: 40, y: 36, w: 280, h: 84 }, // Studio1 logo
  { x: W - 200, y: 40, w: 160, h: 100 }, // 2026 edition
  { x: 300, y: 1200, w: W - 600, h: 64 }, // footer
];
function glassBricks(ctx: CanvasRenderingContext2D, keys: string) {
  const hit = (r: { x: number; y: number; w: number; h: number }, x: number, y: number, pad: number) =>
    x + GRID > r.x - pad && x < r.x + r.w + pad && y + GRID > r.y - pad && y < r.y + r.h + pad;
  for (let gy = 0; gy * GRID < H; gy++) {
    for (let gx = 0; gx * GRID < W; gx++) {
      const x = gx * GRID;
      const y = gy * GRID;
      if (hit(CARD, x, y, 10) || CLEAR.some((r) => hit(r, x, y, 4))) continue;
      // Distance from the card, 0 next to it, 1 at the canvas edge.
      const dx = Math.max(CARD.x - (x + GRID), x - (CARD.x + CARD.w), 0) / CARD.x;
      const dy = Math.max(CARD.y - (y + GRID), y - (CARD.y + CARD.h), 0) / CARD.y;
      const d = Math.min(1, Math.max(dx, dy));
      const n = Math.sin((gx + 1) * 12.9898 + (gy + 1) * 78.233) * 43758.5453;
      const r = n - Math.floor(n);
      if (r > 0.18 + d * 0.62) continue;
      const [cr, cg, cb] = rgb(PALETTE[keys[Math.floor(r * 997) % keys.length]] ?? "#2f8cff");
      const bx = x + 4;
      const by = y + 4;
      const s = GRID - 8;
      const a = 0.16 + d * 0.22;
      // glass body
      const body = ctx.createLinearGradient(bx, by, bx + s, by + s);
      body.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${a + 0.1})`);
      body.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, ${a * 0.55})`);
      rr(ctx, bx, by, s, s, 7);
      ctx.fillStyle = body;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${a + 0.18})`;
      ctx.stroke();
      // highlight along the top edge
      rr(ctx, bx + 4, by + 3, s - 8, 5, 2.5);
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.fill();
      // stud
      ctx.beginPath();
      ctx.arc(bx + s / 2, by + s / 2 + 1, s * 0.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, 0.4)`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${a + 0.12})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }
}

async function loadAssets(): Promise<Assets> {
  const css = getComputedStyle(document.documentElement);
  const sans = css.getPropertyValue("--font-figtree").trim() || "system-ui, sans-serif";
  const pixel = css.getPropertyValue("--font-geist-pixel-square").trim() || "monospace";
  await Promise.all(
    [`400 40px ${sans}`, `500 40px ${sans}`, `600 40px ${sans}`, `700 40px ${sans}`, `500 40px ${pixel}`].map((f) =>
      document.fonts.load(f).catch(() => null),
    ),
  );
  const [studio, mark, markLight, smiley] = await Promise.all([
    loadSvg("/studio1-logo.svg", 669, 160),
    loadMark("#0b0b0c"),
    loadMark("#f4f4f5"),
    voxImg(sprites.smiley),
  ]);
  return { sans, pixel, studio, mark, markLight, smiley };
}

/* ---------- drawing helpers ---------- */

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function passNumber(name: string) {
  return `BLD-${(hash(name.trim().toLowerCase() || "guest") % 9000) + 1000}`;
}

// Letter-spaced text; canvas letterSpacing is not in every browser yet.
function spaced(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, gap: number, align: "left" | "center" | "right") {
  const widths = [...text].map((ch) => ctx.measureText(ch).width);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (text.length - 1);
  let cx = align === "left" ? x : align === "center" ? x - total / 2 : x - total;
  const prev = ctx.textAlign;
  ctx.textAlign = "left";
  [...text].forEach((ch, i) => {
    ctx.fillText(ch, cx, y);
    cx += widths[i] + gap;
  });
  ctx.textAlign = prev;
  return total;
}

// Shrinks the text until it fits, then trims it with an ellipsis if it still does not.
function fitText(ctx: CanvasRenderingContext2D, text: string, maxW: number, weight: number, size: number, min: number, family: string) {
  let s = size;
  ctx.font = `${weight} ${s}px ${family}`;
  while (ctx.measureText(text).width > maxW && s > min) {
    s -= 2;
    ctx.font = `${weight} ${s}px ${family}`;
  }
  let t = text;
  while (ctx.measureText(t).width > maxW && t.length > 1) t = t.slice(0, -2) + "…";
  return t;
}

// "Buildathon" with the l and h in the pixel face, as on the site.
const WORD: [string, boolean][] = [..."Buildathon"].map((ch, i) => [ch, i === 3 || i === 7]);
// Same tracking as the site: -0.05em for the sans letters, -0.02em for the pixel ones.
// Pixel letters get a little extra room so the "t" crossbar never touches the "h".
const track = (px: boolean, size: number) => (px ? 0.02 * size : -0.05 * size);
const lead = (px: boolean, size: number) => (px ? 0.04 * size : 0);
function wordmarkWidth(ctx: CanvasRenderingContext2D, a: Assets, size: number) {
  let w = 0;
  for (const [ch, px] of WORD) {
    ctx.font = px ? `500 ${size * 1.04}px ${a.pixel}` : `400 ${size}px ${a.sans}`;
    w += lead(px, size) + ctx.measureText(ch).width + track(px, size);
  }
  return w + size * 0.05;
}
function wordmark(ctx: CanvasRenderingContext2D, a: Assets, x: number, y: number, size: number) {
  let cx = x;
  ctx.textAlign = "left";
  for (const [ch, px] of WORD) {
    ctx.font = px ? `500 ${size * 1.04}px ${a.pixel}` : `400 ${size}px ${a.sans}`;
    cx += lead(px, size);
    ctx.fillText(ch, cx, y);
    cx += ctx.measureText(ch).width + track(px, size);
  }
}

function drawFit(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number) {
  ctx.drawImage(img, x, y, w, (w * img.naturalHeight) / img.naturalWidth);
}

function photoRect(img: HTMLImageElement, zoom: number, pos: { x: number; y: number }) {
  const s = Math.max(PHOTO.w / img.naturalWidth, PHOTO.h / img.naturalHeight) * zoom;
  const dw = img.naturalWidth * s;
  const dh = img.naturalHeight * s;
  return {
    dw,
    dh,
    dx: PHOTO.x + (PHOTO.w - dw) / 2 - (pos.x * (dw - PHOTO.w)) / 2,
    dy: PHOTO.y + (PHOTO.h - dh) / 2 - (pos.y * (dh - PHOTO.h)) / 2,
  };
}

function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
// Blend a colour toward white (t > 0) or black (t < 0).
function tint(hex: string, t: number) {
  const target = t >= 0 ? 255 : 0;
  const k = Math.abs(t);
  const [r, g, b] = rgb(hex).map((v) => Math.round(v + (target - v) * k));
  return `rgb(${r}, ${g}, ${b})`;
}

function draw(ctx: CanvasRenderingContext2D, a: Assets, c: Card) {
  const fg = "#0f0f0f";
  const muted = "#6f6f74";
  ctx.save();
  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  ctx.textBaseline = "alphabetic";

  // All white, with glass bricks around the card.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  glassBricks(ctx, (ACCENTS.find((x) => x.c === c.accent) ?? ACCENTS[0]).keys);

  // Top bar: Studio1 left, edition right.
  ctx.drawImage(a.studio, 56, 54, (669 / 160) * 46, 46);
  ctx.fillStyle = fg;
  ctx.textAlign = "right";
  ctx.font = `500 40px ${a.sans}`;
  ctx.fillText("2026", W - 56, 92);
  ctx.font = `500 20px ${a.pixel}`;
  spaced(ctx, "EDITION", W - 56, 124, 3, "right");

  // The white card.
  const CX = 172;
  const CY = 192;
  const CW = W - CX * 2;
  const CH = 1000;
  ctx.save();
  ctx.shadowColor = "rgba(15, 15, 15, 0.12)";
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 18;
  rr(ctx, CX, CY, CW, CH, 6);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.restore();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#e6e6ea";
  rr(ctx, CX, CY, CW, CH, 6);
  ctx.stroke();

  const L = PHOTO.x;
  const R = PHOTO.x + PHOTO.w;

  // "I'M IN THE TOP 30 at"
  ctx.textAlign = "left";
  ctx.fillStyle = fg;
  ctx.font = `700 24px ${a.sans}`;
  const lead = "I'M IN THE TOP 30";
  ctx.fillText(lead, L, 252);
  const lw = ctx.measureText(lead).width;
  ctx.fillStyle = muted;
  ctx.font = `400 24px ${a.sans}`;
  ctx.fillText(" at", L + lw, 252);

  // Wordmark, spanning the photo width.
  const size = (PHOTO.w / wordmarkWidth(ctx, a, 100)) * 100;
  ctx.fillStyle = fg;
  wordmark(ctx, a, L, 374, size);

  // Dates.
  ctx.font = `500 22px ${a.sans}`;
  ctx.fillStyle = muted;
  ctx.textAlign = "left";
  ctx.fillText("12.12.2026 – 26.12.2026", L, 420);

  // Photo.
  ctx.save();
  rr(ctx, PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h, PHOTO.r);
  ctx.clip();
  if (c.photo) {
    const p = photoRect(c.photo, c.zoom, c.pos);
    ctx.drawImage(c.photo, p.dx, p.dy, p.dw, p.dh);
  } else {
    ctx.fillStyle = "#ecebe8";
    ctx.fillRect(PHOTO.x, PHOTO.y, PHOTO.w, PHOTO.h);
    drawFit(ctx, a.smiley, 470, 650, 140);
    ctx.fillStyle = "#a1a1a6";
    ctx.font = `500 24px ${a.sans}`;
    ctx.textAlign = "center";
    ctx.fillText("Your photo", 540, 850);
  }
  ctx.restore();

  // Name, then "TOP 30 FINALIST" with the optional team name.
  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.fillText(fitText(ctx, c.name.trim() || "Your Name", PHOTO.w, 700, 46, 26, a.sans), 540, 1108);
  const tag = ["TOP 30 FINALIST", c.handle.trim().toUpperCase()].filter(Boolean).join("  ·  ");
  let ts = 21;
  const tagWidth = (sz: number) => {
    ctx.font = `500 ${sz}px ${a.pixel}`;
    return [...tag].reduce((t, ch) => t + ctx.measureText(ch).width, 0) + 3 * (tag.length - 1);
  };
  while (tagWidth(ts) > PHOTO.w && ts > 12) ts -= 1;
  ctx.font = `500 ${ts}px ${a.pixel}`;
  ctx.fillStyle = "#47474c";
  spaced(ctx, tag, 540, 1150, 3, "center");

  // Footer, centred under the card, in a space kept clear of bricks.
  ctx.font = `500 24px ${a.sans}`;
  const site1 = "studio1hq.com";
  const sw1 = ctx.measureText(site1).width;
  ctx.font = `500 18px ${a.pixel}`;
  const tagT = "#BUILDATHON2026";
  const sw2 = [...tagT].reduce((t, ch) => t + ctx.measureText(ch).width, 0) + 3 * (tagT.length - 1);
  const gap = 40;
  const fx = (W - (sw1 + gap + sw2)) / 2;
  ctx.fillStyle = fg;
  ctx.textAlign = "left";
  ctx.font = `500 24px ${a.sans}`;
  ctx.fillText(site1, fx, 1240);
  ctx.fillStyle = muted;
  ctx.font = `500 18px ${a.pixel}`;
  spaced(ctx, tagT, fx + sw1 + gap, 1238, 3, "left");

  // Hairline around the whole badge, so it keeps its edge on white feeds.
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#e4e4e8";
  ctx.strokeRect(1, 1, W - 2, H - 2);

  ctx.restore();
}

/* ---------- component ---------- */

/* Studio1's handle on each platform, as linked from studio1hq.com: x.com/Studio1HQ,
   linkedin.com/company/studio1hq (page name "Studio1"), instagram.com/studio1_hq. */
const HANDLES = { x: "@Studio1HQ", linkedin: "@Studio1", instagram: "@studio1_hq", facebook: "@Studio1" } as const;
type Platform = keyof typeof HANDLES;
/** Swap whichever Studio1 handle the caption carries for the one the platform uses. */
const withHandle = (text: string, where: Platform) => text.replace(/@(Studio1HQ|Studio1|studio1_hq)\b/g, HANDLES[where]);

const TAGS = "#Buildathon2026 #Studio1 #Hackathon #BuildInPublic #OpenSource #Developers";

const CAPTIONS = [
  {
    id: "shortlisted",
    label: "Shortlisted",
    text: `We made it to the Top 30 at Buildathon 2026 by @Studio1HQ.\n\nAfter a week of building online, our project has been shortlisted for the live round on 26 December. See you there.\n\n${TAGS}`,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    text: `I'm pleased to share that my team has been shortlisted in the Top 30 at Buildathon 2026, hosted by ${HANDLES.linkedin}.\n\nAfter a week of building an open-source project online, we move on to the live round on 26 December, where we'll build and demo in person.\n\nGrateful to the judges and the community, and looking forward to the final day.\n\n${TAGS} #TechCommunity`,
  },
  {
    id: "x",
    label: "Short (X)",
    text: `Top 30 at Buildathon 2026 by @Studio1HQ. On to the live round, 26 Dec.\n\n#Buildathon2026 #BuildInPublic`,
  },
  {
    id: "team",
    label: "Team",
    text: `My teammate and I are in the Top 30 at Buildathon 2026 by @Studio1HQ.\n\nOne week of building online, and now one day to ship it live on 26 December.\n\n${TAGS} #TeamWork`,
  },
  {
    id: "instagram",
    label: "Instagram",
    text: `Top 30 at Buildathon 2026 by ${HANDLES.instagram}.\n\nShortlisted for the live round, 26 December.\n\n${TAGS} #CodingLife #TechEvents`,
  },
];

type Step = "upload" | "result";

export function IdCardMaker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const assets = useRef<Assets | null>(null);
  const loading = useRef<Promise<Assets> | null>(null);
  const [step, setStep] = useState<Step>("upload");
  const [card, setCard] = useState<Card>({
    name: "",
    handle: "",
    accent: ACCENTS[0].c,
    photo: null,
    zoom: 1,
    pos: { x: 0, y: -0.3 },
  });
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [capId, setCapId] = useState(CAPTIONS[0].id);
  const [caption, setCaption] = useState(CAPTIONS[0].text);
  const [note, setNote] = useState("");
  const drag = useRef<{ x: number; y: number } | null>(null);

  const getAssets = useCallback(() => {
    if (!loading.current) loading.current = loadAssets().then((a) => (assets.current = a));
    return loading.current;
  }, []);

  useEffect(() => {
    getAssets();
    setCanShare(typeof navigator !== "undefined" && typeof navigator.canShare === "function");
  }, [getAssets]);

  // Redraw the badge whenever anything on it changes.
  useEffect(() => {
    const cv = canvasRef.current;
    const a = assets.current;
    if (step !== "result" || !cv || !a) return;
    const ctx = cv.getContext("2d");
    if (ctx) draw(ctx, a, card);
  }, [card, step]);

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(""), 4200);
    return () => clearTimeout(t);
  }, [note]);

  const set = <K extends keyof Card>(k: K, v: Card[K]) => setCard((c) => ({ ...c, [k]: v }));

  const pickPhoto = useCallback((file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    loadImg(url).then((img) => {
      setPhotoUrl((old) => {
        if (old) URL.revokeObjectURL(old);
        return url;
      });
      setPhotoName(file.name);
      setCard((c) => ({ ...c, photo: img, zoom: 1, pos: { x: 0, y: -0.3 } }));
    });
  }, []);

  const generate = async () => {
    if (!card.photo || !card.name.trim()) return;
    setBusy(true);
    await getAssets();
    // A short beat so the change reads as "generated", not a flicker.
    await new Promise((r) => setTimeout(r, 500));
    setBusy(false);
    setStep("result");
    requestAnimationFrame(() => document.getElementById("badge-top")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  // Drag the photo on the badge to reposition it.
  const onDown = (e: RPointerEvent<HTMLCanvasElement>) => {
    if (!card.photo) return;
    drag.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<HTMLCanvasElement>) => {
    if (!drag.current || !card.photo) return;
    const k = W / e.currentTarget.clientWidth;
    const dx = (e.clientX - drag.current.x) * k;
    const dy = (e.clientY - drag.current.y) * k;
    drag.current = { x: e.clientX, y: e.clientY };
    const p = photoRect(card.photo, card.zoom, card.pos);
    const ox = (p.dw - PHOTO.w) / 2;
    const oy = (p.dh - PHOTO.h) / 2;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    setCard((c) => ({ ...c, pos: { x: ox > 0 ? clamp(c.pos.x - dx / ox) : 0, y: oy > 0 ? clamp(c.pos.y - dy / oy) : 0 } }));
  };
  const onUp = () => {
    drag.current = null;
  };

  const fileName = () => {
    const slug = card.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return `buildathon-2026-top30-badge${slug ? `-${slug}` : ""}.png`;
  };
  const toBlob = () => new Promise<Blob | null>((resolve) => canvasRef.current?.toBlob((b) => resolve(b), "image/png"));

  const download = async () => {
    const blob = await toBlob();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName();
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const copy = async (text = caption) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const chooseCaption = (id: string) => {
    setCapId(id);
    setCaption(CAPTIONS.find((c) => c.id === id)?.text ?? "");
  };

  const open = (url: string) => window.open(url, "_blank", "noopener,noreferrer");
  const link = encodeURIComponent(`${site.siteUrl}/buildathon-2026`);

  const shareTo = async (where: "x" | "linkedin" | "facebook" | "instagram" | "device") => {
    if (where === "device") {
      const blob = await toBlob();
      if (!blob) return;
      const file = new File([blob], fileName(), { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({ files: [file], text: caption });
        } catch {
          /* closed */
        }
      } else {
        await download();
        setNote("Your browser can't share files, so the badge was downloaded instead.");
      }
      return;
    }
    if (where === "x") {
      open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(withHandle(caption, "x"))}&url=${link}`);
      return;
    }
    // LinkedIn, Facebook and Instagram don't accept text or images from a link,
    // so copy the caption and download the badge, ready to paste and attach.
    const copied = await copy(withHandle(caption, where));
    await download();
    const target = where === "linkedin" ? "LinkedIn" : where === "facebook" ? "Facebook" : "Instagram";
    setNote(`${copied ? "Caption copied and badge" : "Badge"} downloaded. Paste it into your ${target} post and attach the image.`);
    if (where === "linkedin") open(`https://www.linkedin.com/sharing/share-offsite/?url=${link}`);
    if (where === "facebook") open(`https://www.facebook.com/sharer/sharer.php?u=${link}`);
    if (where === "instagram") open("https://www.instagram.com/");
  };

  const fileInput = (
    <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e: ChangeEvent<HTMLInputElement>) => pickPhoto(e.target.files?.[0])} />
  );

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    pickPhoto(e.dataTransfer.files?.[0]);
  };

  /* ----- step 1: upload ----- */
  if (step === "upload") {
    const canGo = !!card.photo && !!card.name.trim();
    return (
      <form className="badge-panel" onSubmit={(e) => { e.preventDefault(); generate(); }}>
        {photoUrl ? (
          <div className="badge-photo">
            <img src={photoUrl} alt="" />
            <div>
              <p className="badge-photo-name">{photoName}</p>
              <button type="button" className="badge-link" onClick={() => fileRef.current?.click()}>
                Change photo
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className={`badge-drop${dragOver ? " over" : ""}`}
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 3v12" />
              <path d="m17 8-5-5-5 5" />
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            </svg>
            <span className="badge-drop-title">Upload your photo</span>
            <span className="badge-drop-sub">Click or drop an image here</span>
          </button>
        )}
        {fileInput}

        <div className="badge-fields">
          <label className="badge-field badge-field-wide">
            <span>Full name</span>
            <input value={card.name} maxLength={40} placeholder="Your name" autoComplete="name" onChange={(e) => set("name", e.target.value)} />
          </label>
          <label className="badge-field badge-field-wide">
            <span>
              Team name <em>optional</em>
            </span>
            <input value={card.handle} maxLength={32} placeholder="Your team name" onChange={(e) => set("handle", e.target.value)} />
          </label>
        </div>

        <div className="badge-guide">
          <p>Photo guidelines</p>
          <ul>
            <li>A clear, front-facing solo photo in good light.</li>
            <li>Square or portrait fits best. Zoom and reposition next.</li>
            <li>Your photo stays on your device.</li>
          </ul>
        </div>

        <button type="submit" className="btn btn-blue badge-go" disabled={!canGo || busy}>
          {busy ? "Generating…" : "Generate my badge"}
        </button>
        {!canGo && <p className="badge-need">Add your photo and name to continue.</p>}
      </form>
    );
  }

  /* ----- step 2: badge, captions, sharing ----- */
  const shareIcons = {
    x: <svg viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
    linkedin: <svg viewBox="0 0 24 24" aria-hidden><path fill="#0a66c2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>,
    facebook: <svg viewBox="0 0 24 24" aria-hidden><path fill="#0866ff" d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" /></svg>,
    instagram: <svg viewBox="0 0 24 24" aria-hidden><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#feda75" /><stop offset=".35" stopColor="#fa7e1e" /><stop offset=".6" stopColor="#d62976" /><stop offset=".85" stopColor="#962fbf" /><stop offset="1" stopColor="#4f5bd5" /></linearGradient></defs><path fill="url(#ig)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>,
  };

  return (
    <div className="badge-panel badge-done">
      <h2 className="badge-done-title">Your badge is here!</h2>

      <div className="badge-preview">
        <canvas
          ref={canvasRef}
          width={W * SCALE}
          height={H * SCALE}
          className="badge-canvas"
          role="img"
          aria-label={`Buildathon 2026 Top 30 badge for ${card.name}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
        <div className="badge-adjust">
          <label className="badge-zoom">
            <span>Zoom</span>
            <input type="range" min={1} max={2.5} step={0.01} value={card.zoom} onChange={(e) => set("zoom", Number(e.target.value))} />
          </label>
          <div className="badge-accents" role="radiogroup" aria-label="Badge colour">
            {ACCENTS.map((a) => (
              <button
                key={a.c}
                type="button"
                role="radio"
                aria-checked={card.accent === a.c}
                aria-label={a.name}
                title={a.name}
                className={`badge-accent${card.accent === a.c ? " on" : ""}`}
                style={{ "--c": a.ring, "--sw": a.sw } as CSSProperties}
                onClick={() => set("accent", a.c)}
              />
            ))}
          </div>
        </div>
        <p className="badge-hint">Drag the photo to reposition it</p>
      </div>

      <button type="button" className="btn btn-dark badge-dl" onClick={download}>
        Download badge
      </button>

      <section className="badge-block">
        <h3>Pick a caption</h3>
        <div className="badge-chips" role="radiogroup" aria-label="Caption">
          {CAPTIONS.map((c) => (
            <button key={c.id} type="button" role="radio" aria-checked={capId === c.id} className={capId === c.id ? "on" : ""} onClick={() => chooseCaption(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <textarea className="badge-caption" value={caption} rows={4} onChange={(e) => setCaption(e.target.value)} aria-label="Caption" />
        <button type="button" className="badge-link" onClick={async () => setNote((await copy()) ? "Caption copied." : "Couldn't copy. Select the text and copy it.")}>
          Copy caption
        </button>
      </section>

      <section className="badge-block">
        <h3>Share</h3>
        {canShare && (
          <button type="button" className="badge-device" onClick={() => shareTo("device")}>
            Share via device
          </button>
        )}
        <div className="badge-share">
          <button type="button" onClick={() => shareTo("x")}>{shareIcons.x}X</button>
          <button type="button" onClick={() => shareTo("linkedin")}>{shareIcons.linkedin}LinkedIn</button>
          <button type="button" onClick={() => shareTo("facebook")}>{shareIcons.facebook}Facebook</button>
          <button type="button" onClick={() => shareTo("instagram")}>{shareIcons.instagram}Instagram</button>
        </div>
        <p className="badge-share-note">For LinkedIn, Facebook and Instagram we copy your caption and download the badge, ready to paste and attach.</p>
      </section>

      <button type="button" className="badge-link badge-edit" onClick={() => setStep("upload")}>
        Edit photo
      </button>
      {fileInput}

      <p className={`badge-toast${note ? " show" : ""}`} role="status" aria-live="polite">
        {note}
      </p>
    </div>
  );

}

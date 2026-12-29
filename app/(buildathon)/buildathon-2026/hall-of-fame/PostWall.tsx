"use client";
import { useEffect, useRef, useState } from "react";
import type { FamePost } from "@/lib/hallOfFame";

type Twttr = { widgets: { createTweet: (id: string, el: HTMLElement, o: Record<string, unknown>) => Promise<HTMLElement | undefined> } };

const STEP = 24;
let loading: Promise<Twttr> | undefined;

/** Loads X's embed script once. */
function loadX() {
  loading ??= new Promise<Twttr>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://platform.twitter.com/widgets.js";
    s.async = true;
    s.onload = () => {
      const t = (window as unknown as { twttr?: Twttr }).twttr;
      if (t?.widgets) resolve(t);
      else reject(new Error("X embeds unavailable"));
    };
    s.onerror = () => reject(new Error("X embeds blocked"));
    document.head.appendChild(s);
  });
  return loading;
}

/** Loads a few posts at a time from each site, always the one nearest the middle of the screen next. */
type Job = { el: HTMLElement; run: () => void };
function lane(max: number) {
  const waiting: Job[] = [];
  let busy = 0;
  const next = () => {
    if (busy >= max || !waiting.length) return;
    const mid = window.innerHeight / 2;
    const far = (j: Job) => Math.abs(j.el.getBoundingClientRect().top - mid);
    const job = waiting.reduce((a, b) => (far(b) < far(a) ? b : a));
    waiting.splice(waiting.indexOf(job), 1);
    busy++;
    job.run();
    next();
  };
  return {
    add(job: Job) {
      waiting.push(job);
      setTimeout(next, 0); // lets every post that is on screen join before the nearest is picked
      return () => {
        const i = waiting.indexOf(job);
        if (i >= 0) waiting.splice(i, 1);
      };
    },
    done() {
      busy--;
      next();
    },
  };
}
const lanes = { x: lane(5), linkedin: lane(4) };

/** LinkedIn's embed can't size itself, so its height comes from the measurements at 300, 380 and 480 px wide. */
function heightAt(w: number, [a, b, c]: number[]) {
  const wrap = w < 300 ? 48 : 0; // its Share button drops to a second line
  return wrap + Math.ceil(w < 380 ? b + ((a - b) * (380 - w)) / 80 : b + ((c - b) * (w - 380)) / 100);
}

function Post({ post }: { post: FamePost }) {
  const card = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  // "wait": placeholder, "ready": the real X post, "text": X failed or is blocked, so the written version shows
  const [state, setState] = useState<"wait" | "ready" | "text">("wait");

  const linkedin = post.id.startsWith("urn:");
  const settle = useRef<(to: "ready" | "text") => void>(undefined);
  const [near, setNear] = useState(false);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = card.current;
    if (!el || !post.h) return;
    const h = post.h;
    const ro = new ResizeObserver(() => setHeight(heightAt(el.clientWidth, h)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [post.h]);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const line = linkedin ? lanes.linkedin : lanes.x;
    let off = false;
    let slow: ReturnType<typeof setTimeout> | undefined;
    let leave: (() => void) | undefined;
    let open = false;
    const finish = () => {
      if (!open) return;
      open = false;
      clearTimeout(slow);
      line.done();
    };
    const show = (to: "ready" | "text") => {
      if (!off) setState(to);
      finish();
    };
    settle.current = show;
    const run = () => {
      open = true;
      slow = setTimeout(() => show("text"), 15000);
      if (linkedin) {
        setNear(true);
        return;
      }
      loadX()
        .then((t) => {
          if (off || !slot.current) return undefined;
          slot.current.replaceChildren();
          return t.widgets.createTweet(post.id, slot.current, { theme: "light", dnt: true, conversation: "none" });
        })
        .then((made) => show(made ? "ready" : "text"))
        .catch(() => show("text"));
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        leave = line.add({ el, run });
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => {
      off = true;
      leave?.();
      finish();
      io.disconnect();
    };
  }, [post.id, linkedin]);

  return (
    <div ref={card} className={`hf-post is-${state}${linkedin ? " hf-from-li" : ""}`}>
      {linkedin ? (
        <div className="hf-embed">
          {near && height > 0 && (
            <iframe
              src={`https://www.linkedin.com/embed/feed/update/${post.id}?collapsed=1`}
              title={`LinkedIn post by ${post.name}`}
              style={{ height }}
              allowFullScreen
              onLoad={() => settle.current?.("ready")}
            />
          )}
        </div>
      ) : (
        <div ref={slot} className="hf-embed" />
      )}
      {state !== "ready" && (
        <a className="hf-card" style={linkedin && state === "wait" ? { height: height || undefined } : undefined} href={linkedin ? `https://www.linkedin.com/feed/update/${post.id}/` : `https://x.com/${post.handle}/status/${post.id}`} target="_blank" rel="noopener noreferrer">
          <span className="hf-top">
            <span className="hf-ava" aria-hidden>
              {Array.from(post.name.trim())[0]?.toUpperCase()}
            </span>
            <span className="hf-who">
              <b>{post.name}</b>
              <small>{linkedin ? "LinkedIn" : `@${post.handle}`}</small>
            </span>
            <svg className={`hf-x${linkedin ? " hf-li" : ""}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d={linkedin ? "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" : "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"} />
            </svg>
          </span>
          <span className="hf-text">
            <span>{post.text}</span>
          </span>
          <span className="hf-media" aria-hidden />
          <span className="hf-date">{post.date}</span>
        </a>
      )}
    </div>
  );
}

export function PostWall({ posts }: { posts: FamePost[] }) {
  const [cols, setCols] = useState(3);
  const [shown, setShown] = useState(STEP);

  useEffect(() => {
    loadX().catch(() => {}); // fetch X's script right away so the posts are ready sooner
  }, []);

  useEffect(() => {
    const fit = () => setCols(window.innerWidth < 700 ? 1 : window.innerWidth < 1060 ? 2 : 3);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const list = posts.slice(0, shown);
  return (
    <section className="hf-wall" aria-label="Posts from the teams">
      <div className="hf-cols">
        {Array.from({ length: cols }, (_, c) => (
          <div key={`${cols}-${c}`} className="hf-col">
            {list.filter((_, i) => i % cols === c).map((p) => <Post key={p.id} post={p} />)}
          </div>
        ))}
      </div>
      {shown < posts.length && (
        <button type="button" className="btn btn-dark hf-more" onClick={() => setShown((n) => n + STEP)}>
          Show more posts
        </button>
      )}
    </section>
  );
}
